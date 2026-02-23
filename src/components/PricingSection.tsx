import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    tagline: "Solo entrepreneurs and micro-businesses.",
    price: "$49",
    period: "/month",
    features: ["1 business", "3 channels", "Basic dashboard", "Weekly reports", "Rule-based alerts"],
    cta: "Get Started →",
    highlight: false,
  },
  {
    name: "Growth",
    tagline: "Growing SMEs and small marketing teams.",
    price: "$149",
    period: "/month",
    features: ["3 businesses", "All channels", "AI recommendations", "Content scheduler", "Sentiment monitoring", "Slack alerts"],
    cta: "Get Started →",
    highlight: true,
  },
  {
    name: "Agency",
    tagline: "Agencies managing multiple clients.",
    price: "$399",
    period: "/month",
    features: ["10 businesses", "Full AI suite", "White-label reports", "Competitor intel", "Priority support", "API access"],
    cta: "Get Started →",
    highlight: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="relative pb-20 px-6 overflow-hidden">
      {/* Bg accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-primary/4 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-[11px] font-bold text-primary uppercase tracking-[0.25em] mb-4">PRICING</p>
          <div>
            <h2 className="font-display text-5xl lg:text-6xl font-bold text-foreground leading-[1.0] mb-4">
              Enterprise intelligence. <span className="text-electric">SME pricing.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">No more $15K/month agency bills. Start free, scale when ready.</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -16, scale: 1.03, rotate: [0, 0.5, -0.5, 0] }}
              className={`relative rounded-3xl p-6 pt-8 border transition-all duration-500 ${
                plan.highlight
                  ? "border-primary/60 glass-strong glow-lg overflow-visible card-hover"
                  : "border-border glass overflow-hidden hover:border-primary/40 hover:glow-sm"
              }`}
            >
              {plan.highlight && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-primary/8 to-transparent pointer-events-none rounded-3xl" />
                  <div className="absolute -top-px left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                  <motion.div 
                    className="absolute -top-5 left-0 right-0 flex justify-center z-30"
                    animate={{ y: [0, -3, 0], scale: [1, 1.05, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <span className="px-5 py-2 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground text-xs font-black uppercase tracking-wider rounded-xl whitespace-nowrap shadow-lg">
                      MOST POPULAR
                    </span>
                  </motion.div>
                </>
              )}

              <div className="relative z-10">
                <h3 className="font-display text-3xl font-bold text-foreground mb-3">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{plan.tagline}</p>
                <div className="mb-6">
                  <span className="font-display text-5xl font-black text-foreground">{plan.price}</span>
                  <span className="text-xl text-muted-foreground ml-2">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((f, idx) => (
                    <motion.li 
                      key={f} 
                      className="flex items-center gap-3 text-sm text-foreground"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="text-primary shrink-0">
                          <path d="M4 8l2 2 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </motion.div>
                      <span className="leading-relaxed">{f}</span>
                    </motion.li>
                  ))}
                </ul>

                <a href="#cta">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3.5 rounded-xl text-sm font-bold font-display tracking-wide transition-all duration-300 border border-primary text-primary glow-sm hover:glow-md relative overflow-hidden group"
                    style={{
                      backgroundColor: 'hsl(75 45% 22%)',
                    }}
                  >
                    {/* Shimmer sweep effect */}
                    <motion.div
                      className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(153, 255, 0, 0.2), transparent)',
                      }}
                    />
                    {/* Animated border glow */}
                    <motion.div
                      className="absolute inset-0 rounded-xl border-2 border-primary opacity-0 group-hover:opacity-100"
                      animate={{
                        boxShadow: [
                          '0 0 8px hsl(75 100% 57% / 0.3)',
                          '0 0 16px hsl(75 100% 57% / 0.5)',
                          '0 0 8px hsl(75 100% 57% / 0.3)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <span className="relative z-10">{plan.cta}</span>
                  </motion.button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
