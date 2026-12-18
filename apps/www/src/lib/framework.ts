import { registry as solidRegistry } from "@registry/components/solid/index";

export type Framework = "react" | "solid";

export const frameworks: { value: Framework; label: string }[] = [
  { value: "react", label: "React" },
  { value: "solid", label: "SolidJS" },
];

/** Component docs that have a SolidJS version, by doc id (e.g. "button"). */
export const solidDocIds = new Set(Object.keys(solidRegistry));

/** The docs URL of a doc id for a framework: /docs/button or /docs/solid/button. */
export function docHref(id: string, framework: Framework) {
  return framework === "solid" && solidDocIds.has(id) ? `/docs/solid/${id}` : `/docs/${id}`;
}

/** Reads the framework and doc id back from a docs pathname. */
export function parseDocPath(pathname: string): { framework: Framework; id: string } {
  const solid = /^\/docs\/solid\/([^/]+)/.exec(pathname);
  if (solid) return { framework: "solid", id: solid[1] };
  return { framework: "react", id: pathname.replace(/^\/docs\/?/, "").split("/")[0] };
}
