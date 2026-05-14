import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTASection } from "@/components/CTASection";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { TestimonialCard } from "@/components/TestimonialCard";
import { Counter } from "@/components/Counter";
import { caseStudies, clientLogos, stats, testimonials } from "@/data/site";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Clients — Techista Digital" },
      { name: "description", content: "Selected case studies and partnerships from Techista Digital." },
    ],
  }),
  component: ClientsPage,
});

function ClientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title={
          <>
            Partners shipping
            <br />
            <span className="text-gradient-brand">category-defining work.</span>
          </>
        }
        subtitle="A snapshot of recent engagements across SaaS, AI, health, and commerce."
      />

      {/* Logo wall */}
      <section className="container-x pb-12">
        <Stagger className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 border-y border-border divide-x divide-y divide-border">
          {clientLogos.map((logo) => (
            <StaggerItem key={logo} className="grid place-items-center py-8 px-4">
              <span className="font-display text-xl md:text-2xl font-semibold tracking-tight text-ink-soft hover:text-foreground transition-colors">
                {logo}°
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Case studies */}
      <section className="container-x py-16 md:py-24">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">Case studies</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
            Recent partnerships, in detail.
          </h2>
        </Reveal>

        <div className="mt-12 space-y-6">
          {caseStudies.map((c, i) => (
            <motion.article
              key={c.client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group grid md:grid-cols-12 gap-6 items-center rounded-3xl border border-border bg-card overflow-hidden hover:shadow-elegant transition-shadow"
            >
              <div className={`md:col-span-7 aspect-[16/10] overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
                <motion.img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="md:col-span-5 p-8 md:p-12">
                <div className="flex items-center justify-between text-xs text-ink-soft">
                  <span>{c.client}</span>
                  <span>{c.sector}</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight">{c.title}</h3>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand text-primary-foreground px-4 py-2 text-sm font-semibold">
                  {c.metric}
                </div>
                <div className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium">
                  Read case study
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Results */}
      <section className="relative py-24 bg-gradient-ink text-background overflow-hidden">
        <div className="absolute inset-0 bg-glow opacity-50" />
        <div className="relative container-x">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-background/60">Results</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
              Numbers that compound.
            </h2>
          </Reveal>
          <Stagger className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <StaggerItem key={s.label}>
                <div className="font-display text-5xl md:text-6xl font-semibold tracking-tight text-gradient-brand">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm text-background/70">{s.label}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">Client voices</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
            What partners say.
          </h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} {...t} index={i} />
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
