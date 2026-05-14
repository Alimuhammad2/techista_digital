import { Link } from "@tanstack/react-router";
import { Github, Instagram, Linkedin, Twitter, ArrowUpRight } from "lucide-react";
import { brand, navLinks, services } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-gradient-ink text-background">
      <div className="absolute inset-0 bg-glow opacity-50" />
      <div className="relative container-x pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-brand">
                <span className="font-display font-bold">T</span>
              </span>
              <span className="font-display text-lg font-semibold">{brand.name}</span>
            </div>
            <p className="mt-5 max-w-md text-background/70 leading-relaxed">
              {brand.tagline}. We design and build digital products that look incredible, perform
              relentlessly, and earn the love of the people who use them.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-background/50">Studio</h4>
            <ul className="mt-4 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-background/80 hover:text-background transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-background/50">Services</h4>
            <ul className="mt-4 space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to="/services" className="text-background/80 hover:text-background transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-background/50">Contact</h4>
            <ul className="mt-4 space-y-3 text-background/80 text-sm">
              <li>{brand.email}</li>
              <li>{brand.phone}</li>
              <li>{brand.address}</li>
            </ul>
            <div className="mt-5 flex gap-3">
              {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="grid place-items-center h-9 w-9 rounded-full border border-background/20 hover:bg-background hover:text-foreground transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row gap-3 items-start md:items-center justify-between text-sm text-background/60">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>Designed & engineered with obsession in San Francisco.</p>
        </div>
      </div>
    </footer>
  );
}
