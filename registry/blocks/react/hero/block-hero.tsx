"use client";

import Badge from "@registry/components/react/data-display/badge";
import Button from "@registry/components/react/forms/button";
import { Input } from "@registry/components/react/forms/input";
import Join from "@registry/components/react/layout/join";

const STATS = [
  { value: "12k+", label: "Teams shipping" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9/5", label: "Average rating" },
];

export function BlockHero() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Badge color="primary" variant="soft" size="sm">
          New: v2 is out
        </Badge>

        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
          Launch your product in days, not months
        </h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-base-content/70">
          Everything you need to go from idea to paying customers. Auth,
          billing and analytics are ready on day one.
        </p>

        <form
          className="mt-8 w-full max-w-md"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="hero-email" className="sr-only">
            Email address
          </label>
          <Join className="w-full">
            <Input
              id="hero-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="join-item w-full"
            />
            <Button type="submit" color="primary" className="join-item">
              Get early access
            </Button>
          </Join>
        </form>
        <p className="mt-3 text-sm text-base-content/60">
          Free for 14 days. No credit card required.
        </p>

        <dl className="mt-12 grid w-full grid-cols-3 gap-4 border-t border-base-300 pt-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="text-sm text-base-content/60">{stat.label}</dt>
              <dd className="order-first text-2xl font-bold tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
