import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import DiscoveryPaths from "@/components/landing/DiscoveryPaths";
import HowItWorks from "@/components/landing/HowItWorks";
import { VendorCTA, FinalCTA } from "@/components/landing/CTASections";
import HomeFaq from "@/components/landing/HomeFaq";
import Footer from "@/components/landing/Footer";
import { AffiliateDisclosure, ProductCards } from "@/components/pet-data/PartnerProductCards";
import { ServiceCards } from "@/components/services/PartnerServices";
import { readProductFeed } from "@/lib/products/feed";
import { getAustrianServiceVendors } from "@/lib/data/vendors";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [feed, services] = await Promise.all([readProductFeed(), getAustrianServiceVendors()]);
  const retailers = [...new Set(feed.items.map(item => item.retailer))];
  return <>
    <Navbar />
    <main>
      <Hero />
      {retailers.length > 0 && <div className="mx-auto flex max-w-7xl flex-wrap gap-4 px-5 py-4 text-sm text-navy lg:px-8"><span>Retailers on PetSquare</span>{retailers.map(name => <strong key={name}>{name}</strong>)}</div>}
      <HowItWorks />
      <DiscoveryPaths />
      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy">Popular right now</h2>
        <p className="mb-5 mt-2 text-navy/70">{feed.items.length ? "Fresh offers from partner shops." : "Approved partner offers will appear here when available."}</p>
        <ProductCards items={feed.items.slice(0, 4)} />
        {feed.items.length > 0 && <div className="mt-4"><AffiliateDisclosure /></div>}
      </section>
      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy">Pet care around Austria</h2>
        <p className="mb-5 mt-2 text-navy/70">{services.length ? "Explore local pet care providers." : "Local providers will appear here after review."}</p>
        <ServiceCards vendors={services.slice(0, 3)} />
        <Link href="/services" className="mt-5 inline-block text-sm font-semibold text-brand-blue">Explore all services</Link>
      </section>
      <section id="club" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-8 lg:px-8">
        <div className="home-path-products rounded-3xl p-8 text-white sm:p-12">
          <h2 className="text-3xl font-extrabold">PetSquare Club</h2>
          <p className="mb-6 mt-2 max-w-lg">See how PS points and rewards are planned to work.</p>
          <Link href="/club" className="inline-flex rounded-xl bg-tangerine px-4 py-3 text-sm font-bold text-white">Explore the Club</Link>
        </div>
      </section>
      <VendorCTA />
      <HomeFaq />
      <FinalCTA />
    </main>
    <Footer />
  </>;
}
