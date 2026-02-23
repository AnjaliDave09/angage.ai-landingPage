import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroVisual from "@/components/HeroVisual";

function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 py-3"
        >
          <div className="w-8 h-8 bg-primary flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7l3 3 7-7" stroke="hsl(var(--primary-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <p className="font-display font-black text-foreground">You're on the list.</p>
            <p className="text-sm text-muted-foreground">We'll reach out when early access opens.</p>
          </div>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={handleSubmit} className="flex gap-0 w-full max-w-md group">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="name@company.com"
            required
            className="flex-1 bg-card/80 backdrop-blur-sm border border-border border-r-0 px-5 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-sm font-mono rounded-l-xl"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03, x: -2 }}
            whileTap={{ scale: 0.97 }}
            className="shrink-0 px-8 py-4 border border-primary text-primary text-xs font-black font-display tracking-[0.15em] uppercase transition-all duration-300 glow-md relative overflow-hidden rounded-r-xl group-hover:glow-lg"
            style={{
              backgroundColor: 'hsl(75 45% 22%)',
            }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(153, 255, 0, 0.2), transparent)',
              }}
            />
            {/* Pulsing border glow */}
            <motion.div
              className="absolute inset-0 rounded-r-xl border-2 border-primary opacity-0 group-hover:opacity-100"
              animate={{
                boxShadow: [
                  '0 0 8px hsl(75 100% 57% / 0.3)',
                  '0 0 16px hsl(75 100% 57% / 0.5)',
                  '0 0 8px hsl(75 100% 57% / 0.3)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="relative z-10">JOIN WAITLIST</span>
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

const headline = ["Market like an", "enterprise"];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-background">

      {/* Enhanced grid with animation */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      
      {/* Animated gradient orbs - Subtle */}
      <motion.div 
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.08, 0.12, 0.08],
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)" }} 
      />
      <motion.div 
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 1
        }}
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.1) 0%, transparent 70%)" }} 
      />

      {/* Top border — brutalist detail */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 right-0 h-[1px] bg-primary origin-left"
        style={{ opacity: 0.5 }}
      />

      <div className="flex-1 max-w-7xl mx-auto w-full px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 min-h-[calc(100vh-96px)] items-center">

          {/* LEFT — copy */}
          <div className="flex flex-col">

            {/* Status tag — AI-POWERED MARKETING INTELLIGENCE */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 w-fit"
            >
              <div className="flex items-center gap-2.5 px-4 py-2 border border-primary/40 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-xl backdrop-blur-sm hover:border-primary/60 transition-all hover-glow">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="text-primary">
                    <path d="M6 2L7.5 4.5L10.5 6L7.5 7.5L6 10L4.5 7.5L1.5 6L4.5 4.5L6 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </motion.div>
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.25em]">AI-POWERED MARKETING INTELLIGENCE</span>
              </div>
            </motion.div>

            {/* Headline — stacked, large, brutalist weight */}
            <div className="mb-5 overflow-hidden">
              {headline.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <h1 className="font-display font-black leading-[0.9] tracking-[-0.02em] text-foreground relative z-10"
                    style={{ fontSize: "clamp(56px, 9vw, 80px)" }}>
                    {line}
                    {i === 1 && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="inline-block ml-2 text-electric gradient-text text-glow"
                      >
                        .
                      </motion.span>
                    )}
                  </h1>
                </motion.div>
              ))}
              {/* "Scale like a startup." — sub-headline */}
              <motion.div
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2"
              >
                <h2 className="font-display font-bold leading-[1.2] tracking-tight text-muted-foreground"
                  style={{ fontSize: "clamp(36px, 5.5vw, 52px)" }}>
                  Scale like a startup.
                </h2>
              </motion.div>
            </div>

            {/* Ruled line — brutalist separator with subtle glow */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-6"
            >
              <div className="w-16 h-[3px] bg-gradient-to-r from-primary via-primary/60 to-transparent origin-left"></div>
            </motion.div>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="text-base text-muted-foreground leading-relaxed mb-6 max-w-[500px]"
            >
              Unify every marketing channel. Get AI-driven recommendations. Automate social engagement. One intelligent dashboard to rule them all.
            </motion.p>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.75 }}
            >
              <WaitlistForm />
              <motion.div 
                className="mt-5 flex items-center gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <div className="flex -space-x-2">
                  {["S", "A", "J", "M"].map((initial, i) => (
                    <motion.div 
                      key={i} 
                      className="w-10 h-10 rounded-full border-2 border-background/50 flex items-center justify-center text-sm font-bold shadow-lg"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 1 + i * 0.1, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.1, zIndex: 10 }}
                      style={{
                        backgroundColor: i === 0 ? "hsl(75 100% 60% / 0.4)" : i === 1 ? "hsl(15 80% 65% / 0.35)" : i === 2 ? "hsl(175 60% 60% / 0.35)" : "hsl(270 50% 70% / 0.35)",
                        color: "rgba(255, 255, 255, 0.9)"
                      }}>
                      {initial}
                    </motion.div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="text-primary/90 font-black text-base">2,400+</span> on the waitlist
                </p>
              </motion.div>
            </motion.div>

            {/* Channels — horizontal, no pill, just bordered chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="mt-8 pt-6 border-t border-border"
            >
              <p className="text-[9px] text-muted-foreground uppercase tracking-[0.25em] mb-3 font-semibold">Connects with</p>
              <div className="flex flex-wrap gap-1.5">
                {["Google Analytics", "Google Ads", "Meta Ads", "LinkedIn", "Instagram", "Facebook"].map(name => (
                  <span key={name}
                    className="px-2.5 py-1 border border-border bg-card/40 text-[10px] font-semibold text-muted-foreground hover:border-primary/40 hover:text-foreground transition-all cursor-default font-mono uppercase tracking-wide"
                    style={{ borderRadius: 0 }}>
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex items-center justify-center relative"
          >
            {/* Vertical line — structural, brutalist */}
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-border" />

            <div className="pl-12 w-full">
              <HeroVisual />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom counter row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="border-t border-border"
      >
        <div className="max-w-7xl mx-auto w-full px-6 py-5 grid grid-cols-3 divide-x divide-border">
          {[
            { label: "Channels tracked", value: "6", suffix: "" },
            { label: "Avg. ROAS lift", value: "34", suffix: "%" },
            { label: "Minutes to set up", value: "8", suffix: "min" },
          ].map((stat, i) => (
            <div key={stat.label} className={`flex items-center gap-4 ${i > 0 ? "pl-8" : ""} ${i < 2 ? "pr-8" : ""}`}>
              <p className="font-display font-black text-2xl text-primary">
                <TickerStat value={parseInt(stat.value)} delay={1.6 + i * 0.1} />{stat.suffix}
              </p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.15em] font-semibold leading-tight">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function TickerStat({ value, delay }: { value: number; delay: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const timeout = setTimeout(() => {
      let start = 0;
      const step = value / 30;
      const interval = setInterval(() => {
        start += step;
        if (start >= value) { setVal(value); clearInterval(interval); }
        else setVal(Math.floor(start));
      }, 40);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [value, delay]);
  return <>{val}</>;
}
