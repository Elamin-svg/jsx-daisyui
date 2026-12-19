import { Menu } from "lucide-react";
import { FrameworkSelect } from "@/components/docs/framework-select";
import GithubIcon from "@/components/icons/github";
import ThemeController from "@/components/ui/theme-controller";
import { docsByGroup } from "@/lib/docs";
import { docHref, parseDocPath } from "@/lib/framework";
import { useDocsFramework } from "@/lib/use-docs-framework";
import Button from "@registry/components/react/forms/button";
import { Drawer, useDrawer } from "@registry/components/react/layout/drawer";

export default function DrawerNavbar({ pathname }: { pathname: string }) {
  const drawer = useDrawer();

  // Component links point at the version of the chosen framework.
  const { id: activeId } = parseDocPath(pathname);
  const { framework } = useDocsFramework(pathname);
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
          aria-label="Open menu"
          aria-expanded={drawer.open}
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

          <FrameworkSelect pathname={pathname} className="px-4 pt-3" />

          <ul className="menu pt-3 gap-1 w-full pr-8">
            <li className="w-full">
              <a
                href="/blocks"
                onClick={drawer.close}
                className={`text-base ${pathname.startsWith("/blocks") ? "bg-primary text-primary-content" : ""}`}
              >
                Blocks
              </a>
            </li>
            {docsByGroup.map(({ key, label, items }) => (
              <li key={key}>
                <span className="menu-title text-xs uppercase tracking-widest text-base-content/70 px-3 pt-3 pb-1">
                  {label}
                </span>
                <ul className="w-full">
                  {items.map((doc) => (
                    <li key={doc.slug} className="w-full">
                      <a
                        href={docHref(doc.slug.replace("/docs/", ""), framework)}
                        onClick={drawer.close}
                        className={`text-base ${isActive(doc.slug) ? "bg-primary text-primary-content" : ""}`}
                      >
                        {doc.title}
                      </a>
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
