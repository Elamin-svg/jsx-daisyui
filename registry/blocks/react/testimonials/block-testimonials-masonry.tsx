import { Avatar } from "@registry/components/react/data-display/avatar";

const REVIEWS = [
  { name: "Priya S.", handle: "@priyabuilds", quote: "Shipped our landing page in a day. The components just fit together." },
  { name: "Leo M.", handle: "@leomakes", quote: "I've tried every UI kit out there. This is the first one where I didn't fight the styles after a week. Themes switch cleanly and the props are typed, which saves me a lot of guessing." },
  { name: "Hana K.", handle: "@hanak", quote: "The docs answer the question before I have it." },
  { name: "Ravi P.", handle: "@ravip", quote: "Dark mode worked on the first try. That has never happened to me before." },
  { name: "Sofia D.", handle: "@sofiad", quote: "Our design system was 4,000 lines of CSS. Now it's a theme file and these components. New hires are productive on day two." },
  { name: "Omar A.", handle: "@omar_a", quote: "Copy, paste, done. Exactly what I want from a component library." },
];

export function BlockTestimonialsMasonry() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          What developers are saying
        </h2>

        <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {REVIEWS.map((review) => (
            <li key={review.handle} className="mb-4 break-inside-avoid">
              <figure className="rounded-box bg-base-100 p-6 shadow-sm">
                <figcaption className="flex items-center gap-3">
                  <Avatar placeholder size="xs">
                    <span className="text-xs">{review.name.slice(0, 1)}</span>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-sm text-base-content/60">{review.handle}</p>
                  </div>
                </figcaption>
                <blockquote className="mt-4 text-pretty">{review.quote}</blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
