import Link from "@registry/components/react/navigation/link";

const CHANNELS = [
  { title: "Sales", description: "Plans, quotes and team demos.", action: "sales@lumen.example", href: "mailto:sales@lumen.example", icon: "M4 19V9m6 10V5m6 14v-7m4 7H2" },
  { title: "Support", description: "Help with your account or a bug.", action: "Open a ticket", href: "#", icon: "M4 5h16v11H8l-4 4V5Z" },
  { title: "Press", description: "Logos, photos and interviews.", action: "press@lumen.example", href: "mailto:press@lumen.example", icon: "M5 4h11l3 3v13H5V4Zm4 6h6m-6 4h6" },
];

export function BlockContactCards() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">How can we help?</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Reach the right team directly. Most questions get an answer the same day.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {CHANNELS.map((channel) => (
            <li key={channel.title} className="flex flex-col rounded-box border border-base-300 p-6">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-6 text-primary" aria-hidden="true">
                <path d={channel.icon} />
              </svg>
              <h3 className="mt-6 text-lg font-semibold">{channel.title}</h3>
              <p className="mt-1 grow text-base-content/70">{channel.description}</p>
              <Link href={channel.href} color="primary" variant="hover" className="mt-6 font-medium">
                {channel.action}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
