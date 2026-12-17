import { Card } from "@registry/components/react/data-display/card";
import Link from "@registry/components/react/navigation/link";

const PROFILE = "https://img.daisyui.com/images/profile/demo";

const PEOPLE = [
  { name: "Chloé Martin", role: "Lead Designer", bio: "Ten years designing tools for doctors and nurses. Draws every screen on paper first.", photo: `${PROFILE}/distracted1@192.webp` },
  { name: "Dev Patel", role: "Staff Engineer", bio: "Keeps the app fast on old phones. Previously built payments at two startups.", photo: `${PROFILE}/spiderperson@192.webp` },
  { name: "Elif Yildiz", role: "Clinical Advisor", bio: "Practising GP who checks that every feature fits a real consultation.", photo: `${PROFILE}/distracted2@192.webp` },
];

export function BlockTeamCards() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Meet the team</h2>
          <p className="mt-4 text-lg text-pretty text-base-content/70">
            Designers, engineers and clinicians building software for clinics.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {PEOPLE.map((person) => (
            <li key={person.name}>
              <Card className="h-full">
                <Card.Body>
                  <div className="flex items-center gap-4">
                    <img src={person.photo} alt="" className="size-14 rounded-field object-cover" />
                    <div>
                      <Card.Title className="text-base">{person.name}</Card.Title>
                      <p className="text-sm text-base-content/70">{person.role}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-pretty text-base-content/70">{person.bio}</p>
                  <div className="mt-2 flex gap-1">
                    <Link href="#" aria-label={`${person.name} on LinkedIn`} variant="hover" className="grid size-8 place-items-center rounded-field text-base-content/70 transition-colors duration-150 ease-out hover:bg-base-200 hover:text-base-content">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                        <path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm6 0h3v1.7c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.5 2.2 4.5 5.3V21h-3v-6.2c0-1.5-.2-3.2-2.2-3.2s-2.8 1.5-2.8 3.2V21H9V9Z" />
                      </svg>
                    </Link>
                    <Link href="#" aria-label={`Email ${person.name}`} variant="hover" className="grid size-8 place-items-center rounded-field text-base-content/70 transition-colors duration-150 ease-out hover:bg-base-200 hover:text-base-content">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
                        <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
                      </svg>
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
