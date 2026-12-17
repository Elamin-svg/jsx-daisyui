import { Avatar } from "@registry/components/react/data-display/avatar";
import { Rating } from "@registry/components/react/forms/rating";

const STOCK = "https://img.daisyui.com/images/stock";

const REVIEWS = [
  {
    quote: "Setup took one afternoon. By Monday the whole support team had moved over and nobody asked for the old tool back.",
    name: "Jonas Weber",
    role: "Support Lead, Kestrel",
    avatar: `${STOCK}/photo-1534528741775-53994a69daeb.webp`,
  },
  {
    quote: "The reports alone are worth it. I used to spend Friday building slides; now I send a link.",
    name: "Aisha Khan",
    role: "COO, Halcyon",
    avatar: `${STOCK}/photo-1567653418876-5bb0e566e1c2.webp`,
  },
  {
    quote: "Customers notice. Our reply time dropped from a day to under an hour and reviews went up with it.",
    name: "Tomás Ruiz",
    role: "Founder, Vertex",
    avatar: `${STOCK}/photo-1635805737707-575885ab0820.webp`,
  },
];

export function BlockTestimonialsGrid() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Loved by support teams
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            4.9 out of 5 from more than 1,200 reviews.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <li key={review.name}>
              <figure className="flex h-full flex-col rounded-box bg-base-100 p-6 shadow-sm">
                <Rating name={`rating-${review.name}`} value={5} readOnly size="xs">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Rating.Item key={star} itemIndex={star} color="bg-warning" />
                  ))}
                </Rating>
                <blockquote className="mt-4 text-pretty">&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 pt-6 shadow-[0_-1px_0] shadow-base-300">
                  <Avatar src={review.avatar} alt="" size="xs" />
                  <div>
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-sm text-base-content/70">{review.role}</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
