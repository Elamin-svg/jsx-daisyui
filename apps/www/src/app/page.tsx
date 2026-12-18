import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Check, Copy, Palette, ShieldCheck } from "lucide-react";
import Button from "@registry/components/react/forms/button";
import Badge from "@registry/components/react/data-display/badge";
import { Card } from "@registry/components/react/data-display/card";
import { MockupCode } from "@registry/components/react/data-display/mockup";
import DaisyuiLogo from "../../public/logos/daisyui.svg";
import SolidjsLogo from "../../public/logos/solidjs.webp";
import ReactLogo from "../../public/logos/react.svg";
import { BlockThumbnail } from "@/components/blocks/block-thumbnail";
import { blockCategories } from "@/lib/blocks";

const TITLE = "daisyUI Components for React and SolidJS";
const DESCRIPTION =
  "Free daisyUI components for React and SolidJS. Add typed daisyUI 5 components with one command: the CLI detects your framework. Plus ready-made page blocks for both. Tailwind CSS 4, TypeScript, MIT licensed.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | jsx-daisyui` },
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "jsx-daisyui",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const COMPONENT_COUNT = 60;
const blockTotal = blockCategories.reduce((sum, c) => sum + c.blocks.length, 0);
const featuredBlocks = ["hero", "features", "pricing", "testimonials", "faq", "footer"]
  .map((slug) => blockCategories.find((c) => c.slug === slug))
  .filter((c): c is (typeof blockCategories)[number] => Boolean(c));
const heroBlocks = featuredBlocks.filter((c) => ["hero", "pricing", "footer"].includes(c.slug));

const heroPoints = [
  `${COMPONENT_COUNT} components for React and SolidJS, with a typed prop for every daisyUI variant`,
  "One command adds a component; the CLI detects React or SolidJS for you",
  "Works with all 35 daisyUI themes, dark mode included",
  `${blockTotal} ready-made blocks for React and SolidJS when you need a whole page section`,
];

const features = [
  {
    icon: Copy,
    title: "The code is yours",
    description:
      "One command copies the React or SolidJS version of a component into your project. Change it however you like. No package to keep up to date.",
  },
  {
    icon: Palette,
    title: "Every daisyUI theme",
    description:
      "Built on daisyUI 5 and Tailwind CSS 4. Switch between the 35 built-in themes or your own, and every component follows.",
  },
  {
    icon: ShieldCheck,
    title: "Typed from the start",
    description:
      "Each variant is a TypeScript prop, so your editor shows the options and catches typos before the browser does.",
  },
];

