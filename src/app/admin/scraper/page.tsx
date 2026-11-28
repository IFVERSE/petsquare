import { createClient } from "@/lib/supabase/server";
import ScraperControls from "@/components/admin/ScraperControls";
import { readProductFeed } from "@/lib/products/feed";

export default async function AdminScraperPage() {
  const supabase = await createClient();
  const [{ data: canManage }, feed] = await Promise.all([
    supabase.rpc("has_admin_permission", { perm: "scraper.manage" }),
    readProductFeed(),
  ]);
  return <div>
    <h1 className="text-3xl font-extrabold text-navy">Approved partner feeds</h1>
    <p className="mt-2 text-sm text-navy/70">Import offers from approved Austrian Awin advertisers.</p>
    {canManage && <ScraperControls />}
    <section className="mt-6 rounded-2xl border border-paper-dim bg-surface p-5 text-navy">
      <h2 className="font-bold">Catalogue sources</h2>
      {!feed.sources.length && <p className="mt-2 text-sm text-navy/70">No approved Awin feeds configured.</p>}
      <ul className="mt-2 space-y-2 text-sm">{feed.sources.map(source => <li key={source.name}>{source.name} · {source.status}</li>)}</ul>
    </section>
    <section className="mt-6 rounded-2xl border border-paper-dim bg-surface p-5 text-navy">
      <h2 className="font-bold">Clicks & conversions</h2>
      <p className="mt-2 text-sm text-navy/70">Review outbound clicks and attributed orders in the publisher dashboard. Report referred order value and approved commission separately.</p>
      <a href="https://ui.awin.com/" className="mt-3 inline-block text-sm font-semibold text-brand-blue" target="_blank" rel="noopener noreferrer">Open Awin reporting ↗</a>
    </section>
  </div>;
}
