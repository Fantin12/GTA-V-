// Renderiza video.html quadro a quadro e gera o MP4 com ffmpeg.
// Uso: node render.js timing.json saida.mp4 [narracao] [musica] [impactos]
//      node render.js timing.json --stills pasta   (só alguns quadros de teste)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const [timingFile, out, voice, music] = process.argv.slice(2);
const timing = JSON.parse(fs.readFileSync(timingFile, 'utf8'));
const FPS = 30;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.addInitScript(t => { window.HEADLESS = true; window.TIMES = t.times; window.LINES = t.lines; if (t.starts) window.STARTS = t.starts; }, timing);
  await page.goto('file://' + path.resolve(__dirname, process.env.PAGE || 'video.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.photosReady ? window.photosReady() : 0);
  const total = timing.times[timing.times.length - 1];

  if (out === '--stills') {
    const dir = voice; fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < timing.times.length - 1; i++) {
      const t = timing.times[i] + (timing.times[i + 1] - timing.times[i]) * 0.7;
      await page.evaluate(([t, f]) => render(t, f), [t, Math.floor(t * FPS)]);
      await page.screenshot({ path: `${dir}/cena${i + 1}.jpg`, type: 'jpeg', quality: 80 });
    }
    await browser.close(); return;
  }

  // Entradas: 0 vídeo, 1 narração, 2 música, 3 impactos (opcional)
  const sfx = process.argv[6];
  const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-'];
  if (voice) args.push('-i', voice);
  if (music) args.push('-i', music);
  if (sfx) args.push('-i', sfx);
  if (voice && music) {
    let f = `[1:a]asplit=2[v][vk];[2:a]volume=0.30,afade=t=in:d=1.5,afade=t=out:st=${total - 2.5}:d=2.5[m];` +
      `[m][vk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=500[md];`;
    f += sfx ? `[md][v][3:a]amix=inputs=3:normalize=0,alimiter=limit=0.95[a]` : `[md][v]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]`;
    args.push('-filter_complex', f, '-map', '0:v', '-map', '[a]');
  } else if (voice) {
    args.push('-map', '0:v', '-map', '1:a');
  }
  args.push('-t', String(total), '-c:v', 'libx264', '-preset', 'medium', '-crf', '25', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });

  const frames = Math.ceil(total * FPS);
  for (let f = 0; f < frames; f++) {
    await page.evaluate(([t, f]) => render(t, f), [f / FPS, f]);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 150 === 0) console.log(`quadro ${f}/${frames}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();
  console.log('VIDEO:', out);
})();
