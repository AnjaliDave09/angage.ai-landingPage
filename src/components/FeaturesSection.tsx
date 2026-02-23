import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const features = [
  {
    icon: "dashboard",
    title: "Unified Dashboard",
    description: "All channels. One pane of glass. Real-time cross-channel correlation with customizable widgets and drill-down capability.",
    tag: "CORE",
  },
  {
    icon: "ai",
    title: "AI Recommendations",
    description: "Rule-based and ML-driven optimization suggestions. Budget reallocation, content timing, audience targeting – delivered automatically.",
    tag: "AI",
  },
  {
    icon: "content",
    title: "Content Generator",
    description: "LLM-powered social content with brand voice fine-tuning. Predicts optimal posting times. Cuts creation time 70%.",
    tag: "AI",
  },
  {
    icon: "anomaly",
    title: "Anomaly Detection",
    description: "Statistical detection across all channels. Severity-rated alerts with root cause analysis. Alert delivery in under 15 minutes.",
    tag: "INTELLIGENCE",
  },
  {
    icon: "analytics",
    title: "Conversational Analytics",
    description: "Ask your data anything in plain English. Get instant charts, tables, and insights. No SQL required.",
    tag: "AI",
  },
  {
    icon: "competitor",
    title: "Competitor Intel",
    description: "Automated competitor tracking. Content gap analysis. Share-of-voice calculation. Monthly intelligence reports.",
    tag: "INTELLIGENCE",
  },
  {
    icon: "brand",
    title: "Brand Health Monitor",
    description: "Real-time sentiment tracking with BERT classification. Crisis detection in 30 minutes. Weekly brand health scoring.",
    tag: "MONITORING",
  },
  {
    icon: "security",
    title: "Enterprise Security",
    description: "AES-256 at rest, TLS 1.3 in transit. OAuth 2.0 + MFA. GDPR-ready with SOC 2 compliance roadmap.",
    tag: "SECURITY",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-primary/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[10px] sm:text-[11px] font-bold text-primary uppercase tracking-[0.25em] mb-3 sm:mb-4">FEATURES</p>
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-end">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.0] mb-4 lg:mb-0">
                Everything you need.<br />
                <span className="text-electric">Nothing you don't.</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                From unified data to AI-powered insights, every feature exists because it solves a real problem for real marketing teams.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Feature grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group relative p-6 rounded-2xl glass border border-border hover:border-primary/40 transition-all duration-500 overflow-hidden cursor-default card-hover"
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Animated gradient border */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent blur-xl"></div>
              </div>

              <div className="relative z-10">
                {/* Icon */}
                <div className="flex items-start justify-between mb-5">
                  <motion.div 
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-500"
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {f.icon === "dashboard" && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <rect x="3" y="3" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
                        <rect x="13" y="3" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
                        <rect x="3" y="13" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
                        <rect x="13" y="13" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    )}
                    {f.icon === "ai" && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <path d="M12 2L14.5 8.5L21 11L14.5 13.5L12 20L9.5 13.5L3 11L9.5 8.5L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                        <circle cx="12" cy="11" r="2" fill="currentColor"/>
                      </svg>
                    )}
                    {f.icon === "content" && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <path d="M12 2L13.5 6L18 7.5L13.5 9L12 13L10.5 9L6 7.5L10.5 6L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      </svg>
                    )}
                    {f.icon === "anomaly" && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <path d="M3 18L9 12L13 16L21 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <circle cx="21" cy="6" r="2" fill="currentColor"/>
                      </svg>
                    )}
                    {f.icon === "analytics" && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                    {f.icon === "competitor" && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <rect x="3" y="12" width="4" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
                        <rect x="9" y="8" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="2"/>
                        <rect x="15" y="4" width="4" height="16" rx="1" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    )}
                    {f.icon === "brand" && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                        <path d="M12 2C15 6 15 18 12 22M12 2C9 6 9 18 12 22" stroke="currentColor" strokeWidth="2"/>
                        <path d="M2 12H22" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    )}
                    {f.icon === "security" && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
                        <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </motion.div>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{f.tag}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/90 transition-colors duration-300">{f.description}</p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
