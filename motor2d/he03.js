// HORAS EXTRAS — T1·EP3 "Revanche" (2D, 2:30) — segue serie2/05-manual-retencao.md
import * as H from './lib2.js';
import * as W from './lib3.js';
import * as L from './lib.js';
const { el, g, ease, clamp, rel, grad } = L;
const lip = await (await fetch('/lipsync_he03.json')).json();
const boca = (who, t) => { const a = lip[who] || []; return a[Math.max(0, Math.min(a.length - 1, Math.floor(t * 30)))] || 0; };
const cenas = [];
const cena = (...rs) => { const c = g(); c.rs = rs; cenas.push(c); return c; };
const pisca = (t, ph = 0) => (Math.sin(t * 1.9 + ph) > 0.985 ? 1 : 0);
const texto = (parent, x, y, s, cor, txt, extra = {}) => { const e = el('text', { x, y, 'text-anchor': 'middle', 'font-family': 'Anton', 'font-size': s, fill: cor, ...extra }, parent); e.textContent = txt; return e; };
const vinheta = (parent, op = 0.7) => el('rect', { width: 1080, height: 1920, fill: grad([[0, 'rgba(0,0,0,0)'], [0.6, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${op})`]], { radial: true, cx: 0.5, cy: 0.5, r: 0.75 }) }, parent);
const busto = (gg, s, y = 0) => gg.setAttribute('transform', `translate(540 1920) scale(${s}) translate(-540 ${-1920 + y})`);
const SALDO0 = 348.40, SALDO1 = 828.40, REL = '55a 04m 12d';
const KILLS = [57, 58.6, 60.2, 61.8, 63.4, 65, 66.6, 68.2];
const UIVO = 79.5, BLOQ = 88.8, GOLPE = 93.2;
const ganho = (t) => KILLS.filter((k) => t >= k).length * 25 + (t >= 97.5 ? 400 : 0);

// ---------- S1 gancho: escudo cravado, loba rosnando, ele volta ----------
const S1 = cena([0, 8]);
W.caverna(S1, { fundo: true });
const esc1 = g({ transform: 'translate(330 1500) rotate(-8)' }, S1); L.escudoTorre(esc1, { s: 0.8 });
const glow1 = el('circle', { cx: 330, cy: 1400, r: 260, fill: L.P.brilho, opacity: 0.25 }, S1);
const alfa1g = g({}, S1), alfa1 = W.lobo(alfa1g, { alfa: true, seed: 3 });
const her1g = g({}, S1), her1 = L.vitoriosoCorpo(her1g);
vinheta(S1, 0.85);

// ---------- S0 resultado da votação ----------
const S0 = cena([8, 12.5]);
el('rect', { width: 1080, height: 1920, fill: '#06080c' }, S0);
texto(S0, 540, 520, 64, '#5ef0d8', 'EPISÓDIO ANTERIOR');
texto(S0, 540, 640, 84, '#fff', 'CONTA PRA MÃE?');
const barras = [['A) SIM', 41, '#8a90a0'], ['B) NÃO', 59, '#ffd400']].map(([n, p, c], i) => {
  const gg = g({ transform: `translate(140 ${820 + i * 220})` }, S0);
  el('rect', { width: 800, height: 140, rx: 20, fill: 'rgba(255,255,255,0.06)' }, gg);
  const b = el('rect', { width: 0, height: 140, rx: 20, fill: c, opacity: 0.85 }, gg);
  const tn = el('text', { x: 30, y: 92, 'font-family': 'Anton', 'font-size': 64, fill: '#0a0a0a' }, gg); tn.textContent = n;
  const tp = el('text', { x: 770, y: 92, 'text-anchor': 'end', 'font-family': 'Anton', 'font-size': 64, fill: '#fff' }, gg);
  return { b, tp, p };
});
const dec0 = texto(S0, 540, 1380, 76, '#ffd400', 'A PLATEIA DECIDIU', { opacity: 0 });

// ---------- S2 título ----------
const S2 = cena([12.5, 13.8]);
el('rect', { width: 1080, height: 1920, fill: '#06080c' }, S2);
const tit2 = g({}, S2);
texto(tit2, 540, 860, 190, '#ffd400', 'HORAS', { 'paint-order': 'stroke', stroke: '#3a2a00', 'stroke-width': 14 });
texto(tit2, 540, 1060, 190, '#ffffff', 'EXTRAS', { 'paint-order': 'stroke', stroke: '#000', 'stroke-width': 14 });
texto(tit2, 540, 1190, 64, '#5ef0d8', 'T1 · EP3 — REVANCHE');

// ---------- S3 ligação da mãe + quarto ----------
const S3 = cena([13.8, 22]);
W.cozinha(S3);
el('rect', { width: 1080, height: 1920, fill: 'rgba(10,14,40,0.5)' }, S3);
const lig = W.ligacao(S3, 'MÃE');
const v3g = g({}, S3), v3 = H.vitorBusto(v3g);
vinheta(S3, 0.6);
const hud3 = H.relogioHUD(S3), sal3 = H.saldoHUD(S3);
const S3b = cena([22, 33.2]);
const quarto = H.quartoNoite(S3b);
const v3bg = g({}, S3b), v3b = H.vitorBusto(v3bg, { macacao: false, curativo: true });
const punho = g({ opacity: 0 }, S3b); el('circle', { cx: 860, cy: 1600, r: 110, fill: '#cf8656' }, punho); for (let i = 0; i < 4; i++) el('path', { d: `M${790 + i * 45} 1540 v60`, stroke: '#a86a40', 'stroke-width': 8 }, punho);
vinheta(S3b, 0.7);
const hud3b = H.relogioHUD(S3b), sal3b = H.saldoHUD(S3b);
const pix3 = H.pixels(S3b, 4);

// ---------- S4 treino com o Bram ----------
const S4 = cena([33.2, 47]);
el('rect', { width: 1080, height: 1920, fill: grad([[0, '#6ab0e8'], [0.6, '#f4dcb0'], [1, '#c8a070']]) }, S4);
el('rect', { y: 1450, width: 1080, height: 470, fill: grad([[0, '#a88a5a'], [1, '#7a5e3a']]) }, S4);
const pix4 = H.pixels(S4, 6);
const bon4 = W.boneco(g({ transform: 'translate(880 1700) scale(0.9)' }, S4));
const bram4g = g({}, S4), bram4 = L.bram(bram4g);
const her4g = g({}, S4), her4 = L.vitoriosoCorpo(her4g);
const ond4 = W.ondasProvocar(S4);
const jan4 = W.janelaHabilidade(S4);
const hudJ4 = H.hudJogo(S4), hud4 = H.relogioHUD(S4, { modo: 'jogo' }), sal4 = H.saldoHUD(S4, { rotulo: 'GANHO DA NOITE' });

// ---------- S5 onda de lobos ----------
const S5 = cena([47, 74]);
W.caverna(S5);
const ond5 = W.ondasProvocar(S5);
const lobos5 = KILLS.map((k, i) => { const l = W.lobo(g({}, S5), { seed: i + 1 }); l.k = k; l.lado = i % 2 ? 1 : -1; return l; });
const her5g = g({}, S5), her5 = L.vitoriosoCorpo(her5g);
const flash5 = el('rect', { width: 1080, height: 1920, fill: '#ffe8a0', opacity: 0 }, S5);
const nums5 = H.numerosTempo(S5, '#3fd26a', '#0a3a1a');
const plat5 = H.plateia(S5, [['bia_gamer', 'PROVOCOU TODOS KKKK'], ['kaique.07', 'R$200 já!!'], ['jp_lol', 'agora a alfa...'], ['dona_rosa', 'vai com cuidado']], 31);
vinheta(S5, 0.5);
const hudJ5 = H.hudJogo(S5), hud5 = H.relogioHUD(S5, { modo: 'jogo' }), sal5 = H.saldoHUD(S5, { rotulo: 'GANHO DA NOITE' });

// ---------- S6 flash: lobo a 60 km/h ----------
const S6 = cena([74, 77]);
const q6 = L.quadro(S6);
const lobo6 = L.loboSilhueta(q6, 470, 640, 1.2);
const lin6 = g({ stroke: '#9fe6ee', 'stroke-width': 5, 'stroke-linecap': 'round' }, q6), ls6 = Array.from({ length: 9 }, (_, i) => ({ e: el('line', {}, lin6), y: 330 + i * 45, ph: (i * 0.37) % 1 }));
const vel6 = g({ transform: 'translate(470 820)' }, q6); el('path', { d: 'M-160 0 A160 160 0 0 1 160 0', fill: 'none', stroke: 'rgba(255,255,255,0.3)', 'stroke-width': 10 }, vel6);
const pont6 = el('line', { x1: 0, y1: 0, x2: -140, y2: 0, stroke: '#ffd400', 'stroke-width': 10, 'stroke-linecap': 'round' }, vel6);
const rot6 = L.rotulo(q6, 470, 960, 'UM LOBO CORRE A 60 KM/H', { size: 70 });

// ---------- S7 Garra-Velha ----------
const S7 = cena([77, 87.6], [89.6, 104]);
W.caverna(S7, { fundo: true });
const alfa7g = g({}, S7), alfa7 = W.lobo(alfa7g, { alfa: true, seed: 3 });
const her7g = g({}, S7), her7 = L.vitoriosoCorpo(her7g);
const estrelas = g({ fill: '#ffd400' }, S7), es = [0, 1, 2].map(() => el('path', { d: 'M0 -18 L5 -5 L18 -5 L8 3 L12 17 L0 9 L-12 17 L-8 3 L-18 -5 L-5 -5 Z' }, estrelas));
const bau7 = W.bau(g({ transform: 'translate(780 1780)' }, S7));
const flash7 = el('rect', { width: 1080, height: 1920, fill: '#fff4c0', opacity: 0 }, S7);
const perf7 = texto(S7, 540, 700, 120, '#ffd400', 'BLOQUEIO PERFEITO', { 'paint-order': 'stroke', stroke: '#3a2a00', 'stroke-width': 14, opacity: 0 });
const big7 = texto(S7, 540, 560, 170, '#3fd26a', '+R$ 400', { 'paint-order': 'stroke', stroke: '#0a3a1a', 'stroke-width': 14, opacity: 0 });
const plat7 = H.plateia(S7, [['bia_gamer', 'AGORA SIM!!!'], ['jp_lol', 'TANQUE SEGURA'], ['kaique.07', 'revanche perfeita'], ['lu_streams', 'R$600 numa noite']], 41);
vinheta(S7, 0.75);
const hudJ7 = H.hudJogo(S7), hud7 = H.relogioHUD(S7, { modo: 'jogo' }), sal7 = H.saldoHUD(S7, { rotulo: 'GANHO DA NOITE' });
const S7b = cena([87.6, 89.6]);
el('rect', { width: 1080, height: 1920, fill: grad([[0, '#1a1418'], [1, '#0c0a10']]) }, S7b);
const vit7g = g({}, S7b), vit7 = L.vitoriosoBusto(vit7g);
const seta7 = g({}, S7b); el('path', { d: 'M300 600 l-160 120 l160 120 v-70 h220 v-100 h-220 Z', fill: '#ffd400' }, seta7);
vinheta(S7b, 0.6);

// ---------- S8 acordar + extrato ----------
const S8 = cena([104, 123]);
el('rect', { width: 1080, height: 1920, fill: grad([[0, '#2a2a40'], [1, '#0e0e18']]) }, S8);
const desp8 = g({ transform: 'translate(260 520)' }, S8);
el('rect', { x: -170, y: -90, width: 340, height: 180, rx: 30, fill: '#1a1a1e' }, desp8); texto(desp8, 0, 45, 120, '#e83a3a', '04:40');
const v8g = g({}, S8), v8 = H.vitorBusto(v8g, { macacao: false, curativo: true });
const gato8g = g({}, S8), gato8 = L.brasa(gato8g);
vinheta(S8, 0.6);
const cel8 = g({}, S8); el('rect', { width: 1080, height: 1920, fill: 'rgba(5,8,14,0.85)' }, cel8);
const ext8 = H.extrato(cel8, [[200, '8 LOBOS'], [400, 'BAÚ DA GARRA-VELHA'], [-120, 'TAXA DE SERVIÇO (20%)']], SALDO0, SALDO1, `${REL} · sem perdas`);
const hud8 = H.relogioHUD(S8), sal8 = H.saldoHUD(S8);

// ---------- S9 loja ----------
const S9 = cena([123, 136]);
const loja = W.lojaArmadura(S9);
const vit9g = g({}, S9), vit9 = L.vitoriosoBusto(vit9g);
vinheta(S9, 0.6);
const hud9 = H.relogioHUD(S9, { modo: 'jogo' }), sal9 = H.saldoHUD(S9);
const sobra9 = texto(S9, 1040, 400, 40, '#ff8a8a', 'SOBRARIA R$ 28,40', { opacity: 0, 'text-anchor': 'end' });

// ---------- FIM votação ----------
const FIM = cena([136, 150.1]);
el('rect', { width: 1080, height: 1920, fill: '#000' }, FIM);
texto(FIM, 540, 560, 64, '#5ef0d8', 'HORAS EXTRAS · EP3');
texto(FIM, 540, 760, 88, '#fff', 'ELE GASTA R$ 800');
texto(FIM, 540, 870, 88, '#ffd400', 'NA ARMADURA?');
const opc = [['A) SIM, COMPRA', 1080], ['B) NÃO, GUARDA O DINHEIRO', 1240]].map(([t, y], i) => { const gg = g({}, FIM); el('rect', { x: 110, y: y - 90, width: 860, height: 120, rx: 22, fill: 'none', stroke: '#ffd400', 'stroke-width': 6 }, gg); texto(gg, 540, y, i ? 58 : 76, i ? '#fff' : '#ffd400', t); return gg; });
texto(FIM, 540, 1430, 60, '#b4b4b4', 'A PLATEIA DECIDE · COMENTA AÍ');
const hudF = H.relogioHUD(FIM), salF = H.saldoHUD(FIM);

const corte = L.cortes(cenas);
// ---------- legendas ----------
const leg = L.legendas(L.svg, [
  [0.4, 3.0, [['ELA TIROU 1 ANO', 0], ['DA VIDA DELE.', 1]]], [3.1, 5.7, [['HOJE...', 0], ['ELE VOLTOU.', 1]]],
  [8.5, 12.0, [['ELE NÃO CONTOU', 0], ['PRA MÃE.', 1]]],
  [14.3, 18.3, [['FILHO, VOCÊ', 0], ['TÁ BEM?', 1]]], [18.8, 21.3, [['TÔ BEM, MÃE.', 0], ['SÓ CANSADO.', 1]]],
  [22.0, 24.9, [['OLHOU O RELÓGIO', 0], ['NO ESCURO.', 1]]], [25.0, 27.9, [['55', 1], ['ANOS.', 0]]],
  [28.3, 30.6, [['HOJE NÃO,', 0], ['GARRA-VELHA.', 1]]],
  [34.0, 36.4, [['TANQUE NÃO CORRE', 0], ['ATRÁS DE LOBO.', 1]]], [36.5, 38.8, [['FAZ O LOBO', 0], ['VIR ATÉ VOCÊ.', 1]]],
  [47.5, 50.0, [['OS LOBOS VIERAM', 0], ['EM ONDA.', 1]]], [50.1, 52.7, [['ELE CHAMOU', 0], ['TODOS.', 1]]],
  [53.2, 55.5, [['VEM! TODO MUNDO', 0], ['PRA MIM!', 1]]],
  [59.0, 61.9, [['8 LOBOS.', 1], ['R$ 25 CADA.', 0]]],
  [77.5, 80.4, [['AÍ ELA', 0], ['UIVOU.', 1]]], [80.5, 83.8, [['DEPOIS DO UIVO:', 0], ['ATAQUE PELA ESQUERDA.', 1]]],
  [88.0, 89.1, [['ESQUERDA!', 1]]],
  [96.5, 101.5, [['BAÚ DA TOCA:', 0], ['R$ 400.', 1]]],
  [104.8, 107.2, [['4:40.', 1], ['R$ 600 NA NOITE.', 0]]], [107.3, 109.8, [['A PRIMEIRA', 0], ['NOITE BOA.', 1]]],
  [124.0, 127.0, [['ARMADURA DE BRONZE:', 0], ['R$ 800.', 1]]], [127.1, 130.6, [['ELE GASTA', 0], ['QUASE TUDO?', 1]]],
  [141.0, 143.1, [['A OU B?', 1], ['COMENTA AÍ.', 0]]],
]);

// =====================================================================
window.DUR = 150;
window.renderAt = (t) => {
  for (const c of cenas) c.style.display = c.rs.some(([a, b]) => t >= a && t < b) ? '' : 'none';
  // S1
  if (t < 8) {
    const k = ease(rel(t, 3.0, 5.2));
    alfa1g.setAttribute('transform', `translate(${820 - 20 * Math.sin(t * 3)} 1820) scale(-1.0 1.0)`); alfa1.set({ t, rosna: 1, uiva: t < 1.8 ? ease(t / 0.4) : 0 });
    her1g.setAttribute('transform', `translate(${-300 + 560 * k} 1860) scale(0.85)`); her1.set({ expr: 'bravo', piscar: pisca(t) });
    glow1.setAttribute('opacity', 0.2 + 0.15 * Math.sin(t * 4));
    esc1.setAttribute('transform', `translate(330 1500) rotate(${-8 + (k > 0.9 ? 0 : 0)}) scale(${1 - 0.0 * k})`);
    esc1.style.display = k > 0.95 ? 'none' : '';
  }
  // S0
  if (t >= 8 && t < 12.5) { const t0 = t - 8; barras.forEach((b, i) => { const k = ease((t0 - 0.4 - i * 0.2) / 1.2); b.b.setAttribute('width', 8 * b.p * k); b.tp.textContent = Math.round(b.p * k) + '%'; }); dec0.setAttribute('opacity', ease((t0 - 2.0) / 0.4)); }
  if (t >= 12.5 && t < 13.8) tit2.setAttribute('opacity', ease((t - 12.5) / 0.3));
  // S3
  if (t >= 13.8 && t < 22) {
    lig.set(t, t - 13.8); const falaV = t > 18.6;
    lig.g.setAttribute('transform', `translate(${falaV ? -230 : 0} 0) scale(${falaV ? 0.75 : 1}) translate(${falaV ? 180 : 0} 0)`);
    v3g.style.display = falaV ? '' : 'none'; busto(v3g, 0.8); v3.set({ boca: boca('V', t), expr: 'triste', piscar: pisca(t) });
    hud3.set({ texto: REL, show: 1, cor2: '#ff4040' }); sal3.set({ valor: SALDO0, show: 1 });
  }
  if (t >= 22 && t < 33.2) {
    quarto.set(t, '21:12'); const u = t - 22;
    busto(v3bg, 0.92 + 0.01 * u); v3b.set({ boca: boca('V', t), expr: t > 28 ? 'bravo' : 'triste', piscar: pisca(t) });
    punho.setAttribute('opacity', ease((t - 28.2) / 0.4)); punho.setAttribute('transform', t > 28.2 && t < 29 ? `translate(${6 * Math.sin(t * 60)} 0)` : '');
    hud3b.set({ texto: REL, show: 1, cor2: '#ff4040', falha: t > 25 && t < 25.6 }); sal3b.set({ valor: SALDO0, show: 1 });
    pix3.set(rel(t, 31.4, 33.2));
  }
  // S4
  if (t >= 33.2 && t < 47) {
    pix4.set(1 - rel(t, 33.2, 34.2));
    bram4g.setAttribute('transform', 'translate(250 1860) scale(0.8)'); bram4.set({ boca: boca('B', t), expr: t > 38 ? 'riso' : 'neutro', piscar: pisca(t) });
    her4g.setAttribute('transform', 'translate(620 1860) scale(0.8)'); her4.set({ expr: t > 43 ? 'bravo' : 'serio', piscar: pisca(t, 1) });
    const kj = t > 39.8 && t < 43.2 ? ease((t - 39.8) / 0.3) : 0; jan4.setAttribute('opacity', kj); jan4.setAttribute('transform', `translate(540 850) scale(${0.7 + 0.3 * kj}) translate(-540 -850)`);
    ond4.set(t, t > 43.3 ? 1 : 0, 620, 1400);
    bon4.setAttribute('transform', `translate(880 1700) scale(0.9) rotate(${t > 43.3 ? 6 * Math.sin(t * 18) : 0})`);
    hudJ4.set({ nivel: 5 }); hud4.set({ texto: REL, show: 1 }); sal4.set({ valor: 0, show: 1 });
  }
  // S5
  if (t >= 47 && t < 74) {
    let crava = 0;
    lobos5.forEach((l, i) => {
      const ini = 53.6 + (i % 4) * 0.25, d = t - l.k, k = ease(rel(t, ini, l.k)), x = 540 + l.lado * (900 - (560 - 60 * (i % 2)) * k) ;
      l.g.style.display = t > ini && d < 1.4 ? '' : 'none'; l.g.setAttribute('opacity', d > 0.7 ? clamp(1 - (d - 0.7) / 0.7) : 1);
      l.g.setAttribute('transform', `translate(${x} ${1830 - (i % 3) * 30}) scale(${-l.lado * 1.15} 1.15)`);
      l.set({ t, pulo: d > -0.4 && d < 0 ? 1 : 0, morto: d > 0, rosna: 1 });
      if (d > -0.15 && d < 0.35) crava = Math.max(crava, d < 0 ? 1 + d / 0.15 : 1 - d / 0.35);
    });
    ond5.set(t, t > 53.2 && t < 69 ? 1 : 0, 540, 1450);
    her5g.setAttribute('transform', 'translate(540 1800) scale(0.9)'); her5.set({ crava: ease(crava), expr: 'bravo', boca: boca('V', t), piscar: pisca(t) });
    const ult = KILLS.filter((k) => t >= k).pop(), dk = ult ? t - ult : 9;
    flash5.setAttribute('opacity', dk < 0.25 ? 0.3 * (1 - dk / 0.25) : 0);
    S5.setAttribute('transform', dk < 0.2 ? `translate(${9 * Math.sin(t * 95)} ${7 * Math.cos(t * 80)})` : '');
    nums5.set(t, KILLS.map((k, i) => [k, 540 + (i % 2 ? 1 : -1) * 280, 1300 - (i % 3) * 60, '+R$ 25']));
    plat5.g.style.display = t > 68.5 ? '' : 'none'; plat5.set(t - 69, Math.round(900 + 600 * ease((t - 68.5) / 2)));
    hudJ5.set({ nivel: ult ? 6 : 5, hp: 1 - 0.05 * KILLS.filter((k) => t >= k).length, fadiga: 0.3 }); hud5.set({ texto: REL, show: 1 });
    sal5.set({ valor: ganho(t), show: 1, deltaTxt: '+R$ 25', deltaK: dk < 1 ? 1 - dk : 0 });
  }
  // S6 flash
  if (t >= 74 && t < 77) {
    const u = t - 74; lobo6.setAttribute('transform', `translate(${470 + 10 * Math.sin(u * 20)} 640) scale(1.2)`);
    ls6.forEach((l) => { const p = (u * 2.2 + l.ph) % 1, x = 740 - p * 720; l.e.setAttribute('x1', x); l.e.setAttribute('x2', x + 160); l.e.setAttribute('y1', l.y); l.e.setAttribute('y2', l.y); });
    pont6.setAttribute('transform', `rotate(${150 * ease(u / 1.2)})`); rot6.setAttribute('opacity', ease((u - 0.3) / 0.3));
  }
  // S7 Garra-Velha
  if ((t >= 77 && t < 87.6) || (t >= 89.6 && t < 104)) {
    let ax = 1400 - 420 * ease(rel(t, 77, 79)), ay = 1790, esc = -0.9, pulo = 0, morto = false;
    const uiva = t > UIVO && t < UIVO + 2 ? 1 : 0;
    if (t > 83.5 && t < 86.5) ax += 500 * ease(rel(t, 83.5, 84.8));                       // some na escuridão pela direita
    if (t >= 86.5) { const k = ease(rel(t, 87.4, BLOQ)); ax = -380 + 520 * k; esc = 0.9; pulo = k > 0 && k < 1 ? 1 : 0; }  // vem pela esquerda
    if (t >= BLOQ) { const k = ease(rel(t, BLOQ, BLOQ + 0.6)); ax = 140 - 120 * k; ay = 1790 - 120 * Math.sin(k * Math.PI); pulo = 0; }   // ricocheteia
    if (t >= GOLPE) { morto = t > GOLPE + 0.3; ax = 20 + 40 * ease(rel(t, GOLPE, GOLPE + 0.4)); }
    alfa7g.setAttribute('transform', `translate(${ax} ${ay}) scale(${esc} 0.9)`); alfa7.set({ t, pulo, morto, uiva, rosna: !morto });
    const atordoada = t > BLOQ + 0.6 && t < GOLPE;
    es.forEach((e, i) => { e.setAttribute('transform', `translate(${ax + 150 * Math.cos(t * 5 + i * 2.1)} ${1430 + 30 * Math.sin(t * 5 + i * 2.1)})`); e.setAttribute('opacity', atordoada ? 1 : 0); });
    let crava = 0; const db = t - BLOQ; if (db > -0.15 && db < 0.5) crava = db < 0 ? 1 + db / 0.15 : 1 - db / 0.5;
    const dg = t - GOLPE, avanço = dg > -0.3 && dg < 0.6 ? Math.sin(clamp((dg + 0.3) / 0.9) * Math.PI) : 0;
    her7g.setAttribute('transform', `translate(${560 - 180 * avanço} 1800) scale(0.88)`);
    her7.set({ crava: ease(Math.max(crava, avanço)), expr: t > 97 ? 'riso' : 'bravo', piscar: pisca(t) });
    flash7.setAttribute('opacity', (db > 0 && db < 0.3 ? 0.6 * (1 - db / 0.3) : 0) + (dg > 0 && dg < 0.25 ? 0.4 * (1 - dg / 0.25) : 0));
    perf7.setAttribute('opacity', db > 0 && db < 2.8 ? clamp(Math.min(db * 5, (2.8 - db) * 3)) : 0);
    perf7.setAttribute('transform', `translate(540 700) scale(${db > 0 && db < 0.15 ? 0.6 + db * 4 : 1}) translate(-540 -700)`);
    S7.setAttribute('transform', (db > 0 && db < 0.3) || (dg > 0 && dg < 0.3) ? `translate(${12 * Math.sin(t * 95)} ${9 * Math.cos(t * 80)})` : '');
    bau7.g.style.display = t > 95.5 ? '' : 'none'; bau7.set(rel(t, 96.6, 97.5));
    big7.setAttribute('opacity', t > 97.5 && t < 102 ? 1 : 0); big7.setAttribute('transform', `translate(540 560) scale(${1 + 0.06 * Math.sin(t * 6)}) translate(-540 -560)`);
    plat7.g.style.display = t > 97.8 ? '' : 'none'; plat7.set(t - 98, Math.round(1500 + 900 * ease((t - 97.8) / 2)));
    hudJ7.set({ nivel: t > GOLPE ? 7 : 6, hp: t > BLOQ ? 0.62 : 0.6, fadiga: 0.35 }); hud7.set({ texto: REL, show: 1 });
    sal7.set({ valor: ganho(t), show: 1, deltaTxt: '+R$ 400', deltaK: t > 97.5 && t < 99.5 ? 1 : 0 });
  }
  if (t >= 87.6 && t < 89.6) { busto(vit7g, 1.06); vit7.set({ expr: 'bravo', boca: boca('V', t), olharX: -0.7 }); seta7.setAttribute('transform', `translate(${-30 * Math.sin(t * 12)} 0)`); }
  // S8
  if (t >= 104 && t < 123) {
    const u = t - 104; desp8.setAttribute('transform', `translate(${260 + (u < 1.2 ? 8 * Math.sin(t * 70) : 0)} 520)`);
    busto(v8g, 0.95 + 0.008 * u); v8.set({ piscar: u < 0.6 ? 1 : pisca(t), expr: u > 1 ? 'riso' : 'neutro' });
    gato8g.setAttribute('transform', `translate(${1180 - 330 * ease(rel(t, 106, 107.5))} 1860) scale(0.85)`); gato8.set({ t });
    cel8.style.display = t >= 110 ? '' : 'none'; ext8.set(rel(t, 110.3, 114.5));
    ext8.g.setAttribute('transform', `translate(540 ${1000 + 900 * (1 - ease((t - 110) / 0.4))})`);
    const kd = ease(rel(t, 113.8, 115)); hud8.set({ texto: REL, show: 1 }); sal8.set({ valor: SALDO0 + (SALDO1 - SALDO0) * kd, show: 1, deltaTxt: '+R$ 480,00', deltaK: t > 113.8 ? 1 : 0 });
  }
  // S9
  if (t >= 123 && t < 136) {
    loja.set(t); const u = t - 123;
    loja.g.setAttribute('transform', `translate(540 980) scale(${1 + 0.02 * u}) translate(-540 -980)`);
    vit9g.style.display = t > 130.8 ? '' : 'none'; busto(vit9g, 0.75, 0); vit9.set({ expr: 'surpreso', olharX: 0.4, piscar: pisca(t) });
    hud9.set({ texto: REL, show: 1 }); sal9.set({ valor: SALDO1, show: 1, deltaTxt: '−R$ 800?', deltaK: t > 126.5 ? 1 : 0, neg: true });
    sobra9.setAttribute('opacity', ease((t - 127.5) / 0.4));
  }
  // FIM
  if (t >= 136) { opc.forEach((o, i) => o.setAttribute('opacity', ease((t - 136.6 - i * 0.4) / 0.4))); hudF.set({ texto: REL, show: 1 }); salF.set({ valor: SALDO1, show: 1 }); }
  corte.set(t);
  leg.set(t);
  return true;
};
L.pronto();
