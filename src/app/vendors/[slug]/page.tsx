import Link from "next/link";
import { independentServices } from "@/lib/data/independent-services";
import { notFound } from "next/navigation";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ServiceDetails from "@/components/services/ServiceDetails";
import { getAustrianServiceVendor } from "@/lib/data/vendors";

export default async function VendorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = await getAustrianServiceVendor(slug);
  if (vendor) return <><Navbar /><ServiceDetails vendor={vendor} /><Footer /></>;
  const independent = independentServices.find(item => item.slug === slug);
  if (!independent) notFound();
  return <><Navbar /><main className="mx-auto min-h-[70vh] w-full max-w-3xl px-5 py-8">
    <Link href="/services" className="text-sm font-semibold text-brand-blue">Back to pet services</Link>
    <article className="mt-5 rounded-2xl border border-paper-dim bg-surface p-6 text-navy sm:p-8">
      <p className="mb-3 text-sm font-semibold text-navy/70">Independent listing</p>
      <h1 className="text-3xl font-extrabold">{independent.name}</h1>
      <p className="mt-2 text-navy/70">{independent.address ?? independent.city}</p>
      <p className="mt-4">Contact this provider directly for prices, availability and bookings.</p>
      <a href={independent.website} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-xl bg-tangerine px-4 py-2.5 text-sm font-semibold text-white">Visit provider website</a>
    </article>
  </main><Footer /></>;
}
