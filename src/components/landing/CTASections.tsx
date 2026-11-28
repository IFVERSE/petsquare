"use client";

import Link from "next/link";
import { Check, PawPrint, Store } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export function PersonalizeCTA() {
  const { href } = useI18n();

  return (
    <section id="for-business" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-10 lg:px-8">
      <div className="home-path-products flex flex-wrap items-center justify-between gap-6 rounded-3xl p-6 text-white sm:p-10">
        <div>
          <PawPrint aria-hidden="true" size={28} className="mb-3" />
          <h2 className="text-3xl font-extrabold tracking-tight">Make PetSquare personal</h2>
          <p className="mt-2 max-w-xl text-white/90">Create profiles for your pets and keep their care reminders, saved deals and vendors in one place.</p>
        </div>
        <Link href={href("/dashboard/pets")} className="inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-[#10264b] hover:bg-[#eaf2ff]">Manage pet profiles</Link>
      </div>
    </section>
  );
}

const benefits = ["Free basic listing", "Customer enquiries", "Profile and contact analytics"];

export function VendorCTA() {
  const { href } = useI18n();

  return (
    <section id="for-business" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-10 lg:px-8">
      <div className="grid items-center gap-7 rounded-3xl border border-paper-dim bg-surface p-6 shadow-card md:grid-cols-2 sm:p-10">
        <div>
          <Store aria-hidden="true" size={28} className="mb-3 text-brand-blue" />
          <h2 className="text-3xl font-extrabold tracking-tight text-navy">Grow your pet business</h2>
          <p className="mt-2 text-navy/75">Reach pet owners looking for products, local services and deals.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={href("/vendors/list-your-business")} className="inline-flex min-h-11 items-center rounded-xl bg-tangerine px-4 text-sm font-bold text-white hover:bg-tangerine-light">List your business</Link>
            <Link href={href("/vendors/partner")} className="inline-flex min-h-11 items-center rounded-xl border border-paper-dim px-4 text-sm font-bold text-navy hover:bg-paper">Partner with PetSquare</Link>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {benefits.map((benefit) => <li key={benefit} className="flex items-center gap-2 rounded-xl bg-paper px-4 py-3 text-sm font-semibold text-navy"><Check aria-hidden="true" className="shrink-0 text-brand-blue" size={16} />{benefit}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function FinalCTA() {
  const { href } = useI18n();

  return (
    <section className="mx-auto max-w-7xl px-5 pb-14 pt-6 lg:px-8">
      <div className="rounded-3xl border border-paper-dim bg-brand-tint p-8 text-center sm:p-12">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy">Make every day a little better for your pet</h2>
        <p className="mt-2 text-navy/75">Compare products, find local care and save your favourites.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href={href("/auth/sign-up")} className="inline-flex min-h-11 items-center rounded-xl bg-tangerine px-5 text-sm font-bold text-white hover:bg-tangerine-light">Create an account</Link>
          <Link href={href("/pet-data")} className="inline-flex min-h-11 items-center rounded-xl border border-paper-dim bg-surface px-5 text-sm font-bold text-navy hover:bg-paper">Browse products</Link>
        </div>
      </div>
    </section>
  );
}
