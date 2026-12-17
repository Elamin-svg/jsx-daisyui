"use client";

import { Suspense, useEffect, useRef } from "react";
import { registry } from "@registry/previews/react/__index__";
import { BlockSkeleton } from "@/components/blocks/block-skeleton";
import { BLOCK_FRAME_MESSAGE, type BlockFrameMessage } from "@/components/blocks/block-frame";

/**
 * Renders one block inside the preview iframe and talks to BlockFrame on the
 * parent page: it reports "ready" and its height, and applies the theme the
 * parent sends. Messages work no matter which side finishes loading first.
 */
export function BlockFrameContent({ name }: { name: string }) {
  const Component = (registry as Record<string, { component: React.ComponentType }>)[name]?.component;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.parent === window) return;
    const post = (message: BlockFrameMessage) =>
      window.parent.postMessage(message, window.location.origin);

    const root = rootRef.current;
    const postSize = () => {
      if (root) post({ type: BLOCK_FRAME_MESSAGE.size, height: Math.ceil(root.getBoundingClientRect().height) });
    };

    // The parent may have missed "ready" if it hydrated later, so answer
    // every theme message with the current size too.
    const onMessage = (event: MessageEvent<BlockFrameMessage>) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (event.data?.type === BLOCK_FRAME_MESSAGE.theme) {
        document.documentElement.setAttribute("data-theme", event.data.theme);
        postSize();
      }
    };
    window.addEventListener("message", onMessage);

    const observer = new ResizeObserver(postSize);
    if (root) observer.observe(root);

    post({ type: BLOCK_FRAME_MESSAGE.ready });

    return () => {
      window.removeEventListener("message", onMessage);
      observer.disconnect();
    };
  }, []);

  if (!Component) return null;

  return (
    <div id="block-root" ref={rootRef} className="bg-base-100">
      <Suspense fallback={<BlockSkeleton />}>
        <Component />
      </Suspense>
    </div>
  );
}
