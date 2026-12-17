import { Accordion } from "@registry/components/react/data-display/accordion";
import { Avatar } from "@registry/components/react/data-display/avatar";
import Button from "@registry/components/react/forms/button";

const FAQS = [
  { q: "What does onboarding include?", a: "A kickoff call, data import from your current tool and two training sessions for your team." },
  { q: "Can we try it with real data?", a: "Yes. Every trial runs on a private workspace you can keep if you decide to buy." },
  { q: "Do you sign a DPA?", a: "We sign our standard DPA on request and review custom terms for Enterprise plans." },
  { q: "Is SSO included?", a: "SAML and SCIM come with the Business and Enterprise plans at no extra cost." },
];

export function BlockFaqContact() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Questions from buyers
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[3fr_2fr]">
          <Accordion>
            {FAQS.map((faq, index) => (
              <Accordion.Item key={faq.q} icon="plus" defaultOpen={index === 0} className="first:mt-0">
                <Accordion.Trigger>{faq.q}</Accordion.Trigger>
                <Accordion.Content className="text-base text-base-content/70">{faq.a}</Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion>

          <aside className="flex flex-col rounded-box bg-base-200 p-6 sm:p-8 lg:self-start">
            <Avatar
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt=""
              size="sm"
              status="online"
            />
            <h3 className="mt-5 text-xl font-semibold">Talk to Nora from sales</h3>
            <p className="mt-2 text-base-content/70">
              A 20-minute call to see if we fit your team. No slides, just your
              questions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button color="primary">Book a call</Button>
              <Button variant="ghost">Email us</Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
