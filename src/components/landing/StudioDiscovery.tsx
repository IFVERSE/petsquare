"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const pets = [
  ["dog", "Dogs", "Hunde"], ["cat", "Cats", "Katzen"], ["bird", "Birds", "Vögel"],
  ["fish", "Fish", "Fische"], ["exotic", "Small animals", "Kleintiere"],
];

const categories = [
  ["Food & treats", "food", "/pet-data?category=food"],
  ["Toys & enrichment", "play", "/pet-data?category=play"],
  ["Gear & accessories", "gear", "/pet-data?category=gear"],
  ["Beds & housing", "home", "/pet-data?category=home"],
  ["Hygiene & care", "care", "/pet-data?category=care"],
  ["Health & wellness", "home", "/pet-data?category=wellness"],
  ["Grooming", "care", "/services?category=grooming"],
  ["Boarding & daycare", "home", "/services?category=boarding"],
  ["Training", "play", "/services?category=training"],
  ["Pet travel", "travel", "/pet-data?category=travel"],
];

export default function StudioDiscovery() {
  const { href, locale } = useI18n();
  const reduce = useReducedMotion();
  return <section className="mx-auto w-full max-w-7xl px-5 py-8 lg:px-8" id="discover">
    <h2 className="text-3xl font-extrabold tracking-tight text-navy">{locale === "de" ? "Für dein Haustier" : "Discover by pet"}</h2>
    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
      {pets.map(([pet, label, german]) => <motion.div key={pet} whileHover={reduce ? undefined : { y: -4 }}>
        <Link href={href(`/pet-data?pet=${pet}`)} className="relative flex aspect-[5/4] flex-col justify-end overflow-hidden rounded-2xl bg-brand-tint p-3">
          <Image src={`/images/studio/pet-${pet}.webp`} alt="" fill sizes="(max-width: 639px) 46vw, 18vw" className="object-cover" />
          <span className="relative self-start rounded-lg bg-surface px-2.5 py-1 text-sm font-bold text-navy">{locale === "de" ? german : label}</span>
        </Link>
      </motion.div>)}
    </div>
    <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
      {categories.map(([label, art, path]) => <Link key={path} href={href(path)} className="flex items-center gap-2 overflow-hidden rounded-xl border border-paper-dim bg-surface p-1.5 text-sm font-semibold text-navy hover:text-brand-blue">
        <Image src={`/images/studio/product-${art}.webp`} alt="" width={48} height={42} className="h-10 w-12 shrink-0 rounded-lg object-cover" />
        <span>{label}</span><ArrowUpRight aria-hidden="true" className="ml-auto mr-1 size-3 shrink-0" />
      </Link>)}
    </div>
  </section>;
}
