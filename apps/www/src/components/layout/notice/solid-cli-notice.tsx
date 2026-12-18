import Alert from "@registry/components/react/feedback/alert";
import { Info } from "lucide-react";

/**
 * Site-wide notice: the CLI release with SolidJS support is not on npm yet,
 * so SolidJS components have to be copied by hand for now.
 */
export function SolidCliNotice() {
  return (
    <Alert className="rounded-none border-0 bg-primary text-primary-content text-sm px-4 py-2.5 gap-2">
      <Info className="size-4 shrink-0" aria-hidden />
      <p>
        <span className="font-semibold">Heads up:</span>{" "}
        the CLI can&apos;t add
        SolidJS components yet due to an npm issue. For now, copy the code
        from the <span className="font-semibold">Manually</span> tab.
      </p>
    </Alert>
  );
}
