import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#0a0f0d;--surface:#111815;--s2:#172018;--s3:#1c2a1e;
  --border:#1e2b20;--b2:#243027;
  --green:#2dff6e;--gdim:#1a9940;--gglow:rgba(45,255,110,0.12);--gglow2:rgba(45,255,110,0.05);
  --red:#ff4d4d;--amber:#ffb547;--blue:#47b8ff;--purple:#a78bfa;--teal:#2dd4bf;
  --text:#e8f0e9;--t2:#7a9b7e;--t3:#4a6b4e;
  --mono:'Space Mono',monospace;--sans:'DM Sans',sans-serif;
  --r:12px;--rs:8px;
}
body{background:var(--bg);color:var(--text);font-family:var(--sans);min-height:100vh;}
.app{min-height:100vh;display:flex;flex-direction:column;}

/* NAV */
.nav{display:flex;align-items:center;justify-content:space-between;padding:14px 32px;border-bottom:1px solid var(--border);background:rgba(10,15,13,0.96);position:sticky;top:0;z-index:100;backdrop-filter:blur(16px);}
.logo{font-family:var(--mono);font-size:18px;font-weight:700;color:var(--green);letter-spacing:-1px;display:flex;align-items:center;gap:8px;}
.logo span{color:var(--t2);font-weight:400;font-size:14px;}
.v-badge{font-size:10px;padding:2px 7px;background:var(--gglow);color:var(--green);border:1px solid rgba(45,255,110,0.25);border-radius:20px;font-family:var(--mono);}
.nav-r{display:flex;gap:8px;align-items:center;}
.nav-u{font-size:11px;color:var(--t2);font-family:var(--mono);padding:0 6px;}

/* BTN */
.btn{padding:10px 20px;border-radius:var(--rs);font-family:var(--sans);font-size:14px;font-weight:500;cursor:pointer;border:none;transition:all .15s;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;}
.bp{background:var(--green);color:#0a0f0d;}.bp:hover{background:#4fffa0;transform:translateY(-1px);}.bp:disabled{opacity:.4;cursor:not-allowed;transform:none;}
.bg{background:transparent;color:var(--t2);border:1px solid var(--b2);}.bg:hover{border-color:var(--gdim);color:var(--text);}
.bd{background:transparent;color:var(--red);border:1px solid rgba(255,77,77,.3);font-size:12px;padding:6px 12px;}.bd:hover{background:rgba(255,77,77,.08);}
.bs{padding:7px 14px;font-size:13px;}
.bi{padding:7px;background:var(--s2);border:1px solid var(--border);border-radius:var(--rs);color:var(--t2);cursor:pointer;font-size:14px;transition:all .15s;line-height:1;}.bi:hover{border-color:var(--gdim);color:var(--green);}

/* INPUT */
.inp{width:100%;padding:11px 14px;background:var(--s2);border:1px solid var(--b2);border-radius:var(--rs);color:var(--text);font-family:var(--sans);font-size:14px;outline:none;transition:border-color .15s;}.inp:focus{border-color:var(--gdim);}.inp::placeholder{color:var(--t3);}
select.inp{cursor:pointer;}
.ig{display:flex;flex-direction:column;gap:5px;}
.il{font-size:11px;color:var(--t2);font-family:var(--mono);text-transform:uppercase;letter-spacing:.5px;}

/* CARD */
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r);padding:22px;}
.ch{border-color:var(--gdim);background:linear-gradient(135deg,var(--surface) 0%,var(--gglow2) 100%);}

/* METRIC */
.mg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;}
.mc{background:var(--surface);border:1px solid var(--border);border-radius:var(--r);padding:18px;}
.ml{font-size:10px;color:var(--t3);font-family:var(--mono);text-transform:uppercase;letter-spacing:.8px;margin-bottom:8px;}
.mv{font-size:24px;font-weight:600;font-family:var(--mono);line-height:1;margin-bottom:3px;}
.mu{font-size:11px;color:var(--t2);}
.cg{color:var(--green);}.ca{color:var(--amber);}.cr{color:var(--red);}.cb{color:var(--blue);}.cp{color:var(--purple);}.ct{color:var(--teal);}

/* TAG */
.tag{display:inline-flex;align-items:center;padding:3px 9px;border-radius:20px;font-size:10px;font-family:var(--mono);font-weight:700;white-space:nowrap;}
.tg{background:rgba(45,255,110,.12);color:var(--green);border:1px solid rgba(45,255,110,.2);}
.ta{background:rgba(255,181,71,.12);color:var(--amber);border:1px solid rgba(255,181,71,.2);}
.tr{background:rgba(255,77,77,.12);color:var(--red);border:1px solid rgba(255,77,77,.2);}
.tb{background:rgba(71,184,255,.12);color:var(--blue);border:1px solid rgba(71,184,255,.2);}
.tp{background:rgba(167,139,250,.12);color:var(--purple);border:1px solid rgba(167,139,250,.2);}

/* PAGE */
.page{flex:1;padding:28px 32px;max-width:1140px;margin:0 auto;width:100%;}
.pt{font-size:26px;font-weight:600;margin-bottom:4px;}
.ps{color:var(--t2);font-size:14px;margin-bottom:28px;}

/* AUTH */
.aw{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;}
.ac{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:40px;width:100%;max-width:440px;}
.al{font-family:var(--mono);font-size:26px;font-weight:700;color:var(--green);margin-bottom:4px;}
.at{color:var(--t2);font-size:13px;margin-bottom:28px;line-height:1.6;}
.ae{background:rgba(255,77,77,.1);border:1px solid rgba(255,77,77,.3);border-radius:var(--rs);padding:10px 14px;font-size:13px;color:var(--red);margin-bottom:14px;}
.as{font-size:13px;color:var(--t2);margin-top:18px;text-align:center;}
.as button{background:none;border:none;color:var(--green);cursor:pointer;font-size:13px;text-decoration:underline;}

/* TABS */
.tabs{display:flex;gap:2px;border-bottom:1px solid var(--border);margin-bottom:24px;overflow-x:auto;}
.tab{padding:9px 15px;font-size:13px;color:var(--t2);cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;transition:all .15s;background:none;border-top:none;border-left:none;border-right:none;font-family:var(--sans);white-space:nowrap;}
.tab:hover{color:var(--text);}.tab.on{color:var(--green);border-bottom-color:var(--green);}

/* STEPS */
.st{display:flex;flex-direction:column;gap:6px;}
.sr{display:grid;grid-template-columns:26px 1fr 95px 95px 85px 32px;gap:6px;align-items:center;background:var(--s2);border:1px solid var(--border);border-radius:var(--rs);padding:9px 11px;}
.sh{display:grid;grid-template-columns:26px 1fr 95px 95px 85px 32px;gap:6px;padding:0 11px 7px;}
.sh span{font-size:10px;color:var(--t3);font-family:var(--mono);text-transform:uppercase;letter-spacing:.5px;}
.sn{font-family:var(--mono);font-size:11px;color:var(--t3);font-weight:700;}
.si{background:var(--surface);border:1px solid var(--border);border-radius:6px;color:var(--text);font-family:var(--sans);font-size:13px;padding:6px 9px;outline:none;width:100%;}.si:focus{border-color:var(--gdim);}

/* VSM */
.vsm-flow{display:flex;align-items:flex-start;overflow-x:auto;padding:12px 0 20px;}
.vsm-node{display:flex;flex-direction:column;align-items:center;min-width:118px;}
.vsm-box{background:var(--s2);border:1px solid var(--b2);border-radius:8px;padding:10px;text-align:center;width:108px;}
.vsm-box.bn{border-color:var(--amber);background:rgba(255,181,71,.07);}
.vsm-bn{font-size:12px;font-weight:500;margin-bottom:5px;}
.vsm-ct{font-family:var(--mono);font-size:11px;color:var(--green);}
.vsm-wt{font-family:var(--mono);font-size:11px;color:var(--amber);}
.vsm-inv{font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:2px;}

