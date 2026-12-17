import Badge from "@registry/components/react/data-display/badge";
import Button from "@registry/components/react/forms/button";

export function BlockHeroShowcase() {
  return (
    <section className="w-full bg-base-100">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Badge variant="outline" size="sm">
              Studio 2026
            </Badge>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Spaces designed around the way your team works
            </h1>
          </div>
          <div>
            <p className="text-lg text-pretty text-base-content/70">
              We plan, furnish and run offices for teams of 10 to 500. Tell us
              how you work and we hand you the keys in eight weeks.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button color="primary">Book a visit</Button>
              <Button variant="ghost">See our projects</Button>
            </div>
          </div>
        </div>
      </div>

      <img
        src="/images/blocks/photo-wide.svg"
        alt="A bright open office with plants and long shared tables"
        className="aspect-video w-full object-cover lg:aspect-[21/9]"
      />
    </section>
  );
}
