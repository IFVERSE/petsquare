import "server-only";
import { createClient } from "@supabase/supabase-js";
import { approvedFeeds } from "../../../scraper/lib/approved-feeds.js";
import { normalizeProduct, type Product, type ProductFeed } from "./model";

export async function readProductFeed(): Promise<ProductFeed> {
  let configured: ReturnType<typeof approvedFeeds>;
  try {
    configured = approvedFeeds();
  } catch {
    return { items: [], sources: [{ name: "Awin", status: "unavailable" }], capped: false };
  }
  if (!configured.length) return { items: [], sources: [], capped: false };
  const unavailable: ProductFeed = { items: [], sources: configured.map(feed => ({ name: feed.name, status: "unavailable" })), capped: false };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return unavailable;
  const db = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await db.from("affiliate_feeds").select("merchant_id, products, synced_at")
    .in("merchant_id", configured.map(feed => feed.merchantId)).abortSignal(AbortSignal.timeout(12000));
  if (error || !data) return unavailable;
  const items: Product[] = [];
  const sources = configured.map((feed): ProductFeed["sources"][number] => {
    const snapshot = data.find(row => row.merchant_id === feed.merchantId);
    if (!snapshot) return { name: feed.name, status: "empty" };
    const products = (snapshot.products as (Record<string, unknown> & { id: string })[]).flatMap(row => {
      const product = normalizeProduct(`${feed.merchantId}:${row.id}`, row, snapshot.synced_at, "vendor");
      return product && product.availability !== "out_of_stock" ? [product] : [];
    });
    items.push(...products);
    return { name: feed.name, status: products.length ? "ready" : "empty" };
  });
  return { items, sources, capped: false };
}
