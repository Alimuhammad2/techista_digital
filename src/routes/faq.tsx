import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { faqs } from "@/data/site";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Techista Digital" },
      { name: "description", content: "Answers to common questions about working with Techista Digital." },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  return (
    <>
      <PageHeader
        eyebrow="Frequently asked"
        title={
          <>
            Everything you might
            <br />
            <span className="text-gradient-brand">want to ask, first.</span>
          </>
        }
        subtitle="Short, honest answers about how we work, what we charge, and what to expect."
      />

      <section className="container-x pb-24">
        <div className="max-w-3xl mx-auto">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
