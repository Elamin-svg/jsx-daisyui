import { Footer } from "@registry/components/react/layout/footer";
import Link from "@registry/components/react/navigation/link";

const COLUMNS = [
  { title: "Studio", links: ["Work", "Services", "About", "Careers"] },
  { title: "Follow", links: ["Instagram", "Dribbble", "LinkedIn"] },
];

export function BlockFooterWordmark() {
  return (
    <div className="w-full overflow-hidden bg-neutral text-neutral-content">
      <div className="mx-auto max-w-6xl px-6 pt-14">
        <Footer className="gap-y-10 sm:footer-horizontal">
          <Footer.Aside className="max-w-sm">
            <p className="text-2xl font-semibold tracking-tight text-balance">Have a project in mind? Let&apos;s make it real.</p>
            <Link href="mailto:hello@oakandash.example" variant="hover" className="mt-4 text-lg text-neutral-content/80">
              hello@oakandash.example
            </Link>
          </Footer.Aside>
          {COLUMNS.map((column) => (
            <Footer.Nav key={column.title} aria-label={column.title}>
              <Footer.Title className="opacity-60">{column.title}</Footer.Title>
              {column.links.map((link) => (
                <Link key={link} href="#" variant="hover">
                  {link}
                </Link>
              ))}
            </Footer.Nav>
          ))}
        </Footer>

        <div className="mt-14 flex flex-wrap justify-between gap-2 text-sm text-neutral-content/60">
          <p>© 2026 Oak&amp;Ash Studio</p>
          <p>Copenhagen · Lisbon</p>
        </div>
        <p
          aria-hidden="true"
          className="mt-4 -mb-[0.2em] text-[clamp(4rem,19vw,14rem)] leading-none font-black tracking-tighter uppercase select-none"
        >
          Oak&amp;Ash
        </p>
      </div>
    </div>
  );
}
