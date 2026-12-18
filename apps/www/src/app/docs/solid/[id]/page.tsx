import type { Metadata } from "next";
import { solidDocIds } from "@/lib/framework";
import { DocPage, docMetadata } from "@/components/docs/doc-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...solidDocIds].map((id) => ({ id }));
}

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return docMetadata(id, "solid");
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <DocPage id={id} framework="solid" />;
}
