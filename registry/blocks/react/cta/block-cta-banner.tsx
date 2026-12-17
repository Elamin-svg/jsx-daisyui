import Button from "@registry/components/react/forms/button";

export function BlockCtaBanner() {
  return (
    <section className="relative isolate w-full overflow-hidden px-6 py-24 sm:py-32">
      <img
        src="/images/blocks/photo-dark.svg"
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-neutral/70" />

      <div className="mx-auto max-w-2xl text-center text-neutral-content">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          Work from a desk with a view
        </h2>
        <p className="mt-4 text-lg text-pretty text-neutral-content/80">
          Day passes from €19 in 60 coworking spaces across Europe. Book in the
          morning, sit down by lunch.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button color="primary">Find a space</Button>
          <Button variant="outline" className="border-neutral-content/40 text-neutral-content hover:border-neutral-content hover:bg-neutral-content/10">
            List your space
          </Button>
        </div>
      </div>
    </section>
  );
}
