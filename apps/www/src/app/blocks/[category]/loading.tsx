import Skeleton from "@registry/components/react/feedback/skeleton";
import { BlockSkeleton } from "@/components/blocks/block-skeleton";

export default function Loading() {
  return (
    <main className="container mx-auto max-w-7xl px-4 py-12 md:px-8">
      <span className="sr-only" role="status">
        Loading blocks…
      </span>
      <div aria-hidden="true">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-4 h-10 w-56" />
        <Skeleton className="mt-4 h-5 w-full max-w-xl" />

        <div className="mt-8 flex gap-2 overflow-hidden">
          {Array.from({ length: 8 }, (_, i) => (
            <Skeleton key={i} className="h-8 w-24 shrink-0 rounded-field" />
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-16">
          {[0, 1].map((i) => (
            <div key={i}>
              <Skeleton className="h-7 w-48" />
              <Skeleton className="mt-2 h-4 w-80 max-w-full" />
              <div className="mt-3 overflow-hidden rounded-box border border-base-300">
                <div className="h-11 border-b border-base-300 bg-base-200" />
                <BlockSkeleton />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
