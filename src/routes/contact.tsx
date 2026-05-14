import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { brand } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Techista Digital" },
      { name: "description", content: "Tell us about your project. We respond within one business day." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Let's talk"
        title={
          <>
            Tell us about
            <br />
            <span className="text-gradient-brand">the work ahead.</span>
          </>
        }
        subtitle="Share a few details and the right team lead will reach out within one business day."
      />

      <section className="container-x pb-24">
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <div className="space-y-8">
              <ContactItem icon={Mail} label="Email" value={brand.email} />
              <ContactItem icon={Phone} label="Phone" value={brand.phone} />
              <ContactItem icon={MapPin} label="Studio" value={brand.address} />
            </div>

            <div className="mt-10 rounded-3xl overflow-hidden border border-border bg-muted aspect-square relative">
              <iframe
                title="Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-122.408%2C37.788%2C-122.395%2C37.795&layer=mapnik"
                className="absolute inset-0 h-full w-full grayscale-[20%]"
                loading="lazy"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-brand text-primary-foreground shrink-0">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-[0.2em] text-ink-soft">{label}</div>
        <div className="mt-1 font-medium">{value}</div>
      </div>
    </div>
  );
}
