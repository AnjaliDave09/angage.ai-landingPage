import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "angage.ai replaced three different tools and cut our marketing costs by 60%. The AI recommendations alone improved our ROAS by 40% in the first quarter.",
    author: "Sarah Chen",
    role: "Marketing Director, TechFlow",
    featured: true,
  },
  {
    quote: "We went from spending $8K/month on an agency to managing everything in-house. The content generator is pure magic.",
    author: "Marcus Rivera",
    role: "CEO, GrowthHQ",
    initials: "MR",
  },
  {
    quote: "The anomaly detection caught a campaign issue that would have cost us $5K. Paid for itself in the first week.",
    author: "Emily Watkins",
    role: "Digital Lead, Lumina Studios",
    initials: "EW",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-bold text-primary uppercase tracking-[0.25em] mb-4">EARLY PRAISE</p>
          <div className="flex items-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-primary">
                <path d="M10 1L12 7L18 8L13 12L14 18L10 15L6 18L7 12L2 8L8 7L10 1Z" fill="currentColor"/>
              </svg>
            ))}
          </div>
          <blockquote className="font-display text-3xl lg:text-4xl font-bold text-foreground leading-[1.2] mb-4 max-w-4xl">
            "{testimonials[0].quote}"
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-px h-12 bg-primary"></div>
            <div>
              <p className="font-semibold text-foreground">{testimonials[0].author}</p>
              <p className="text-sm text-muted-foreground">{testimonials[0].role}</p>
            </div>
          </div>
        </motion.div>

        {/* Other Testimonials */}
        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.slice(1).map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl glass border border-border"
            >
              <div className="flex items-center gap-2 mb-3">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
                    <path d="M8 1L9 5L13 6L9 7L8 11L7 7L3 6L7 5L8 1Z" fill="currentColor"/>
                  </svg>
                ))}
              </div>
              <p className="text-foreground mb-5 leading-relaxed">{testimonial.quote}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-sm font-bold text-foreground">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
