"use client";

import Button from "@registry/components/react/forms/button";
import { Fieldset } from "@registry/components/react/forms/fieldset";
import { Input } from "@registry/components/react/forms/input";
import Select from "@registry/components/react/forms/select";
import Textarea from "@registry/components/react/forms/textarea";

const DETAILS = [
  { label: "Email", value: "hello@lumen.example", icon: "M3 6h18v12H3zM3 7l9 6 9-6" },
  { label: "Phone", value: "+49 30 1234 5678", icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
  { label: "Office", value: "Torstraße 1, 10119 Berlin", icon: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
];

export function BlockContactSplit() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Talk to our team</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Questions about plans, a demo for your team or help with a
            migration. Pick whatever is easiest.
          </p>
          <ul className="mt-10 flex flex-col gap-6">
            {DETAILS.map((item) => (
              <li key={item.label} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-field bg-base-100 text-primary shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                </span>
                <div>
                  <p className="text-sm text-base-content/60">{item.label}</p>
                  <p className="font-medium">{item.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="rounded-box bg-base-100 p-6 shadow-sm sm:p-8" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Fieldset className="py-0">
              <Fieldset.Legend>Name</Fieldset.Legend>
              <Input name="name" autoComplete="name" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-0">
              <Fieldset.Legend>Work email</Fieldset.Legend>
              <Input type="email" name="email" autoComplete="email" required className="w-full" />
            </Fieldset>
            <Fieldset className="py-0 sm:col-span-2">
              <Fieldset.Legend>Topic</Fieldset.Legend>
              <Select name="topic" defaultValue="demo" className="w-full">
                <option value="demo">Book a demo</option>
                <option value="pricing">Pricing question</option>
                <option value="migration">Help with migration</option>
                <option value="other">Something else</option>
              </Select>
            </Fieldset>
            <Fieldset className="py-0 sm:col-span-2">
              <Fieldset.Legend>Message</Fieldset.Legend>
              <Textarea name="message" rows={4} className="w-full" />
            </Fieldset>
          </div>
          <Button type="submit" color="primary" block className="mt-6">
            Send
          </Button>
        </form>
      </div>
    </section>
  );
}
