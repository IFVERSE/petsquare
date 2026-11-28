"use client";

import Link from "next/link";
import { ShoppingBag, Stethoscope } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const paths = [
  { href: "/pet-data", title: "Pet products, compared", description: "Compare prices and pack sizes for food, toys and everyday essentials.", label: "Browse products", icon: ShoppingBag, style: "home-path-products" },
  { href: "/services", title: "Trusted pet services", description: "Explore vets, groomers, trainers and carers who meet your pet’s needs.", label: "Find a service", icon: Stethoscope, style: "home-path-services" },
] as const;

export default function DiscoveryPaths() {
  const { href } = useI18n();

  return (
    <div className="mx-auto grid max-w-7xl gap-4 px-5 pb-8 sm:grid-cols-2 lg:px-8">
      {paths.map(({ href: path, title, description, label, icon: Icon, style }) => (
        <article key={path} className={`relative isolate overflow-hidden rounded-3xl p-6 text-white sm:p-8 ${style}`}>
          <Icon aria-hidden="true" className="pointer-events-none absolute -bottom-9 -right-6 -z-10 size-48 opacity-20" strokeWidth={1} />
          <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
          <p className="mt-2 max-w-xs text-white/90">{description}</p>
          <Link href={href(path)} className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-white px-4 text-sm font-bold text-[#10264b] hover:bg-[#eaf2ff]">{label}</Link>
        </article>
      ))}
    </div>
  );
}
