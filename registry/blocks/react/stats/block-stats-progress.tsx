import Progress from "@registry/components/react/feedback/progress";

const GOALS = [
  { label: "Trees planted", value: 82, current: "82,000", target: "100,000" },
  { label: "Volunteers signed up", value: 64, current: "1,280", target: "2,000" },
  { label: "Funds raised", value: 91, current: "€455k", target: "€500k" },
];

export function BlockStatsProgress() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Our 2026 goals, in public
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            We publish progress every Monday so you can see exactly where your
            donation went.
          </p>
        </div>

        <ul className="flex flex-col gap-4">
          {GOALS.map((goal) => (
            <li key={goal.label} className="rounded-box bg-base-100 p-6 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">{goal.label}</h3>
                <p className="text-sm text-base-content/70 tabular-nums">
                  <span className="text-lg font-bold text-base-content">{goal.current}</span> of {goal.target}
                </p>
              </div>
              <Progress
                color="primary"
                value={goal.value}
                max={100}
                aria-label={`${goal.label}: ${goal.value}% of goal`}
                className="mt-4 h-2.5"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
