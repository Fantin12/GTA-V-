"""Versão 2 (ritmo viral): falas 8% mais rápidas, quase sem pausa, whoosh + impacto em cada corte."""
import json, subprocess
A = "audio"
lines = json.load(open("roteiro.json"))
run = lambda *a: subprocess.run(["ffmpeg","-y","-loglevel","error",*a], check=True)
dur = lambda f: float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
TEMPO = 1.08
# acelera e corta silêncio do começo/fim de cada fala
for i in range(len(lines)):
    run("-i", f"{A}/linha{i}.mp3", "-af",
        f"silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={TEMPO}",
        "-ar","48000","-ac","2", f"{A}/v2_linha{i}.wav")
GAP = [0.10, 0.15, 0.08, 0.08, 0.06, 0.06, 0.10, 0.10, 0.08, 0]
t = 0.12; starts = []
for i in range(len(lines)):
    starts.append(t); t += dur(f"{A}/v2_linha{i}.wav") + GAP[i]
total = round(t + 1.1, 2)
times = [0] + [round(s - 0.04, 2) for s in starts[1:]] + [total]
json.dump({"times": times, "lines": lines, "starts": [round(s,3) for s in starts]},
          open("timing_v2.json","w"), ensure_ascii=False, indent=1)
inp = sum([["-i", f"{A}/v2_linha{i}.wav"] for i in range(len(lines))], [])
flt = "".join(f"[{i}:a]adelay={int(s*1000)}|{int(s*1000)}[a{i}];" for i, s in enumerate(starts))
flt += "".join(f"[a{i}]" for i in range(len(lines))) + f"amix=inputs={len(lines)}:normalize=0,apad=whole_dur={total}[o]"
run(*inp, "-filter_complex", flt, "-map", "[o]", f"{A}/narracao_v2.wav")
# whoosh (ruído com filtro subindo) + impacto grave
run("-f","lavfi","-i","anoisesrc=d=0.45:c=pink:r=48000:a=0.6",
    "-af","highpass=f=300,lowpass=f=6000,afade=t=in:d=0.3:curve=exp,afade=t=out:st=0.3:d=0.15,volume=0.7","-ac","2",f"{A}/whoosh.wav")
run("-f","lavfi","-i","aevalsrc='0.9*sin(2*PI*(38+60*exp(-8*t))*t)*exp(-4*t)':s=48000:d=1.2","-ac","2",f"{A}/boom.wav")
cuts = times[1:-1]
inp, flt, n = [], "", 0
for c in cuts:
    for f, off in (("whoosh.wav", -0.32), ("boom.wav", 0.0)):
        ms = max(0, int((c+off)*1000)); inp += ["-i", f"{A}/{f}"]; flt += f"[{n}:a]adelay={ms}|{ms}[b{n}];"; n += 1
flt += "".join(f"[b{i}]" for i in range(n)) + f"amix=inputs={n}:normalize=0,volume=0.75,apad=whole_dur={total}[o]"
run(*inp, "-filter_complex", flt, "-map", "[o]", f"{A}/impactos_v2.wav")
print("total", total, "times", times)
