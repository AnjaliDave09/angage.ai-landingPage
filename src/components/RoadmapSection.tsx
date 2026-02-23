import { motion } from "framer-motion";

const phases = [
  {
    num: "01",
    title: "Foundation",
    status: "Building",
    statusColor: "bg-primary",
    timeline: "Months 1-4",
    features: [
      { text: "GA4 + Google Ads + Meta Ads", completed: true },
      { text: "Unified dashboard", completed: true },
      { text: "Rule-based alerts", completed: true },
      { text: "Multi-client management", completed: true },
      { text: "Email reports", completed: true },
    ],
  },
  {
    num: "02",
    title: "AI Intelligence",
    status: "Next",
    statusColor: "bg-primary/60",
    timeline: "Months 5-9",
    features: [
      { text: "LinkedIn Ads", completed: true },
      { text: "AI content scheduler", completed: true },
      { text: "Brand sentiment", completed: false },
      { text: "Competitor intel", completed: false },
      { text: "Conversational analytics", completed: false },
    ],
  },
  {
    num: "03",
    title: "Predictive Power",
    status: "Planned",
    statusColor: "bg-muted-foreground/40",
    timeline: "Months 10-14",
    features: [
      { text: "Campaign forecasting", completed: true },
      { text: "Advanced budget optimizer", completed: true },
      { text: "Custom AI models", completed: true },
      { text: "White-label", completed: false },
      { text: "One-click execution", completed: false },
    ],
  },
];

export default function RoadmapSection() {
  return (
    <section className="relative py-20 px-6 overflow-hidden border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.25em] mb-3">ROADMAP</p>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-foreground leading-[1.0]">
            Building the future of<br />
            <span className="text-electric">SME marketing.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-5 rounded-2xl glass border border-border"
            >
              {/* Phase Number */}
              <div className="absolute top-3 right-3">
                <span className="font-display text-5xl font-bold text-muted-foreground/10 leading-none">
                  {phase.num}
                </span>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`px-3 py-1 rounded-lg ${phase.statusColor} flex items-center gap-2`}>
                  {phase.status === "Building" && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-primary-foreground">
                      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M6 3V6L8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  )}
                  {phase.status === "Planned" && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-foreground">
                      <rect x="2" y="4" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M4 2V4M8 2V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  )}
                  <span className={`text-xs font-bold uppercase tracking-wide ${
                    phase.status === "Planned" ? "text-foreground" : "text-primary-foreground"
                  }`}>
                    {phase.status}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold text-foreground mb-2">{phase.title}</h3>
              <p className="text-sm text-muted-foreground mb-5">{phase.timeline}</p>

              <ul className="space-y-2.5">
                {phase.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3">
                    {feature.completed ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary shrink-0">
                        <path d="M4 8l2 2 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      <div className="w-4 h-4 rounded border border-muted-foreground/30 shrink-0"></div>
                    )}
                    <span className={`text-sm ${feature.completed ? "text-foreground" : "text-muted-foreground"}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
