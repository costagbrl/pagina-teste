// AS PARTES DEPOIS DO TOPO: o que entra em cena quando aparece, os vídeos, o Nanquim ao vivo e a pilha dos módulos.
(() => {
  if (!window.TOPO || !("IntersectionObserver" in window)) return;
  const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)], T = window.TOPO, quieto = T.quieto, raiz = document.documentElement;
  if (!quieto) raiz.classList.add("js");

  // ---------- faixas: "viu" uma vez, "viva" enquanto está na tela ----------
  $$(".conta figure, .passos li, .fichas li, .bilhete, .lista details, .numeros, .canal li, .telao").forEach((e) => e.classList.add("sobe"));
  const viu = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("viu"); viu.unobserve(e.target); } }), { rootMargin: "0px 0px -14% 0px" });
  $$(".sobe, .cena-skill").forEach((e) => viu.observe(e)); const viuT = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.closest(".faixa").classList.add("viu"); viuT.unobserve(e.target); } }), { rootMargin: "0px 0px -16% 0px" }); $$(".faixa").forEach((f) => { const t = $(".tit, .passos", f); if (t) viuT.observe(t); });
  const viva = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("viva", e.isIntersecting))); $$(".faixa").forEach((e) => viva.observe(e));

  // ---------- vídeos: só baixam quando estão perto ----------
  const carrega = (v, modo = "auto") => { if (v.dataset.src) { v.preload = modo; v.src = v.dataset.src; delete v.dataset.src; } }, toca = (v) => v.play().catch(() => {});
  const perto = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { carrega(e.target); perto.unobserve(e.target); } }), { rootMargin: "500px 0px" }), noAr = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? (carrega(e.target), toca(e.target)) : e.target.pause(); }), { threshold: 0.25 });
  if (!quieto) $$("video[data-toca]").forEach((v) => { perto.observe(v); noAr.observe(v); });

  // o vídeo de exemplo: passa mudo; o toque liga o som, do começo
  const filme = $("#filme"), vf = $("video", filme); let comSom = false; if (!quieto) new IntersectionObserver(([e]) => { if (!e.isIntersecting) vf.pause(); else if (!comSom || !vf.dataset.parou) { carrega(vf); toca(vf); } }, { threshold: 0.3 }).observe(vf);
  const ouve = () => { carrega(vf); if (!comSom) { comSom = true; vf.muted = false; vf.volume = 1; try { vf.currentTime = 0; } catch {} filme.classList.add("tocando"); toca(vf); } else if (vf.paused) { delete vf.dataset.parou; toca(vf); } else { vf.dataset.parou = 1; vf.pause(); } }; $(".ouvir", filme).onclick = ouve; vf.onclick = ouve;

  // a aula 1: só baixa no toque; no fim, volta para a capa; saiu da tela, pausa (senão a voz fala por cima do resto da página)
  const telao = $("#telao"), va = $("video", telao); $(".toca", telao).onclick = () => { carrega(va); va.controls = true; telao.classList.add("tocando"); va.play().catch(() => {}); va.focus(); }; va.addEventListener("ended", () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); va.controls = false; telao.classList.remove("tocando"); va.preload = "none"; va.load(); }); new IntersectionObserver(([e]) => { if (!e.isIntersecting && !va.paused && document.pictureInPictureElement !== va) va.pause(); }).observe(va); va.addEventListener("play", () => { if (!vf.paused) { vf.dataset.parou = 1; vf.pause(); } }); vf.addEventListener("play", () => { if (comSom && !va.paused) va.pause(); });

  // copiar um pedido da aula 1
  const area = document.createElement("textarea"); area.readOnly = true; area.tabIndex = -1; area.setAttribute("aria-hidden", "true"); area.style.cssText = "position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0";
  const copia = async (t) => { try { await navigator.clipboard.writeText(t); return true; } catch { if (!area.parentNode) document.body.append(area); area.value = t; area.select(); try { return document.execCommand("copy"); } catch { return false; } } };
  $$(".copia").forEach((b) => { let volta = 0; b.onclick = async () => { const ok = await copia($(".pedido", b.closest(".pd")).textContent); b.textContent = ok ? "Copiado!" : "Não copiou"; b.classList.toggle("foi", ok); b.focus({ preventScroll: true }); clearTimeout(volta); volta = setTimeout(() => { b.textContent = "Copiar"; b.classList.toggle("foi", false); }, 2200); }; });

  // os módulos: cada cartaz se monta uma vez, quando chega, e para na capa
  const monta = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting && !v.dataset.foi) { v.dataset.foi = 1; carrega(v); toca(v); } }), { threshold: 0.55 }); if (!quieto) $$(".modulo video").forEach((v) => { perto.observe(v); monta.observe(v); });
  // e os de trás recuam um pouco enquanto o próximo cobre
  const pilha = $(".pilha"), mods = $$(".modulo").map((li) => [li, $("article", li)]); let pedido = 0; const empilha = () => { pedido = 0; const r = pilha.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const y = mods.map(([li]) => li.getBoundingClientRect().top), h = mods.map(([li]) => li.offsetHeight); mods.forEach(([, a], i) => { const k = i + 1 < mods.length ? VIVO.lim(1 - (y[i + 1] - y[i]) / h[i]) : 0; a.style.transform = k > 0.02 ? `scale(${(1 - 0.045 * k).toFixed(4)})` : ""; a.style.filter = k > 0.02 ? `brightness(${(1 - 0.24 * k).toFixed(3)})` : ""; }); };
  // cada cartaz sabe a própria altura: o que for mais alto que a tela só gruda depois de mostrar a última aula da lista
  const mede = new ResizeObserver((es) => es.forEach((e) => e.target.style.setProperty("--h", e.target.offsetHeight + "px"))); mods.forEach(([li]) => mede.observe(li));
  if (!quieto) addEventListener("scroll", () => { if (!pedido) pedido = requestAnimationFrame(empilha); }, { passive: true });

  // ---------- o que se escreve sozinho ----------
  const escreve = (e, txt, fim, ms = 42) => { let i = 0; e.innerHTML = "<span></span><span class=\"falta-digitar\"></span>"; const [a, b] = e.children, passo = () => { a.textContent = txt.slice(0, i); b.textContent = txt.slice(i); if (i++ < txt.length) setTimeout(passo, ms * (/[.:]/.test(txt[i - 2] ?? "") ? 6 : 0.7 + Math.random() * 0.6)); else fim?.(); }; passo(); };
  const troca = $("[data-troca]"); if (troca && !quieto) { const op = troca.dataset.troca.split("|"); let n = 0; new IntersectionObserver(([e]) => { clearInterval(troca.t); if (e.isIntersecting) troca.t = setInterval(() => { n ^= 1; escreve(troca, op[n], null, 46); }, 3600); }, { threshold: 1 }).observe(troca); }
  const cena = $("#cena-skill"); if (quieto) cena.classList.add("leu"); else { const f = $("[data-digita]", cena), txt = f.textContent; f.innerHTML = `<span class="falta-digitar">${txt}</span>`; new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => escreve(f, txt, () => setTimeout(() => cena.classList.add("leu"), 350), 34), 1300); } }, { threshold: 0.45 }).observe(cena); }

  // ---------- o Nanquim ao vivo nas outras partes ----------
  const atores = $$("canvas.vivo").map((c) => { const dur = +c.dataset.dur, V = 2, g = c.dataset.gestos.split(" ").map((x) => x.split(":")).map(([n, t]) => [+t, n]), [o, go] = T.folha(), borda = T.fazBorda(), ctx = c.getContext("2d"), A = VIVO.cria({ dur: dur + V + 1, palavras: [], gestos: [g[0], ...g.slice(1).map(([t, n]) => [t + V, n])], forca: new Uint8Array(Math.ceil((dur + V + 3) * 30)), eventos: [] }); let t = 0;
    return { c, d: 0, vendo: false, anda(dt) { if (!T.pronto()) return; t += dt; if (t >= dur + V) t -= dur; const larg = +(c.dataset.larg || 700), e = T.ajusta(c, larg); if (!e) return; let s = A.em(t); if (t > dur + V - 0.45) s = T.mistura(s, A.em(t - dur), (t - dur - V + 0.45) / 0.45); const H = c.height / e; if (o.width !== c.width || o.height !== c.height) { o.width = c.width; o.height = c.height; } go.setTransform(1, 0, 0, 1, 0, 0); go.clearRect(0, 0, o.width, o.height); const z = 0.93 * e * Math.min(1, H / 740); go.setTransform(z, 0, 0, z, larg / 2 * e, (H - 40) * e); T.CORPO.pinta(go, s, T.PEC, { rampa: 0 }); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height); borda(ctx, o, 7 * e, 4 * e); ctx.drawImage(o, 0, 0); } }; });
  const cp = $("#palito-fim"); if (cp) { const g = cp.getContext("2d"), [o, go] = T.folha(), b = T.fazBorda(); let u = 0; atores.push({ c: cp, vendo: false, anda(dt) { u += dt; if (u > 8) u -= 8; T.palito(u > 7.3 ? 0 : u, 1.1, cp, g, o, go, b); } }); }
  let antes = 0, rodando = false; const roda = (agora) => { const vis = atores.filter((a) => a.vendo); if (!vis.length || document.hidden) { rodando = false; return; } requestAnimationFrame(roda); const dt = antes ? Math.min(0.06, (agora - antes) / 1000) : 0; antes = agora; for (const a of vis) a.anda(dt); }, vai = () => { if (!rodando) { rodando = true; antes = 0; requestAnimationFrame(roda); } };
  const olho = new IntersectionObserver((es) => { es.forEach((e) => { const a = atores.find((x) => x.c === e.target); a.vendo = e.isIntersecting; }); if (!quieto) vai(); else atores.forEach((a) => { if (a.vendo && !a.foi && (a.c === cp || T.pronto())) { a.foi = 1; a.anda(a.c === cp ? 2.6 : 3); } }); }, { threshold: 0.12 }); atores.forEach((a) => olho.observe(a.c)); document.addEventListener("visibilitychange", () => { if (!document.hidden && !quieto) vai(); });

  // ---------- o botão que acompanha: some no topo e na compra ----------
  const fixo = $(".fixo"), fora = new Map(), ve = new IntersectionObserver((es) => { es.forEach((e) => fora.set(e.target, e.isIntersecting)); fixo.classList.toggle("mostra", ![...fora.values()].some(Boolean)); }, { threshold: 0.02 }); [$("#topo"), $("#comprar"), $("#fim")].forEach((e) => ve.observe(e));
  // para conferir: mostra tudo sem rolar
  window.restoTudo = () => { $$(".sobe, .cena-skill, .faixa").forEach((e) => e.classList.add("viu")); $$(".faixa").forEach((e) => e.classList.add("viva")); cena.classList.add("leu"); };
})();
