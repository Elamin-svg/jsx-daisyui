import Button from "@registry/components/react/forms/button";
import Table from "@registry/components/react/data-display/table";

const PLANS = [
  { name: "Starter", price: "$0" },
  { name: "Pro", price: "$24" },
  { name: "Scale", price: "$96" },
];

const ROWS: { feature: string; values: (string | boolean)[] }[] = [
  { feature: "Projects", values: ["3", "Unlimited", "Unlimited"] },
  { feature: "Team members", values: ["2", "15", "Unlimited"] },
  { feature: "Storage", values: ["1 GB", "100 GB", "1 TB"] },
  { feature: "Custom domains", values: [false, true, true] },
  { feature: "Audit log", values: [false, false, true] },
  { feature: "SAML single sign-on", values: [false, false, true] },
  { feature: "Support", values: ["Community", "Email", "Dedicated"] },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="mx-auto size-5 text-success" role="img" aria-label="Included">
        <path d="m5 12 5 5L20 7" />
      </svg>
    );
  }
  if (value === false) {
    return (
      <span className="text-base-content/30" aria-label="Not included">
        —
      </span>
    );
  }
  return <span>{value}</span>;
}

export function BlockPricingComparison() {
  return (
    <section className="w-full bg-base-100 px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Compare plans
        </h2>

        <Table bordered wrapperClassName="mt-12" className="text-center">
          <thead>
            <tr>
              <th className="text-start">
                <span className="sr-only">Feature</span>
              </th>
              {PLANS.map((plan) => (
                <th key={plan.name} scope="col" className="align-bottom">
                  <span className="block text-base font-semibold text-base-content">{plan.name}</span>
                  <span className="mt-1 block text-2xl font-bold text-base-content tabular-nums">
                    {plan.price}
                    <span className="text-sm font-normal text-base-content/60"> /mo</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.feature}>
                <th scope="row" className="text-start font-medium">
                  {row.feature}
                </th>
                {row.values.map((value, index) => (
                  <td key={PLANS[index].name}>
                    <Cell value={value} />
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {PLANS.map((plan) => (
                <td key={plan.name}>
                  <Button size="sm" color={plan.name === "Pro" ? "primary" : undefined} variant={plan.name === "Pro" ? undefined : "outline"}>
                    Choose {plan.name}
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </Table>
      </div>
    </section>
  );
}
