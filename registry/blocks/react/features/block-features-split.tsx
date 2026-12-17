import Button from "@registry/components/react/forms/button";

export function BlockFeaturesSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="text-sm font-semibold text-primary">Reporting</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Reports your finance team will actually open
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Every number links back to the transaction behind it. Share a live
            report instead of exporting another spreadsheet.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <dt className="text-sm text-base-content/60">Faster month-end close</dt>
              <dd className="order-first text-3xl font-bold tabular-nums">3×</dd>
            </div>
            <div>
              <dt className="text-sm text-base-content/60">Hours saved per week</dt>
              <dd className="order-first text-3xl font-bold tabular-nums">11</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button color="primary">Try reporting</Button>
            <Button variant="link" className="px-0">
              See an example report
            </Button>
          </div>
        </div>

        <img
          src="/images/blocks/ui-dashboard-warm.svg"
          alt="A laptop on a desk showing charts"
          className="aspect-square w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
        />
      </div>
    </section>
  );
}
