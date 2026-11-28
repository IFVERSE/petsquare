"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/i18n/I18nProvider";
import { categoryLabels, type ProductFeed } from "@/lib/products/model";
import { AffiliateDisclosure, ProductResults } from "./PartnerProductCards";
import useProductShortlist from "./useProductShortlist";

export default function PartnerShop({ feed, dealsOnly = false }: { feed: ProductFeed; dealsOnly?: boolean }) {
  const params = useSearchParams();
  const { href } = useI18n();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const savedOnly = params.get("view") === "saved";
  const { saved, toggle, storageError } = useProductShortlist();
  const savedIds = new Set(saved.map(item => item.id));
  const items = feed.items.filter(item =>
    (!savedOnly || savedIds.has(item.id)) &&
    (!dealsOnly || item.originalPrice !== null) &&
    (category === "all" || item.category === category) &&
    `${item.name} ${item.description} ${item.retailer}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  if (sort === "low" || sort === "high") items.sort((a, b) => ((a.price ?? 0) - (b.price ?? 0)) * (sort === "low" ? 1 : -1));

  const input = "min-h-11 rounded-xl border border-paper-dim bg-surface px-3 text-sm text-navy";
  const title = savedOnly ? "Saved items" : dealsOnly ? "Deals & offers" : "Shop pet essentials";

  return <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-8 lg:px-8">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-navy">{title}</h1>
        <p className="mt-2 text-navy/70">{savedOnly ? "Your favourite products from participating retailers." : dealsOnly ? "Explore retailer-listed savings from participating retailers." : "Compare offers and discover products for your pet."}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { setQuery(""); setCategory("all"); setSort("featured"); }} className={input}>Reset filters</button>

        {!dealsOnly && <Link href={href(savedOnly ? "/pet-data" : "/pet-data?view=saved")} className={`${input} inline-flex items-center`}>{savedOnly ? "Discover products" : "Saved items"}</Link>}
      </div>
    </div>
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <input aria-label="Search products" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search food, toys, beds…" className={`${input} min-w-40 flex-1`} />
      <select aria-label="Product category" value={category} onChange={event => setCategory(event.target.value)} className={input}>
        <option value="all">All categories</option>
        {Object.entries(categoryLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <select aria-label="Sort products" value={sort} onChange={event => setSort(event.target.value)} className={input}>
        <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
      </select>
      <span role="status" className="text-sm text-navy/70">{items.length} {items.length === 1 ? "product" : "products"}</span>
    </div>
    {storageError && <p role="alert" className="mb-4 text-sm text-navy">{storageError}</p>}
    {feed.sources.some(source => source.status === "unavailable") && <p role="status" className="mb-4 text-sm text-navy">Some partner offers are temporarily unavailable.</p>}
    <div className="mb-4"><AffiliateDisclosure /></div>
    {items.length ? <ProductResults key={`${query}:${category}:${sort}:${savedOnly}`} items={items} savedIds={savedIds} onSave={toggle} /> :
      <div className="rounded-2xl border border-paper-dim bg-surface p-10 text-center text-navy">
        <h2 className="font-bold">{savedOnly ? "No saved products to show" : dealsOnly ? "No deals found" : "No products found"}</h2>
        <p className="mt-2 text-sm text-navy/70">{feed.items.length && !savedOnly ? "Try another search or category." : savedOnly ? "Tap the heart on a product to save it here." : "Approved partner offers will appear here when available."}</p>
      </div>}
  </main>;
}
