import { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart, ReferenceLine, CartesianGrid, BarChart, Bar, Cell, PieChart, Pie, Legend } from "recharts";

const COLORS = {
  bg: "#0a0e17",
  card: "#111827",
  cardBorder: "#1e293b",
  accent: "#22d3ee",
  accentDim: "rgba(34,211,238,0.15)",
  green: "#10b981",
  greenDim: "rgba(16,185,129,0.15)",
  red: "#ef4444",
  redDim: "rgba(239,68,68,0.15)",
  amber: "#f59e0b",
  amberDim: "rgba(245,158,11,0.15)",
  purple: "#a78bfa",
  purpleDim: "rgba(167,139,250,0.15)",
  text: "#e2e8f0",
  textDim: "#64748b",
  textMuted: "#475569",
  white: "#f8fafc",
};

// Historical data (monthly closes extracted from the dataset)
const qqqMonthly = [
  { date: "Feb 24", close: 439 },
  { date: "Apr 24", close: 424.59 },
  { date: "Jun 24", close: 479.11 },
  { date: "Aug 24", close: 476.27 },
  { date: "Oct 24", close: 483.85 },
  { date: "Dec 24", close: 511.23 },
  { date: "Feb 25", close: 508.17 },
  { date: "Apr 25", close: 475.47 },
  { date: "Jun 25", close: 551.64 },
  { date: "Aug 25", close: 570.4 },
  { date: "Oct 25", close: 629.07 },
  { date: "Dec 25", close: 614.31 },
  { date: "Feb 5", close: 597 },
];

const spyMonthly = [
  { date: "Feb 24", close: 508.08 },
  { date: "Apr 24", close: 501.98 },
  { date: "Jun 24", close: 544.22 },
  { date: "Aug 24", close: 563.68 },
  { date: "Oct 24", close: 568.64 },
  { date: "Dec 24", close: 586.08 },
  { date: "Feb 25", close: 594.18 },
  { date: "Apr 25", close: 554.54 },
  { date: "Jun 25", close: 617.85 },
  { date: "Aug 25", close: 645.05 },
  { date: "Oct 25", close: 682.06 },
  { date: "Dec 25", close: 681.92 },
  { date: "Feb 5", close: 678 },
];

// QQQ daily data for last 3 months
const qqqRecent = [
  { d: "Nov 3", c: 632 }, { d: "Nov 7", c: 610 }, { d: "Nov 14", c: 609 },
  { d: "Nov 20", c: 586 }, { d: "Nov 25", c: 609 }, { d: "Nov 28", c: 619 },
  { d: "Dec 5", c: 625 }, { d: "Dec 11", c: 626 }, { d: "Dec 17", c: 600 },
  { d: "Dec 22", c: 619 }, { d: "Dec 31", c: 614 },
  { d: "Jan 6", c: 623 }, { d: "Jan 9", c: 627 }, { d: "Jan 14", c: 620 },
  { d: "Jan 20", c: 608 }, { d: "Jan 27", c: 631 }, { d: "Jan 30", c: 622 },
  { d: "Feb 2", c: 626 }, { d: "Feb 4", c: 606 }, { d: "Feb 5", c: 597 },
];

const spyRecent = [
  { d: "Nov 3", c: 683 }, { d: "Nov 7", c: 671 }, { d: "Nov 14", c: 672 },
  { d: "Nov 20", c: 653 }, { d: "Nov 25", c: 675 }, { d: "Nov 28", c: 683 },
  { d: "Dec 5", c: 686 }, { d: "Dec 11", c: 689 }, { d: "Dec 17", c: 671 },
  { d: "Dec 22", c: 685 }, { d: "Dec 31", c: 682 },
  { d: "Jan 6", c: 692 }, { d: "Jan 9", c: 694 }, { d: "Jan 14", c: 690 },
  { d: "Jan 20", c: 678 }, { d: "Jan 27", c: 695 }, { d: "Jan 30", c: 692 },
  { d: "Feb 2", c: 695 }, { d: "Feb 4", c: 686 }, { d: "Feb 5", c: 678 },
];

