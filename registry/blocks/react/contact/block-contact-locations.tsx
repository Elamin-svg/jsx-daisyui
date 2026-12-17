import Link from "@registry/components/react/navigation/link";
import Button from "@registry/components/react/forms/button";

const OFFICES = [
  { city: "Berlin", address: "Torstraße 1, 10119 Berlin", hours: "Mon–Fri, 9:00–18:00", image: "/images/blocks/photo-cool.svg" },
  { city: "Lisbon", address: "Rua Augusta 100, 1100-053 Lisbon", hours: "Mon–Fri, 9:00–18:00", image: "/images/blocks/photo-warm.svg" },
];

export function BlockContactLocations() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Visit us</h2>
          <p className="text-base-content/70">
            Or write to{" "}
            <Link href="mailto:hello@lumen.example" className="font-medium text-base-content">
              hello@lumen.example
            </Link>
          </p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {OFFICES.map((office) => (
            <li key={office.city} className="overflow-hidden rounded-box bg-base-100 shadow-sm">
              <img src={office.image} alt={`The ${office.city} office`} className="aspect-[16/9] w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{office.city}</h3>
                <address className="mt-2 text-base-content/70 not-italic">{office.address}</address>
                <p className="mt-1 text-sm text-base-content/60">{office.hours}</p>
                <Button variant="outline" size="sm" className="mt-5">
                  Get directions
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
