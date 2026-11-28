"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const services = ["Veterinarians", "Groomers", "Trainers", "Pet sitting & boarding"];

export default function NearbyPreview() {
  const { href } = useI18n();
  const mapPath = href("/vendors?view=map");

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl border border-paper-dim bg-surface shadow-card md:grid-cols-2">
        <div className="relative min-h-56 bg-brand-tint">
          <Image src="/images/categories/veterinary.jpg" alt="" fill sizes="(max-width: 767px) 100vw, 620px" className="object-cover" />
        </div>
        <div className="p-6 sm:p-10">
          <MapPin aria-hidden="true" size={26} className="mb-3 text-brand-blue" />
          <h2 className="text-3xl font-extrabold tracking-tight text-navy">Find care close to home</h2>
          <p className="mt-2 text-navy/75">Find local providers and compare the practical details before getting in touch.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {services.map((service) => <li key={service} className="rounded-lg bg-brand-tint px-3 py-1.5 text-sm font-semibold text-brand-blue">{service}</li>)}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={href("/services")} className="inline-flex min-h-11 items-center rounded-xl bg-tangerine px-4 text-sm font-bold text-white hover:bg-tangerine-light">Find a service</Link>
            <Link href={href(`/auth/sign-in?next=${encodeURIComponent(mapPath)}`)} className="inline-flex min-h-11 items-center rounded-xl border border-paper-dim px-4 text-sm font-bold text-navy hover:bg-paper">Open the vendor map</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
