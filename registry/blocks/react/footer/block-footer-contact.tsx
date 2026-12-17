import { Footer } from "@registry/components/react/layout/footer";
import Link from "@registry/components/react/navigation/link";
import Button from "@registry/components/react/forms/button";

const COLUMNS = [
  { title: "Treatments", links: ["Check-ups", "Cleaning", "Whitening", "Braces"] },
  { title: "Practice", links: ["Our dentists", "Prices", "Insurance", "Reviews"] },
];

const HOURS = [
  { days: "Mon–Thu", time: "8:00–19:00" },
  { days: "Fri", time: "8:00–16:00" },
  { days: "Sat", time: "9:00–13:00" },
];

export function BlockFooterContact() {
  return (
    <div className="w-full bg-base-200">
      <Footer className="mx-auto max-w-6xl gap-y-10 px-6 py-14 sm:footer-horizontal">
        <Footer.Aside className="max-w-xs">
          <a href="#" className="text-lg font-bold">
            Brightside Dental
          </a>
          <address className="mt-3 text-base-content/70 not-italic">
            Kastanienallee 12
            <br />
            10435 Berlin
          </address>
          <Link href="tel:+493012345678" variant="hover" className="mt-3 font-medium">
            +49 30 1234 5678
          </Link>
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
        <Footer.Nav aria-label="Opening hours">
          <Footer.Title>Opening hours</Footer.Title>
          <dl className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1">
            {HOURS.map((row) => (
              <div key={row.days} className="contents">
                <dt className="text-base-content/70">{row.days}</dt>
                <dd className="tabular-nums">{row.time}</dd>
              </div>
            ))}
          </dl>
          <Button color="primary" size="sm" className="mt-3">
            Book online
          </Button>
        </Footer.Nav>
      </Footer>
      <p className="mx-auto max-w-6xl border-t border-base-300 px-6 py-6 text-sm text-base-content/60">
        © 2026 Brightside Dental. Imprint · Privacy
      </p>
    </div>
  );
}
