import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

// Channel data
const channels = [
  { name: "Google Ads", spend: 4820, roas: 5.2, trend: [38, 52, 48, 60, 55, 72, 68, 80, 75, 88, 82, 95], signal: +18, active: true },
  { name: "Meta", spend: 3200, roas: 3.8, trend: [60, 55, 58, 50, 54, 48, 52, 44, 46, 42, 40, 38], signal: -4, active: true },
  { name: "LinkedIn", spend: 1900, roas: 4.1, trend: [40, 44, 42, 50, 53, 55, 58, 62, 60, 66, 70, 74], signal: +9, active: true },
  { name: "Instagram", spend: 2100, roas: 3.2, trend: [70, 64, 58, 62, 54, 50, 48, 52, 44, 40, 38, 36], signal: -11, active: false },
  { name: "TikTok", spend: 980, roas: 6.7, trend: [20, 28, 35, 42, 50, 58, 65, 70, 76, 82, 88, 95], signal: +31, active: true },
];

const aiRecs = [
  { label: "REALLOCATE", from: "Instagram", to: "TikTok", value: "$540", impact: "+1.8× ROAS" },
  { label: "PAUSE", from: "Meta retargeting", to: null, value: "$320/day", impact: "−$2,240/wk waste" },
];

const trafficSources = [
  { name: "Direct", pct: 18 },
  { name: "Organic", pct: 12 },
  { name: "Paid Search", pct: 34 },
  { name: "Paid Social", pct: 22 },
  { name: "Referral", pct: 8 },
  { name: "Email", pct: 6 },
];

