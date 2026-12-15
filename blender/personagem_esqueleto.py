"""Personagem simples com esqueleto (armature) andando, renderizado em MP4.

Uso:
    blender --background --python blender/personagem_esqueleto.py -- saida.mp4
"""
import math
import sys

import bpy

out = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "//personagem.mp4"

# Cena limpa
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ---------- Esqueleto ----------
arm_data = bpy.data.armatures.new("Esqueleto")
rig = bpy.data.objects.new("Rig", arm_data)
scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")

def bone(name, head, tail, parent=None):
    b = arm_data.edit_bones.new(name)
    b.head, b.tail = head, tail
    if parent:
        b.parent = arm_data.edit_bones[parent]
    return b

bone("quadril", (0, 0, 1.0), (0, 0, 1.15))
bone("coluna", (0, 0, 1.15), (0, 0, 1.6), "quadril")
bone("cabeca", (0, 0, 1.6), (0, 0, 1.9), "coluna")
for lado, x in (("E", 0.25), ("D", -0.25)):
    bone(f"braco.{lado}", (x, 0, 1.55), (x, 0, 1.25), "coluna")
    bone(f"antebraco.{lado}", (x, 0, 1.25), (x, 0, 0.95), f"braco.{lado}")
    bone(f"coxa.{lado}", (x * 0.5, 0, 1.0), (x * 0.5, 0, 0.5), "quadril")
    bone(f"canela.{lado}", (x * 0.5, 0, 0.5), (x * 0.5, 0, 0.05), f"coxa.{lado}")
bpy.ops.object.mode_set(mode="OBJECT")

# ---------- Corpo (peças presas aos ossos) ----------
mat = bpy.data.materials.new("Pele")
mat.diffuse_color = (0.9, 0.55, 0.3, 1)

def peca(nome_osso, raio, comprimento, esfera=False):
    pb = arm_data.bones[nome_osso]
    meio = (pb.head_local + pb.tail_local) / 2
    if esfera:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=raio, location=meio)
    else:
        bpy.ops.mesh.primitive_cylinder_add(radius=raio, depth=comprimento, location=meio)
    ob = bpy.context.object
    ob.data.materials.append(mat)
    mw = ob.matrix_world.copy()
    ob.parent = rig
    ob.parent_type = "BONE"
    ob.parent_bone = nome_osso
    ob.matrix_world = mw

peca("quadril", 0.18, 0.2)
peca("coluna", 0.2, 0.45)
peca("cabeca", 0.15, 0, esfera=True)
for lado in "ED":
    for osso, r in (("braco", 0.06), ("antebraco", 0.05), ("coxa", 0.08), ("canela", 0.07)):
        peca(f"{osso}.{lado}", r, 0.3 if "bra" in osso else 0.45)

# ---------- Animação: ciclo de caminhada ----------
scene.frame_start, scene.frame_end = 1, 48
scene.render.fps = 24
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="POSE")
pose = rig.pose.bones
for pb in pose:
    pb.rotation_mode = "XYZ"

for f in range(1, 49, 4):
    fase = (f - 1) / 24 * 2 * math.pi  # 1 passo completo a cada 24 frames
    s = math.sin(fase)
    pose["coxa.E"].rotation_euler.x = 0.5 * s
    pose["coxa.D"].rotation_euler.x = -0.5 * s
    pose["canela.E"].rotation_euler.x = -0.6 * max(0, -s)
    pose["canela.D"].rotation_euler.x = -0.6 * max(0, s)
    pose["braco.E"].rotation_euler.x = -0.4 * s
    pose["braco.D"].rotation_euler.x = 0.4 * s
    pose["antebraco.E"].rotation_euler.x = 0.3
    pose["antebraco.D"].rotation_euler.x = 0.3
    pose["cabeca"].rotation_euler.z = 0.1 * s
    for pb in pose:
        pb.keyframe_insert("rotation_euler", frame=f)
    rig.location = (0, -1.2 + f * 0.05, 0.03 * abs(math.cos(fase)))
    rig.keyframe_insert("location", frame=f)
bpy.ops.object.mode_set(mode="OBJECT")

# ---------- Chão, luz, câmera ----------
bpy.ops.mesh.primitive_plane_add(size=20)
chao = bpy.data.materials.new("Chao")
chao.diffuse_color = (0.3, 0.35, 0.4, 1)
bpy.context.object.data.materials.append(chao)

bpy.ops.object.light_add(type="SUN", rotation=(0.8, 0.2, 0.5))
bpy.ops.object.camera_add(location=(5.5, 0.5, 2.0), rotation=(math.radians(80), 0, math.radians(95)))
scene.camera = bpy.context.object

# ---------- Render para MP4 ----------
scene.render.engine = "BLENDER_WORKBENCH"
scene.display.shading.color_type = "MATERIAL"
scene.display.shading.light = "STUDIO"
scene.display.shading.show_shadows = True
scene.render.resolution_x, scene.render.resolution_y = 960, 540
scene.render.image_settings.file_format = "FFMPEG"
scene.render.ffmpeg.format = "MPEG4"
scene.render.ffmpeg.codec = "H264"
scene.render.filepath = out
bpy.ops.render.render(animation=True)
print("VIDEO:", out)
