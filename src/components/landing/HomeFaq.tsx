import { ChevronDown } from "lucide-react";

const questions = [
  { question: "Where do I buy products or book a service?", answer: "Follow the link to the retailer to buy a product. For pet care, contact the provider directly to check availability and book." },
  { question: "How do I compare products?", answer: "Search the shop and sort by price to compare current offers from participating retailers." },
  { question: "Do I need an account?", answer: "You can browse and compare products without an account. You can save products on this device. Sign in to manage your pet profiles." },
];

export default function HomeFaq() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Questions, answered</h2>
      <div className="grid gap-3">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group rounded-2xl border border-paper-dim bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-bold text-navy [&::-webkit-details-marker]:hidden">
              {question}<ChevronDown aria-hidden="true" size={18} className="shrink-0 text-brand-blue group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-4 text-navy/75">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
