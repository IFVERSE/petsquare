import { Suspense } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import PartnerShop from "@/components/pet-data/PartnerShop";
import { readStorefront } from "@/lib/products/storefront";

export const metadata = { title: "Deals & offers | PetSquare" };
export const dynamic = "force-dynamic";

export default async function DealsPage() {
  const feed = await readStorefront();
  return <><Navbar /><Suspense fallback={<p className="p-8">Loading products…</p>}><PartnerShop feed={feed} dealsOnly /></Suspense><Footer /></>;
}
