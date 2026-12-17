import Button from "@registry/components/react/forms/button";

export function BlockHeroOverlay() {
  return (
    <section className="w-full bg-base-100 p-3 sm:p-6">
      <div className="relative isolate flex min-h-[36rem] flex-col justify-end overflow-hidden rounded-box sm:justify-center">
        <img
          src="/images/blocks/photo-dark.svg"
          alt=""
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-neutral/90 via-neutral/60 to-neutral/30 sm:bg-gradient-to-r" />

        <div className="max-w-lg px-6 py-12 text-neutral-content sm:px-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Film your next campaign in one afternoon
          </h1>
          <p className="mt-5 text-lg text-pretty text-neutral-content/80">
            A full crew, studio and edit suite you can book by the hour. Bring
            the idea; leave with the cut.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button color="primary">Book the studio</Button>
            <Button
              variant="outline"
              className="border-neutral-content/40 text-neutral-content hover:border-neutral-content hover:bg-neutral-content/10"
            >
              View rates
            </Button>
          </div>
        </div>

        <a
          href="#"
          className="group absolute right-6 bottom-6 hidden w-56 rounded-[calc(var(--radius-box)+0.375rem)] bg-neutral-content/15 p-1.5 backdrop-blur-md md:block lg:w-64"
        >
          <span className="relative block overflow-hidden rounded-box">
            <img
              src="/images/blocks/ui-dashboard.svg"
              alt=""
              className="aspect-video w-full object-cover"
            />
            <span className="absolute inset-0 grid place-items-center bg-neutral/30">
              <span className="grid size-12 place-items-center rounded-full bg-neutral-content text-neutral transition-[scale] duration-150 ease-out group-hover:scale-105 group-active:scale-[0.96]">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-0.5 size-5"
                  aria-hidden="true"
                >
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              </span>
            </span>
          </span>
          <span className="block px-2 pt-2 pb-1 text-sm font-medium text-neutral-content">
            Watch the 2-minute studio tour
          </span>
        </a>
      </div>
    </section>
  );
}
