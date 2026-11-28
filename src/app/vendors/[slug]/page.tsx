import { notFound } from "next/navigation";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ServiceDetails from "@/components/services/ServiceDetails";
import { getAustrianServiceVendor } from "@/lib/data/vendors";

export default async function VendorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = await getAustrianServiceVendor(slug);
  if (!vendor) notFound();
  return <><Navbar /><ServiceDetails vendor={vendor} /><Footer /></>;
}
