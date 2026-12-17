import Button from "@registry/components/react/forms/button";

const PLANS = [
  {
    name: "Personal",
    price: "$0",
    period: "free forever",
    description: "Everything you need to track your own habits.",
    features: ["Unlimited habits", "Streaks and reminders", "Sync on 2 devices"],
  },
  {
    name: "Plus",
    price: "$4",
    period: "per month",
    description: "For people who want the full picture.",
    features: ["Everything in Personal", "Yearly insights", "Unlimited devices", "Export to CSV"],
    featured: true,
  },
];

export function BlockPricingTwo() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Start free, upgrade when it sticks
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Most people stay on the free plan. That is fine with us.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={`flex flex-col rounded-box bg-base-100 p-6 shadow-sm sm:p-8 ${plan.featured ? "ring-2 ring-primary" : ""}`}
            >
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-base-content/70">{plan.description}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-tight tabular-nums">{plan.price}</span>
                <span className="text-sm text-base-content/60">{plan.period}</span>
              </p>
              <ul className="mt-8 flex grow flex-col gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 text-primary" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button color={plan.featured ? "primary" : undefined} variant={plan.featured ? undefined : "outline"} block className="mt-8">
                {plan.featured ? "Get Plus" : "Download free"}
              </Button>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-box bg-base-100 p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-semibold">Coaching a team or a class?</h3>
            <p className="mt-1 text-sm text-base-content/70">Group plans start at 10 people with a shared dashboard.</p>
          </div>
          <Button variant="ghost" className="shrink-0">
            See group plans
          </Button>
        </div>
      </div>
    </section>
  );
}
