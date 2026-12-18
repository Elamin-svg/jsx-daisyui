import type { Metadata } from "next";
import { docs } from "@/lib/docs";
import { DocPage, docMetadata } from "@/components/docs/doc-page";

export function generateStaticParams() {
  return docs.map((d) => ({ id: d.slug.replace("/docs/", "") }));
}

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return docMetadata(id, "react");
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <DocPage id={id} framework="react" />;
}
