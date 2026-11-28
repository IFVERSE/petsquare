import { createClient } from "@/lib/supabase/server";
import { changeDemoVisibility } from "./actions";
import DealModerationList from "@/components/admin/DealModerationList";

export default async function AdminDealsPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select(
      "id, name, discount_price, original_price, discount_percent, currency, status, source, last_checked, vendors(name, slug)"
    )
    .order("last_checked", { ascending: false })
    .limit(200);

  const { data: demo, error: demoError } = await supabase.from("demo_products").select("id,name,price,status").order("name");

  return (
    <div>
      <h1 className="font-display text-2xl text-navy">Deal Management</h1>
      <p className="mt-1 text-sm text-navy/50">
        Every product across every vendor — scraped and vendor-submitted alike. Mark expired,
        reject, or delete a listing.
      </p>
      <section className="my-5 rounded-2xl border border-paper-dim bg-surface p-5">
        <h2 className="text-lg font-bold text-navy">Demo inventory</h2>
        <p className="mt-1 text-sm text-navy/70">Visible demo listings appear when the storefront has no approved affiliate products.</p>
        {!demo?.length && <p className="mt-3 text-sm text-navy/70">{demoError ? "Demo inventory is unavailable. Apply the migration and check your catalogue permissions." : "No demo products have been seeded."}</p>}
        {demo?.map(row => <form key={row.id} action={changeDemoVisibility} className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-paper-dim pt-3">
          <div className="text-sm text-navy"><strong>{row.name}</strong> ? DEMO ? {row.status === "demo" ? "Visible" : "Hidden"}</div>
          <input type="hidden" name="id" value={row.id} />
          <input type="hidden" name="status" value={row.status === "demo" ? "hidden" : "demo"} />
          <button type="submit" className="rounded-lg border border-paper-dim px-3 py-2 text-sm font-semibold text-navy">{row.status === "demo" ? "Hide" : "Show"}</button>
        </form>)}
      </section>
      <DealModerationList
        products={(products ?? []).map((p) => {
          const vendor = Array.isArray(p.vendors) ? p.vendors[0] : p.vendors;
          return { ...p, vendor_name: vendor?.name ?? "Unknown vendor", vendor_slug: vendor?.slug ?? "" };
        })}
      />
    </div>
  );
}
