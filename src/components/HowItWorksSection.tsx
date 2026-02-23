import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Connect",
    body: "Link GA4, Google Ads, Meta Ads, LinkedIn, and social profiles. OAuth setup in under 15 minutes.",
    icon: "connect",
  },
  {
    num: "02",
    title: "Analyze",
    body: "AI processes cross-channel data. Detects anomalies. Identifies opportunities. Generates insights.",
    icon: "analyze",
  },
  {
    num: "03",
    title: "Grow",
    body: "Act on recommendations. Auto-schedule content. Monitor sentiment. All from one dashboard.",
    icon: "grow",
  },
];

export default function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="how-it-works" ref={ref} className="relative py-20 px-6 overflow-hidden">
      {/* Vertical progress line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden lg:block pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.25em] mb-4">HOW IT WORKS</p>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-foreground leading-[1.0]">
            Three steps to<br />
            <span className="text-electric italic">marketing clarity.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-5 rounded-2xl glass border border-border hover:border-primary/30 transition-all duration-300"
            >
              {/* Background number */}
              <div className="absolute top-3 right-3">
                <span className="font-display text-5xl font-bold text-muted-foreground/10 leading-none">
                  {step.num}
                </span>
              </div>

              {/* Icon */}
              <div className="relative z-10 mb-3">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  {step.icon === "connect" && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                      <path d="M8 12H16M12 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  )}
                  {step.icon === "analyze" && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                      <path d="M9 9H15M9 12H15M9 15H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  )}
                  {step.icon === "grow" && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                      <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
