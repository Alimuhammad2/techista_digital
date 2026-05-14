import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function TestimonialCard({
  quote,
  name,
  role,
  index = 0,
}: {
  quote: string;
  name: string;
  role: string;
  index?: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.06 }}
      className="relative rounded-2xl border border-border bg-card p-8 hover:shadow-elegant transition-shadow"
    >
      <Quote className="h-7 w-7 text-accent" strokeWidth={1.5} />
      <blockquote className="mt-5 text-lg leading-relaxed text-foreground">
        "{quote}"
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-3">
        <div className="grid place-items-center h-10 w-10 rounded-full bg-gradient-brand text-primary-foreground font-semibold">
          {name.charAt(0)}
        </div>
        <div>
          <div className="font-medium">{name}</div>
          <div className="text-sm text-ink-soft">{role}</div>
        </div>
      </figcaption>
    </motion.figure>
  );
}
