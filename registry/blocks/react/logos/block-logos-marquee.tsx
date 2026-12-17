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

function LogoList({ hidden }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 animate-[logos-marquee_40s_linear_infinite] items-center gap-14 pe-14 motion-reduce:animate-none"
    >
      {LOGOS.map((logo) => (
        <li key={logo.name} className="flex items-center gap-2 text-base-content/60">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-6" aria-hidden="true">
            <path d={logo.icon} />
          </svg>
          <span className="text-lg font-semibold tracking-tight whitespace-nowrap">{logo.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function BlockLogosMarquee() {
  return (
    <section className="w-full bg-base-200 py-12 sm:py-16">
      <style>{`@keyframes logos-marquee { to { transform: translateX(-100%); } }`}</style>
      <div className="mx-auto max-w-6xl px-6 sm:flex sm:items-center sm:gap-10">
        <p className="shrink-0 text-sm font-medium text-base-content/70 sm:max-w-40">
          Powering 2,000+ product teams
        </p>
        <div className="mt-6 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:mt-0 [&:hover_ul]:[animation-play-state:paused]">
          <LogoList />
          <LogoList hidden />
        </div>
      </div>
    </section>
  );
}
