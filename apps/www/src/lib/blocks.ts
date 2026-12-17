export type BlockEntry = {
  /** Preview name, matches the file name in registry/blocks/react. */
  name: string;
  title: string;
  description: string;
};

export const blocks: BlockEntry[] = [
  {
    name: "block-hero",
    title: "Hero with signup",
    description:
      "A centered hero with an email signup form and a row of key numbers.",
  },
  {
    name: "block-features",
    title: "Feature grid",
    description:
      "Six features with icons in a responsive grid under a section heading.",
  },
  {
    name: "block-pricing",
    title: "Pricing",
    description:
      "Three plans side by side, with the recommended plan highlighted.",
  },
  {
    name: "block-login",
    title: "Login",
    description:
      "A sign-in card with a social login, email and password fields.",
  },
];

/** Component names a block imports from "@/components/ui/<name>". */
export function getBlockComponents(source: string | undefined): string[] {
  if (!source) return [];
  const names = new Set<string>();
  for (const match of source.matchAll(/["']@\/components\/ui\/([\w-]+)["']/g)) {
    names.add(match[1]);
  }
  return [...names].sort();
}
