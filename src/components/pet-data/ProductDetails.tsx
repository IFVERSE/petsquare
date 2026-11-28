"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { categoryLabels, petLabels, type Product } from "@/lib/products/model";
import { AffiliateDisclosure } from "./PartnerProductCards";
import useProductShortlist from "./useProductShortlist";

export default function ProductDetails({ product }: { product: Product }) {
  const { href, locale } = useI18n();
  const favorites = useProductShortlist();
  const shopping = useProductShortlist("shopping");
  const isSaved = favorites.saved.some(item => item.id === product.id);
  const inList = shopping.saved.some(item => item.id === product.id);
  const demo = product.source === "demo";
  const format = new Intl.NumberFormat(locale === "de" ? "de-AT" : "en-AT", { style: "currency", currency: product.currency || "EUR" });

  return <main className="mx-auto w-full max-w-7xl px-5 py-10 lg:px-8">
    <Link href={href("/pet-data")} className="font-semibold text-brand-blue">← Back to shop</Link>
    <article className="mt-6 grid gap-8 md:grid-cols-2 md:items-start">
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[2rem] bg-brand-tint">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt="" className="h-full w-full object-contain" />
        ) : <ShoppingBag aria-hidden="true" className="size-14 text-brand-blue" />}
      </div>
      <div>
        {demo && <p className="mb-3 inline-block rounded-xl bg-brand-tint px-3 py-1 text-sm font-bold text-navy">DEMO PRODUCT</p>}
        <p className="text-sm font-semibold text-navy/70">{[categoryLabels[product.category], ...product.species.map(pet => petLabels[pet])].filter(Boolean).join(" · ")}</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">{product.name}</h1>
        <p className="mt-2 text-sm text-navy/70">{[product.brand, product.retailer].filter(Boolean).join(" · ")}</p>
        {product.price !== null && <p className="my-5 text-2xl font-bold text-navy">{format.format(product.price)} {product.originalPrice !== null && <del className="text-base font-normal text-navy/65">{format.format(product.originalPrice)}</del>}</p>}
        <p className="text-navy/80">{product.description}</p>
        <p className="mt-3 text-sm text-navy/70">{demo ? "Illustrative price and availability. The image shows the product category. This item cannot be purchased." : product.availability === "in_stock" ? "Listed in stock by the retailer." : "Check availability with the retailer."}</p>
        <div className="my-6 flex flex-wrap gap-2">
          <button type="button" aria-pressed={isSaved} onClick={() => favorites.toggle(product)} className="rounded-xl border border-paper-dim bg-surface px-4 py-3 text-sm font-semibold text-navy">{isSaved ? "Remove from favourites" : "Save to favourites"}</button>
          <button type="button" aria-pressed={inList} onClick={() => shopping.toggle(product)} className="rounded-xl border border-paper-dim bg-surface px-4 py-3 text-sm font-semibold text-navy">{inList ? "Remove from shopping list" : "Add to shopping list"}</button>
        </div>
        <Link className="text-sm font-semibold text-brand-blue" href={href("/pet-data?view=shopping")}>Open shopping list</Link>
        {(shopping.storageError || favorites.storageError) && <p role="alert" className="mt-3 text-sm">{shopping.storageError || favorites.storageError}</p>}
        {!demo && <div className="mt-6 space-y-3"><a href={product.url} target="_blank" rel="sponsored noopener noreferrer" className="inline-block rounded-xl bg-tangerine px-5 py-3 text-sm font-bold text-white">Visit retailer ↗</a><AffiliateDisclosure /></div>}
      </div>
    </article>
  </main>;
}
