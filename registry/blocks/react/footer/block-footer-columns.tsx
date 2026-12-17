import { Footer } from "@registry/components/react/layout/footer";
import Link from "@registry/components/react/navigation/link";

const COLUMNS = [
  { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Resources", links: ["Docs", "Guides", "Community", "Status"] },
];

export function BlockFooterColumns() {
  return (
    <div className="w-full bg-base-200">
      <Footer className="mx-auto max-w-6xl gap-y-10 px-6 py-14 sm:footer-horizontal">
        <Footer.Aside className="max-w-xs">
          <a href="#" className="flex items-center gap-2 text-lg font-bold">
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
              <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
            </svg>
            Lumen
          </a>
          <p className="mt-3 text-base-content/70">Project planning for teams who would rather be building.</p>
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

      <div className="border-t border-base-300">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-base-content/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Lumen GmbH. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="#" variant="hover">Privacy</Link>
            <Link href="#" variant="hover">Terms</Link>
            <Link href="#" variant="hover">Cookies</Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
