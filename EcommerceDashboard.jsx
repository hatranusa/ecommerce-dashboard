import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  AreaChart, Area, ScatterChart, Scatter, ComposedChart
} from "recharts";

// ─── Data ────────────────────────────────────────────────────────────────────
const MONTHLY = [{"month":"2023-01","revenue":286491,"orders":715,"profit":55698},{"month":"2023-02","revenue":253971,"orders":580,"profit":49579},{"month":"2023-03","revenue":269087,"orders":648,"profit":54753},{"month":"2023-04","revenue":208667,"orders":573,"profit":43798},{"month":"2023-05","revenue":237290,"orders":633,"profit":45894},{"month":"2023-06","revenue":234097,"orders":620,"profit":47622},{"month":"2023-07","revenue":224420,"orders":628,"profit":43827},{"month":"2023-08","revenue":272804,"orders":636,"profit":51646},{"month":"2023-09","revenue":238899,"orders":632,"profit":43080},{"month":"2023-10","revenue":227353,"orders":613,"profit":45909},{"month":"2023-11","revenue":248414,"orders":612,"profit":47820},{"month":"2023-12","revenue":260935,"orders":687,"profit":52352},{"month":"2024-01","revenue":218509,"orders":627,"profit":42589},{"month":"2024-02","revenue":221953,"orders":599,"profit":42113},{"month":"2024-03","revenue":238327,"orders":650,"profit":45466},{"month":"2024-04","revenue":247201,"orders":583,"profit":46604},{"month":"2024-05","revenue":228825,"orders":619,"profit":44919},{"month":"2024-06","revenue":223085,"orders":618,"profit":45809},{"month":"2024-07","revenue":236290,"orders":631,"profit":47361},{"month":"2024-08","revenue":248992,"orders":604,"profit":47197},{"month":"2024-09","revenue":234382,"orders":631,"profit":46515},{"month":"2024-10","revenue":205510,"orders":598,"profit":38129},{"month":"2024-11","revenue":222466,"orders":610,"profit":44985},{"month":"2024-12","revenue":271723,"orders":684,"profit":51758}];
const CATEGORY = [{"cat":"Books","revenue":195367,"profit":40800,"orders":2163,"rating":4.03},{"cat":"Sports","revenue":661448,"profit":139758,"orders":2439,"rating":4.06},{"cat":"Beauty","revenue":460243,"profit":134401,"orders":2971,"rating":4.06},{"cat":"Fashion","revenue":1323929,"profit":344643,"orders":6092,"rating":4.01},{"cat":"Home & Kitchen","revenue":1768963,"profit":379418,"orders":4194,"rating":4.06},{"cat":"Groceries","revenue":360727,"profit":76057,"orders":5380,"rating":4.06},{"cat":"Electronics","revenue":6320059,"profit":1040688,"orders":4699,"rating":4.05},{"cat":"Toys","revenue":279307,"profit":60151,"orders":2062,"rating":4.06}];
const COUNTRY = [{"country":"Saudi Arabia","revenue":1196810,"orders":2984},{"country":"United States","revenue":1188907,"orders":3047},{"country":"Canada","revenue":1182725,"orders":3099},{"country":"United Kingdom","revenue":1165388,"orders":3083},{"country":"Australia","revenue":1157750,"orders":3001},{"country":"India","revenue":1145311,"orders":2972},{"country":"France","revenue":1117231,"orders":3023},{"country":"UAE","revenue":1109750,"orders":2964},{"country":"Pakistan","revenue":1067444,"orders":2870},{"country":"Germany","revenue":1038727,"orders":2957}];
const SEGMENT = [{"seg":"Loyal","revenue":2659609,"orders":7214,"avgCLV":4626,"profit":526075},{"seg":"Returning","revenue":4582714,"orders":11987,"avgCLV":4134,"profit":888003},{"seg":"Premium","revenue":1145145,"orders":3005,"avgCLV":5381,"profit":222491},{"seg":"New","revenue":2982576,"orders":7794,"avgCLV":4115,"profit":579346}];
const TRAFFIC = [{"source":"Social Media","revenue":1981282,"orders":5059,"aov":391.6},{"source":"Email","revenue":1903102,"orders":4949,"aov":384.5},{"source":"Paid Ads","revenue":1834440,"orders":4811,"aov":381.3},{"source":"Organic Search","revenue":1875668,"orders":5098,"aov":367.9},{"source":"Referral","revenue":1827524,"orders":5010,"aov":364.8},{"source":"Direct","revenue":1948027,"orders":5073,"aov":384.0}];
const DEVICE = [{"device":"Mobile","orders":18538,"revenue":7095974},{"device":"Desktop","orders":9085,"revenue":3400114},{"device":"Tablet","orders":2377,"revenue":873956}];
const RETURNS = [{"cat":"Books","returnRate":10.9},{"cat":"Sports","returnRate":9.8},{"cat":"Beauty","returnRate":8.8},{"cat":"Fashion","returnRate":13.9},{"cat":"Home & Kitchen","returnRate":8.7},{"cat":"Groceries","returnRate":8.8},{"cat":"Electronics","returnRate":9.2},{"cat":"Toys","returnRate":8.8}];
const DISCOUNT = [{"discount":"0-9%","avgMargin":24.6,"orders":11717,"revenue":4934500},{"discount":"10-19%","avgMargin":22.0,"orders":8676,"revenue":3268107},{"discount":"20-29%","avgMargin":19.6,"orders":6020,"revenue":2085333},{"discount":"30-39%","avgMargin":17.5,"orders":2985,"revenue":898473},{"discount":"40-49%","avgMargin":15.4,"orders":602,"revenue":183631}];
const PAYMENT = [{"method":"Debit Card","orders":4969,"revenue":1817777},{"method":"Wallet","orders":4977,"revenue":1889625},{"method":"Cash on Delivery","orders":4966,"revenue":1885121},{"method":"PayPal","orders":5006,"revenue":1938263},{"method":"Credit Card","orders":5080,"revenue":1928579},{"method":"Bank Transfer","orders":5002,"revenue":1910679}];
const SEASON = [{"season":"Winter","revenue":2851130,"orders":7534,"profit":559946,"aov":378.4},{"season":"Spring","revenue":2848280,"orders":7519,"profit":558787,"aov":378.8},{"season":"Summer","revenue":2920464,"orders":7575,"profit":565399,"aov":385.5},{"season":"Autumn","revenue":2750169,"orders":7372,"profit":531785,"aov":373.1}];
const KPIS = {"total_rev":11370044,"total_profit":2215916,"total_orders":30000,"avg_rating":4.05,"return_rate":10.1,"avg_delivery":4.4,"cancel_rate":5.9,"aov":379.0};

