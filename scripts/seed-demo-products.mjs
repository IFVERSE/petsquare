import { config } from "dotenv";
import { readFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";

config({ path: ".env.local", quiet: true });
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Supabase server credentials are required.");
const rows = JSON.parse(await readFile(new URL("../data/demo-products.json", import.meta.url), "utf8"));
const db = createClient(url, key, { auth: { persistSession: false } });
const { error } = await db.from("demo_products").upsert(rows, { onConflict: "id", ignoreDuplicates: true });
if (error) throw new Error(error.message);
console.log("Seeded demo products. Existing records and visibility were preserved.");
