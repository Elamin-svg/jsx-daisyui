import Button from "@registry/components/react/forms/button";

export function BlockCtaSplit() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your first 100 orders are on us
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Open your shop today and we waive all transaction fees until your
            hundredth sale.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button color="primary">Open your shop</Button>
            <Button variant="outline">Talk to sales</Button>
          </div>
        </div>
        <img
          src="/images/blocks/photo-warm.svg"
          alt="Packed orders ready to ship"
          className="aspect-[4/3] w-full rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
        />
      </div>
    </section>
  );
}
