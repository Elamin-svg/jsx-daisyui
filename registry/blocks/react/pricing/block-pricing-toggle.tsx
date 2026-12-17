"use client";

import { useState } from "react";
import Badge from "@registry/components/react/data-display/badge";
import Button from "@registry/components/react/forms/button";
import Toggle from "@registry/components/react/forms/toggle";

const PLANS = [
  { name: "Solo", monthly: 9, yearly: 7, description: "For freelancers getting organised.", features: ["1 user", "10 projects", "Email support"] },
  { name: "Team", monthly: 29, yearly: 23, description: "For small teams that share work.", features: ["Up to 10 users", "Unlimited projects", "Shared calendars", "Priority support"], featured: true },
  { name: "Company", monthly: 79, yearly: 63, description: "For larger teams with admins.", features: ["Unlimited users", "SSO and audit log", "Custom roles", "Dedicated manager"] },
];

export function BlockPricingToggle() {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Simple pricing that grows with you
          </h2>
          <div className="mt-6 inline-flex items-center gap-3 text-sm">
            <label htmlFor="pricing-period" className={yearly ? "text-base-content/60" : "font-semibold"}>
              Monthly
            </label>
            <Toggle
              id="pricing-period"
              color="primary"
              checked={yearly}
              onChange={(event) => setYearly(event.target.checked)}
              aria-label="Bill yearly"
            />
            <span className={yearly ? "font-semibold" : "text-base-content/60"}>Yearly</span>
            <Badge color="success" variant="soft" size="sm">
              Save 20%
            </Badge>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 lg:grid-cols-3 lg:items-center">
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={`flex flex-col rounded-box p-6 sm:p-8 ${plan.featured ? "bg-neutral text-neutral-content shadow-xl lg:py-12" : "bg-base-100 shadow-sm"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                {plan.featured && (
                  <Badge color="primary" size="sm">
                    Most popular
                  </Badge>
                )}
              </div>
              <p className="mt-2 text-sm opacity-70">{plan.description}</p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight tabular-nums">
                  ${yearly ? plan.yearly : plan.monthly}
                </span>
                <span className="text-sm opacity-70">/ user / month</span>
              </p>
              <p className="mt-1 text-sm opacity-60">{yearly ? "Billed yearly" : "Billed monthly"}</p>

              <ul className="mt-8 flex flex-col gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 text-success" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button color={plan.featured ? "primary" : undefined} variant={plan.featured ? undefined : "outline"} block className="mt-8">
                Start with {plan.name}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
