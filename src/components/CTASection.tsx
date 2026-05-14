import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="container-x my-24 md:my-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-ink text-background p-10 md:p-16"
      >
        <div className="absolute inset-0 bg-glow" />
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-secondary/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
        <div className="relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-background/60">
              Let's build something
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight">
              Have a project in mind?
              <br />
              <span className="text-gradient-brand">We'd love to hear it.</span>
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-4">
            <p className="text-background/70 max-w-md md:text-right">
              Tell us about your goals, your audience, and the timeline you're working toward.
              We respond within one business day.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-background text-foreground px-7 py-3.5 text-sm font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Start the conversation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
