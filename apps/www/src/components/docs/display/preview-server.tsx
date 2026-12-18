import { sources as reactSources } from "@registry/previews/react/__sources__";
import { sources as solidSources } from "@registry/previews/solid/__sources__";
import type { Framework } from "@/lib/framework";
import { Preview } from "./preview";

type Props = React.ComponentProps<typeof Preview> & {
  /** Which framework's code to show. The live preview is the same markup for both. */
  framework?: Framework;
};

export function PreviewServer({ name, code, framework = "react", ...props }: Props) {
  const sources = framework === "solid" ? solidSources : reactSources;
  const resolvedCode = code ?? (name ? sources[name] : undefined);
  return <Preview name={name} code={resolvedCode} {...props} />;
}
