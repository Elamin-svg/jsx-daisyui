import Button from "@registry/components/react/forms/button";

export function BlockCtaCard() {
  return (
    <section className="w-full bg-base-200 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-box bg-primary p-8 text-primary-content shadow-lg sm:p-12 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Ready when your team is
          </h2>
          <p className="mt-3 text-lg text-pretty text-primary-content/80">
            Invite your team, import your work and be up and running before
            your next standup.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button className="border-none bg-primary-content text-primary hover:bg-primary-content/90">
            Start free trial
          </Button>
          <Button variant="ghost" className="text-primary-content hover:bg-primary-content/10">
            Book a demo
          </Button>
        </div>
      </div>
    </section>
  );
}
