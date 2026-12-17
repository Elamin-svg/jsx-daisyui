"use client";

import Button from "@registry/components/react/forms/button";
import Checkbox from "@registry/components/react/forms/checkbox";
import { Fieldset } from "@registry/components/react/forms/fieldset";
import { Input } from "@registry/components/react/forms/input";
import Textarea from "@registry/components/react/forms/textarea";
import Link from "@registry/components/react/navigation/link";

export function BlockContactForm() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Get in touch</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Tell us a bit about your project. We reply within one business day.
          </p>
        </div>

        <form className="mt-10 grid gap-4 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
          <Fieldset className="py-0">
            <Fieldset.Legend>First name</Fieldset.Legend>
            <Input name="first-name" autoComplete="given-name" required className="w-full" />
          </Fieldset>
          <Fieldset className="py-0">
            <Fieldset.Legend>Last name</Fieldset.Legend>
            <Input name="last-name" autoComplete="family-name" required className="w-full" />
          </Fieldset>
          <Fieldset className="py-0 sm:col-span-2">
            <Fieldset.Legend>Email</Fieldset.Legend>
            <Input type="email" name="email" autoComplete="email" required className="w-full" />
          </Fieldset>
          <Fieldset className="py-0 sm:col-span-2">
            <Fieldset.Legend>Message</Fieldset.Legend>
            <Textarea name="message" rows={5} required className="w-full" placeholder="What are you working on?" />
          </Fieldset>
          <label className="flex items-start gap-3 text-sm text-base-content/70 sm:col-span-2">
            <Checkbox required className="mt-0.5" />
            <span>
              I agree to the{" "}
              <Link href="#">
                privacy policy
              </Link>
              .
            </span>
          </label>
          <Button type="submit" color="primary" className="sm:col-span-2">
            Send message
          </Button>
        </form>
      </div>
    </section>
  );
}
