import { Avatar } from "@registry/components/react/data-display/avatar";

const PROFILE = "https://img.daisyui.com/images/profile/demo";

const PEOPLE = [
  { name: "Ada Moreau", role: "Managing Partner", focus: "Strategy, finance", photo: `${PROFILE}/wonderperson@192.webp` },
  { name: "Ben Okafor", role: "Partner", focus: "Technology, data", photo: `${PROFILE}/batperson@192.webp` },
  { name: "Grace Liu", role: "Partner", focus: "Brand, growth", photo: `${PROFILE}/distracted3@192.webp` },
  { name: "Hugo Silva", role: "Principal", focus: "Operations", photo: `${PROFILE}/averagebulk@192.webp` },
];

export function BlockTeamList() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Partners</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Every client works directly with a partner, from the first call to
            the final report.
          </p>
        </div>

        <ul className="divide-y divide-base-300 border-y border-base-300">
          {PEOPLE.map((person) => (
            <li key={person.name}>
              <a href="#" className="group flex items-center gap-4 py-5">
                <Avatar src={person.photo} alt="" size="sm" />
                <div className="min-w-0 grow">
                  <h3 className="font-semibold">{person.name}</h3>
                  <p className="text-sm text-base-content/70">{person.role}</p>
                </div>
                <p className="hidden text-sm text-base-content/70 sm:block">{person.focus}</p>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-base-content/40 transition-[translate,color] duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-base-content rtl:rotate-180" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
