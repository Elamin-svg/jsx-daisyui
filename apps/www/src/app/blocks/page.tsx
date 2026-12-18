import type { Metadata } from "next";
import Link from "next/link";
import { BlockThumbnail } from "@/components/blocks/block-thumbnail";
import { blockCategories } from "@/lib/blocks";

const total = blockCategories.reduce((sum, category) => sum + category.blocks.length, 0);

export const metadata: Metadata = {
  title: "Free daisyUI Blocks for React and SolidJS",
  description: `${total} free daisyUI blocks for React and SolidJS: navbars, hero sections, pricing tables, FAQs, footers, login forms and more. Preview each section, copy the code and build a landing page in minutes.`,
  alternates: { canonical: "/blocks" },
  openGraph: {
    url: "/blocks",
    title: "Free daisyUI Blocks for React and SolidJS",
    description: `${total} copy-paste page sections built with daisyUI 5, Tailwind CSS 4 and React.`,
  },
};

export default function BlocksPage() {
  return (
    <main className="container mx-auto max-w-7xl px-4 py-12 md:px-8">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight">daisyUI blocks for React and SolidJS</h1>
        <p className="mt-3 text-lg text-pretty text-base-content/70">
          {total} free page sections for landing pages, SaaS sites and apps,
          built with daisyUI 5 and Tailwind CSS 4. Pick a category, copy the
          code, then add the components each block uses with one CLI command.
          Every block follows your daisyUI theme, dark mode included.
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
