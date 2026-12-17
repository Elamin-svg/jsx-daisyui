import type { ReactNode } from "react";

type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

const FEATURES: Feature[] = [
  {
    title: "Fast by default",
    description: "Static rendering and edge caching keep every page quick.",
    icon: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />,
  },
  {
    title: "Secure sign-in",
    description: "Passkeys, magic links and SSO without extra setup.",
    icon: (
      <>
        <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Themeable",
    description: "Switch between every daisyUI theme with one attribute.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18" />
        <path d="M12 3a9 9 0 0 1 0 18" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    title: "Typed components",
    description: "Every prop is typed, so mistakes show up in your editor.",
    icon: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />,
  },
  {
    title: "Composable",
    description: "Small parts that fit together into larger layouts.",
    icon: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 13 9 5 9-5" />
      </>
    ),
  },
  {
    title: "Accessible",
    description: "Keyboard support and sensible ARIA attributes built in.",
    icon: (
      <>
        <circle cx="12" cy="5" r="1.5" />
        <path d="M5 9h14M12 9v5M9 21l3-7 3 7" />
      </>
    ),
  },
];

export function BlockFeatures() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">Why teams switch</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="mt-4 text-pretty text-base-content/70">
            A focused set of building blocks that stay out of your way.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-field bg-primary/10 text-primary">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                  aria-hidden="true"
                >
                  {feature.icon}
                </svg>
              </span>
              <div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm text-pretty text-base-content/70">
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
