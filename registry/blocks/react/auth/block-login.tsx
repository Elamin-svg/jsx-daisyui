"use client";

import { Card } from "@registry/components/react/data-display/card";
import Button from "@registry/components/react/forms/button";
import Checkbox from "@registry/components/react/forms/checkbox";
import { Fieldset } from "@registry/components/react/forms/fieldset";
import { Input } from "@registry/components/react/forms/input";
import Divider from "@registry/components/react/layout/divider";
import Link from "@registry/components/react/navigation/link";

export function BlockLogin() {
  return (
    <section className="grid w-full place-items-center bg-base-200 px-6 py-16">
      <Card variant="border" className="w-full max-w-sm border-base-300">
        <Card.Body className="gap-5">
          <div>
            <h2 className="text-2xl font-bold">Welcome back</h2>
            <p className="mt-1 text-sm text-base-content/70">
              Sign in to continue to your dashboard.
            </p>
          </div>

          <Button variant="outline" block>
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
            </svg>
            Continue with GitHub
          </Button>

          <Divider className="my-0 text-xs text-base-content/60">
            or use your email
          </Divider>

          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => event.preventDefault()}
          >
            <Fieldset className="gap-1 py-0">
              <label htmlFor="login-email" className="label">
                Email
              </label>
              <Input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className="w-full"
              />
            </Fieldset>

            <Fieldset className="gap-1 py-0">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="label">
                  Password
                </label>
                <Link href="#" variant="hover" className="text-xs">
                  Forgot password?
                </Link>
              </div>
              <Input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full"
              />
            </Fieldset>

            <label className="label cursor-pointer gap-2 text-sm">
              <Checkbox size="sm" name="remember" />
              Keep me signed in
            </label>

            <Button type="submit" color="primary" block>
              Sign in
            </Button>
          </form>

          <p className="text-center text-sm text-base-content/70">
            No account yet?{" "}
            <Link href="#" color="primary">
              Create one
            </Link>
          </p>
        </Card.Body>
      </Card>
    </section>
  );
}
