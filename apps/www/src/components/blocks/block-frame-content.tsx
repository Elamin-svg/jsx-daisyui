"use client";

import { Suspense, useEffect } from "react";
import { registry } from "@registry/previews/react/__index__";
import { BlockSkeleton } from "@/components/blocks/block-skeleton";

/** Renders one block inside the preview iframe (see BlockFrame). */
export function BlockFrameContent({ name }: { name: string }) {
  const Component = (registry as Record<string, { component: React.ComponentType }>)[name]?.component;

  // The parent page saves the theme to localStorage; follow it here.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === "theme" && event.newValue) {
        document.documentElement.setAttribute("data-theme", event.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (!Component) return null;

  return (
    <div id="block-root" className="bg-base-100">
      <Suspense fallback={<BlockSkeleton />}>
        <Component />
      </Suspense>
    </div>
  );
}