/* 5S */
.f5g{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:11px;}
.f5c{background:var(--surface);border:1px solid var(--border);border-radius:var(--r);padding:16px;}
.f5t{font-size:13px;font-weight:600;margin-bottom:3px;}
.f5s{font-size:11px;color:var(--t2);margin-bottom:12px;line-height:1.4;}
.f5k input{accent-color:var(--green);width:14px;height:14px;cursor:pointer;}
.f5k{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--t2);cursor:pointer;padding:3px 0;}

/* WASTE */
.wi{display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid var(--border);}
.wi:last-child{border-bottom:none;}
.wn{font-size:13px;color:var(--t2);width:170px;flex-shrink:0;}
.wb{flex:1;height:6px;background:var(--s2);border-radius:3px;overflow:hidden;}
.wbf{height:100%;border-radius:3px;transition:width .7s;}
.wc{font-family:var(--mono);font-size:12px;color:var(--t2);width:130px;text-align:right;flex-shrink:0;}

/* TOC */
.toc-i{background:var(--s2);border:1px solid var(--border);border-radius:var(--rs);padding:13px 15px;display:flex;gap:13px;align-items:flex-start;margin-bottom:8px;}
.toc-n{font-family:var(--mono);font-size:11px;font-weight:700;color:var(--t3);width:24px;flex-shrink:0;}
.toc-t{font-size:14px;font-weight:500;margin-bottom:3px;}
.toc-d{font-size:12px;color:var(--t2);line-height:1.5;}
.toc-bar{height:8px;border-radius:4px;overflow:hidden;background:var(--surface);margin-top:7px;}
.toc-bf{height:100%;border-radius:4px;transition:width .6s;}

/* REC */
.rl{display:flex;flex-direction:column;gap:10px;}
.ri{display:flex;gap:12px;align-items:flex-start;background:var(--s2);border:1px solid var(--border);border-radius:var(--rs);padding:14px;}
.rico{font-size:20px;flex-shrink:0;}
.rt{font-size:14px;font-weight:500;margin-bottom:3px;}
.rd{font-size:13px;color:var(--t2);line-height:1.5;}

/* DMAIC */
.dm-phase{border-left:2px solid;padding:14px 18px;margin-bottom:10px;border-radius:0 var(--rs) var(--rs) 0;}
.dm-t{font-size:14px;font-weight:600;margin-bottom:6px;}
.dm-d{font-size:13px;color:var(--t2);line-height:1.6;}
.dm-tools{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;}

/* KAIZEN */
.kz-card{background:var(--s2);border:1px solid var(--border);border-radius:var(--rs);padding:14px;margin-bottom:8px;}
.kz-t{font-size:13px;font-weight:500;color:var(--text);margin-bottom:4px;}
.kz-d{font-size:12px;color:var(--t2);line-height:1.5;}
.kz-meta{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;}

/* HIST */
.hl{display:flex;flex-direction:column;gap:9px;}
.hi{background:var(--surface);border:1px solid var(--border);border-radius:var(--r);padding:16px 20px;cursor:pointer;transition:all .15s;display:flex;align-items:center;justify-content:space-between;gap:16px;}
.hi:hover{border-color:var(--gdim);background:linear-gradient(90deg,var(--surface) 0%,var(--gglow2) 100%);}
.hm{font-size:11px;color:var(--t3);font-family:var(--mono);margin-top:3px;}

/* DATA TABLE */
.dt{width:100%;border-collapse:collapse;font-size:13px;}
.dt th{font-family:var(--mono);font-size:10px;text-transform:uppercase;color:var(--t3);letter-spacing:.5px;padding:8px 12px;border-bottom:1px solid var(--border);text-align:left;}
.dt td{padding:10px 12px;border-bottom:1px solid var(--border);color:var(--t2);}
.dt td:first-child{color:var(--text);}
.dt tr:last-child td{border-bottom:none;}
.dt tr.tot{background:var(--s2);}.dt tr.tot td{font-weight:600;color:var(--text);}

/* BALANCE */
.bs-stat{background:var(--s2);border:1px solid var(--border);border-radius:var(--rs);padding:12px 16px;}
.bs-v{font-family:var(--mono);font-size:18px;font-weight:700;}
.bs-l{font-size:10px;color:var(--t3);font-family:var(--mono);text-transform:uppercase;margin-top:2px;}

/* UTIL */
.f{display:flex;}.fc{flex-direction:column;}.ia{align-items:center;}.jb{justify-content:space-between;}
.g8{gap:8px;}.g12{gap:12px;}.g16{gap:16px;}.g20{gap:20px;}
.mb8{margin-bottom:8px;}.mb12{margin-bottom:12px;}.mb16{margin-bottom:16px;}.mb20{margin-bottom:20px;}.mb24{margin-bottom:24px;}
.w100{width:100%;}.tsm{font-size:13px;}.txs{font-size:11px;}.tm{color:var(--t2);}.fmono{font-family:var(--mono);}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;}
.tip{background:var(--s2);border-left:2.5px solid var(--gdim);border-radius:0 var(--rs) var(--rs) 0;padding:10px 14px;font-size:12px;color:var(--t2);line-height:1.5;margin-top:12px;}
.warn{background:rgba(255,181,71,.06);border-left:2.5px solid var(--amber);border-radius:0 var(--rs) var(--rs) 0;padding:10px 14px;font-size:12px;color:var(--t2);line-height:1.5;margin-top:10px;}
.stitle{font-size:11px;color:var(--t2);font-family:var(--mono);text-transform:uppercase;letter-spacing:.8px;margin-bottom:14px;}
.spin{width:14px;height:14px;border:2px solid var(--b2);border-top-color:var(--green);border-radius:50%;animation:sp .7s linear infinite;}
@keyframes sp{to{transform:rotate(360deg);}}
.pulse{width:8px;height:8px;background:var(--green);border-radius:50%;animation:pu 1.2s ease-in-out infinite;flex-shrink:0;}
@keyframes pu{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.4;transform:scale(.7);}}
.ail{display:flex;align-items:center;gap:10px;color:var(--t2);font-size:13px;font-family:var(--mono);padding:16px;}
.empty{text-align:center;padding:60px 24px;}
.ei{font-size:40px;margin-bottom:12px;}
.et{font-size:16px;color:var(--t2);margin-bottom:8px;}
.ed{font-size:13px;color:var(--t3);max-width:280px;margin:0 auto 20px;line-height:1.5;}
.div{border:none;border-top:1px solid var(--border);margin:20px 0;}
.score-ring{display:flex;flex-direction:column;align-items:center;gap:4px;}
@media(max-width:720px){
  .g2,.g3{grid-template-columns:1fr;}
  .sr,.sh{grid-template-columns:22px 1fr 78px 78px 68px 28px;gap:5px;}
  .nav,.page{padding-left:16px;padding-right:16px;}
  .hi{flex-direction:column;align-items:flex-start;}
}
`;

// ── STORAGE ───────────────────────────────────────────────────────────────────
const S = {
  g: async k => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  s: async (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  d: async k => { try { localStorage.removeItem(k); } catch {} },
  l: async p => { try { return Object.keys(localStorage).filter(k => k.startsWith(p)); } catch { return []; } },
};

// ── LEAN ENGINE ───────────────────────────────────────────────────────────────
function calcLean(proc, steps) {
  const n = steps.length;
  if (!n) return {};
  const cs = steps.reduce((a, t) => a + (Number(t.ct) || 0), 0);
  const ws = steps.reduce((a, t) => a + (Number(t.wt) || 0), 0);
  const is = steps.reduce((a, t) => a + (Number(t.inv) || 0), 0);
  const lt = cs + ws;
  const va = lt > 0 ? (cs / lt) * 100 : 0;
  const tt = proc.dem > 0 ? proc.avail / proc.dem : 0;
  const cpm = (Number(proc.cost) || 0) / 60;
  const cts = steps.map(s => Number(s.ct) || 0);
  const maxCT = Math.max(...cts);
  const minCT = Math.min(...cts);
  const avgCT = cs / n;
  const bn = steps.reduce((m, s) => (Number(s.ct) > Number(m.ct) ? s : m), steps[0]);
  const avail = lt > 0 ? Math.min(cs / lt, 1) : 0.8;
  const perf = tt > 0 && maxCT > 0 ? Math.min(tt / maxCT, 1) : 0.75;
  const oee = avail * perf * 0.95 * 100;
  const balEff = maxCT > 0 ? (cs / (n * maxCT)) * 100 : 0;
  const idle = n * maxCT - cs;
  const wW = ws * cpm, wI = is * cpm * 0.5, wT = ws * 0.2 * cpm,
        wO = cs * 0.05 * cpm, wM = cs * 0.03 * cpm, wD = cs * 0.02 * cpm;
  const r = v => Math.round(v * 10) / 10;
  return {
    lt: r(lt), cs: r(cs), ws: r(ws), is: r(is),
    va: r(va), tt: r(tt), oee: r(oee),
    bal: r(balEff), idle: r(idle),
    avg: r(avgCT), max: maxCT, min: minCT,
    bn: bn?.name || "N/A", bnCT: Number(bn?.ct) || 0,
    wW: Math.round(wW), wI: Math.round(wI), wT: Math.round(wT),
    wO: Math.round(wO), wM: Math.round(wM), wD: Math.round(wD),
    wTotal: Math.round(wW + wI + wT + wO + wM + wD),
    n, cpm,
  };
}

// ── AI ────────────────────────────────────────────────────────────────────────
async function aiCall(prompt) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 2000, messages: [{ role: "user", content: prompt }] }),
  });
  const d = await r.json();
  return d.content?.map(b => b.text || "").join("") || "";
}

async function getAI(proc, steps, m) {
  const p = `Eres experto senior en Lean Manufacturing e Ingeniería Industrial para Colombia. Analiza este proceso y responde SOLO con JSON válido sin markdown ni backticks.

