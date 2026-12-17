import Badge from "@registry/components/react/data-display/badge";
import Button from "@registry/components/react/forms/button";
import { Dropdown } from "@registry/components/react/forms/dropdown";
import { Menu } from "@registry/components/react/navigation/menu";
import { Navbar } from "@registry/components/react/navigation/navbar";

const LINKS = [
  { label: "Features", href: "#" },
  { label: "Integrations", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Changelog", href: "#", badge: "New" },
];

export function BlockNavbarCentered() {
  return (
    <div className="min-h-80 w-full bg-base-200">
      <header className="border-b border-base-300 bg-base-100">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start>
            <Dropdown className="lg:hidden">
              <Button variant="ghost" shape="square" aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-5" aria-hidden="true">
                  <path d="M4 7h16M4 12h10M4 17h16" />
                </svg>
              </Button>
              <Dropdown.Content className="mt-3 w-56">
                {LINKS.map((link) => (
                  <Dropdown.Item key={link.label} href={link.href}>
                    {link.label}
                  </Dropdown.Item>
                ))}
              </Dropdown.Content>
            </Dropdown>
            <a href="#" className="flex items-center gap-2 px-2 text-lg font-bold">
              <span className="grid size-7 place-items-center rounded-field bg-primary text-sm text-primary-content">
                L
              </span>
              Lumen
            </a>
          </Navbar.Start>

          <Navbar.Center className="hidden lg:flex">
            <nav aria-label="Main">
              <Menu direction="horizontal" className="gap-1">
                {LINKS.map((link) => (
                  <Menu.Item key={link.label}>
                    <a href={link.href}>
                      {link.label}
                      {link.badge && (
                        <Badge color="primary" variant="soft" size="xs">
                          {link.badge}
                        </Badge>
                      )}
                    </a>
                  </Menu.Item>
                ))}
              </Menu>
            </nav>
          </Navbar.Center>

          <Navbar.End className="gap-2">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button color="primary" size="sm">
              Sign up
            </Button>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
