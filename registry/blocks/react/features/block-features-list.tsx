const ITEMS = [
  {
    title: "Draft in your own voice",
    description: "Write once; we keep your tone across every channel.",
    icon: "M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4",
  },
  {
    title: "Schedule a month ahead",
    description: "Drag posts onto a calendar and they go out on time.",
    icon: "M7 3v3m10-3v3M4 9h16M5 5h14v15H5V5Z",
  },
  {
    title: "Learn what works",
    description: "Weekly reports show which posts brought people back.",
    icon: "M4 19V9m6 10V5m6 14v-7m4 7H2",
  },
];

export function BlockFeaturesList() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <img
          src="/images/blocks/photo-violet.svg"
          alt="A team planning content around a table"
          className="aspect-[4/5] w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10 md:order-last"
        />

        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Plan, write and publish without switching tabs
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            One place for the whole content calendar, from first idea to the
            numbers after it goes live.
          </p>

          <ul className="mt-10 flex flex-col gap-8">
            {ITEMS.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-field bg-base-100 text-primary shadow-sm">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                </span>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-base-content/70">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
