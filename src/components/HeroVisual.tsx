import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const METRICS = [
  { label: "ROAS", value: "4.8×", change: "+1.2×", up: true },
  { label: "Cost/Lead", value: "$12.40", change: "−18%", up: false },
  { label: "Impressions", value: "2.4M", change: "+22%", up: true },
  { label: "Eng. Rate", value: "34.2%", change: "+8.1%", up: true },
];

const BARS = [62, 45, 78, 55, 88, 70, 95, 60, 82, 74, 91, 67];

function LiveBar({ height, delay }: { height: number; delay: number }) {
  return (
    <motion.div
      className="w-full bg-primary/20 relative overflow-hidden"
      style={{ height: `${height}%` }}
      initial={{ scaleY: 0, originY: 1 }}
      animate={{ scaleY: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0 bg-primary"
        initial={{ opacity: 0.3 }}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: delay * 0.5 }}
      />
    </motion.div>
  );
}

function TickerNumber({ target }: { target: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const timeout = setTimeout(() => {
      let start = 0;
      const step = target / 40;
      const interval = setInterval(() => {
        start += step;
        if (start >= target) { setVal(target); clearInterval(interval); }
        else setVal(Math.floor(start));
      }, 30);
      return () => clearInterval(interval);
    }, 800);
    return () => clearTimeout(timeout);
  }, [target]);
  return <>{val}</>;
}

export default function HeroVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center select-none">
      <div className="w-full max-w-[540px] relative">

        {/* Top bar — channel activity strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="border border-border bg-card/80 mb-3 px-4 py-2.5 flex items-center justify-between"
          style={{ borderLeft: "2px solid hsl(var(--primary))" }}
        >
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.18em]">Live · All Channels Active</span>
          </div>
          <span className="text-[10px] text-muted-foreground font-mono">07:42:33 UTC</span>
        </motion.div>

        {/* Main block — chart + metrics */}
        <div className="grid grid-cols-[1fr_auto] gap-3">

          {/* Chart area */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="border border-border bg-card/60 p-4 relative overflow-hidden"
            style={{ borderTop: "1px solid hsl(var(--primary) / 0.4)" }}
          >
            {/* Label */}
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-[9px] text-muted-foreground uppercase tracking-[0.2em] font-semibold">Revenue Attribution</span>
              <span className="font-display text-xs font-black text-primary">↑ 34%</span>
            </div>

            {/* Bar chart */}
            <div className="flex items-end gap-1" style={{ height: "14rem" }}>
              {BARS.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end" style={{ height: "100%" }}>
                  <LiveBar height={h} delay={0.6 + i * 0.05} />
                </div>
              ))}
            </div>

            {/* X labels */}
            <div className="flex justify-between mt-2">
              {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(m => (
                <span key={m} className="text-[7px] text-muted-foreground/50 font-mono">{m[0]}</span>
              ))}
            </div>

            {/* Horizontal grid lines */}
            {[0,33,66,100].map(pct => (
              <div key={pct} className="absolute left-4 right-4 border-t border-border/30"
                style={{ bottom: `${52 + pct * 0.68}px` }} />
            ))}

            {/* Shimmer sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent 0%, hsl(var(--primary) / 0.05) 50%, transparent 100%)",
                backgroundSize: "200% 100%",
              }}
              animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* Metric stack — right column */}
          <div className="flex flex-col gap-3 w-[120px]">
            {METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="border border-border bg-card/70 px-3 py-2.5 relative"
                style={{ borderLeft: i === 0 ? "2px solid hsl(var(--primary))" : "1px solid hsl(var(--border))" }}
              >
                <p className="text-[8px] text-muted-foreground uppercase tracking-[0.15em] font-semibold mb-1">{m.label}</p>
                <p className="font-display text-sm font-black text-foreground leading-none">{m.value}</p>
                <p className={`text-[9px] font-bold mt-1 ${m.up ? "text-primary" : "text-destructive"}`}>{m.change}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Recommendation block */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="mt-3 border border-border bg-card/60 p-4 relative overflow-hidden"
          style={{ borderLeft: "2px solid hsl(var(--primary))" }}
        >
          <div className="flex gap-3 items-start">
            <div className="w-5 h-5 shrink-0 bg-primary flex items-center justify-center mt-0.5">
              <span className="text-[9px] font-black text-primary-foreground">AI</span>
            </div>
            <div>
              <p className="text-[9px] text-primary uppercase tracking-[0.18em] font-bold mb-1">Today's Recommendation</p>
              <p className="text-[11px] text-foreground/80 leading-relaxed">
                Shift <span className="text-primary font-bold">$820</span> from Instagram to Google Search — projected ROAS lift of <span className="text-primary font-bold">+1.4×</span> based on last 14 days.
              </p>
            </div>
          </div>

          {/* Confidence bar */}
          <div className="mt-3 flex items-center gap-3">
            <span className="text-[8px] text-muted-foreground uppercase tracking-wider font-semibold shrink-0">Confidence</span>
            <div className="flex-1 h-[2px] bg-border relative">
              <motion.div
                className="absolute left-0 top-0 h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: "92%" }}
                transition={{ delay: 1.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className="text-[8px] font-black text-primary font-mono shrink-0">92%</span>
          </div>
        </motion.div>

        {/* Bottom strip — channel signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-3 grid grid-cols-6 gap-[2px]"
        >
          {[
            { label: "GA4", active: true },
            { label: "G·ADS", active: true },
            { label: "META", active: true },
            { label: "LI", active: false },
            { label: "IG", active: true },
            { label: "FB", active: false },
          ].map((ch, i) => (
            <motion.div
              key={ch.label}
              className="border border-border bg-card/50 py-2 text-center relative overflow-hidden"
              animate={ch.active ? { borderColor: ["hsl(var(--border))", "hsl(var(--primary) / 0.5)", "hsl(var(--border))"] } : {}}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
            >
              <p className="text-[7px] font-bold text-muted-foreground uppercase tracking-wider">{ch.label}</p>
              <div className={`mx-auto mt-1 w-1 h-1 rounded-full ${ch.active ? "bg-primary" : "bg-muted-foreground/30"}`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Corner decoration — brutalist accent */}
        <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-primary opacity-60" />
        <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-primary opacity-60" />
      </div>
    </div>
  );
}
