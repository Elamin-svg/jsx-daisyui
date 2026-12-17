"use client";

import { useState } from "react";
import Button from "@registry/components/react/forms/button";
import { Input } from "@registry/components/react/forms/input";

export function BlockAuthMagic() {
  const [sentTo, setSentTo] = useState<string | null>(null);

  return (
    <section className="grid w-full place-items-center bg-base-200 px-6 py-20">
      <div className="w-full max-w-sm text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-base-100 text-primary shadow-sm">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
            <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
          </svg>
        </span>

        {sentTo ? (
          <div aria-live="polite">
            <h2 className="mt-6 text-2xl font-bold">Check your inbox</h2>
            <p className="mt-2 text-pretty text-base-content/70">
              We sent a sign-in link to <span className="font-medium text-base-content">{sentTo}</span>. It
              expires in 15 minutes.
            </p>
            <Button variant="ghost" size="sm" className="mt-6" onClick={() => setSentTo(null)}>
              Use a different email
            </Button>
          </div>
        ) : (
          <div>
            <h2 className="mt-6 text-2xl font-bold">Sign in without a password</h2>
            <p className="mt-2 text-pretty text-base-content/70">
              Enter your email and we&apos;ll send you a link that signs you in.
            </p>
            <form
              className="mt-8 flex flex-col gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                setSentTo(String(data.get("email")));
              }}
            >
              <label htmlFor="magic-email" className="sr-only">
                Email address
              </label>
              <Input id="magic-email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" className="w-full" />
              <Button type="submit" color="primary" block>
                Email me a link
              </Button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