const faqs = [
  {
    question: "What is jsx-daisyui?",
    answer:
      "A free collection of daisyUI components for React and SolidJS. daisyUI itself ships CSS classes. jsx-daisyui turns them into typed components, and offers ready-made page blocks for React and SolidJS built from them.",
  },
  {
    question: "Does it work with SolidJS?",
    answer:
      "Yes. Every component has a SolidJS version with the same props, built with signals and splitProps. The CLI sees solid-js in your package.json and adds the SolidJS version; the docs show the SolidJS code when you pick SolidJS in the sidebar.",
  },
  {
    question: "Do I install it as an npm package?",
    answer:
      "No. The CLI copies each component into your components/ui folder, and blocks are code you paste. Nothing to update, and no version conflicts.",
  },
  {
    question: "Which versions does it support?",
    answer:
      "daisyUI 5, Tailwind CSS 4, React 18 or 19 and SolidJS 1.8 or newer, written in TypeScript. It works in Next.js, Vite, React Router, SolidStart, Astro and any other React or SolidJS setup with Tailwind.",
  },
  {
    question: "How is it different from shadcn/ui?",
    answer:
      "The idea is the same: you own the code. The styling comes from daisyUI, so you get its themes and short class names instead of Radix primitives and CSS variables you maintain yourself.",
  },
  {
    question: "Can I use it in commercial projects?",
    answer: "Yes. Every block and component is MIT licensed, free for personal and commercial work.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "jsx-daisyui",
      url: "https://jsx-daisyui.com",
      description: DESCRIPTION,
    },
    {
      "@type": "SoftwareSourceCode",
      name: "jsx-daisyui",
      description: DESCRIPTION,
      url: "https://jsx-daisyui.com",
      codeRepository: "https://github.com/Elamin-svg/jsx-daisyui",
      programmingLanguage: ["TypeScript", "React", "SolidJS"],
      license: "https://opensource.org/licenses/MIT",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const inlineLogo = "inline-block size-[0.85em] align-[-0.1em] mx-[0.08em]";
const section = "container mx-auto max-w-7xl px-4 md:px-2";

export default function Home() {
  return (
    <main className="bg-base-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero: copy on the left, a live example card on the right from lg up */}
      <section className="md:px-4">
        <div className={`${section} grid items-center gap-12 py-12 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24`}>
          <div className="flex flex-col items-start">
            <Link href="/docs/solid/button" className="mb-6">
              <Badge variant="outline" className="gap-1.5 py-3 hover:border-base-content/30">
                <Image src={SolidjsLogo} alt="" width={14} height={14} className="size-3.5" />
                New: SolidJS components <ArrowRight className="size-3.5" />
              </Badge>
            </Link>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl">
              <Image src={DaisyuiLogo} alt="" width={64} height={64} loading="eager" className={inlineLogo} />
              daisyUI components for{" "}
              <Image src={ReactLogo} alt="" width={64} height={64} loading="eager" className={inlineLogo} />
              React and{" "}
              <Image src={SolidjsLogo} alt="" width={64} height={64} loading="eager" className={inlineLogo} />
              SolidJS
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-base-content/70 md:mt-6">
              Free, open-source UI components with typed props for every daisyUI
              variant. Add one with a single command and get the React or SolidJS
              version, whichever your project uses. Every file lands in your
              project, so you can change every line.
            </p>
            <ul className="mt-6 grid gap-2.5 text-base-content/80">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/docs/introduction">
                <Button size="lg" color="primary" className="w-full sm:w-auto">
                  Explore {COMPONENT_COUNT} components <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/blocks">
                <Button size="lg" variant="ghost" className="w-full border-base-300 sm:w-auto sm:border-transparent">
                  Browse blocks
                </Button>
              </Link>
            </div>
          </div>

          <Card variant="border" className="w-full min-w-0 border-base-300 bg-base-200">
            <Card.Body className="gap-6 p-5 sm:p-7">
              <div>
                <p className="mb-3 text-sm font-medium text-base-content/60">1. Add a component</p>
                <MockupCode className="bg-neutral text-neutral-content">
                  <MockupCode.Line prefix="$">npx jsx-daisyui add button</MockupCode.Line>
                  <MockupCode.Line prefix=">" className="text-success">
                    ✅ button (React) → components/ui/button.tsx
                  </MockupCode.Line>
                </MockupCode>
              </div>
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-medium text-base-content/60">
                  2. Use it with typed props
                  <HandDrawnArrow className="hidden h-5 w-8 rotate-12 sm:block" />
                </p>
                <div className="flex flex-wrap gap-2 rounded-box bg-base-100 p-4">
                  <Button color="primary">Primary</Button>
                  <Button color="secondary" variant="soft">
                    Soft
                  </Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium text-base-content/60">3. Or paste a whole section</p>
                <ul className="grid grid-cols-3 gap-3">
                  {heroBlocks.map((category) => (
                    <li key={category.slug}>
                      <Link href={`/blocks/${category.slug}`} className="group block">
                        <div className="overflow-hidden rounded-box border border-base-300 bg-base-100 transition-colors group-hover:border-base-content/25">
                          <BlockThumbnail slug={category.slug} />
                        </div>
                        <p className="mt-2 text-sm">{category.title}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Card.Body>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-base-300 md:px-4">
        <div className={`${section} py-16 md:py-20`}>
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
            daisyUI components that feel native to React and SolidJS
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <Icon className="mb-4 size-6 text-primary" aria-hidden />
                <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                <p className="leading-relaxed text-base-content/70">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blocks */}
      <section className="border-t border-base-300 md:px-4">
        <div className={`${section} py-16 md:py-24`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Need a whole section? Start from a block
              </h2>
              <p className="mt-3 text-lg text-pretty text-base-content/70">
                Navbars, hero sections, pricing tables, FAQs, footers and login
                forms: {blockTotal} blocks for React and SolidJS in {blockCategories.length}{" "}
                categories, built from the same components, so a whole landing
                page fits together.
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

      {/* FAQ */}
      <section className="border-t border-base-300 md:px-4">
        <div className={`${section} grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_2fr]`}>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Questions</h2>
          <dl className="grid gap-8">
            {faqs.map(({ question, answer }) => (
              <div key={question}>
                <dt className="text-lg font-semibold">{question}</dt>
                <dd className="mt-2 leading-relaxed text-pretty text-base-content/70">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-base-300 md:px-4">
        <div className={`${section} flex flex-col items-center py-16 text-center md:py-24`}>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance md:text-4xl">
            Add your first daisyUI component in one command
          </h2>
          <p className="mt-3 text-lg text-pretty text-base-content/70">
            Free daisyUI components for React and SolidJS. Open source under the MIT license.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/docs/installation">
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
