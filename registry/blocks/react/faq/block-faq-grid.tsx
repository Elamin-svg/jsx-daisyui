import Link from "@registry/components/react/navigation/link";

const FAQS = [
  { q: "Who is the course for?", a: "Developers with some JavaScript experience who want to build and ship full apps on their own." },
  { q: "How long do I have access?", a: "Forever, including every future update to the course material." },
  { q: "Is there a certificate?", a: "Yes. Finish the final project and you receive a certificate with a link employers can verify." },
  { q: "Can my employer pay?", a: "We issue invoices with your company details and accept bank transfer for team licenses." },
  { q: "What if it isn't for me?", a: "Ask for a refund within 30 days and you get every cent back, no questions asked." },
  { q: "Do I get help when stuck?", a: "Post in the community and a mentor answers within 24 hours on weekdays." },
];

export function BlockFaqGrid() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Before you enroll
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            The questions students ask us most, all in one place.
          </p>
        </div>

        <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {FAQS.map((faq) => (
            <div key={faq.q}>
              <dt className="font-semibold">{faq.q}</dt>
              <dd className="mt-2 text-pretty text-base-content/70">{faq.a}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-14 text-base-content/70">
          Something else?{" "}
          <Link href="#" color="primary" className="font-medium">
            Email the team
          </Link>
        </p>
      </div>
    </section>
  );
}
