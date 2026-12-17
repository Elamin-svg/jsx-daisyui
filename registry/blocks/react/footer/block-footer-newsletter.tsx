"use client";

import Button from "@registry/components/react/forms/button";
import { Input } from "@registry/components/react/forms/input";
import { Footer } from "@registry/components/react/layout/footer";
import Link from "@registry/components/react/navigation/link";

const COLUMNS = [
  { title: "Shop", links: ["New in", "Bestsellers", "Gift cards", "Sale"] },
  { title: "Help", links: ["Shipping", "Returns", "Size guide", "Contact"] },
  { title: "About", links: ["Our story", "Materials", "Stores", "Journal"] },
];

export function BlockFooterNewsletter() {
  return (
    <div className="w-full bg-base-100 px-6 pt-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 rounded-box bg-base-200 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Join the list</h2>
            <p className="mt-1 text-base-content/70">New drops and 10% off your first order.</p>
          </div>
          <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <Input id="footer-email" type="email" autoComplete="email" required placeholder="you@example.com" className="w-full" />
            <Button type="submit" color="primary">
              Subscribe
            </Button>
          </form>
        </div>

        <Footer className="gap-y-10 py-12 sm:footer-horizontal">
          <Footer.Aside>
            <a href="#" className="font-serif text-2xl font-semibold italic">
              Fieldnote
            </a>
            <p className="mt-2 max-w-60 text-base-content/70">Clothes made slowly, in small batches, in Porto.</p>
          </Footer.Aside>
          {COLUMNS.map((column) => (
            <Footer.Nav key={column.title} aria-label={column.title}>
              <Footer.Title>{column.title}</Footer.Title>
              {column.links.map((link) => (
                <Link key={link} href="#" variant="hover">
                  {link}
                </Link>
              ))}
            </Footer.Nav>
          ))}
        </Footer>

        <p className="border-t border-base-300 py-6 text-sm text-base-content/60">© 2026 Fieldnote. Made in Portugal.</p>
      </div>
    </div>
  );
}
