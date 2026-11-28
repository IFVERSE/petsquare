"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/i18n/I18nProvider";
import { categoryLabels, petLabels, type ProductFeed } from "@/lib/products/model";
import ProductComparison from "./ProductComparison";
import { AffiliateDisclosure, ProductResults } from "./PartnerProductCards";
import useProductShortlist from "./useProductShortlist";

export default function PartnerShop({ feed, dealsOnly = false }: { feed: ProductFeed; dealsOnly?: boolean }) {
  const params = useSearchParams();
  const { href } = useI18n();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [pet, setPet] = useState(params.get("pet") ?? "all");
  const [sort, setSort] = useState("featured");
  const shopping = params.get("view") === "shopping";
  const savedOnly = shopping || params.get("view") === "saved";
  const shoppingList = useProductShortlist("shopping");
  const { saved, toggle, storageError } = useProductShortlist();
  const savedIds = new Set(saved.map(item => item.id));
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const compared = feed.items.filter(item => comparedIds.includes(item.id));
  const shoppingIds = new Set(shoppingList.saved.map(item => item.id));
  const items = feed.items.filter(item =>
    (!savedOnly || (shopping ? shoppingIds : savedIds).has(item.id)) &&
    (!dealsOnly || item.originalPrice !== null) &&
    (category === "all" || item.category === category) &&
    (pet === "all" || item.species.includes(pet)) &&
    `${item.name} ${item.brand} ${item.description} ${item.retailer}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  if (sort === "low" || sort === "high") items.sort((a, b) => ((a.price ?? 0) - (b.price ?? 0)) * (sort === "low" ? 1 : -1));

  const input = "min-h-11 rounded-xl border border-paper-dim bg-surface px-3 text-sm text-navy";
  const title = shopping ? "Shopping list" : savedOnly ? "Saved items" : dealsOnly ? "Deals & offers" : "Shop pet essentials";

  return <main className="mx-auto min-h-[70vh] w-full max-w-7xl px-5 py-8 lg:px-8">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-navy">{title}</h1>
        <p className="mt-2 text-navy/70">{savedOnly ? "Keep a list of items that you want to revisit." : dealsOnly ? "Explore retailer-listed savings from participating retailers." : "Compare offers and discover products for your pet."}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => { setQuery(""); setCategory("all"); setPet("all"); setSort("featured"); }} className={input}>Reset filters</button>

        {!dealsOnly && !shopping && <Link href={href(savedOnly ? "/pet-data" : "/pet-data?view=saved")} className={`${input} inline-flex items-center`}>{savedOnly ? "Discover products" : "Saved items"}</Link>}
        {!dealsOnly && <Link href={href(shopping ? "/pet-data" : "/pet-data?view=shopping")} className={`${input} inline-flex items-center`}>{shopping ? "Browse products" : "Shopping list"}</Link>}
      </div>
    </div>
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <input aria-label="Search products" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search food, toys, beds…" className={`${input} min-w-40 flex-1`} />
      <select aria-label="Product category" value={category} onChange={event => setCategory(event.target.value)} className={input}>
        <option value="all">All categories</option>
        {Object.entries(categoryLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <select aria-label="Pet type" value={pet} onChange={event => setPet(event.target.value)} className={input}>
        <option value="all">All pets</option>{Object.entries(petLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <select aria-label="Sort products" value={sort} onChange={event => setSort(event.target.value)} className={input}>
        <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
      </select>
      <span role="status" className="text-sm text-navy/70">{items.length} {items.length === 1 ? "product" : "products"}</span>
    </div>
    {(shopping ? shoppingList.storageError : storageError) && <p role="alert" className="mb-4 text-sm text-navy">{shopping ? shoppingList.storageError : storageError}</p>}
    {feed.sources.some(source => source.status === "unavailable") && <p role="status" className="mb-4 text-sm text-navy">Some partner offers are temporarily unavailable.</p>}
    {items.some(item => item.source === "demo") && <p className="mb-4 rounded-xl bg-brand-tint p-3 text-sm text-navy"><strong>Demo inventory.</strong> Products, prices and availability are illustrative. Demo checkout is disabled.</p>}
    {items.some(item => item.source !== "demo") && <div className="mb-4"><AffiliateDisclosure /></div>}
    {items.length ? <ProductResults key={`${query}:${category}:${pet}:${sort}:${savedOnly}`} items={items} savedIds={shopping ? shoppingIds : savedIds} onSave={shopping ? shoppingList.toggle : toggle} list={shopping ? "shopping" : "favorites"} compareIds={comparedIds} onCompare={item => setComparedIds(ids =>
      ids.includes(item.id) ? ids.filter(id => id !== item.id) : ids.length < 3 ? [...ids, item.id] : ids
    )} /> :
      <div className="rounded-2xl border border-paper-dim bg-surface p-10 text-center text-navy">
        <h2 className="font-bold">{savedOnly ? "Your list is empty" : dealsOnly ? "No deals found" : "No products found"}</h2>
        <p className="mt-2 text-sm text-navy/70">{feed.items.length && !savedOnly ? "Try another search or category." : savedOnly ? "Tap the heart on a product to save it here." : "Approved partner offers will appear here when available."}</p>
      </div>}
    <ProductComparison products={compared} remove={id => setComparedIds(ids => ids.filter(itemId => itemId !== id))} clear={() => setComparedIds([])} />
  </main>;
}
