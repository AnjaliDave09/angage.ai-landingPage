import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "FEATURES", href: "#features" },
  { label: "CAPABILITIES", href: "#capabilities" },
  { label: "PRICING", href: "#pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-10 py-4 transition-all duration-300 ${
        scrolled ? "glass-strong border-b border-border" : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <a href="/" className="flex items-center gap-2.5 group">
        <motion.div 
          className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center glow-sm group-hover:glow-md transition-all"
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary-foreground">
            <path d="M8 2L10 6L14 8L10 10L8 14L6 10L2 8L6 6L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </motion.div>
        <span className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
          angage<span className="text-primary gradient-text">.ai</span>
        </span>
      </a>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8">
        {navItems.map(item => (
          <motion.a
            key={item.label}
            href={item.href}
            className="text-xs md:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
            whileHover={{ y: -2 }}
          >
            {item.label}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#cta"
        className="px-4 md:px-5 py-2 md:py-2.5 rounded-xl border border-primary text-primary text-xs md:text-sm font-bold font-display relative overflow-hidden btn-pinterest touch-manipulation"
        style={{
          backgroundColor: 'hsl(75 45% 22%)',
        }}
      >
        <span className="relative z-10">JOIN WAITLIST</span>
      </a>
    </motion.nav>
  );
}
