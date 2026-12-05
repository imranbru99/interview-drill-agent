import type { Metadata } from "next";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Listed seats for Drill Card. The desk does not take payment.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Pricing</p>
        <h1>Listed seats. No checkout on this desk.</h1>
        <p>
          Prices below are for planning a cohort. Drill Card does not collect a card number, run a charge, or open a checkout.
          Ask the studio if you want a coach seat or a studio seat on a desk you run.
        </p>
      </div>
      <div className="grid-3">
        {plans.map((plan) => (
          <article className="price" key={plan.id}>
            <h2>{plan.name}</h2>
            <p className="cost">
              {plan.price} <span className="small muted">/ {plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            {plan.highlighted ? <p className="ok">Coach seat, highlighted</p> : null}
          </article>
        ))}
      </div>
      <p>
        <a className="btn" href="/contact">
          Ask about a seat
        </a>
      </p>
    </article>
  );
}
