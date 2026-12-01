"""HORAS EXTRAS T1·EP3 (2D, 2:30): posição de cada fala + sincronia labial."""
import json, subprocess, numpy as np, os
FPS, DUR = 30, 150.0
FALAS = [('g01', 'N', 0.4), ('r01', 'N', 8.5), ('m01', 'M', 14.3), ('v01', 'V', 18.8), ('n01', 'N', 22.0), ('v02', 'V', 28.3),
         ('b01', 'B', 34.0), ('s01', 'S', 40.0), ('n02', 'N', 47.5), ('v03', 'V', 53.2), ('n03', 'N', 59.0), ('n04', 'N', 77.5),
         ('v04', 'V', 88.0), ('n05', 'N', 89.6), ('s02', 'S', 96.5), ('n06', 'N', 104.8), ('n07', 'N', 124.0), ('n08', 'N', 141.0)]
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
    json.dump({k: [round(float(v), 3) for v in a] for k, a in lip.items()}, open(os.path.join(here, '..', '..', 'motor2d', 'lipsync_he03.json'), 'w'))
    print('ok')
