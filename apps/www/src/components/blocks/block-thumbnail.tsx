import type { ReactNode } from "react";

/* Small wireframe sketches for the block category cards. Decorative only. */

function Line({ className = "" }: { className?: string }) {
  return <span className={`block h-1.5 rounded-full bg-base-content/15 ${className}`} />;
}

function Box({ className = "" }: { className?: string }) {
  return <span className={`block rounded-[0.3rem] bg-base-content/10 ${className}`} />;
}

function Accent({ className = "" }: { className?: string }) {
  return <span className={`block rounded-[0.3rem] bg-primary/70 ${className}`} />;
}

const SKETCHES: Record<string, ReactNode> = {
  navbar: (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center gap-2 rounded-md bg-base-100 px-3 py-2.5 shadow-sm">
        <Accent className="size-3 rounded-full" />
        <Line className="w-8" />
        <span className="ms-auto flex gap-2">
          <Line className="w-5" />
          <Line className="w-5" />
          <Line className="w-5" />
        </span>
        <Accent className="h-3 w-8" />
      </div>
      <Box className="h-12 opacity-50" />
    </div>
  ),
  hero: (
    <div className="flex w-full flex-col items-center gap-2">
      <Line className="h-2.5 w-3/4" />
      <Line className="h-2.5 w-1/2" />
      <Line className="mt-1 w-2/3 opacity-60" />
      <span className="mt-1 flex gap-1.5">
        <Accent className="h-3.5 w-10" />
        <Box className="h-3.5 w-10" />
      </span>
      <Box className="mt-2 h-10 w-full" />
    </div>
  ),
  features: (
    <div className="grid w-full grid-cols-3 gap-3">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="flex flex-col gap-1.5">
          <Accent className="size-4 opacity-80" />
          <Line className="w-full" />
          <Line className="w-2/3 opacity-60" />
        </span>
      ))}
    </div>
  ),
  logos: (
    <div className="flex w-full flex-col items-center gap-4">
      <Line className="w-1/2 opacity-60" />
      <div className="grid w-full grid-cols-4 gap-2">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Box key={i} className="h-6" />
        ))}
      </div>
    </div>
  ),
  stats: (
    <div className="grid w-full grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <span key={i} className="flex flex-col gap-1.5 rounded-md bg-base-100 p-2.5 shadow-sm">
          <span className={`block h-4 w-3/4 rounded-sm ${i === 1 ? "bg-primary/70" : "bg-base-content/30"}`} />
          <Line className="w-full opacity-60" />
        </span>
      ))}
    </div>
  ),
  testimonials: (
    <div className="grid w-full grid-cols-2 gap-2">
      {[0, 1].map((i) => (
        <span key={i} className="flex flex-col gap-1.5 rounded-md bg-base-100 p-2.5 shadow-sm">
          <span className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((s) => (
              <span key={s} className="mask mask-star-2 size-2 bg-warning" />
            ))}
          </span>
          <Line className="w-full" />
          <Line className="w-4/5" />
          <span className="mt-1 flex items-center gap-1.5">
            <Box className="size-3.5 rounded-full" />
            <Line className="w-8 opacity-60" />
          </span>
        </span>
      ))}
    </div>
  ),
  pricing: (
    <div className="grid w-full grid-cols-3 items-center gap-2">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`flex flex-col gap-1.5 rounded-md p-2 shadow-sm ${i === 1 ? "bg-neutral py-3.5" : "bg-base-100"}`}
        >
          <span className={`block h-3 w-2/3 rounded-sm ${i === 1 ? "bg-neutral-content/60" : "bg-base-content/30"}`} />
          <Line className="w-full opacity-60" />
          <Line className="w-4/5 opacity-60" />
          <span className={`mt-1 block h-2.5 rounded-sm ${i === 1 ? "bg-primary" : "bg-base-content/15"}`} />
        </span>
      ))}
    </div>
  ),
  faq: (
    <div className="flex w-full flex-col gap-1.5">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="flex items-center justify-between rounded-md bg-base-100 px-3 py-2 shadow-sm">
          <Line className={i % 2 ? "w-1/2" : "w-2/3"} />
          <span className="text-[0.6rem] leading-none text-base-content/40">+</span>
        </span>
      ))}
    </div>
  ),
  cta: (
    <div className="flex w-full items-center justify-between gap-3 rounded-md bg-primary/80 p-4">
      <span className="flex w-1/2 flex-col gap-1.5">
        <span className="block h-2.5 w-full rounded-full bg-primary-content/70" />
        <span className="block h-1.5 w-3/4 rounded-full bg-primary-content/40" />
      </span>
      <span className="block h-4 w-12 rounded-sm bg-primary-content" />
    </div>
  ),
  team: (
    <div className="grid w-full grid-cols-4 gap-2">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="flex flex-col items-center gap-1.5">
          <Box className="aspect-square w-full" />
          <Line className="w-3/4" />
          <Line className="w-1/2 opacity-60" />
        </span>
      ))}
    </div>
  ),
  contact: (
    <div className="grid w-full grid-cols-2 gap-3">
      <span className="flex flex-col gap-2">
        <Line className="h-2.5 w-3/4" />
        <Line className="w-full opacity-60" />
        <Line className="w-2/3 opacity-60" />
      </span>
      <span className="flex flex-col gap-1.5 rounded-md bg-base-100 p-2 shadow-sm">
        <Box className="h-3" />
        <Box className="h-3" />
        <Box className="h-6" />
        <Accent className="h-3" />
      </span>
    </div>
  ),
  footer: (
    <div className="flex w-full flex-col gap-3 self-end">
      <div className="grid grid-cols-4 gap-3">
        <span className="flex flex-col gap-1.5">
          <Accent className="size-3 rounded-full" />
          <Line className="w-full opacity-60" />
        </span>
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex flex-col gap-1.5">
            <Line className="w-2/3" />
            <Line className="w-full opacity-60" />
            <Line className="w-3/4 opacity-60" />
          </span>
        ))}
      </div>
      <span className="block h-px bg-base-content/15" />
      <Line className="w-1/3 opacity-60" />
    </div>
  ),
  auth: (
    <div className="mx-auto flex w-1/2 flex-col gap-1.5 rounded-md bg-base-100 p-3 shadow-sm">
      <Line className="h-2.5 w-2/3" />
      <Box className="mt-1 h-3" />
      <Box className="h-3" />
      <Accent className="mt-1 h-3" />
    </div>
  ),
};

export function BlockThumbnail({ slug }: { slug: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] items-center bg-base-200 px-6 py-5 transition-[background-color] duration-150 ease-out group-hover:bg-base-300/70"
    >
      {SKETCHES[slug]}
    </div>
  );
}
