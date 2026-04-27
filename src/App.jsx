import { useState, useEffect, useCallback } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Cell } from "recharts";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0f0d;
    --surface: #111815;
    --surface2: #172018;
    --border: #1e2b20;
    --border2: #243027;
    --green: #2dff6e;
    --green-dim: #1a9940;
    --green-glow: rgba(45,255,110,0.12);
    --green-glow2: rgba(45,255,110,0.06);
    --red: #ff4d4d;
    --amber: #ffb547;
    --blue: #47b8ff;
    --text: #e8f0e9;
    --text2: #7a9b7e;
    --text3: #4a6b4e;
    --mono: 'Space Mono', monospace;
    --sans: 'DM Sans', sans-serif;
    --radius: 12px;
    --radius-sm: 8px;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--sans); min-height: 100vh; }

  .app { min-height: 100vh; display: flex; flex-direction: column; }

  /* NAV */
  .nav { display: flex; align-items: center; justify-content: space-between; padding: 16px 32px; border-bottom: 1px solid var(--border); background: var(--bg); position: sticky; top: 0; z-index: 100; backdrop-filter: blur(12px); }
  .nav-logo { font-family: var(--mono); font-size: 18px; font-weight: 700; color: var(--green); letter-spacing: -1px; display: flex; align-items: center; gap: 8px; }
  .nav-logo span { color: var(--text2); font-weight: 400; }
  .nav-actions { display: flex; gap: 10px; align-items: center; }
  .nav-user { font-size: 13px; color: var(--text2); font-family: var(--mono); }

  /* BUTTONS */
  .btn { padding: 10px 20px; border-radius: var(--radius-sm); font-family: var(--sans); font-size: 14px; font-weight: 500; cursor: pointer; border: none; transition: all 0.15s; }
  .btn-primary { background: var(--green); color: #0a0f0d; }
  .btn-primary:hover { background: #4fffa0; transform: translateY(-1px); }
  .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
  .btn-ghost { background: transparent; color: var(--text2); border: 1px solid var(--border2); }
  .btn-ghost:hover { border-color: var(--green-dim); color: var(--text); }
  .btn-danger { background: transparent; color: var(--red); border: 1px solid rgba(255,77,77,0.3); font-size: 12px; padding: 6px 12px; }
  .btn-danger:hover { background: rgba(255,77,77,0.1); }
  .btn-sm { padding: 7px 14px; font-size: 13px; }
  .btn-icon { padding: 8px; background: var(--surface2); border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--text2); cursor: pointer; font-size: 16px; transition: all 0.15s; }
  .btn-icon:hover { border-color: var(--green-dim); color: var(--green); }

  /* INPUTS */
  .input { width: 100%; padding: 11px 14px; background: var(--surface2); border: 1px solid var(--border2); border-radius: var(--radius-sm); color: var(--text); font-family: var(--sans); font-size: 14px; outline: none; transition: border-color 0.15s; }
  .input:focus { border-color: var(--green-dim); }
  .input::placeholder { color: var(--text3); }
  .input-group { display: flex; flex-direction: column; gap: 6px; }
  .input-label { font-size: 12px; color: var(--text2); font-family: var(--mono); text-transform: uppercase; letter-spacing: 0.5px; }

  /* CARDS */
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; }
  .card-sm { padding: 16px; }
  .card-highlight { border-color: var(--green-dim); background: linear-gradient(135deg, var(--surface) 0%, rgba(45,255,110,0.03) 100%); }

  /* METRIC CARDS */
  .metric-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
  .metric-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; }
  .metric-label { font-size: 11px; color: var(--text3); font-family: var(--mono); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px; }
  .metric-value { font-size: 28px; font-weight: 600; font-family: var(--mono); line-height: 1; margin-bottom: 4px; }
  .metric-unit { font-size: 12px; color: var(--text2); }
  .metric-green { color: var(--green); }
  .metric-amber { color: var(--amber); }
  .metric-red { color: var(--red); }
  .metric-blue { color: var(--blue); }

  /* TAG */
  .tag { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-family: var(--mono); font-weight: 700; }
  .tag-green { background: rgba(45,255,110,0.12); color: var(--green); border: 1px solid rgba(45,255,110,0.2); }
  .tag-amber { background: rgba(255,181,71,0.12); color: var(--amber); border: 1px solid rgba(255,181,71,0.2); }
  .tag-red { background: rgba(255,77,77,0.12); color: var(--red); border: 1px solid rgba(255,77,77,0.2); }

  /* PAGES */
  .page { flex: 1; padding: 32px; max-width: 1100px; margin: 0 auto; width: 100%; }
  .page-sm { max-width: 480px; }
  .page-title { font-size: 28px; font-weight: 600; margin-bottom: 6px; }
  .page-sub { color: var(--text2); font-size: 15px; margin-bottom: 32px; }

  /* AUTH */
  .auth-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; background: var(--bg); }
  .auth-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 40px; width: 100%; max-width: 440px; }
  .auth-logo { font-family: var(--mono); font-size: 24px; font-weight: 700; color: var(--green); margin-bottom: 8px; }
  .auth-tagline { color: var(--text2); font-size: 14px; margin-bottom: 32px; line-height: 1.5; }
  .auth-divider { text-align: center; color: var(--text3); font-size: 13px; margin: 16px 0; }
  .auth-switch { font-size: 13px; color: var(--text2); margin-top: 20px; text-align: center; }
  .auth-switch button { background: none; border: none; color: var(--green); cursor: pointer; font-size: 13px; text-decoration: underline; }
  .auth-error { background: rgba(255,77,77,0.1); border: 1px solid rgba(255,77,77,0.3); border-radius: var(--radius-sm); padding: 10px 14px; font-size: 13px; color: var(--red); margin-bottom: 16px; }

  /* DASHBOARD */
  .dash-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .dash-full { grid-column: 1 / -1; }
  .section-title { font-size: 13px; color: var(--text2); font-family: var(--mono); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 16px; }

  /* STEPS TABLE */
  .steps-table { display: flex; flex-direction: column; gap: 8px; }
  .step-row { display: grid; grid-template-columns: 28px 1fr 120px 120px 100px 36px; gap: 8px; align-items: center; background: var(--surface2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 10px 12px; transition: border-color 0.15s; }
  .step-row:hover { border-color: var(--border2); }
  .step-num { font-family: var(--mono); font-size: 12px; color: var(--text3); font-weight: 700; }
  .step-header { display: grid; grid-template-columns: 28px 1fr 120px 120px 100px 36px; gap: 8px; padding: 0 12px 8px; }
  .step-header span { font-size: 11px; color: var(--text3); font-family: var(--mono); text-transform: uppercase; letter-spacing: 0.5px; }
  .step-input { background: var(--surface); border: 1px solid var(--border); border-radius: 6px; color: var(--text); font-family: var(--sans); font-size: 13px; padding: 7px 10px; outline: none; width: 100%; }
  .step-input:focus { border-color: var(--green-dim); }

  /* HISTORY */
  .history-list { display: flex; flex-direction: column; gap: 10px; }
  .history-item { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 18px 20px; cursor: pointer; transition: all 0.15s; display: flex; align-items: center; justify-content: space-between; }
  .history-item:hover { border-color: var(--green-dim); background: linear-gradient(90deg, var(--surface) 0%, var(--green-glow2) 100%); }
  .history-meta { font-size: 12px; color: var(--text3); font-family: var(--mono); margin-top: 4px; }
  .history-metrics { display: flex; gap: 16px; align-items: center; }
  .history-metric { text-align: right; }
  .history-metric-val { font-family: var(--mono); font-size: 16px; font-weight: 700; }
  .history-metric-lbl { font-size: 10px; color: var(--text3); font-family: var(--mono); text-transform: uppercase; }

  /* RESULTS */
  .results-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .results-full { grid-column: 1 / -1; }
  .vsm-table { width: 100%; border-collapse: collapse; font-size: 13px; }
  .vsm-table th { font-family: var(--mono); font-size: 11px; text-transform: uppercase; color: var(--text3); letter-spacing: 0.5px; padding: 8px 12px; border-bottom: 1px solid var(--border); text-align: left; }
  .vsm-table td { padding: 10px 12px; border-bottom: 1px solid var(--border); color: var(--text2); }
  .vsm-table td:first-child { color: var(--text); font-weight: 500; }
  .vsm-table tr:last-child td { border-bottom: none; }
  .vsm-highlight { color: var(--green) !important; font-family: var(--mono); font-weight: 700; }
  .vsm-warn { color: var(--amber) !important; font-family: var(--mono); }

  /* RECS */
  .rec-list { display: flex; flex-direction: column; gap: 10px; }
  .rec-item { display: flex; gap: 12px; align-items: flex-start; background: var(--surface2); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px; }
  .rec-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
  .rec-title { font-size: 14px; font-weight: 500; color: var(--text); margin-bottom: 3px; }
  .rec-desc { font-size: 13px; color: var(--text2); line-height: 1.5; }

  /* AI LOADING */
  .ai-loading { display: flex; align-items: center; gap: 10px; color: var(--text2); font-size: 13px; font-family: var(--mono); padding: 16px; }
  .pulse { width: 8px; height: 8px; background: var(--green); border-radius: 50%; animation: pulse 1.2s ease-in-out infinite; }
  @keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.7); } }

  /* TABS */
  .tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--border); margin-bottom: 28px; }
  .tab { padding: 10px 18px; font-size: 14px; color: var(--text2); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; transition: all 0.15s; background: none; border-top: none; border-left: none; border-right: none; font-family: var(--sans); }
  .tab:hover { color: var(--text); }
  .tab.active { color: var(--green); border-bottom-color: var(--green); }

  /* GAUGE */
  .gauge-wrap { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .gauge-val { font-family: var(--mono); font-size: 22px; font-weight: 700; }
  .gauge-lbl { font-size: 11px; color: var(--text3); font-family: var(--mono); text-transform: uppercase; letter-spacing: 0.5px; }

  /* WASTE BARS */
  .waste-item { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--border); }
  .waste-item:last-child { border-bottom: none; }
  .waste-name { font-size: 13px; color: var(--text2); width: 160px; flex-shrink: 0; }
  .waste-bar-wrap { flex: 1; height: 6px; background: var(--surface2); border-radius: 3px; overflow: hidden; }
  .waste-bar { height: 100%; border-radius: 3px; transition: width 0.8s cubic-bezier(0.4,0,0.2,1); }
  .waste-cost { font-family: var(--mono); font-size: 12px; color: var(--text2); width: 110px; text-align: right; flex-shrink: 0; }

  /* EMPTY */
  .empty { text-align: center; padding: 60px 24px; color: var(--text3); }
  .empty-icon { font-size: 40px; margin-bottom: 12px; }
  .empty-title { font-size: 16px; color: var(--text2); margin-bottom: 8px; }
  .empty-desc { font-size: 14px; line-height: 1.5; max-width: 300px; margin: 0 auto 20px; }

  /* MISC */
  .flex { display: flex; }
  .flex-col { flex-direction: column; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .gap-8 { gap: 8px; }
  .gap-12 { gap: 12px; }
  .gap-16 { gap: 16px; }
  .gap-20 { gap: 20px; }
  .mb-8 { margin-bottom: 8px; }
  .mb-12 { margin-bottom: 12px; }
  .mb-16 { margin-bottom: 16px; }
  .mb-24 { margin-bottom: 24px; }
  .mb-32 { margin-bottom: 32px; }
  .text-sm { font-size: 13px; }
  .text-xs { font-size: 12px; }
  .text-muted { color: var(--text2); }
  .font-mono { font-family: var(--mono); }
  .w-full { width: 100%; }
  .spinner { width: 16px; height: 16px; border: 2px solid var(--border2); border-top-color: var(--green); border-radius: 50%; animation: spin 0.7s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .divider { border: none; border-top: 1px solid var(--border); margin: 24px 0; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  @media (max-width: 700px) {
    .dash-grid, .results-grid, .grid-2 { grid-template-columns: 1fr; }
    .step-row, .step-header { grid-template-columns: 24px 1fr 90px 90px 80px 30px; gap: 6px; }
    .nav { padding: 12px 16px; }
    .page { padding: 20px 16px; }
  }
`;

// ─── STORAGE HELPERS (localStorage — para Vercel/producción) ─────────────────
const store = {
  async get(key) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : null;
    } catch { return null; }
  },
  async set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  },
  async del(key) {
    try { localStorage.removeItem(key); } catch {}
  },
  async list(prefix) {
    try {
      return Object.keys(localStorage).filter(k => k.startsWith(prefix));
    } catch { return []; }
  }
};

// ─── LEAN CALCULATOR ─────────────────────────────────────────────────────────
function calcLean(process, steps) {
  const cycleSum = steps.reduce((s, st) => s + (Number(st.cycle_time) || 0), 0);
  const waitSum  = steps.reduce((s, st) => s + (Number(st.wait_time)  || 0), 0);
  const invSum   = steps.reduce((s, st) => s + (Number(st.inventory)  || 0), 0);

  const leadTime = cycleSum + waitSum;
  const valueAddedPct = leadTime > 0 ? (cycleSum / leadTime) * 100 : 0;
  const taktTime = process.takt_demand > 0 ? process.available_time / process.takt_demand : 0;
  const costPerMin = (Number(process.labor_cost_hour) || 0) / 60;

  // OEE simplificado
  const maxCycle = steps.length > 0 ? Math.max(...steps.map(s => Number(s.cycle_time) || 0)) : 0;
  const availability = leadTime > 0 ? cycleSum / leadTime : 0;
  const performance  = taktTime > 0 && maxCycle > 0 ? Math.min(taktTime / maxCycle, 1) : 0.8;
  const quality      = 0.95;
  const oee = availability * performance * quality * 100;

  // Desperdicios
  const wasteWaiting      = waitSum * costPerMin;
  const wasteInventory    = invSum * costPerMin * 0.5;
  const wasteTransport    = waitSum * 0.2 * costPerMin;
  const wasteOverprocess  = cycleSum * 0.05 * costPerMin;

  const bottleneck = steps.length > 0
    ? steps.reduce((max, s) => (Number(s.cycle_time) > Number(max.cycle_time) ? s : max), steps[0])
    : null;

  return {
    lead_time: Math.round(leadTime * 10) / 10,
    cycle_sum: Math.round(cycleSum * 10) / 10,
    wait_sum: Math.round(waitSum * 10) / 10,
    value_added_pct: Math.round(valueAddedPct * 10) / 10,
    takt_time: Math.round(taktTime * 10) / 10,
    oee: Math.round(oee * 10) / 10,
    waste_waiting_cop: Math.round(wasteWaiting),
    waste_inventory_cop: Math.round(wasteInventory),
    waste_transport_cop: Math.round(wasteTransport),
    waste_overprocess_cop: Math.round(wasteOverprocess),
    total_waste_cop: Math.round(wasteWaiting + wasteInventory + wasteTransport + wasteOverprocess),
    bottleneck: bottleneck?.step_name || "N/A",
    steps_count: steps.length,
  };
}

// ─── AI RECOMMENDATIONS ──────────────────────────────────────────────────────
async function getAIRecommendations(process, steps, metrics) {
  const prompt = `Eres un experto en Lean Manufacturing e Ingeniería Industrial. Analiza estos datos de proceso y da exactamente 4 recomendaciones Lean accionables y específicas en español. Responde SOLO con JSON válido sin markdown, con esta estructura:
{"recommendations":[{"icon":"🔧","title":"título corto","description":"descripción concreta de 1-2 oraciones con el impacto estimado en tiempo o dinero"}]}

Datos del proceso:
- Empresa: ${process.company_name} (sector: ${process.sector})
- Lead time total: ${metrics.lead_time} min (${metrics.value_added_pct}% valor agregado)
- Takt time: ${metrics.takt_time} min | OEE: ${metrics.oee}%
- Cuello de botella: ${metrics.bottleneck} 
- Desperdicio por esperas: $${metrics.waste_waiting_cop.toLocaleString()} COP/día
- Desperdicio inventario: $${metrics.waste_inventory_cop.toLocaleString()} COP/día
- Pasos: ${steps.map(s => `${s.step_name}(ciclo:${s.cycle_time}min, espera:${s.wait_time}min)`).join(", ")}`;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = await res.json();
    const text = data.content?.map(b => b.text || "").join("") || "";
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    return parsed.recommendations || [];
  } catch {
    return [
      { icon: "⚡", title: "Reducir tiempos de espera", description: `Tu proceso tiene ${metrics.value_added_pct}% de valor agregado. Implementa flujo continuo para reducir los ${metrics.wait_sum} min de espera diarios.` },
      { icon: "🏭", title: "Eliminar cuello de botella", description: `El paso "${metrics.bottleneck}" es tu restricción principal. Aplica la teoría de restricciones para aumentar su capacidad.` },
      { icon: "📦", title: "Reducir inventario WIP", description: `Implementa sistema Kanban para limitar el inventario entre procesos y liberar capital de trabajo.` },
      { icon: "📊", title: "Implementar 5S", description: `Con OEE de ${metrics.oee}% hay oportunidad de mejora. Empieza con una campaña 5S para estandarizar el puesto de trabajo.` }
    ];
  }
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function WasteBar({ name, value, max, color }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="waste-item">
      <span className="waste-name">{name}</span>
      <div className="waste-bar-wrap">
        <div className="waste-bar" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="waste-cost">${value.toLocaleString()} COP</span>
    </div>
  );
}

function MetricCard({ label, value, unit, color = "metric-green" }) {
  return (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className={`metric-value ${color}`}>{value}</div>
      {unit && <div className="metric-unit">{unit}</div>}
    </div>
  );
}

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setError(""); setLoading(true);
    try {
      if (mode === "signup") {
        const existing = await store.get(`user:${email}`);
        if (existing) { setError("Este email ya está registrado."); setLoading(false); return; }
        const user = { email, name, password, plan: "none", created: Date.now() };
        await store.set(`user:${email}`, user);
        onLogin(user);
      } else {
        const user = await store.get(`user:${email}`);
        if (!user || user.password !== password) { setError("Email o contraseña incorrectos."); setLoading(false); return; }
        onLogin(user);
      }
    } catch { setError("Ocurrió un error. Intenta de nuevo."); }
    setLoading(false);
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">OptiLean<span>.co</span></div>
        <div className="auth-tagline">
          Analiza tus procesos con Lean Manufacturing.<br />
          Resultados en segundos, sin consultor.
        </div>
        {error && <div className="auth-error">{error}</div>}
        <div className="flex flex-col gap-12">
          {mode === "signup" && (
            <div className="input-group">
              <label className="input-label">Nombre completo</label>
              <input className="input" placeholder="Juan Pérez" value={name} onChange={e => setName(e.target.value)} />
            </div>
          )}
          <div className="input-group">
            <label className="input-label">Email</label>
            <input className="input" type="email" placeholder="tu@empresa.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Contraseña</label>
            <input className="input" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSubmit()} />
          </div>
          <button className="btn btn-primary w-full" onClick={handleSubmit} disabled={loading}>
            {loading ? <span className="flex items-center gap-8" style={{justifyContent:"center"}}><span className="spinner" />{mode === "signup" ? "Creando cuenta..." : "Entrando..."}</span>
              : mode === "signup" ? "Crear cuenta gratis" : "Entrar"}
          </button>
        </div>
        <div className="auth-switch">
          {mode === "login" ? <>¿No tienes cuenta? <button onClick={() => { setMode("signup"); setError(""); }}>Regístrate gratis</button></>
            : <>¿Ya tienes cuenta? <button onClick={() => { setMode("login"); setError(""); }}>Inicia sesión</button></>}
        </div>
      </div>
    </div>
  );
}

// ─── UPLOAD PAGE ──────────────────────────────────────────────────────────────
function UploadPage({ user, onAnalysisDone }) {
  const [company, setCompany] = useState("");
  const [sector, setSector] = useState("");
  const [availableTime, setAvailableTime] = useState(480);
  const [taktDemand, setTaktDemand] = useState("");
  const [laborCost, setLaborCost] = useState("");
  const [steps, setSteps] = useState([{ id: 1, step_name: "", cycle_time: "", wait_time: "", inventory: "" }]);
  const [loading, setLoading] = useState(false);

  function addStep() {
    setSteps(s => [...s, { id: Date.now(), step_name: "", cycle_time: "", wait_time: "", inventory: "" }]);
  }
  function removeStep(id) {
    setSteps(s => s.filter(x => x.id !== id));
  }
  function updateStep(id, field, val) {
    setSteps(s => s.map(x => x.id === id ? { ...x, [field]: val } : x));
  }

  async function handleAnalyze() {
    if (!company || steps.some(s => !s.step_name)) { alert("Completa el nombre de la empresa y todos los pasos."); return; }
    setLoading(true);
    const processData = { company_name: company, sector, available_time: Number(availableTime), takt_demand: Number(taktDemand), labor_cost_hour: Number(laborCost) };
    const metrics = calcLean(processData, steps);
    const recs = await getAIRecommendations(processData, steps, metrics);
    const analysis = {
      id: `analysis:${user.email}:${Date.now()}`,
      user: user.email,
      process: processData,
      steps,
      metrics,
      recommendations: recs,
      created: Date.now(),
    };
    await store.set(analysis.id, analysis);
    setLoading(false);
    onAnalysisDone(analysis);
  }

  return (
    <div className="page">
      <div className="page-title">Nuevo análisis</div>
      <div className="page-sub">Ingresa los datos de tu proceso para obtener tu diagnóstico Lean completo.</div>

      <div className="card mb-24">
        <div className="section-title mb-16">Información general</div>
        <div className="grid-2 mb-12">
          <div className="input-group">
            <label className="input-label">Nombre de la empresa</label>
            <input className="input" placeholder="Ej: Metálicas Bogotá S.A.S" value={company} onChange={e => setCompany(e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Sector</label>
            <input className="input" placeholder="Ej: Manufactura metalmecánica" value={sector} onChange={e => setSector(e.target.value)} />
          </div>
        </div>
        <div className="grid-2">
          <div className="input-group">
            <label className="input-label">Minutos disponibles por día</label>
            <input className="input" type="number" placeholder="480 (8 horas)" value={availableTime} onChange={e => setAvailableTime(e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Unidades demandadas por día</label>
            <input className="input" type="number" placeholder="Ej: 100" value={taktDemand} onChange={e => setTaktDemand(e.target.value)} />
          </div>
        </div>
        <div style={{marginTop:12}}>
          <div className="input-group">
            <label className="input-label">Costo mano de obra por hora (COP)</label>
            <input className="input" type="number" placeholder="Ej: 15000" value={laborCost} onChange={e => setLaborCost(e.target.value)} style={{maxWidth:320}} />
          </div>
        </div>
      </div>

      <div className="card mb-24">
        <div className="flex items-center justify-between mb-16">
          <div className="section-title" style={{marginBottom:0}}>Pasos del proceso</div>
          <button className="btn btn-ghost btn-sm" onClick={addStep}>＋ Agregar paso</button>
        </div>
        <div className="step-header">
          <span>#</span><span>Nombre del paso</span><span>Ciclo (min)</span><span>Espera (min)</span><span>Inventario</span><span></span>
        </div>
        <div className="steps-table">
          {steps.map((step, i) => (
            <div className="step-row" key={step.id}>
              <span className="step-num">{i + 1}</span>
              <input className="step-input" placeholder="Ej: Corte" value={step.step_name} onChange={e => updateStep(step.id, "step_name", e.target.value)} />
              <input className="step-input" type="number" placeholder="0" value={step.cycle_time} onChange={e => updateStep(step.id, "cycle_time", e.target.value)} />
              <input className="step-input" type="number" placeholder="0" value={step.wait_time} onChange={e => updateStep(step.id, "wait_time", e.target.value)} />
              <input className="step-input" type="number" placeholder="0" value={step.inventory} onChange={e => updateStep(step.id, "inventory", e.target.value)} />
              <button className="btn-icon" onClick={() => removeStep(step.id)} title="Eliminar paso">✕</button>
            </div>
          ))}
        </div>
        <div className="text-xs text-muted" style={{marginTop:12, padding:"0 12px"}}>
          Ciclo = tiempo de trabajo activo · Espera = tiempo muerto entre pasos · Inventario = unidades acumuladas
        </div>
      </div>

      <button className="btn btn-primary" onClick={handleAnalyze} disabled={loading} style={{fontSize:15,padding:"13px 32px"}}>
        {loading
          ? <span className="flex items-center gap-8"><span className="spinner" />Analizando con IA...</span>
          : "Analizar proceso →"}
      </button>
    </div>
  );
}

// ─── RESULTS PAGE ─────────────────────────────────────────────────────────────
function ResultsPage({ analysis, onBack, onNew }) {
  const { process, steps, metrics, recommendations } = analysis;
  const [tab, setTab] = useState("resumen");

  const wasteMax = Math.max(metrics.waste_waiting_cop, metrics.waste_inventory_cop, metrics.waste_transport_cop, metrics.waste_overprocess_cop);
  const vaColor = metrics.value_added_pct >= 50 ? "metric-green" : metrics.value_added_pct >= 30 ? "metric-amber" : "metric-red";
  const oeeColor = metrics.oee >= 70 ? "metric-green" : metrics.oee >= 50 ? "metric-amber" : "metric-red";

  const chartData = steps.map(s => ({
    name: s.step_name,
    ciclo: Number(s.cycle_time) || 0,
    espera: Number(s.wait_time) || 0,
  }));

  return (
    <div className="page">
      <div className="flex items-center justify-between mb-24">
        <div>
          <div className="flex items-center gap-12 mb-8">
            <button className="btn btn-ghost btn-sm" onClick={onBack}>← Volver</button>
            <span className="tag tag-green">Análisis completo</span>
          </div>
          <div className="page-title" style={{marginBottom:4}}>{process.company_name}</div>
          <div className="text-muted text-sm">{process.sector} · {new Date(analysis.created).toLocaleDateString("es-CO", {day:"numeric",month:"long",year:"numeric"})}</div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={onNew}>+ Nuevo análisis</button>
      </div>

      <div className="tabs">
        {["resumen","vsm","desperdicios","recomendaciones"].map(t => (
          <button key={t} className={`tab ${tab===t?"active":""}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      {tab === "resumen" && (
        <>
          <div className="metric-grid mb-24">
            <MetricCard label="Lead Time" value={metrics.lead_time} unit="minutos totales" color="metric-blue" />
            <MetricCard label="Valor Agregado" value={`${metrics.value_added_pct}%`} unit="del tiempo total" color={vaColor} />
            <MetricCard label="Takt Time" value={metrics.takt_time || "—"} unit="min por unidad" color="metric-green" />
            <MetricCard label="OEE" value={`${metrics.oee}%`} unit="eficiencia global" color={oeeColor} />
          </div>
          <div className="card">
            <div className="section-title">Tiempo de ciclo vs espera por paso</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} margin={{top:0,right:0,bottom:0,left:0}}>
                <XAxis dataKey="name" tick={{fill:"#7a9b7e",fontSize:12}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill:"#7a9b7e",fontSize:11}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{background:"#111815",border:"1px solid #1e2b20",borderRadius:8,fontSize:13}} labelStyle={{color:"#e8f0e9"}} />
                <Bar dataKey="ciclo" name="Ciclo (min)" fill="#2dff6e" radius={[4,4,0,0]} />
                <Bar dataKey="espera" name="Espera (min)" fill="#ffb547" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab === "vsm" && (
        <div className="card">
          <div className="section-title">Value Stream Map — tabla de pasos</div>
          <table className="vsm-table">
            <thead>
              <tr>
                <th>#</th><th>Paso</th><th>Ciclo (min)</th><th>Espera (min)</th><th>Inventario</th><th>% VA acum.</th>
              </tr>
            </thead>
            <tbody>
              {steps.map((s, i) => {
                const acumCycle = steps.slice(0, i+1).reduce((sum,x) => sum+(Number(x.cycle_time)||0), 0);
                const acumTotal = steps.slice(0, i+1).reduce((sum,x) => sum+(Number(x.cycle_time)||0)+(Number(x.wait_time)||0), 0);
                const pctAcum = acumTotal > 0 ? Math.round(acumCycle/acumTotal*100) : 0;
                const isBottleneck = s.step_name === metrics.bottleneck;
                return (
                  <tr key={s.id}>
                    <td className="font-mono" style={{color:"var(--text3)"}}>{i+1}</td>
                    <td style={{fontWeight:isBottleneck?600:400}}>
                      {s.step_name} {isBottleneck && <span className="tag tag-amber" style={{marginLeft:6,fontSize:10}}>cuello</span>}
                    </td>
                    <td className="vsm-highlight">{s.cycle_time || 0}</td>
                    <td className={Number(s.wait_time)>5?"vsm-warn":""}>{s.wait_time || 0}</td>
                    <td>{s.inventory || 0}</td>
                    <td className={pctAcum>=50?"vsm-highlight":"vsm-warn"}>{pctAcum}%</td>
                  </tr>
                );
              })}
              <tr style={{background:"var(--surface2)"}}>
                <td colSpan={2} style={{fontWeight:600,color:"var(--text)"}}>TOTAL</td>
                <td className="vsm-highlight font-mono">{metrics.cycle_sum}</td>
                <td className="vsm-warn font-mono">{metrics.wait_sum}</td>
                <td>—</td>
                <td className={`font-mono ${vaColor}`}>{metrics.value_added_pct}%</td>
              </tr>
            </tbody>
          </table>
          <div style={{marginTop:20,padding:"14px 16px",background:"var(--surface2)",borderRadius:"var(--radius-sm)",fontSize:13,color:"var(--text2)",lineHeight:1.6}}>
            <strong style={{color:"var(--text)"}}>Interpretación: </strong>
            Tu proceso tiene <strong style={{color: metrics.value_added_pct>=50?"var(--green)":"var(--amber)"}}>{metrics.value_added_pct}% de valor agregado</strong>. 
            {metrics.value_added_pct < 30 && " Menos del 30% — hay alto potencial de mejora mediante 5S y flujo continuo."}
            {metrics.value_added_pct >= 30 && metrics.value_added_pct < 50 && " Entre 30-50% — nivel típico en manufactura. Apunta a superar el 50% con eliminación de esperas."}
            {metrics.value_added_pct >= 50 && " Más del 50% — buen nivel. Enfócate en el cuello de botella para seguir mejorando."}
          </div>
        </div>
      )}

      {tab === "desperdicios" && (
        <div>
          <div className="metric-grid mb-20">
            <MetricCard label="Desperdicio total/día" value={`$${(metrics.total_waste_cop/1000).toFixed(0)}K`} unit="COP por día" color="metric-red" />
            <MetricCard label="Desperdicio/mes" value={`$${(metrics.total_waste_cop*22/1000000).toFixed(1)}M`} unit="COP (22 días háb.)" color="metric-amber" />
          </div>
          <div className="card">
            <div className="section-title">Costos de los 8 desperdicios (Muda)</div>
            <WasteBar name="⏳ Esperas" value={metrics.waste_waiting_cop} max={wasteMax} color="var(--amber)" />
            <WasteBar name="📦 Inventario WIP" value={metrics.waste_inventory_cop} max={wasteMax} color="var(--red)" />
            <WasteBar name="🚚 Transporte" value={metrics.waste_transport_cop} max={wasteMax} color="var(--blue)" />
            <WasteBar name="⚙️ Sobreproceso" value={metrics.waste_overprocess_cop} max={wasteMax} color="#a78bfa" />
          </div>
        </div>
      )}

      {tab === "recomendaciones" && (
        <div>
          {recommendations.length === 0
            ? <div className="ai-loading"><div className="pulse"/> Generando recomendaciones con IA...</div>
            : <div className="rec-list">
                {recommendations.map((r, i) => (
                  <div className="rec-item" key={i}>
                    <span className="rec-icon">{r.icon}</span>
                    <div>
                      <div className="rec-title">{r.title}</div>
                      <div className="rec-desc">{r.description}</div>
                    </div>
                  </div>
                ))}
              </div>
          }
        </div>
      )}
    </div>
  );
}

