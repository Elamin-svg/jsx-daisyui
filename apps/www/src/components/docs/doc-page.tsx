import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "@registry/components/react/forms/button";
import { ScrollToTop } from "@/components/ui";
import { docs, getLastDocsByGroupSlug, getNextDocsByGroupSlug } from "@/lib/docs";
import { docHref, solidDocIds, type Framework } from "@/lib/framework";
import { getRegistryComponent } from "@/server/get-registry-comp";
import { makeComponents } from "./mdx/make-components";

/** Title, description and canonical URL of a docs page in its React or SolidJS version. */
export function docMetadata(id: string, framework: Framework): Metadata {
  const doc = docs.find((d) => d.slug === `/docs/${id}`);
  if (!doc) return {};

  const label = framework === "solid" ? "SolidJS" : "React";
  const url = docHref(id, framework);
  const isGuide = doc.group === "get-started";
  const title = isGuide
    ? `${doc.title}: daisyUI Components for ${label}`
    : `${label} ${doc.title} Component for daisyUI`;
  const description = isGuide
    ? doc.description
    : `${doc.description} A typed daisyUI ${doc.title.toLowerCase()} component for ${label} and Tailwind CSS that you copy into your project.`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { url, title, description },
  };
}

/** A docs page for one doc id, in its React or SolidJS version. */
export async function DocPage({ id, framework }: { id: string; framework: Framework }) {
  const docEntry = docs.find((d) => d.slug === `/docs/${id}`);
  if (!docEntry) notFound();
  if (framework === "solid" && !solidDocIds.has(id)) notFound();

  const nextDocEntry = getNextDocsByGroupSlug(`/docs/${id}`);
  const lastDocEntry = getLastDocsByGroupSlug(`/docs/${id}`);
  const registryComp = getRegistryComponent(id, framework);
  const hrefOf = (slug: string) => docHref(slug.replace("/docs/", ""), framework);

  let Content: React.ComponentType<{ components: Record<string, unknown> }>;
  try {
    ({ default: Content } = await import(`@/content/${docEntry.group}/${id}.mdx`));
  } catch {
    notFound();
  }

  return (
    <main className="max-w-4xl">
      <Content components={makeComponents(id, registryComp, framework)} />
      <div className="w-full justify-between flex items-center pt-4">
        {lastDocEntry && (
          <Link href={hrefOf(lastDocEntry.slug)}>
            <Button size="sm">
              <ArrowLeft className="size-3.5" /> {lastDocEntry.title}
            </Button>
          </Link>
        )}
        {nextDocEntry && (
          <Link href={hrefOf(nextDocEntry.slug)}>
            <Button size="sm">
              {nextDocEntry.title} <ArrowRight className="size-3.5" />
            </Button>
          </Link>
        )}
      </div>
      <ScrollToTop />
    </main>
  );
}
