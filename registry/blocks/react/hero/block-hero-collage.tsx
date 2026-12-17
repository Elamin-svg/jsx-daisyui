import Button from "@registry/components/react/forms/button";

const LEFT = [
  { src: "/images/blocks/photo-cool.svg", className: "top-[8%] -left-[6%] -rotate-6" },
  { src: "/images/blocks/photo-warm.svg", className: "top-[40%] left-[4%] rotate-3" },
  { src: "/images/blocks/photo-green.svg", className: "bottom-[6%] -left-[2%] -rotate-3" },
];

const RIGHT = [
  { src: "/images/blocks/photo-rose.svg", className: "top-[6%] -right-[4%] rotate-6" },
  { src: "/images/blocks/photo-violet.svg", className: "top-[38%] right-[3%] -rotate-3" },
  { src: "/images/blocks/photo-neutral.svg", className: "bottom-[8%] -right-[6%] rotate-2" },
];

const IMAGE =
  "absolute aspect-[4/3] w-[22%] max-w-64 rounded-box object-cover shadow-lg outline-1 -outline-offset-1 outline-base-content/10";

export function BlockHeroCollage() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-base-200 px-6 py-16 sm:py-24 lg:py-40">
      <div aria-hidden="true" className="hidden lg:block">
        {[...LEFT, ...RIGHT].map((image) => (
          <img key={image.src} src={image.src} alt="" className={`${IMAGE} ${image.className}`} />
        ))}
      </div>

      <div className="relative mx-auto flex max-w-lg flex-col items-center text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
          Every trip your friends loved, in one place
        </h1>
        <p className="mt-5 text-lg text-pretty text-base-content/70">
          Save the places people you trust have been to. Plan your next trip
          from real photos, not ads.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button color="primary">Start a trip board</Button>
          <Button variant="ghost">Browse boards</Button>
        </div>
      </div>

      <div className="mt-12 flex gap-3 overflow-x-auto pb-2 lg:hidden" aria-hidden="true">
        {[...LEFT, ...RIGHT].map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt=""
            className="aspect-[4/3] w-[42%] shrink-0 rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10 sm:w-[30%]"
          />
        ))}
      </div>
    </section>
  );
}
