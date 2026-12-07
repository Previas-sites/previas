// Monta o site a partir do config.js. Não edite aqui para trocar dados de um cliente: use o config.js.
// Variáveis opcionais, usadas pela Biblioteca do app Negócios:
//   window.SITE_DADOS  dados que sobrepõem o config (prévia de um cliente)
//   window.SITE_MODO   'site' (padrão), 'editor' (prévia ao vivo, sem animação) ou 'print'
//   window.SITE_BASE   endereço da pasta do modelo, para achar as imagens de assets/
(() => {
  'use strict';

  /* ---------- dados ---------- */
  const junta = (a, b) => {
    if (Array.isArray(b)) return b.slice();
    if (b && typeof b === 'object') { const o = { ...(a && typeof a === 'object' && !Array.isArray(a) ? a : {}) }; Object.keys(b).forEach((k) => { o[k] = junta(o[k], b[k]); }); return o; }
    return b === undefined ? a : b;
  };
  const C = junta(window.SITE_CONFIG || {}, window.SITE_DADOS || {});
  const MODO = window.SITE_MODO || (/^(editor|print)$/.exec(new URLSearchParams(location.search).get('modo') || '') || ['site'])[0];
  const ESTATICO = MODO !== 'site';
  const BASE = String(window.SITE_BASE || '');
  const PRO = C.tipo === 'profissional';
  // a área do modelo (config.area): nomes, ícone da marca e tipo do JSON-LD
  const AREA = { rotulo: 'Odontologia', clinica: 'Clínica odontológica', icone: 'dente', ld: ['Dentist', 'MedicalClinic'], resp: 'Responsável técnico', fotoAlt: 'Dentista atendendo no consultório odontológico', ...(C.area || {}) };
  const raiz = document.documentElement;
  if (ESTATICO) raiz.classList.add('estatico');

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
  const tem = (s) => !!String(s ?? '').trim();
  const real = (s) => tem(s) && !/\[[^\]]+\]/.test(String(s)); // dado de verdade, não placeholder
  // prévia para o cliente (esconderMarcas): bloco sem dado de verdade some, em vez de mostrar [PLACEHOLDER]
  const LIMPO = !!C.esconderMarcas;
  const mostra = (s) => (LIMPO ? real(s) : tem(s));
  const pro = C.profissional || {};
  const rt = C.responsavelTecnico || {};
  const quem = PRO ? { nome: pro.nome, cro: pro.cro } : { nome: rt.nome, cro: rt.cro };
  const vars = { nome: PRO ? pro.nome : C.nome, clinica: C.nome, cidade: C.cidade, profissional: pro.nome, especialidade: pro.especialidade, endereco: C.endereco };

  // texto conforme o tipo, com {campos} preenchidos e, na prévia, sem as marcas de conferência
  const t = (v) => {
    if (v && typeof v === 'object' && !Array.isArray(v)) v = PRO ? (v.profissional ?? v.clinica) : (v.clinica ?? v.profissional);
    let s = String(v ?? '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    if (C.esconderMarcas) s = s.replace(/\s*\[CONFIRMAR COM O CLIENTE\]\.?/g, '').trim();
    return s;
  };
  const T = C.textos || {};
  // título: "|" quebra a linha e *palavra* fica em destaque
  const titulo = (v, linhas) => {
    const parts = t(v).split('|').map((l) => esc(l.trim()).replace(/\*([^*]+)\*/g, '<em>$1</em>'));
    return linhas ? parts.map((l) => `<span class="linha">${l}</span>`).join('') : parts.join(' ');
  };
  const nomeTopo = PRO ? pro.nome : C.nome;
  const subMarca = PRO && mostra(pro.especialidade) ? pro.especialidade : AREA.rotulo;

  /* ---------- cores ---------- */
  const hexOk = (h) => /^#[0-9a-f]{6}$/i.test(h || '');
  const paraHsl = (h) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let hh = 0, s = 0;
    if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60; }
    return [hh, s, l];
  };
  const deHsl = (h, s, l) => {
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    return '#' + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
  };
  const lum = (hx) => { const c = [1, 3, 5].map((i) => { const x = parseInt(hx.slice(i, i + 2), 16) / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const rgbDe = (hx) => [1, 3, 5].map((i) => parseInt(hx.slice(i, i + 2), 16)).join(', ');
  const P = (() => {
    const base = hexOk(C.cores && C.cores.primaria) ? C.cores.primaria : '#1f5aa6';
    const [h, s0, l0] = paraHsl(base); const s = Math.min(s0, 0.7);
    let la = l0; let azul = deHsl(h, s0, la); for (let i = 0; i < 40 && 1.05 / (lum(azul) + 0.05) < 4.6; i++) { la -= 0.02; azul = deHsl(h, s0, la); }
    return {
      'marinho-950': deHsl(h, s * 0.97, 0.12), 'marinho-900': deHsl(h, s * 0.96, 0.17), 'marinho-800': deHsl(h, s * 0.94, 0.23),
      azul, 'azul-forte': deHsl(h, s0, Math.max(0.1, la - 0.07)), 'azul-claro': deHsl(h, s * 0.98, 0.74), 'azul-suave': deHsl(h, s * 0.96, 0.92),
      gelo: deHsl(h, Math.min(s, 0.6), 0.97), 'gelo-2': deHsl(h, s * 0.8, 0.95), linha: deHsl(h, s * 0.7, 0.89),
      texto: deHsl(h, s * 0.82, 0.13), 'texto-2': deHsl(h, s * 0.32, 0.37), 'claro-2': deHsl(h, s * 0.82, 0.85)
    };
  })();
  Object.entries(P).forEach(([k, v]) => raiz.style.setProperty('--' + k, v));
  raiz.style.setProperty('--marinho-900-rgb', rgbDe(P['marinho-900']));
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = P['marinho-900'];

  /* ---------- ícones (cor fixa: o print não entende currentColor em SVG) ---------- */
  const D = {
    dente: '<path d="M7.5 3C5 3 3.5 5 3.5 7.6c0 2.1.8 3.6 1.4 5.2.6 1.7.9 3.6 1.3 5.6.3 1.6 1 2.6 2 2.6 1.3 0 1.6-1.7 1.9-3.4.3-1.6.6-3 1.9-3s1.6 1.4 1.9 3c.3 1.7.6 3.4 1.9 3.4 1 0 1.7-1 2-2.6.4-2 .7-3.9 1.3-5.6.6-1.6 1.4-3.1 1.4-5.2C20.5 5 19 3 16.5 3c-1.9 0-2.8 1-4.5 1s-2.6-1-4.5-1Z"/>',
    avaliacao: '<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4.5V3h6v1.5"/><path d="m9 13 2 2 4-4"/>',
    limpeza: '<path d="M12 3s5.5 6 5.5 10a5.5 5.5 0 0 1-11 0C6.5 9 12 3 12 3Z"/><path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5"/>',
    clareamento: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    ortodontia: '<rect x="2.5" y="7.5" width="19" height="9" rx="4.5"/><path d="M2.5 12h19"/><rect x="6.5" y="10" width="3" height="4" rx=".8"/><rect x="14.5" y="10" width="3" height="4" rx=".8"/>',
    implante: '<path d="M7 3.8C8.6 3.3 10.2 3 12 3s3.4.3 5 .8L16 9H8L7 3.8Z"/><path d="M12 9v12M9 12h6M9.5 15h5M10 18h4"/>',
    infantil: '<circle cx="12" cy="12" r="9"/><path d="M8.3 14.2a4.3 4.3 0 0 0 7.4 0"/><path d="M9 9.8v.4M15 9.8v.4"/>',
    coracao: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.5 2.7C19.5 15.4 12 20 12 20Z"/>',
    conversa: '<path d="M20.5 11.5a8 8 0 0 1-11.8 7L4 19.8l1.3-4.4a8 8 0 1 1 15.2-3.9Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
    escudo: '<path d="M12 3 19 6v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/>',
    seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    fone: '<path d="M5.5 3.5h3.3l1.8 4.6-2.2 1.4a11.6 11.6 0 0 0 6.1 6.1l1.4-2.2 4.6 1.8v3.3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 3.5 5.7a2 2 0 0 1 2-2.2Z"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    facebook: '<path d="M14.5 8.5h2.5V5h-2.5a4 4 0 0 0-4 4v2.5H8V15h2.5v6H14v-6h2.5l.5-3.5h-3V9.5a1 1 0 0 1 1-1Z"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    foto: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10.5" r="1.8"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
    alinhador: '<path d="M3.5 9.5C3.5 7.6 5 6.5 7 6.5h10c2 0 3.5 1.1 3.5 3 0 4.3-3.6 8-8.5 8s-8.5-3.7-8.5-8Z"/><path d="M7.5 10h9"/>',
    contencao: '<path d="M4 10c0 4.4 3.6 8 8 8s8-3.6 8-8"/><path d="M4 10h16"/><path d="M8 10v2M12 10v3M16 10v2"/>',
    osso: '<path d="M8.6 15.4 15.4 8.6"/><path d="M8.6 15.4a2.3 2.3 0 1 1-3.3 1.6 2.3 2.3 0 1 1 1.6-3.3l1.7 1.7Z"/><path d="M15.4 8.6a2.3 2.3 0 1 1 3.3-1.6 2.3 2.3 0 1 1-1.6 3.3l-1.7-1.7Z"/>',
    coluna: '<rect x="8" y="2.5" width="8" height="4" rx="1.6"/><rect x="8" y="10" width="8" height="4" rx="1.6"/><rect x="8" y="17.5" width="8" height="4" rx="1.6"/><path d="M12 6.5V10M12 14v3.5"/>',
    joelho: '<path d="M9 2.5v7.5l2.5 3.5-1.5 8"/><path d="M15 2.5v7l1.5 4-2 8"/><path d="M11.5 13.5h4"/>',
    fisio: '<circle cx="12" cy="4.5" r="2"/><path d="M4.5 9.5 12 11l7.5-1.5"/><path d="M12 11v4.5l-3 6M12 15.5l3 6"/>',
    esporte: '<circle cx="12" cy="12" r="9"/><path d="M3.6 9.6c3.3.6 6.4 4 7 11.2M20.4 9.6c-3.3.6-6.4 4-7 11.2M6.8 4.7c2.6 2 7.8 2 10.4 0"/>',
    infiltracao: '<path d="m14 4 6 6"/><path d="m17 7 3-3"/><path d="M16 6 7.5 14.5l2 2L18 8"/><path d="m8.5 15.5-4.5 4.5"/><path d="m11 9 1.5 1.5M9 11l1.5 1.5"/>',
    raiox: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M12 7v10M9 9h6M9.5 12h5M10 15h4"/>',
    mapa: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z"/><path d="M9 4v14M15 6v14"/>'
  };
  const APELIDO = { escova: 'limpeza', brilho: 'clareamento', sorriso: 'clareamento', crianca: 'infantil' };
  const ic = (n, cor, w = 1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${D[APELIDO[n] || n] || D.dente}</svg>`;
  const ZAP = (cor) => `<svg viewBox="0 0 24 24" fill="${cor}" aria-hidden="true" focusable="false"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41Z"/></svg>`;
  const ESTRELA = (cor) => `<svg viewBox="0 0 20 20" fill="${cor}" aria-hidden="true" focusable="false"><path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6Z"/></svg>`;
  const ESTRELAS = (n) => { const k = Math.max(1, Math.min(5, Math.round(+n || 5))); return `<div class="estrelas" role="img" aria-label="${k} de 5 estrelas">${Array.from({ length: 5 }, (_, i) => ESTRELA(i < k ? '#b26a00' : '#d5dbe4')).join('')}</div>`; };
  const seta = (fundo) => `<span class="seta" aria-hidden="true">${ic('seta', fundo, 2)}</span>`;

  /* ---------- links ---------- */
  const zapNum = String(C.whatsapp || '').replace(/\D/g, '');
  const temZap = zapNum.length >= 12 && !/\[/.test(String(C.whatsapp));
  const zapLink = (msg) => (temZap ? `https://wa.me/${zapNum}?text=${encodeURIComponent(msg || C.mensagemWhatsApp || '')}` : '#contato');
  const alvo = temZap ? ' target="_blank" rel="noopener"' : '';
  const ARQ = (u) => { u = String(u || '').trim(); if (!u) return ''; if (/^(https?:|data:|blob:)/i.test(u)) return u; return BASE + u.replace(/^\.?\//, ''); };
  const agendar = (extra = '', msg) => `<a class="btn btn-pri ${extra}" href="${esc(zapLink(msg))}"${alvo}><span>${esc(t((C.botoes || {}).agendar || 'Agendar avaliação'))}</span>${seta(P.azul)}</a>`;
  const B = C.botoes || {};

  /* ---------- fotos ---------- */
  const ph = (rotulo, claro) => `<div class="ph${claro ? ' claro' : ''}" role="img" aria-label="${esc(rotulo)}">${ic('foto', claro ? P['texto-2'] : P['claro-2'], 1.4)}<span>${esc(rotulo)}</span></div>`;
  const foto = (src, alt, rotulo, w, h, opc = {}) => {
    const u = ARQ(src);
    if (!u) return ph(rotulo, opc.claro);
    return `<img src="${esc(u)}" alt="${esc(alt)}" width="${w}" height="${h}" ${opc.cedo ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" data-ph="${esc(rotulo)}"${opc.claro ? ' data-claro' : ''}>`;
  };
  const IM = C.imagens || {};

  /* ---------- horários ---------- */
  const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const NOMES = { dom: 'Dom', seg: 'Seg', ter: 'Ter', qua: 'Qua', qui: 'Qui', sex: 'Sex', sab: 'Sáb' };
  const NOMES_L = { dom: 'domingo', seg: 'segunda', ter: 'terça', qua: 'quarta', qui: 'quinta', sex: 'sexta', sab: 'sábado' };
  const HZ = C.horarios && typeof C.horarios === 'object' ? C.horarios : null;
  const min = (s) => { const m = /^(\d{1,2}):?(\d{2})?$/.exec(String(s || '').trim()); return m ? +m[1] * 60 + +(m[2] || 0) : null; };
  const hh = (m) => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`;
  const faixas = (d) => ((HZ && HZ[d]) || []).map(([a, b]) => [min(a), min(b)]).filter(([a, b]) => a !== null && b !== null && b > a);
  const temHorario = !!HZ && DIAS.some((d) => faixas(d).length);
  const agora = (() => {
    try {
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
      return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: (+p.hour % 24) * 60 + +p.minute };
    } catch (e) { const n = new Date(); return { d: n.getDay(), m: n.getHours() * 60 + n.getMinutes() }; }
  })();
  const status = (() => {
    if (!temHorario) return null;
    const hoje = DIAS[agora.d]; const aberto = faixas(hoje).find(([a, b]) => agora.m >= a && agora.m < b);
    if (aberto) return { aberto: true, txt: `Fecha às ${hh(aberto[1])}` };
    const depois = faixas(hoje).find(([a]) => a > agora.m); if (depois) return { aberto: false, txt: `Abre hoje às ${hh(depois[0])}` };
    for (let i = 1; i <= 7; i++) { const d = DIAS[(agora.d + i) % 7]; const f = faixas(d)[0]; if (f) return { aberto: false, txt: `Abre ${i === 1 ? 'amanhã' : NOMES_L[d]} às ${hh(f[0])}` }; }
    return null;
  })();
  const textoDia = (d) => { const f = faixas(d); return f.length ? f.map(([a, b]) => `${hh(a)} às ${hh(b)}`).join(' e ') : 'Fechado'; };
  const grupos = (() => {
    if (!temHorario) return [];
    const ordem = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom']; const out = [];
    ordem.forEach((d) => { const v = textoDia(d); const u = out[out.length - 1]; if (u && u.v === v) u.dias.push(d); else out.push({ v, dias: [d] }); });
    return out.map((g) => ({ ...g, rot: g.dias.length > 2 ? `${NOMES[g.dias[0]]} a ${NOMES[g.dias[g.dias.length - 1]].toLowerCase()}` : g.dias.map((d) => NOMES[d]).join(' e '), hoje: g.dias.includes(DIAS[agora.d]) }));
  })();
  const horarioLivre = t(C.horarioTexto || '');
  // {horario} por extenso para os textos: "segunda a sexta, das 8h às 18h; sábado, das 8h às 12h"
  vars.horario = temHorario
    ? grupos.filter((g) => g.v !== 'Fechado').map((g) => `${g.dias.length > 2 ? `${NOMES_L[g.dias[0]]} a ${NOMES_L[g.dias[g.dias.length - 1]]}` : g.dias.map((d) => NOMES_L[d]).join(' e ')}, das ${g.v}`).join('; ')
    : horarioLivre.replace(/^\w/, (c) => c.toLowerCase());

  /* ---------- seções ---------- */
  const S = C.secoes || {};
  const ON = (k) => S[k] !== false;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const marca = () => {
    const lg = ARQ(IM.logo);
    if (lg) return `<span class="logo-chip"><img src="${esc(lg)}" alt="${esc(nomeTopo)}" width="190" height="46"></span>`;
    return `<span class="marca-ic">${ic(AREA.icone, '#ffffff', 1.5)}</span><span><b>${esc(nomeTopo)}</b><small>${esc(subMarca)}</small></span>`;
  };

  // cabeçalho
  $$('[data-marca]').forEach((a) => { a.innerHTML = marca(); a.setAttribute('aria-label', `${nomeTopo}: início`); });
  const MENU = [['sobre', 'Sobre', ON('sobre')], ['tratamentos', 'Tratamentos', ON('tratamentos')], ['depoimentos', 'Depoimentos', ON('depoimentos') && (C.depoimentos || []).some((d) => !LIMPO || (real(t(d.texto)) && real(t(d.nome))))], ['contato', 'Contato', ON('contato')]].filter((x) => x[2]);
  $('[data-menu]').innerHTML = MENU.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('');
  $$('[data-agendar]').forEach((a) => { a.href = zapLink(); if (temZap) { a.target = '_blank'; a.rel = 'noopener'; } a.innerHTML = `<span>${esc(t(B.agendar || 'Agendar avaliação'))}</span>${seta(P.azul)}`; });

  // topo
  const hero = $('#inicio');
  const quemTxt = PRO ? [pro.especialidade, pro.cro].filter(mostra).join(' · ') : [AREA.resp, rt.cro].filter(mostra).join(' · ');
  hero.innerHTML = `
    <div class="hero-foto">${foto(IM.hero || IM.heroPadrao, !IM.hero ? AREA.fotoAlt : PRO ? `${pro.nome} no consultório` : `Consultório da ${C.nome}`, 'Foto do consultório, da equipe ou do profissional', 1600, 1100, { cedo: true })}</div>
    <div class="hero-in">
      <div class="hero-txt">
        <h1 class="h1" id="hero-t" data-entra>${titulo(T.heroTitulo, true)}</h1>
        <p data-entra>${esc(t(T.heroTexto))}</p>
        <div class="acoes" data-entra>${agendar()}${ON('tratamentos') ? `<a class="btn btn-contorno" href="#tratamentos"><span>${esc(t(B.verTratamentos || 'Ver tratamentos'))}</span>${seta('#ffffff')}</a>` : ''}</div>
      </div>
      <aside class="vidro" data-entra aria-label="Atendimento">
        ${status ? `<div class="vidro-bl"><span class="selo${status.aberto ? '' : ' fechado'}"><i aria-hidden="true"></i>${status.aberto ? 'Aberto agora' : 'Fechado agora'}</span><span class="selo-sub">${esc(status.txt)}</span></div>` : ''}
        ${temHorario ? `<div class="vidro-bl"><small>Hoje</small><strong>${esc(textoDia(DIAS[agora.d]))}</strong></div>` : horarioLivre ? `<div class="vidro-bl"><small>Horários</small><strong>${esc(horarioLivre)}</strong></div>` : ''}
      </aside>
    </div>`;

  // sobre
  const sobre = $('#sobre');
  if (!ON('sobre')) sobre.hidden = true;
  else {
    const difs = (T.diferenciais || []).slice(0, 3).map((d) => `<div class="dif" data-rev><span class="ic">${ic(d.icone, P.azul)}</span><b>${esc(t(d.titulo))}</b><span>${esc(t(d.texto))}</span></div>`).join('');
    sobre.innerHTML = `<div class="cont sobre-in">
      <div class="sobre-txt">
        <h2 class="h2" id="sobre-t" data-rev>${titulo(T.sobreTitulo)}</h2>
        <p class="lead" data-rev>${esc(t(T.sobreTexto))}</p>
        <div class="difs">${difs}</div>
      </div>
      <div class="sobre-foto" data-rev>
        ${foto(IM.sobre, PRO ? pro.nome : `Equipe da ${C.nome}`, PRO ? 'Foto do profissional' : 'Foto da equipe ou da clínica', 1400, 960, { claro: true })}
        ${mostra(quem.nome) ? `<div class="cartao-resp">
          <span><b>${esc(quem.nome)}</b><span>${esc(quemTxt)}</span></span>
          <span class="ic">${ic('escudo', P.azul)}</span>
        </div>` : ''}
      </div>
    </div>`;
  }

  // tratamentos
  const trat = $('#tratamentos');
  if (!ON('tratamentos')) trat.hidden = true;
  else {
    trat.classList.add('escuro');
    const msgT = (n) => `${String(C.mensagemWhatsApp || '').replace(/\.?\s*$/, '')}. Tenho interesse em: ${n}.`;
    const cards = (C.tratamentos || []).slice(0, 9).map((x, i) => `
      <a class="c-trat${i === 0 ? ' real' : ''}" href="${esc(zapLink(msgT(t(x.nome))))}"${alvo} data-rev aria-label="${esc(`${t(B.agendar || 'Agendar avaliação')}: ${t(x.nome)}`)}">
        <span class="ic"><span class="ic-escuro">${ic(x.icone, P['azul-claro'])}</span><span class="ic-claro">${ic(x.icone, P.azul)}</span></span>
        <h3>${esc(t(x.nome))}</h3>
        <p>${esc(t(x.texto))}</p>
        <span class="seta" aria-hidden="true"><span class="s-esc">${ic('seta', P['marinho-900'], 2)}</span><span class="s-cla">${ic('seta', '#ffffff', 2)}</span></span>
      </a>`).join('');
    trat.innerHTML = `<div class="cont trat-in">
      <div class="trat-txt"><h2 class="h2" id="trat-t" data-rev>${titulo(T.tratamentosTitulo)}</h2><p class="lead" data-rev>${esc(t(T.tratamentosTexto))}</p></div>
      <div class="grade-trat">${cards}</div>
      <div class="trat-cta" data-rev>${agendar()}</div>
    </div>`;
  }

  // o espaço
  const esp = $('#espaco'); const fotosEsp = (IM.espaco || []).filter(tem).slice(0, 6);
  if (!ON('espaco') || !fotosEsp.length) esp.hidden = true;
  else {
    const SPANS = { 1: [[12, 2]], 2: [[6, 2], [6, 2]], 3: [[6, 2], [6, 1], [6, 1]], 4: [[6, 2], [6, 1], [3, 1], [3, 1]], 5: [[6, 2], [3, 1], [3, 1], [3, 1], [3, 1]], 6: [[4, 1], [4, 1], [4, 1], [4, 1], [4, 1], [4, 1]] }[fotosEsp.length];
    esp.innerHTML = `<div class="cont">
      <div class="cab"><h2 class="h2" id="espaco-t" data-rev>${titulo(T.espacoTitulo)}</h2><p class="lead" data-rev>${esc(t(T.espacoTexto))}</p></div>
      <div class="galeria">${fotosEsp.map((f, i) => `<figure style="grid-column: span ${SPANS[i][0]}; grid-row: span ${SPANS[i][1]}" data-rev>${foto(f, `Espaço ${PRO ? 'do consultório' : 'da clínica'}, foto ${i + 1}`, 'Foto do espaço', 1200, 900, { claro: true })}</figure>`).join('')}</div>
    </div>`;
  }

  // depoimentos
  const dep = $('#depoimentos');
  const DEP = (C.depoimentos || []).filter((d) => !LIMPO || (real(t(d.texto)) && real(t(d.nome))));
  if (!ON('depoimentos') || !DEP.length) { dep.hidden = true; }
  else {
    dep.innerHTML = `<div class="cont">
      <div class="cab"><h2 class="h2" id="depo-t" data-rev>${titulo(T.depoimentosTitulo)}</h2><p class="lead" data-rev>${esc(t(T.depoimentosTexto))}</p></div>
      <div class="grade-depo">${DEP.slice(0, 6).map((d) => `
        <figure class="c-depo" data-rev>${ESTRELAS(d.nota)}<blockquote>${esc(t(d.texto))}</blockquote>
          <figcaption><span class="ini" aria-hidden="true">${esc((String(t(d.nome)).replace(/[^\p{L}]/gu, '')[0] || '·').toUpperCase())}</span><span class="quem">${esc(t(d.nome))}${tem(d.info) ? `<small>${esc(t(d.info))}</small>` : ''}</span></figcaption></figure>`).join('')}</div>
      <div class="depo-cta" data-rev>${agendar()}</div>
    </div>`;
  }

  // perguntas
  const faq = $('#perguntas');
  // na prévia limpa, pergunta que depende de dado que não temos (endereço, formas de pagamento) sai
  const faqOk = (f) => !LIMPO || ([...JSON.stringify(f).matchAll(/\{(\w+)\}/g)].every((m) => real(vars[m[1]])) && !/\[[^\]]+\]/.test(t(f.pergunta) + t(f.resposta)));
  const FAQ = (C.faq || []).filter(faqOk);
  if (!ON('faq') || !FAQ.length) faq.hidden = true;
  else {
    faq.innerHTML = `<div class="cont faq-in">
      <div class="faq-txt"><h2 class="h2" id="faq-t" data-rev>${titulo(T.faqTitulo)}</h2><p class="lead" data-rev>${esc(t(T.faqTexto))}</p>
        ${temZap ? `<a class="link-zap" href="${esc(zapLink())}"${alvo} data-rev>Falar no WhatsApp ${ic('seta', P.azul, 2)}</a>` : ''}</div>
      <div class="acordeao">${FAQ.slice(0, 8).map((f, i) => `
        <div class="ac-it${i === 0 ? ' aberto' : ''}" data-rev>
          <h3><button class="ac-bt" type="button" id="ac-b${i}" aria-expanded="${i === 0}" aria-controls="ac-p${i}"><span>${esc(t(f.pergunta))}</span><span class="mais" aria-hidden="true">${ic('mais', P.azul, 2)}</span></button></h3>
          <div class="ac-pn" id="ac-p${i}" role="region" aria-labelledby="ac-b${i}"${i === 0 ? '' : ' inert'}><div><p>${esc(t(f.resposta))}</p></div></div>
        </div>`).join('')}</div>
    </div>`;
  }

  // contato
  const con = $('#contato');
  if (!ON('contato')) con.hidden = true;
  else {
    const R = C.redes || {};
    const redes = [['instagram', 'Instagram', R.instagram], ['facebook', 'Facebook', R.facebook]].filter(([, , u]) => /^https?:\/\//.test(String(u || '')));
    const end = t(C.endereco);
    const temEnd = real(end); const vEnd = mostra(end);
    const mapaUrl = /^https:\/\/(www\.)?google\.[a-z.]+\/maps/.test(String(C.mapa || '')) ? C.mapa : temEnd ? `https://www.google.com/maps?q=${encodeURIComponent([end, C.cidade].filter(tem).join(', '))}&output=embed` : '';
    const mapa = mapaUrl && MODO === 'site'
      ? `<iframe src="${esc(mapaUrl)}" title="Mapa: ${esc(end)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`
      : `<div class="ph claro" role="img" aria-label="Mapa">${ic('mapa', P['texto-2'], 1.4)}<span>${esc(temEnd ? end : 'Mapa')}</span></div>`;
    const opsT = (C.tratamentos || []).map((x) => t(x.nome)).filter(tem);
    con.innerHTML = `<div class="cont">
      <div class="faixa escuro" data-rev>
        <div>
          <h2 class="h2" id="contato-t">${titulo(T.contatoTitulo)}</h2>
          <p class="lead">${esc(t(T.contatoTexto))}</p>
          <div class="infos">
            ${vEnd ? `<div class="info"><span class="ic">${ic('pin', P['azul-claro'])}</span><div><small>Endereço</small><span>${esc(end)}${tem(C.cidade) && !String(end).includes(C.cidade) ? ` · ${esc(C.cidade)}` : ''}</span></div></div>` : ''}
            ${temHorario || tem(horarioLivre) ? `<div class="info"><span class="ic">${ic('relogio', P['azul-claro'])}</span><div><small>Horários</small>${temHorario ? `<ul class="horas">${grupos.map((g) => `<li${g.hoje ? ' class="hoje"' : ''}><span>${g.rot}</span><span>${g.v}</span></li>`).join('')}</ul>` : `<span>${esc(horarioLivre)}</span>`}</div></div>` : ''}
            ${mostra(C.telefone) ? `<div class="info"><span class="ic">${ic('fone', P['azul-claro'])}</span><div><small>Telefone</small>${real(C.telefone) ? `<a href="tel:${esc(String(C.telefone).replace(/[^\d+]/g, ''))}">${esc(C.telefone)}</a>` : `<span>${esc(C.telefone)}</span>`}</div></div>` : ''}
            ${mostra(C.email) ? `<div class="info"><span class="ic">${ic('email', P['azul-claro'])}</span><div><small>E-mail</small>${real(C.email) ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : `<span>${esc(C.email)}</span>`}</div></div>` : ''}
          </div>
          ${redes.length ? `<div class="redes">${redes.map(([k, n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}">${ic(k, '#ffffff')}</a>`).join('')}</div>` : ''}
        </div>
        <form class="form" novalidate>
          <h3>Mensagem pronta para o WhatsApp</h3>
          <p>Todos os campos são opcionais.</p>
          <div class="campos">
            <div class="campo"><input id="f-nome" name="nome" autocomplete="name" maxlength="80" placeholder="Como podemos chamar você?" aria-describedby="f-nome-e"><label for="f-nome">Seu nome</label><span class="erro" id="f-nome-e" hidden></span></div>
            <div class="campo"><input id="f-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="(11) 99999-9999" aria-describedby="f-tel-e"><label for="f-tel">Telefone <span>(com DDD)</span></label><span class="erro" id="f-tel-e" hidden></span></div>
            <div class="campo"><select id="f-trat" name="trat"><option value="">Ainda não sei</option>${opsT.map((n) => `<option>${esc(n)}</option>`).join('')}</select><label for="f-trat">Tratamento de interesse</label></div>
            <div class="campo"><select id="f-hora" name="hora"><option value="">Qualquer horário</option><option>Manhã</option><option>Tarde</option><option>Noite</option></select><label for="f-hora">Melhor horário</label></div>
          </div>
          <button class="btn btn-pri cheio" type="submit"><span>${esc(t(B.enviar || B.agendar || 'Agendar avaliação'))}</span>${seta(P.azul)}</button>
          <p class="nota" id="f-nota" aria-live="polite">${temZap ? 'Abre o WhatsApp com a mensagem pronta.' : 'Coloque o número do WhatsApp no config.js.'}</p>
        </form>
      </div>
      ${mapaUrl || !LIMPO ? `<div class="mapa" data-rev>${mapa}</div>` : ''}
    </div>`;
  }

  // rodapé
  const ano = new Date().getFullYear();
  $('#rodape').innerHTML = `<div class="cont">
    <div class="rod-in">
      <div><a class="marca" href="#inicio" aria-label="${esc(nomeTopo)}: início">${marca()}</a><p>${esc([PRO ? (mostra(pro.especialidade) ? pro.especialidade : AREA.rotulo) : AREA.clinica, mostra(C.cidade) ? `em ${C.cidade}` : ''].filter(Boolean).join(' '))}</p></div>
      <div><h4>Navegação</h4><ul>${MENU.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join('')}</ul></div>
      <div><h4>Contato</h4><ul>
        ${temZap ? `<li><a href="${esc(zapLink())}"${alvo}>WhatsApp</a></li>` : ''}
        ${real(C.telefone) ? `<li><a href="tel:${esc(String(C.telefone).replace(/[^\d+]/g, ''))}">${esc(C.telefone)}</a></li>` : ''}
        ${real(C.email) ? `<li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>` : ''}
        ${mostra(t(C.endereco)) ? `<li><span>${esc(t(C.endereco))}</span></li>` : ''}</ul></div>
    </div>
    <div class="rod-base">
      ${(() => { const x = [quem.nome, quem.cro].filter(mostra).join(' · '); return x ? `<span class="resp">${PRO ? '' : `${AREA.resp}: `}${esc(x)}</span>` : ''; })()}
      <span>${esc(t(T.aviso))}</span>
      <span>© ${ano} ${esc(PRO ? pro.nome : C.nome)}</span>
    </div>
  </div>`;

  /* ---------- textos editados na Biblioteca ---------- */
  // Cada texto do site ganha data-txt (seção + código do texto original). C.textosEditados = { chave: 'texto novo' }
  // troca o texto; texto vazio some. O que tem campo próprio (nome, horários, contato, serviços, formulário) fica de fora.
  (() => {
    const ED = C.textosEditados && typeof C.textosEditados === 'object' ? C.textosEditados : {};
    const FORA = '.marca, .vidro, .c-trat, .form, .infos, .horas, .mapa, .cartao-resp, .rod-in > div:not(:first-child), .rod-base .resp, .zap, .estrelas, .seta, svg, script, style';
    const ok = (c) => (/^(EM|I|BR)$/.test(c.tagName) || (c.tagName === 'SPAN' && c.classList.contains('linha'))) && [...c.children].every(ok);
    const unidade = (el) => !el.closest(FORA) && tem(el.textContent) && [...el.children].every(ok);
    const codigo = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
    const limpa = (s) => String(s).replace(/\s*\[CONFIRMAR COM O CLIENTE\]\.?/g, '').replace(/\s+/g, ' ').trim();
    const marca = (raiz, nome) => {
      const anda = (el) => {
        if (el.closest(FORA)) return;
        if (unidade(el)) {
          const ls = [...el.children].filter((c) => c.classList.contains('linha'));
          ls.slice(0, -1).forEach((l) => l.appendChild(document.createTextNode(' '))); // linhas viram palavras ao editar
          const k = `${nome}:${codigo(limpa(el.textContent))}`; el.dataset.txt = k;
          if (Object.prototype.hasOwnProperty.call(ED, k)) {
            const v = String(ED[k] ?? '').replace(/\s+/g, ' ').trim();
            if (!v) (el.closest('.btn') || el).style.display = 'none'; // botão sem texto some inteiro
            else if (ls.length) el.innerHTML = `<span class="linha">${esc(v)}</span>`;
            else el.textContent = v;
          }
          return;
        }
        [...el.children].forEach(anda);
      };
      anda(raiz);
    };
    marca($('#topo'), 'topo');
    $$('main > section').forEach((s) => marca(s, s.id));
    marca($('#rodape'), 'rodape');
  })();

  // WhatsApp fixo
  const zap = $('[data-zap]'); zap.href = zapLink(); if (!temZap) { zap.removeAttribute('target'); } zap.innerHTML = ZAP('#ffffff');

  /* ---------- metadados ---------- */
  const emCid = mostra(C.cidade) ? ` em ${C.cidade}` : '';
  const tituloPag = PRO ? `${pro.nome} · ${mostra(pro.especialidade) ? pro.especialidade : AREA.rotulo}${emCid}` : `${C.nome} · ${AREA.clinica}${emCid}`;
  const desc = t(T.heroTexto);
  document.title = tituloPag;
  const setMeta = (sel, v) => { const m = document.querySelector(sel); if (m) m.setAttribute('content', v); };
  setMeta('meta[name="description"]', desc); setMeta('meta[property="og:title"]', tituloPag); setMeta('meta[property="og:description"]', desc);
  const urlSite = /^https?:\/\//.test(String(C.url || '')) ? C.url : '';
  const absoluto = (u) => { const a = ARQ(u); if (!a) return ''; try { return new URL(a, urlSite || location.href).href; } catch (e) { return a; } };
  setMeta('meta[property="og:image"]', absoluto(IM.compartilhar));
  const fav = document.querySelector('link[rel="icon"]'); if (fav && IM.favicon) fav.href = ARQ(IM.favicon);
  const horasLd = temHorario ? DIAS.flatMap((d) => faixas(d).map(([a, b]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][DIAS.indexOf(d)], opens: `${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`, closes: `${String(Math.floor(b / 60)).padStart(2, '0')}:${String(b % 60).padStart(2, '0')}` }))) : undefined;
  const ld = {
    '@context': 'https://schema.org', '@type': PRO ? AREA.ld[0] : AREA.ld, name: PRO ? pro.nome : C.nome,
    description: desc, telephone: real(C.telefone) ? C.telefone : undefined, email: real(C.email) ? C.email : undefined,
    url: urlSite || undefined, image: absoluto(IM.compartilhar) || undefined,
    address: { '@type': 'PostalAddress', streetAddress: t(C.endereco), addressLocality: C.cidade, addressCountry: 'BR' },
    openingHoursSpecification: horasLd, sameAs: Object.values(C.redes || {}).filter((u) => /^https?:\/\//.test(String(u || ''))),
    ...(PRO ? { medicalSpecialty: pro.especialidade } : { employee: { '@type': 'Person', name: rt.nome, jobTitle: AREA.resp, identifier: rt.cro } })
  };
  const sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);

  /* ---------- foto que não existe vira placeholder ---------- */
  $$('img[data-ph]').forEach((im) => {
    const troca = () => { const w = document.createElement('div'); w.innerHTML = ph(im.dataset.ph, im.hasAttribute('data-claro')); im.replaceWith(w.firstChild); };
    if (im.complete && !im.naturalWidth) troca(); else im.addEventListener('error', troca, { once: true });
  });

  /* ---------- interação ---------- */
  const topo = $('#topo'); const menu = $('#menu'); const mb = $('.menu-bt');
  const fechaMenu = () => { menu.classList.remove('aberto'); topo.classList.remove('menu-aberto'); mb.setAttribute('aria-expanded', 'false'); mb.setAttribute('aria-label', 'Abrir menu'); };
  mb.addEventListener('click', () => { const ab = !menu.classList.contains('aberto'); menu.classList.toggle('aberto', ab); topo.classList.toggle('menu-aberto', ab); mb.setAttribute('aria-expanded', String(ab)); mb.setAttribute('aria-label', ab ? 'Fechar menu' : 'Abrir menu'); if (ab) { const a = $('a', menu); if (a) a.focus(); } });
  $$('a', menu).forEach((a) => a.addEventListener('click', fechaMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { fechaMenu(); mb.focus(); } });
  const rola = () => topo.classList.toggle('rolado', window.scrollY > 40);
  window.addEventListener('scroll', rola, { passive: true }); rola();

  // link do menu da seção visível
  if ('IntersectionObserver' in window) {
    const links = new Map($$('[data-menu] a').map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((es) => es.forEach((e) => { const a = links.get(e.target.id); if (a && e.isIntersecting) { links.forEach((x) => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); } }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((a, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // acordeão
  $$('.ac-bt').forEach((b) => b.addEventListener('click', () => {
    const it = b.closest('.ac-it'); const ab = !it.classList.contains('aberto'); it.classList.toggle('aberto', ab); b.setAttribute('aria-expanded', String(ab));
    const pn = document.getElementById(b.getAttribute('aria-controls')); if (ab) pn.removeAttribute('inert'); else pn.setAttribute('inert', '');
  }));

  // formulário: valida só depois que a pessoa sai do campo ou envia
  const form = $('.form');
  if (form) {
    const nome = $('#f-nome', form), tel = $('#f-tel', form);
    const regras = [
      [nome, () => (!nome.value.trim() || nome.value.trim().length >= 2 ? '' : 'Escreva pelo menos 2 letras.')],
      [tel, () => { const d = tel.value.replace(/\D/g, ''); return !d || (d.length >= 10 && d.length <= 13) ? '' : 'Confira o número: DDD e telefone, só números.'; }]
    ];
    const confere = (campo, regra) => { const m = regra(); const e = document.getElementById(campo.id + '-e'); campo.setAttribute('aria-invalid', m ? 'true' : 'false'); e.textContent = m; e.hidden = !m; return !m; };
    regras.forEach(([c, r]) => { c.addEventListener('blur', () => { if (c.value) { c.dataset.tocado = '1'; confere(c, r); } }); c.addEventListener('input', () => { if (c.dataset.tocado) confere(c, r); }); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = regras.map(([c, r]) => { c.dataset.tocado = '1'; return confere(c, r); });
      const ruim = regras.find((x, i) => !ok[i]); if (ruim) { ruim[0].focus(); return; }
      const f = new FormData(form);
      const linhas = [C.mensagemWhatsApp || '', f.get('nome') && `Nome: ${f.get('nome')}`, f.get('tel') && `Telefone: ${f.get('tel')}`, f.get('trat') && `Tratamento de interesse: ${f.get('trat')}`, f.get('hora') && `Melhor horário: ${f.get('hora')}`].filter(Boolean);
      if (!temZap) { $('#f-nota').textContent = 'Coloque o número do WhatsApp no config.js para o botão funcionar.'; return; }
      window.open(zapLink(linhas.join('\n')), '_blank', 'noopener');
      // confirmação: o botão vira "pronto" por alguns segundos
      const bt = $('button[type="submit"]', form); const rot = $('span', bt); const nota = $('#f-nota');
      if (!form.dataset.rot) form.dataset.rot = rot.textContent;
      clearTimeout(form._volta);
      form.classList.add('enviado'); rot.textContent = 'Mensagem pronta no WhatsApp';
      $('.seta', bt).innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="${P.azul}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="ok" d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
      nota.textContent = 'Se o WhatsApp não abriu, toque no botão de novo.';
      form._volta = setTimeout(() => { form.classList.remove('enviado'); rot.textContent = form.dataset.rot; $('.seta', bt).innerHTML = ic('seta', P.azul, 2); nota.textContent = 'Abre o WhatsApp com a mensagem pronta.'; }, 5000);
    });
  }

  /* ---------- print: html2canvas não entende object-fit ---------- */
  if (MODO === 'print') {
    $$('input[placeholder]').forEach((i) => i.removeAttribute('placeholder')); // o print não entende o :focus do rótulo flutuante
    $$('img[data-ph]').forEach((im) => {
      if (im.closest('.marca')) return;
      const vira = () => { if (!im.isConnected || !im.naturalWidth) return; const d = document.createElement('div'); d.setAttribute('role', 'img'); d.setAttribute('aria-label', im.alt); d.style.cssText = `width:100%;height:100%;background:url("${im.currentSrc || im.src}") ${im.closest('.hero-foto') ? '100% 30%' : 'center'}/cover no-repeat`; im.replaceWith(d); };
      if (im.complete) vira(); else im.addEventListener('load', vira, { once: true });
    });
  }

  /* ---------- movimento ---------- */
  // Durações, easings e a lista por seção estão no DESIGN.md (seção Movimento).
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Botão fixo "Agendar avaliação": aparece depois do topo e some ao chegar no contato e no rodapé.
  // Não depende do GSAP: com movimento reduzido ele só aparece, sem deslizar.
  if (!ESTATICO) {
    const fixo = document.createElement('a');
    fixo.className = 'btn btn-pri agendar-fixo'; fixo.href = zapLink();
    if (temZap) { fixo.target = '_blank'; fixo.rel = 'noopener'; }
    fixo.innerHTML = `<span>${esc(t(B.agendar || 'Agendar avaliação'))}</span>${seta(P.azul)}`;
    fixo.setAttribute('inert', '');
    document.body.appendChild(fixo);
    const fim = document.querySelector('#contato:not([hidden])') || $('#rodape');
    let ve = null; let pend = false;
    const confere = () => {
      pend = false;
      const v = hero.getBoundingClientRect().bottom < 90 && fim.getBoundingClientRect().top > window.innerHeight * 0.92;
      if (v === ve) return; ve = v; fixo.classList.toggle('visivel', v); fixo.toggleAttribute('inert', !v);
    };
    window.addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(confere); } }, { passive: true });
    window.addEventListener('resize', confere, { passive: true }); confere();
  }

  const { gsap, ScrollTrigger, Lenis } = window;
  if (ESTATICO || calmo || !gsap) return;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  raiz.classList.add('movimento');
  const ease = 'expo.out';

  // Lenis: rolagem suave sincronizada com o ScrollTrigger
  let lenis = null;
  if (Lenis) {
    lenis = new Lenis({ duration: 1.1, easing: (x) => Math.min(1, 1.001 - 2 ** (-10 * x)) });
    if (ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((tm) => lenis.raf(tm * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href'); const el = id.length > 1 && document.querySelector(id); if (!el) return;
      e.preventDefault(); lenis.scrollTo(el, { offset: id === '#inicio' ? 0 : -80, duration: 1.4 });
    }));
  }

  // Entrada que limpa o transform no fim, para o :hover do CSS voltar a funcionar
  const SEM = 'sem-trans';
  const entra = (els, de, st, extra = {}) => {
    els = [].concat(els).filter(Boolean); if (!els.length) return null;
    els.forEach((e) => e.classList.add(SEM));
    return gsap.from(els, { ...de, ...extra, scrollTrigger: st, clearProps: 'transform,opacity', onComplete: () => els.forEach((e) => e.classList.remove(SEM)) });
  };

  // preparo do DOM (uma vez só)
  $$('.hero .h1 .linha').forEach((l) => { l.innerHTML = `<span class="l-in">${l.innerHTML}</span>`; });
  const lead = $('.sobre .lead');
  if (lead) lead.innerHTML = lead.textContent.split(/(\s+)/).map((w) => (/^\s+$/.test(w) || !w ? w : `<span class="pal">${esc(w)}</span>`)).join('');
  const sobreFoto = $('.sobre-foto');
  if (sobreFoto) sobreFoto.insertAdjacentHTML('afterbegin', '<span class="veu" aria-hidden="true"></span>');
  const barra = document.createElement('div'); barra.className = 'progresso'; barra.setAttribute('aria-hidden', 'true'); document.body.appendChild(barra);

  /* abertura (só na primeira visita da sessão, até 1,2 s, sem bloquear cliques) */
  const primeira = (() => { try { const v = sessionStorage.getItem('abertura'); sessionStorage.setItem('abertura', '1'); return !v; } catch (e) { return true; } })();
  const tl = gsap.timeline({ defaults: { ease, duration: 0.9 } });
  let h0 = 0;
  if (primeira) {
    const ab = document.createElement('div'); ab.className = 'abertura'; ab.setAttribute('aria-hidden', 'true');
    ab.innerHTML = `<div class="ab-in"><span class="ab-ic">${ic(AREA.icone, P['azul-claro'], 1.5)}</span><span class="ab-nome"><span>${esc(nomeTopo)}</span></span></div>`;
    document.body.appendChild(ab);
    tl.from('.ab-ic', { scale: 0.6, opacity: 0, duration: 0.5 }, 0)
      .from('.ab-nome > span', { yPercent: 110, duration: 0.6 }, 0.08)
      .to(ab, { yPercent: -100, duration: 0.6, ease: 'expo.inOut' }, 0.6)
      .add(() => ab.remove());
    h0 = 0.72;
  }

  /* topo: título linha a linha com máscara, depois texto, botões e cartão */
  const heroImg = $('.hero-foto > *');
  const heroItens = $$('.hero-txt > p, .hero .acoes > *, .hero-resp');
  heroItens.forEach((e) => e.classList.add(SEM));
  tl.from('.topo', { y: -24, opacity: 0, duration: 0.8 }, h0)
    .from('.hero .l-in', { yPercent: 112, duration: 1.1, stagger: 0.1 }, h0 + 0.05)
    .from(heroItens, { y: 24, opacity: 0, stagger: 0.08, clearProps: 'transform,opacity', onComplete: () => heroItens.forEach((e) => e.classList.remove(SEM)) }, h0 + 0.35)
    .from('.hero .vidro', { x: 32, opacity: 0, duration: 1.1 }, h0 + 0.45);
  if (heroImg) tl.fromTo(heroImg, { scale: 1.2 }, { scale: 1.08, duration: 2.6, ease: 'power2.out' }, Math.max(0, h0 - 0.4));

  if (!ScrollTrigger) return;

  gsap.to(barra, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  const mm = gsap.matchMedia();
  mm.add({ desk: '(min-width: 981px)', cel: '(max-width: 980px)', fino: '(hover: hover) and (pointer: fine)' }, (ctx) => {
    const { desk, fino } = ctx.conditions;
    const limpa = [];

    /* topo fixo: a foto encolhe para um cartão arredondado e a seção Sobre sobe por cima */
    if (desk && heroImg && !$('#sobre').hidden) {
      gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', pin: true, pinSpacing: false, scrub: true } })
        .fromTo('.hero-foto', { borderRadius: 0 }, { scale: 0.93, borderRadius: 24, ease: 'none' }, 0)
        .to('.hero-in', { y: -32, opacity: 0, ease: 'none' }, 0);
    }

    /* reveal padrão dos títulos e textos de cada seção */
    $$('main > .secao:not([hidden])').forEach((sec) => {
      const itens = $$('[data-rev]', sec).filter((e) => !e.matches('.c-trat, figure, .sobre-foto, .sobre .lead, .faixa, .mapa, .trat-cta'));
      entra(itens, { y: 28, opacity: 0, duration: 0.8, ease, stagger: 0.07 }, { trigger: sec, start: 'top 78%', once: true });
    });

    /* sobre: palavras acendem com a rolagem; foto com máscara e parallax */
    const pal = $$('.sobre .pal');
    if (pal.length) gsap.fromTo(pal, { opacity: 0.2 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: lead, start: 'top 85%', end: desk ? 'bottom 45%' : 'bottom 60%', scrub: true } });
    if (sobreFoto) {
      const im = sobreFoto.querySelector('img, .ph'); const veu = $('.veu', sobreFoto);
      gsap.set(im, { scale: desk ? 1.16 : 1 });
      const st = { trigger: sobreFoto, start: 'top 82%', once: true };
      gsap.fromTo(veu, { scaleY: 1 }, { scaleY: 0, duration: 1.2, ease: 'expo.inOut', scrollTrigger: st });
      gsap.from(im, { scale: desk ? 1.34 : 1.18, duration: 1.6, ease, scrollTrigger: st });
      entra($('.cartao-resp', sobreFoto), { y: 24, opacity: 0, duration: 0.9, ease, delay: 0.6 }, st);
      if (desk) gsap.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: sobreFoto, start: 'top bottom', end: 'bottom top', scrub: true } });
    }

    /* tratamentos: cartões entram em sequência, direto, sem fixar a seção */
    const cards = $$('.c-trat');
    if (cards.length) {
      entra(cards, { y: 48, scale: 0.94, opacity: 0, duration: 0.9, ease, stagger: 0.08 }, { trigger: '.grade-trat', start: 'top 82%', once: true });
      entra($('.trat-cta'), { y: 24, opacity: 0, duration: 0.8, ease }, { trigger: '.grade-trat', start: 'top 70%', once: true });
    }

    /* o espaço: ampliação ao entrar e parallax em velocidades diferentes */
    const VEL = [7, 11, 5, 13, 8, 6];
    $$('.galeria figure').forEach((f, i) => {
      entra(f, { scale: 0.9, opacity: 0, duration: 1.1, ease }, { trigger: f, start: 'top 90%', once: true }, { delay: (i % 3) * 0.06 });
      const im = f.firstElementChild;
      if (desk && im) { gsap.set(im, { scale: 1.18 }); gsap.fromTo(im, { yPercent: -VEL[i % 6] }, { yPercent: VEL[i % 6], ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } }); }
    });

    /* depoimentos: faixa contínua no desktop (pausa no hover, no foco e no botão); no celular, carrossel de arrastar */
    const grade = $('.grade-depo');
    if (grade) {
      if (desk && grade.children.length > 1) {
        const orig = grade.innerHTML;
        grade.classList.add('marquee');
        grade.innerHTML = `<div class="m-trilho"><div class="m-set">${orig}</div></div>`;
        const trilho = grade.firstElementChild; const w = trilho.firstElementChild.offsetWidth;
        const copias = Math.max(1, Math.ceil((window.innerWidth * 1.5) / w));
        for (let i = 0; i < copias; i++) trilho.insertAdjacentHTML('beforeend', `<div class="m-set" aria-hidden="true" inert>${orig}</div>`);
        const roda = gsap.to(trilho, { x: -w, duration: w / 38, ease: 'none', repeat: -1 });
        const bt = document.createElement('button');
        bt.type = 'button'; bt.className = 'm-pausa'; bt.setAttribute('aria-pressed', 'false');
        const rotulo = () => { const p = bt.getAttribute('aria-pressed') === 'true'; bt.innerHTML = `<span class="m-ic${p ? ' play' : ''}" aria-hidden="true"></span>${p ? 'Continuar' : 'Pausar'}`; };
        rotulo(); grade.after(bt);
        let fora = true; const vel = (v) => gsap.to(roda, { timeScale: v, duration: 0.6, ease: 'power2.out', overwrite: true });
        const ajusta = () => vel(bt.getAttribute('aria-pressed') === 'true' || !fora ? 0 : 1);
        const ent = () => { fora = false; ajusta(); }; const sai = () => { fora = true; ajusta(); };
        grade.addEventListener('mouseenter', ent); grade.addEventListener('mouseleave', sai);
        grade.addEventListener('focusin', ent); grade.addEventListener('focusout', sai);
        bt.addEventListener('click', () => { bt.setAttribute('aria-pressed', String(bt.getAttribute('aria-pressed') !== 'true')); rotulo(); ajusta(); });
        entra(grade, { y: 32, opacity: 0, duration: 0.9, ease }, { trigger: grade, start: 'top 85%', once: true });
        limpa.push(() => { roda.kill(); grade.classList.remove('marquee'); grade.innerHTML = orig; bt.remove(); });
      } else {
        entra([...grade.children], { y: 32, opacity: 0, duration: 0.8, ease, stagger: 0.08 }, { trigger: grade, start: 'top 85%', once: true });
      }
    }

    /* contato */
    entra($('.faixa'), { y: 40, opacity: 0, duration: 1, ease }, { trigger: '.faixa', start: 'top 82%', once: true });
    entra($('.mapa'), { y: 32, opacity: 0, duration: 0.9, ease }, { trigger: '.mapa', start: 'top 90%', once: true });

    /* só com mouse: cursor em anel transparente e botões magnéticos */
    if (fino) {
      const cur = document.createElement('div'); cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true'); document.body.appendChild(cur);
      gsap.set(cur, { xPercent: -50, yPercent: -50, opacity: 0 });
      const qx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' }); const qy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
      let visto = false; let grande = false;
      const ALVO = 'a, button, .c-trat, .galeria figure, .sobre-foto, .hero-foto';
      const move = (e) => { qx(e.clientX); qy(e.clientY); if (!visto) { visto = true; gsap.set(cur, { x: e.clientX, y: e.clientY }); gsap.to(cur, { opacity: 1, duration: 0.3 }); } };
      const sobre = (e) => { const g = !!(e.target.closest && e.target.closest(ALVO)) && !e.target.closest('input, select, textarea'); if (g !== grande) { grande = g; gsap.to(cur, { width: g ? 56 : 18, height: g ? 56 : 18, duration: 0.45, ease }); } };
      const some = () => { visto = false; gsap.to(cur, { opacity: 0, duration: 0.3 }); };
      window.addEventListener('mousemove', move, { passive: true }); document.addEventListener('mouseover', sobre); document.documentElement.addEventListener('mouseleave', some);
      limpa.push(() => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', sobre); document.documentElement.removeEventListener('mouseleave', some); cur.remove(); });

      const lim = (v) => Math.max(-10, Math.min(10, v));
      $$('.btn-pri:not(.agendar-fixo), .zap').forEach((b) => {
        b.classList.add('magnetico');
        const xTo = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'power3' }); const yTo = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'power3' });
        const mv = (e) => { const r = b.getBoundingClientRect(); xTo(lim((e.clientX - (r.left + r.width / 2)) * 0.2)); yTo(lim((e.clientY - (r.top + r.height / 2)) * 0.35)); };
        const sai = () => { xTo(0); yTo(0); };
        b.addEventListener('mousemove', mv); b.addEventListener('mouseleave', sai);
        limpa.push(() => { b.removeEventListener('mousemove', mv); b.removeEventListener('mouseleave', sai); b.classList.remove('magnetico'); gsap.set(b, { clearProps: 'transform' }); });
      });
    }

    return () => limpa.forEach((f) => f());
  });

  // as fotos chegam depois: recalcula as posições dos gatilhos
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
