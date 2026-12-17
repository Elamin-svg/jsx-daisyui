const LOGOS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z" },
  { name: "Meridian", icon: "M3 12h18M12 3v18" },
  { name: "Quanta", icon: "M5 5h14v14H5z" },
];

export function BlockLogosRow() {
  return (
    <section className="w-full bg-base-100 px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-medium text-base-content/60">
          Trusted by more than 2,000 teams, from startups to public companies
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {LOGOS.map((logo) => (
            <li key={logo.name} className="flex items-center gap-2 text-base-content/60">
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
