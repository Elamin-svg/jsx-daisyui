const STATS = [
  { value: "12M", label: "Meals delivered since 2019" },
  { value: "3,400", label: "Partner restaurants" },
  { value: "28 min", label: "Average delivery time" },
  { value: "4.8", label: "Rating across both app stores" },
];

export function BlockStatsSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-primary">By the numbers</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Small kitchens, delivered at city scale
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            We started with six restaurants in one neighbourhood. Today we
            deliver in 40 cities and still pay kitchens within a day.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          {STATS.map((stat) => (
            <div key={stat.label} className="border-t-2 border-base-content pt-4">
              <dt className="text-base-content/70">{stat.label}</dt>
              <dd className="order-first mb-2 text-5xl font-bold tracking-tight tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
