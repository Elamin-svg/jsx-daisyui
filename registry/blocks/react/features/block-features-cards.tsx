import { Card } from "@registry/components/react/data-display/card";
import Link from "@registry/components/react/navigation/link";

const CARDS = [
  {
    title: "Book in two taps",
    description: "Pick a time that suits you; we confirm right away.",
    image: "/images/blocks/photo-green.svg",
  },
  {
    title: "Chefs you can talk to",
    description: "Ask about allergies or swaps before you order.",
    image: "/images/blocks/photo-warm.svg",
  },
  {
    title: "Delivered still warm",
    description: "Insulated boxes and routes planned around your door.",
    image: "/images/blocks/photo-rose.svg",
  },
];

export function BlockFeaturesCards() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Restaurant food, on your schedule
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            We work with 40 local kitchens. You choose the dish and the time.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <Card key={card.title} variant="border" className="border-base-300">
              <figure className="p-2 pb-0">
                <img
                  src={card.image}
                  alt=""
                  className="aspect-[4/3] w-full rounded-[calc(var(--radius-box)-0.5rem)] object-cover"
                />
              </figure>
              <Card.Body>
                <Card.Title>{card.title}</Card.Title>
                <p className="text-base-content/70">{card.description}</p>
                <Link href="#" color="primary" variant="hover" className="mt-2 text-sm font-medium">
                  Learn more
                </Link>
              </Card.Body>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
