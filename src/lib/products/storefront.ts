import "server-only";
import { createClient } from "@supabase/supabase-js";
import demoProducts from "../../../data/demo-products.json";
import { readProductFeed } from "./feed";
import { normalizeProduct } from "./model";

export async function readDemoProducts() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let rows: (Record<string, unknown> & { id: string })[] = demoProducts;
  if (url && key) {
    const db = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await db.from("demo_products").select("*").eq("status", "demo")
      .order("id").abortSignal(AbortSignal.timeout(5000));
    if (!error && data) rows = data;
    else if (error && !["42P01", "PGRST205"].includes(error.code)) rows = [];
  }
  return rows.flatMap(row => {
    const item = normalizeProduct(row.id, { ...row, country_code: "AT", currency: "EUR" }, "", "demo");
    return item ? [item] : [];
  });
}

export async function readStorefront(includeDemo = false) {
  const live = await readProductFeed();
  return live.items.length && !includeDemo ? live : { ...live, items: [...live.items, ...await readDemoProducts()] };
}
