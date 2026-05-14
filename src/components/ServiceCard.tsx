import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/site";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-shadow hover:shadow-elegant"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-brand opacity-0 group-hover:opacity-10 blur-3xl transition-opacity" />

      <div className="flex items-start justify-between">
        <div className="grid place-items-center h-12 w-12 rounded-xl bg-muted text-foreground group-hover:bg-gradient-brand group-hover:text-primary-foreground transition-colors">
          <Icon className="h-5 w-5" />
        </div>
        <span className="text-xs font-mono text-ink-soft">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">
        {service.title}
      </h3>
      <p className="mt-3 text-ink-soft leading-relaxed">{service.description}</p>

      <ul className="mt-6 grid grid-cols-2 gap-y-2 text-sm text-ink-soft">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
        Learn more
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </motion.article>
  );
}
