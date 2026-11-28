import { ExternalLink, Scale, Search } from "lucide-react";

const steps = [
  { icon: Search, title: "Search", body: "Find products for your pet or look up local care providers." },
  { icon: Scale, title: "Compare", body: "Check offer prices and find a provider near you." },
  { icon: ExternalLink, title: "Choose", body: "Shop with the retailer or contact the service provider directly." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-32 px-5 py-12 lg:px-8">
      <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">How PetSquare works</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {steps.map(({ icon: Icon, title, body }) => (
          <article key={title} className="rounded-[1.25rem] border border-paper-dim bg-surface p-6 shadow-card">
            <span className="inline-flex rounded-xl bg-brand-tint p-3 text-brand-blue"><Icon aria-hidden="true" size={20} /></span>
            <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
            <p className="mt-2 text-base text-navy/70">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
