import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlockFrameContent } from "@/components/blocks/block-frame-content";
import { blockCategories } from "@/lib/blocks";

type Props = {
  params: Promise<{ name: string }>;
};

const blockNames = blockCategories.flatMap((category) =>
  category.blocks.map((block) => block.name),
);

export function generateStaticParams() {
  return blockNames.map((name) => ({ name }));
}

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * A single block without the site chrome. The block pages load this in an
 * iframe, so the block's breakpoints follow the preview width, not the window.
 */
export default async function BlockPreviewPage({ params }: Props) {
  const { name } = await params;
  if (!blockNames.includes(name)) notFound();

  return <BlockFrameContent name={name} />;
}