// ─── Palette ──────────────────────────────────────────────────────────────────
const C = {
  bg: "#080c14", panel: "#0c1220", border: "#1a2535",
  accent: "#6366f1", green: "#10b981", red: "#f43f5e",
  yellow: "#f59e0b", blue: "#3b82f6", purple: "#a855f7",
  cyan: "#06b6d4", orange: "#f97316",
  text: "#f1f5f9", sub: "#64748b",
  chart: ["#6366f1","#10b981","#f59e0b","#f43f5e","#3b82f6","#a855f7","#06b6d4","#f97316"],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n) => n >= 1e6 ? `$${(n/1e6).toFixed(2)}M` : n >= 1e3 ? `$${(n/1e3).toFixed(1)}K` : `$${n}`;
const fmtN = (n) => n >= 1e6 ? `${(n/1e6).toFixed(1)}M` : n >= 1e3 ? `${(n/1e3).toFixed(1)}K` : n;
const MONTHLY_DISPLAY = MONTHLY.map(d => ({ ...d, label: d.month.slice(2) }));

const Tooltip_ = ({ active, payload, label, prefix = "", suffix = "" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#111827", border: `1px solid ${C.border}`, borderRadius: 6, padding: "10px 14px", fontSize: 11, minWidth: 120 }}>
      <div style={{ color: C.sub, marginBottom: 6, fontSize: 10 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || C.accent, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <span>{p.name}</span>
          <b style={{ color: C.text }}>{prefix}{typeof p.value === "number" ? p.value.toLocaleString() : p.value}{suffix}</b>
        </div>
      ))}
    </div>
  );
};

