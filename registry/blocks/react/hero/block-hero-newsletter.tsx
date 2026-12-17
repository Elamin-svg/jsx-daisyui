"use client";

import { Avatar } from "@registry/components/react/data-display/avatar";
import Button from "@registry/components/react/forms/button";
import { Input } from "@registry/components/react/forms/input";
import Link from "@registry/components/react/navigation/link";

const MEMBERS = [
  "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
  "https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp",
  "https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp",
];

export function BlockHeroNewsletter() {
  return (
    <section className="w-full bg-base-100">
      <div className="px-6 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            The weekly letter for people who build interfaces
          </h1>
          <p className="mt-5 text-lg text-pretty text-base-content/70">
            One short email every Friday with patterns, teardowns and the
            components we shipped that week. Read in five minutes.
          </p>

          <form
            className="mt-8 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-[1fr_max-content]"
            onSubmit={(event) => event.preventDefault()}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <Input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="w-full"
            />
            <Button type="submit" color="primary">
              Subscribe
            </Button>
          </form>
          <p className="mt-3 text-sm text-base-content/60">
            By subscribing you agree to our{" "}
            <Link href="#">
              terms
            </Link>
            . Unsubscribe anytime.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <Avatar.Group className="-space-x-3!">
              {MEMBERS.map((src) => (
                <Avatar key={src} src={src} alt="" size="xs" />
              ))}
            </Avatar.Group>
            <p className="text-sm text-base-content/70">
              Read by <span className="font-semibold text-base-content tabular-nums">8,400+</span>{" "}
              designers and engineers
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <img
          src="/images/blocks/ui-dashboard.svg"
          alt="A desk with a laptop showing a design file"
          className="aspect-video w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
        />
      </div>
    </section>
  );
}