const earningsData = [
  {
    company: "Apple",
    ticker: "AAPL",
    date: "Jan 30",
    revenue: "$143.8B",
    revGrowth: "+16%",
    eps: "$2.84",
    epsGrowth: "+19%",
    surprise: "Beat",
    color: COLORS.green,
    highlights: ["Record revenue quarter", "iPhone demand 'extraordinary'", "48.2% gross margin", "Guided 13-16% Q2 growth"],
    capex: "N/A",
    reaction: "Flat",
  },
  {
    company: "Amazon",
    ticker: "AMZN",
    date: "Feb 5",
    revenue: "$213.4B",
    revGrowth: "+12%",
    eps: "$1.95",
    epsGrowth: "+20%",
    surprise: "Mixed",
    color: COLORS.amber,
    highlights: ["AWS grew 24% (fastest in 13 Qtrs)", "$200B capex guidance shocked", "EPS missed by $0.02", "16K job cuts announced"],
    capex: "$200B",
    reaction: "-10% AH",
  },
  {
    company: "Alphabet",
    ticker: "GOOGL",
    date: "Feb 4",
    revenue: "$113.8B",
    revGrowth: "+18%",
    eps: "$2.82",
    epsGrowth: "+31%",
    surprise: "Beat",
    color: COLORS.green,
    highlights: ["Cloud grew 48% to $17.7B", "$175-185B capex for 2026", "Gemini 3 launch momentum", "YouTube missed estimates"],
    capex: "$175-185B",
    reaction: "-3% AH",
  },
  {
    company: "Meta",
    ticker: "META",
    date: "Jan 29",
    revenue: "$48.4B",
    revGrowth: "+21%",
    eps: "$8.02",
    epsGrowth: "+37%",
    surprise: "Beat",
    color: COLORS.green,
    highlights: ["Strong ad revenue growth", "Upbeat Q1 guidance", "CapEx $115-135B for 2026", "Reality Labs losses widened"],
    capex: "$115-135B",
    reaction: "+5%",
  },
  {
    company: "Microsoft",
    ticker: "MSFT",
    date: "Jan 28",
    revenue: "$69.6B",
    revGrowth: "+12%",
    eps: "$3.23",
    epsGrowth: "+10%",
    surprise: "Miss",
    color: COLORS.red,
    highlights: ["Azure growth decelerated", "Cloud capacity constraints", "Guidance disappointed", "Worst year since 2020"],
    capex: "$64B",
    reaction: "-10%",
  },
];

const capexData = [
  { name: "Amazon", value: 200, fill: "#ff9900" },
  { name: "Alphabet", value: 180, fill: "#4285f4" },
  { name: "Meta", value: 125, fill: "#0668e1" },
  { name: "Microsoft", value: 64, fill: "#00a4ef" },
];

const macroFactors = [
  { factor: "Fed Rate", value: "3.50-3.75%", status: "neutral", detail: "Held Jan 28. No cut expected until June+" },
  { factor: "Inflation (CPI)", value: "~2.7%", status: "warning", detail: "Above 2% target. Tariffs adding pressure" },
  { factor: "Unemployment", value: "4.4%", status: "neutral", detail: "Stabilizing. Low hiring, low firing" },
  { factor: "GDP Growth", value: "~2.0%", status: "positive", detail: "Solid expansion. Q3 was 4.3% (inventory boost)" },
  { factor: "Tariff Rate", value: "Double digits", status: "warning", detail: "82% burden on US companies/consumers" },
  { factor: "Fed Chair", value: "Transition", status: "warning", detail: "Powell exits May. Warsh nominated" },
];

const AnimatedNumber = ({ value, prefix = "", suffix = "", duration = 1200 }) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const num = parseFloat(String(value).replace(/[^0-9.-]/g, ""));
    if (isNaN(num)) return;
    let start = 0;
    const step = (ts) => {
      if (!start) start = ts;
      const pct = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      setDisplay(num * eased);
      if (pct < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value, duration]);
  const num = parseFloat(String(value).replace(/[^0-9.-]/g, ""));
  const decimals = String(value).includes(".") ? (String(value).split(".")[1]?.length || 2) : 0;
  return <span>{prefix}{display.toFixed(Math.min(decimals, 2))}{suffix}</span>;
};

const StatusDot = ({ status }) => {
  const c = status === "positive" ? COLORS.green : status === "warning" ? COLORS.amber : COLORS.accent;
  return (
    <span style={{
      display: "inline-block", width: 8, height: 8, borderRadius: "50%",
      backgroundColor: c, boxShadow: `0 0 8px ${c}`, marginRight: 8,
    }} />
  );
};

