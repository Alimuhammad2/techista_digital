import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Compass, HeartHandshake, Sparkles, Telescope } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CTASection } from "@/components/CTASection";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { team, timeline } from "@/data/site";

export const Route = createFileRoute("/company")({
  head: () => ({
    meta: [
      { title: "Company — Techista Digital" },
      { name: "description", content: "Meet the studio behind Techista Digital — our mission, values, team, and journey." },
    ],
  }),
  component: CompanyPage,
});

const values = [
  { icon: Sparkles, title: "Craft", body: "Pixel, prose, and code — every detail intentional." },
  { icon: Compass, title: "Clarity", body: "Honest, direct collaboration with no hidden process." },
  { icon: HeartHandshake, title: "Partnership", body: "We invest in long-term outcomes, not single deliverables." },
  { icon: Telescope, title: "Curiosity", body: "We work on the edge of categories, methods and tools." },
];

function CompanyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Company"
        title={
          <>
            We're a creative studio
            <br />
            <span className="text-gradient-brand">building what's next.</span>
          </>
        }
        subtitle="Techista Digital is a 40-person studio working with the founders, marketers and product leaders who are defining their categories. We're independent, distributed, and obsessive about the craft."
      />

      {/* Mission & vision */}
      <section className="container-x pb-24">
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              tag: "Mission",
              title: "Make the digital chapter of every great company unmistakable.",
              body: "We help ambitious teams turn a strong idea into a brand and product experience that earns attention, trust and loyalty.",
            },
            {
              tag: "Vision",
              title: "An agency model that compounds with every partnership.",
              body: "We build long-term partnerships, share equity in outcomes, and bring our full senior team to every engagement.",
            },
          ].map((c, i) => (
            <Reveal key={c.tag} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-border bg-card p-10">
                <span className="text-xs uppercase tracking-[0.25em] text-accent-foreground bg-accent/20 px-3 py-1 rounded-full">
                  {c.tag}
                </span>
                <h3 className="mt-6 font-display text-3xl font-semibold leading-tight">{c.title}</h3>
                <p className="mt-4 text-ink-soft leading-relaxed">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-16 md:py-24">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">Core values</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
            Principles we hire, fire and ship by.
          </h2>
        </Reveal>
        <Stagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <StaggerItem
                key={v.title}
                className="rounded-2xl border border-border bg-card p-7 hover:shadow-elegant transition-shadow"
              >
                <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-brand text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-ink-soft leading-relaxed text-sm">{v.body}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      {/* Team */}
      <section className="container-x py-16 md:py-24">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">The team</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
              Senior makers leading every engagement.
            </h2>
          </Reveal>
        </div>
        <Stagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((p) => (
            <StaggerItem key={p.name} className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
                <motion.img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{p.name}</h3>
              <p className="text-sm text-ink-soft">{p.role}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Timeline */}
      <section className="container-x py-16 md:py-24">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">Our journey</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
            From three founders to a global studio.
          </h2>
        </Reveal>
        <div className="mt-14 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
          <div className="space-y-10 md:space-y-16">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className={`relative grid md:grid-cols-2 gap-6 md:gap-12 items-start ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="md:text-right pl-12 md:pl-0 md:pr-12">
                  <span className="font-display text-5xl md:text-6xl font-semibold text-gradient-brand">
                    {t.year}
                  </span>
                </div>
                <div className="pl-12 md:pl-12 md:pr-0 relative">
                  <span className="absolute left-2 md:-left-2 top-2 h-3 w-3 rounded-full bg-gradient-brand md:translate-x-[-50%]" />
                  <h3 className="font-display text-2xl font-semibold">{t.title}</h3>
                  <p className="mt-2 text-ink-soft leading-relaxed">{t.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
