const STATS = [
  { value: "120 ha", label: "of farmland restored" },
  { value: "48", label: "families farming with us" },
  { value: "0", label: "synthetic pesticides used" },
];

export function BlockStatsImage() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="relative">
          <img
            src="/images/blocks/photo-green.svg"
            alt="Fresh vegetables at a market stall"
            className="aspect-[4/5] w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
          />
          <div className="absolute start-4 bottom-4 rounded-box bg-base-100/90 px-5 py-4 shadow-lg backdrop-blur">
            <p className="text-3xl font-bold tabular-nums">2,400 t</p>
            <p className="text-sm text-base-content/70">harvested last season</p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Ten years of farming that gives back to the soil
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Every box you order funds another hectare of regenerative farming
            in the valley.
          </p>
          <dl className="mt-10 flex flex-col divide-y divide-base-300">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex items-baseline justify-between gap-4 py-4">
                <dt className="text-base-content/70">{stat.label}</dt>
                <dd className="text-2xl font-bold tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
