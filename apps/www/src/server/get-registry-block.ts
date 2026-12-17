import { sources } from "@registry/previews/react/__sources__";
import { blockCategories, getBlockComponents } from "@/lib/blocks";

/** Public image paths a block references, e.g. "/images/blocks/photo-warm.svg". */
function getBlockAssets(source: string): string[] {
  return [...new Set(source.match(/\/images\/blocks\/[a-z0-9-]+\.svg/g) ?? [])].sort();
}

export type RegistryBlock = {
  name: string;
  title: string;
  category: string;
  /** Block source with imports pointing at "@/components/ui/<name>". */
  source: string;
  /** jsx-daisyui components the block imports. */
  components: string[];
  /** Files under public/ the block references. */
  assets: string[];
};

export function listRegistryBlocks() {
  return blockCategories.map((category) => ({
    slug: category.slug,
    title: category.title,
    blocks: category.blocks.map((block) => ({ name: block.name, title: block.title })),
  }));
}

export function getRegistryBlock(name: string): RegistryBlock | null {
  for (const category of blockCategories) {
    const block = category.blocks.find((entry) => entry.name === name);
    if (!block) continue;

    const source = sources[block.name];
    if (!source) return null;

    return {
      name: block.name,
      title: block.title,
      category: category.slug,
      source,
      components: getBlockComponents(source),
      assets: getBlockAssets(source),
    };
  }
  return null;
}
