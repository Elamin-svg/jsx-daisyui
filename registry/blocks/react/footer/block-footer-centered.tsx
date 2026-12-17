import { Footer } from "@registry/components/react/layout/footer";
import Link from "@registry/components/react/navigation/link";

const LINKS = ["About", "Blog", "Jobs", "Press", "Privacy", "Terms"];

const SOCIAL = [
  { label: "GitHub", path: "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" },
  { label: "LinkedIn", path: "M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm6 0h3v1.7c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.5 2.2 4.5 5.3V21h-3v-6.2c0-1.5-.2-3.2-2.2-3.2s-2.8 1.5-2.8 3.2V21H9V9Z" },
  { label: "RSS feed", path: "M5 3a16 16 0 0 1 16 16h-3A13 13 0 0 0 5 6V3Zm0 6a10 10 0 0 1 10 10h-3a7 7 0 0 0-7-7V9Zm1.5 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" },
];

export function BlockFooterCentered() {
  return (
    <div className="w-full bg-base-200">
      <Footer center className="mx-auto max-w-6xl gap-8 px-6 py-14">
        <a href="#" className="flex items-center gap-2 text-lg font-bold">
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
          </svg>
          Orbit
        </a>
        <Footer.Nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {LINKS.map((link) => (
            <Link key={link} href="#" variant="hover">
              {link}
            </Link>
          ))}
        </Footer.Nav>
        <Footer.Nav aria-label="Social" className="flex gap-2">
          {SOCIAL.map((item) => (
            <Link key={item.label} href="#" aria-label={item.label} variant="hover" className="grid size-9 place-items-center rounded-field text-base-content/70 transition-colors duration-150 ease-out hover:bg-base-300 hover:text-base-content">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
                <path d={item.path} />
              </svg>
            </Link>
          ))}
        </Footer.Nav>
        <p className="text-sm text-base-content/60">© 2026 Orbit Labs. All rights reserved.</p>
      </Footer>
    </div>
  );
}
