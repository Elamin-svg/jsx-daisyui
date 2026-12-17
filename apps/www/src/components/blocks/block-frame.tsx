"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BlockSkeleton } from "@/components/blocks/block-skeleton";

export type BlockViewport = "desktop" | "tablet" | "mobile";

export const VIEWPORT_WIDTHS: Record<BlockViewport, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
};

/** Messages between BlockFrame and the block inside its iframe. */
export const BLOCK_FRAME_MESSAGE = {
  ready: "block-frame:ready",
  size: "block-frame:size",
  theme: "block-frame:theme",
} as const;

export type BlockFrameMessage =
  | { type: typeof BLOCK_FRAME_MESSAGE.ready }
  | { type: typeof BLOCK_FRAME_MESSAGE.size; height: number }
  | { type: typeof BLOCK_FRAME_MESSAGE.theme; theme: string };

/**
 * Shows a block in an iframe sized to a tablet or phone width. Inside the
 * iframe the block's sm:/md:/lg: breakpoints react to that width, the same
 * way they would on a real device. The iframe grows to fit the block and
 * follows the site theme.
 */
export function BlockFrame({
  name,
  title,
  viewport = "mobile",
}: {
  name: string;
  title: string;
  viewport?: BlockViewport;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  const sendTheme = useCallback(() => {
    const target = iframeRef.current?.contentWindow;
    if (!target) return;
    const theme = document.documentElement.getAttribute("data-theme") ?? "dark";
    const message: BlockFrameMessage = { type: BLOCK_FRAME_MESSAGE.theme, theme };
    target.postMessage(message, window.location.origin);
  }, []);

  // Messages from the block: "ready" asks for the theme, "size" reports height.
  useEffect(() => {
    const onMessage = (event: MessageEvent<BlockFrameMessage>) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (event.data?.type === BLOCK_FRAME_MESSAGE.ready) sendTheme();
      if (event.data?.type === BLOCK_FRAME_MESSAGE.size) setHeight(event.data.height);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [sendTheme]);

  // Covers an iframe that loaded before this component hydrated.
  useEffect(sendTheme, [sendTheme]);

  // Site theme changes.
  useEffect(() => {
    const observer = new MutationObserver(sendTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [sendTheme]);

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
