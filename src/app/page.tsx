import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import StudioDiscovery from "@/components/landing/StudioDiscovery";
import DiscoveryPaths from "@/components/landing/DiscoveryPaths";
import HowItWorks from "@/components/landing/HowItWorks";
import { VendorCTA, FinalCTA } from "@/components/landing/CTASections";
import HomeFaq from "@/components/landing/HomeFaq";
import Footer from "@/components/landing/Footer";
import { AffiliateDisclosure, ProductCards } from "@/components/pet-data/PartnerProductCards";
import { ServiceCards } from "@/components/services/PartnerServices";
import { readStorefront } from "@/lib/products/storefront";
import { getAustrianServiceVendors } from "@/lib/data/vendors";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [feed, services] = await Promise.all([readStorefront(), getAustrianServiceVendors()]);
  const retailers = [...new Set(feed.items.filter(item => item.source !== "demo").map(item => item.retailer))];
  return <>
    <Navbar />
    <main>
      <Hero />
      {retailers.length > 0 && <div className="mx-auto flex max-w-7xl flex-wrap gap-4 px-5 py-4 text-sm text-navy lg:px-8"><span>Retailers on PetSquare</span>{retailers.map(name => <strong key={name}>{name}</strong>)}</div>}
      <StudioDiscovery />
      <HowItWorks />
      <DiscoveryPaths />
      <section className="mx-auto max-w-7xl px-5 pb-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-paper-dim bg-surface sm:grid-cols-2">
          <div className="p-7 sm:p-9"><h2 className="text-3xl font-extrabold tracking-tight text-navy">Ready for the next outing?</h2><p className="mb-5 mt-2 text-navy/70">Explore carriers, walking essentials and useful travel gear.</p><Link href="/pet-data?category=travel" className="inline-block rounded-xl bg-tangerine px-4 py-2.5 text-sm font-semibold text-white">Explore pet travel</Link></div>
          <div className="relative min-h-40"><Image src="/images/studio/collection.webp" alt="" fill sizes="(max-width: 639px) 94vw, 48vw" className="object-cover" /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy">Popular right now</h2>
        <p className="mb-5 mt-2 text-navy/70">{feed.items[0]?.source === "demo" ? "Explore the demo catalogue while retail partners are being onboarded." : feed.items.length ? "Fresh offers from partner shops." : "Approved partner offers will appear here when available."}</p>
        <ProductCards items={feed.items.slice(0, 4)} />
        {retailers.length > 0 && <div className="mt-4"><AffiliateDisclosure /></div>}
      </section>
      {feed.items.some(item => item.originalPrice !== null) && <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="text-3xl font-extrabold tracking-tight text-navy">{retailers.length ? "Featured deals" : "Demo deals"}</h2><Link href="/deals" className="text-sm font-semibold text-brand-blue">Explore all deals</Link></div>
        <ProductCards items={feed.items.filter(item => item.originalPrice !== null).slice(0, 4)} />
        {retailers.length > 0 && <div className="mt-4"><AffiliateDisclosure /></div>}
      </section>}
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
