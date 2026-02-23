import { motion } from "framer-motion";

const items = [
  "Instagram", "X / Twitter", "Slack", "WhatsApp", "HubSpot", "Shopify",
  "Google Analytics", "Google Ads", "Meta Ads", "LinkedIn",
];

export default function MarqueeTicker() {
  const doubled = [...items, ...items];

  return (
    <section className="relative py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-sm font-bold text-muted-foreground uppercase tracking-[0.25em] mb-8">
          INTEGRATES WITH YOUR STACK
        </p>
        <div className="relative overflow-hidden">
          {/* Edge fades */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee" style={{ width: "max-content" }}>
            {doubled.map((item, i) => (
              <div key={i} className="flex items-center shrink-0 px-8">
                <span className="text-base font-medium text-muted-foreground whitespace-nowrap">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
