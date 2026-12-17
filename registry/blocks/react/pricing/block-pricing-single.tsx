import Button from "@registry/components/react/forms/button";

const INCLUDED = [
  "Every feature, no tiers",
  "Unlimited projects and guests",
  "10 GB storage per person",
  "Daily backups for 90 days",
  "SSO and two-factor sign-in",
  "Support from real people",
];

export function BlockPricingSingle() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            One plan. Everything included.
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            No feature gates and no sales call. Pay per person and add or remove
            seats any time.
          </p>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-box border border-base-300 md:grid-cols-[3fr_2fr]">
          <div className="p-6 sm:p-10">
            <h3 className="text-xl font-semibold">What you get</h3>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center bg-base-200 p-6 text-center sm:p-10">
            <p className="text-sm font-medium text-base-content/70">Per person, per month</p>
            <p className="mt-4 text-6xl font-bold tracking-tight tabular-nums">$12</p>
            <p className="mt-2 text-sm text-base-content/60">Billed yearly, or $15 monthly</p>
            <Button color="primary" block className="mt-8">
              Start 30-day trial
            </Button>
            <p className="mt-3 text-xs text-base-content/60">No card needed for the trial.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
