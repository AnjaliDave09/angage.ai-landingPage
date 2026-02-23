import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function CountUp({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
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

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const metrics = [
  { value: 180, prefix: "$", suffix: "B+", label: "MARKET OPPORTUNITY" },
  { value: 70, prefix: "", suffix: "%", label: "COST REDUCTION" },
  { value: 15, prefix: "<", suffix: " min", label: "SETUP TIME" },
  { value: 10, prefix: "", suffix: "x", label: "ROI IMPROVEMENT" },
];

export default function MetricsSection() {
  return (
    <section className="relative py-20 px-6 overflow-hidden border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="text-center group relative p-5 rounded-xl glass border border-border hover:border-primary/40 transition-all duration-500 overflow-hidden"
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon/Decoration */}
              <div className="relative z-10 mb-3 flex justify-center">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  {i === 0 && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
                      <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                  {i === 1 && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                  {i === 2 && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                      <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  )}
                  {i === 3 && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary">
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
                      <path d="M7 3L8.09 6.26L11 7.27L8.5 9.14L9.18 12.02L7 10.77L4.82 12.02L5.5 9.14L3 7.27L5.91 6.26L7 3Z" fill="currentColor" opacity="0.5"/>
                    </svg>
                  )}
                </div>
              </div>
              
              {/* Value with gradient effect */}
              <div className="relative z-10 mb-2">
                <div className="font-display text-4xl lg:text-5xl font-black text-foreground leading-none mb-1">
                  <CountUp target={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
                </div>
                {/* Glow effect on value */}
                <div className="absolute inset-0 font-display text-4xl lg:text-5xl font-black text-primary/20 blur-sm leading-none pointer-events-none">
                  <CountUp target={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
                </div>
              </div>
              
              {/* Label */}
              <div className="relative z-10">
                <p className="text-[10px] lg:text-xs text-muted-foreground uppercase tracking-[0.2em] font-bold">
                  {metric.label}
                </p>
                
                {/* Decorative underline */}
                <div className="mt-2 mx-auto w-12 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Bottom border accent */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
