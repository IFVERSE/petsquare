"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Check, MapPin, Search } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function Hero() {
  const { locale, href } = useI18n();
  const router = useRouter();
  const [city, setCity] = useState("");
  const reducedMotion = useReducedMotion();
  const german = locale === "de";
  const control = "min-h-11 rounded-xl bg-paper px-3 text-sm text-navy";

  return <section id="top" className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
    <motion.div className="min-w-0" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <span className="inline-flex items-center gap-2 rounded-full border border-paper-dim bg-surface px-3.5 py-1.5 text-sm font-semibold text-brand-blue"><MapPin aria-hidden="true" size={16} /> Austria first · Europe next</span>
      <h1 className="my-5 text-[clamp(2.4rem,5.4vw,4.5rem)] hyphens-auto font-extrabold leading-[1.03] [overflow-wrap:anywhere] tracking-[-0.055em] text-navy">
        {german ? "Alles für dein Haustier." : "Everything your pet needs."} <em className="not-italic text-brand-orange">{german ? "An einem Ort." : "All in one place."}</em>
      </h1>
      <p className="max-w-lg text-base leading-relaxed text-navy/75 sm:text-lg">{german ? "Entdecke Tierbedarf und finde Tierarztpraxen, Hundesalons und Hundeschulen in Österreich." : "Explore pet essentials and find vets, groomers and trainers near you in Austria."}</p>
      <form role="search" action={href("/pet-data")} onSubmit={event => {
        event.preventDefault();
        const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        const services = city || /\b(vet|vets|veterinarian|groomer|groomers|trainer|trainers|boarding|pet sitter|dog walker|tierarzt|hundesalon|hundeschule|tierpension)\b/i.test(q);
        const params = new URLSearchParams(q ? { q } : {});
        if (city) params.set("city", city);
        router.push(href(`${services ? "/services" : "/pet-data"}?${params}`));
      }} className="mt-6 flex max-w-xl flex-wrap items-center gap-2 rounded-2xl border border-paper-dim bg-surface p-2 shadow-card">
        <label className="flex min-w-0 flex-[1_1_12rem] items-center gap-2 px-2 text-navy/65">
          <Search aria-hidden="true" className="shrink-0" size={19} />
          <span className="sr-only">Search PetSquare</span>
          <input name="q" type="search" maxLength={160} placeholder="Search dog food, vets, groomers…" className="min-w-0 flex-1 rounded-lg bg-transparent py-2.5 text-base text-navy" />
        </label>
        <select aria-label="Service city" className={control} value={city} onChange={event => setCity(event.target.value)}>
          <option value="">All cities</option>{["Vienna", "Graz", "Linz", "Salzburg", "Innsbruck", "Klagenfurt"].map(value => <option key={value}>{value}</option>)}
        </select>
        <button type="submit" className="min-h-11 rounded-xl bg-brand-orange-fill px-5 text-sm font-bold text-[var(--color-on-brand-orange)]">Search</button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2"><Link href={href("/pet-data")} className="rounded-xl bg-tangerine px-4 py-2.5 text-sm font-semibold text-white">{german ? "Tierbedarf entdecken" : "Explore products"}</Link><Link href={href("/services")} className="rounded-xl border border-paper-dim bg-surface px-4 py-2.5 text-sm font-semibold text-navy">{german ? "Betreuung finden" : "Find pet care"}</Link></div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-navy/75">
        {["Compare prices", "Browse local providers", "Free to join"].map(label => <span key={label} className="inline-flex items-center gap-1.5"><Check aria-hidden="true" size={16} className="text-brand-blue" /> {label}</span>)}
      </div>
    </motion.div>
    <div className="home-hero-visual relative mx-auto grid w-full max-w-[43rem] place-items-center py-6">
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[2rem] border-4 border-surface shadow-card-hover">
        <Image src="/images/studio/hero.webp" alt={german ? "Illustration eines Hundes und einer Katze" : "3D illustration of a golden retriever and a tabby cat"} fill sizes="(max-width: 1023px) 94vw, 55vw" preload className="object-cover" />
      </div>
      <span aria-hidden="true" className="studio-float absolute bottom-9 -right-2 size-10 rounded-full bg-brand-orange-fill shadow-card sm:right-2 sm:size-14" />
    </div>
  </section>;
}
