const FAQS = [
  { q: "Is my money insured?", a: "Deposits are protected up to €100,000 by the national deposit guarantee scheme.", icon: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" },
  { q: "Are there monthly fees?", a: "No. The standard account is free; you only pay for optional premium features.", icon: "M12 3v18M17 7H9.5a2.5 2.5 0 0 0 0 5h5a2.5 2.5 0 0 1 0 5H7" },
  { q: "How fast are transfers?", a: "Instant between accounts and within 10 seconds to most banks in Europe.", icon: "M13 3 5 14h6l-1 7 8-11h-6l1-7Z" },
  { q: "Can I use it abroad?", a: "Pay in 150 currencies at the real exchange rate with no card fees.", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z" },
  { q: "What if I lose my card?", a: "Freeze it in the app in one tap and order a new one, delivered in 3 days.", icon: "M3 7h18v10H3zM3 11h18" },
  { q: "How do I reach support?", a: "In-app chat, 24/7, with a real person and an average reply in 3 minutes.", icon: "M4 5h16v11H8l-4 4V5Z" },
];

export function BlockFaqIcons() {
  return (
    <section className="w-full bg-base-200 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Banking questions, plainly answered
          </h2>
        </div>

        <dl className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FAQS.map((faq) => (
            <div key={faq.q} className="flex flex-col items-center text-center">
              <span className="grid size-12 place-items-center rounded-full bg-base-100 text-primary shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                  <path d={faq.icon} />
                </svg>
              </span>
              <dt className="mt-4 font-semibold">{faq.q}</dt>
              <dd className="mt-2 max-w-xs text-pretty text-base-content/70">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
