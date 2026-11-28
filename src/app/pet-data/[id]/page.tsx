import { notFound } from "next/navigation";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import ProductDetails from "@/components/pet-data/ProductDetails";
import { readDemoProducts } from "@/lib/products/storefront";
import { readProductFeed } from "@/lib/products/feed";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: publicId } = await params;
  let id: string;
  try { id = decodeURIComponent(publicId); } catch { notFound(); }
  const items = id.startsWith("demo:") ? await readDemoProducts() : (await readProductFeed()).items;
  const product = items.find(item => item.id === id);
  if (!product) notFound();
  return <><Navbar /><ProductDetails product={product} /><Footer /></>;
}
