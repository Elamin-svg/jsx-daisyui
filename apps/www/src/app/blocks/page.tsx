import type { Metadata } from "next";
import Link from "next/link";
import { BlockThumbnail } from "@/components/blocks/block-thumbnail";
import { blockCategories } from "@/lib/blocks";

export const metadata: Metadata = {
  title: "Blocks",
  description:
    "Ready-made page sections built from jsx-daisyui components: navbars, heroes, features, pricing, footers and more. Preview them, copy the code and install the components they use.",
  alternates: { canonical: "/blocks" },
};

const total = blockCategories.reduce((sum, category) => sum + category.blocks.length, 0);

export default function BlocksPage() {
  return (
    <main className="container mx-auto max-w-7xl px-4 py-12 md:px-8">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight">Blocks</h1>
        <p className="mt-3 text-lg text-pretty text-base-content/70">
          {total} ready-made page sections built from jsx-daisyui components.
          Pick a category, then copy the code or add a block and the
          components it uses with one CLI command.
        </p>
      </header>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {blockCategories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/blocks/${category.slug}`}
              className="group block h-full overflow-hidden rounded-box border border-base-300 bg-base-100 transition-[border-color,box-shadow] duration-150 ease-out hover:border-base-content/20 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <BlockThumbnail slug={category.slug} />
              <div className="flex items-start justify-between gap-3 border-t border-base-300 p-4">
                <div>
                  <h2 className="font-semibold">{category.title}</h2>
                  <p className="mt-1 text-sm text-pretty text-base-content/70">{category.description}</p>
                </div>
                <span className="badge badge-ghost badge-sm shrink-0 tabular-nums">
                  {category.blocks.length}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
