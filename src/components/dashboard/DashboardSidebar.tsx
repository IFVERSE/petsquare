import Link from "next/link";
import { LayoutDashboard, PawPrint, Heart, Store, ShoppingBag, MapPin, Tag, Star, House, MessageSquare } from "lucide-react";
import Logo from "@/components/ui/Logo";

const nav = [
  { href: "/", label: "Landing page", icon: House },
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/club", label: "PetSquare Club", icon: Star },
  { href: "/pet-data", label: "Shop products", icon: ShoppingBag },
  { href: "/services", label: "Pet services", icon: MapPin },
  { href: "/deals", label: "Deals & offers", icon: Tag },
  { href: "/dashboard/pets", label: "My pets", icon: PawPrint },
  { href: "/pet-data?view=saved", label: "Saved items", icon: Heart },
  { href: "/dashboard/enquiries", label: "My enquiries", icon: MessageSquare },
];

const mobileNav = [nav[1], nav[3], nav[4], nav[2], nav[6]];

export default function DashboardSidebar({ name, email, isAdmin }: { name: string; email: string; isAdmin: boolean }) {
  return <>
    <aside className="hidden w-60 shrink-0 flex-col border-r border-paper-dim bg-surface p-5 lg:flex">
      <Link href="/" className="mb-8 flex items-center gap-2 text-lg font-extrabold text-navy"><Logo size={32} /><span>Pet<span className="text-tangerine">Square</span></span></Link>
      <nav aria-label="App navigation" className="flex flex-1 flex-col gap-1">
        {nav.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy/80 hover:bg-brand-tint"><Icon aria-hidden="true" size={17} />{label}</Link>)}
        <Link href="/dashboard/business" className="mt-4 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy/80 hover:bg-brand-tint"><Store aria-hidden="true" size={17} />Business portal</Link>
        {isAdmin && <Link href="/admin" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-navy/80 hover:bg-brand-tint">Admin dashboard</Link>}
      </nav>
      <div className="mt-6 rounded-xl border border-paper-dim p-3 text-sm text-navy"><strong>{name}</strong><p className="truncate text-xs text-navy/65">{email}</p></div>
    </aside>
    <nav aria-label="App navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-paper-dim bg-surface lg:hidden">
      {mobileNav.map(({ href, label, icon: Icon }, index) => <Link key={href} href={href} className="flex min-h-14 flex-col items-center justify-center gap-1 text-center text-[11px] font-semibold text-navy"><Icon aria-hidden="true" size={18} />{["Home", "Shop", "Services", "Club", label][index]}</Link>)}
    </nav>
  </>;
}
