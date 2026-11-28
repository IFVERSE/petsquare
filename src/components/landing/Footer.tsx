"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";

export default function Footer() {
  const { href } = useI18n();
  return <footer className="mx-auto flex w-full max-w-7xl flex-wrap justify-between gap-4 border-t border-paper-dim px-5 py-6 text-sm text-navy/70 lg:px-8">
    <p>© 2026 PetSquare</p>
    <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2">
      <Link href={href("/#top")} className="hover:text-brand-blue">Back to top</Link>
      <Link href={href("/#how-it-works")} className="hover:text-brand-blue">How it works</Link>
      <Link href={href("/club")} className="hover:text-brand-blue">Club</Link>
      <Link href={href("/#for-business")} className="hover:text-brand-blue">For business</Link>
    </nav>
  </footer>;
}
