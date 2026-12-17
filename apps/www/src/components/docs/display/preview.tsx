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
import { codeTheme } from "@/lib/code-theme";
import { registry } from "@registry/previews/react/__index__";
import Loader from "@registry/components/react/feedback/loading";
import Button from "@registry/components/react/forms/button";
import { Check, Copy, Monitor, Smartphone, Tablet } from "lucide-react";
import { BlockFrame, type BlockViewport } from "@/components/blocks/block-frame";
import { ThemeMenu } from "@/components/ui/theme-controller";

const VIEWPORTS: { value: BlockViewport; label: string; icon: typeof Monitor }[] = [
  { value: "desktop", label: "Desktop", icon: Monitor },
  { value: "tablet", label: "Tablet", icon: Tablet },
  { value: "mobile", label: "Mobile", icon: Smartphone },
];

const highlightCache = new Map<string, string>();

async function getHighlighted(code: string): Promise<string> {
  if (highlightCache.has(code)) return highlightCache.get(code)!;
  const html = await codeToHtml(code, { lang: "tsx", theme: codeTheme });
  highlightCache.set(code, html);
  return html;
}

type Props = {
  name?: string;
  children?: React.ReactNode;
  code?: string;
  label?: string;
  className?: string;
  /**
   * "block" renders the block in an iframe (see BlockFrame), full width and
   * without a height cap, with a desktop/tablet/mobile width switch.
   */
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

  const isBlock = layout === "block";
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<BlockViewport>("desktop");
  const [blockTheme, setBlockTheme] = useState<string | null>(null);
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
    const html = await getHighlighted(code);
    if (mountedRef.current) setHighlighted(html);
  }, [code]);

  useEffect(() => {
    highlight();
  }, [highlight]);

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
        className={`mt-3 mb-10 w-full rounded-box h-fit border relative shadow-xs max-w-6xl border-base-300 ${isBlock ? "overflow-hidden" : ""} ${className ?? ""}`}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-2 bg-base-200 border-b border-base-300">
          <span className="min-w-0 truncate text-sm font-mono text-base-content/50">
            {finalLabel}
          </span>
          {code && (
            <div className="flex shrink-0 items-center gap-2">
              {isBlock && tab === "preview" && (
                <div role="group" aria-label="Preview width" className="hidden md:flex items-center gap-0.5">
                  {VIEWPORTS.map(({ value, label, icon: Icon }) => (
                    <Button
                      key={value}
                      variant="ghost"
                      size="sm"
                      shape="square"
                      onClick={() => setViewport(value)}
                      aria-label={label}
                      aria-pressed={viewport === value}
                      title={label}
                      className={viewport === value ? "bg-base-300 text-base-content" : "text-base-content/60"}
                    >
                      <Icon size={16} aria-hidden="true" />
                    </Button>
                  ))}
                </div>
              )}
              {isBlock && tab === "preview" && (
                <ThemeMenu
                  value={blockTheme}
                  onSelect={setBlockTheme}
                  label={blockTheme ?? "Theme"}
                  ariaLabel={`Theme for this block: ${blockTheme ?? "site theme"}`}
                  inheritLabel="Site theme"
                  labelClassName="hidden sm:inline"
                />
              )}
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
                <span className={isBlock ? "hidden sm:inline" : "sr-only"}>
                  {copied ? "Copied" : "Copy"}
                </span>
              </Button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Code copied to clipboard" : ""}
              </span>
              <div className="tabs tabs-box tabs-sm flex-nowrap">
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
          {tab === "preview" && isBlock && name ? (
            <BlockFrame name={name} title={finalLabel} viewport={viewport} theme={blockTheme} />
          ) : tab === "preview" ? (
            <div
              className="p-4 overflow-x-auto min-w-xs min-h-80 max-h-140 h-fit flex flex-wrap items-center justify-center gap-4 bg-base-100"
            >
              {Component ? (
                <Suspense fallback={<Loader variant="ring" />}>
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
