import { Suspense } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import PartnerShop from "@/components/pet-data/PartnerShop";
import { readStorefront } from "@/lib/products/storefront";

export const metadata = { title: "Shop pet essentials | PetSquare" };
export const dynamic = "force-dynamic";

export default async function PetDataPage({ searchParams }: { searchParams: Promise<{ view?: string; q?: string; pet?: string; category?: string }> }) {
  const { view, q, pet, category } = await searchParams;
  const feed = await readStorefront(view === 'saved' || view === 'shopping');
  return <><Navbar /><Suspense fallback={<p className="p-8">Loading products…</p>}><PartnerShop key={JSON.stringify([view, q, pet, category])} feed={feed} /></Suspense><Footer /></>;
}