EMPRESA: ${proc.name} | SECTOR: ${proc.sector}
Lead Time: ${m.lt}min (${m.va}% VA) | Takt: ${m.tt}min | OEE: ${m.oee}% | Balance: ${m.bal}%
Cuello: ${m.bn}(${m.bnCT}min) | Desperdicios: $${m.wTotal?.toLocaleString()} COP/día | Tiempo ocioso: ${m.idle}min
Pasos: ${steps.map((s,i)=>`${i+1}.${s.name}(CT:${s.ct},Esp:${s.wt},Inv:${s.inv})`).join(" | ")}

Estructura JSON requerida:
{
  "score": <0-100 madurez Lean>,
  "nivel": "Inicial|En desarrollo|Competente|Avanzado",
  "resumen": "<2-3 oraciones diagnóstico específico para ${proc.sector} Colombia>",
  "recomendaciones": [{"p":"ALTA|MEDIA|BAJA","icon":"emoji","t":"título","d":"descripción con COP o % impacto","h":"VSM|5S|Kanban|SMED|Kaizen|TOC|Poka-yoke|DMAIC|Andon"}],
  "quick_wins": ["acción concreta esta semana gratis","otra","otra"],
  "benchmark": "<comparación benchmarks ${proc.sector} Colombia>",
  "ahorro_mes": <COP ahorro mensual estimado implementando recomendaciones>,
  "dmaic": {
    "definir": "<problema principal a resolver>",
    "medir": "<métricas clave a monitorear>",
    "analizar": "<causas raíz identificadas>",
    "mejorar": "<mejoras prioritarias>",
    "controlar": "<mecanismos de control recomendados>"
  },
  "kaizen_events": [{"t":"título evento Kaizen","d":"descripción","duracion":"1 día|2 días|1 semana","impacto":"Alto|Medio"}],
  "radar": {"organizacion":0-100,"calidad":0-100,"velocidad":0-100,"flexibilidad":0-100,"costo":0-100,"seguridad":0-100}
}
Genera exactamente 5 recomendaciones y 3 eventos Kaizen. Muy específico para sector ${proc.sector}.`;

  try {
    const txt = await aiCall(p);
    const clean = txt.replace(/```json|```/g, "").trim();
    // find first { to last }
    const start = clean.indexOf("{");
    const end = clean.lastIndexOf("}");
    return JSON.parse(clean.slice(start, end + 1));
  } catch {
    return fallbackAI(proc, m);
  }
}

function fallbackAI(proc, m) {
  return {
    score: Math.round(m.va * 0.5 + m.oee * 0.3 + m.bal * 0.2),
    nivel: m.va >= 50 ? "Competente" : m.va >= 30 ? "En desarrollo" : "Inicial",
    resumen: `${proc.name} en ${proc.sector} muestra ${m.va}% de valor agregado con lead time de ${m.lt} min. El cuello de botella en "${m.bn}" limita la capacidad del sistema.`,
    recomendaciones: [
      { p: "ALTA", icon: "🎯", t: "Eliminar cuello de botella", d: `"${m.bn}" restringe todo el flujo. Resolver esto puede aumentar capacidad hasta 30%.`, h: "TOC" },
      { p: "ALTA", icon: "⏳", t: "Reducir tiempos de espera", d: `${m.ws}min de espera = $${m.wW?.toLocaleString()} COP/día en pérdidas directas.`, h: "Kanban" },
      { p: "MEDIA", icon: "📦", t: "Sistema Kanban WIP", d: "Limitar inventario entre procesos para flujo continuo.", h: "Kanban" },
      { p: "MEDIA", icon: "🏭", t: "Campaña 5S", d: `OEE de ${m.oee}% indica oportunidad en organización del puesto de trabajo.`, h: "5S" },
      { p: "BAJA", icon: "⚖️", t: "Rebalancear la línea", d: `Eficiencia ${m.bal}%. Redistribuir tareas para igualar tiempos de ciclo.`, h: "VSM" },
    ],
    quick_wins: ["Cronometrar proceso completo esta semana", "Marcar áreas WIP con cinta de color", `Reunión 15min con equipo sobre "${m.bn}"`],
    benchmark: `En ${proc.sector} colombiano, procesos eficientes logran >60% VA y OEE >75%.`,
    ahorro_mes: Math.round(m.wTotal * 22 * 0.4),
    dmaic: {
      definir: `Reducir lead time de ${m.lt}min y aumentar valor agregado del ${m.va}% actual.`,
      medir: `Lead time, VA%, OEE, takt time, eficiencia de balanceo (${m.bal}%).`,
      analizar: `Cuello en "${m.bn}", ${m.ws}min de esperas, balance de línea al ${m.bal}%.`,
      mejorar: "Aplicar TOC en cuello, Kanban para WIP, 5S en puestos clave.",
      controlar: "Tablero visual diario, auditorías semanales 5S, reuniones de 10min.",
    },
    kaizen_events: [
      { t: "Kaizen de flujo en cuello de botella", d: `Evento enfocado en eliminar restricción de "${m.bn}"`, duracion: "2 días", impacto: "Alto" },
      { t: "Campaña 5S área de producción", d: "Organizar y estandarizar el puesto de trabajo principal", duracion: "1 semana", impacto: "Medio" },
      { t: "Reducción de cambios y preparaciones", d: "Aplicar SMED para reducir tiempos de setup entre lotes", duracion: "1 día", impacto: "Medio" },
    ],
    radar: { organizacion: Math.round(m.bal * 0.8), calidad: Math.round(m.oee * 0.9), velocidad: Math.round(m.va), flexibilidad: 50, costo: Math.round(100 - (m.wTotal / (m.wTotal + m.cs * m.cpm + 1)) * 100), seguridad: 65 },
  };
}

// ── MICRO COMPONENTS ─────────────────────────────────────────────────────────
function MC({ l, v, u, c = "cg", sub }) {
  return <div className="mc"><div className="ml">{l}</div><div className={`mv ${c}`}>{v}</div>{u && <div className="mu">{u}</div>}{sub && <div className="mu" style={{ marginTop: 4, color: "var(--t3)" }}>{sub}</div>}</div>;
}
function WBar({ name, val, max, color }) {
  return <div className="wi"><span className="wn">{name}</span><div className="wb"><div className="wbf" style={{ width: `${max > 0 ? (val / max) * 100 : 0}%`, background: color }} /></div><span className="wc">${(val || 0).toLocaleString()} COP</span></div>;
}
function PTag({ p }) {
  const cls = p === "ALTA" ? "tr" : p === "MEDIA" ? "ta" : "tg";
  return <span className={`tag ${cls}`}>{p}</span>;
}

// ── AUTH ──────────────────────────────────────────────────────────────────────
function Auth({ onLogin }) {
  const [mode, setM] = useState("in");
  const [email, setE] = useState(""), [pw, setPw] = useState(""), [name, setN] = useState("");
  const [err, setErr] = useState(""), [load, setLoad] = useState(false);

  async function go() {
    if (!email || !pw) { setErr("Completa todos los campos."); return; }
    setErr(""); setLoad(true);
    try {
      if (mode === "up") {
        if (!name) { setErr("Ingresa tu nombre."); setLoad(false); return; }
        if (await S.g(`u:${email}`)) { setErr("Email ya registrado."); setLoad(false); return; }
        const u = { email, name, pw, created: Date.now() };
        await S.s(`u:${email}`, u); onLogin(u);
      } else {
        const u = await S.g(`u:${email}`);
        if (!u || u.pw !== pw) { setErr("Credenciales incorrectas."); setLoad(false); return; }
        onLogin(u);
      }
    } catch { setErr("Error inesperado."); }
    setLoad(false);
  }

  return (
    <div className="aw">
      <div className="ac">
        <div className="al">OptiLean<span style={{ color: "var(--t2)", fontWeight: 400 }}>.co</span></div>
        <div className="at">Diagnóstico Lean profesional para tu proceso.<br />VSM · 5S · TOC · Balanceo · DMAIC · Kaizen · IA</div>
        {err && <div className="ae">{err}</div>}
        <div className="f fc g12">
          {mode === "up" && <div className="ig"><label className="il">Nombre</label><input className="inp" placeholder="Tu nombre completo" value={name} onChange={e => setN(e.target.value)} /></div>}
          <div className="ig"><label className="il">Email</label><input className="inp" type="email" placeholder="tu@empresa.com" value={email} onChange={e => setE(e.target.value)} /></div>
          <div className="ig"><label className="il">Contraseña</label><input className="inp" type="password" placeholder="••••••••" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && go()} /></div>
          <button className="btn bp w100" style={{ justifyContent: "center" }} onClick={go} disabled={load}>
            {load ? <><span className="spin" />Procesando...</> : mode === "up" ? "Crear cuenta gratis" : "Entrar"}
          </button>
        </div>
        <div className="as">{mode === "in" ? <>¿No tienes cuenta? <button onClick={() => { setM("up"); setErr(""); }}>Regístrate gratis</button></> : <>¿Ya tienes cuenta? <button onClick={() => { setM("in"); setErr(""); }}>Inicia sesión</button></>}</div>
      </div>
    </div>
  );
}

// ── UPLOAD ────────────────────────────────────────────────────────────────────
const SECTORS = ["Manufactura metalmecánica", "Alimentos y bebidas", "Confecciones y textiles", "Plásticos y polímeros", "Madera y muebles", "Logística y transporte", "Construcción", "Farmacéutico", "Electrónica", "Papel y cartón", "Cerámica y vidrio", "Otro"];

function Upload({ user, onDone }) {
  const [name, setName] = useState(""), [sector, setSector] = useState("");
  const [avail, setAvail] = useState(480), [dem, setDem] = useState(""), [cost, setCost] = useState("");
  const [steps, setSteps] = useState([{ id: 1, name: "", ct: "", wt: "", inv: "" }]);
  const [load, setLoad] = useState(false), [msg, setMsg] = useState("");

  const add = () => setSteps(s => [...s, { id: Date.now(), name: "", ct: "", wt: "", inv: "" }]);
  const rem = id => steps.length > 1 && setSteps(s => s.filter(x => x.id !== id));
  const upd = (id, f, v) => setSteps(s => s.map(x => x.id === id ? { ...x, [f]: v } : x));

  async function go() {
    if (!name.trim()) { alert("Ingresa el nombre de la empresa."); return; }
    if (!sector) { alert("Selecciona el sector."); return; }
    if (steps.some(s => !s.name.trim())) { alert("Todos los pasos necesitan nombre."); return; }
    if (steps.some(s => !s.ct)) { alert("Todos los pasos necesitan tiempo de ciclo."); return; }
    setLoad(true);
    setMsg("Calculando métricas Lean...");
    const proc = { name, sector, avail: Number(avail), dem: Number(dem), cost: Number(cost) };
    const m = calcLean(proc, steps);
    setMsg("Analizando con IA — sector " + sector + "...");
    const ai = await getAI(proc, steps, m);
    const analysis = { id: `a:${user.email}:${Date.now()}`, user: user.email, proc, steps, m, ai, created: Date.now() };
    await S.s(analysis.id, analysis);
    setLoad(false);
    onDone(analysis);
  }

  return (
    <div className="page">
      <div className="pt">Nuevo análisis Lean</div>
      <div className="ps">Ingresa los datos del proceso para obtener tu diagnóstico completo con IA personalizada por sector.</div>

      <div className="card mb20">
        <div className="stitle">Información de la empresa</div>
        <div className="g2 mb12">
          <div className="ig"><label className="il">Nombre de la empresa *</label><input className="inp" placeholder="Ej: Metálicas Bogotá S.A.S" value={name} onChange={e => setName(e.target.value)} /></div>
          <div className="ig"><label className="il">Sector *</label>
            <select className="inp" value={sector} onChange={e => setSector(e.target.value)}>
              <option value="">Selecciona el sector...</option>
              {SECTORS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="g3">
          <div className="ig"><label className="il">Min disponibles / día</label><input className="inp" type="number" placeholder="480" value={avail} onChange={e => setAvail(e.target.value)} /></div>
          <div className="ig"><label className="il">Unidades demandadas / día</label><input className="inp" type="number" placeholder="Ej: 100" value={dem} onChange={e => setDem(e.target.value)} /></div>
          <div className="ig"><label className="il">Costo MO / hora (COP)</label><input className="inp" type="number" placeholder="Ej: 15000" value={cost} onChange={e => setCost(e.target.value)} /></div>
        </div>
      </div>

      <div className="card mb20">
        <div className="f ia jb mb16">
          <div className="stitle" style={{ marginBottom: 0 }}>Pasos del proceso *</div>
          <button className="btn bg bs" onClick={add}>＋ Agregar paso</button>
        </div>
        <div className="sh"><span>#</span><span>Nombre del paso</span><span>Ciclo (min)</span><span>Espera (min)</span><span>Inventario</span><span /></div>
        <div className="st">
          {steps.map((st, i) => (
            <div className="sr" key={st.id}>
              <span className="sn">{i + 1}</span>
              <input className="si" placeholder="Ej: Corte" value={st.name} onChange={e => upd(st.id, "name", e.target.value)} />
              <input className="si" type="number" placeholder="0" value={st.ct} onChange={e => upd(st.id, "ct", e.target.value)} />
              <input className="si" type="number" placeholder="0" value={st.wt} onChange={e => upd(st.id, "wt", e.target.value)} />
              <input className="si" type="number" placeholder="0" value={st.inv} onChange={e => upd(st.id, "inv", e.target.value)} />
              <button className="bi" onClick={() => rem(st.id)}>✕</button>
            </div>
          ))}
        </div>
        <div className="tip">Ciclo = trabajo activo · Espera = tiempo muerto entre pasos · Inventario = unidades acumuladas</div>
      </div>

      <button className="btn bp" onClick={go} disabled={load} style={{ fontSize: 15, padding: "13px 32px" }}>
        {load ? <><span className="spin" />{msg}</> : "Analizar proceso →"}
      </button>
    </div>
  );
}

// ── VSM ───────────────────────────────────────────────────────────────────────
function VSM({ steps, m }) {
  const lt = m.lt || 1;
  return (
    <div>
      <div className="stitle mb16">Value Stream Map — flujo visual</div>
      <div style={{ overflowX: "auto", marginBottom: 20 }}>
        <div className="vsm-flow" style={{ minWidth: steps.length * 128 }}>
          {steps.map((s, i) => {
            const isB = s.name === m.bn;
            const ct = Number(s.ct) || 0, wt = Number(s.wt) || 0;
            return (
              <div key={s.id} style={{ display: "flex", alignItems: "center" }}>
                <div className="vsm-node">
                  <div className={`vsm-box${isB ? " bn" : ""}`}>
                    <div className="vsm-bn">{s.name}</div>
                    <div className="vsm-ct">CT: {ct}min</div>
                    <div className="vsm-wt">Esp: {wt}min</div>
                    {Number(s.inv) > 0 && <div className="vsm-inv">▽{s.inv}uds</div>}
                    {isB && <div style={{ marginTop: 5 }}><span className="tag ta">⚠cuello</span></div>}
                  </div>
                  <div style={{ display: "flex", width: 108, marginTop: 6, borderRadius: 3, overflow: "hidden", height: 7 }}>
                    <div style={{ width: `${(ct / lt) * 100}%`, background: "rgba(45,255,110,.4)" }} />
                    <div style={{ width: `${(wt / lt) * 100}%`, background: "rgba(255,181,71,.4)" }} />
                  </div>
                </div>
                {i < steps.length - 1 && <div style={{ color: "var(--t3)", fontSize: 20, padding: "0 2px", marginBottom: 16 }}>→</div>}
              </div>
            );
          })}
        </div>
      </div>
      <div className="f g16 mb20" style={{ flexWrap: "wrap" }}>
        {[["rgba(45,255,110,.4)", "Tiempo ciclo (VA)"], ["rgba(255,181,71,.4)", "Tiempo espera (No VA)"]].map(([c, l]) => (
          <div key={l} className="f ia g8"><div style={{ width: 12, height: 12, borderRadius: 2, background: c }} /><span className="txs tm">{l}</span></div>
        ))}
      </div>
      <table className="dt">
        <thead><tr><th>#</th><th>Paso</th><th>Ciclo</th><th>Espera</th><th>Inv.</th><th>%VA acum.</th><th>Estado</th></tr></thead>
        <tbody>
          {steps.map((s, i) => {
            const acCT = steps.slice(0, i + 1).reduce((a, x) => a + (Number(x.ct) || 0), 0);
            const acLT = steps.slice(0, i + 1).reduce((a, x) => a + (Number(x.ct) || 0) + (Number(x.wt) || 0), 0);
            const pct = acLT > 0 ? Math.round(acCT / acLT * 100) : 0;
            const isB = s.name === m.bn, ct = Number(s.ct) || 0, tk = m.tt || 0;
            const est = isB ? <span className="tag ta">Cuello</span> : ct > tk && tk > 0 ? <span className="tag tr">Sobre takt</span> : <span className="tag tg">OK</span>;
            return <tr key={s.id}><td className="fmono" style={{ color: "var(--t3)" }}>{i + 1}</td><td style={{ fontWeight: isB ? 600 : 400 }}>{s.name}</td><td className="fmono" style={{ color: "var(--green)" }}>{s.ct || 0}</td><td className="fmono" style={{ color: Number(s.wt) > 5 ? "var(--amber)" : "var(--t2)" }}>{s.wt || 0}</td><td className="fmono">{s.inv || 0}</td><td className="fmono" style={{ color: pct >= 50 ? "var(--green)" : "var(--amber)" }}>{pct}%</td><td>{est}</td></tr>;
          })}
          <tr className="tot"><td colSpan={2}>TOTAL</td><td className="fmono" style={{ color: "var(--green)" }}>{m.cs}</td><td className="fmono" style={{ color: "var(--amber)" }}>{m.ws}</td><td>—</td><td className="fmono" style={{ color: m.va >= 50 ? "var(--green)" : "var(--amber)" }}>{m.va}%</td><td /></tr>
        </tbody>
      </table>
    </div>
  );
}

// ── BALANCE ───────────────────────────────────────────────────────────────────
function Balance({ steps, m }) {
  const data = steps.map(s => ({ name: s.name, ct: Number(s.ct) || 0 }));
  const tk = m.tt || 0, eff = m.bal || 0;
  return (
    <div>
      <div className="stitle">Balanceo de línea de producción</div>
      <div className="f g12 mb20" style={{ flexWrap: "wrap" }}>
        {[[eff + "%", "Eficiencia balance", eff >= 85 ? "cg" : eff >= 70 ? "ca" : "cr"], [m.idle + "min", "Tiempo ocioso", "ca"], [m.avg + "min", "CT promedio", "cb"], [(tk || "—"), "Takt time", "cg"]].map(([v, l, c]) => (
          <div className="bs-stat" key={l}><div className={`bs-v ${c}`}>{v}</div><div className="bs-l">{l}</div></div>
        ))}
      </div>
      <div className="card mb16">
        <div className="stitle">CT por paso vs Takt time</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
            <XAxis dataKey="name" tick={{ fill: "#7a9b7e", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#7a9b7e", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#111815", border: "1px solid #1e2b20", borderRadius: 8, fontSize: 12 }} labelStyle={{ color: "#e8f0e9" }} />
            {tk > 0 && <ReferenceLine y={tk} stroke="var(--green)" strokeDasharray="4 4" label={{ value: `Takt: ${tk}min`, fill: "var(--green)", fontSize: 11 }} />}
            <Bar dataKey="ct" name="Ciclo (min)" radius={[4, 4, 0, 0]}>
              {data.map((e, i) => <Cell key={i} fill={e.ct === m.max ? "var(--amber)" : tk > 0 && e.ct > tk ? "var(--red)" : "var(--green)"} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="f g12 mt8" style={{ flexWrap: "wrap", marginTop: 8 }}>
          {[["var(--green)", "Bajo takt"], ["var(--amber)", "Cuello"], ["var(--red)", "Sobre takt"]].map(([c, l]) => (
            <div key={l} className="f ia g8"><div style={{ width: 10, height: 10, background: c, borderRadius: 2 }} /><span className="txs tm">{l}</span></div>
          ))}
        </div>
      </div>
      {eff < 85 && <div className="card"><div className="stitle">Oportunidad de mejora</div><div className="tip" style={{ marginTop: 0 }}>Eficiencia de balanceo {eff}% — Redistribuye operaciones del paso "{m.bn}" hacia estaciones con capacidad disponible para alcanzar el 85%.</div></div>}
    </div>
  );
}

// ── TOC ───────────────────────────────────────────────────────────────────────
function TOC({ steps, m }) {
  const sorted = [...steps].sort((a, b) => (Number(b.ct) || 0) - (Number(a.ct) || 0));
  const maxCT = m.max || 1, tk = m.tt || 0;
  return (
    <div>
      <div className="stitle">Teoría de Restricciones — 5 pasos de Goldratt</div>
      <div className="g2 mb20">
        <div className="mc ch"><div className="ml">Restricción principal</div><div className="mv ca" style={{ fontSize: 18 }}>{m.bn}</div><div className="mu">CT: {m.bnCT}min · Takt: {tk}min</div></div>
        <div className="mc"><div className="ml">Pérdida mensual estimada</div><div className="mv cr">${Math.round((m.bnCT - m.avg) * m.cpm * 22).toLocaleString()}</div><div className="mu">COP por restricción no resuelta</div></div>
      </div>
      <div className="card mb20">
        <div className="stitle">Ranking de restricciones</div>
        {sorted.map((s, i) => {
          const ct = Number(s.ct) || 0, pct = maxCT > 0 ? (ct / maxCT) * 100 : 0;
          const isB = s.name === m.bn, ot = tk > 0 && ct > tk;
          return (
            <div className="toc-i" key={s.id} style={isB ? { borderColor: "var(--amber)" } : {}}>
              <div className="toc-n">#{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div className="f ia g8 mb8">
                  <div className="toc-t">{s.name}</div>
                  {isB && <span className="tag ta">⚠ Restricción</span>}
                  {ot && !isB && <span className="tag tr">Sobre takt</span>}
                  {!isB && !ot && <span className="tag tg">OK</span>}
                </div>
                <div className="f ia g12">
                  <div className="toc-bar" style={{ flex: 1 }}><div className="toc-bf" style={{ width: `${pct}%`, background: isB ? "var(--amber)" : ot ? "var(--red)" : "var(--green)" }} /></div>
                  <span className="fmono txs" style={{ color: isB ? "var(--amber)" : ot ? "var(--red)" : "var(--green)", minWidth: 55, textAlign: "right" }}>{ct}min</span>
                </div>
                {tk > 0 && <div style={{ fontSize: 11, color: "var(--t3)", marginTop: 3 }}>Diferencia vs takt: {ct > tk ? "+" : ""}{Math.round((ct - tk) * 10) / 10}min</div>}
              </div>
            </div>
          );
        })}
      </div>
      <div className="card">
        <div className="stitle">Plan de acción — Los 5 pasos</div>
        {[
          { n: 1, t: "IDENTIFICAR la restricción", d: `Tu restricción es "${m.bn}" (${m.bnCT}min). Todo el sistema está limitado por este paso.`, c: "var(--amber)" },
          { n: 2, t: "EXPLOTAR la restricción", d: `Maximizar output de "${m.bn}": sin interrupciones, material preparado, operario más calificado, sin paradas por falta de insumos.`, c: "var(--green)" },
          { n: 3, t: "SUBORDINAR todo lo demás", d: `Los demás pasos deben alimentar "${m.bn}" a su ritmo. No producir más rápido de lo que el cuello puede procesar.`, c: "var(--blue)" },
          { n: 4, t: "ELEVAR la restricción", d: `Si explotar no es suficiente: agregar equipo, turnos extra, o redistribuir operaciones específicamente en "${m.bn}".`, c: "var(--purple)" },
          { n: 5, t: "REPETIR el proceso", d: "Al resolver esta restricción, aparecerá otra. La mejora continua es el objetivo permanente.", c: "var(--t2)" },
        ].map(p => <div className="toc-i" key={p.n}><div className="toc-n" style={{ color: p.c, fontSize: 14 }}>{p.n}</div><div><div className="toc-t" style={{ color: p.c }}>{p.t}</div><div className="toc-d">{p.d}</div></div></div>)}
      </div>
    </div>
  );
}

// ── 5S ───────────────────────────────────────────────────────────────────────
const S5D = [
  { k: "s1", n: "1S — Seiri", l: "Clasificar", c: "#2dff6e", d: "Separar lo necesario de lo innecesario.", checks: ["Materiales innecesarios identificados y retirados", "Zonas de descarte demarcadas y señalizadas", "Inventario obsoleto eliminado del área"] },
  { k: "s2", n: "2S — Seiton", l: "Ordenar", c: "#47b8ff", d: "Un lugar para cada cosa y cada cosa en su lugar.", checks: ["Herramientas con ubicación fija y señalizada", "Materiales organizados por frecuencia de uso", "Pasillos y áreas demarcadas con cinta de color"] },
  { k: "s3", n: "3S — Seiso", l: "Limpiar", c: "#a78bfa", d: "Limpiar e inspeccionar el área regularmente.", checks: ["Rutina de limpieza diaria establecida y asignada", "Fuentes de suciedad identificadas y controladas", "Equipos inspeccionados durante la limpieza"] },
  { k: "s4", n: "4S — Seiketsu", l: "Estandarizar", c: "#ffb547", d: "Estandarizar las buenas prácticas.", checks: ["Procedimientos visuales publicados en el área", "Checklist de auditoría 5S disponible y en uso", "Responsables asignados por zona con nombre visible"] },
  { k: "s5", n: "5S — Shitsuke", l: "Disciplina", c: "#ff4d4d", d: "Hacer de las 5S un hábito cultural.", checks: ["Auditorías 5S semanales realizadas y registradas", "Resultados publicados en tablero visual", "Reconocimiento al equipo por mejoras logradas"] },
];

function FiveS({ company }) {
  const [sc, setSc] = useState({ s1: 3, s2: 3, s3: 3, s4: 2, s5: 2 });
  const [ch, setCh] = useState({});
  const total = Object.values(sc).reduce((a, v) => a + v, 0);
  const pct = Math.round((total / 25) * 100);
  const nivel = pct >= 80 ? "Avanzado" : pct >= 60 ? "Competente" : pct >= 40 ? "En desarrollo" : "Inicial";
  const nc = pct >= 80 ? "cg" : pct >= 60 ? "cb" : pct >= 40 ? "ca" : "cr";

  return (
    <div>
      <div className="card ch mb20">
        <div className="f ia jb">
          <div><div className="stitle" style={{ marginBottom: 4 }}>Diagnóstico 5S — {company}</div><div style={{ fontSize: 12, color: "var(--t2)" }}>Evalúa cada S del 1 (inexistente) al 5 (excelente)</div></div>
          <div style={{ textAlign: "right" }}><div className={`mv ${nc}`} style={{ fontSize: 38 }}>{pct}%</div><div className="mu">{nivel}</div></div>
        </div>
      </div>
      <div className="f5g mb20">
        {S5D.map(s => (
          <div className="f5c" key={s.k}>
            <div className="f5t" style={{ color: s.c }}>{s.n} <span style={{ fontWeight: 400, color: "var(--t2)" }}>{s.l}</span></div>
            <div className="f5s">{s.d}</div>
            <div className="f ia jb mb8"><span style={{ fontSize: 12, color: "var(--t2)" }}>Puntuación</span><span style={{ fontFamily: "var(--mono)", fontSize: 14, fontWeight: 700, color: s.c }}>{sc[s.k]}/5</span></div>
            <input type="range" min="1" max="5" value={sc[s.k]} className="f5k" style={{ accentColor: s.c, width: "100%", cursor: "pointer", display: "block", marginBottom: 6 }} onChange={e => setSc(p => ({ ...p, [s.k]: Number(e.target.value) }))} />
            <div style={{ height: 4, borderRadius: 2, background: s.c, opacity: 0.4, width: `${(sc[s.k] / 5) * 100}%`, marginBottom: 12 }} />
            {s.checks.map((c, i) => {
              const ck = `${s.k}_${i}`;
              return <label className="f5k" key={ck}><input type="checkbox" checked={!!ch[ck]} onChange={e => setCh(p => ({ ...p, [ck]: e.target.checked }))} />{c}</label>;
            })}
          </div>
        ))}
      </div>
      <div className="card">
        <div className="stitle">Resumen por S</div>
        {S5D.map(s => <WBar key={s.k} name={s.n} val={sc[s.k]} max={5} color={s.c} />)}
        {pct < 60 ? <div className="warn">Puntuación &lt;60% — prioriza implementar las primeras 3S antes de avanzar a Seiketsu y Shitsuke.</div>
          : <div className="tip">Buen nivel. Enfócate en auditorías regulares para sostener las mejoras a largo plazo.</div>}
      </div>
    </div>
  );
}

// ── DMAIC ─────────────────────────────────────────────────────────────────────
function DMAIC({ ai }) {
  const phases = [
    { k: "definir", l: "D — Definir", c: "#47b8ff", tools: ["Project Charter", "VOC", "SIPOC", "CTQ Tree"] },
    { k: "medir", l: "M — Medir", c: "#2dff6e", tools: ["MSA", "Capability Study", "Pareto", "Control Charts"] },
    { k: "analizar", l: "A — Analizar", c: "#ffb547", tools: ["Fishbone", "5 Whys", "Regression", "FMEA"] },
    { k: "mejorar", l: "I — Mejorar", c: "#a78bfa", tools: ["DOE", "Kaizen", "Kanban", "SMED", "Poka-yoke"] },
    { k: "controlar", l: "C — Controlar", c: "#ff4d4d", tools: ["Control Plan", "SPC", "Visual Mgmt", "Audits"] },
  ];
  return (
    <div>
      <div className="stitle">Metodología DMAIC — Hoja de ruta de mejora</div>
      <div className="card mb16" style={{ fontSize: 13, color: "var(--t2)", lineHeight: 1.6 }}>
        DMAIC es el motor de mejora de Six Sigma. Para {ai?.nivel === "Inicial" || ai?.nivel === "En desarrollo" ? "tu nivel actual, enfócate en Definir y Medir antes de analizar causas raíz" : "tu nivel de madurez, puedes implementar mejoras directamente mientras controlas resultados"}.
      </div>
      {phases.map(ph => (
        <div className="dm-phase" key={ph.k} style={{ borderColor: ph.c, background: `${ph.c}06` }}>
          <div className="dm-t" style={{ color: ph.c }}>{ph.l}</div>
          <div className="dm-d">{ai?.dmaic?.[ph.k] || "Información no disponible."}</div>
          <div className="dm-tools">{ph.tools.map(t => <span key={t} className="tag tb">{t}</span>)}</div>
        </div>
      ))}
    </div>
  );
}

// ── KAIZEN ────────────────────────────────────────────────────────────────────
function Kaizen({ ai, m }) {
  return (
    <div>
      <div className="stitle">Eventos Kaizen recomendados</div>
      <div className="card mb16" style={{ fontSize: 13, color: "var(--t2)", lineHeight: 1.6 }}>
        Los eventos Kaizen son mejoras enfocadas de corta duración (1-5 días) con el equipo operativo. Son la forma más rápida de generar impacto visible sin grandes inversiones.
      </div>
      {(ai?.kaizen_events || []).map((k, i) => (
        <div className="kz-card" key={i}>
          <div className="kz-t">⚡ {k.t}</div>
          <div className="kz-d">{k.d}</div>
          <div className="kz-meta">
            <span className="tag tb">⏱ {k.duracion}</span>
            <span className={`tag ${k.impacto === "Alto" ? "tg" : "ta"}`}>Impacto {k.impacto}</span>
          </div>
        </div>
      ))}
      <div className="card">
        <div className="stitle">Guía de implementación de un Kaizen</div>
        {[
          { n: 1, t: "Preparación (1 día antes)", d: "Define el área y objetivo. Reúne datos actuales. Convoca al equipo operativo (3-6 personas).", c: "var(--blue)" },
          { n: 2, t: "Día 1 — Observar y mapear", d: "Camina el proceso con el equipo. Identifica desperdicios visibles. Cronometra actividades clave.", c: "var(--amber)" },
          { n: 3, t: "Día 2 — Proponer e implementar", d: "Lluvia de ideas de mejoras. Implementa cambios pequeños de inmediato. Registra todo.", c: "var(--green)" },
          { n: 4, t: "Cierre — Medir y celebrar", d: "Compara datos antes/después. Presenta resultados al equipo. Reconoce la participación.", c: "var(--purple)" },
        ].map(p => <div className="kz-card" key={p.n} style={{ borderLeft: `2px solid ${p.c}` }}>
          <div className="kz-t" style={{ color: p.c }}>Paso {p.n}: {p.t}</div>
          <div className="kz-d">{p.d}</div>
        </div>)}
      </div>
    </div>
  );
}

// ── RADAR CHART ───────────────────────────────────────────────────────────────
function RadarViz({ ai }) {
  if (!ai?.radar) return null;
  const data = Object.entries(ai.radar).map(([k, v]) => ({
    subject: k.charAt(0).toUpperCase() + k.slice(1),
    A: v, fullMark: 100,
  }));
  return (
    <div className="card">
      <div className="stitle">Perfil de madurez Lean — Radar</div>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart cx="50%" cy="50%" outerRadius={100} data={data}>
          <PolarGrid stroke="var(--border)" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--t2)", fontSize: 12 }} />
          <Radar name="Empresa" dataKey="A" stroke="var(--green)" fill="var(--green)" fillOpacity={0.15} strokeWidth={2} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── RESULTS ───────────────────────────────────────────────────────────────────
function Results({ analysis, onBack, onNew }) {
  const { proc, steps, m, ai } = analysis;
  const [tab, setTab] = useState("resumen");
  const wMax = Math.max(m.wW, m.wI, m.wT, m.wO, m.wM || 0, m.wD || 0);
  const sc = ai?.score >= 70 ? "cg" : ai?.score >= 50 ? "ca" : "cr";

  return (
    <div className="page">
      <div className="f ia jb mb20">
        <div>
          <div className="f ia g12 mb8">
            <button className="btn bg bs" onClick={onBack}>← Volver</button>
            <span className="tag tg">Análisis completo</span>
            {ai?.nivel && <span className="tag tb">{ai.nivel}</span>}
          </div>
          <div className="pt" style={{ marginBottom: 3 }}>{proc.name}</div>
          <div className="tsm tm">{proc.sector} · {new Date(analysis.created).toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" })}</div>
        </div>
        <button className="btn bp bs" onClick={onNew}>+ Nuevo</button>
      </div>

      {ai && (
        <div className="card ch mb20">
          <div className="g3">
            <div>
              <div className="ml">Madurez Lean</div>
              <div className={`mv ${sc}`} style={{ fontSize: 38 }}>{ai.score}<span style={{ fontSize: 18 }}>/100</span></div>
              <div className="mu">{ai.nivel}</div>
              {ai.ahorro_mes > 0 && <div style={{ marginTop: 10 }}><span className="tag tg">💰 ${ai.ahorro_mes.toLocaleString()} COP/mes ahorro pot.</span></div>}
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <div className="ml mb8">Diagnóstico ejecutivo</div>
              <div style={{ fontSize: 14, color: "var(--t2)", lineHeight: 1.6 }}>{ai.resumen}</div>
              {ai.benchmark && <div className="tip" style={{ marginTop: 10 }}><strong style={{ color: "var(--text)" }}>Benchmark {proc.sector}: </strong>{ai.benchmark}</div>}
            </div>
          </div>
        </div>
      )}

      <div className="tabs">
        {[["r", "📊 Resumen"], ["vsm", "🗺 VSM"], ["bal", "⚖️ Balanceo"], ["toc", "🎯 TOC"], ["des", "♻️ Desperdicios"], ["5s", "🏭 5S"], ["dm", "📐 DMAIC"], ["kz", "⚡ Kaizen"], ["rec", "💡 Recomendaciones"]].map(([k, l]) => (
          <button key={k} className={`tab${tab === k ? " on" : ""}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === "r" && <>
        <div className="mg mb20">
          <MC l="Lead Time" v={m.lt} u="minutos totales" c="cb" />
          <MC l="Valor Agregado" v={`${m.va}%`} u="del tiempo total" c={m.va >= 50 ? "cg" : m.va >= 30 ? "ca" : "cr"} />
          <MC l="Takt Time" v={m.tt || "—"} u="min/unidad" c="cg" />
          <MC l="OEE" v={`${m.oee}%`} u="eficiencia global" c={m.oee >= 70 ? "cg" : m.oee >= 50 ? "ca" : "cr"} />
          <MC l="Balance línea" v={`${m.bal}%`} u="eficiencia" c={m.bal >= 85 ? "cg" : m.bal >= 70 ? "ca" : "cr"} />
          <MC l="Cuello botella" v={m.bn} u={`CT: ${m.bnCT}min`} c="ca" />
        </div>
        <div className="card mb16">
          <div className="stitle">Ciclo vs Espera por paso</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={steps.map(s => ({ name: s.name, ciclo: Number(s.ct) || 0, espera: Number(s.wt) || 0 }))} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <XAxis dataKey="name" tick={{ fill: "#7a9b7e", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7a9b7e", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#111815", border: "1px solid #1e2b20", borderRadius: 8, fontSize: 12 }} labelStyle={{ color: "#e8f0e9" }} />
              <Bar dataKey="ciclo" name="Ciclo (min)" fill="var(--green)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="espera" name="Espera (min)" fill="var(--amber)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="g2">
          {ai && <RadarViz ai={ai} />}
          {ai?.quick_wins && <div className="card">
            <div className="stitle">⚡ Quick wins — Esta semana, sin costo</div>
            {ai.quick_wins.map((q, i) => (
              <div key={i} className="f ia g12" style={{ padding: "10px 0", borderBottom: i < ai.quick_wins.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--gglow)", border: "1px solid var(--gdim)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontFamily: "var(--mono)", color: "var(--green)", flexShrink: 0 }}>{i + 1}</div>
                <span className="tsm tm">{q}</span>
              </div>
            ))}
          </div>}
        </div>
      </>}

      {tab === "vsm" && <div className="card"><VSM steps={steps} m={m} /></div>}
      {tab === "bal" && <Balance steps={steps} m={m} />}
      {tab === "toc" && <TOC steps={steps} m={m} />}

      {tab === "des" && <>
        <div className="mg mb20">
          <MC l="Desperdicio/día" v={`$${Math.round(m.wTotal / 1000)}K`} u="COP/día" c="cr" />
          <MC l="Desperdicio/mes" v={`$${(m.wTotal * 22 / 1000000).toFixed(1)}M`} u="COP (22 días háb.)" c="ca" />
          <MC l="% del costo op." v={`${m.cs > 0 ? Math.round((m.wTotal / (m.wTotal + m.cs * m.cpm)) * 100) : 0}%`} u="es desperdicio" c="cr" />
        </div>
        <div className="card">
          <div className="stitle">Desglose 8 desperdicios (Muda)</div>
          <WBar name="⏳ Esperas" val={m.wW} max={wMax} color="var(--amber)" />
          <WBar name="📦 Inventario WIP" val={m.wI} max={wMax} color="var(--red)" />
          <WBar name="🚚 Transporte" val={m.wT} max={wMax} color="var(--blue)" />
          <WBar name="⚙️ Sobreproceso" val={m.wO} max={wMax} color="var(--purple)" />
          <WBar name="🚶 Movimientos" val={m.wM || 0} max={wMax} color="var(--teal)" />
          <WBar name="❌ Defectos" val={m.wD || 0} max={wMax} color="var(--red)" />
        </div>
      </>}

      {tab === "5s" && <FiveS company={proc.name} />}
      {tab === "dm" && <DMAIC ai={ai} />}
      {tab === "kz" && <Kaizen ai={ai} m={m} />}

      {tab === "rec" && <div>
        {ai?.recomendaciones?.length > 0
          ? <div className="rl">{ai.recomendaciones.map((r, i) => (
            <div className="ri" key={i}>
              <span className="rico">{r.icon}</span>
              <div style={{ flex: 1 }}>
                <div className="f ia g8 mb8">
                  <span className="rt">{r.t}</span>
                  <PTag p={r.p} />
                  {r.h && <span className="tag tb">{r.h}</span>}
                </div>
                <div className="rd">{r.d}</div>
              </div>
            </div>
          ))}</div>
          : <div className="ail"><div className="pulse" />Cargando recomendaciones...</div>}
      </div>}
    </div>
  );
}

