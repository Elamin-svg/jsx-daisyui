import Button from "@registry/components/react/forms/button";
import { Dropdown } from "@registry/components/react/forms/dropdown";
import { Navbar } from "@registry/components/react/navigation/navbar";

const LINKS = [
  { label: "Work", description: "Selected projects" },
  { label: "Services", description: "What we do" },
  { label: "Studio", description: "The people" },
  { label: "Contact", description: "Start a project" },
];

export function BlockNavbarHamburger() {
  return (
    <div className="min-h-96 w-full bg-base-200">
      <header className="bg-base-100">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start>
            <a href="#" className="px-2 text-lg font-black tracking-tight uppercase">
              Oak&amp;Ash
            </a>
          </Navbar.Start>

          <Navbar.End className="gap-2">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex">
              Let&apos;s talk
            </Button>
            <Dropdown align="end">
              <Button variant="ghost" className="gap-2">
                Menu
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-5" aria-hidden="true">
                  <path d="M4 9h16M4 15h16" />
                </svg>
              </Button>
              <Dropdown.Content className="mt-3 w-72 p-3">
                {LINKS.map((link) => (
                  <Dropdown.Item key={link.label} href="#" className="[&>a]:flex [&>a]:flex-col [&>a]:items-start [&>a]:gap-0 [&>a]:py-2">
                    <span className="text-lg font-semibold">{link.label}</span>
                    <span className="text-sm text-base-content/60">{link.description}</span>
                  </Dropdown.Item>
                ))}
              </Dropdown.Content>
            </Dropdown>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
