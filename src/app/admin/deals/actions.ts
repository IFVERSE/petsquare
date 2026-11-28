"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { logAudit } from "@/lib/audit";

export async function setProductStatus(
  productId: string,
  status: "active" | "expired" | "rejected" | "suspended"
) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").update({ status }).eq("id", productId);
  if (error) return { error: error.message };

  await logAudit(`deal.${status}`, "product", productId);
  revalidatePath("/admin/deals");
  revalidatePath("/admin");
  return { success: true };
}

export async function deleteProductAdmin(productId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", productId);
  if (error) return { error: error.message };

  await logAudit("deal.delete", "product", productId);
  revalidatePath("/admin/deals");
  return { success: true };
}

export async function changeDemoVisibility(form: FormData) {
  const id = String(form.get("id") ?? "");
  const status = String(form.get("status") ?? "");
  if (!/^[a-z0-9-]+$/.test(id) || !["demo", "hidden"].includes(status)) return;
  const db = await createClient();
  const { error } = await db.from("demo_products").update({ status }).eq("id", id);
  if (error) throw new Error("Demo inventory could not be updated.");
  await logAudit(`demo_product.${status}`, "demo_product", id);
  revalidatePath("/admin/deals");
}