// ─── Sub-components ───────────────────────────────────────────────────────────
function KpiCard({ label, value, sub, color, icon }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8, padding: "16px 20px", flex: 1, minWidth: 130, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 10, right: 14, fontSize: 20, opacity: 0.15 }}>{icon}</div>
      <div style={{ fontSize: 10, letterSpacing: "0.12em", color: C.sub, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 800, color: color || C.text, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 10, color: C.sub, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function SectionTitle({ children }) {
  return <div style={{ fontSize: 10, letterSpacing: "0.18em", color: C.accent, textTransform: "uppercase", marginBottom: 14, paddingBottom: 8, borderBottom: `1px solid ${C.border}`, fontWeight: 700 }}>{children}</div>;
}

function Panel({ children, style = {} }) {
  return <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 8, padding: "20px 22px", ...style }}>{children}</div>;
}

function InsightBadge({ text, color }) {
  return (
    <div style={{ background: color + "15", border: `1px solid ${color}40`, borderRadius: 4, padding: "6px 10px", fontSize: 11, color: color, marginBottom: 6 }}>
      💡 {text}
    </div>
  );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "overview", label: "Overview" },
  { id: "revenue", label: "Revenue & Trends" },
  { id: "customers", label: "Customers" },
  { id: "products", label: "Products" },
  { id: "operations", label: "Operations" },
  { id: "insights", label: "Key Insights" },
];

