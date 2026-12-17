const PROFILE = "https://img.daisyui.com/images/profile/demo";

const PEOPLE = [
  { name: "Ada Moreau", role: "Founder & CEO", photo: `${PROFILE}/wonderperson@192.webp` },
  { name: "Ben Okafor", role: "Head of Engineering", photo: `${PROFILE}/batperson@192.webp` },
  { name: "Chloé Martin", role: "Product Designer", photo: `${PROFILE}/distracted1@192.webp` },
  { name: "Dev Patel", role: "Backend Engineer", photo: `${PROFILE}/spiderperson@192.webp` },
  { name: "Elif Yildiz", role: "Customer Success", photo: `${PROFILE}/distracted2@192.webp` },
  { name: "Finn Larsen", role: "Frontend Engineer", photo: `${PROFILE}/superperson@192.webp` },
  { name: "Grace Liu", role: "Marketing", photo: `${PROFILE}/distracted3@192.webp` },
  { name: "Hugo Silva", role: "Sales", photo: `${PROFILE}/averagebulk@192.webp` },
];

export function BlockTeamGrid() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">Our team</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Twelve people, four time zones, one product
          </h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Small on purpose. Everyone talks to customers every week.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {PEOPLE.map((person) => (
            <li key={person.name} className="flex flex-col items-center text-center">
              <img
                src={person.photo}
                alt=""
                className="size-32 rounded-box object-cover outline-1 -outline-offset-1 outline-base-content/10 sm:size-40"
              />
              <h3 className="mt-4 font-semibold">{person.name}</h3>
              <p className="text-sm text-base-content/70">{person.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