function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 60, h = 20;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x},${y}`;
  }).join(" ");
  const color = up ? "hsl(var(--primary))" : "#ef4444";
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" opacity="0.8" />
      <circle cx={pts.split(" ").at(-1)?.split(",")[0]} cy={pts.split(" ").at(-1)?.split(",")[1]} r="2" fill={color} />
    </svg>
  );
}

// Sample data for engagement trend (12 data points)
const organicData = [45, 52, 48, 58, 55, 62, 68, 65, 72, 70, 75, 78];
const paidData = [35, 38, 42, 40, 45, 48, 52, 50, 55, 58, 62, 65];

function EngagementChart() {
  const chartHeight = 180;
  const padding = { top: 20, right: 20, bottom: 30, left: 20 };
  const maxValue = 100;
  const dataPoints = organicData.length;
  
  // Calculate points with proper scaling
  const organicPoints = organicData.map((value, i) => {
    const xPercent = i / (dataPoints - 1);
    const yPercent = value / maxValue;
    return { x: xPercent, y: yPercent, value };
  });

  const paidPoints = paidData.map((value, i) => {
    const xPercent = i / (dataPoints - 1);
    const yPercent = value / maxValue;
    return { x: xPercent, y: yPercent, value };
  });

  // Create path strings
  const organicPath = organicPoints.map((p, i) => {
    const x = padding.left + p.x * (100 - padding.left - padding.right);
    const y = padding.top + (1 - p.y) * (chartHeight - padding.top - padding.bottom);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const paidPath = paidPoints.map((p, i) => {
    const x = padding.left + p.x * (100 - padding.left - padding.right);
    const y = padding.top + (1 - p.y) * (chartHeight - padding.top - padding.bottom);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <div className="relative w-full" style={{ height: `${chartHeight}px` }}>
      <svg 
        viewBox={`0 0 100 ${chartHeight}`} 
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((val, i) => {
          const y = padding.top + (1 - val / maxValue) * (chartHeight - padding.top - padding.bottom);
          return (
            <line
              key={i}
              x1={padding.left}
              y1={y}
              x2={100 - padding.right}
              y2={y}
              stroke="hsl(var(--border))"
              strokeWidth="0.5"
              strokeDasharray="1 1"
              opacity="0.2"
            />
          );
        })}

        {/* Organic line */}
        <motion.path
          d={organicPath}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        
        {/* Paid line */}
        <motion.path
          d={paidPath}
          fill="none"
          stroke="#FFA500"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
        />

        {/* Organic data points */}
        {organicPoints.map((point, i) => {
          const x = padding.left + point.x * (100 - padding.left - padding.right);
          const y = padding.top + (1 - point.y) * (chartHeight - padding.top - padding.bottom);
          return (
            <motion.circle
              key={`organic-${i}`}
              cx={x}
              cy={y}
              r="1.5"
              fill="hsl(var(--primary))"
              stroke="hsl(var(--background))"
              strokeWidth="0.5"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.3 }}
            />
          );
        })}

        {/* Paid data points */}
        {paidPoints.map((point, i) => {
          const x = padding.left + point.x * (100 - padding.left - padding.right);
          const y = padding.top + (1 - point.y) * (chartHeight - padding.top - padding.bottom);
          return (
            <motion.circle
              key={`paid-${i}`}
              cx={x}
              cy={y}
              r="1.5"
              fill="#FFA500"
              stroke="hsl(var(--background))"
              strokeWidth="0.5"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 + i * 0.08, duration: 0.3 }}
            />
          );
        })}
      </svg>
    </div>
  );
}

export default function DashboardPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section ref={ref} className="relative py-20 px-6 overflow-hidden border-t border-border">

      {/* Section label */}
      <div className="max-w-7xl mx-auto mb-8">
        <div>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-foreground leading-[1.0] mb-4">
            Everything you need.<br />
            <span className="text-electric">Nothing you don't.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            From unified data to AI-powered insights, every feature exists because it solves a real problem for real marketing teams.
          </p>
        </div>
      </div>

      <motion.div style={{ y }} className="max-w-7xl mx-auto">
        {/* ── Dashboard Window ── */}
        <div className="border border-border rounded-xl overflow-hidden bg-card/40 backdrop-blur-sm shadow-2xl hover:shadow-[0_0_40px_hsl(75_100%_57%_/_0.08)] transition-all duration-500">
          {/* Window Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/60">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-xs text-muted-foreground font-mono">app.angage.ai/dashboard</span>
            <div className="w-16"></div>
          </div>

        {/* ── Top KPI strip ── */}
          <div className="grid grid-cols-4 gap-4 p-5 border-b border-border bg-card/30">
            {[
              { label: "TOTAL SPEND", val: 13000, prefix: "$", suffix: "", dec: 0, change: null },
              { label: "BLENDED ROAS", val: 4.6, prefix: "", suffix: "×", dec: 1, change: null },
              { label: "LEADS (30D)", val: 1048, prefix: "", suffix: "", dec: 0, change: null },
              { label: "COST / LEAD", val: 12.4, prefix: "$", suffix: "", dec: 2, change: null },
          ].map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
                className=""
            >
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-2">{kpi.label}</p>
              <p className="font-display text-2xl font-black text-foreground leading-none tabular-nums">
                  {kpi.prefix}{kpi.val.toFixed(kpi.dec)}{kpi.suffix}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ── Main body: table + sidebar ── */}
          <div className="grid grid-cols-[1fr_280px] border-b border-border">
          {/* Channel table */}
          <div className="border-r border-border">
            {/* Table header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_80px] border-b border-border bg-card/40">
                {["CHANNEL", "SPEND", "ROAS", "TREND", "SIGNAL"].map(h => (
                <div key={h} className="px-4 py-3">
                  <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{h}</span>
                </div>
              ))}
            </div>

              {channels.map((ch, i) => (
              <motion.div
                key={ch.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.07 }}
                  className={`grid grid-cols-[2fr_1fr_1fr_1fr_80px] items-center border-b border-border last:border-b-0 hover:bg-primary/5 transition-all duration-300 group cursor-pointer`}
                  style={{ borderLeft: ch.active ? "3px solid hsl(var(--primary))" : "3px solid transparent" }}
              >
                <div className="px-4 py-3 flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${ch.active ? "bg-primary" : "bg-muted-foreground/30"}`} />
                  <span className="text-sm font-bold text-foreground font-display">{ch.name}</span>
                    {!ch.active && <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-wider border border-border px-1.5 py-0.5">PAUSED</span>}
                </div>
                <div className="px-4 py-3">
                  <span className="text-sm font-mono text-foreground">${ch.spend.toLocaleString()}</span>
                </div>
                <div className="px-4 py-3">
                  <span className="font-display text-sm font-black text-foreground">{ch.roas}×</span>
                </div>
                <div className="px-4 py-3">
                    <Sparkline data={ch.trend} up={ch.signal > 0} />
                </div>
                <div className="px-4 py-3">
                    <span className={`text-[11px] font-black ${ch.signal > 0 ? "text-primary" : "text-red-500"}`}>
                      {ch.signal > 0 ? "+" : ""}{ch.signal}%
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar: AI Recommendations */}
          <div className="flex flex-col">
            <div className="border-b border-border px-5 py-3 bg-card/40">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-primary flex items-center justify-center">
                  <span className="text-[7px] font-black text-primary-foreground">AI</span>
                </div>
                  <span className="text-[9px] font-bold text-primary uppercase tracking-[0.2em]">RECOMMENDATIONS</span>
              </div>
            </div>

            <div className="flex-1 p-4 flex flex-col gap-2.5">
                {aiRecs.map((rec, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.12 }}
                  className="border border-border p-3 relative"
                  style={{ borderLeft: "2px solid hsl(var(--primary))" }}
                >
                  <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5">{rec.label}</p>
                  <p className="text-[11px] text-foreground leading-snug mb-2">
                    {rec.to
                      ? <><span className="text-primary font-bold">{rec.value}</span> from <span className="font-bold">{rec.from}</span> → <span className="font-bold">{rec.to}</span></>
                      : <><span className="font-bold">{rec.from}</span> — saves <span className="text-primary font-bold">{rec.value}</span></>
                    }
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-primary">{rec.impact}</span>
                  </div>
                </motion.div>
              ))}

              {/* Confidence bar */}
              <div className="mt-auto pt-4 border-t border-border">
                <div className="flex justify-between mb-2">
                    <span className="text-[8px] text-muted-foreground uppercase tracking-widest font-semibold">MODEL CONFIDENCE</span>
                  <span className="text-[8px] font-black text-primary font-mono">94%</span>
                </div>
                <div className="h-[2px] bg-border relative">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: "94%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom attribution strip ── */}
          <div className="grid grid-cols-6 border-b border-border">
            {trafficSources.map((source, i) => (
              <div key={source.name} className={`px-3 py-3 ${i < 5 ? "border-r border-border" : ""}`}>
                <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">{source.name}</p>
                <p className="font-display text-base font-black text-foreground">{source.pct}%</p>
                <div className="mt-1.5 h-[2px] bg-border relative">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${source.pct * 3}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>



          {/* AI Insight */}
          <div className="p-4 bg-primary/8 border-t border-primary/20">
            <div className="flex items-start gap-2.5">
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none" className="text-primary mt-0.5 shrink-0">
                <path d="M9 1L10.5 5.5L15 7L10.5 8.5L9 13L7.5 8.5L3 7L7.5 5.5L9 1Z" fill="currentColor"/>
              </svg>
              <div className="flex-1">
                <p className="text-xs font-semibold text-primary mb-1">AI Insight</p>
                <p className="text-sm text-foreground leading-relaxed">
                  Shift 15% Meta budget → LinkedIn. B2B engagement 3.2x higher.
                </p>
              </div>
            </div>
          </div>
        </div>

      </motion.div>
    </section>
  );
}
