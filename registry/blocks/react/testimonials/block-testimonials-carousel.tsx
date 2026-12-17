import { Avatar } from "@registry/components/react/data-display/avatar";
import { Rating } from "@registry/components/react/forms/rating";
import { Carousel } from "@registry/components/react/data-display/carousel";

const STOCK = "https://img.daisyui.com/images/stock";

const REVIEWS = [
  { name: "Clara B.", place: "Lisbon", avatar: `${STOCK}/photo-1534528741775-53994a69daeb.webp`, quote: "The guide knew every back street. We ate where locals eat and never waited in a line." },
  { name: "Noah F.", place: "Kyoto", avatar: `${STOCK}/photo-1567653418876-5bb0e566e1c2.webp`, quote: "Booked the night before and everything was ready at the station. Zero stress." },
  { name: "Ines R.", place: "Marrakesh", avatar: `${STOCK}/photo-1635805737707-575885ab0820.webp`, quote: "Small group, great pace, and they sorted a missed train for us within minutes." },
  { name: "Sam T.", place: "Oaxaca", avatar: `${STOCK}/photo-1534528741775-53994a69daeb.webp`, quote: "Best food tour I've done. The mole tasting alone was worth the trip." },
  { name: "Yuki H.", place: "Tbilisi", avatar: `${STOCK}/photo-1567653418876-5bb0e566e1c2.webp`, quote: "Felt like visiting a friend's city. Already planning the next one." },
];

export function BlockTestimonialsCarousel() {
  return (
    <section className="w-full bg-base-100 py-16 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Travellers&apos; reviews
          </h2>
          <p className="mt-2 text-base-content/70">Swipe to read more.</p>
        </div>
        <p className="text-sm text-base-content/70">
          <span className="text-lg font-bold text-base-content tabular-nums">4.9</span> average from 6,300 trips
        </p>
      </div>

      <Carousel className="mx-auto mt-10 w-full max-w-6xl gap-4 scroll-px-6 px-6 pb-2">
        {REVIEWS.map((review) => (
          <Carousel.Item key={review.name + review.place} className="w-[85%] sm:w-[45%] lg:w-[30%]">
            <figure className="flex w-full flex-col rounded-box border border-base-300 p-6">
              <Rating name={`rating-${review.place}`} value={5} readOnly size="xs">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Rating.Item key={star} itemIndex={star} color="bg-warning" />
                ))}
              </Rating>
              <blockquote className="mt-4 grow text-pretty">&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Avatar src={review.avatar} alt="" size="xs" />
                <div>
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-sm text-base-content/70">Trip to {review.place}</p>
                </div>
              </figcaption>
            </figure>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}
