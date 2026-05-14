import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import { clientLogos } from "@/data/site";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative pt-32 md:pt-44 pb-20 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 grid-noise" />
      <motion.div style={{ y }} className="absolute inset-x-0 -top-40 h-[600px] bg-glow" />
      <motion.div
        style={{ y }}
        className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-accent/20 blur-3xl"
      />

      <motion.div style={{ opacity }} className="relative container-x">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 backdrop-blur px-3 py-1.5 text-xs font-medium text-ink-soft"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          A digital agency built for ambitious brands
        </motion.div>

        <h1 className="mt-7 font-display text-[2.6rem] sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[0.98] tracking-tight max-w-5xl">
          <SplitWord text="Transforming" delay={0.1} />{" "}
          <SplitWord text="ideas" delay={0.2} className="text-gradient-brand" />{" "}
          <span className="block md:inline">
            <SplitWord text="into" delay={0.3} />{" "}
            <SplitWord text="digital" delay={0.4} />{" "}
            <SplitWord text="success." delay={0.5} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-8 max-w-xl text-lg md:text-xl text-ink-soft leading-relaxed"
        >
          Techista Digital is a creative & engineering studio shipping brand systems, products and
          marketing platforms for category-defining companies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-10 flex flex-col sm:flex-row gap-3"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 text-sm font-semibold hover:bg-secondary transition-colors"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            to="/clients"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur px-7 py-3.5 text-sm font-semibold hover:bg-muted transition-colors"
          >
            See our work
          </Link>
        </motion.div>
      </motion.div>

      {/* Logo marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="relative mt-20 md:mt-28"
      >
        <div className="container-x">
          <p className="text-xs uppercase tracking-[0.25em] text-ink-soft">
            Trusted by teams shipping the future
          </p>
        </div>
        <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <motion.div
            className="flex gap-14 whitespace-nowrap py-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          >
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <span
                key={i}
                className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-ink-soft/60 hover:text-foreground transition-colors"
              >
                {logo}°
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function SplitWord({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.span>
    </span>
  );
}
