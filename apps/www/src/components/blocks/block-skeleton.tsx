import Skeleton from "@registry/components/react/feedback/skeleton";

/**
 * Placeholder shown while a block preview loads. Shaped like a generic
 * section (heading, text, actions, media) so the page doesn't jump when the
 * real block arrives.
 */
export function BlockSkeleton() {
  return (
    <div role="status" aria-live="polite" className="w-full bg-base-100 px-6 py-14 sm:py-20">
      <span className="sr-only">Loading block…</span>
      <div aria-hidden="true" className="mx-auto flex max-w-2xl flex-col items-center gap-4 motion-reduce:[&_.skeleton]:animate-none">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="mt-2 h-9 w-full max-w-lg" />
        <Skeleton className="h-9 w-3/4 max-w-sm" />
        <Skeleton className="mt-2 h-4 w-full max-w-md" />
        <Skeleton className="h-4 w-2/3 max-w-xs" />
        <div className="mt-4 flex gap-3">
          <Skeleton className="h-10 w-32 rounded-field" />
          <Skeleton className="h-10 w-28 rounded-field" />
        </div>
      </div>
      <Skeleton aria-hidden="true" className="mx-auto mt-12 aspect-[21/9] w-full max-w-5xl motion-reduce:animate-none" />
    </div>
  );
}
