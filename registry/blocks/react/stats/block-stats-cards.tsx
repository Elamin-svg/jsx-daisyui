const STATS = [
  {
    value: "87%",
    label: "of teams cut meeting time in the first month",
    className: "bg-base-100",
  },
  {
    value: "6.5h",
    label: "given back to each person every week",
    className: "bg-primary text-primary-content",
  },
  {
    value: "1,900",
    label: "companies run their week with us",
    className: "bg-neutral text-neutral-content",
  },
];

export function BlockStatsCards() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Fewer meetings, more finished work
        </h2>

        <dl className="mt-12 grid gap-4 md:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.value}
              className={`flex min-h-56 flex-col justify-between rounded-box p-6 shadow-sm sm:p-8 ${stat.className}`}
            >
              <dt className="max-w-56 text-lg text-pretty opacity-80">{stat.label}</dt>
              <dd className="order-first text-6xl font-bold tracking-tight tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
