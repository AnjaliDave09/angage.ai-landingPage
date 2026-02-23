import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function WaitlistFormLarge() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 200, 
            damping: 20,
            duration: 0.6 
          }}
          className="flex flex-col items-center gap-4 py-6"
        >
          <motion.div 
            className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center glow-md relative"
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 200, 
              damping: 15,
              delay: 0.2 
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-full bg-primary/30 blur-xl"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.svg 
              width="28" 
              height="28" 
              viewBox="0 0 24 24" 
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative z-10"
            >
              <path 
                d="M5 12l5 5 9-9" 
                stroke="hsl(var(--primary-foreground))" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </motion.svg>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <p className="font-display text-2xl font-bold text-foreground mb-2">
              You're in. <motion.span
                animate={{ rotate: [0, 14, -8, 14, -8, 0] }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="inline-block"
              >🎉</motion.span>
            </p>
            <p className="text-sm text-muted-foreground">We'll reach out when early access opens.</p>
          </motion.div>
        </motion.div>
      ) : (
        <motion.form 
          key="form" 
          onSubmit={handleSubmit} 
          className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.div 
            className="flex-1 relative"
          >
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="name@company.com"
              required
              className="w-full glass-strong border border-border rounded-xl px-5 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all duration-300"
            />
            {isFocused && (
              <motion.div
                className="absolute inset-0 rounded-xl border-2 border-primary/50 pointer-events-none"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </motion.div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="shrink-0 px-8 py-4 rounded-xl border border-primary text-primary font-black font-display tracking-wide glow-md hover:glow-lg transition-all duration-300 text-sm flex items-center gap-2 relative overflow-hidden group"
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
            {/* Border glow animation */}
            <motion.div
              className="absolute inset-0 rounded-xl border-2 border-primary opacity-0 group-hover:opacity-100"
              animate={{
                boxShadow: [
                  '0 0 10px hsl(75 100% 57% / 0.3)',
                  '0 0 20px hsl(75 100% 57% / 0.5)',
                  '0 0 10px hsl(75 100% 57% / 0.3)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="relative z-10 flex items-center gap-2">
              Get Early Access
              <motion.svg 
                width="16" 
                height="16" 
                viewBox="0 0 16 16" 
                fill="none" 
                className="text-primary"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </motion.svg>
            </span>
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export default function CtaSection() {
  return (
    <section id="cta" className="relative py-32 px-6 overflow-hidden">
      {/* Enhanced animated glows */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          className="absolute w-[700px] h-[700px] rounded-full bg-primary/8 blur-[140px]"
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />
        <motion.div 
          className="absolute w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      {/* Grid with subtle animation */}
      <motion.div 
        className="absolute inset-0 grid-bg opacity-50 pointer-events-none"
        animate={{ 
          backgroundPosition: ["0% 0%", "80px 80px"],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/30"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Enhanced spinning ring decoration */}
        <motion.div 
          className="relative w-24 h-24 mx-auto mb-10"
          initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 15,
            duration: 0.8 
          }}
        >
          <motion.div 
            className="absolute inset-0 rounded-full border-2 border-primary/25 animate-spin-slow"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute inset-3 rounded-full border border-primary/15 animate-spin-slow" 
            style={{ animationDirection: "reverse", animationDuration: "15s" }}
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center glow-sm relative overflow-hidden"
              animate={{ 
                boxShadow: [
                  "0 0 15px hsl(75 100% 57% / 0.12), 0 0 30px hsl(75 100% 57% / 0.06)",
                  "0 0 25px hsl(75 100% 57% / 0.2), 0 0 50px hsl(75 100% 57% / 0.1)",
                  "0 0 15px hsl(75 100% 57% / 0.12), 0 0 30px hsl(75 100% 57% / 0.06)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.span 
                className="font-display text-base font-black text-primary-foreground relative z-10"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                a
              </motion.span>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h2 
            className="font-display text-5xl lg:text-7xl xl:text-8xl font-bold text-foreground leading-[1.0] mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Stop guessing.<br />
            <motion.span 
              className="text-electric gradient-text inline-block"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Start growing.
            </motion.span>
          </motion.h2>

          <motion.p 
            className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Join <span className="text-primary font-bold">2,400+</span> marketers on the waitlist. Be first to experience AI marketing intelligence built for teams that punch above their weight.
          </motion.p>

          <WaitlistFormLarge />

          <motion.p 
            className="mt-6 text-xs text-muted-foreground flex items-center justify-center gap-2 flex-wrap"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-primary">
                <path d="M6 1L7.5 4.5L11 6L7.5 7.5L6 11L4.5 7.5L1 6L4.5 4.5L6 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Free to join
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-primary">
                <path d="M6 1L7.5 4.5L11 6L7.5 7.5L6 11L4.5 7.5L1 6L4.5 4.5L6 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              No credit card
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-primary">
                <path d="M6 1L7.5 4.5L11 6L7.5 7.5L6 11L4.5 7.5L1 6L4.5 4.5L6 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Launch Q3 2026
            </span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
