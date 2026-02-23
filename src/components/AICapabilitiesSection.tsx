import { motion } from "framer-motion";
import { useState } from "react";

const capabilities = [
  {
    id: "anomaly",
    name: "Anomaly Detection",
    icon: "chart",
    description: "10 AI use cases. From detecting anomalies to generating content to answering natural language queries about your data.",
    terminal: {
      title: "angage.ai — Anomaly Detection",
      output: [
        "> Scanning Google Ads — Campaign: Summer Sale...",
        "> Analyzing 247 active ads across 12 campaigns...",
        "> ▲ ANOMALY DETECTED: CTR dropped 47% in last 6 hours",
        "> Root cause: Ad fatigue — creative running 21 days without refresh",
        "> Impact: $2,340 potential revenue loss if not addressed",
        "> → Recommended: Rotate creative assets. Expected CTR recovery: +38%",
        "> Confidence: 94% | Severity: High | Action: Immediate",
        "> Similar patterns detected in 3 other campaigns",
      ],
      metrics: [
        { label: ">85% Precision", value: "85%" },
        { label: "<5% False Positives", value: "5%" },
        { label: "15-min Alerts", value: "15min" },
      ],
    },
  },
  {
    id: "budget",
    name: "Budget Optimizer",
    icon: "chart",
    description: "AI-driven budget allocation across channels. Maximizes ROAS by reallocating spend to high-performing campaigns in real-time.",
    terminal: {
      title: "angage.ai — Budget Optimizer",
      output: [
        "> Analyzing spend across 5 channels...",
        "> Processing 1,247 campaigns with ML models...",
        "> ✓ OPTIMIZATION FOUND: Reallocate $540 from Instagram → TikTok",
        "> Expected impact: +1.8× ROAS improvement",
        "> Projected weekly savings: $2,240 | Monthly: $9,600",
        "> → Recommended: Shift 15% Meta budget to LinkedIn. B2B engagement 3.2x higher.",
        "> Risk assessment: Low | Historical success rate: 87%",
        "> Auto-apply enabled. Changes will take effect in 2 hours.",
      ],
      metrics: [
        { label: "Avg. ROAS Lift", value: "+34%" },
        { label: "Cost Savings", value: "$2.2K/wk" },
        { label: "Auto-Applied", value: "Yes" },
      ],
    },
  },
  {
    id: "content",
    name: "Content Generator",
    icon: "sparkle",
    description: "LLM-powered social content with brand voice fine-tuning. Predicts optimal posting times and cuts creation time by 70%.",
    terminal: {
      title: "angage.ai — Content Generator",
      output: [
        "> Generating content for LinkedIn post...",
        "> Analyzing brand voice from 247 previous posts...",
        "> ✓ CONTENT READY: 3 variations created",
        "> Variation #1: Professional tone | Engagement score: 7.2/10",
        "> Variation #2: Conversational tone | Engagement score: 9.1/10 ⭐",
        "> Variation #3: Data-driven tone | Engagement score: 8.4/10",
        "> Optimal posting time: Tomorrow 9:15 AM (peak engagement)",
        "> → Recommended: Use variation #2. Predicted engagement: +42% vs. average",
        "> Hashtags suggested: #MarketingAI #DataDriven #GrowthHacking",
      ],
      metrics: [
        { label: "Time Saved", value: "70%" },
        { label: "Engagement Lift", value: "+42%" },
        { label: "Brand Voice Match", value: "98%" },
      ],
    },
  },
  {
    id: "ask",
    name: "Ask Your Data",
    icon: "database",
    description: "Ask your data anything in plain English. Get instant charts, tables, and insights. No SQL required.",
    terminal: {
      title: "angage.ai — Ask Your Data",
      output: [
        "> User query: 'Show me top performing campaigns this month'",
        "> ✓ QUERY PROCESSED: Analyzing 1,247 campaigns...",
        "> Processing across 6 channels, 12 date ranges...",
        "> Top 3 campaigns:",
        ">   1. TikTok Summer Sale — ROAS: 6.7×, Spend: $980, Leads: 147",
        ">   2. Google Ads Product Launch — ROAS: 5.2×, Spend: $4,820, Leads: 892",
        ">   3. LinkedIn B2B Campaign — ROAS: 4.1×, Spend: $1,900, Leads: 234",
        "> Total revenue attributed: $42,340 | Avg. ROAS: 4.8×",
        "> Trend: +18% vs. last month | Best day: Tuesday 11 AM",
      ],
      metrics: [
        { label: "Response Time", value: "<2s" },
        { label: "Accuracy", value: "99.2%" },
        { label: "Queries/Day", value: "Unlimited" },
      ],
    },
  },
];