// ─── HISTORY PAGE ─────────────────────────────────────────────────────────────
function HistoryPage({ user, onSelectAnalysis, onNew }) {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const keys = await store.list(`analysis:${user.email}:`);
      const items = await Promise.all(keys.map(k => store.get(k)));
      setAnalyses(items.filter(Boolean).sort((a, b) => b.created - a.created));
      setLoading(false);
    })();
  }, [user.email]);

  async function deleteAnalysis(e, id) {
    e.stopPropagation();
    await store.del(id);
    setAnalyses(a => a.filter(x => x.id !== id));
  }

  if (loading) return <div className="page"><div className="ai-loading"><div className="pulse"/>Cargando historial...</div></div>;

  return (
    <div className="page">
      <div className="flex items-center justify-between mb-8">
        <div className="page-title">Mis análisis</div>
        <button className="btn btn-primary btn-sm" onClick={onNew}>+ Nuevo análisis</button>
      </div>
      <div className="page-sub">Historial de todos tus diagnósticos Lean guardados.</div>

      {analyses.length === 0
        ? <div className="empty">
            <div className="empty-icon">📊</div>
            <div className="empty-title">Sin análisis todavía</div>
            <div className="empty-desc">Crea tu primer diagnóstico Lean para una empresa y aparecerá aquí.</div>
            <button className="btn btn-primary" onClick={onNew}>Crear primer análisis</button>
          </div>
        : <div className="history-list">
            {analyses.map(a => (
              <div className="history-item" key={a.id} onClick={() => onSelectAnalysis(a)}>
                <div>
                  <div style={{fontWeight:500,marginBottom:3}}>{a.process.company_name}</div>
                  <div className="history-meta">{a.process.sector} · {new Date(a.created).toLocaleDateString("es-CO",{day:"numeric",month:"short",year:"numeric"})}</div>
                </div>
                <div className="flex items-center gap-16">
                  <div className="history-metrics">
                    <div className="history-metric">
                      <div className="history-metric-val" style={{color:"var(--blue)"}}>{a.metrics.lead_time}<span style={{fontSize:11,color:"var(--text3)"}}> min</span></div>
                      <div className="history-metric-lbl">Lead Time</div>
                    </div>
                    <div className="history-metric">
                      <div className="history-metric-val" style={{color: a.metrics.value_added_pct>=50?"var(--green)":a.metrics.value_added_pct>=30?"var(--amber)":"var(--red)"}}>{a.metrics.value_added_pct}%</div>
                      <div className="history-metric-lbl">Valor Agreg.</div>
                    </div>
                    <div className="history-metric">
                      <div className="history-metric-val" style={{color:"var(--amber)"}}>${(a.metrics.total_waste_cop/1000).toFixed(0)}K</div>
                      <div className="history-metric-lbl">Desperd./día</div>
                    </div>
                  </div>
                  <button className="btn-danger btn" onClick={(e) => deleteAnalysis(e, a.id)}>Eliminar</button>
                </div>
              </div>
            ))}
          </div>
      }
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("history");
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    store.get("session").then(s => {
      if (s) setUser(s);
      setAuthChecked(true);
    });
  }, []);

  async function handleLogin(u) {
    await store.set("session", u);
    setUser(u);
    setPage("history");
  }

  async function handleLogout() {
    await store.del("session");
    setUser(null);
    setPage("history");
    setCurrentAnalysis(null);
  }

  function handleAnalysisDone(analysis) {
    setCurrentAnalysis(analysis);
    setPage("results");
  }

  function handleSelectAnalysis(analysis) {
    setCurrentAnalysis(analysis);
    setPage("results");
  }

  if (!authChecked) return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)"}}>
      <div className="ai-loading"><div className="pulse"/>Cargando OptiLean...</div>
    </div>
  );

  if (!user) return <AuthPage onLogin={handleLogin} />;

  return (
    <div className="app">
      <style>{CSS}</style>
      <nav className="nav">
        <div className="nav-logo">OptiLean<span>.co</span></div>
        <div className="nav-actions">
          <button className={`tab ${page==="history"?"active":""}`} style={{border:"none",background:"none",cursor:"pointer",fontSize:14,fontFamily:"var(--sans)"}} onClick={() => setPage("history")}>Mis análisis</button>
          <button className={`tab ${page==="upload"?"active":""}`} style={{border:"none",background:"none",cursor:"pointer",fontSize:14,fontFamily:"var(--sans)"}} onClick={() => setPage("upload")}>+ Nuevo</button>
          <span className="nav-user">{user.name || user.email}</span>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Salir</button>
        </div>
      </nav>

      {page === "history" && <HistoryPage user={user} onSelectAnalysis={handleSelectAnalysis} onNew={() => setPage("upload")} />}
      {page === "upload" && <UploadPage user={user} onAnalysisDone={handleAnalysisDone} />}
      {page === "results" && currentAnalysis && (
        <ResultsPage analysis={currentAnalysis} onBack={() => setPage("history")} onNew={() => setPage("upload")} />
      )}
    </div>
  );
}
