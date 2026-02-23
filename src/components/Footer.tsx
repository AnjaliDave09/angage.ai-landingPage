import { motion } from "framer-motion";

export default function Footer() {
  const footerLinks = {
    PRODUCT: ["Features", "Pricing", "Integrations", "Roadmap"],
    COMPANY: ["About", "Careers", "Blog", "Press"],
    RESOURCES: ["Docs", "Help Center", "API", "Status"],
    LEGAL: ["Privacy", "Terms", "Cookies"],
  };

  return (
    <footer className="relative pt-12 sm:pt-16 pb-8 overflow-hidden">
      {/* Full-width top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-border"></div>
      
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-12">
          {/* Logo */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center glow-sm">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary-foreground">
                  <path d="M8 2L10 6L14 8L10 10L8 14L6 10L2 8L6 6L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </div>
              <span className="font-display font-bold text-foreground">
                angage<span className="text-primary">.ai</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI-powered marketing intelligence for SMEs.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-bold text-foreground uppercase tracking-[0.15em] mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="relative pt-8">
          {/* Full-width bottom border */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-px bg-border"></div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 angage.ai
            </p>
            <div className="flex items-center gap-6">
              {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                <a key={social} href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