export default function AICapabilitiesSection() {
  const [activeCapability, setActiveCapability] = useState(capabilities[0]);

  return (
    <section id="capabilities" className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 overflow-hidden border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[300px_1fr] gap-6 sm:gap-8 lg:gap-10">
          {/* Left Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[10px] sm:text-[11px] font-bold text-primary uppercase tracking-[0.25em] mb-3 sm:mb-4">AI CAPABILITIES</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-[1.0] mb-3 sm:mb-4">
              Your always-on<br />
              <span className="text-electric">marketing strategist.</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
              {activeCapability.description || "10 AI use cases. From detecting anomalies to generating content to answering natural language queries about your data."}
            </p>

            <div className="space-y-2">
              {capabilities.map((cap) => (
                <button
                  key={cap.id}
                  onClick={() => setActiveCapability(cap)}
                  className={`w-full flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-left transition-all touch-manipulation min-h-[44px] ${
                    activeCapability.id === cap.id
                      ? "bg-primary/10 border border-primary/30 text-foreground"
                      : "border border-border text-muted-foreground hover:border-primary/20 hover:text-foreground active:bg-primary/5"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activeCapability.id === cap.id ? "bg-primary/20" : "bg-card"
                  }`}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={activeCapability.id === cap.id ? "text-primary" : "text-muted-foreground"}>
                      {cap.icon === "chart" && (
                        <path d="M2 12L6 8L10 10L14 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      )}
                      {cap.icon === "sparkle" && (
                        <path d="M8 1L9 5L13 6L9 7L8 11L7 7L3 6L7 5L8 1Z" fill="currentColor"/>
                      )}
                      {cap.icon === "database" && (
                        <>
                          <ellipse cx="8" cy="4" rx="5" ry="2" stroke="currentColor" strokeWidth="2"/>
                          <path d="M3 4V12C3 13.1 5.2 14 8 14C10.8 14 13 13.1 13 12V4" stroke="currentColor" strokeWidth="2"/>
                        </>
                      )}
                    </svg>
                  </div>
                  <span className="font-semibold text-sm">{cap.name}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="text-sm text-muted-foreground mb-4 text-right">
              {activeCapability.description || "10 AI use cases. From detecting anomalies to generating content to answering natural language queries about your data."}
            </div>

            {/* Terminal Window */}
            {activeCapability.terminal && (
              <div className="border border-border rounded-lg overflow-hidden bg-card/40 backdrop-blur-sm">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/60">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">{activeCapability.terminal.title}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-xs text-primary font-semibold">LIVE</span>
                  </div>
                </div>

                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm overflow-y-auto" style={{ height: "28rem" }}>
                  {activeCapability.terminal.output.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className={`mb-2 ${
                        line.includes("ANOMALY") || line.includes("OPTIMIZATION") || line.includes("CONTENT") || line.includes("QUERY") ? "text-primary font-semibold" :
                        line.includes("→") || line.includes("Recommended") ? "text-foreground font-medium" :
                        line.includes("✓") ? "text-primary" :
                        line.includes("Top") || line.includes("Variation") ? "text-foreground" :
                        "text-muted-foreground"
                      }`}
                    >
                      {line}
                    </motion.div>
                  ))}
                  <div className="flex items-center gap-2 mt-4">
                    <span className="text-primary">{'>'}</span>
                    <div className="w-2 h-4 bg-primary animate-pulse"></div>
                  </div>
                </div>

                {/* Terminal Footer */}
                <div className="border-t border-border p-4 bg-card/40">
                  <div className="flex items-center gap-6">
                    {activeCapability.terminal.metrics.map((metric, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
                          <path d="M8 2L10 6L14 8L10 10L8 14L6 10L2 8L6 6L8 2Z" fill="currentColor"/>
                        </svg>
                        <span className="text-xs text-muted-foreground">{metric.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
