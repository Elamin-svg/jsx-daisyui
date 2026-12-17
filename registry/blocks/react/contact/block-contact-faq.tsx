"use client";

import { Accordion } from "@registry/components/react/data-display/accordion";
import Button from "@registry/components/react/forms/button";
import { Input } from "@registry/components/react/forms/input";
import Textarea from "@registry/components/react/forms/textarea";

const FAQS = [
  { q: "When will I hear back?", a: "Within one business day, usually much sooner." },
  { q: "Can I book a call instead?", a: "Yes, mention a few times that suit you in your message." },
  { q: "Do you work with agencies?", a: "We have a partner program with shared billing and co-branding." },
];

export function BlockContactFaq() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Send us a note</h2>
          <form className="mt-8 flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="contact-faq-email" className="sr-only">
              Email
            </label>
            <Input id="contact-faq-email" type="email" autoComplete="email" required placeholder="Email" className="w-full" />
            <label htmlFor="contact-faq-message" className="sr-only">
              Message
            </label>
            <Textarea id="contact-faq-message" rows={5} required placeholder="How can we help?" className="w-full" />
            <Button type="submit" color="primary" className="self-start">
              Send message
            </Button>
          </form>
        </div>

        <div>
          <h3 className="text-lg font-semibold">Before you write</h3>
          <Accordion className="mt-2">
            {FAQS.map((faq) => (
              <Accordion.Item key={faq.q} icon="arrow">
                <Accordion.Trigger>{faq.q}</Accordion.Trigger>
                <Accordion.Content className="text-base text-base-content/70">{faq.a}</Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
