import Button from "@registry/components/react/forms/button";

const POINTS = [
  "Fresh produce from farms within 80 km",
  "Delivered the morning after harvest",
  "Pause or skip any week",
];

export function BlockHeroOverlap() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Seasonal boxes straight from local farms
          </h1>
          <p className="mt-5 text-lg text-pretty text-base-content/70">
            Pick a box size once. Every week we fill it with what is ripe right
            now, and bring it to your door.
          </p>

          <ul className="mt-6 flex flex-col gap-2">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 size-5 shrink-0 text-success"
                  aria-hidden="true"
                >
                  <path d="m5 12 5 5L20 7" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button color="primary">Choose a box</Button>
            <Button variant="outline">How it works</Button>
          </div>
        </div>

        <div className="relative pb-10">
          <img
            src="/images/blocks/photo-green.svg"
            alt="Crates of vegetables at a farm market"
            className="aspect-[2/3] w-[70%] rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
          />
          <img
            src="/images/blocks/photo-warm.svg"
            alt="A fresh salad bowl"
            className="absolute top-[12%] right-0 aspect-square w-1/2 rounded-box object-cover shadow-xl ring-4 ring-base-200"
          />
          <div className="absolute bottom-0 left-[45%] rounded-box bg-base-100 px-4 py-3 shadow-lg">
            <p className="text-2xl font-bold tabular-nums">4.9/5</p>
            <p className="text-sm text-base-content/70">from 3,200 reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
