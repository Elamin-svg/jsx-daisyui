import { MockupBrowser } from "@registry/components/react/data-display/mockup";
import Status from "@registry/components/react/feedback/status";

export function BlockFeaturesBento() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Built for teams that ship every day
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Previews, checks and rollbacks for every change, without a single
            config file.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          <article className="flex flex-col overflow-hidden rounded-box bg-base-100 shadow-sm md:col-span-2 md:row-span-2">
            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-semibold">A preview for every pull request</h3>
              <p className="mt-2 max-w-md text-base-content/70">
                Each branch gets its own URL, so reviewers see the change
                instead of reading about it.
              </p>
            </div>
            <div className="mt-auto px-6 sm:px-8">
              <MockupBrowser className="rounded-b-none border-b-0 bg-base-200">
                <MockupBrowser.Toolbar url="fix-checkout.preview.app" className="text-sm" />
                <img
                  src="/images/blocks/ui-dashboard.svg"
                  alt=""
                  className="aspect-[16/8] w-full object-cover"
                />
              </MockupBrowser>
            </div>
          </article>

          <article className="rounded-box bg-base-100 p-6 shadow-sm">
            <p className="text-4xl font-bold tabular-nums">38s</p>
            <h3 className="mt-3 font-semibold">Median build time</h3>
            <p className="mt-1 text-sm text-base-content/70">
              Caching that remembers what didn&apos;t change.
            </p>
          </article>

          <article className="rounded-box bg-neutral p-6 text-neutral-content shadow-sm">
            <div className="flex gap-1" aria-hidden="true">
              <Status color="success" />
              <Status color="success" />
              <Status color="success" />
              <Status color="error" />
              <Status color="success" />
            </div>
            <h3 className="mt-4 font-semibold">One-click rollback</h3>
            <p className="mt-1 text-sm text-neutral-content/70">
              A bad deploy is one button away from the last good one.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
