import Button from "@registry/components/react/forms/button";

const LOGOS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z" },
  { name: "Meridian", icon: "M3 12h18M12 3v18" },
  { name: "Quanta", icon: "M5 5h14v14H5z" },
];

export function BlockLogosSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Teams switch to us and stay
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            97% of customers renew after their first year. Read how they moved
            over in a weekend.
          </p>
          <Button variant="outline" className="mt-6">
            Read customer stories
          </Button>
        </div>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-box bg-base-300 outline-1 outline-base-300 sm:grid-cols-3">
          {LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="flex h-28 items-center justify-center gap-2 bg-base-100 text-base-content/70"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-6" aria-hidden="true">
                <path d={logo.icon} />
              </svg>
              <span className="text-lg font-semibold tracking-tight">{logo.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
