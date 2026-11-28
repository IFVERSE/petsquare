"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, GitCompare, Search } from "lucide-react";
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

  const reset = () => { setQuery(""); setCategory("all"); setPet("all"); setSort("featured"); };
  const input = "min-h-11 rounded-xl border border-paper-dim bg-surface px-3 text-sm text-navy";
  const title = shopping ? "Shopping list" : savedOnly ? "Saved items" : dealsOnly ? "Deals & offers" : "Shop pet essentials";

  return <main className="mx-auto min-h-[70vh] w-full max-w-7xl px-5 py-8 lg:px-8">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-navy">{title}</h1>
        <p className="mt-2 text-navy/70">{savedOnly ? "Keep a list of items that you want to revisit." : dealsOnly ? "Explore retailer-listed savings from participating retailers." : "Compare offers and discover products for your pet."}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={reset} className={input}>Reset filters</button>

        {!dealsOnly && !shopping && <Link href={href(savedOnly ? "/pet-data" : "/pet-data?view=saved")} className={`${input} inline-flex items-center`}>{savedOnly ? "Discover products" : `Saved items (${savedIds.size})`}</Link>}
        {!dealsOnly && <Link href={href(shopping ? "/pet-data" : "/pet-data?view=shopping")} className={`${input} inline-flex items-center`}>{shopping ? "Browse products" : `Shopping list (${shoppingIds.size})`}</Link>}
      </div>
    </div>
    <div className="mb-5 rounded-2xl border border-paper-dim bg-brand-tint/50 p-3 sm:p-4">
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative w-full sm:min-w-48 sm:flex-1"><Search aria-hidden="true" size={17} className="pointer-events-none absolute left-3 top-3.5 text-navy/60" /><input aria-label="Search products" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search food, toys, beds…" className={`${input} w-full pl-9`} /></div>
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
    <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Browse by pet">
      {Object.entries({ all: "All pets", ...petLabels }).map(([value, label]) => <button key={value} type="button" aria-pressed={pet === value} onClick={() => setPet(value)} className="min-h-10 rounded-full border border-paper-dim bg-surface px-3 text-sm font-semibold text-navy aria-pressed:border-transparent aria-pressed:bg-tangerine aria-pressed:text-white">{label}</button>)}
    </div>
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
        {(query || pet !== "all" || category !== "all") && <button type="button" onClick={reset} className="mt-2 min-h-11 font-semibold text-brand-blue">Clear filters</button>}
        <p className="mt-2 text-sm text-navy/70">{feed.items.length && !savedOnly ? "Try another search or category." : savedOnly ? "Tap the heart on a product to save it here." : "Approved partner offers will appear here when available."}</p>
      </div>}
    {compared.length > 0 && <aside aria-label="Comparison tray" className="interactive-tray sticky bottom-3 z-20 mx-auto mt-5 flex w-fit max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-paper-dim bg-surface px-3 py-2 text-sm text-navy shadow-card-hover sm:px-4">
      <span className="inline-flex items-center gap-2 font-semibold" role="status"><GitCompare size={17} aria-hidden="true" />{compared.length} of 3 selected</span>
      <a href="#product-comparison" className="inline-flex min-h-10 items-center gap-1 rounded-xl bg-tangerine px-3 font-semibold text-white">View comparison <ArrowDown size={15} aria-hidden="true" /></a>
      <button type="button" onClick={() => setComparedIds([])} className="min-h-10 px-1 font-semibold text-brand-blue">Clear</button>
    </aside>}
    <ProductComparison products={compared} remove={id => setComparedIds(ids => ids.filter(itemId => itemId !== id))} clear={() => setComparedIds([])} />
  </main>;
}