export default function App() {
  const [tab, setTab] = useState("overview");

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Inter', 'Segoe UI', sans-serif", color: C.text }}>
      {/* Header */}
      <div style={{ background: "#0c1220", borderBottom: `1px solid ${C.border}`, padding: "18px 28px", display: "flex", alignItems: "center", gap: 16, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${C.accent}, ${C.purple})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🛒</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: "-0.01em" }}>E-Commerce Intelligence</div>
          <div style={{ fontSize: 10, color: C.sub, letterSpacing: "0.1em" }}>30,000 ORDERS · 2023–2024 · 10 COUNTRIES</div>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: 6 }}>
          {[{ label: "Revenue", val: "$11.37M", color: C.green }, { label: "Profit", val: "$2.22M", color: C.accent }, { label: "Margin", val: "19.5%", color: C.yellow }].map(b => (
            <div key={b.label} style={{ background: b.color + "15", border: `1px solid ${b.color}40`, borderRadius: 6, padding: "4px 12px", fontSize: 11 }}>
              <span style={{ color: C.sub, marginRight: 4 }}>{b.label}</span>
              <b style={{ color: b.color }}>{b.val}</b>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, padding: "12px 28px 0", borderBottom: `1px solid ${C.border}`, overflowX: "auto" }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            padding: "8px 16px", borderRadius: "6px 6px 0 0", border: "none",
            background: tab === t.id ? C.accent + "22" : "transparent",
            color: tab === t.id ? C.accent : C.sub,
            fontWeight: tab === t.id ? 700 : 400,
            borderBottom: tab === t.id ? `2px solid ${C.accent}` : "2px solid transparent",
            cursor: "pointer", fontSize: 12, fontFamily: "inherit", whiteSpace: "nowrap",
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "24px 28px" }}>
        {/* ── OVERVIEW ─────────────────────────────────────────────── */}
        {tab === "overview" && (
          <div>
            {/* KPIs */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              <KpiCard label="Total Revenue" value="$11.37M" sub="2023–2024" color={C.green} icon="💰" />
              <KpiCard label="Total Profit" value="$2.22M" sub="Margin 19.5%" color={C.accent} icon="📈" />
              <KpiCard label="Total Orders" value="30,000" sub="~1,250/mo avg" color={C.text} icon="📦" />
              <KpiCard label="Avg Order Value" value="$379" sub="All channels" color={C.yellow} icon="🛍️" />
              <KpiCard label="Avg Rating" value="4.05★" sub="Out of 5.0" color={C.yellow} icon="⭐" />
              <KpiCard label="Return Rate" value="10.1%" sub="Fashion highest 13.9%" color={C.red} icon="↩️" />
              <KpiCard label="Cancel Rate" value="5.9%" sub="Of all orders" color={C.orange} icon="❌" />
              <KpiCard label="Avg Delivery" value="4.4 days" sub="Express available" color={C.cyan} icon="🚚" />
            </div>

            {/* Revenue trend + Category donut */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14, marginBottom: 14 }}>
              <Panel>
                <SectionTitle>Revenue & Profit Trend (2023–2024)</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={MONTHLY_DISPLAY}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={C.accent} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={C.accent} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={C.green} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={C.green} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="label" tick={{ fill: C.sub, fontSize: 9 }} interval={2} />
                    <YAxis tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                    <Tooltip content={<Tooltip_ prefix="$" />} />
                    <Legend wrapperStyle={{ fontSize: 10, color: C.sub }} />
                    <Area type="monotone" dataKey="revenue" name="Revenue" stroke={C.accent} fill="url(#revGrad)" strokeWidth={2} dot={false} />
                    <Area type="monotone" dataKey="profit" name="Profit" stroke={C.green} fill="url(#profGrad)" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </Panel>
              <Panel>
                <SectionTitle>Revenue by Category</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={CATEGORY} dataKey="revenue" nameKey="cat" cx="50%" cy="50%" outerRadius={75} innerRadius={35}>
                      {CATEGORY.map((_, i) => <Cell key={i} fill={C.chart[i]} />)}
                    </Pie>
                    <Tooltip content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0];
                      return <div style={{ background: "#111827", border: `1px solid ${C.border}`, borderRadius: 6, padding: "8px 12px", fontSize: 11 }}>
                        <b style={{ color: d.payload.fill }}>{d.name}</b>
                        <div style={{ color: C.text }}>{fmt(d.value)}</div>
                      </div>;
                    }} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 10px", marginTop: 4 }}>
                  {CATEGORY.map((c, i) => <span key={c.cat} style={{ fontSize: 9, color: C.sub, display: "flex", alignItems: "center", gap: 3 }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: C.chart[i], display: "inline-block" }} />{c.cat}</span>)}
                </div>
              </Panel>
            </div>

            {/* Country + Season */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Panel>
                <SectionTitle>Revenue by Country</SectionTitle>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={COUNTRY} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis type="number" tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                    <YAxis type="category" dataKey="country" tick={{ fill: C.sub, fontSize: 9 }} width={90} />
                    <Tooltip content={<Tooltip_ prefix="$" />} />
                    <Bar dataKey="revenue" name="Revenue" radius={[0, 3, 3, 0]}>
                      {COUNTRY.map((_, i) => <Cell key={i} fill={C.chart[i % C.chart.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Panel>
              <Panel>
                <SectionTitle>Seasonal Performance</SectionTitle>
                <ResponsiveContainer width="100%" height={200}>
                  <RadarChart data={SEASON}>
                    <PolarGrid stroke={C.border} />
                    <PolarAngleAxis dataKey="season" tick={{ fill: C.sub, fontSize: 10 }} />
                    <PolarRadiusAxis tick={false} />
                    <Radar name="Revenue" dataKey="revenue" stroke={C.accent} fill={C.accent} fillOpacity={0.2} />
                    <Radar name="Profit" dataKey="profit" stroke={C.green} fill={C.green} fillOpacity={0.2} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Tooltip content={<Tooltip_ prefix="$" />} />
                  </RadarChart>
                </ResponsiveContainer>
              </Panel>
            </div>
          </div>
        )}

        {/* ── REVENUE & TRENDS ──────────────────────────────────────── */}
        {tab === "revenue" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <Panel>
                <SectionTitle>Monthly Orders Volume</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={MONTHLY_DISPLAY}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="label" tick={{ fill: C.sub, fontSize: 9 }} interval={2} />
                    <YAxis tick={{ fill: C.sub, fontSize: 9 }} />
                    <Tooltip content={<Tooltip_ />} />
                    <Bar dataKey="orders" name="Orders" fill={C.cyan} radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Panel>
              <Panel>
                <SectionTitle>Discount Depth vs Avg Profit Margin</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <ComposedChart data={DISCOUNT}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="discount" tick={{ fill: C.sub, fontSize: 9 }} />
                    <YAxis yAxisId="left" tick={{ fill: C.sub, fontSize: 9 }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: C.sub, fontSize: 9 }} unit="%" />
                    <Tooltip content={<Tooltip_ />} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar yAxisId="left" dataKey="orders" name="Orders" fill={C.accent} opacity={0.6} radius={[2,2,0,0]} />
                    <Line yAxisId="right" type="monotone" dataKey="avgMargin" name="Avg Margin%" stroke={C.red} strokeWidth={2} dot={{ r: 4, fill: C.red }} />
                  </ComposedChart>
                </ResponsiveContainer>
                <InsightBadge text="Each 10% discount tier erodes margin by ~2.3pp. 40%+ discounts barely cover costs." color={C.red} />
              </Panel>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Panel>
                <SectionTitle>Traffic Source — Revenue & AOV</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <ComposedChart data={TRAFFIC}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="source" tick={{ fill: C.sub, fontSize: 9 }} />
                    <YAxis yAxisId="left" tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: C.sub, fontSize: 9 }} />
                    <Tooltip content={<Tooltip_ />} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar yAxisId="left" dataKey="revenue" name="Revenue" fill={C.purple} opacity={0.7} radius={[2,2,0,0]} />
                    <Line yAxisId="right" type="monotone" dataKey="aov" name="AOV $" stroke={C.yellow} strokeWidth={2} dot={{ r: 4 }} />
                  </ComposedChart>
                </ResponsiveContainer>
                <InsightBadge text="Social Media leads AOV at $391.6 — highest intent buyers." color={C.green} />
              </Panel>
              <Panel>
                <SectionTitle>Payment Method Distribution</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={PAYMENT}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="method" tick={{ fill: C.sub, fontSize: 8 }} />
                    <YAxis tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                    <Tooltip content={<Tooltip_ prefix="$" />} />
                    <Bar dataKey="revenue" name="Revenue" radius={[2,2,0,0]}>
                      {PAYMENT.map((_, i) => <Cell key={i} fill={C.chart[i]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <InsightBadge text="PayPal leads revenue at $1.94M. All 6 methods are well-balanced." color={C.cyan} />
              </Panel>
            </div>
          </div>
        )}

        {/* ── CUSTOMERS ────────────────────────────────────────────── */}
        {tab === "customers" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <Panel>
                <SectionTitle>Customer Segment — Revenue vs Profit</SectionTitle>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={SEGMENT}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="seg" tick={{ fill: C.sub, fontSize: 10 }} />
                    <YAxis tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1e6).toFixed(1)}M`} />
                    <Tooltip content={<Tooltip_ prefix="$" />} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar dataKey="revenue" name="Revenue" fill={C.accent} radius={[2,2,0,0]} />
                    <Bar dataKey="profit" name="Profit" fill={C.green} radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Panel>
              <Panel>
                <SectionTitle>Avg Customer Lifetime Value by Segment</SectionTitle>
                <div style={{ marginTop: 20 }}>
                  {SEGMENT.sort((a,b)=>b.avgCLV-a.avgCLV).map((s, i) => (
                    <div key={s.seg} style={{ marginBottom: 16 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                        <span style={{ color: C.text, fontWeight: 600 }}>{s.seg}</span>
                        <span style={{ color: C.chart[i], fontWeight: 700 }}>${s.avgCLV.toLocaleString()}</span>
                      </div>
                      <div style={{ background: C.border, borderRadius: 4, height: 8, overflow: "hidden" }}>
                        <div style={{ width: `${(s.avgCLV / 5381) * 100}%`, height: "100%", background: C.chart[i], borderRadius: 4 }} />
                      </div>
                      <div style={{ fontSize: 10, color: C.sub, marginTop: 2 }}>{s.orders.toLocaleString()} orders</div>
                    </div>
                  ))}
                  <InsightBadge text="Premium customers have 31% higher CLV than New customers." color={C.accent} />
                </div>
              </Panel>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Panel>
                <SectionTitle>Device Type — Orders & Revenue</SectionTitle>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={DEVICE}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="device" tick={{ fill: C.sub, fontSize: 10 }} />
                    <YAxis yAxisId="left" tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => fmtN(v)} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1e6).toFixed(1)}M`} />
                    <Tooltip content={<Tooltip_ />} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar yAxisId="left" dataKey="orders" name="Orders" fill={C.blue} radius={[2,2,0,0]} />
                    <Bar yAxisId="right" dataKey="revenue" name="Revenue $" fill={C.purple} radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
                <InsightBadge text="Mobile dominates with 61.8% of orders and $7.1M in revenue." color={C.blue} />
              </Panel>
              <Panel>
                <SectionTitle>Traffic Source — Orders</SectionTitle>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={TRAFFIC}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="source" tick={{ fill: C.sub, fontSize: 8 }} />
                    <YAxis tick={{ fill: C.sub, fontSize: 9 }} />
                    <Tooltip content={<Tooltip_ />} />
                    <Bar dataKey="orders" name="Orders" radius={[2,2,0,0]}>
                      {TRAFFIC.map((_, i) => <Cell key={i} fill={C.chart[i]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <InsightBadge text="Organic Search brings most orders (5,098) but lowest AOV ($367.9)." color={C.yellow} />
              </Panel>
            </div>
          </div>
        )}

        {/* ── PRODUCTS ─────────────────────────────────────────────── */}
        {tab === "products" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <Panel>
                <SectionTitle>Category Revenue & Profit</SectionTitle>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={[...CATEGORY].sort((a, b) => b.revenue - a.revenue)}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="cat" tick={{ fill: C.sub, fontSize: 8 }} />
                    <YAxis tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1e6).toFixed(1)}M`} />
                    <Tooltip content={<Tooltip_ prefix="$" />} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar dataKey="revenue" name="Revenue" fill={C.accent} radius={[2,2,0,0]} />
                    <Bar dataKey="profit" name="Profit" fill={C.green} radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
                <InsightBadge text="Electronics = 55.6% of total revenue but only 16.5% of total profit margin." color={C.orange} />
              </Panel>
              <Panel>
                <SectionTitle>Return Rate by Category</SectionTitle>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={[...RETURNS].sort((a,b) => b.returnRate - a.returnRate)} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis type="number" tick={{ fill: C.sub, fontSize: 9 }} unit="%" />
                    <YAxis type="category" dataKey="cat" tick={{ fill: C.sub, fontSize: 9 }} width={90} />
                    <Tooltip content={<Tooltip_ suffix="%" />} />
                    <Bar dataKey="returnRate" name="Return Rate" radius={[0,3,3,0]}>
                      {[...RETURNS].sort((a,b) => b.returnRate - a.returnRate).map((d, i) => (
                        <Cell key={i} fill={d.returnRate > 11 ? C.red : d.returnRate > 9.5 ? C.yellow : C.green} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <InsightBadge text="Fashion returns at 13.9% — nearly 60% above avg. Sizing/fit issue." color={C.red} />
              </Panel>
            </div>

            <Panel>
              <SectionTitle>Category Performance Matrix</SectionTitle>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr>
                      {["Category","Revenue","Profit","Orders","Avg Rating","Return Rate","AOV","Profit/Order"].map(h => (
                        <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: C.accent, borderBottom: `1px solid ${C.border}`, fontSize: 10, fontWeight: 700, letterSpacing: "0.05em" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[...CATEGORY].sort((a,b) => b.revenue - a.revenue).map((c, i) => {
                      const ret = RETURNS.find(r => r.cat === c.cat);
                      return (
                        <tr key={c.cat} style={{ background: i % 2 === 0 ? "transparent" : C.bg + "88" }}>
                          <td style={{ padding: "8px 12px", fontWeight: 600, color: C.chart[i] }}>{c.cat}</td>
                          <td style={{ padding: "8px 12px" }}>{fmt(c.revenue)}</td>
                          <td style={{ padding: "8px 12px", color: C.green }}>{fmt(c.profit)}</td>
                          <td style={{ padding: "8px 12px" }}>{c.orders.toLocaleString()}</td>
                          <td style={{ padding: "8px 12px", color: C.yellow }}>{c.rating}★</td>
                          <td style={{ padding: "8px 12px", color: ret?.returnRate > 11 ? C.red : C.sub }}>{ret?.returnRate}%</td>
                          <td style={{ padding: "8px 12px" }}>${(c.revenue/c.orders).toFixed(0)}</td>
                          <td style={{ padding: "8px 12px", color: C.green }}>${(c.profit/c.orders).toFixed(0)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Panel>
          </div>
        )}

        {/* ── OPERATIONS ───────────────────────────────────────────── */}
        {tab === "operations" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 14 }}>
              <KpiCard label="Avg Delivery Days" value="4.4 days" sub="Express: faster" color={C.cyan} icon="🚚" />
              <KpiCard label="Return Rate" value="10.1%" sub="Fashion 13.9% worst" color={C.red} icon="↩️" />
              <KpiCard label="Cancel Rate" value="5.9%" sub="1,770 cancelled" color={C.orange} icon="❌" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <Panel>
                <SectionTitle>Seasonal AOV & Profitability</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <ComposedChart data={SEASON}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="season" tick={{ fill: C.sub, fontSize: 10 }} />
                    <YAxis yAxisId="left" tick={{ fill: C.sub, fontSize: 9 }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                    <Tooltip content={<Tooltip_ />} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar yAxisId="right" dataKey="profit" name="Profit $" fill={C.green} opacity={0.6} radius={[2,2,0,0]} />
                    <Line yAxisId="left" type="monotone" dataKey="aov" name="AOV $" stroke={C.yellow} strokeWidth={2.5} dot={{ r: 5, fill: C.yellow }} />
                  </ComposedChart>
                </ResponsiveContainer>
                <InsightBadge text="Summer peaks in AOV ($385.5) and profit ($565K). Autumn lags by ~6%." color={C.yellow} />
              </Panel>
              <Panel>
                <SectionTitle>Discount Impact on Revenue & Margin</SectionTitle>
                <ResponsiveContainer width="100%" height={220}>
                  <ComposedChart data={DISCOUNT}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="discount" tick={{ fill: C.sub, fontSize: 9 }} />
                    <YAxis yAxisId="left" tick={{ fill: C.sub, fontSize: 9 }} tickFormatter={v => `$${(v/1e6).toFixed(1)}M`} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: C.sub, fontSize: 9 }} unit="%" />
                    <Tooltip content={<Tooltip_ />} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar yAxisId="left" dataKey="revenue" name="Revenue" fill={C.blue} opacity={0.6} radius={[2,2,0,0]} />
                    <Line yAxisId="right" type="monotone" dataKey="avgMargin" name="Margin%" stroke={C.red} strokeWidth={2} dot={{ r: 4 }} />
                  </ComposedChart>
                </ResponsiveContainer>
                <InsightBadge text="Capping discounts at 20% preserves a healthy 19.6%+ margin." color={C.green} />
              </Panel>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Panel>
                <SectionTitle>Return Rate by Category</SectionTitle>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={RETURNS}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="cat" tick={{ fill: C.sub, fontSize: 8 }} />
                    <YAxis tick={{ fill: C.sub, fontSize: 9 }} unit="%" />
                    <Tooltip content={<Tooltip_ suffix="%" />} />
                    <Bar dataKey="returnRate" name="Return %" radius={[2,2,0,0]}>
                      {RETURNS.map((d, i) => <Cell key={i} fill={d.returnRate > 11 ? C.red : d.returnRate > 9.5 ? C.yellow : C.green} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Panel>
              <Panel>
                <SectionTitle>Country Order Volume</SectionTitle>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={COUNTRY}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                    <XAxis dataKey="country" tick={{ fill: C.sub, fontSize: 7 }} />
                    <YAxis tick={{ fill: C.sub, fontSize: 9 }} />
                    <Tooltip content={<Tooltip_ />} />
                    <Bar dataKey="orders" name="Orders" radius={[2,2,0,0]}>
                      {COUNTRY.map((_, i) => <Cell key={i} fill={C.chart[i % C.chart.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Panel>
            </div>
          </div>
        )}

        {/* ── KEY INSIGHTS ─────────────────────────────────────────── */}
        {tab === "insights" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              {
                title: "💰 Revenue Concentration Risk",
                color: C.red,
                items: [
                  "Electronics = $6.32M (55.6%) of total revenue from only 4,699 orders",
                  "Top 2 categories (Electronics + Home & Kitchen) = 71.8% of all revenue",
                  "High dependency on Electronics is a supply-chain and demand risk",
                  "Recommendation: Grow Fashion & Beauty which have higher order volumes",
                ]
              },
              {
                title: "📱 Mobile-First is Non-Negotiable",
                color: C.blue,
                items: [
                  "61.8% of all orders come from Mobile (18,538 orders, $7.1M revenue)",
                  "Desktop accounts for just 30.3% despite likely better conversion UX",
                  "Tablet is marginal at 7.9% — not worth heavy investment",
                  "Recommendation: Prioritize mobile checkout optimization and app experience",
                ]
              },
              {
                title: "↩️ Fashion Return Rate is a Profit Killer",
                color: C.orange,
                items: [
                  "Fashion returns at 13.9% — the highest of all 8 categories",
                  "With 6,092 orders, even 1% improvement = ~$919K in protected revenue",
                  "Books (10.9%) and Sports (9.8%) also need attention",
                  "Recommendation: Add fit guides, size charts, and virtual try-on for Fashion",
                ]
              },
              {
                title: "🎯 Discount Strategy is Eroding Margins",
                color: C.yellow,
                items: [
                  "Average margin drops from 24.6% at 0-9% discount to 15.4% at 40%+",
                  "High-discount orders (30%+) still bring $1.08M revenue but very low profit",
                  "39% of all orders use 10-40% discounts — significant margin exposure",
                  "Recommendation: Cap standard discounts at 20% and make 30%+ loyalty-only",
                ]
              },
              {
                title: "🌍 Geography is Surprisingly Balanced",
                color: C.green,
                items: [
                  "Saudi Arabia leads revenue ($1.20M) but only by a slim margin over US ($1.19M)",
                  "All 10 countries within 13% of each other — no single market dominates",
                  "Pakistan and Germany underperform slightly in AOV vs order count",
                  "Recommendation: Localization investment has equal upside across all markets",
                ]
              },
              {
                title: "👥 Premium Customers Underrepresented",
                color: C.purple,
                items: [
                  "Premium segment has the highest CLV ($5,381) but only 3,005 orders (10%)",
                  "New customers generate $2.98M — suggesting strong acquisition pipeline",
                  "Returning segment is largest (39.9%) but has lower CLV than Loyal ($4,134 vs $4,626)",
                  "Recommendation: Build loyalty programs to accelerate Returning → Loyal conversion",
                ]
              },
              {
                title: "📧 Social Media Drives Highest Quality Buyers",
                color: C.cyan,
                items: [
                  "Social Media AOV = $391.6 — highest across all 6 traffic sources",
                  "Organic Search brings the most orders (5,098) but lowest AOV ($367.9)",
                  "Direct traffic ($384.0 AOV) signals strong brand loyalty",
                  "Recommendation: Double Social Media investment for revenue quality, not just volume",
                ]
              },
              {
                title: "☀️ Summer is the Peak Performance Season",
                color: C.accent,
                items: [
                  "Summer leads in revenue ($2.92M), profit ($565K), and AOV ($385.5)",
                  "Autumn underperforms on all metrics — lowest AOV ($373.1) and profit ($532K)",
                  "Winter and Spring are nearly identical in performance",
                  "Recommendation: Load summer inventory early; use Autumn promotions to bridge gap",
                ]
              },
            ].map(card => (
              <Panel key={card.title}>
                <div style={{ fontSize: 13, fontWeight: 700, color: card.color, marginBottom: 12 }}>{card.title}</div>
                <ul style={{ margin: 0, padding: "0 0 0 16px" }}>
                  {card.items.map((item, i) => (
                    <li key={i} style={{ fontSize: 12, color: i === card.items.length - 1 ? C.text : C.sub, marginBottom: 8, lineHeight: 1.5, fontWeight: i === card.items.length - 1 ? 600 : 400 }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </Panel>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
