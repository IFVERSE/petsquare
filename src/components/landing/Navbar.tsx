"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { useI18n } from "@/i18n/I18nProvider";

const links = [
  ["How it works", "/#how-it-works"],
  ["Shop", "/pet-data"],
  ["Deals", "/deals"],
  ["Services", "/services"],
  ["Club", "/club"],
  ["3D Studio", "/studio"],
  ["For business", "/#for-business"],
];

export default function Navbar() {
  const { href } = useI18n();
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-paper-dim bg-paper/95 backdrop-blur">
    <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-3 lg:px-8">
      <Link href={href("/")} className="mr-auto flex shrink-0 items-center gap-2 text-xl font-extrabold tracking-tight text-navy"><Logo size={36} /> <span>Pet<span className="text-brand-orange">Square</span></span></Link>
      <div id="main-navigation-links" className={`order-3 w-full gap-x-4 gap-y-2 text-sm font-semibold text-navy/75 md:order-none md:flex md:w-auto md:items-center ${open ? "flex flex-col border-t border-paper-dim pt-3 md:flex-row md:border-t-0 md:pt-0" : "hidden"}`}>
        {links.map(([label, path]) => <Link key={path} href={href(path)} onClick={() => setOpen(false)} className="py-1 hover:text-brand-blue">{label}</Link>)}
      </div>
      <Suspense fallback={null}><LanguageSwitcher compact /></Suspense>
      <ThemeToggle compact />
      <button type="button" aria-controls="main-navigation-links" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-lg border border-paper-dim text-navy md:hidden">{open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}</button>
      <Link href={href("/dashboard")} className="rounded-xl bg-tangerine px-3 py-2.5 text-sm font-semibold text-white">Open app</Link>
    </nav>
  </header>;
}
