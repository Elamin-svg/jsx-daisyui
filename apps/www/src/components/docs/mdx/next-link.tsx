import { ArrowRight } from "lucide-react";
import Button from "@registry/components/react/forms/button";

/** Button that leads to the next guide. */
export function NextLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href}>
      <Button size="sm" className="mt-3">
        {label} <ArrowRight className="size-4 inline-flex" />
      </Button>
    </a>
  );
}
