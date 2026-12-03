"""HORAS EXTRAS T1·EP4 (2D, 2:30): posição de cada fala + sincronia labial."""
import json, subprocess, numpy as np, os
FPS, DUR = 30, 150.0
FALAS = [('g01', 'N', 0.4), ('r01', 'N', 8.5), ('n01', 'N', 14.8), ('v01', 'V', 20.6), ('b01', 'B', 30.8), ('s01', 'S', 37.5),
         ('n02', 'N', 44.5), ('v02', 'V', 50.5), ('n03', 'N', 56.0), ('n04', 'N', 73.5), ('s02', 'S', 77.0), ('v03', 'V', 81.0),
         ('n05', 'N', 86.5), ('s03', 'S', 93.0), ('b02', 'B', 101.0), ('n06', 'N', 111.0), ('n07', 'N', 129.0), ('n08', 'N', 141.0)]
def envelope(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768; hop = 16000 // FPS
    rms = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x), hop)])
    return np.convolve(np.clip((rms - 0.015) / 0.12, 0, 1) ** 0.7, [0.25, 0.5, 0.25], 'same')
if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__)); n = int(DUR * FPS); lip = {k: np.zeros(n) for k in 'VNBMAS'}
    for nome, quem, t0 in FALAS:
        e = envelope(os.path.join(here, f'{nome}.mp3')); i0 = int(t0 * FPS); m = min(len(e), n - i0)
        lip[quem][i0:i0 + m] = np.maximum(lip[quem][i0:i0 + m], e[:m])
    json.dump({k: [round(float(v), 3) for v in a] for k, a in lip.items()}, open(os.path.join(here, '..', '..', 'motor2d', 'lipsync_he04.json'), 'w'))
    print('ok')
