import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { readStorefront } from "@/lib/products/storefront";
import { getAustrianServiceVendors } from "@/lib/data/vendors";
import { AffiliateDisclosure, ProductCards } from "@/components/pet-data/PartnerProductCards";
import { ServiceCards } from "@/components/services/PartnerServices";

export default async function DashboardOverview() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: profile }, feed, services] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user!.id).maybeSingle(),
    readStorefront(),
    getAustrianServiceVendors(),
  ]);
  const firstName = profile?.full_name?.trim().split(/\s+/)[0];
  return <>
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-4xl font-extrabold tracking-tight text-navy">{firstName ? `Welcome, ${firstName}` : "Welcome to PetSquare"}</h1><p className="mt-2 text-navy/70">Discover trusted products and local pet care.</p></div>
      <div className="flex flex-wrap gap-2"><Link href="/dashboard/pets" className="rounded-xl border border-paper-dim bg-surface px-4 py-2 text-sm font-semibold text-navy">Add a pet</Link><Link href="/pet-data" className="rounded-xl bg-brand-blue px-4 py-2 text-sm font-semibold text-white">Explore shop ↗</Link></div>
    </div>
    <section className="home-path-products rounded-3xl p-8 text-white">
      <h2 className="text-3xl font-extrabold">Little things make tails wag.</h2>
      <p className="mt-2">Compare partner offers and find trusted pet professionals near you.</p>
      <Link href="/pet-data" className="mt-5 inline-block rounded-xl bg-tangerine px-4 py-2 text-sm font-semibold text-white">Find your pet’s favourites ↗</Link>
    </section>
    <div className="mt-6 grid gap-3 sm:grid-cols-3">{[
      ["Deals & offers", "/deals"], ["Saved items", "/pet-data?view=saved"], ["Business portal", "/dashboard/business"], ["My enquiries", "/dashboard/enquiries"],
    ].map(([label, href]) => <Link key={href} href={href} className="rounded-2xl border border-paper-dim bg-surface p-4 font-semibold text-navy">{label} →</Link>)}</div>
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-bold text-navy">Popular picks for your pet</h2>
      {feed.items.length ? <><ProductCards items={feed.items.slice(0, 4)} />{feed.items[0]?.source !== "demo" && <div className="mt-3"><AffiliateDisclosure /></div>}</> : <p className="text-sm text-navy/70">Approved partner offers will appear here when available.</p>}
    </section>
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-bold text-navy">Pet care around Austria</h2>
      {services.length ? <ServiceCards vendors={services.slice(0, 3)} /> : <p className="text-sm text-navy/70">Local providers will appear here after review.</p>}
    </section>
  </>;
}
