"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, MapPin, Search } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export default function Hero() {
  const { t, href } = useI18n();
  const router = useRouter();
  const [city, setCity] = useState("");
  const control = "min-h-11 rounded-xl bg-paper px-3 text-sm text-navy";

  return <section id="top" className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
    <div className="min-w-0">
      <span className="inline-flex items-center gap-2 rounded-full border border-paper-dim bg-surface px-3.5 py-1.5 text-sm font-semibold text-brand-blue"><MapPin aria-hidden="true" size={16} /> Austria first · Europe next</span>
      <h1 className="my-5 text-[clamp(2.4rem,5.4vw,4.5rem)] hyphens-auto font-extrabold leading-[1.03] [overflow-wrap:anywhere] tracking-[-0.055em] text-navy">
        {t("heroOne")}<br />{t("heroTwo")}<br /><em className="not-italic text-brand-orange">{t("heroThree")}</em>
      </h1>
      <p className="max-w-lg text-base leading-relaxed text-navy/75 sm:text-lg">Compare offers from pet shops and find vets, groomers and trainers near you.</p>
      <form role="search" action={href("/pet-data")} onSubmit={event => {
        event.preventDefault();
        const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        const services = city || /\b(vet|vets|veterinarian|groomer|groomers|trainer|trainers|boarding|pet sitter|dog walker)\b/i.test(q);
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
          <option value="">All cities</option>{["Vienna", "Graz", "Linz", "Salzburg"].map(value => <option key={value}>{value}</option>)}
        </select>
        <button type="submit" className="min-h-11 rounded-xl bg-brand-orange-fill px-5 text-sm font-bold text-[var(--color-on-brand-orange)]">Search</button>
      </form>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-navy/75">
        {["Compare prices", "You pay at the retailer", "Free to join"].map(label => <span key={label} className="inline-flex items-center gap-1.5"><Check aria-hidden="true" size={16} className="text-brand-blue" /> {label}</span>)}
      </div>
    </div>
    <div className="home-hero-visual relative mx-auto grid w-full max-w-[31rem] place-items-center py-6">
      <div className="home-hero-photo relative aspect-[4/5] w-[66%] overflow-hidden border-[5px] border-surface shadow-card-hover">
        <Image src="/images/hero-dog.webp" alt="A friendly dog" fill sizes="(max-width: 540px) 66vw, 326px" preload className="object-cover" />
      </div>
    </div>
  </section>;
}
