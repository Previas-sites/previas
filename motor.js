// Motor das prévias: junta um template com os dados de um negócio e devolve o HTML do site.
// Usado em dois lugares: na página pública (index.html deste repositório) e na aba
// Biblioteca do app Negócios, que mostra a prévia ao vivo enquanto os dados são editados.
//
// Sintaxe dos templates (um "mustache" mínimo):
//   {{campo}}             texto, sempre escapado
//   {{#lista}}…{{/lista}} repete para cada item (dentro, {{campo}} lê o item; {{n}} é o número do item)
//   {{#campo}}…{{/campo}} mostra só se o campo tem valor
//   {{^campo}}…{{/campo}} mostra só se o campo está vazio
(() => {
  'use strict';

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
  const pega = (ctx, k) => k.split('.').reduce((o, p) => (o == null ? undefined : o[p]), ctx);
  const vazio = (v) => v == null || v === '' || v === false || (Array.isArray(v) && !v.length);

  function preenche(s, ctx) {
    s = s.replace(/\{\{([#^])([\w.]+)\}\}([\s\S]*?)\{\{\/\2\}\}/g, (_, t, k, corpo) => {
      const v = pega(ctx, k);
      if (t === '^') return vazio(v) ? preenche(corpo, ctx) : '';
      if (vazio(v)) return '';
      if (Array.isArray(v)) return v.map((it, i) => preenche(corpo, { ...ctx, ...(it && typeof it === 'object' ? it : { item: it }), n: i + 1, n2: String(i + 1).padStart(2, '0') })).join('');
      return preenche(corpo, v && typeof v === 'object' ? { ...ctx, ...v } : ctx);
    });
    return s.replace(/\{\{([\w.]+)\}\}/g, (_, k) => esc(pega(ctx, k)));
  }

  /* ---------- cores ---------- */
  const hexOk = (h) => /^#[0-9a-f]{6}$/i.test(h || '');
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const hex = (c) => '#' + c.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');
  const mistura = (a, b, t) => hex(rgb(a).map((x, i) => x + (rgb(b)[i] - x) * t));
  const lum = (h) => { const [r, g, b] = rgb(h).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  // cor forte o bastante para texto branco em cima (contraste mínimo de 4.5)
  const escurecePraTexto = (h) => { let c = h; for (let i = 0; i < 12 && (1.05 / (lum(c) + 0.05)) < 4.5; i++) c = mistura(c, '#000000', 0.12); return c; };

  function paleta(cores) {
    const p = hexOk(cores && cores.primaria) ? cores.primaria : '#1f8a9e';
    const s = hexOk(cores && cores.secundaria) ? cores.secundaria : mistura(p, '#0b1b2b', 0.55);
    const forte = escurecePraTexto(p);
    return {
      '--c1': p, '--c1-forte': forte, '--c1-escura': mistura(forte, '#000000', 0.35),
      '--c1-clara': mistura(p, '#ffffff', 0.86), '--c1-suave': mistura(p, '#ffffff', 0.94),
      '--c2': s, '--sobre-c1': '#ffffff'
    };
  }

  /* ---------- links seguros ---------- */
  const url = (u) => { try { const x = new URL(String(u || '').trim()); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } };
  const digitos = (n) => String(n || '').replace(/\D/g, '');
  const whatsLink = (n, msg) => { let d = digitos(n); if (d.length < 10) return ''; if (d.length <= 11) d = '55' + d; return `https://wa.me/${d}${msg ? '?text=' + encodeURIComponent(msg) : ''}`; };
  const instaUser = (s) => String(s || '').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '').replace(/[^\w.]/g, '');
  // Facebook: aceita o endereço inteiro, facebook.com/pagina ou só o nome da página
  const faceUrl = (s) => {
    s = String(s || '').trim(); if (!s) return '';
    if (/^https?:\/\//i.test(s)) return /^https:\/\/([\w-]+\.)?(facebook|fb)\.com\//i.test(url(s)) ? url(s) : '';
    const u = s.replace(/^(www\.|m\.)?(facebook|fb)\.com\//i, '').replace(/^@/, '').replace(/[?#].*$/, '').replace(/\/+$/, '');
    return /^[\w.\-/=]+$/.test(u) ? `https://www.facebook.com/${u}` : '';
  };
  const sigla = (nome) => String(nome || '').replace(/\b(dra?|cl[ií]nica|odonto(logia)?|studio|est[eé]tica|sal[aã]o|de|da|do|e)\b\.?/gi, ' ').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'A';

  // completa os dados com o que o template usa: links prontos, paleta, fotos com endereço inteiro
  function prepara(dados, base, meta) {
    const d = { ...(meta && meta.padrao ? meta.padrao : {}), ...(dados || {}) };
    const b = String(base || '').replace(/\/?$/, '/');
    const foto = (f) => (!f ? '' : /^https?:\/\//i.test(f) ? url(f) : b + String(f).replace(/^\//, ''));
    const fotos = d.fotos || {};
    const msg = `Olá! Vim pelo site da ${d.nome || 'clínica'} e gostaria de agendar uma avaliação.`;
    const ig = instaUser(d.insta);
    const pal = paleta(d.cores);
    return {
      ...d,
      base: b,
      logo: url(d.logo),
      sigla: sigla(d.nome),
      whats_link: whatsLink(d.whats, msg) || '#contato',
      tem_whats: !!whatsLink(d.whats),
      insta_user: ig, insta_link: ig ? `https://instagram.com/${ig}` : '',
      mapa: d.endereco ? `https://www.google.com/maps?q=${encodeURIComponent([d.endereco, d.cidade].filter(Boolean).join(', '))}&output=embed` : '',
      foto_hero: foto(fotos.hero), foto_sobre: foto(fotos.sobre),
      galeria: (fotos.galeria || []).map(foto).filter(Boolean).map((src) => ({ src })),
      tem_galeria: (fotos.galeria || []).some(Boolean),
      servicos: (d.servicos || []).filter((s) => s && s.nome).map((s) => { const ic = s.ic || 'dente'; return { desc: '', ...s, ic, ['ic_' + ic]: true }; }),
      cor_css: Object.entries(pal).map(([k, v]) => `${k}:${v}`).join(';'),
      // as mesmas cores em hexadecimal, para usar direto nos ícones (o print não entende variáveis CSS em SVG)
      cor1: pal['--c1'], cor1_forte: pal['--c1-forte'], cor1_escura: pal['--c1-escura'], cor1_clara: pal['--c1-clara'],
      ano: new Date().getFullYear()
    };
  }

  function render(template, dados, base, meta) {
    return preenche(template, prepara(dados, base, meta));
  }

  /* ---------- cor da logo ---------- */
  // pega a cor mais marcante da logo (ignora branco, preto e cinza)
  async function corDaLogo(src) {
    const im = new Image(); im.crossOrigin = 'anonymous';
    await new Promise((ok, erro) => { im.onload = ok; im.onerror = erro; im.src = src; });
    const W = 64, H = Math.max(1, Math.round(64 * im.naturalHeight / im.naturalWidth));
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d');
    cx.drawImage(im, 0, 0, W, H); const px = cx.getImageData(0, 0, W, H).data;
    const caixas = new Map();
    for (let i = 0; i < px.length; i += 4) {
      const [r, g, b, a] = [px[i], px[i + 1], px[i + 2], px[i + 3]]; if (a < 200) continue;
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const sat = mx ? (mx - mn) / mx : 0;
      if (sat < 0.25 || mx < 40 || mn > 235) continue;
      const k = `${r >> 4},${g >> 4},${b >> 4}`; const c = caixas.get(k) || { n: 0, r: 0, g: 0, b: 0, s: 0 };
      c.n++; c.r += r; c.g += g; c.b += b; c.s += sat; caixas.set(k, c);
    }
    let melhor = null; caixas.forEach((c) => { const nota = c.n * (0.5 + c.s / c.n); if (!melhor || nota > melhor.nota) melhor = { ...c, nota }; });
    return melhor ? hex([melhor.r / melhor.n, melhor.g / melhor.n, melhor.b / melhor.n]) : null;
  }

  /* ---------- modelos no formato "site" ---------- */
  // Uma pasta com index.html, style.css, config.js e script.js (o mesmo site que vai para o cliente).
  // Para a prévia, os quatro viram um HTML só (o app não deixa carregar arquivos soltos) e os dados
  // da Biblioteca entram por cima do config.js em window.SITE_DADOS.
  const ARQS = ['index.html', 'style.css', 'config.js', 'script.js'];
  async function baixaSite(base, id) {
    const b = String(base || '').replace(/\/?$/, '/') + 'templates/' + id + '/';
    const t = await Promise.all(ARQS.map((f) => fetch(b + f, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error('sem ' + f); return r.text(); })));
    return { html: t[0], css: t[1], config: t[2], script: t[3], base: b };
  }

  // "Segunda a sexta, 8h às 18h · Sábado, 8h às 12h" → { seg: [['08:00','18:00']], ... }
  const DIA = { dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, sab: 6 };
  const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  function horarios(txt) {
    const out = {}; DIAS.forEach((d) => { out[d] = []; });
    const s = String(txt || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    let achou = false;
    s.split(/[·•;|\n]+/).forEach((parte) => {
      const ds = [...parte.matchAll(/\b(dom|seg|ter|qua|qui|sex|sab)[a-z]*(?:-feira)?/g)].map((m) => DIA[m[1]]);
      const hs = [...parte.matchAll(/(\d{1,2})(?:[:h](\d{2}))?\s*h?\s*(?:as|a|ate|-|–|—)\s*(\d{1,2})(?:[:h](\d{2}))?\s*h?/g)]
        .map((m) => [`${m[1].padStart(2, '0')}:${m[2] || '00'}`, `${m[3].padStart(2, '0')}:${m[4] || '00'}`]).filter(([a, b]) => a < b && +b.slice(0, 2) <= 24);
      if (!ds.length || !hs.length) return;
      let dias = ds;
      if (ds.length === 2 && /\b(a|ate|-|–)\b|\s[-–]\s/.test(parte.slice(parte.indexOf(DIAS[ds[0]]), parte.lastIndexOf(DIAS[ds[1]])))) { dias = []; for (let i = ds[0]; ; i = (i + 1) % 7) { dias.push(i); if (i === ds[1] || dias.length > 7) break; } }
      dias.forEach((i) => { out[DIAS[i]] = hs; }); achou = true;
    });
    return achou ? out : null;
  }

  // dados da Biblioteca → formato do config.js do modelo
  function paraConfig(dados, base, meta, opc = {}) {
    const d = { ...(meta && meta.padrao ? meta.padrao : {}), ...(dados || {}) };
    const b = String(base || '').replace(/\/?$/, '/');
    const foto = (f) => (!f ? '' : /^https?:\/\//i.test(f) ? url(f) : b + String(f).replace(/^\//, ''));
    const fotos = d.fotos || {};
    let z = digitos(d.whats); if (z.length >= 10 && z.length <= 11) z = '55' + z;
    const ig = instaUser(d.insta);
    const resp = String(d.responsavel || '').trim(); const reg = String(d.registro || '').trim();
    const galeria = (fotos.galeria || []).map(foto).filter(Boolean).slice(0, 6);
    const hz = horarios(d.horario);
    const sec = d.secoes || {};
    return {
      tipo: d.tipo === 'profissional' ? 'profissional' : 'clinica',
      nome: String(d.nome || '').trim(),
      profissional: { nome: resp || String(d.nome || '').trim(), especialidade: String(d.especialidade || '').trim(), cro: reg },
      responsavelTecnico: { nome: resp, cro: reg },
      cidade: String(d.cidade || '').trim(), endereco: String(d.endereco || '').trim(), mapa: '',
      telefone: '', email: '', whatsapp: z.length >= 12 ? z : '',
      redes: { instagram: ig ? `https://instagram.com/${ig}` : '', facebook: faceUrl(d.face) },
      horarios: hz || Object.fromEntries(DIAS.map((x) => [x, []])),
      horarioTexto: hz ? '' : String(d.horario || '').trim(),
      ...(hexOk(d.cores && d.cores.primaria) ? { cores: { primaria: d.cores.primaria } } : {}),
      imagens: { logo: url(d.logo) || (d.logo ? foto(d.logo) : ''), hero: foto(fotos.hero), sobre: foto(fotos.sobre), espaco: galeria, compartilhar: foto(fotos.hero) },
      secoes: { sobre: sec.sobre !== false, tratamentos: sec.tratamentos !== false, espaco: sec.espaco !== false && galeria.length > 0, depoimentos: sec.depoimentos !== false, faq: sec.faq !== false, contato: true },
      tratamentos: (d.servicos || []).filter((s) => s && String(s.nome || '').trim()).slice(0, 9).map((s) => ({ icone: s.ic || 'dente', nome: String(s.nome).trim(), texto: String(s.desc || '').trim() })),
      textosEditados: d.textos && typeof d.textos === 'object' && !Array.isArray(d.textos) ? { ...d.textos } : {},
      esconderMarcas: opc.marcas !== true
    };
  }

  // JSON dentro de <script> sem deixar nenhum texto fechar a tag
  // troca < e as quebras de linha especiais pelo código \uXXXX (texto), para nenhum dado fechar o <script>
  const jsonSeguro = (o) => JSON.stringify(o).replace(/[<>&\u2028\u2029]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  const semFecha = (s) => String(s).replace(/<\/(script|style)/gi, '<\\/$1');

  // um HTML só, pronto para srcdoc ou document.write. modo: 'site' (com animação), 'editor' ou 'print'
  function montaSite(arqs, dados, meta, modo, opc = {}) {
    const cfg = paraConfig(dados, arqs.base.replace(/templates\/[^/]+\/$/, ''), meta, opc);
    let h = arqs.html;
    const troca = (re, fn) => { h = h.replace(re, fn); };
    troca(/<link rel="stylesheet" href="style\.css">/, () => `<style>${arqs.css.replace(/<\/style/gi, '<\\/style')}</style>`);
    troca(/<script id="site-config" src="config\.js"><\/script>/, () => `<script>${semFecha(arqs.config)}</script>\n<script>window.SITE_MODO=${JSON.stringify(modo)};window.SITE_BASE=${jsonSeguro(arqs.base)};window.SITE_DADOS=${jsonSeguro(cfg)};</script>`);
    // as bibliotecas de animação só entram no site de verdade; ali carregam antes do script (sem defer)
    troca(/<script data-anim [^>]*><\/script>\s*/g, (m) => (modo === 'site' ? m.replace(' defer', '') : ''));
    troca(/<script id="site-script" src="script\.js" defer><\/script>/, () => `<script>${semFecha(arqs.script)}</script>`);
    troca(/href="assets\//g, () => `href="${arqs.base}assets/`);
    if (opc.noindex) troca('<head>', () => '<head>\n  <meta name="robots" content="noindex, nofollow">');
    return h;
  }

  window.Previa = { render, prepara, preenche, paleta, corDaLogo, esc, url, whatsLink, baixaSite, montaSite, paraConfig, horarios };
})();
