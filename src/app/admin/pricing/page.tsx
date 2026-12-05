import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteContent, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Prices" };

export default async function PricingAdminPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Prices</p>
        <h1>Listed seats</h1>
        <p>These rows are public. The site still has no checkout.</p>
      </div>
      <Flash saved={query.saved} error={query.error} note="Prices saved." />
      {plans.map((plan) => (
        <form action={savePlan} className="panel plain-form" key={plan.id}>
          <input type="hidden" name="id" value={plan.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={plan.name} required />
          </label>
          <label className="field">
            <span>Price</span>
            <input name="price" defaultValue={plan.price} required />
          </label>
          <label className="field">
            <span>Period</span>
            <input name="period" defaultValue={plan.period} />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={plan.description} required />
          </label>
          <label className="field">
            <span>Features, one per line</span>
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label className="field">
            <span>Sort</span>
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            <span>Highlight</span>
          </label>
          <button className="btn" type="submit">
            Save price
          </button>
        </form>
      ))}
      {plans.map((plan) => (
        <form action={deleteContent} key={`delete-${plan.id}`}>
          <input type="hidden" name="kind" value="plan" />
          <input type="hidden" name="id" value={plan.id} />
          <button className="btn btn-danger" type="submit">
            Remove {plan.name}
          </button>
        </form>
      ))}
      <form action={savePlan} className="panel plain-form">
        <h2>Add a listed price</h2>
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Price</span>
          <input name="price" required />
        </label>
        <label className="field">
          <span>Period</span>
          <input name="period" defaultValue="month" />
        </label>
        <label className="field">
          <span>Description</span>
          <textarea name="description" required />
        </label>
        <label className="field">
          <span>Features, one per line</span>
          <textarea name="features" />
        </label>
        <label className="field">
          <span>Sort</span>
          <input name="sortOrder" type="number" defaultValue={plans.length} />
        </label>
        <button className="btn" type="submit">
          Add price
        </button>
      </form>
    </div>
  );
}
