"use client";

import Link from "next/link";
import { Suspense, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { useI18n } from "@/i18n/I18nProvider";
import styles from "./Navbar.module.css";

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
  const menuButton = useRef<HTMLButtonElement>(null);

  return <header className="sticky top-0 z-50 mx-auto max-w-7xl px-2 pt-2 pb-3 sm:px-5 sm:pt-3 lg:px-8">
    <nav
      aria-label="Main navigation"
      className={`${styles.surface} relative flex items-center gap-1.5 rounded-2xl px-2.5 py-2 sm:gap-3 sm:px-4`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open && menuButton.current?.offsetWidth) {
          setOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <Link href={href("/")} onClick={() => setOpen(false)} className={`${styles.control} mr-auto flex shrink-0 items-center gap-1.5 rounded-xl text-base font-extrabold tracking-tight text-navy sm:text-xl`}>
        <Logo size={32} />
        <span className="sr-only min-[360px]:not-sr-only">Pet<span className="text-brand-orange">Square</span></span>
      </Link>
      <button ref={menuButton} type="button" aria-controls="main-navigation-links" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)} className={`${styles.control} ${styles.key} order-last grid size-10 shrink-0 place-items-center rounded-xl text-navy lg:hidden`}>
        {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
      </button>
      <div id="main-navigation-links" className={`${styles.menu} ${open ? "flex" : "hidden"} absolute inset-x-0 top-[calc(100%+0.65rem)] max-h-[calc(100dvh-5rem)] flex-col gap-1 overflow-y-auto rounded-2xl p-2 text-sm font-semibold text-navy/80 lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:overflow-visible lg:p-0`}>
        {links.map(([label, path]) => <Link key={path} href={href(path)} onClick={() => setOpen(false)} className={`${styles.control} ${styles.navLink} flex min-h-10 items-center whitespace-nowrap rounded-lg px-3 lg:min-h-9 lg:px-2`}>{label}</Link>)}
      </div>
      <div className={`${styles.key} ${styles.control} ${styles.language} rounded-xl`}><Suspense fallback={null}><LanguageSwitcher compact /></Suspense></div>
      <div className={`${styles.key} ${styles.theme} rounded-xl`}><ThemeToggle compact /></div>
      <Link href={href("/dashboard")} onClick={() => setOpen(false)} className={`${styles.control} ${styles.cta} flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-xl px-2.5 text-sm font-bold text-white sm:px-3`}>Open app</Link>
    </nav>
  </header>;
}
