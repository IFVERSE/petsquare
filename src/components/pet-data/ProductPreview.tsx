"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ShoppingBag, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { Product } from "@/lib/products/model";
import useProductShortlist from "./useProductShortlist";

export default function ProductPreview({ product, onClose }: { product: Product; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { href, locale } = useI18n();
  const favorites = useProductShortlist();
  const shopping = useProductShortlist("shopping");
  const saved = favorites.saved.some(item => item.id === product.id);
  const inList = shopping.saved.some(item => item.id === product.id);
  const demo = product.source === "demo";

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  return <dialog ref={dialog} onClose={onClose} aria-labelledby="preview-title" className="product-preview fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-paper-dim bg-surface p-0 text-navy shadow-card-hover backdrop:bg-black/55">
    <div className="relative grid aspect-[2.1] place-items-center overflow-hidden bg-brand-tint">
      {product.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="absolute inset-0 h-full w-full object-contain" src={product.image} alt="" />
      ) : <ShoppingBag aria-hidden="true" size={44} />}
      <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full border border-paper-dim bg-surface text-navy"><X size={20} aria-hidden="true" /></button>
    </div>
    <div className="space-y-3 p-5 sm:p-7">
      {demo && <p className="text-xs font-bold uppercase text-brand-blue">Demo product</p>}
      <h2 id="preview-title" className="text-2xl font-extrabold tracking-tight">{product.name}</h2>
      {product.price !== null && <p className="text-lg font-bold">{new Intl.NumberFormat(locale === "de" ? "de-AT" : "en-AT", {style: "currency", currency: product.currency || "EUR"}).format(product.price)}</p>}
      <p className="text-sm leading-relaxed text-navy/75">{product.description}</p>
      {demo && <p className="text-sm text-navy/75">Illustrative price and availability. Demo checkout is disabled.</p>}
      <div className="flex flex-wrap gap-2 pt-2">
        <button type="button" aria-pressed={saved} onClick={() => favorites.toggle(product)} className="min-h-11 rounded-xl border border-paper-dim px-3 text-sm font-semibold aria-pressed:bg-brand-tint">{saved ? "Saved to favourites" : "Save to favourites"}</button>
        <button type="button" aria-pressed={inList} onClick={() => shopping.toggle(product)} className="min-h-11 rounded-xl border border-paper-dim px-3 text-sm font-semibold aria-pressed:bg-brand-tint">{inList ? "In shopping list" : "Add to shopping list"}</button>
      </div>
      <Link href={href(`/pet-data/${encodeURIComponent(product.id)}`)} onClick={() => dialog.current?.close()} className="inline-flex min-h-11 items-center font-semibold text-brand-blue">View full product details</Link>
      {(favorites.storageError || shopping.storageError) && <p role="alert" className="text-sm">{favorites.storageError || shopping.storageError}</p>}
    </div>
  </dialog>;
}
