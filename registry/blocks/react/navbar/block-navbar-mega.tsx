import Button from "@registry/components/react/forms/button";
import { Dropdown } from "@registry/components/react/forms/dropdown";
import { Menu } from "@registry/components/react/navigation/menu";
import { Navbar } from "@registry/components/react/navigation/navbar";

const PRODUCTS = [
  { title: "Analytics", description: "See what your users do", icon: "M4 19V9m6 10V5m6 14v-7m4 7H2" },
  { title: "Automations", description: "Run work while you sleep", icon: "M13 3 5 14h6l-1 7 8-11h-6l1-7Z" },
  { title: "Security", description: "SSO, audit logs and roles", icon: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" },
  { title: "Integrations", description: "Connect 120+ tools", icon: "M9 4v4m6-4v4M7 8h10v4a5 5 0 0 1-10 0V8Zm5 9v3" },
];

export function BlockNavbarMega() {
  return (
    <div className="min-h-[28rem] w-full bg-base-200">
      <header className="bg-base-100 shadow-sm">
        <Navbar className="mx-auto max-w-6xl px-4">
          <Navbar.Start className="gap-4">
            <a href="#" className="flex items-center gap-2 px-2 text-lg font-bold">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 text-primary" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
              </svg>
              Orbit
            </a>

            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
              <Dropdown>
                <Button variant="ghost" size="sm" className="gap-1 font-normal">
                  Product
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-4" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Button>
                <Dropdown.Content className="z-10 mt-3 grid w-[34rem] grid-cols-2 gap-1 p-2 shadow-lg">
                  {PRODUCTS.map((item) => (
                    <Dropdown.Item key={item.title} href="#" className="[&>a]:items-start [&>a]:gap-3 [&>a]:py-2.5">
                      <span className="grid size-9 shrink-0 place-items-center rounded-field bg-base-200">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                          <path d={item.icon} />
                        </svg>
                      </span>
                      <span>
                        <span className="block font-medium">{item.title}</span>
                        <span className="block text-sm text-base-content/60">{item.description}</span>
                      </span>
                    </Dropdown.Item>
                  ))}
                  <Dropdown.Item href="#" className="col-span-2 mt-1 [&>a]:justify-between [&>a]:bg-base-200 [&>a]:py-3">
                    <span>
                      <span className="block font-medium">What&apos;s new in Orbit 3</span>
                      <span className="block text-sm text-base-content/60">Read the release notes</span>
                    </span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-4 rtl:rotate-180" aria-hidden="true">
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  </Dropdown.Item>
                </Dropdown.Content>
              </Dropdown>
              <Menu direction="horizontal" size="sm" className="gap-1 p-0">
                <Menu.Item>
                  <a href="#">Customers</a>
                </Menu.Item>
                <Menu.Item>
                  <a href="#">Pricing</a>
                </Menu.Item>
              </Menu>
            </nav>
          </Navbar.Start>

          <Navbar.End className="gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
              Log in
            </Button>
            <Button color="primary" size="sm">
              Start free
            </Button>
          </Navbar.End>
        </Navbar>
      </header>
    </div>
  );
}
