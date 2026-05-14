import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Zap, Layers, Trophy } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/CTASection";
import { Counter } from "@/components/Counter";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { caseStudies, faqs, services, stats, testimonials } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Techista Digital — Transforming Ideas into Digital Success" },
      { name: "description", content: "Premium digital agency designing brands, products and platforms for ambitious companies." },
    ],
  }),
  component: HomePage,
});

const whyUs = [
  { icon: Zap, title: "Velocity without compromise", body: "Senior teams shipping production-grade work in weeks, not quarters." },
  { icon: Layers, title: "Strategy through execution", body: "One partner from positioning to pixel — no hand-offs, no telephone game." },
  { icon: Trophy, title: "Award-winning craft", body: "Recognized by Awwwards, FWA, and Brand New for design and engineering." },
  { icon: CheckCircle2, title: "Outcome-obsessed", body: "We measure ourselves on what moves your business, not vanity metrics." },
];

function HomePage() {
  return (
    <>
      <HeroSection />

      {/* About */}
      <section className="container-x py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-10">
          <Reveal className="md:col-span-5">
            <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">About the studio</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight">
              A studio for the brands shaping what comes next.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7 md:pt-2">
            <p className="text-lg text-ink-soft leading-relaxed">
              We are designers, engineers, strategists and storytellers united by a single belief:
              the digital experiences a company ships are the company. We partner with founders and
              modern marketing teams to build brand systems, products, and platforms that scale.
            </p>
            <Stagger className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {[
                "End-to-end product & brand teams",
                "Embedded with your in-house leads",
                "Senior-only — no juniors, no overhead",
                "Distributed across SF, London, Singapore",
              ].map((b) => (
                <StaggerItem key={b} className="flex items-start gap-3 text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                  <span>{b}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>

        {/* Stats */}
        <Stagger className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-12">
          {stats.map((s) => (
            <StaggerItem key={s.label}>
              <div className="font-display text-5xl md:text-6xl font-semibold tracking-tight">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-ink-soft">{s.label}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Services preview */}
      <section className="container-x py-24 md:py-32">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">What we do</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
              Services engineered for impact.
            </h2>
          </Reveal>
          <Link
            to="/services"
            className="group inline-flex items-center gap-1.5 text-sm font-medium hover:text-secondary transition-colors"
          >
            All services <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.slice(0, 6).map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="relative py-24 md:py-32 bg-gradient-ink text-background overflow-hidden">
        <div className="absolute inset-0 bg-glow opacity-60" />
        <div className="relative container-x">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-background/60">Why Techista</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
              The right partner makes the difference.
            </h2>
          </Reveal>

          <Stagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyUs.map((f) => {
              const Icon = f.icon;
              return (
                <StaggerItem
                  key={f.title}
                  className="rounded-2xl border border-background/10 bg-background/[0.03] backdrop-blur p-7 hover:bg-background/[0.06] transition-colors"
                >
                  <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2 text-background/70 leading-relaxed text-sm">{f.body}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Featured work */}
      <section className="container-x py-24 md:py-32">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">Selected work</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
              Recent partnerships, real outcomes.
            </h2>
          </Reveal>
          <Link to="/clients" className="group inline-flex items-center gap-1.5 text-sm font-medium hover:text-secondary transition-colors">
            View all clients <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {caseStudies.slice(0, 4).map((c, i) => (
            <motion.div
              key={c.client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <motion.img
                  src={c.image}
                  alt={c.title}
                  className="h-full w-full object-cover"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  loading="lazy"
                />
              </div>
              <div className="p-7">
                <div className="flex items-center justify-between text-xs text-ink-soft">
                  <span>{c.client}</span>
                  <span>{c.sector}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight group-hover:text-secondary transition-colors">
                  {c.title}
                </h3>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-medium text-accent-foreground bg-accent/15 px-3 py-1 rounded-full">
                    {c.metric}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink-soft group-hover:text-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">Client love</span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
            What our partners say after launch.
          </h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {testimonials.slice(0, 4).map((t, i) => (
            <TestimonialCard key={t.name} {...t} index={i} />
          ))}
        </div>
      </section>

      {/* FAQ preview */}
      <section className="container-x py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-10">
          <Reveal className="md:col-span-5">
            <span className="text-xs uppercase tracking-[0.25em] text-ink-soft">FAQ</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-tight">
              Common questions, real answers.
            </h2>
            <Link
              to="/faq"
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium hover:text-secondary transition-colors"
            >
              See all FAQs <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
          <div className="md:col-span-7">
            <FAQAccordion items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
