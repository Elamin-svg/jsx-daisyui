import { Avatar } from "@registry/components/react/data-display/avatar";
import Button from "@registry/components/react/forms/button";

const PROFILE = "https://img.daisyui.com/images/profile/demo";

const PEOPLE = [
  { name: "Ada Moreau", role: "Founder", photo: `${PROFILE}/wonderperson@192.webp` },
  { name: "Ben Okafor", role: "Engineering", photo: `${PROFILE}/batperson@192.webp` },
  { name: "Chloé Martin", role: "Design", photo: `${PROFILE}/distracted1@192.webp` },
  { name: "Dev Patel", role: "Engineering", photo: `${PROFILE}/spiderperson@192.webp` },
  { name: "Elif Yildiz", role: "Support", photo: `${PROFILE}/distracted2@192.webp` },
];

export function BlockTeamAvatars() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          The people behind the app
        </h2>

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {PEOPLE.map((person) => (
            <li key={person.name} className="flex flex-col items-center text-center">
              <Avatar src={person.photo} alt="" size="lg" />
              <h3 className="mt-4 font-semibold">{person.name}</h3>
              <p className="text-sm text-base-content/70">{person.role}</p>
            </li>
          ))}
          <li className="flex flex-col items-center justify-center rounded-box border-2 border-dashed border-base-300 p-6 text-center">
            <h3 className="font-semibold">This could be you</h3>
            <p className="mt-1 text-sm text-base-content/70">We&apos;re hiring two engineers.</p>
            <Button size="sm" variant="outline" className="mt-4">
              Open roles
            </Button>
          </li>
        </ul>
      </div>
    </section>
  );
}
