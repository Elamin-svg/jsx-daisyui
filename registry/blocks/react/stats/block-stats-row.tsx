import { Stat } from "@registry/components/react/data-display/stat";

const STATS = [
  { title: "Active users", value: "48,200", desc: "+12% this quarter" },
  { title: "Countries", value: "94", desc: "6 added this year" },
  { title: "Uptime", value: "99.98%", desc: "Last 12 months" },
  { title: "Support reply", value: "4 min", desc: "Median, 24/7" },
];

export function BlockStatsRow() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Growing with the people who use it
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Numbers from our public dashboard, updated every night.
          </p>
        </div>

        <Stat direction="responsive" className="mt-12 w-full bg-base-100">
          {STATS.map((stat) => (
            <Stat.Item key={stat.title}>
              <Stat.Title>{stat.title}</Stat.Title>
              <Stat.Value className="tabular-nums">{stat.value}</Stat.Value>
              <Stat.Desc>{stat.desc}</Stat.Desc>
            </Stat.Item>
          ))}
        </Stat>
      </div>
    </section>
  );
}
