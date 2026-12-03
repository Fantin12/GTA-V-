// HORAS EXTRAS — T1·EP4 "A Mina Abandonada" (2D, 2:30) — segue serie2/05-manual-retencao.md
import * as H from './lib2.js';
import * as W from './lib3.js';
import * as L from './lib.js';
const { el, g, ease, clamp, rel, grad } = L;
const lip = await (await fetch('/lipsync_he04.json')).json();
const boca = (who, t) => { const a = lip[who] || []; return a[Math.max(0, Math.min(a.length - 1, Math.floor(t * 30)))] || 0; };
const cenas = [];
const cena = (...rs) => { const c = g(); c.rs = rs; cenas.push(c); return c; };
const pisca = (t, ph = 0) => (Math.sin(t * 1.9 + ph) > 0.985 ? 1 : 0);
const texto = (parent, x, y, s, cor, txt, extra = {}) => { const e = el('text', { x, y, 'text-anchor': 'middle', 'font-family': 'Anton', 'font-size': s, fill: cor, ...extra }, parent); e.textContent = txt; return e; };
const vinheta = (parent, op = 0.7) => el('rect', { width: 1080, height: 1920, fill: grad([[0, 'rgba(0,0,0,0)'], [0.6, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${op})`]], { radial: true, cx: 0.5, cy: 0.5, r: 0.75 }) }, parent);
const busto = (gg, s, y = 0) => gg.setAttribute('transform', `translate(540 1920) scale(${s}) translate(-540 ${-1920 + y})`);
const SALDO0 = 828.40, SALDO1 = 1608.40, REL = '55a 04m 12d';
const KILLS = [55, 57, 59, 61, 63, 65];
const CRAVA = 85.5;
const ganho = (t) => KILLS.filter((k) => t >= k).length * 25 + (t >= 93.5 ? 1200 : 0);

// ---------- S1 gancho: olhos amarelos no escuro ----------
const S1 = cena([0, 8]);
W.minaTunel(S1, { fundo: true });
const escuro = el('rect', { width: 1080, height: 1920, fill: '#000', opacity: 0.6 }, S1);
const olhos1 = g({}, S1), ol1 = Array.from({ length: 34 }, (_, i) => { const gg = g({ transform: `translate(${60 + (i * 193) % 960} ${420 + (i * 131) % 1000})` }, olhos1); for (const s of [-1, 1]) el('circle', { cx: s * 14, r: 9, fill: '#ffd400' }, gg); return { gg, t0: 0.3 + (i % 17) * 0.22 }; });
const her1g = g({}, S1), her1 = L.vitoriosoCorpo(her1g);
const pedra1 = el('circle', { r: 14, fill: '#9a9a9a' }, S1);
const fais1 = el('circle', { cx: 420, cy: 1380, r: 80, fill: L.P.brilho, opacity: 0 }, S1);
vinheta(S1, 0.85);

// ---------- S0 votação anterior ----------
const S0 = cena([8, 13]);
el('rect', { width: 1080, height: 1920, fill: '#06080c' }, S0);
texto(S0, 540, 520, 64, '#5ef0d8', 'EPISÓDIO ANTERIOR');
texto(S0, 540, 640, 76, '#fff', 'GASTA R$ 800 NA ARMADURA?');
const barras = [['A) SIM', 33, '#8a90a0'], ['B) NÃO', 67, '#ffd400']].map(([n, p, c], i) => {
  const gg = g({ transform: `translate(140 ${820 + i * 220})` }, S0);
  el('rect', { width: 800, height: 140, rx: 20, fill: 'rgba(255,255,255,0.06)' }, gg);
  const b = el('rect', { width: 0, height: 140, rx: 20, fill: c, opacity: 0.85 }, gg);
  const tn = el('text', { x: 30, y: 92, 'font-family': 'Anton', 'font-size': 64, fill: '#0a0a0a' }, gg); tn.textContent = n;
  const tp = el('text', { x: 770, y: 92, 'text-anchor': 'end', 'font-family': 'Anton', 'font-size': 64, fill: '#fff' }, gg);
  return { b, tp, p };
});
const dec0 = texto(S0, 540, 1380, 76, '#ffd400', 'A PLATEIA DECIDIU', { opacity: 0 });

// ---------- S2 título ----------
const S2 = cena([13, 14.3]);
el('rect', { width: 1080, height: 1920, fill: '#06080c' }, S2);
const tit2 = g({}, S2);
texto(tit2, 540, 860, 190, '#ffd400', 'HORAS', { 'paint-order': 'stroke', stroke: '#3a2a00', 'stroke-width': 14 });
texto(tit2, 540, 1060, 190, '#ffffff', 'EXTRAS', { 'paint-order': 'stroke', stroke: '#000', 'stroke-width': 14 });
texto(tit2, 540, 1190, 60, '#5ef0d8', 'T1 · EP4 — A MINA ABANDONADA');

// ---------- S3 mãos cortadas + Brasa + quarto ----------
const S3 = cena([14.3, 30]);
const quarto = H.quartoNoite(S3);
el('rect', { width: 1080, height: 1920, fill: 'rgba(20,16,30,0.35)' }, S3);
const mao = g({ transform: 'translate(540 1180)' }, S3);
el('path', { d: 'M-220 300 L-160 -40 Q-150 -120 -90 -110 L-60 -240 Q-40 -290 -10 -240 L0 -120 L20 -270 Q45 -310 65 -260 L60 -110 L95 -230 Q120 -270 140 -220 L120 -60 L170 -130 Q200 -150 210 -110 L150 80 L120 300 Z', fill: '#cf8656' }, mao);
for (const [x, y, r] of [[-110, -40, 20], [10, -150, -15], [90, -60, 30], [-40, 60, 10]]) el('path', { d: `M${x - 30} ${y} l60 ${r / 3}`, stroke: '#a01818', 'stroke-width': 7, 'stroke-linecap': 'round' }, mao);
el('rect', { x: -60, y: -30, width: 120, height: 60, rx: 14, fill: '#f4efe6', transform: 'rotate(-12)' }, mao);
const gato3g = g({}, S3), gato3 = L.brasa(gato3g);
const lingua = el('path', { d: 'M0 0 q10 18 20 0', fill: '#e86a8a', opacity: 0 }, S3);
const v3g = g({}, S3), v3 = H.vitorBusto(v3g, { macacao: false, curativo: true });
vinheta(S3, 0.6);
const hud3 = H.relogioHUD(S3), sal3 = H.saldoHUD(S3);
const pix3 = H.pixels(S3, 4);

// ---------- S4 Bram + missão ----------
const S4 = cena([30, 44]);
el('rect', { width: 1080, height: 1920, fill: grad([[0, '#3a2418'], [1, '#140a06']]) }, S4);
el('rect', { x: 60, y: 300, width: 400, height: 500, rx: 200, fill: '#1a0e08' }, S4);
const forja4 = L.fogo(S4, 260, 760, 0.8, 9);
el('rect', { y: 1800, width: 1080, height: 120, fill: '#0e0806' }, S4);
const pix4 = H.pixels(S4, 6);
const bram4g = g({}, S4), bram4 = L.bram(bram4g);
const esc4 = g({}, S4); L.escudoTorre(esc4, { s: 0.6 });
const perg = g({ opacity: 0 }, S4);
el('rect', { x: 150, y: 520, width: 780, height: 600, rx: 16, fill: '#f0e2c0', stroke: '#a8843a', 'stroke-width': 10 }, perg);
texto(perg, 540, 620, 48, '#5a3a10', 'MISSÃO SOLO');
texto(perg, 540, 730, 84, '#2a1a08', 'MINA ABANDONADA');
const gob4 = W.goblin(g({ transform: 'translate(540 1030) scale(0.38)' }, perg), { rei: true });
texto(perg, 540, 1100, 64, '#1e8a3a', 'ATÉ R$ 1.200');
const fag4 = H.poeira(S4, 30, 12, 'rgba(255,170,60,0.7)');
vinheta(S4, 0.6);
const hudJ4 = H.hudJogo(S4), hud4 = H.relogioHUD(S4, { modo: 'jogo' }), sal4 = H.saldoHUD(S4, { rotulo: 'GANHO DA NOITE' });

// ---------- S5 emboscada na mina ----------
const S5 = cena([44, 70]);
const mina5 = W.minaTunel(S5);
const gobs = KILLS.map((k, i) => { const gb = W.goblin(g({}, S5), { seed: i + 1 }); gb.k = k; gb.lado = i % 2 ? 1 : -1; return gb; });
const atir = [0, 1].map((i) => { const gb = W.goblin(g({ transform: `translate(${i ? 900 : 180} 760) scale(${i ? -0.7 : 0.7} 0.7)` }, S5), { seed: 9 + i }); return gb; });
const corda = el('path', { d: '', fill: 'none', stroke: '#c8a870', 'stroke-width': 8 }, S5);
const her5g = g({}, S5), her5 = L.vitoriosoCorpo(her5g);
const tinc = g({ fill: '#ffd060' }, S5), tis = Array.from({ length: 12 }, () => el('circle', { r: 5 }, tinc));
const flash5 = el('rect', { width: 1080, height: 1920, fill: '#ffe8a0', opacity: 0 }, S5);
const nums5 = H.numerosTempo(S5, '#3fd26a', '#0a3a1a');
vinheta(S5, 0.55);
const hudJ5 = H.hudJogo(S5), hud5 = H.relogioHUD(S5, { modo: 'jogo' }), sal5 = H.saldoHUD(S5, { rotulo: 'GANHO DA NOITE' });

// ---------- S6 flash: prata x cobre ----------
const S6 = cena([70, 73]);
const q6 = L.quadro(S6);
const fios = [['#c8ccd6', 'PRATA', 1], ['#e89a5a', 'COBRE', 0.94]].map(([c, n, k], i) => { const y = 600 + i * 260; el('rect', { x: 180, y, width: 720, height: 60, rx: 30, fill: c }, q6); texto(q6, 180, y - 30, 48, c, n, { 'text-anchor': 'start' }); const e = g({ fill: '#ffd400' }, q6); const es = Array.from({ length: 7 }, () => el('circle', { r: 10, cy: y + 30 }, e)); return { es, k }; });
const rot6 = L.rotulo(q6, 540, 1200, 'SÓ A PRATA CONDUZ', { size: 72 });
const rot6b = L.rotulo(q6, 540, 1290, 'MELHOR QUE O COBRE', { size: 72, cor: '#9fe6ee' });

// ---------- S7 Rei Goblin no carrinho ----------
const S7 = cena([73, 77], [80, 100]);
const mina7 = W.minaTunel(S7);
const tremor = el('rect', { width: 1080, height: 1920, fill: 'rgba(0,0,0,0)' }, S7);
const carG = g({}, S7), car = W.carrinho(carG);
const reiG = g({}, S7), rei = W.goblin(reiG, { rei: true, seed: 5 });
const her7g = g({}, S7), her7 = L.vitoriosoCorpo(her7g);
const flash7 = el('rect', { width: 1080, height: 1920, fill: '#fff4c0', opacity: 0 }, S7);
const big7 = texto(S7, 540, 560, 160, '#3fd26a', '+R$ 1.200', { 'paint-order': 'stroke', stroke: '#0a3a1a', 'stroke-width': 14, opacity: 0 });
const minerio = g({ opacity: 0 }, S7); el('path', { d: 'M780 1500 l60 -90 l70 30 l30 80 l-70 60 l-80 -20 Z', fill: '#5a6aa0', stroke: '#c8d4ff', 'stroke-width': 6 }, minerio); el('circle', { cx: 860, cy: 1500, r: 110, fill: 'rgba(160,190,255,0.25)' }, minerio);
const plat7 = H.plateia(S7, [['bia_gamer', 'O REI VOOU KKKKK'], ['jp_lol', 'parede humana'], ['kaique.07', 'R$1.200!!!'], ['lu_streams', 'escudo de bronze vem aí']], 51);
vinheta(S7, 0.6);
const hudJ7 = H.hudJogo(S7), hud7 = H.relogioHUD(S7, { modo: 'jogo' }), sal7 = H.saldoHUD(S7, { rotulo: 'GANHO DA NOITE' });
const S7b = cena([77, 80]);
el('rect', { width: 1080, height: 1920, fill: '#120a06' }, S7b);
const card7 = g({}, S7b);
const reiCard = W.goblin(g({ transform: 'translate(540 1780) scale(1.0)' }, card7), { rei: true, seed: 5 });
texto(card7, 540, 520, 56, '#ff8a8a', 'CHEFE');
texto(card7, 540, 650, 110, '#c87a3a', 'REI GOBLIN', { 'paint-order': 'stroke', stroke: '#000', 'stroke-width': 10 });
texto(card7, 540, 770, 110, '#c87a3a', 'FERRUGEM', { 'paint-order': 'stroke', stroke: '#000', 'stroke-width': 10 });

// ---------- S8 forja: escudo de bronze ----------
const S8 = cena([100, 110]);
el('rect', { width: 1080, height: 1920, fill: grad([[0, '#3a2418'], [1, '#140a06']]) }, S8);
const forja8 = L.fogo(S8, 200, 900, 1.0, 3);
const bigorna = g({}, S8); el('path', { d: 'M560 1460 h360 l-50 80 h-90 v130 h90 v70 h-300 v-70 h90 v-130 h-90 Z', fill: '#3a3a44' }, bigorna);
const esc8 = g({ transform: 'translate(740 1300) rotate(-90) scale(0.45)' }, S8); L.escudoTorre(esc8, {});
const bronze8 = el('rect', { x: 560, y: 1180, width: 360, height: 240, rx: 40, fill: '#c87a3a', opacity: 0, style: 'mix-blend-mode:multiply' }, S8);
const bram8g = g({}, S8), bram8 = L.bram(bram8g);
const fais8 = g({ fill: '#ffd060' }, S8), fs8 = Array.from({ length: 20 }, (_, i) => ({ e: el('circle', { r: 6 }, fais8), a: (i / 20) * Math.PI * 2 }));
const item8 = W.janelaItem(S8, { nome: 'ESCUDO DO PORTÃO', grau: 'GRAU BRONZE', atributo: 'DEFESA +18' });
vinheta(S8, 0.55);

// ---------- S9 acordar + extrato ----------
const S9 = cena([110, 128]);
el('rect', { width: 1080, height: 1920, fill: grad([[0, '#5a7aa0'], [1, '#2a3a50']]) }, S9);
const desp9 = g({ transform: 'translate(260 520)' }, S9);
el('rect', { x: -170, y: -90, width: 340, height: 180, rx: 30, fill: '#1a1a1e' }, desp9); texto(desp9, 0, 45, 120, '#e83a3a', '09:10');
texto(S9, 260, 680, 50, '#fff', 'SÁBADO');
const v9g = g({}, S9), v9 = H.vitorBusto(v9g, { macacao: false, curativo: true });
vinheta(S9, 0.5);
const cel9 = g({}, S9); el('rect', { width: 1080, height: 1920, fill: 'rgba(5,8,14,0.85)' }, cel9);
const ext9 = H.extrato(cel9, [[150, '6 GOBLINS'], [1200, 'REI GOBLIN FERRUGEM'], [-270, 'TAXA DE SERVIÇO (20%)'], [-300, 'FORJA DO ESCUDO BRONZE']], SALDO0, SALDO1, `${REL} · sem perdas`);
const hud9 = H.relogioHUD(S9), sal9 = H.saldoHUD(S9);

// ---------- S10 a porta do corvo ----------
const S10 = cena([128, 139]);
const porta = W.portaCorvo(S10);
const her10g = g({}, S10), her10 = L.vitoriosoCorpo(her10g);
vinheta(S10, 0.7);
const hud10 = H.relogioHUD(S10, { modo: 'jogo' }), sal10 = H.saldoHUD(S10);

// ---------- FIM votação ----------
const FIM = cena([139, 150.1]);
el('rect', { width: 1080, height: 1920, fill: '#000' }, FIM);
texto(FIM, 540, 560, 64, '#5ef0d8', 'HORAS EXTRAS · EP4');
texto(FIM, 540, 760, 84, '#fff', 'ELE VOLTA PRA ABRIR');
texto(FIM, 540, 870, 84, '#c8ccd6', 'A PORTA DO CORVO?');
const opc = [['A) SIM, AMANHÃ', 1080], ['B) NÃO, É CEDO DEMAIS', 1240]].map(([t, y], i) => { const gg = g({}, FIM); el('rect', { x: 110, y: y - 90, width: 860, height: 120, rx: 22, fill: 'none', stroke: '#ffd400', 'stroke-width': 6 }, gg); texto(gg, 540, y, i ? 62 : 76, i ? '#fff' : '#ffd400', t); return gg; });
texto(FIM, 540, 1430, 60, '#b4b4b4', 'A PLATEIA DECIDE · COMENTA AÍ');
const hudF = H.relogioHUD(FIM), salF = H.saldoHUD(FIM);

const corte = L.cortes(cenas);
const leg = L.legendas(L.svg, [
  [0.4, 2.6, [['DEZENAS DE', 0], ['OLHOS AMARELOS.', 1]]], [2.7, 4.9, [['E ELE ESTAVA', 0], ['SOZINHO.', 1]]],
  [8.5, 10.6, [['ELE GUARDOU', 0], ['O DINHEIRO.', 1]]], [10.7, 12.8, [['NADA DE', 0], ['ARMADURA.', 1]]],
  [14.8, 17.6, [['MÃOS CORTADAS', 0], ['PELO COBRE.', 1]]], [17.7, 20.2, [['O BRASA LAMBEU', 0], ['O CURATIVO.', 1]]],
  [20.6, 24.3, [['AMANHÃ É SÁBADO.', 1], ['DÁ PRA JOGAR MAIS.', 0]]],
  [30.8, 33.7, [['ME TRAZ', 0], ['FERRO-ESTRELA.', 1]]], [33.8, 36.6, [['E EU FAÇO UM ESCUDO', 0], ['DE BRONZE.', 1]]],
  [37.5, 40.4, [['MISSÃO SOLO:', 0], ['MINA ABANDONADA.', 1]]], [40.5, 43.5, [['ATÉ', 0], ['R$ 1.200.', 1]]],
  [44.5, 47.2, [['GOBLINS DE', 0], ['EMBOSCADA.', 1]]], [47.3, 49.9, [['ESTILINGUE.', 1], ['ARMADILHA.', 0]]],
  [50.5, 53.5, [['EU SOU', 0], ['UMA PAREDE.', 1]]], [56.0, 59.1, [['6 GOBLINS.', 1], ['R$ 25 CADA.', 0]]],
  [73.5, 76.5, [['OS TRILHOS', 0], ['TREMERAM.', 1]]], [81.0, 82.5, [['VEM COM', 0], ['TUDO!', 1]]],
  [86.5, 88.6, [['CRAVOU O ESCUDO', 0], ['NOS TRILHOS.', 1]]], [88.7, 92.3, [['O CARRINHO CAPOTOU.', 0], ['O REI VOOU.', 1]]],
  [93.0, 98.6, [['REI GOBLIN:', 0], ['R$ 1.200.', 1]]],
  [101.0, 105.3, [['BRONZE.', 1], ['AGORA SIM.', 0]]],
  [111.0, 114.5, [['R$ 1.350', 1], ['NA NOITE.', 0]]], [114.6, 118.2, [['MENOS TAXA,', 0], ['MENOS FORJA.', 1]]],
  [129.0, 132.0, [['UMA PORTA COM UM', 0], ['CORVO DE PRATA.', 1]]], [132.1, 135.4, [['ELE VOLTA', 0], ['PRA ABRIR?', 1]]],
  [141.0, 143.4, [['A OU B?', 1], ['COMENTA AÍ.', 0]]],
]);

// =====================================================================
window.DUR = 150;
window.renderAt = (t) => {
  for (const c of cenas) c.style.display = c.rs.some(([a, b]) => t >= a && t < b) ? '' : 'none';
  if (t < 8) {
    ol1.forEach((o) => o.gg.setAttribute('opacity', t > o.t0 ? (Math.sin(t * 2 + o.t0 * 9) > -0.85 ? 1 : 0) : 0));
    her1g.setAttribute('transform', `translate(540 1860) scale(${0.8 + 0.02 * t})`); her1.set({ expr: t > 5 ? 'bravo' : 'serio', crava: t > 6 && t < 6.6 ? 1 : 0, piscar: pisca(t) });
    const k = rel(t, 5.5, 6.2); pedra1.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); pedra1.setAttribute('cx', 980 - 560 * k); pedra1.setAttribute('cy', 700 + 680 * k);
    fais1.setAttribute('opacity', t > 6.2 && t < 6.6 ? 0.9 : 0);
    S1.setAttribute('transform', t > 6.2 && t < 6.5 ? `translate(${10 * Math.sin(t * 90)} 0)` : '');
  }
  if (t >= 8 && t < 13) { const t0 = t - 8; barras.forEach((b, i) => { const k = ease((t0 - 0.4 - i * 0.2) / 1.2); b.b.setAttribute('width', 8 * b.p * k); b.tp.textContent = Math.round(b.p * k) + '%'; }); dec0.setAttribute('opacity', ease((t0 - 2.0) / 0.4)); }
  if (t >= 13 && t < 14.3) tit2.setAttribute('opacity', ease((t - 13) / 0.3));
  if (t >= 14.3 && t < 30) {
    quarto.set(t, '23:10');
    const fala = t >= 20.4; mao.style.display = fala ? 'none' : ''; v3g.style.display = fala ? '' : 'none';
    mao.setAttribute('transform', `translate(540 ${1180 + 10 * Math.sin(t)})`);
    gato3g.setAttribute('transform', `translate(${fala ? 820 : 1180 - 380 * ease(rel(t, 16.5, 18))} 1860) scale(0.9)`); gato3.set({ t });
    lingua.setAttribute('transform', 'translate(700 1650)'); lingua.setAttribute('opacity', !fala && t > 18 && Math.sin(t * 12) > 0 ? 1 : 0);
    busto(v3g, 0.92); v3.set({ boca: boca('V', t), expr: 'riso', piscar: t > 26 ? 1 : pisca(t) });
    hud3.set({ texto: REL, show: 1, cor2: '#ff4040' }); sal3.set({ valor: SALDO0, show: 1 });
    pix3.set(rel(t, 28.3, 30));
  }
  if (t >= 30 && t < 44) {
    forja4.set(t); fag4.set(t); pix4.set(1 - rel(t, 30, 31));
    bram4g.setAttribute('transform', 'translate(320 1840) scale(0.95)'); bram4.set({ boca: boca('B', t), expr: 'neutro', piscar: pisca(t) });
    esc4.setAttribute('transform', `translate(780 1350) rotate(${4 * Math.sin(t * 2)})`);
    const kp = ease((t - 37.3) / 0.4); perg.setAttribute('opacity', kp); perg.setAttribute('transform', `translate(540 820) scale(${0.8 + 0.2 * kp}) translate(-540 -820)`); gob4.set({ t });
    hudJ4.set({ nivel: 7 }); hud4.set({ texto: REL, show: 1 }); sal4.set({ valor: 0, show: 1 });
  }
  if (t >= 44 && t < 70) {
    mina5.set(t);
    atir.forEach((a, i) => { const per = (t - 44 + i * 1.3) % 2.6; a.set({ t, atira: t < 54 ? per : -1 }); a.g.style.display = t < 54 ? '' : 'none'; });
    const kc = rel(t, 47.6, 48.4); corda.setAttribute('d', kc > 0 && kc < 2 ? `M0 1500 Q540 ${1500 + 80 * Math.sin(t * 8)} 1080 1500` : '');
    let crava = 0;
    gobs.forEach((gb) => {
      const ini = gb.k - 2.6, d = t - gb.k, k = ease(rel(t, ini, gb.k)), x = 540 + gb.lado * (760 - 450 * k);
      gb.g.style.display = t > ini && d < 1.2 ? '' : 'none'; gb.g.setAttribute('opacity', d > 0.6 ? clamp(1 - (d - 0.6) / 0.6) : 1);
      gb.g.setAttribute('transform', `translate(${x} 1720) scale(${-gb.lado * 1.15} 1.15)`); gb.set({ t, anda: d < 0 ? 1 : 0, morto: d > 0 });
      if (d > -0.15 && d < 0.35) crava = Math.max(crava, d < 0 ? 1 + d / 0.15 : 1 - d / 0.35);
    });
    const tink = [45.6, 46.9, 48.2, 49.5, 50.8, 52.1].filter((x) => t >= x).pop(), dt = tink ? t - tink : 9;
    tis.forEach((e, i) => { if (dt > 0.4) { e.setAttribute('cx', -99); return; } const a = (i / 12) * Math.PI * 2; e.setAttribute('cx', 460 + Math.cos(a) * 220 * dt); e.setAttribute('cy', 1300 + Math.sin(a) * 220 * dt); });
    her5g.setAttribute('transform', 'translate(540 1760) scale(0.88)'); her5.set({ crava: ease(Math.max(crava, dt < 0.3 ? 0.6 : 0)), expr: 'bravo', boca: boca('V', t), piscar: pisca(t) });
    const ult = KILLS.filter((k) => t >= k).pop(), dk = ult ? t - ult : 9;
    flash5.setAttribute('opacity', dk < 0.25 ? 0.3 * (1 - dk / 0.25) : 0);
    S5.setAttribute('transform', dk < 0.2 ? `translate(${9 * Math.sin(t * 95)} ${7 * Math.cos(t * 80)})` : '');
    nums5.set(t, KILLS.map((k, i) => [k, 540 + (i % 2 ? 1 : -1) * 280, 1250, '+R$ 25']));
    hudJ5.set({ nivel: ult ? 8 : 7, hp: 1 - 0.05 * KILLS.filter((k) => t >= k).length, fadiga: 0.35 }); hud5.set({ texto: REL, show: 1 });
    sal5.set({ valor: ganho(t), show: 1, deltaTxt: '+R$ 25', deltaK: dk < 1 ? 1 - dk : 0 });
  }
  if (t >= 70 && t < 73) { const u = t - 70; fios.forEach((f) => f.es.forEach((e, i) => e.setAttribute('cx', 200 + ((u * 300 * f.k + i * 100) % 680)))); const s = ease((u - 0.5) / 0.3); rot6.setAttribute('opacity', s); rot6b.setAttribute('opacity', s); }
  if ((t >= 73 && t < 77) || (t >= 80 && t < 100)) {
    mina7.set(t);
    const trem = t < 86 ? 6 * ease(rel(t, 73.5, 85)) : 0;
    S7.setAttribute('transform', trem > 0 || (t > CRAVA && t < CRAVA + 0.5) ? `translate(${(trem + (t > CRAVA && t < CRAVA + 0.5 ? 14 : 0)) * Math.sin(t * 80)} ${trem * 0.7 * Math.cos(t * 67)})` : '');
    const kc = ease(rel(t, 80, CRAVA)), vira = ease(rel(t, CRAVA, CRAVA + 0.6));
    const cx = 1500 - 820 * kc + 60 * vira;
    carG.style.display = t > 80 ? '' : 'none';
    carG.setAttribute('transform', `translate(${cx} ${1690 - 140 * Math.sin(vira * Math.PI / 2)}) rotate(${-140 * vira})`); car.set(t, t < CRAVA ? 1 : 0);
    const voo = ease(rel(t, CRAVA, CRAVA + 1.8));
    const rx = t < CRAVA ? cx : cx - 700 * voo, ry = t < CRAVA ? 1530 : 1530 - 900 * Math.sin(voo * Math.PI) + 220 * voo;
    reiG.style.display = t > 80 && t < 99 ? '' : 'none';
    reiG.setAttribute('transform', `translate(${rx} ${ry}) rotate(${t > CRAVA ? -720 * voo : 0}) scale(-0.75 0.75)`); rei.set({ t, morto: t > CRAVA + 1.8 });
    const dc = t - CRAVA, crava = dc > -0.2 && dc < 1.2 ? (dc < 0 ? 1 + dc / 0.2 : 1) : 0;
    her7g.setAttribute('transform', `translate(${380 - 60 * ease(rel(t, 84, CRAVA))} 1800) scale(0.88)`); her7.set({ crava: ease(crava), expr: t > 93 ? 'riso' : 'bravo', boca: boca('V', t), piscar: pisca(t) });
    flash7.setAttribute('opacity', dc > 0 && dc < 0.3 ? 0.6 * (1 - dc / 0.3) : 0);
    big7.setAttribute('opacity', t > 93.5 && t < 98.5 ? 1 : 0); big7.setAttribute('transform', `translate(540 560) scale(${1 + 0.06 * Math.sin(t * 6)}) translate(-540 -560)`);
    minerio.setAttribute('opacity', ease((t - 95.5) / 0.4));
    plat7.g.style.display = t > 92.5 ? '' : 'none'; plat7.set(t - 93, Math.round(2400 + 800 * ease((t - 92.5) / 2)));
    hudJ7.set({ nivel: t > 93 ? 9 : 8, hp: 0.7, fadiga: 0.45 }); hud7.set({ texto: REL, show: 1 });
    sal7.set({ valor: ganho(t), show: 1, deltaTxt: '+R$ 1.200', deltaK: t > 93.5 && t < 95.5 ? 1 : 0 });
  }
  if (t >= 77 && t < 80) { reiCard.set({ t }); card7.setAttribute('transform', `translate(540 960) scale(${1.05 - 0.05 * ease((t - 77) / 0.4)}) translate(-540 -960)`); }
  if (t >= 100 && t < 110) {
    forja8.set(t);
    bram8g.setAttribute('transform', 'translate(330 1860) scale(0.95)'); bram8.set({ boca: boca('B', t), expr: 'riso', piscar: pisca(t) });
    const bat = (t * 2.2) % 1; bronze8.setAttribute('opacity', 0.75 * ease(rel(t, 101, 104)));
    fs8.forEach((f) => { const d = bat; f.e.setAttribute('cx', 740 + Math.cos(f.a) * 260 * d); f.e.setAttribute('cy', 1300 + Math.sin(f.a) * 160 * d - 100 * d); f.e.setAttribute('opacity', t < 105.5 ? 1 - d : 0); });
    item8.setAttribute('opacity', ease((t - 105.6) / 0.3)); item8.setAttribute('transform', `translate(540 780) scale(${0.85 + 0.15 * ease((t - 105.6) / 0.3)}) translate(-540 -780)`);
  }
  if (t >= 110 && t < 128) {
    const u = t - 110; busto(v9g, 0.95 + 0.008 * u); v9.set({ piscar: u < 0.6 ? 1 : pisca(t), expr: u > 1 ? 'riso' : 'neutro' });
    cel9.style.display = t >= 114 ? '' : 'none'; ext9.set(rel(t, 114.3, 119));
    ext9.g.setAttribute('transform', `translate(540 ${1000 + 900 * (1 - ease((t - 114) / 0.4))})`);
    const kd = ease(rel(t, 118.3, 119.5)); hud9.set({ texto: REL, show: 1 }); sal9.set({ valor: SALDO0 + (SALDO1 - SALDO0) * kd, show: 1, deltaTxt: '+R$ 780,00', deltaK: t > 118.3 ? 1 : 0 });
  }
  if (t >= 128 && t < 139) {
    porta.set(t); porta.g.setAttribute('transform', `translate(540 980) scale(${1 + 0.03 * (t - 128)}) translate(-540 -980)`);
    her10g.setAttribute('transform', `translate(${200 + 60 * ease(rel(t, 128, 132))} 1900) scale(0.75)`); her10.set({ expr: 'surpreso', piscar: pisca(t) });
    hud10.set({ texto: REL, show: 1 }); sal10.set({ valor: SALDO1, show: 1 });
  }
  if (t >= 139) { opc.forEach((o, i) => o.setAttribute('opacity', ease((t - 139.6 - i * 0.4) / 0.4))); hudF.set({ texto: REL, show: 1 }); salF.set({ valor: SALDO1, show: 1 }); }
  corte.set(t);
  leg.set(t);
  return true;
};
L.pronto();
