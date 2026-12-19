import { memo, useState } from "react";
import { Copy, Check } from "lucide-react";
import Button from "@registry/components/react/forms/button";

type Props = {
  code: string;
  /** `code` highlighted by highlight() at build time. */
  html: string;
  label?: string;
  lang?: string;
  className?: string;
};

function CodeBlockComponent({ code, html, label, lang = "tsx", className }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={`my-4 max-h-112 min-h-25 w-full overflow-y-auto rounded-box border border-base-300 overflow-hidden shadow-xs ${className ?? ""}`}
    >
      <div className="flex items-center justify-between px-4 py-2 bg-base-200 border-b border-base-300">
        <span className="text-sm font-mono text-base-content/70">
          {label || lang}
        </span>
        <Button
          className="size-fit p-1.5 text-base-content/80"
          variant="ghost"
          aria-label={copied ? "Code copied" : "Copy code"}
          onClick={handleCopy}
        >
          {copied ? (
            <Check size={16} className="transition-all" />
          ) : (
            <Copy size={16} className="transition-all" />
          )}
        </Button>
      </div>

      <div
        className="text-sm overflow-x-auto [&>pre]:bg-base-100! [&>pre]:p-4 [&>pre]:m-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

export const CodeBlock = memo(CodeBlockComponent);
