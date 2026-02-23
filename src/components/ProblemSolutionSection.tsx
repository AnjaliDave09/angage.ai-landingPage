import { motion } from "framer-motion";

export default function ProblemSolutionSection() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* Large FRAGMENTED text - Background */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="absolute top-0 left-0 -z-10"
        >
          <h1 className="font-display text-8xl lg:text-[12rem] xl:text-[14rem] font-black text-muted-foreground/15 leading-none tracking-tight select-none">
            FRAGMENTED
          </h1>
        </motion.div>

        {/* Problem Section */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[10px] sm:text-[11px] font-bold text-primary uppercase tracking-[0.25em] mb-3 sm:mb-4">THE PROBLEM</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-[1.1] mb-3 sm:mb-4">
              SMEs are drowning in data silos.
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-4 sm:mb-6">
              We built the life raft.
            </p>

            <ul className="space-y-2.5">
              <li className="text-sm lg:text-base text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-1.5">•</span>
                <span>Marketing data scattered across 6+ platforms.</span>
              </li>
              <li className="text-sm lg:text-base text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-1.5">•</span>
                <span>Agencies charging $3K-$15K/month.</span>
              </li>
              <li className="text-sm lg:text-base text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-1.5">•</span>
                <span>Raw metrics nobody can interpret.</span>
              </li>
              <li className="text-sm lg:text-base text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-1.5">•</span>
                <span>Inconsistent social presence losing you audience.</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:pt-12"
          >
            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
              The $180B digital marketing market is built for enterprises.
            </p>
            <p className="text-lg lg:text-xl text-foreground font-medium leading-relaxed">
              angage.ai brings that power to every business that refused to settle.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
