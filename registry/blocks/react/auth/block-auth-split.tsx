"use client";

import Button from "@registry/components/react/forms/button";
import { Fieldset } from "@registry/components/react/forms/fieldset";
import { Input } from "@registry/components/react/forms/input";
import Link from "@registry/components/react/navigation/link";

export function BlockAuthSplit() {
  return (
    <section className="grid min-h-[40rem] w-full bg-base-100 lg:grid-cols-2">
      <div className="flex flex-col px-6 py-10 sm:px-12">
        <a href="#" className="flex items-center gap-2 text-lg font-bold">
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
            <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
          </svg>
          Lumen
        </a>

        <div className="mx-auto my-auto w-full max-w-sm py-12">
          <h2 className="text-3xl font-bold tracking-tight">Sign in</h2>
          <p className="mt-2 text-base-content/70">Good to see you again.</p>

          <form className="mt-8 flex flex-col gap-1" onSubmit={(event) => event.preventDefault()}>
            <Fieldset className="py-1">
              <Fieldset.Legend>Email</Fieldset.Legend>
              <Input type="email" name="email" autoComplete="email" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-1">
              <Fieldset.Legend className="flex w-full justify-between">
                Password
                <Link href="#" variant="hover" className="text-xs font-normal text-base-content/70">
                  Forgot password?
                </Link>
              </Fieldset.Legend>
              <Input type="password" name="password" autoComplete="current-password" required className="w-full" />
            </Fieldset>
            <Button type="submit" color="primary" block className="mt-4">
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-sm text-base-content/70">
            New here?{" "}
            <Link href="#" color="primary" className="font-medium">
              Create an account
            </Link>
          </p>
        </div>
      </div>

      <div className="relative hidden p-3 lg:block">
        <div className="relative size-full overflow-hidden rounded-box">
          <img
            src="/images/blocks/photo-violet.svg"
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral/90 via-neutral/20 to-transparent" />
          <figure className="absolute inset-x-0 bottom-0 p-10 text-neutral-content">
            <blockquote className="text-xl font-medium text-balance">
              &ldquo;Lumen is the first tool our whole company opens every
              morning.&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm text-neutral-content/80">Maya Lindqvist, Northwind</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
