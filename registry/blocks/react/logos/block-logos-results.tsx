import Link from "@registry/components/react/navigation/link";

const RESULTS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z", value: "+32%", label: "trial to paid" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9", value: "−41%", label: "support tickets" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10", value: "2.4×", label: "faster onboarding" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z", value: "$1.2M", label: "saved per year" },
];

export function BlockLogosResults() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Results our customers report
          </h2>
          <Link href="#" variant="hover" className="text-sm font-medium">
            All case studies
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESULTS.map((item) => (
            <li key={item.name}>
              <a
                href="#"
                className="flex h-full flex-col rounded-box bg-base-100 p-6 shadow-sm transition-shadow duration-150 ease-out hover:shadow-md"
              >
                <span className="flex items-center gap-2 text-base-content/70">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-5" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                  <span className="font-semibold tracking-tight">{item.name}</span>
                </span>
                <span className="mt-10 text-4xl font-bold tabular-nums">{item.value}</span>
                <span className="mt-1 text-sm text-base-content/70">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