// ── HISTORY ───────────────────────────────────────────────────────────────────
function History({ user, onSel, onNew }) {
  const [items, setItems] = useState([]), [load, setLoad] = useState(true);
  useEffect(() => {
    (async () => {
      const ks = await S.l(`a:${user.email}:`);
      const all = await Promise.all(ks.map(k => S.g(k)));
      setItems(all.filter(Boolean).sort((a, b) => b.created - a.created));
      setLoad(false);
    })();
  }, [user.email]);

  async function del(e, id) { e.stopPropagation(); await S.d(id); setItems(i => i.filter(x => x.id !== id)); }

  if (load) return <div className="page"><div className="ail"><div className="pulse" />Cargando...</div></div>;

  return (
    <div className="page">
      <div className="f ia jb mb8"><div className="pt">Mis análisis</div><button className="btn bp bs" onClick={onNew}>+ Nuevo análisis</button></div>
      <div className="ps">Historial completo de diagnósticos Lean con IA.</div>
      {items.length === 0
        ? <div className="empty"><div className="ei">📊</div><div className="et">Sin análisis todavía</div><div className="ed">Crea tu primer diagnóstico Lean y aparecerá aquí.</div><button className="btn bp" onClick={onNew}>Crear primer análisis</button></div>
        : <div className="hl">{items.map(a => (
          <div className="hi" key={a.id} onClick={() => onSel(a)}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 500, marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.proc.name}</div>
              <div className="hm">{a.proc.sector} · {new Date(a.created).toLocaleDateString("es-CO", { day: "numeric", month: "short", year: "numeric" })}</div>
            </div>
            <div className="f ia g16">
              <div className="f g16">
                {[["Lead Time", `${a.m.lt}min`, "var(--blue)"], ["VA%", `${a.m.va}%`, a.m.va >= 50 ? "var(--green)" : a.m.va >= 30 ? "var(--amber)" : "var(--red)"], ["Desperd.", `$${Math.round(a.m.wTotal / 1000)}K`, "var(--amber)"], ["Score", `${a.ai?.score || "—"}/100`, "var(--purple)"]].map(([l, v, c]) => (
                  <div key={l} style={{ textAlign: "right" }}><div style={{ fontFamily: "var(--mono)", fontSize: 14, fontWeight: 700, color: c }}>{v}</div><div style={{ fontSize: 10, color: "var(--t3)", fontFamily: "var(--mono)", textTransform: "uppercase" }}>{l}</div></div>
                ))}
              </div>
              <button className="btn bd bs" onClick={e => del(e, a.id)}>Eliminar</button>
            </div>
          </div>
        ))}</div>}
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null), [page, setPage] = useState("h");
  const [cur, setCur] = useState(null), [ready, setReady] = useState(false);

  useEffect(() => { S.g("ses").then(s => { if (s) setUser(s); setReady(true); }); }, []);

  async function login(u) { await S.s("ses", u); setUser(u); setPage("h"); }
  async function logout() { await S.d("ses"); setUser(null); setCur(null); setPage("h"); }

  if (!ready) return <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0f0d", fontFamily: "Space Mono", fontSize: 13, color: "#7a9b7e", gap: 10 }}><div style={{ width: 8, height: 8, background: "#2dff6e", borderRadius: "50%" }} />Cargando OptiLean...</div>;
  if (!user) return <><style>{CSS}</style><Auth onLogin={login} /></>;

  return (
    <div className="app">
      <style>{CSS}</style>
      <nav className="nav">
        <div className="f ia g8"><div className="logo">OptiLean<span>.co</span></div><span className="v-badge">v2</span></div>
        <div className="nav-r">
          {[["h", "Mis análisis"], ["u", "+ Nuevo"]].map(([k, l]) => (
            <button key={k} className={`tab${page === k ? " on" : ""}`} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 13, fontFamily: "var(--sans)", padding: "8px 14px" }} onClick={() => setPage(k)}>{l}</button>
          ))}
          <span className="nav-u">{user.name || user.email}</span>
          <button className="btn bg bs" onClick={logout}>Salir</button>
        </div>
      </nav>
      {page === "h" && <History user={user} onSel={a => { setCur(a); setPage("res"); }} onNew={() => setPage("u")} />}
      {page === "u" && <Upload user={user} onDone={a => { setCur(a); setPage("res"); }} />}
      {page === "res" && cur && <Results analysis={cur} onBack={() => setPage("h")} onNew={() => setPage("u")} />}
    </div>
  );
}
