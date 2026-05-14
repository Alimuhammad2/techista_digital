import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";

const budgets = ["< $25k", "$25k – $75k", "$75k – $150k", "$150k+"];
const interests = ["Brand", "Web", "Mobile", "SEO", "Social", "Content"];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>(budgets[1]);

  const togglePick = (s: string) =>
    setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-elegant"
    >
      <div className="grid md:grid-cols-2 gap-5">
        <Field label="Full name" id="name">
          <input id="name" required className={inputCls} placeholder="Ada Lovelace" />
        </Field>
        <Field label="Work email" id="email">
          <input id="email" type="email" required className={inputCls} placeholder="ada@company.com" />
        </Field>
        <Field label="Company" id="company">
          <input id="company" className={inputCls} placeholder="Techista" />
        </Field>
        <Field label="Website" id="site">
          <input id="site" className={inputCls} placeholder="techistadigital.com" />
        </Field>
      </div>

      <div className="mt-6">
        <Label>What can we help with?</Label>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((s) => {
            const active = picked.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => togglePick(s)}
                className={`px-4 py-2 rounded-full text-sm border transition-all ${
                  active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-ink-soft border-border hover:border-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <Label>Project budget</Label>
        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2">
          {budgets.map((b) => {
            const active = budget === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBudget(b)}
                className={`px-4 py-2.5 rounded-xl text-sm border transition-all ${
                  active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-ink-soft border-border hover:border-foreground hover:text-foreground"
                }`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <Field label="Tell us about the project" id="msg">
          <textarea id="msg" rows={5} className={`${inputCls} resize-none`} placeholder="Goals, audience, timeline…" />
        </Field>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 flex-wrap">
        <p className="text-xs text-ink-soft">We respond within one business day.</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={submitted}
          className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 text-sm font-semibold hover:bg-secondary transition-colors disabled:opacity-70"
        >
          {submitted ? (
            <>
              <Check className="h-4 w-4" /> Thanks — we'll be in touch
            </>
          ) : (
            <>
              Send inquiry
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </motion.button>
      </div>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition";

function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-xs uppercase tracking-[0.18em] text-ink-soft">{children}</span>;
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <label htmlFor={id} className="block">
      <Label>{label}</Label>
      <div className="mt-2">{children}</div>
    </label>
  );
}
