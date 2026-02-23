import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { prefix: "$", value: 180, suffix: "B", label: "Global marketing software market by 2028", sub: "Fastest growing SaaS vertical" },
  { prefix: "", value: 90, suffix: "%", label: "Of businesses worldwide are SMEs", sub: "Underserved by current tools" },
  { prefix: "$", value: 15, suffix: "K+", label: "Average agency retainer per month", sub: "angage.ai delivers more, for less" },
  { prefix: "", value: 5, suffix: " min", label: "To connect all your channels", sub: "OAuth with no code needed" },
];

export default function StatsSection() {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Diagonal accent line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.25em] mb-3">The Opportunity</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground">
            The market is <span className="text-electric">massive.</span><br />The gap is <span className="text-electric">real.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="relative group p-6 rounded-2xl glass border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden"
            >
              {/* Shimmer on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 animate-shimmer transition-opacity pointer-events-none" />

              <div className="font-display text-4xl lg:text-5xl font-bold text-primary mb-2 text-glow">
                {stat.prefix}
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-sm font-medium text-foreground mb-1">{stat.label}</p>
              <p className="text-xs text-muted-foreground">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
