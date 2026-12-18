"use client";

import { docsByGroup } from "@/lib/docs";
import { docHref, parseDocPath } from "@/lib/framework";
import { useDocsFramework } from "@/lib/use-docs-framework";
import { FrameworkSelect } from "@/components/docs/framework-select";
import GithubIcon from "@/components/icons/github";
import Button from "@registry/components/react/forms/button";
import { Drawer, useDrawer } from "@registry/components/react/layout/drawer";
import { LayoutGrid, Menu, Paperclip } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Search from "../../ui/search";
import ThemeController from "../../ui/theme-controller";
import Logo from "../../../../public/logos/jsx-daisyui.png";

export default function Navbar() {
  return (
    <header className="border-b border-base-200 fixed top-0 z-10 left-0 w-screen bg-base-100 md:px-4">
      <div className="navbar max-w-7xl container mx-auto bg-base-100">
        <div className="navbar-start gap-2">
          <div className="md:hidden">
            <DrawerNavbar />
          </div>
          <HomeLink className="hidden md:flex" />
        </div>

        <div className="navbar-center self-stretch">
          <HomeLink className="flex md:hidden" />
          <NavLinks />
        </div>

        <div className="navbar-end gap-1">
          <Search />
          <div className="hidden md:flex gap-1">
            <ThemeController />
            <GithubIcon />
          </div>
        </div>
      </div>
    </header>
  );
}

function HomeLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="jsx daisyUI home" className={`items-center gap-1.5 ${className}`}>
      <Image
        src={Logo}
        alt=""
        width={24}
        height={24}
        priority
        className="size-7 shrink-0"
      />
      <span className="text-[17px] leading-none font-semibold tracking-tight">
        <span className="font-medium text-base-content/50">jsx</span>daisyUI
      </span>
    </Link>
  );
}

const navLinks = [
  { href: "/docs", label: "Components", icon: Paperclip },
  { href: "/blocks", label: "Blocks", icon: LayoutGrid },
];

// desktop only
function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden md:flex h-full gap-6">
      {navLinks.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`relative flex h-full items-center gap-1.5 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:rounded-full after:transition-colors ${
              active
                ? "text-base-content after:bg-base-content"
                : "text-base-content/60 hover:text-base-content after:bg-transparent hover:after:bg-base-content/25"
            }`}
          >
            <Icon className="size-3.5" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function DrawerNavbar() {
  const pathname = usePathname();
  const drawer = useDrawer();

  // Component links point at the version of the chosen framework.
  const { id: activeId } = parseDocPath(pathname);
  const { framework } = useDocsFramework();
  const isActive = (slug: string) => pathname.startsWith("/docs") && slug === `/docs/${activeId}`;

  return (
    <Drawer
      open={drawer.open}
      onOpen={drawer.openDrawer}
      onClose={drawer.close}
      onToggle={drawer.toggle}
      className="md:hidden!"
    >
      {/* Trigger */}
      <Drawer.Content>
        <Button
          onClick={drawer.toggle}
          variant="ghost"
          className="btn-square btn-sm"
        >
          <Menu className="size-5" />
        </Button>
      </Drawer.Content>

      <Drawer.Side>
        <div className="bg-base-100 min-h-full is-drawer-open:w-64">
          <div className="flex gap-1.5 px-5 py-2 border-b border-base-200">
            <ThemeController align="start" />
            <GithubIcon />
          </div>

          <FrameworkSelect className="px-4 pt-3" />

          <ul className="menu pt-3 gap-1 w-full pr-8">
            <li className="w-full">
              <Link
                href="/blocks"
                onClick={drawer.close}
                className={`text-base ${pathname.startsWith("/blocks") ? "bg-primary text-primary-content" : ""}`}
              >
                Blocks
              </Link>
            </li>
            {docsByGroup.map(({ key, label, items }) => (
              <li key={key}>
                <span className="menu-title text-xs uppercase tracking-widest text-base-content/40 px-3 pt-3 pb-1">
                  {label}
                </span>
                <ul className="w-full">
                  {items.map((doc) => (
                    <li key={doc.slug} className="w-full">
                      <Link
                        href={docHref(doc.slug.replace("/docs/", ""), framework)}
                        onClick={drawer.close}
                        className={`text-base ${isActive(doc.slug) ? "bg-primary text-primary-content" : ""}`}
                      >
                        {doc.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </Drawer.Side>
    </Drawer>
  );
}
