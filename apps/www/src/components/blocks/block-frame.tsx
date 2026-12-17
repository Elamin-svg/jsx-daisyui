"use client";

import { useEffect, useRef, useState } from "react";
import { BlockSkeleton } from "@/components/blocks/block-skeleton";

export type BlockViewport = "desktop" | "tablet" | "mobile";

export const VIEWPORT_WIDTHS: Record<BlockViewport, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
};

/**
 * Shows a block in an iframe sized to the chosen viewport. Inside the iframe
 * the block's sm:/md:/lg: breakpoints react to the preview width, the same
 * way they would on a real device. The iframe grows to fit the block.
 */
export function BlockFrame({
  name,
  title,
  viewport = "desktop",
}: {
  name: string;
  title: string;
  viewport?: BlockViewport;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const [height, setHeight] = useState<number | null>(null);

  const measure = () => {
    const iframe = iframeRef.current;
    const doc = iframe?.contentDocument;
    const root = doc?.getElementById("block-root");
    const win = iframe?.contentWindow as (Window & typeof globalThis) | null;
    if (!root || !win) return false;

    observerRef.current?.disconnect();
    observerRef.current = new win.ResizeObserver(() => {
      setHeight(Math.ceil(root.getBoundingClientRect().height));
    });
    observerRef.current.observe(root);
    return true;
  };

  const handleLoad = () => {
    // The block hydrates after the load event; retry until its root exists.
    let tries = 0;
    const attempt = () => {
      if (measure() || tries++ > 50) return;
      setTimeout(attempt, 100);
    };
    attempt();
  };

  useEffect(() => {
    // The iframe may have loaded before React attached onLoad.
    if (iframeRef.current?.contentDocument?.readyState === "complete") handleLoad();
    return () => observerRef.current?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative flex justify-center bg-base-200">
      {height === null && (
        <div className="absolute inset-x-0 top-0">
          <BlockSkeleton />
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={`/preview/${name}`}
        title={`${title} preview`}
        loading="lazy"
        onLoad={handleLoad}
        className="block max-w-full bg-base-100 transition-[width] duration-300 ease-out motion-reduce:transition-none"
        style={{
          width: VIEWPORT_WIDTHS[viewport],
          height: height ?? 480,
          opacity: height === null ? 0 : 1,
        }}
      />
    </div>
  );
}
