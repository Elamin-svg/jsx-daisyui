import Button from "@registry/components/react/forms/button";
import { Dropdown } from "@registry/components/react/forms/dropdown";
import { Menu } from "@registry/components/react/navigation/menu";
import { Navbar } from "@registry/components/react/navigation/navbar";

const LINKS = ["Product", "Pricing", "Customers", "Docs"];

export function BlockNavbarSimple() {
  return (
    <div className="min-h-80 w-full bg-base-200">
      <header className="bg-base-100 shadow-sm">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start>
            <a href="#" className="flex items-center gap-2 px-2 text-lg font-bold">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
                <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
              </svg>
              Lumen
            </a>
          </Navbar.Start>

          <Navbar.End className="gap-2">
            <nav aria-label="Main" className="hidden md:block">
              <Menu direction="horizontal" className="gap-1">
                {LINKS.map((link) => (
                  <Menu.Item key={link}>
                    <a href="#">{link}</a>
                  </Menu.Item>
                ))}
              </Menu>
            </nav>
            <Button color="primary" size="sm" className="hidden sm:inline-flex">
              Get started
            </Button>

            <Dropdown align="end" className="md:hidden">
              <Button variant="ghost" shape="square" aria-label="Open menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-5" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </Button>
              <Dropdown.Content className="mt-3 w-56">
                {LINKS.map((link) => (
                  <Dropdown.Item key={link} href="#">
                    {link}
                  </Dropdown.Item>
                ))}
                <Dropdown.Item anchor={false}>
                  <Button color="primary" size="sm" className="mt-2 sm:hidden">
                    Get started
                  </Button>
                </Dropdown.Item>
              </Dropdown.Content>
            </Dropdown>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
