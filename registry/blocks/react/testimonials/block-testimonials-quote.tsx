import { Avatar } from "@registry/components/react/data-display/avatar";
import { Rating } from "@registry/components/react/forms/rating";

export function BlockTestimonialsQuote() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <figure className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Rating name="quote-rating" value={5} readOnly size="sm">
          {[1, 2, 3, 4, 5].map((star) => (
            <Rating.Item key={star} itemIndex={star} color="bg-warning" />
          ))}
        </Rating>

        <blockquote className="mt-6 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          &ldquo;We replaced three tools and a weekly status meeting. The team
          finally knows what everyone is working on without asking.&rdquo;
        </blockquote>

        <figcaption className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-6 sm:text-start">
          <div className="flex items-center gap-3">
            <Avatar
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt=""
              size="sm"
            />
            <div>
              <p className="font-semibold">Maya Lindqvist</p>
              <p className="text-sm text-base-content/70">Head of Product, Northwind</p>
            </div>
          </div>
          <span className="hidden h-10 w-px bg-base-300 sm:block" aria-hidden="true" />
          <span className="flex items-center gap-2 text-base-content/60">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" className="size-6" aria-hidden="true">
              <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
            </svg>
            <span className="text-lg font-semibold tracking-tight">Northwind</span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
