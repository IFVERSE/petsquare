import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

export const metadata = { title: "PetSquare Club | PetSquare" };

export default function ClubPage() {
  return <><Navbar /><main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-8 lg:px-8">
    <h1 className="text-4xl font-extrabold tracking-tight text-navy">PetSquare Club</h1>
    <div className="home-path-products mt-6 rounded-3xl p-8 text-white">
      <h2 className="text-2xl font-extrabold">PS points and rewards</h2>
      <p className="mt-2 max-w-xl">Club rewards are planned. Once the programme launches, eligible purchases and bookings will earn points after the partner confirms them.</p>
    </div>
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {[
        ["Club Basic", "Planned free membership with points on eligible, confirmed purchases."],
        ["Club Premium", "Planned membership with additional offers and bonus points."],
      ].map(([title, description]) => <section key={title} className="rounded-2xl border border-paper-dim bg-surface p-6 text-navy"><h2 className="text-xl font-bold">{title}</h2><p className="mt-2 text-navy/70">{description}</p></section>)}
    </div>
  </main><Footer /></>;
}
