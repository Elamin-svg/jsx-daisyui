"use client";

import { Card } from "@registry/components/react/data-display/card";
import Button from "@registry/components/react/forms/button";
import Checkbox from "@registry/components/react/forms/checkbox";
import { Fieldset } from "@registry/components/react/forms/fieldset";
import { Input } from "@registry/components/react/forms/input";
import Link from "@registry/components/react/navigation/link";

export function BlockAuthSignup() {
  return (
    <section className="grid w-full place-items-center bg-base-200 px-6 py-16">
      <Card variant="border" className="w-full max-w-md border-base-300">
        <Card.Body className="gap-5 sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">Create your account</h2>
            <p className="mt-1 text-sm text-base-content/70">Free for 14 days. No card required.</p>
          </div>

          <form className="flex flex-col gap-1" onSubmit={(event) => event.preventDefault()}>
            <Fieldset className="py-1">
              <Fieldset.Legend>Full name</Fieldset.Legend>
              <Input name="name" autoComplete="name" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-1">
              <Fieldset.Legend>Work email</Fieldset.Legend>
              <Input type="email" name="email" autoComplete="email" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-1">
              <Fieldset.Legend>Password</Fieldset.Legend>
              <Input type="password" name="password" autoComplete="new-password" minLength={8} required className="w-full" />
              <Fieldset.Description>At least 8 characters.</Fieldset.Description>
            </Fieldset>
            <label className="mt-2 flex items-start gap-3 text-sm text-base-content/70">
              <Checkbox required size="sm" className="mt-0.5" />
              <span>
                I agree to the{" "}
                <Link href="#">
                  terms
                </Link>{" "}
                and{" "}
                <Link href="#">
                  privacy policy
                </Link>
                .
              </span>
            </label>
            <Button type="submit" color="primary" block className="mt-4">
              Create account
            </Button>
          </form>

          <p className="text-center text-sm text-base-content/70">
            Already have an account?{" "}
            <Link href="#" color="primary" className="font-medium">
              Sign in
            </Link>
          </p>
        </Card.Body>
      </Card>
    </section>
  );
}
