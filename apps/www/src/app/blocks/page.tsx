import type { Metadata } from "next";
import Link from "next/link";
import { PreviewServer } from "@/components/docs/display/preview-server";
import { blocks, getBlockComponents } from "@/lib/blocks";
import { sources } from "@registry/previews/react/__sources__";

export const metadata: Metadata = {
  title: "Blocks",
  description:
    "Ready-made page sections built from jsx-daisyui components. Preview them, copy the code and install the components they use.",
  alternates: { canonical: "/blocks" },
};

export default function BlocksPage() {
  return (
    <main className="container mx-auto max-w-7xl px-4 py-12 md:px-8">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight">Blocks</h1>
        <p className="mt-3 text-lg text-pretty text-base-content/70">
          Ready-made page sections built from jsx-daisyui components. Copy the
          code, then add the components each block uses with the CLI.
        </p>
      </header>

      <nav aria-label="Blocks" className="mt-8 flex flex-wrap gap-2">
        {blocks.map((block) => (
          <a
            key={block.name}
            href={`#${block.name}`}
            className="btn btn-sm btn-ghost border border-base-300 font-normal"
          >
            {block.title}
          </a>
        ))}
      </nav>

      <div className="mt-12 flex flex-col gap-16">
        {blocks.map((block) => {
          const components = getBlockComponents(sources[block.name]);
          return (
            <section
              key={block.name}
              id={block.name}
              aria-labelledby={`${block.name}-title`}
              className="scroll-mt-24"
            >
              <h2
                id={`${block.name}-title`}
                className="text-2xl font-semibold tracking-tight"
              >
                {block.title}
              </h2>
              <p className="mt-1 text-base-content/70">{block.description}</p>

              <PreviewServer
                name={block.name}
                label={block.name}
                layout="block"
                className="max-w-none mb-4"
              />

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
