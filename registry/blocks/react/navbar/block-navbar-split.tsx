import Badge from "@registry/components/react/data-display/badge";
import Button from "@registry/components/react/forms/button";
import { Dropdown } from "@registry/components/react/forms/dropdown";
import { Indicator } from "@registry/components/react/layout/indicator";
import { Menu } from "@registry/components/react/navigation/menu";
import { Navbar } from "@registry/components/react/navigation/navbar";

const LINKS = ["Shop", "Collections", "Journal", "About"];

export function BlockNavbarSplit() {
  return (
    <div className="min-h-80 w-full bg-base-200">
      <header className="bg-base-100">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start>
            <Dropdown className="md:hidden">
              <Button variant="ghost" shape="square" aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-5" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </Button>
              <Dropdown.Content className="mt-3">
                {LINKS.map((link) => (
                  <Dropdown.Item key={link} href="#">
                    {link}
                  </Dropdown.Item>
                ))}
              </Dropdown.Content>
            </Dropdown>
            <nav aria-label="Main" className="hidden md:block">
              <Menu direction="horizontal" className="gap-1 px-0">
                {LINKS.map((link) => (
                  <Menu.Item key={link}>
                    <a href="#">{link}</a>
                  </Menu.Item>
                ))}
              </Menu>
            </nav>
          </Navbar.Start>

          <Navbar.Center>
            <a href="#" className="font-serif text-2xl font-semibold tracking-tight italic">
              Fieldnote
            </a>
          </Navbar.Center>

          <Navbar.End className="gap-1">
            <Button variant="ghost" shape="square" aria-label="Search" className="hidden sm:inline-flex">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" className="size-5" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </Button>
            <Indicator>
              <Indicator.Item>
                <Badge color="primary" size="xs" className="tabular-nums">
                  2
                </Badge>
              </Indicator.Item>
              <Button variant="ghost" shape="square" aria-label="Cart, 2 items">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d="M6 7h12l-1 13H7L6 7Z" />
                  <path d="M9 7a3 3 0 0 1 6 0" />
                </svg>
              </Button>
            </Indicator>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
