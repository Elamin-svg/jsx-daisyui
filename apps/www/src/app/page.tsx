import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Copy, Palette, ShieldCheck } from "lucide-react";
import Button from "@registry/components/react/forms/button";
import Badge from "@registry/components/react/data-display/badge";
import { MockupCode } from "@registry/components/react/data-display/mockup";
import DaisyuiLogo from "../../public/logos/daisyui.svg";
import SolidjsLogo from "../../public/logos/solidjs.webp";
import ReactLogo from "../../public/logos/react.svg";
import { BlockThumbnail } from "@/components/blocks/block-thumbnail";
import { blockCategories } from "@/lib/blocks";

export const metadata: Metadata = {
  title: "React daisyUI Components and Blocks for Tailwind CSS",
  description:
    "Explore jsx-daisyui, an open-source React component library with accessible, customizable daisyUI v5 and Tailwind CSS v4 components, plus 66 ready-made page blocks. Copy TypeScript-ready UI into your project.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "jsx-daisyui",
    title: "React daisyUI Components and Blocks for Tailwind CSS",
    description:
      "An open-source React component library built on daisyUI v5, Tailwind CSS v4, and TypeScript. Browse components and 66 ready-made page blocks with live previews.",
  },
};

const COMPONENT_COUNT = 60;
const blockTotal = blockCategories.reduce((sum, c) => sum + c.blocks.length, 0);
const featuredBlocks = ["hero", "features", "pricing", "testimonials", "faq", "footer"]
  .map((slug) => blockCategories.find((c) => c.slug === slug))
  .filter((c): c is (typeof blockCategories)[number] => Boolean(c));

const features = [
  {
    icon: Copy,
    title: "The code is yours",
    description:
      "One command copies a component into your project. Change it however you like. No package to keep up to date.",
  },
  {
    icon: Palette,
    title: "Every daisyUI theme",
    description:
      "Built on daisyUI 5 and Tailwind CSS 4. Switch between the 35 built-in themes or your own, and every block follows.",
  },
  {
    icon: ShieldCheck,
    title: "Typed from the start",
    description:
      "Each variant is a TypeScript prop, so your editor shows the options and catches typos before the browser does.",
  },
];

const inlineLogo = "inline-block size-[0.85em] align-[-0.1em] mx-[0.08em]";
const section = "container mx-auto max-w-7xl px-4 md:px-2";

export default function Home() {
  return (
    <main className="bg-base-100">
      {/* Hero — Relume Header 26 layout: stacked, left-aligned on phones and centered from md up */}
      <section className="md:px-4">
        <div className={`${section} flex flex-col items-start py-12 text-left md:items-center md:py-24 md:text-center lg:py-28`}>
          <Link href="/blocks" className="mb-6">
            <Badge variant="outline" className="gap-1.5 py-3 hover:border-base-content/30">
              New: {blockTotal} ready-made blocks <ArrowRight className="size-3.5" />
            </Badge>
          </Link>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-7xl">
            Beautiful{" "}
            <Image src={DaisyuiLogo} alt="" width={64} height={64} loading="eager" className={inlineLogo} />
            daisyUI components and blocks for{" "}
            <Image src={ReactLogo} alt="" width={64} height={64} loading="eager" className={inlineLogo} />
            React
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-base-content/70 md:mt-6 md:text-xl">
            {COMPONENT_COUNT} typed components and {blockTotal} page sections.
            Copy what you need, and the code lives in your project.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:justify-center">
            <Link href="/docs/introduction">
              <Button size="lg" color="primary" className="w-full sm:w-auto">
                Add your first component <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/blocks">
              <Button size="lg" variant="ghost" className="w-full border-base-300 sm:w-auto sm:border-transparent">
                Browse blocks
              </Button>
            </Link>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-base-content/60 md:mt-6">
            <Image src={SolidjsLogo} alt="" width={16} height={16} className="size-4" />
            SolidJS support is on the way.
          </p>

          <div className="mt-12 w-full max-w-2xl text-left md:mt-16">
            <MockupCode className="bg-neutral text-neutral-content">
              <MockupCode.Line prefix="$">npx jsx-daisyui add button</MockupCode.Line>
              <MockupCode.Line prefix=">" className="text-success">
                ✅ button → components/ui/button.tsx
              </MockupCode.Line>
            </MockupCode>
            <div className="mt-8 flex items-center gap-4">
              <div className="hidden shrink-0 items-end gap-1 text-base-content/50 sm:flex">
                <span className="mb-6 -rotate-6 font-[cursive] text-sm">and it&apos;s ready</span>
                <HandDrawnArrow className="h-10 w-16" />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button color="primary">Primary</Button>
                <Button color="secondary" variant="soft">
                  Soft
                </Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blocks */}
      <section className="border-t border-base-300 md:px-4">
        <div className={`${section} py-16 md:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Need a whole section? Paste a block.
              </h2>
              <p className="mt-3 text-lg text-pretty text-base-content/70">
                Navbars, heroes, pricing tables, footers and more. {blockTotal} blocks
                in {blockCategories.length} categories, each built from the same
                components.
              </p>
            </div>
            <Link href="/blocks" className="-ms-4 md:ms-0">
              <Button variant="ghost">
                See all {blockCategories.length} categories <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBlocks.map((category) => (
              <li key={category.slug}>
                <Link href={`/blocks/${category.slug}`} className="group block">
                  <div className="overflow-hidden rounded-box border border-base-300 transition-colors group-hover:border-base-content/25">
                    <BlockThumbnail slug={category.slug} />
                  </div>
                  <p className="mt-3 font-medium">
                    {category.title}{" "}
                    <span className="text-base-content/50 tabular-nums">
                      {category.blocks.length}
                    </span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-base-300 md:px-4">
        <div className={`${section} grid grid-cols-1 gap-10 py-16 md:grid-cols-3 md:py-20`}>
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title}>
              <Icon className="mb-4 size-6 text-primary" aria-hidden />
              <h3 className="mb-2 text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-base-content/70">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-base-300 md:px-4">
        <div className={`${section} flex flex-col items-center py-16 text-center md:py-24`}>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Your next page is a few commands away
          </h2>
          <p className="mt-3 text-lg text-base-content/70">Free and open source under the MIT license.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/docs/introduction">
              <Button size="lg" color="primary">
                Add your first component <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/blocks">
              <Button size="lg" variant="ghost">
                Browse blocks
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
function HandDrawnArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M3 8c9 -4 22 -3 31 5s16 17 25 18" />
      <path d="M50 25.5c3.5 2.5 6.5 4.5 9 5.5c-3 1.5 -6 3.5 -8.5 6" />
    </svg>
  );
}
