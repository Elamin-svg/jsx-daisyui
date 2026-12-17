"use client";

import Button from "@registry/components/react/forms/button";
import { Input } from "@registry/components/react/forms/input";

export function BlockCtaNewsletter() {
  return (
    <section className="w-full bg-base-100 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-box bg-base-200 p-6 sm:p-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Get the recipe of the week
          </h2>
          <p className="mt-3 text-lg text-pretty text-base-content/70">
            One tested recipe every Sunday, with a shopping list you can send to
            your phone.
          </p>
        </div>

        <div>
          <form
            className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_max-content]"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="cta-email" className="sr-only">
              Email address
            </label>
            <Input id="cta-email" type="email" required autoComplete="email" placeholder="you@example.com" className="w-full" />
            <Button type="submit" color="primary">
              Send me recipes
            </Button>
          </form>
          <p className="mt-3 text-sm text-base-content/60">
            Join 31,000 home cooks. Unsubscribe with one click.
          </p>
        </div>
      </div>
    </section>
  );
}
