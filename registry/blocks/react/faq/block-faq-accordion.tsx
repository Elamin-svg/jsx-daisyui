import { Accordion } from "@registry/components/react/data-display/accordion";
import Button from "@registry/components/react/forms/button";

const FAQS = [
  { q: "Is there a free plan?", a: "Yes. The free plan includes up to three projects and two team members, with no time limit." },
  { q: "Can I change plans later?", a: "Any time. Upgrades apply right away; downgrades take effect at the end of your billing period." },
  { q: "Where is my data stored?", a: "In the EU by default, with a US region available on the Business plan. Data is encrypted at rest and in transit." },
  { q: "Do you offer discounts for non-profits?", a: "Registered non-profits and schools get 50% off any paid plan. Write to us with proof of status." },
  { q: "How do I cancel?", a: "From Settings → Billing. You keep access until the end of the period and can export everything." },
];

export function BlockFaqAccordion() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Everything about plans, billing and your data.
          </p>
        </div>

        <Accordion joined className="mt-10 w-full">
          {FAQS.map((faq, index) => (
            <Accordion.Item key={faq.q} joined icon="plus" defaultOpen={index === 0}>
              <Accordion.Trigger>{faq.q}</Accordion.Trigger>
              <Accordion.Content className="text-base-content/70">{faq.a}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold">Still have questions?</h3>
          <p className="mt-2 text-base-content/70">We reply within a few hours, every day.</p>
          <Button variant="outline" className="mt-5">
            Contact support
          </Button>
        </div>
      </div>
    </section>
  );
}
