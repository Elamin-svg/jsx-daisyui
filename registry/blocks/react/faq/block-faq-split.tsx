import { Accordion } from "@registry/components/react/data-display/accordion";
import Button from "@registry/components/react/forms/button";

const FAQS = [
  { q: "How long does shipping take?", a: "Orders ship within one business day. Delivery takes 2–4 days in the EU and 5–8 days elsewhere." },
  { q: "What is your return policy?", a: "Return any unused item within 30 days for a full refund. Return shipping is free in the EU." },
  { q: "Are your materials sustainable?", a: "All fabrics are certified organic or recycled. We publish the full supplier list on our impact page." },
  { q: "Do you ship internationally?", a: "We ship to 46 countries. Duties are included in the price at checkout, so there are no surprises." },
  { q: "How do I find my size?", a: "Each product page has a size guide with measurements in cm and inches, plus notes on fit from our team." },
];

export function BlockFaqSplit() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:sticky lg:top-8 lg:self-start">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Questions, answered
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Shipping, returns and sizing. Can&apos;t find what you need? Our team
            is here seven days a week.
          </p>
          <Button color="primary" className="mt-6">
            Chat with us
          </Button>
        </div>

        <Accordion className="-mt-2">
          {FAQS.map((faq) => (
            <Accordion.Item key={faq.q} icon="arrow" className="border-none shadow-sm">
              <Accordion.Trigger>{faq.q}</Accordion.Trigger>
              <Accordion.Content className="text-base text-base-content/70">{faq.a}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
