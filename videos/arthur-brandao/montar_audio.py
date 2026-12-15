"""Junta as falas com pausas, gera timing.json (tempos das cenas) e a trilha de impactos."""
import json, subprocess, sys
A = "audio"
lines = json.load(open("roteiro.json"))
dur = lambda f: float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]))
LEAD = 0.35
GAP = [0.5, 0.8, 0.55, 0.55, 0.5, 0.5, 0.8, 0.6, 0.5, 0]   # pausa depois de cada fala
t = LEAD; starts = []; parts = []
for i in range(len(lines)):
    starts.append(t); parts.append((f"{A}/linha{i}.mp3", t)); t += dur(f"{A}/linha{i}.mp3") + GAP[i]
total = round(t + 2.2, 2)
times = [0] + [round(s - 0.12, 2) for s in starts[1:]] + [total]
json.dump({"times": times, "lines": lines}, open("timing.json", "w"), ensure_ascii=False, indent=1)
# narração
inp = sum([["-i", f] for f, _ in parts], [])
flt = "".join(f"[{i}:a]adelay={int(s*1000)}|{int(s*1000)}[a{i}];" for i, (_, s) in enumerate(parts))
flt += "".join(f"[a{i}]" for i in range(len(parts))) + f"amix=inputs={len(parts)}:normalize=0,apad=whole_dur={total}[o]"
subprocess.run(["ffmpeg","-y","-loglevel","error",*inp,"-filter_complex",flt,"-map","[o]","-ar","48000","-ac","2",f"{A}/narracao.wav"],check=True)
# impacto grave + "whoosh" em cada corte
subprocess.run(["ffmpeg","-y","-loglevel","error","-f","lavfi","-i",
  "aevalsrc='0.9*sin(2*PI*(38+60*exp(-8*t))*t)*exp(-3.2*t)+0.25*(random(0)-0.5)*exp(-14*t)':s=48000:d=1.6",
  "-ac","2",f"{A}/impacto.wav"],check=True)
cuts = times[1:-1]
inp = sum([["-i", f"{A}/impacto.wav"] for _ in cuts], [])
flt = "".join(f"[{i}:a]adelay={int(c*1000)}|{int(c*1000)}[b{i}];" for i, c in enumerate(cuts))
flt += "".join(f"[b{i}]" for i in range(len(cuts))) + f"amix=inputs={len(cuts)}:normalize=0,volume=0.8,apad=whole_dur={total}[o]"
subprocess.run(["ffmpeg","-y","-loglevel","error",*inp,"-filter_complex",flt,"-map","[o]",f"{A}/impactos.wav"],check=True)
print("total", total, "times", times)
