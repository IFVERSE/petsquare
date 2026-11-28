"use client";

import Link from "next/link";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { useI18n } from "@/i18n/I18nProvider";

const links = [
  ["How it works", "/#how-it-works"],
  ["Shop", "/pet-data"],
  ["Services", "/services"],
  ["Club", "/club"],
  ["For business", "/#for-business"],
];

export default function Navbar() {
  const { href } = useI18n();
  return <header className="sticky top-0 z-50 border-b border-paper-dim bg-paper/95 backdrop-blur">
    <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-3 lg:px-8">
      <Link href={href("/")} className="mr-auto flex shrink-0 items-center gap-2 text-xl font-extrabold tracking-tight text-navy"><Logo size={36} /> <span>Pet<span className="text-brand-orange">Square</span></span></Link>
      <div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-navy/75 md:order-none md:w-auto">
        {links.map(([label, path]) => <Link key={path} href={href(path)} className="py-1 hover:text-brand-blue">{label}</Link>)}
      </div>
      <ThemeToggle compact />
      <Link href={href("/dashboard")} className="rounded-xl bg-brand-blue px-3 py-2.5 text-sm font-semibold text-white">Open app</Link>
    </nav>
  </header>;
}
