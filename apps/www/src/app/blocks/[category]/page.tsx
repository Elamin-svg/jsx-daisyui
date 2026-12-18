import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PreviewServer } from "@/components/docs/display/preview-server";
import { blockCategories, getBlockCategory, getBlockComponents } from "@/lib/blocks";
import { sources } from "@registry/previews/react/__sources__";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return blockCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getBlockCategory(slug);
  if (!category) return {};
  const title = `daisyUI ${category.keyword} blocks for React and SolidJS`;
  const description = `${category.blocks.length} free daisyUI ${category.keyword} blocks for React and SolidJS, built with Tailwind CSS. ${category.description} Preview them live and copy the code.`;
  return {
    title,
    description,
    alternates: { canonical: `/blocks/${category.slug}` },
    openGraph: { url: `/blocks/${category.slug}`, title, description },
  };
}

export default async function BlockCategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getBlockCategory(slug);
  if (!category) notFound();

  return (
    <main className="container mx-auto max-w-7xl px-4 py-12 md:px-8">
      <nav aria-label="Breadcrumb" className="breadcrumbs text-sm">
        <ul>
          <li>
            <Link href="/blocks">Blocks</Link>
          </li>
          <li aria-current="page">{category.title}</li>
        </ul>
      </nav>

      <header className="mt-2 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight">
          daisyUI {category.keyword} blocks
        </h1>
        <p className="mt-3 text-lg text-pretty text-base-content/70">
          {category.description} {category.blocks.length} free blocks for React and SolidJS,
          built with daisyUI 5 and Tailwind CSS 4. Preview each one, copy the
          code and install the components it uses.
        </p>
      </header>

      <nav aria-label="Block categories" className="-mx-4 mt-8 overflow-x-auto px-4 md:mx-0 md:px-0">
        <ul className="flex w-max gap-2 md:w-auto md:flex-wrap">
          {blockCategories.map((item) => {
            const active = item.slug === category.slug;
            return (
              <li key={item.slug}>
                <Link
                  href={`/blocks/${item.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`btn btn-sm font-normal ${active ? "btn-primary" : "btn-ghost border border-base-300"}`}
                >
                  {item.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-12 flex flex-col gap-16">
        {category.blocks.map((block) => {
          const components = getBlockComponents(sources[block.name]);
          return (
            <section
              key={block.name}
              id={block.name}
              aria-labelledby={`${block.name}-title`}
              className="scroll-mt-24"
            >
              <h2 id={`${block.name}-title`} className="text-2xl font-semibold tracking-tight">
                {block.title}
              </h2>
              <p className="mt-1 text-base-content/70">{block.description}</p>

              <PreviewServer name={block.name} label={block.name} layout="block" className="mb-4 max-w-none" />

              {components.length > 0 && (
                <p className="flex flex-wrap items-center gap-x-1 gap-y-2 text-sm text-base-content/70">
                  <span className="mr-1">Components used:</span>
                  {components.map((component) => (
                    <Link
                      key={component}
                      href={`/docs/${component}`}
                      className="badge badge-ghost hover:badge-primary"
                    >
                      {component}
                    </Link>
                  ))}
                </p>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
