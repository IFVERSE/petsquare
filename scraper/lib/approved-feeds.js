import { createClient } from "@supabase/supabase-js";
import { gunzipSync } from "node:zlib";

export function approvedFeeds() {
  let feeds;
  try {
    feeds = JSON.parse(process.env.PETSQUARE_AWIN_FEEDS || "[]");
  } catch {
    throw new Error("PETSQUARE_AWIN_FEEDS contains invalid JSON.");
  }
  if (!Array.isArray(feeds)) throw new Error("PETSQUARE_AWIN_FEEDS must be an array.");
  const ids = new Set();
  for (const feed of feeds) {
    if (!feed || typeof feed.merchantId !== "string" || !/^\d+$/.test(feed.merchantId) || ids.has(feed.merchantId) ||
      typeof feed.name !== "string" || !feed.name.trim() || typeof feed.url !== "string") {
      throw new Error("Each approved feed needs a unique merchantId, name and URL.");
    }
    let url;
    try { url = new URL(feed.url); } catch { throw new Error("Invalid approved feed URL."); }
    if (url.origin !== "https://productdata.awin.com" || url.username || url.password ||
      !url.pathname.startsWith("/datafeed/download/")) {
      throw new Error("Use an Awin Create-a-Feed download URL.");
    }
    ids.add(feed.merchantId);
  }
  return feeds;
}

function parseCsv(csv) {
  const rows = [];
  const field = /(?:^|(?<=\n)|(?<=\r)|(?<=,))(?:"((?:[^"]|"")*)"|([^",\r\n]*))(,|\r\n|\r|\n|$)/gy;
  let row = [];
  while (field.lastIndex < csv.length) {
    const match = field.exec(csv);
    if (!match) throw new Error("Invalid Awin CSV.");
    row.push((match[1] ?? match[2]).replaceAll('""', '"'));
    if (match[3] !== ",") {
      if (row.some(Boolean)) rows.push(row);
      row = [];
    }
  }
  if (row.length) rows.push([...row, ""]);
  return rows;
}

export function normalizeAwinCsv(csv, feed) {
  const [header, ...rows] = parseCsv(csv.replace(/^\uFEFF/, ""));
  const required = ["merchant_id", "merchant_product_id", "product_name", "search_price", "currency", "aw_deep_link"];
  if (!header || required.some(column => !header.includes(column))) throw new Error("Missing required Awin feed columns.");
  const products = new Map();
  for (const row of rows) {
    if (row.length !== header.length) throw new Error("Incomplete Awin feed row.");
    const product = Object.fromEntries(header.map((column, index) => [column, row[index].trim()]));
    if (product.merchant_id !== feed.merchantId) throw new Error("Awin feed contains a different merchant.");
    const price = Number(product.search_price);
    if (!product.merchant_product_id || !product.product_name || product.currency !== "EUR" ||
      !/^\d+(?:\.\d{1,2})?$/.test(product.search_price) || !Number.isFinite(price)) continue;

    let link;
    try { link = new URL(product.aw_deep_link); } catch { continue; }
    if (link.hostname !== "www.awin1.com" || !["http:", "https:"].includes(link.protocol) ||
      link.username || link.password || link.port || !["/pclick.php", "/cread.php"].includes(link.pathname)) continue;
    const advertiser = link.searchParams.get(link.pathname === "/pclick.php" ? "m" : "awinmid");
    if (advertiser !== feed.merchantId) continue;
    link.protocol = "https:";
    const savings = /^\d+(?:\.\d{1,2})?$/.test(product.saving) ? Number(product.saving) : 0;
    const regular = /^\d+(?:\.\d{1,2})?$/.test(product.old_price) ? Number(product.old_price) : Math.round((price + savings) * 100) / 100;
    const stock = product.in_stock;
    products.set(product.merchant_product_id, {
      id: product.merchant_product_id,
      name: product.product_name,
      description: product.description,
      retailer: feed.name,
      country_code: "AT",
      currency: "EUR",
      price,
      original_price: Number.isFinite(regular) && regular > price ? regular : null,
      availability: /^(1|yes|true)$/i.test(stock) ? "in_stock" : /^(0|no|false)$/i.test(stock) ? "out_of_stock" : "unknown",
      image_url: product.aw_image_url || product.merchant_image_url || null,
      source_url: link.href,
      category: product.category_name || product.merchant_category,
      deal_starts_at: product.valid_from || null,
      deal_ends_at: product.valid_to || null,
    });
  }
  if (!products.size) throw new Error("Awin feed contained no usable Austrian products.");
  return [...products.values()];
}

export async function syncApprovedFeeds({ dryRun = false, fetchFeed = fetch } = {}) {
  const feeds = approvedFeeds();
  if (!feeds.length) return { feeds: [], itemCount: 0 };
  const databaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const databaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!dryRun && (!databaseUrl || !databaseKey)) throw new Error("Supabase server credentials are required.");
  const db = dryRun ? null : createClient(databaseUrl, databaseKey, { auth: { persistSession: false } });
  const results = [];
  const startedAt = new Date().toISOString();
  for (const feed of feeds) {
    let response;
    try {
      response = await fetchFeed(feed.url, { redirect: "error", signal: AbortSignal.timeout(30000), cache: "no-store" });
    } catch {
      throw new Error(`Could not download approved Awin merchant ${feed.merchantId}.`);
    }
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error(`Awin merchant ${feed.merchantId} returned HTTP ${response.status}.`);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    const csv = bytes[0] === 0x1f && bytes[1] === 0x8b ? gunzipSync(bytes, { maxOutputLength: 64 * 1024 * 1024 }) : bytes;
    const products = normalizeAwinCsv(csv.toString("utf8"), feed);
    if (db) {
      const { error } = await db.rpc("publish_affiliate_feed", {
        feed_merchant_id: feed.merchantId, feed_products: products, feed_started_at: startedAt,
      }).abortSignal(AbortSignal.timeout(15000));
      if (error) throw new Error(`Could not store approved Awin merchant ${feed.merchantId}. Apply the affiliate feed migration and verify credentials.`);
    }
    results.push({ merchantId: feed.merchantId, itemCount: products.length });
  }
  return { feeds: results, itemCount: results.reduce((total, feed) => total + feed.itemCount, 0) };
}
