import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

export const metadata = { title: "List your business | PetSquare" };

export default function ListBusinessPage() {
  return <><Navbar /><main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-5">
    <h1 className="text-4xl font-extrabold tracking-tight text-navy">List your pet business</h1>
    <p className="mt-3 text-navy/70">Apply for a free basic listing. PetSquare reviews Austrian pet care providers before publishing their profiles.</p>
    <Link href="/dashboard/business" className="mt-6 rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white">Open business portal</Link>
  </main><Footer /></>;
}
