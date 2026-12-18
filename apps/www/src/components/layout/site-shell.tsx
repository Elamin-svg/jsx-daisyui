"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SolidCliNotice } from "./notice/solid-cli-notice";

/**
 * Wraps pages in the navbar and footer. Block previews under /preview/ are
 * loaded in an iframe and render on their own, without the site chrome.
 */
export function SiteShell({
  navbar,
  footer,
  children,
}: {
  navbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/preview/")) return <>{children}</>;

  return (
    <>
      {/* Notice and navbar stay pinned together; content flows below them. */}
      <div className="sticky top-0 z-10">
        <SolidCliNotice />
        {navbar}
      </div>
      {children}
      {footer}
    </>
  );
}
