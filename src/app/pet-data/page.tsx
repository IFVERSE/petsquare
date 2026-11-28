import { Suspense } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import PartnerShop from "@/components/pet-data/PartnerShop";
import { readProductFeed } from "@/lib/products/feed";

export const metadata = { title: "Shop pet essentials | PetSquare" };
export const dynamic = "force-dynamic";

export default async function PetDataPage() {
  const feed = await readProductFeed();
  return <><Navbar /><Suspense fallback={<p className="p-8">Loading products…</p>}><PartnerShop feed={feed} /></Suspense><Footer /></>;
}
