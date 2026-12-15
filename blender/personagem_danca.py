"""Personagem humano com esqueleto dançando samba, renderizado em MP4.

O modelo (Michelle.glb, dos exemplos do three.js) é baixado na hora; não fica no repositório.

Uso:
    xvfb-run -a blender --background --python blender/personagem_danca.py -- saida.mp4 [segundos]
"""
import math
import os
import sys
import tempfile
import urllib.request

import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
out = args[0] if args else "//danca.mp4"
segundos = float(args[1]) if len(args) > 1 else 8

URL = "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/Michelle.glb"
modelo = os.path.join(tempfile.gettempdir(), "Michelle.glb")
if not os.path.exists(modelo):
    urllib.request.urlretrieve(URL, modelo)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=modelo)

# Remove objeto auxiliar que vem no arquivo
for o in list(bpy.data.objects):
    if o.name.startswith("Icosphere"):
        bpy.data.objects.remove(o)

rig = next(o for o in bpy.data.objects if o.type == "ARMATURE")
corpo = next(o for o in bpy.data.objects if o.type == "MESH")
acao = next(a for a in bpy.data.actions if a.name.startswith("SambaDance"))
rig.animation_data_create()
rig.animation_data.action = acao

fps = 30
scene.render.fps = fps
inicio = int(acao.frame_range[0])
scene.frame_start = inicio
scene.frame_end = min(int(acao.frame_range[1]), inicio + int(segundos * fps) - 1)

# Mede o personagem para posicionar câmera e chão
scene.frame_set(inicio)
deps = bpy.context.evaluated_depsgraph_get()
ev = corpo.evaluated_get(deps)
pts = [ev.matrix_world @ Vector(c) for c in ev.bound_box]
zmin = min(p.z for p in pts)
altura = max(p.z for p in pts) - zmin
centro = sum(pts, Vector()) / 8

# Chão
bpy.ops.mesh.primitive_plane_add(size=40, location=(centro.x, centro.y, zmin))
chao = bpy.data.materials.new("Chao")
chao.use_nodes = True
bsdf = chao.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.08, 0.09, 0.12, 1)
bsdf.inputs["Roughness"].default_value = 0.35
bpy.context.object.data.materials.append(chao)

# Fundo
world = bpy.data.worlds.new("Mundo")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.02, 0.02, 0.04, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.6

# Luzes: principal, preenchimento e contraluz colorida
def luz(nome, pos, energia, cor):
    d = bpy.data.lights.new(nome, "AREA")
    d.energy, d.color, d.size = energia, cor, 3
    o = bpy.data.objects.new(nome, d)
    scene.collection.objects.link(o)
    o.location = centro + Vector(pos) * altura
    o.rotation_euler = (centro - o.location).to_track_quat("-Z", "Y").to_euler()

luz("Principal", (1.2, -1.5, 1.2), 900, (1, 0.95, 0.9))
luz("Preenche", (-1.5, -1.0, 0.6), 300, (0.6, 0.7, 1))
luz("Contraluz", (0, 1.8, 1.4), 700, (1, 0.4, 0.8))

# Câmera girando devagar em volta do personagem
alvo = bpy.data.objects.new("Alvo", None)
scene.collection.objects.link(alvo)
alvo.location = (centro.x, centro.y, zmin + altura * 0.5)
cam = bpy.data.objects.new("Camera", bpy.data.cameras.new("Camera"))
scene.collection.objects.link(cam)
scene.camera = cam
cam.data.lens = 40
dist = altura * 2.4
track = cam.constraints.new("TRACK_TO")
track.target = alvo
for f, ang in ((scene.frame_start, -20), (scene.frame_end, 20)):
    a = math.radians(ang)
    cam.location = (centro.x + dist * math.sin(a), centro.y - dist * math.cos(a), zmin + altura * 0.6)
    cam.keyframe_insert("location", frame=f)

# Render
scene.render.engine = "BLENDER_EEVEE"
scene.eevee.taa_render_samples = 16
scene.eevee.use_soft_shadows = True
scene.eevee.use_gtao = True
scene.eevee.use_bloom = False
scene.view_settings.view_transform = "Filmic"
scene.render.resolution_x, scene.render.resolution_y = 1280, 720
scene.render.image_settings.file_format = "FFMPEG"
scene.render.ffmpeg.format = "MPEG4"
scene.render.ffmpeg.codec = "H264"
scene.render.ffmpeg.constant_rate_factor = "HIGH"
scene.render.filepath = out
bpy.ops.render.render(animation=True)
print("VIDEO:", out)
