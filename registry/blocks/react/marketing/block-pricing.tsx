import Badge from "@registry/components/react/data-display/badge";
import { Card } from "@registry/components/react/data-display/card";
import Button from "@registry/components/react/forms/button";

type Plan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    description: "For side projects and trying things out.",
    features: ["1 project", "Community support", "Basic analytics"],
    cta: "Start for free",
  },
  {
    name: "Pro",
    price: "$19",
    description: "For growing products with real users.",
    features: [
      "Unlimited projects",
      "Email support",
      "Advanced analytics",
      "Custom domains",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Team",
    price: "$49",
    description: "For teams that need control and scale.",
    features: [
      "Everything in Pro",
      "Roles and permissions",
      "Audit log",
      "Priority support",
    ],
    cta: "Contact sales",
  },
];

export function BlockPricing() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Simple pricing that grows with you
          </h2>
          <p className="mt-4 text-pretty text-base-content/70">
            Start free. Upgrade when you need more.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              variant="border"
              className={
                plan.featured
                  ? "border-primary shadow-lg md:-mt-2"
                  : "border-base-300"
              }
            >
              <Card.Body className="gap-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    {plan.featured && (
                      <Badge color="primary" size="sm">
                        Most popular
                      </Badge>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-base-content/70">
                    {plan.description}
                  </p>
                </div>

                <p className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-sm text-base-content/60">/ month</span>
                </p>

                <ul className="space-y-2 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4 shrink-0 text-success"
                        aria-hidden="true"
                      >
                        <path d="m5 12 5 5 9-10" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  block
                  color={plan.featured ? "primary" : "default"}
                  variant={plan.featured ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </Card.Body>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
