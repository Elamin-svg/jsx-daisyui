const LOGOS = [
  { name: "Northwind", icon: "M12 2 3 7v10l9 5 9-5V7l-9-5Z" },
  { name: "Kestrel", icon: "M3 12h18M12 3l9 9-9 9" },
  { name: "Halcyon", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10" },
  { name: "Vertex", icon: "M12 3 21 20H3L12 3Z" },
  { name: "Meridian", icon: "M3 12h18M12 3v18" },
  { name: "Quanta", icon: "M5 5h14v14H5z" },
  { name: "Lattice", icon: "M4 4h16v16H4zM4 12h16M12 4v16" },
  { name: "Ember", icon: "M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-4 2-6 5-10Z" },
];

export function BlockLogosGrid() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mx-auto max-w-xl text-center text-2xl font-bold tracking-tight text-balance sm:text-3xl">
          The tools behind teams you already know
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="flex h-24 items-center justify-center gap-2 rounded-box bg-base-200 text-base-content/70"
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
