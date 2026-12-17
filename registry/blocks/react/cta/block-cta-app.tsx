import { MockupPhone } from "@registry/components/react/data-display/mockup";
import Button from "@registry/components/react/forms/button";

const STORES = [
  { label: "App Store", sub: "Download on the" },
  { label: "Google Play", sub: "Get it on" },
];

export function BlockCtaApp() {
  return (
    <section className="w-full overflow-hidden bg-base-200 px-6 pt-16 sm:pt-24">
      <div className="mx-auto grid max-w-6xl items-end gap-12 md:grid-cols-2">
        <div className="pb-16 md:self-center md:pb-24">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your gym in your pocket
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Book classes, track every set and get plans that adapt to how your
            week actually went.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {STORES.map((store) => (
              <Button key={store.label} color="neutral" className="h-auto gap-3 py-2 text-start">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
                  <rect x="6" y="2" width="12" height="20" rx="2.5" />
                  <path d="M11 18h2" />
                </svg>
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.65rem] font-normal opacity-80">{store.sub}</span>
                  <span className="text-base">{store.label}</span>
                </span>
              </Button>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <MockupPhone className="-mb-40 scale-90 sm:-mb-32 sm:scale-100">
            <MockupPhone.Camera />
            <MockupPhone.Display>
              <img
                src="/images/blocks/ui-phone.svg"
                alt="The app showing today's workout"
                className="size-full object-cover"
              />
            </MockupPhone.Display>
          </MockupPhone>
        </div>
      </div>
    </section>
  );
}
