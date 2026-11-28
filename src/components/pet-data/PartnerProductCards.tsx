"use client";

import { useState } from "react";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products/model";

export function AffiliateDisclosure() {
  return <p className="text-sm text-navy/70">PetSquare may earn a commission on qualifying purchases through these links. You pay the retailer, who handles delivery and returns.</p>;
}

export function ProductCards({ items, savedIds, onSave }: {
  items: Product[];
  savedIds?: Set<string>;
  onSave?: (product: Product) => void;
}) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{items.map(item => (
    <article key={item.id} className="overflow-hidden rounded-2xl border border-paper-dim bg-surface shadow-card">
      <div className="relative grid aspect-[1.65] place-items-center overflow-hidden bg-brand-tint">
        {item.image ? (
          // Partner feeds can supply images from multiple retailer CDNs.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image} alt="" loading="lazy" className="h-full w-full object-contain" />
        ) : <ShoppingBag aria-hidden="true" className="size-12 text-brand-blue" />}
        {!!item.discount && <span className="absolute left-3 top-3 rounded-lg bg-surface px-2 py-1 text-xs font-bold text-brand-blue">{item.discount}% off</span>}
        {onSave && <button type="button" aria-label={`Save ${item.name}`} aria-pressed={savedIds?.has(item.id) ?? false} onClick={() => onSave(item)} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-surface text-brand-blue"><Heart className={`size-5 ${savedIds?.has(item.id) ? "fill-current" : ""}`} /></button>}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-navy">{item.name}</h3>
        <p className="mt-1 text-sm text-navy/65">Retailer: {item.retailer}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-navy">{formatPrice(item.price, item.currency)} {item.originalPrice !== null && <del className="text-xs font-normal text-navy/60">{formatPrice(item.originalPrice, item.currency)}</del>}</div>
          <a href={item.url} target="_blank" rel="sponsored noopener noreferrer" className="inline-flex items-center gap-1 rounded-xl bg-brand-blue px-3 py-2 text-sm font-semibold text-white">View offer <ArrowUpRight aria-hidden="true" size={14} /></a>
        </div>
      </div>
    </article>
  ))}</div>;
}

function formatPrice(value: number | null, currency: string) {
  return value === null ? "" : new Intl.NumberFormat("en-AT", { style: "currency", currency: currency || "EUR" }).format(value);
}

export function ProductResults({ items, savedIds, onSave }: {
  items: Product[];
  savedIds?: Set<string>;
  onSave?: (product: Product) => void;
}) {
  const [limit, setLimit] = useState(24);
  return <>
    <ProductCards items={items.slice(0, limit)} savedIds={savedIds} onSave={onSave} />
    {items.length > limit && <button type="button" onClick={() => setLimit(limit + 24)} className="mt-5 rounded-xl border border-paper-dim bg-surface px-4 py-2 text-sm font-semibold text-navy">Show more products</button>}
  </>;
}