const Card = ({ children, style, className = "" }) => (
  <div className={className} style={{
    background: COLORS.card,
    border: `1px solid ${COLORS.cardBorder}`,
    borderRadius: 16,
    padding: 24,
    ...style,
  }}>
    {children}
  </div>
);

const SectionTitle = ({ children, icon }) => (
  <h2 style={{
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 22,
    fontWeight: 700,
    color: COLORS.white,
    marginBottom: 20,
    display: "flex",
    alignItems: "center",
    gap: 10,
    letterSpacing: "-0.02em",
  }}>
    <span style={{ fontSize: 20 }}>{icon}</span>
    {children}
  </h2>
);

const Badge = ({ children, color = COLORS.accent }) => (
  <span style={{
    display: "inline-block",
    padding: "3px 10px",
    borderRadius: 6,
    fontSize: 11,
    fontWeight: 700,
    fontFamily: "'JetBrains Mono', monospace",
    background: color === COLORS.green ? COLORS.greenDim : color === COLORS.red ? COLORS.redDim : COLORS.amberDim,
    color,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  }}>
    {children}
  </span>
);

const PredictionBar = ({ label, current, low, high, color }) => {
  const range = high - low;
  const pos = ((current - low) / range) * 100;
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ color: COLORS.textDim, fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
        <span style={{ color: COLORS.white, fontSize: 13, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>${current}</span>
      </div>
      <div style={{ position: "relative", height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "visible" }}>
        <div style={{
          position: "absolute", left: 0, top: 0, height: "100%",
          width: `${pos}%`, borderRadius: 4,
          background: `linear-gradient(90deg, ${color}44, ${color})`,
        }} />
        <div style={{
          position: "absolute", top: -4, left: `${pos}%`, transform: "translateX(-50%)",
          width: 16, height: 16, borderRadius: "50%",
          background: color, border: `2px solid ${COLORS.bg}`,
          boxShadow: `0 0 12px ${color}88`,
        }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>${low}</span>
        <span style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>${high}</span>
      </div>
    </div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "rgba(17,24,39,0.95)", border: `1px solid ${COLORS.cardBorder}`,
        borderRadius: 10, padding: "10px 14px", backdropFilter: "blur(8px)",
      }}>
        <p style={{ color: COLORS.textDim, fontSize: 11, margin: 0, fontFamily: "'JetBrains Mono', monospace" }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontSize: 14, margin: "4px 0 0", fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>
            ${p.value?.toFixed?.(2) || p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [hoveredEarning, setHoveredEarning] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <div style={{
      background: COLORS.bg,
      minHeight: "100vh",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      color: COLORS.text,
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.cardBorder}; border-radius: 3px; }
        
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(34,211,238,0.1); } 50% { box-shadow: 0 0 40px rgba(34,211,238,0.2); } }
        
        .fade-up { animation: fadeUp 0.6s ease-out both; }
        .card-hover { transition: all 0.3s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,0.3); border-color: ${COLORS.textMuted} !important; }
        .tab-btn { cursor: pointer; padding: 8px 20px; border-radius: 10px; border: 1px solid transparent; background: transparent; color: ${COLORS.textDim}; font-size: 13px; font-weight: 600; font-family: 'DM Sans', sans-serif; transition: all 0.25s; }
        .tab-btn:hover { color: ${COLORS.text}; background: rgba(255,255,255,0.04); }
        .tab-btn.active { background: rgba(34,211,238,0.1); color: ${COLORS.accent}; border-color: rgba(34,211,238,0.3); }
        .earning-row { transition: all 0.2s; cursor: pointer; border-radius: 12px; }
        .earning-row:hover { background: rgba(255,255,255,0.03); }
      `}</style>

      {/* Background grid */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, opacity: 0.03,
        backgroundImage: `linear-gradient(${COLORS.accent} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.accent} 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      {/* Gradient orbs */}
      <div style={{ position: "fixed", top: -200, right: -200, width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)`, zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: -200, left: -100, width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)`, zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <header style={{
          padding: "32px 0 24px",
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(-10px)",
          transition: "all 0.6s ease",
        }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.purple})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: 800, color: COLORS.bg,
                  fontFamily: "'Playfair Display', serif",
                }}>M</div>
                <h1 style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 28,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  background: `linear-gradient(135deg, ${COLORS.white}, ${COLORS.accent})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>Market Pulse</h1>
              </div>
              <p style={{ color: COLORS.textDim, fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>
                QQQ & SPY Analysis · Feb 5, 2026 · End-of-Month Outlook
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ animation: "pulse 2s infinite", width: 8, height: 8, borderRadius: "50%", background: COLORS.green, display: "inline-block" }} />
              <span style={{ color: COLORS.textDim, fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>Live Data</span>
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav style={{ display: "flex", gap: 6, marginBottom: 28, overflowX: "auto", paddingBottom: 4 }}>
          {[
            { id: "overview", label: "Overview" },
            { id: "earnings", label: "Earnings" },
            { id: "macro", label: "Macro & Fed" },
            { id: "prediction", label: "Prediction" },
          ].map((t) => (
            <button key={t.id} className={`tab-btn ${activeTab === t.id ? "active" : ""}`} onClick={() => setActiveTab(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>

        {/* ===== OVERVIEW TAB ===== */}
        {activeTab === "overview" && (
          <div className="fade-up">
            {/* KPI Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
              {[
                { label: "QQQ", value: "$597.03", change: "-2.8% YTD", changeColor: COLORS.red, sub: "ATH: $637" },
                { label: "SPY", value: "$677.62", change: "-0.6% YTD", changeColor: COLORS.red, sub: "ATH: $697" },
                { label: "Fed Rate", value: "3.50-3.75%", change: "Held", changeColor: COLORS.amber, sub: "Next cut: Jun+" },
                { label: "CPI Inflation", value: "2.7%", change: "Above target", changeColor: COLORS.amber, sub: "Target: 2.0%" },
                { label: "VIX / Sentiment", value: "Elevated", change: "Capex fear", changeColor: COLORS.red, sub: "Mag7 selloff" },
              ].map((kpi, i) => (
                <Card key={i} className="card-hover" style={{
                  animationDelay: `${i * 0.08}s`,
                  animation: "fadeUp 0.5s ease-out both",
                }}>
                  <p style={{ color: COLORS.textDim, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{kpi.label}</p>
                  <p style={{ fontSize: 22, fontWeight: 700, color: COLORS.white, fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 }}>{kpi.value}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: kpi.changeColor }}>{kpi.change}</span>
                    <span style={{ fontSize: 11, color: COLORS.textMuted }}>{kpi.sub}</span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
              <Card>
                <SectionTitle icon="📈">QQQ — 3 Month Trend</SectionTitle>
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={qqqRecent}>
                    <defs>
                      <linearGradient id="qqqGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={COLORS.accent} stopOpacity={0.3} />
                        <stop offset="100%" stopColor={COLORS.accent} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="d" tick={{ fill: COLORS.textMuted, fontSize: 10, fontFamily: "'JetBrains Mono'" }} axisLine={false} tickLine={false} />
                    <YAxis domain={["dataMin - 10", "dataMax + 10"]} tick={{ fill: COLORS.textMuted, fontSize: 10, fontFamily: "'JetBrains Mono'" }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <ReferenceLine y={637} stroke={COLORS.accent} strokeDasharray="4 4" strokeOpacity={0.4} label={{ value: "ATH $637", position: "right", fill: COLORS.textDim, fontSize: 10 }} />
                    <Area type="monotone" dataKey="c" stroke={COLORS.accent} strokeWidth={2.5} fill="url(#qqqGrad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <SectionTitle icon="📊">SPY — 3 Month Trend</SectionTitle>
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={spyRecent}>
                    <defs>
                      <linearGradient id="spyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={COLORS.purple} stopOpacity={0.3} />
                        <stop offset="100%" stopColor={COLORS.purple} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="d" tick={{ fill: COLORS.textMuted, fontSize: 10, fontFamily: "'JetBrains Mono'" }} axisLine={false} tickLine={false} />
                    <YAxis domain={["dataMin - 10", "dataMax + 10"]} tick={{ fill: COLORS.textMuted, fontSize: 10, fontFamily: "'JetBrains Mono'" }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <ReferenceLine y={697} stroke={COLORS.purple} strokeDasharray="4 4" strokeOpacity={0.4} label={{ value: "ATH $697", position: "right", fill: COLORS.textDim, fontSize: 10 }} />
                    <Area type="monotone" dataKey="c" stroke={COLORS.purple} strokeWidth={2.5} fill="url(#spyGrad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* 1-Year Performance Comparison */}
            <Card style={{ marginBottom: 28 }}>
              <SectionTitle icon="📉">12-Month Performance (Monthly Closes)</SectionTitle>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={qqqMonthly.map((q, i) => ({ date: q.date, QQQ: q.close, SPY: spyMonthly[i]?.close }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="date" tick={{ fill: COLORS.textMuted, fontSize: 10, fontFamily: "'JetBrains Mono'" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: COLORS.textMuted, fontSize: 10, fontFamily: "'JetBrains Mono'" }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12, fontFamily: "'JetBrains Mono'" }} />
                  <Line type="monotone" dataKey="QQQ" stroke={COLORS.accent} strokeWidth={2.5} dot={{ fill: COLORS.accent, r: 3 }} />
                  <Line type="monotone" dataKey="SPY" stroke={COLORS.purple} strokeWidth={2.5} dot={{ fill: COLORS.purple, r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Quick Headlines */}
            <Card>
              <SectionTitle icon="⚡">This Week's Market Movers</SectionTitle>
              <div style={{ display: "grid", gap: 12 }}>
                {[
                  { text: "Amazon drops 10% after-hours on $200B capex bomb", badge: "AMZN", badgeColor: COLORS.red },
                  { text: "Alphabet beats but $180B AI spending plan rattles market", badge: "GOOGL", badgeColor: COLORS.amber },
                  { text: "Apple smashes records — $143.8B revenue, iPhone demand 'extraordinary'", badge: "AAPL", badgeColor: COLORS.green },
                  { text: "Fed holds rates at 3.50-3.75%, no cut expected until June", badge: "FED", badgeColor: COLORS.accent },
                  { text: "Big Tech collective AI capex for 2026 exceeds $500B", badge: "AI", badgeColor: COLORS.purple },
                ].map((item, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 16px", borderRadius: 10,
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid rgba(255,255,255,0.04)`,
                    animation: `slideIn 0.4s ease-out ${i * 0.1}s both`,
                  }}>
                    <Badge color={item.badgeColor}>{item.badge}</Badge>
                    <span style={{ fontSize: 13, color: COLORS.text, lineHeight: 1.4 }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ===== EARNINGS TAB ===== */}
        {activeTab === "earnings" && (
          <div className="fade-up">
            <div style={{ display: "grid", gap: 16, marginBottom: 28 }}>
              {earningsData.map((e, i) => (
                <Card key={i} className="earning-row card-hover" style={{
                  animation: `fadeUp 0.5s ease-out ${i * 0.08}s both`,
                  borderLeft: `3px solid ${e.color}`,
                }}
                  onMouseEnter={() => setHoveredEarning(i)}
                  onMouseLeave={() => setHoveredEarning(null)}
                >
                  <div style={{ display: "grid", gridTemplateColumns: "200px 1fr auto", gap: 20, alignItems: "start" }}>
                    {/* Company Info */}
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                        <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.white, fontFamily: "'Playfair Display', serif" }}>{e.company}</span>
                        <Badge color={e.color}>{e.surprise}</Badge>
                      </div>
                      <p style={{ color: COLORS.textDim, fontSize: 12, fontFamily: "'JetBrains Mono', monospace" }}>{e.ticker} · {e.date}</p>
                      <p style={{ color: e.reaction.includes("-") ? COLORS.red : e.reaction.includes("+") ? COLORS.green : COLORS.textDim, fontSize: 13, fontWeight: 600, marginTop: 6, fontFamily: "'JetBrains Mono', monospace" }}>
                        Market Reaction: {e.reaction}
                      </p>
                    </div>

                    {/* Metrics */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                      {[
                        { label: "Revenue", val: e.revenue, growth: e.revGrowth },
                        { label: "EPS", val: e.eps, growth: e.epsGrowth },
                        { label: "2026 CapEx", val: e.capex, growth: "" },
                        { label: "Rev Growth", val: e.revGrowth, growth: "" },
                      ].map((m, j) => (
                        <div key={j}>
                          <p style={{ color: COLORS.textMuted, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{m.label}</p>
                          <p style={{ color: COLORS.white, fontSize: 16, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{m.val}</p>
                          {m.growth && <p style={{ color: COLORS.green, fontSize: 11, fontWeight: 600 }}>{m.growth}</p>}
                        </div>
                      ))}
                    </div>

                    {/* Highlights */}
                    <div style={{ minWidth: 240 }}>
                      {e.highlights.map((h, j) => (
                        <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 4 }}>
                          <span style={{ color: e.color, fontSize: 8, marginTop: 5 }}>●</span>
                          <span style={{ color: COLORS.textDim, fontSize: 12, lineHeight: 1.5 }}>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* AI CapEx War Chart */}
            <Card>
              <SectionTitle icon="🏗️">2026 AI CapEx Arms Race (Billions $)</SectionTitle>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={capexData} layout="vertical" barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: COLORS.textMuted, fontSize: 11, fontFamily: "'JetBrains Mono'" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}B`} />
                  <YAxis type="category" dataKey="name" tick={{ fill: COLORS.text, fontSize: 13, fontWeight: 600 }} axisLine={false} tickLine={false} width={90} />
                  <Tooltip content={({ active, payload }) => active && payload?.length ? (
                    <div style={{ background: "rgba(17,24,39,0.95)", border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: "8px 14px" }}>
                      <p style={{ color: COLORS.white, fontSize: 14, fontWeight: 700, fontFamily: "'JetBrains Mono'" }}>${payload[0].value}B</p>
                    </div>
                  ) : null} />
                  <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={28}>
                    {capexData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <p style={{ textAlign: "center", color: COLORS.textDim, fontSize: 12, marginTop: 12, fontFamily: "'JetBrains Mono', monospace" }}>
                Total Mag4 AI CapEx: ~$569B · Investor concern: ROI timeline unclear
              </p>
            </Card>
          </div>
        )}

        {/* ===== MACRO TAB ===== */}
        {activeTab === "macro" && (
          <div className="fade-up">
            {/* Macro Indicators Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 16, marginBottom: 28 }}>
              {macroFactors.map((m, i) => (
                <Card key={i} className="card-hover" style={{
                  animation: `fadeUp 0.4s ease-out ${i * 0.08}s both`,
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
                        <StatusDot status={m.status} />
                        <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.white }}>{m.factor}</span>
                      </div>
                      <p style={{ fontSize: 24, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: COLORS.white, marginBottom: 6 }}>{m.value}</p>
                      <p style={{ fontSize: 12, color: COLORS.textDim, lineHeight: 1.5 }}>{m.detail}</p>
                    </div>
                    <Badge color={m.status === "positive" ? COLORS.green : m.status === "warning" ? COLORS.amber : COLORS.accent}>
                      {m.status}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>

            {/* Fed Timeline */}
            <Card style={{ marginBottom: 28 }}>
              <SectionTitle icon="🏛️">Fed Policy Timeline 2026</SectionTitle>
              <div style={{ position: "relative", paddingLeft: 24 }}>
                <div style={{
                  position: "absolute", left: 7, top: 8, bottom: 8, width: 2,
                  background: `linear-gradient(to bottom, ${COLORS.accent}, ${COLORS.purple})`,
                }} />
                {[
                  { date: "Jan 28", event: "Held rates at 3.50-3.75%", detail: "Removed labor market risk language. 2 dissents favored a cut.", active: true },
                  { date: "Mar 18-19", event: "Next FOMC Meeting", detail: "No cut expected. Markets pricing 0% probability." },
                  { date: "May 15", event: "Powell's Term Expires", detail: "Kevin Warsh nominated as successor. Senate confirmation pending." },
                  { date: "Jun 17-18", event: "Earliest Expected Cut", detail: "Markets pricing ~40% chance of 25bps cut. Data dependent." },
                  { date: "H2 2026", event: "1-2 Additional Cuts", detail: "Bankrate projects total 75bps of cuts in 2026. New chair may lean dovish." },
                ].map((item, i) => (
                  <div key={i} style={{
                    display: "flex", gap: 16, marginBottom: 24, position: "relative",
                    animation: `slideIn 0.5s ease-out ${i * 0.12}s both`,
                  }}>
                    <div style={{
                      width: 16, height: 16, borderRadius: "50%", flexShrink: 0,
                      background: item.active ? COLORS.accent : COLORS.cardBorder,
                      border: `3px solid ${COLORS.bg}`,
                      boxShadow: item.active ? `0 0 12px ${COLORS.accent}` : "none",
                      marginTop: 2,
                    }} />
                    <div>
                      <p style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: item.active ? COLORS.accent : COLORS.textDim, fontWeight: 600, marginBottom: 2 }}>{item.date}</p>
                      <p style={{ fontSize: 15, fontWeight: 600, color: COLORS.white, marginBottom: 4 }}>{item.event}</p>
                      <p style={{ fontSize: 12, color: COLORS.textDim, lineHeight: 1.5 }}>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Risk Factors */}
            <Card>
              <SectionTitle icon="⚠️">Key Risks & Headwinds</SectionTitle>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { title: "Tariff Drag", severity: "High", desc: "Double-digit tariff rates. ISM manufacturing contracted 9 months. 82% burden on US." },
                  { title: "Inflation Sticky", severity: "Medium", desc: "CPI at 2.7%. PPI core at 3.5%. Tariff passthrough ongoing." },
                  { title: "AI CapEx Bubble?", severity: "High", desc: "$500B+ Big Tech capex. ROI unclear. Microsoft already punished." },
                  { title: "Supreme Court IEEPA", severity: "Medium", desc: "Pending ruling on tariff legality could trigger major volatility." },
                  { title: "Fed Chair Transition", severity: "Low-Med", desc: "Warsh nomination. Policy direction unclear. May confirmation." },
                  { title: "Valuations Stretched", severity: "Medium", desc: "Equity risk premium near 0%. CAPE at dot-com levels." },
                ].map((risk, i) => (
                  <div key={i} style={{
                    padding: "14px 16px", borderRadius: 10,
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid rgba(255,255,255,0.05)`,
                    animation: `fadeUp 0.4s ease-out ${i * 0.08}s both`,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.white }}>{risk.title}</span>
                      <Badge color={risk.severity === "High" ? COLORS.red : risk.severity === "Medium" ? COLORS.amber : COLORS.accent}>
                        {risk.severity}
                      </Badge>
                    </div>
                    <p style={{ fontSize: 12, color: COLORS.textDim, lineHeight: 1.5 }}>{risk.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ===== PREDICTION TAB ===== */}
        {activeTab === "prediction" && (
          <div className="fade-up">
            {/* Prediction Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
              <Card className="card-hover" style={{ animation: "glow 3s infinite", borderColor: `${COLORS.accent}33` }}>
                <div style={{ textAlign: "center", marginBottom: 20 }}>
                  <p style={{ color: COLORS.accent, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>QQQ End of February</p>
                  <p style={{ fontSize: 42, fontWeight: 800, fontFamily: "'Playfair Display', serif", color: COLORS.white }}>$580 — $600</p>
                  <Badge color={COLORS.red}>Slightly Bearish</Badge>
                </div>
                <PredictionBar label="Current Position" current={597} low={560} high={640} color={COLORS.accent} />
                <PredictionBar label="Bear Case" current={580} low={560} high={640} color={COLORS.red} />
                <PredictionBar label="Bull Case" current={600} low={560} high={640} color={COLORS.green} />
                <div style={{ borderTop: `1px solid ${COLORS.cardBorder}`, paddingTop: 16, marginTop: 16 }}>
                  <p style={{ fontSize: 12, color: COLORS.textDim, lineHeight: 1.7 }}>
                    <strong style={{ color: COLORS.white }}>Thesis:</strong> Amazon's 10% AH drop + Alphabet capex shock = near-term drag. Apple's strength provides a floor. Expect test of $580 in next 1-2 weeks, then stabilization toward month-end.
                  </p>
                </div>
              </Card>

              <Card className="card-hover" style={{ animation: "glow 3s infinite 1.5s", borderColor: `${COLORS.purple}33` }}>
                <div style={{ textAlign: "center", marginBottom: 20 }}>
                  <p style={{ color: COLORS.purple, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>SPY End of February</p>
                  <p style={{ fontSize: 42, fontWeight: 800, fontFamily: "'Playfair Display', serif", color: COLORS.white }}>$675 — $690</p>
                  <Badge color={COLORS.green}>Neutral / Slight Bull</Badge>
                </div>
                <PredictionBar label="Current Position" current={678} low={660} high={700} color={COLORS.purple} />
                <PredictionBar label="Bear Case" current={675} low={660} high={700} color={COLORS.red} />
                <PredictionBar label="Bull Case" current={690} low={660} high={700} color={COLORS.green} />
                <div style={{ borderTop: `1px solid ${COLORS.cardBorder}`, paddingTop: 16, marginTop: 16 }}>
                  <p style={{ fontSize: 12, color: COLORS.textDim, lineHeight: 1.7 }}>
                    <strong style={{ color: COLORS.white }}>Thesis:</strong> More diversified, less Mag7 exposure. Only 2.8% off ATH. Broader breadth improving. GDP solid at ~2%. May dip to $670-675 post-AMZN, but should hold and close Feb near current levels or slightly higher.
                  </p>
                </div>
              </Card>
            </div>

            {/* Bull vs Bear Case */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 28 }}>
              <Card style={{ borderLeft: `3px solid ${COLORS.green}` }}>
                <SectionTitle icon="🐂">Bull Case</SectionTitle>
                <div style={{ display: "grid", gap: 10 }}>
                  {[
                    "Apple's blowout shows consumer tech demand is healthy",
                    "AWS grew 24% — fastest in 13 quarters, AI demand real",
                    "Earnings growth tracking 13-15% for S&P 500 in 2026",
                    "Goldman expects 2.6% US GDP growth — above consensus",
                    "Fed has room to cut if economy weakens (floor support)",
                    "AI supercycle still early — capex drives future revenue",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <span style={{ color: COLORS.green, fontSize: 14, marginTop: 1 }}>↑</span>
                      <span style={{ fontSize: 13, color: COLORS.text, lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card style={{ borderLeft: `3px solid ${COLORS.red}` }}>
                <SectionTitle icon="🐻">Bear Case</SectionTitle>
                <div style={{ display: "grid", gap: 10 }}>
                  {[
                    "AI capex backlash — $500B+ spending, ROI timeline unclear",
                    "Tariffs still weighing on manufacturing (9-month contraction)",
                    "Inflation sticky near 3% — delays Fed rate cuts",
                    "Equity risk premium near 0% — no margin of safety",
                    "Fed Chair transition creates policy uncertainty",
                    "Supreme Court IEEPA ruling could trigger tariff volatility",
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <span style={{ color: COLORS.red, fontSize: 14, marginTop: 1 }}>↓</span>
                      <span style={{ fontSize: 13, color: COLORS.text, lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Key Dates */}
            <Card>
              <SectionTitle icon="📅">Key Dates Before Feb 28</SectionTitle>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                {[
                  { date: "Feb 6", event: "Amazon market reaction", impact: "High" },
                  { date: "Feb 12", event: "CPI Data Release", impact: "High" },
                  { date: "Feb 13", event: "PPI Data Release", impact: "Medium" },
                  { date: "Feb 14", event: "Retail Sales Data", impact: "Medium" },
                  { date: "Pending", event: "Supreme Court IEEPA", impact: "High" },
                  { date: "Feb 28", event: "PCE Inflation Data", impact: "High" },
                ].map((d, i) => (
                  <div key={i} style={{
                    padding: "14px 16px", borderRadius: 10,
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid rgba(255,255,255,0.05)`,
                    animation: `slideIn 0.4s ease-out ${i * 0.08}s both`,
                  }}>
                    <p style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: COLORS.accent, fontWeight: 600, marginBottom: 4 }}>{d.date}</p>
                    <p style={{ fontSize: 13, fontWeight: 600, color: COLORS.white, marginBottom: 4 }}>{d.event}</p>
                    <Badge color={d.impact === "High" ? COLORS.red : COLORS.amber}>{d.impact} Impact</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Footer */}
        <footer style={{
          padding: "32px 0 24px",
          textAlign: "center",
          borderTop: `1px solid ${COLORS.cardBorder}`,
          marginTop: 40,
        }}>
          <p style={{ color: COLORS.textMuted, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.8 }}>
            Analysis based on Polygon historical data, web search results, and macro research · Feb 5, 2026<br />
            This is analysis, not investment advice. Markets can move unpredictably.
          </p>
        </footer>
      </div>
    </div>
  );
}
