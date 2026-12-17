export function BlockTestimonialsSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <figure className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <img
          src="/images/blocks/person.svg"
          alt="Portrait of Elena Novak"
          className="aspect-[4/5] w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
        />

        <div>
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-10 text-primary" aria-hidden="true">
            <path d="M4 11a5 5 0 0 1 5-5v2a3 3 0 0 0-3 3h3v7H4v-7Zm11 0a5 5 0 0 1 5-5v2a3 3 0 0 0-3 3h3v7h-5v-7Z" />
          </svg>
          <blockquote className="mt-6 text-2xl font-medium tracking-tight text-pretty sm:text-3xl">
            &ldquo;I hired four designers through the platform in a month. Every
            one of them is still with us two years later.&rdquo;
          </blockquote>
          <figcaption className="mt-8">
            <p className="font-semibold">Elena Novak</p>
            <p className="text-base-content/70">Design Director, Meridian</p>
          </figcaption>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-base-300 pt-8">
            <div>
              <dt className="text-sm text-base-content/70">Time to hire</dt>
              <dd className="order-first text-3xl font-bold tabular-nums">−60%</dd>
            </div>
            <div>
              <dt className="text-sm text-base-content/70">Two-year retention</dt>
              <dd className="order-first text-3xl font-bold tabular-nums">100%</dd>
            </div>
          </dl>
        </div>
      </figure>
    </section>
  );
}
