import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import PartnerServices from "@/components/services/PartnerServices";
import { getAustrianServiceVendors } from "@/lib/data/vendors";

export const metadata = { title: "Pet services | PetSquare" };

export default async function ServicesPage({ searchParams }: { searchParams: Promise<{ city?: string; q?: string; category?: string }> }) {
  const [vendors, params] = await Promise.all([getAustrianServiceVendors(), searchParams]);
  return <><Navbar /><PartnerServices vendors={vendors} initialCategory={typeof params.category === "string" && ["grooming", "boarding", "training", "veterinary"].includes(params.category) ? params.category : ""} initialCity={typeof params.city === "string" ? params.city.slice(0, 80) : ""} initialQuery={typeof params.q === "string" ? params.q.slice(0, 160) : ""} /><Footer /></>;
}
