const PROFILE = "https://img.daisyui.com/images/profile/demo";

const FOUNDERS = [
  {
    name: "Ada Moreau",
    role: "Co-founder, CEO",
    photo: `${PROFILE}/wonderperson@192.webp`,
    bio: "Ran logistics for a grocery chain for eight years and kept seeing the same spreadsheet problems. Started the company to fix them.",
  },
  {
    name: "Ben Okafor",
    role: "Co-founder, CTO",
    photo: `${PROFILE}/batperson@192.webp`,
    bio: "Built routing software at two delivery startups. Cares about boring, reliable systems and short meetings.",
  },
];

export function BlockTeamFounders() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Founded by operators</h2>

        <ul className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8">
          {FOUNDERS.map((person) => (
            <li key={person.name} className="flex flex-col gap-6 sm:flex-row md:flex-col lg:flex-row">
              <img
                src={person.photo}
                alt=""
                className="size-40 shrink-0 rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10"
              />
              <div>
                <h3 className="text-xl font-semibold">{person.name}</h3>
                <p className="text-primary">{person.role}</p>
                <p className="mt-3 text-pretty text-base-content/70">{person.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
