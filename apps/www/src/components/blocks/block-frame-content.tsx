"use client";

import { Suspense } from "react";
import { registry } from "@registry/previews/react/__index__";
import { BlockSkeleton } from "@/components/blocks/block-skeleton";

/**
 * Renders one block inside the preview iframe. BlockFrame on the parent page
 * sets the iframe's theme, so a block can follow the site or use its own.
 */
export function BlockFrameContent({ name }: { name: string }) {
  const Component = (registry as Record<string, { component: React.ComponentType }>)[name]?.component;

  if (!Component) return null;

  return (
    <div id="block-root" className="bg-base-100">
      <Suspense fallback={<BlockSkeleton />}>
        <Component />
      </Suspense>
    </div>
  );
}
