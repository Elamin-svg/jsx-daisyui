"use client";

import {
  useState,
  useEffect,
  useRef,
  memo,
  Suspense,
  useCallback,
} from "react";
import { codeToHtml } from "shiki";
import { registry } from "@registry/previews/react/__index__";
import Loader from "@registry/components/react/feedback/loading";
import Button from "@registry/components/react/forms/button";
import { Check, Copy } from "lucide-react";
import { BlockSkeleton } from "@/components/blocks/block-skeleton";

const highlightCache = new Map<string, string>();

async function getHighlighted(code: string, theme: string): Promise<string> {
  const key = `${theme}::${code}`;
  if (highlightCache.has(key)) return highlightCache.get(key)!;
  const html = await codeToHtml(code, { lang: "tsx", theme });
  highlightCache.set(key, html);
  return html;
}

function getTheme(): string {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "github-dark"
    : "light-plus";
}

type Props = {
  name?: string;
  children?: React.ReactNode;
  code?: string;
  label?: string;
  className?: string;
  /** "block" renders full width without padding or a height cap. */
  layout?: "center" | "block";
};

function PreviewComponent({
  name,
  children,
  code,
  label,
  className,
  layout = "center",
}: Props) {
  //safe indexed access to avoid TS error
  const item = name ? (registry as Record<string, any>)[name] : null;
  const Component = item?.component;
  const finalLabel = label || name || "";

  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [highlighted, setHighlighted] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      return;
    }
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 1500);
  };

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const highlight = useCallback(async () => {
    if (!code) return;
    const html = await getHighlighted(code, getTheme());
    if (mountedRef.current) setHighlighted(html);
  }, [code]);

  useEffect(() => {
    highlight();
  }, [highlight]);

  useEffect(() => {
    if (!code) return;
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "data-theme") {
          highlight();
          break;
        }
      }
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, [code, highlight]);

  if (name && !item) {
    return (
      <div className="my-6 p-4 border rounded-box text-error">
        Unknown preview: <code>{name}</code>
      </div>
    );
  }

  return (
    <>
      <div
        className={`mt-3 mb-10 w-full rounded-box h-fit     border relative shadow-xs  max-w-6xl border-base-300 ${className ?? ""}`}
      >
        <div className="flex items-center justify-between px-4 py-2 bg-base-200 border-b border-base-300">
          <span className="text-sm font-mono text-base-content/50">
            {finalLabel}
          </span>
          {code && (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                aria-label={copied ? "Code copied" : "Copy code"}
                className="gap-1.5 font-normal text-base-content/80"
              >
                {copied ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                <span className={layout === "block" ? "" : "sr-only"}>
                  {copied ? "Copied" : "Copy"}
                </span>
              </Button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Code copied to clipboard" : ""}
              </span>
              <div className="tabs tabs-box tabs-sm">
                <button
                  className={`tab ${tab === "preview" ? "tab-active" : ""}`}
                  onClick={() => setTab("preview")}
                >
                  Preview
                </button>
                <button
                  className={`tab ${tab === "code" ? "tab-active" : ""}`}
                  onClick={() => setTab("code")}
                >
                  Code
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="overflow-x-auto">
          {tab === "preview" ? (
            <div
              className={
                layout === "block"
                  ? "min-w-xs bg-base-100"
                  : "p-4 overflow-x-auto  min-w-xs  min-h-80 max-h-140 h-fit flex flex-wrap items-center justify-center gap-4 bg-base-100"
              }
            >
              {Component ? (
                <Suspense
                  fallback={
                    layout === "block" ? (
                      <BlockSkeleton />
                    ) : (
                      <Loader variant="ring" />
                    )
                  }
                >
                  <Component />
                </Suspense>
              ) : (
                children
              )}
            </div>
          ) : (
            <div
              className="text-sm     min-w-xs [&>pre]:bg-base-100! [&>pre]:p-4 [&>pre]:m-0"
              dangerouslySetInnerHTML={{ __html: highlighted }}
            />
          )}
        </div>
      </div>
    </>
  );
}

export const Preview = memo(PreviewComponent);
