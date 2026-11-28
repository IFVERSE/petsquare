"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { ServiceListing } from "@/lib/data/independent-services";

const cityKey = (value: string) => value.trim().toLowerCase().replace(/^wien$/, "vienna");

const categories: Record<string, string> = { veterinary: "Veterinarian", grooming: "Groomer", boarding: "Boarding", training: "Trainer", walking: "Dog walker", shelter: "Shelter", memorial: "Memorial care", breeding: "Breeder" };

export function ServiceCards({ vendors }: { vendors: ServiceListing[] }) {
  const { href } = useI18n();
  return <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{vendors.map(vendor => (
    <article key={vendor.id} className="interactive-card flex gap-3 rounded-2xl border border-paper-dim bg-surface p-4 shadow-card">
      <MapPin aria-hidden="true" className="size-11 shrink-0 rounded-xl bg-brand-tint p-2.5 text-brand-blue" />
      <div className="min-w-0">
        <h3 className="break-words font-bold text-navy">{vendor.name}</h3>
        <p className="mt-1 text-sm text-navy/70">{[categories[vendor.category] ?? vendor.category, vendor.city].filter(Boolean).join(" · ")}</p>
        {vendor.independent ? <>
          <p className="mt-2 text-xs font-medium text-navy/70">Independent listing</p>
          <Link href={href(`/vendors/${vendor.slug}`)} className="mr-3 mt-3 inline-block text-sm font-semibold text-brand-blue">View details</Link>
          <a href={vendor.website} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 rounded-xl border border-paper-dim px-3 py-2 text-sm font-semibold text-navy">Visit provider website <ArrowUpRight aria-hidden="true" size={14} /></a>
        </> : <Link href={href(`/vendors/${vendor.slug}`)} className="mt-3 inline-flex items-center gap-1 rounded-xl border border-paper-dim px-3 py-2 text-sm font-semibold text-navy">View details / Contact <ArrowUpRight aria-hidden="true" size={14} /></Link>}
      </div>
    </article>
  ))}</div>;
}

export default function PartnerServices({ vendors, initialCity = "", initialQuery = "", initialCategory = "" }: { vendors: ServiceListing[]; initialCity?: string; initialQuery?: string; initialCategory?: string }) {
  const { href } = useI18n();
  const [query, setQuery] = useState(initialQuery);
  const [city, setCity] = useState(initialCity);
  const [type, setType] = useState(initialCategory);
  const reset = () => { setQuery(""); setCity(""); setType(""); };
  const availableTypes = [...new Set(vendors.map(vendor => vendor.category))].filter(value => categories[value]);
  const cities = new Map([...vendors.map(vendor => vendor.city), city].filter(Boolean).map(value => [cityKey(value), value]));
  const matches = vendors.filter(vendor => (!city || cityKey(vendor.city) === cityKey(city)) && (!type || vendor.category === type) &&
    `${vendor.name} ${vendor.city} ${vendor.address ?? ""} ${categories[vendor.category] ?? vendor.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  const control = "min-h-11 rounded-xl border border-paper-dim bg-surface px-3 text-sm text-navy";

  return <main className="mx-auto min-h-[70vh] w-full max-w-7xl px-5 py-8 lg:px-8">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-4xl font-extrabold tracking-tight text-navy">Find local pet services</h1><p className="mt-2 text-navy/70">Discover vets, groomers, trainers and other pet care providers in Austria.</p></div>
      <Link href={href("/vendors/list-your-business")} className="rounded-xl bg-brand-blue px-4 py-3 text-sm font-semibold text-white">List your business</Link>
    </div>
    <div className="mb-6 rounded-2xl bg-gradient-to-r from-[#075b51] to-[#087b67] p-6 text-white sm:p-10">
      <h2 className="text-3xl font-extrabold">Your pet deserves the very best care.</h2>
      <p className="mt-2">Explore local providers and contact them directly to ask about availability. Independent listings use publicly available business details.</p>
    </div>
    <div className="mb-5 rounded-2xl border border-paper-dim bg-brand-tint/50 p-3 sm:p-4">
    <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Quick service filters">
      {["", ...availableTypes].map(value => <button key={value} type="button" aria-pressed={type === value} onClick={() => setType(value)} className="min-h-10 rounded-full border border-paper-dim bg-surface px-3 text-sm font-semibold text-navy aria-pressed:border-transparent aria-pressed:bg-tangerine aria-pressed:text-white">{categories[value] ?? "All services"}</button>)}
    </div>
    <div className="flex flex-wrap items-center gap-3">
      <input aria-label="Search services" type="search" placeholder="Search city, postal code or provider…" value={query} onChange={event => setQuery(event.target.value)} className={`${control} w-full sm:min-w-48 sm:flex-1`} />
      <select aria-label="Service type" className={control} value={type} onChange={event => setType(event.target.value)}><option value="">All services</option>{Object.entries(categories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
      <select aria-label="City" className={control} value={city} onChange={event => setCity(event.target.value)}><option value="">All cities</option>{[...cities.values()].sort().map(value => <option key={value}>{value}</option>)}</select>
      <span role="status" className="text-sm text-navy/70">{matches.length} {matches.length === 1 ? "provider" : "providers"}</span>
      {(query || city || type) && <button type="button" onClick={reset} className="min-h-11 px-2 text-sm font-semibold text-brand-blue">Clear filters</button>}
    </div>
    </div>
    {matches.length ? <ServiceCards vendors={matches} /> : <div className="rounded-2xl border border-paper-dim bg-surface p-10 text-center text-navy"><h2 className="font-bold">No providers found</h2><p className="mt-2 text-sm text-navy/70">{vendors.length ? "Try a different city or service." : "Providers will appear here after PetSquare reviews their listings."}</p></div>}
  </main>;
}
