// O TOPO: cinco atos (palito, personagem, lugar, vídeo, série), a cor de cada módulo e o Nanquim ao vivo.
(() => {
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)], { lim, mix } = VIVO, PI = Math.PI, topo = $("#topo"), palco = $("#palco"), INK = "#17161f";
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, W = 1000, FIM = 16.6;
  // [hora em que entra, cor, clara, lateral, cor viva sobre preto, centro do cartão]
  const ATOS = [[0, "#ff5533", "#ffc2b3", "#a33a2a", "#ff7a5c", 668, 386], [3.5, "#b9f227", "#dcff7a", "#76991f", "#b9f227", 668, 386], [6.6, "#1c5de0", "#a9ccff", "#17439c", "#7db0ff", 640, 396], [10.1, "#ffd21f", "#ffe98a", "#a3871c", "#ffd21f", 676, 392], [13.4, "#ff7a1a", "#ffcf9f", "#a35119", "#ff9a4d", 706, 430]];
  const acaso = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }, ru = (n) => acaso(n) * 2 - 1;
  const passo = (u, f = 3, z = 0.42) => { if (u <= 0) return 0; const w = 2 * PI * f, d = Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * u) * (Math.cos(w * d * u) + (z / d) * Math.sin(w * d * u)); };

  // ---------- telas de desenho, sempre no tamanho em que aparecem ----------
  const ajusta = (c, larg) => { const r = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r); if (!w) return 0; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } return w / larg; };
  const folha = () => { const c = document.createElement("canvas"); return [c, c.getContext("2d")]; };

  // ---------- o boneco de palito (o mesmo da abertura do curso) ----------
  const POSE = { tr: 0, ca: 0, bE: [-0.7, 0.2], bD: [0.7, -0.2], pE: [-0.3, 0], pD: [0.3, 0], ar: 0, ab: 1, boca: 0.8, abre: 0, am: 1 }, VIVA = { tr: 0.06, ca: -0.04, bE: [-2.3, 0.3], bD: [2.3, -0.3], pE: [-0.62, 0.6], pD: [0.6, -0.55], abre: 1, boca: 1 };
  const mixP = (a, b, k) => Object.fromEntries(Object.keys(POSE).map((n) => { const p = a[n] ?? POSE[n], q = b[n] ?? POSE[n]; return [n, Array.isArray(p) ? [mix(p[0], q[0], k), mix(p[1], q[1], k)] : mix(p, q, k)]; }));
  const juntas = (p) => { const s = (o, L, a) => [o[0] + L * Math.sin(a), o[1] + L * Math.cos(a)], q = [0, 0], c = p.am, pesco = [150 * c * Math.sin(p.tr), -150 * c * Math.cos(p.tr)], omb = [pesco[0] * 0.84, pesco[1] * 0.84], cab = [pesco[0] + 60 * Math.sin(p.tr + p.ca), pesco[1] - 60 * Math.cos(p.tr + p.ca)], J = { q, pesco, omb, cab }; for (const l of "ED") { J["j" + l] = s(q, 88 * c, p["p" + l][0]); J["f" + l] = s(J["j" + l], 88 * c, p["p" + l][0] + p["p" + l][1]); J["c" + l] = s(omb, 66, p["b" + l][0]); J["m" + l] = s(J["c" + l], 66, p["b" + l][0] + p["b" + l][1]); } const b = Math.max(J.fE[1], J.fD[1]) + p.ar; for (const k in J) J[k] = [J[k][0], J[k][1] - b]; J.gira = p.tr + p.ca; return J; };
  const palito = (g, x, y, z, p, o = {}) => {
    p = { ...POSE, ...p }; const J = juntas(p), cor = o.cor ?? INK, w = o.w ?? 14, sd = o.t ? Math.floor(o.t * 9) * 13 : 0, tr = o.t ? 1.7 : 0; let n = sd;
    g.save(); g.translate(x, y); g.scale(z, z); g.lineCap = g.lineJoin = "round"; g.strokeStyle = cor; g.lineWidth = w;
    const risco = (...P) => { g.beginPath(); P.forEach((q, i) => { if (!i) return g.moveTo(q[0], q[1]); const a = P[i - 1]; for (const k of [0.35, 0.7]) g.lineTo(mix(a[0], q[0], k) + ru(++n) * tr, mix(a[1], q[1], k) + ru(++n) * tr); g.lineTo(q[0], q[1]); }); g.stroke(); };
    risco(J.fE, J.jE, J.q); risco(J.fD, J.jD, J.q); risco(J.q, J.pesco); risco(J.mE, J.cE, J.omb); risco(J.omb, J.cD, J.mD); for (const l of "ED") risco(J["f" + l], [J["f" + l][0] + (l === "E" ? -16 : 16), J["f" + l][1]]);
    g.translate(...J.cab); g.rotate(J.gira); g.beginPath(); for (let i = 0; i <= 22; i++) { const a = (i / 22) * 2 * PI, r = 58 + (i % 22 ? ru(sd + 50 + i) * tr * 0.6 : 0); g[i ? "lineTo" : "moveTo"](Math.sin(a) * r, Math.cos(a) * r); } g.closePath(); if (!o.vazio) { g.fillStyle = "#fff"; g.fill(); } g.stroke(); if (o.vazio) return g.restore();
    g.fillStyle = cor; for (const s of [-1, 1]) { if (p.ab < 0.2) { g.lineWidth = w * 0.55; g.beginPath(); g.moveTo(s * 20 - 9, -8); g.quadraticCurveTo(s * 20, -2, s * 20 + 9, -8); g.stroke(); } else { g.beginPath(); g.ellipse(s * 20 + (o.olha ?? 0) * 7, -8, 7, 8.5 * p.ab, 0, 0, 7); g.fill(); } }
    g.lineWidth = w * 0.6; const a = p.abre; if (a > 0.08) { g.beginPath(); g.moveTo(-24, 14); g.quadraticCurveTo(0, 20, 24, 14); g.quadraticCurveTo(18, 14 + 34 * a, 0, 14 + 34 * a); g.quadraticCurveTo(-18, 14 + 34 * a, -24, 14); g.fill(); } else { g.beginPath(); g.moveTo(-20, 20 - 9 * p.boca); g.quadraticCurveTo(0, 20 + 12 * p.boca, 20, 20 - 9 * p.boca); g.stroke(); } g.restore(); };
  const cP0 = $("#palito"), gP0 = cP0.getContext("2d"), [oP0, goP0] = folha(), borda0 = (...a) => borda(...a);
  /** acorda é a hora em que ele ganha vida: na primeira vez, é o tranco do Nanquim caindo */
  function atoPalito(u, acorda, cP = cP0, gP = gP0, oP = oP0, goP = goP0, borda = borda0) {
    const e = ajusta(cP, 576); if (!e) return; const v = u - acorda, k = passo(v, 2.5, 0.42), pre = v > -0.16 && v < 0 ? Math.sin(((v + 0.16) / 0.16) * PI) : 0, pulo = v > 0.03 && v < 0.43 ? Math.sin(((v - 0.03) / 0.4) * PI) : v > 1.5 && v < 1.86 ? 0.45 * Math.sin(((v - 1.5) / 0.36) * PI) : 0, aceno = v > 0.55 ? Math.sin((v - 0.55) * 13) * lim((v - 0.55) * 4) : 0, pisca = v > 0.9 && v < 1.03 ? 0.1 : 1;
    const p = mixP({ boca: 0.05 }, { ...VIVA, bD: [2.36 + 0.1 * aceno, -0.25 + 0.42 * aceno], bE: [-2.2 + 0.05 * aceno, 0.3], tr: 0.05 + 0.035 * aceno }, k); p.ar = 64 * pulo; p.am = 1 - 0.1 * pre; p.ab = v < 0 ? 0.1 : pisca; p.abre = v < 0 ? 0 : lim(k); p.tr -= 0.05 * pre;
    gP.setTransform(1, 0, 0, 1, 0, 0); gP.clearRect(0, 0, cP.width, cP.height); gP.setTransform(e, 0, 0, e, 0, 94.4 * e); gP.save(); gP.globalAlpha = 0.26 * lim(v * 6); gP.setLineDash([15, 13]); palito(gP, 306, 560, 1.18, {}, { w: 5, vazio: 1 }); gP.restore();
    // vivo, ele é um recorte por cima do papel
    if (oP.width !== cP.width || oP.height !== cP.height) { oP.width = cP.width; oP.height = cP.height; } goP.setTransform(1, 0, 0, 1, 0, 0); goP.clearRect(0, 0, oP.width, oP.height); goP.setTransform(e, 0, 0, e, 0, 94.4 * e); palito(goP, 290, 560 + 22 * lim(k), 1.18 + 0.05 * k, p, { t: v > 0 ? u + 1 : 0, w: 13 });
    gP.setTransform(1, 0, 0, 1, 0, 0); if (v > 0) borda(gP, oP, 6 * e * lim(v * 8), 3 * e); gP.drawImage(oP, 0, 0); }

  // ---------- a borda de adesivo: branca, com espessura ----------
  const tinge = (g, c, cor) => { g.globalCompositeOperation = "source-in"; g.fillStyle = cor; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = "source-over"; };
  const fazBorda = () => { const [cB, gB] = folha(), [cT, gT] = folha(); return (g, c, r, base) => { for (const q of [cB, cT]) if (q.width !== c.width || q.height !== c.height) { q.width = c.width; q.height = c.height; } else q.getContext("2d").clearRect(0, 0, q.width, q.height); for (let i = 0; i < 16; i++) gB.drawImage(c, Math.cos((i / 8) * PI) * r, Math.sin((i / 8) * PI) * r); tinge(gB, cB, "#9c9cb6"); gT.drawImage(cB, 0, 0); g.drawImage(cB, 0, base * 2.2); g.drawImage(cB, 0, base * 1.5); tinge(gT, cT, "#c5c5d6"); g.drawImage(cT, 0, base); g.drawImage(cT, 0, base * 0.5); tinge(gT, cT, "#ffffff"); g.drawImage(cT, 0, 0); }; }, borda = fazBorda();

  // ---------- os risquinhos que estouram na troca ----------
  const cF = $("#fx"), gF = cF.getContext("2d"); let limpo = true;
  function estouro(u, x, y) { if (u < 0 || u > 0.5) { if (!limpo) { gF.setTransform(1, 0, 0, 1, 0, 0); gF.clearRect(0, 0, cF.width, cF.height); limpo = true; } return; } const e = ajusta(cF, 1200); limpo = false; gF.setTransform(e, 0, 0, e, 0, 0); gF.clearRect(0, 0, 1200, 1000); gF.translate(x + 100, y + 100); gF.lineCap = "round"; const k = u / 0.5, s = 1 - (1 - k) ** 3; for (let i = 0; i < 24; i++) { const a = ((i + 0.5) / 24) * 2 * PI + ru(i) * 0.12, R = 250 * (0.75 + 0.5 * acaso(i * 3)), r0 = 270 + R * s, c = (1 - k) * R * 0.32; gF.strokeStyle = i % 2 ? "#fff" : "#0e0e14"; gF.lineWidth = 15 * (1 - k * 0.6); gF.beginPath(); gF.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); gF.lineTo(Math.cos(a) * (r0 + c), Math.sin(a) * (r0 + c)); gF.stroke(); } }

  // ---------- o Nanquim ----------
  const chao = $(".chao"); chao.style.opacity = 0; const cN = $("#nanquim"), gN = cN.getContext("2d"), [oN, goN] = folha(), CORPO = VIVO.corpos.cursor, PEC = {}; let temMao = false, A1, A2;
  const FALA = [["Eu", 1.35, 1.5], ["sou", 1.52, 1.72], ["o", 1.74, 1.8], ["Nanquim", 1.82, 2.3], ["Eu", 2.55, 2.68], ["te", 2.7, 2.8], ["mostro", 2.82, 3.14], ["o", 3.16, 3.22], ["caminho", 3.24, 3.72]].map(([p, ini, fim]) => ({ p, ini, fim }));
  const GESTOS = [[0, "oi"], [2.45, "mostra"], [3.6, "abre"], [6.7, "mostra"], [8.9, "olha"], [10.2, "mostra"], [12, "metido"], [13.5, "festa"], [15.4, "abre"]], VEM = ATOS.slice(1).map(([t]) => ({ som: "cartao", t: t + 0.05, x: 1 })), VOLTA = 2;
  const cria = (primeira) => { const d = primeira ? 0 : VOLTA, forca = Uint8Array.from({ length: Math.ceil((FIM + 3) * 30) }, (_, i) => { const t = i / 30; return primeira && FALA.some((p) => t >= p.ini && t <= p.fim) ? 150 + 80 * Math.sin(t * 21) : 0; }); return VIVO.cria({ dur: FIM + d, palavras: primeira ? FALA : [], gestos: primeira ? GESTOS : [[0, "abre"], [d + 0.5, "mostra"], ...GESTOS.slice(2).map(([t, n]) => [t + d, n])], forca, eventos: VEM.map((v) => ({ ...v, t: v.t + d })) }); };
  const mistura = (a, b, k) => { if (k <= 0) return a; if (k >= 1) return b; const r = {}; for (const n in a) r[n] = typeof a[n] === "number" ? mix(a[n], b[n], k) : k < 0.5 ? a[n] : b[n]; return r; };
  let mira = null, forcaMira = 0; addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") mira = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
  function nanquim(t, volta) {
    const e = ajusta(cN, 800); if (!e || !temMao) return; let s; if (!volta) s = A1.em(t); else { A2 ??= cria(false); s = A2.em(t + VOLTA); } if (t > FIM - 0.45) { A2 ??= cria(false); s = mistura(s, A2.em(VOLTA - (FIM - t)), (t - FIM + 0.45) / 0.45); }
    // com o mouse na tela, ele acompanha com os olhos: um cursor olhando para o outro
    const viva = mira && performance.now() - mira.t < 1800; forcaMira += ((viva ? 1 : 0) - forcaMira) * 0.09; if (mira && forcaMira > 0.02) { const r = cN.getBoundingClientRect(), dx = (mira.x - r.left - r.width * 0.48) / 260, dy = (mira.y - r.top - r.height * 0.4) / 240, k = forcaMira * 0.85; s = { ...s, ox: mix(s.ox, lim(dx, -1, 1), k), oy: mix(s.oy, lim(dy, -1, 1), k), vira: mix(s.vira, lim(dx * 0.7, -0.8, 0.8), k * 0.6) }; }
    if (oN.width !== cN.width || oN.height !== cN.height) { oN.width = cN.width; oN.height = cN.height; } goN.setTransform(1, 0, 0, 1, 0, 0); goN.clearRect(0, 0, oN.width, oN.height); const z = 0.9 * e; goN.setTransform(z, 0, 0, z, 306 * e, 720 * e); CORPO.pinta(goN, s, PEC, { rampa: 0 });
    gN.setTransform(1, 0, 0, 1, 0, 0); gN.clearRect(0, 0, cN.width, cN.height); borda(gN, oN, 7 * e, 4 * e); gN.drawImage(oN, 0, 0); }
  const maos = new Image(); maos.onload = () => { for (const k in VIVO.maos) { const p = VIVO.maos[k], [c, g] = folha(); c.width = p.w; c.height = p.h; g.drawImage(maos, p.sx, 0, p.w, p.h, 0, 0, p.w, p.h); VIVO.IMG[k] = c; PEC[k] = { ...p, id: k }; } temMao = true; if (quieto) parado(); };

  // ---------- a troca de ato: a cor nova abre em círculo, de trás do cartão ----------
  const cores = $$(".cor", topo), atos = $$(".ato", palco), letreiros = $$(".letreiro svg", topo); let atual = -1, camada = 0;
  function muda(i, seco) {
    if (i === atual) return; atual = i; const [, cor, claro, lado, vivo, x, y] = ATOS[i], novo = cores[(camada ^= 1)], velho = cores[camada ^ 1], r = topo.getBoundingClientRect(), p = palco.getBoundingClientRect(), k = p.width / W, X = p.left - r.left + x * k, Y = p.top - r.top + y * k;
    novo.style.cssText = `background:${cor};z-index:0`; velho.style.zIndex = -1; if (!seco && novo.animate) { const R = Math.hypot(Math.max(X, r.width - X), Math.max(Y, r.height - Y)) + 20; novo.style.cssText += `;inset:auto;left:${X - R}px;top:${Y - R}px;width:${2 * R}px;height:${2 * R}px;border-radius:50%`; novo.animate([{ transform: "scale(.12)" }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.3,.1,.2,1)" }).onfinish = () => { if (cores[camada] === novo) novo.style.cssText = `background:${cor};z-index:0`; }; }
    for (const [n, v] of [["--cor", cor], ["--claro", claro], ["--lado", lado], ["--vivo", vivo]]) topo.style.setProperty(n, v); topo.classList.toggle("azul", i === 2);
    atos.forEach((a, n) => a.classList.toggle("vale", n === i)); letreiros.forEach((a, n) => a.classList.toggle("vale", n === i));
    atos.forEach((a, n) => { const v = $("video", a); if (!v) return; if (n === i && !quieto) { try { v.currentTime = 0; } catch {} v.play().catch(() => {}); } else v.pause(); }); }

  // ---------- o relógio: para quando o topo sai da tela ----------
  let t = 0, volta = 0, antes = 0, vendo = true, lento = 0, pula = false;
  const pinta = () => { let i = 0; while (i < 4 && t >= ATOS[i + 1][0]) i++; muda(i, t < 0.05 && !volta); const u = t - ATOS[i][0]; if (i === 0) atoPalito(u, volta ? 0.55 : 1.02); estouro(i || volta ? u - 0.06 : t - 1, ATOS[i][5], ATOS[i][6]); nanquim(t, volta); chao.style.opacity = volta ? 1 : lim((t - 0.55) * 4).toFixed(2); };
  function roda(agora) { if (!vendo || document.hidden) { antes = 0; return; } requestAnimationFrame(roda); if (pula && (roda.n = !roda.n)) return; const d = antes ? Math.min(0.06, (agora - antes) / 1000) : 0; antes = agora; if (temMao) { t += d; } if (t >= FIM) { t -= FIM; volta++; } const a = performance.now(); pinta(); lento = lento * 0.95 + (performance.now() - a) * 0.05; if (lento > 11) pula = true; }
  const anda = () => { if (!quieto && !antes) requestAnimationFrame(roda); }, parado = () => { t = 9.6; pinta(); };
  // para conferir: topo.vaiPara(segundos, volta)
  window.topoVai = (s, v = 0) => { vendo = false; t = s; volta = v; pinta(); };
  window.TOPO = { quieto, ajusta, folha, fazBorda, mistura, palito: atoPalito, CORPO, PEC, pronto: () => temMao, mira: () => (mira && performance.now() - mira.t < 1800 ? mira : null) };
  A1 = cria(true); maos.src = "img/maos.webp"; document.documentElement.classList.remove("parada"); muda(0, true);
  const depois = () => { $$("img", palco).forEach((m) => { m.loading = "eager"; m.decode().catch(() => {}); }); $$("video", palco).forEach((v, n) => { v.preload = "auto"; v.load(); if (!quieto) setTimeout(() => { if (v.paused) v.play().then(() => { if (!v.closest(".vale")) v.pause(); }).catch(() => {}); }, 900 + n * 500); }); };
  if (document.readyState === "complete") depois(); else addEventListener("load", depois);
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { vendo = e.isIntersecting; if (vendo) anda(); }, { threshold: 0.05 }).observe(topo); else anda();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) anda(); }); addEventListener("resize", () => { if (quieto) parado(); });
})();
