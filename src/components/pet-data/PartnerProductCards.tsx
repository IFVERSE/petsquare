"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import ProductPreview from "./ProductPreview";
import useProductShortlist from "./useProductShortlist";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products/model";

export function AffiliateDisclosure() {
  return <p className="text-sm text-navy/70">PetSquare may earn a commission on qualifying purchases through these links. You pay the retailer, who handles delivery and returns.</p>;
}

export function ProductCards({ items, savedIds, onSave, compareIds, onCompare, list }: {
  items: Product[];
  savedIds?: Set<string>;
  onSave?: ReturnType<typeof useProductShortlist>["toggle"];
  compareIds?: string[];
  onCompare?: (product: Product) => void;
  list?: "favorites" | "shopping";
}) {
  const { href, locale } = useI18n();
  const favorites = useProductShortlist();
  const [preview, setPreview] = useState<Product | null>(null);
  const [notice, setNotice] = useState("");
  return <>
  <p role="status" className="sr-only">{notice}</p>
  {favorites.storageError && <p role="alert" className="mb-3 text-sm">{favorites.storageError}</p>}
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{items.map(item => {
    const isSaved = savedIds?.has(item.id) ?? favorites.saved.some(saved => saved.id === item.id);
    const selected = compareIds?.includes(item.id) ?? false;
    const saveLabel = list === "shopping" ? "Remove from shopping list" : isSaved ? "Remove from favourites" : "Save";
    return (
    <article key={item.id} className="interactive-card overflow-hidden rounded-2xl border border-paper-dim bg-surface shadow-card">
      <div className="relative grid aspect-[1.65] place-items-center overflow-hidden bg-brand-tint">
        {item.image ? (
          // Partner feeds can supply images from multiple retailer CDNs.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt="" loading="lazy" className="h-full w-full object-contain" />
        ) : <ShoppingBag aria-hidden="true" className="size-12 text-brand-blue" />}
        {item.source === "demo" && <span className="absolute left-3 top-3 rounded-lg bg-abyss px-2 py-1 text-xs font-bold text-white">DEMO</span>}
        {item.source !== "demo" && !!item.discount && <span className="absolute left-3 top-3 rounded-lg bg-surface px-2 py-1 text-xs font-bold text-brand-blue">{item.discount}% off</span>}
        <button type="button" aria-label={`${saveLabel} ${item.name}`} aria-pressed={isSaved} onClick={() => {
          const result = (onSave ?? favorites.toggle)(item);
          if (result) setNotice(`${item.name} ${result === "added" ? "saved to" : "removed from"} ${list === "shopping" ? "your shopping list" : "your favourites"}.`);
        }} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-surface text-brand-blue"><Heart className={`size-5 ${isSaved ? "fill-current" : ""}`} /></button>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-navy"><Link href={href(`/pet-data/${encodeURIComponent(item.id)}`)} className="hover:underline">{item.name}</Link></h3>
        <p className="mt-1 text-sm text-navy/65">{[item.brand, item.retailer].filter(Boolean).join(" · ")}</p>
        {item.source === "demo" && item.endsAt && <p className="mt-2 text-xs text-navy/70">Sample offer ends {new Intl.DateTimeFormat(locale === "de" ? "de-AT" : "en-AT", { dateStyle: "medium", timeZone: "Europe/Vienna" }).format(new Date(item.endsAt))}</p>}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-navy">{formatPrice(item.price, item.currency, locale)} {item.originalPrice !== null && <del className="text-xs font-normal text-navy/60">{formatPrice(item.originalPrice, item.currency, locale)}</del>}</div>
          {item.source === "demo" ? <Link href={href(`/pet-data/${encodeURIComponent(item.id)}`)} className="rounded-xl bg-tangerine px-3 py-2 text-sm font-semibold text-white">View demo</Link> : <a href={item.url} target="_blank" rel="sponsored noopener noreferrer" className="inline-flex items-center gap-1 rounded-xl bg-brand-blue px-3 py-2 text-sm font-semibold text-white">View offer <ArrowUpRight aria-hidden="true" size={14} /></a>}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4">
        <button type="button" aria-label={`Quick view ${item.name}`} onClick={() => setPreview(item)} className="min-h-11 text-sm font-semibold text-brand-blue">Quick view</button>
        {onCompare && <button type="button" aria-pressed={selected} disabled={!selected && (compareIds?.length ?? 0) >= 3} onClick={() => onCompare(item)} className="min-h-11 text-sm font-semibold text-brand-blue disabled:opacity-50">{selected ? "Remove from comparison" : "Compare"}</button>}
        </div>
      </div>
    </article>
  ); })}</div>
  {preview && <ProductPreview product={preview} onClose={() => setPreview(null)} />}
  </>;
}

function formatPrice(value: number | null, currency: string, locale: string) {
  return value === null ? "" : new Intl.NumberFormat(locale === "de" ? "de-AT" : "en-AT", { style: "currency", currency: currency || "EUR" }).format(value);
}

export function ProductResults({ items, savedIds, onSave, compareIds, onCompare, list }: {
  items: Product[];
  savedIds?: Set<string>;
  onSave?: ReturnType<typeof useProductShortlist>["toggle"];
  compareIds?: string[];
  onCompare?: (product: Product) => void;
  list?: "favorites" | "shopping";
}) {
  const [limit, setLimit] = useState(24);
  return <>
    <ProductCards items={items.slice(0, limit)} savedIds={savedIds} onSave={onSave} compareIds={compareIds} onCompare={onCompare} list={list} />
    {items.length > limit && <button type="button" onClick={() => setLimit(limit + 24)} className="mt-5 rounded-xl border border-paper-dim bg-surface px-4 py-2 text-sm font-semibold text-navy">Show more products</button>}
  </>;
}
