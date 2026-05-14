import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { services } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Techista Digital" },
      { name: "description", content: "Brand, web, mobile, design, SEO, social, and content services from Techista Digital." },
    ],
  }),
  component: ServicesPage,
});

const process = [
  { step: "01", title: "Discover", body: "Workshops, audits and competitive review to align on goals and audience." },
  { step: "02", title: "Define", body: "Strategy, positioning, IA and a sharpened creative brief." },
  { step: "03", title: "Design", body: "Brand systems, UX flows, and high-fidelity prototypes." },
  { step: "04", title: "Deliver", body: "Production engineering, launch plan and measurement framework." },
];

function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title={
          <>
            End-to-end services
            <br />
            <span className="text-gradient-brand">for ambitious brands.</span>
          </>
        }
        subtitle="One senior team, every discipline. We integrate strategy, design and engineering into a single delivery model."
      />

      <section className="container-x pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">Our process</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
            A clear path from idea to launch.
          </h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.06}>
              <div className="rounded-2xl border border-border bg-card p-8 h-full">
                <span className="font-mono text-sm text-ink-soft">{p.step}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-ink-soft leading-relaxed text-sm">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
