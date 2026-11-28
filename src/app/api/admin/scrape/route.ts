import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { syncApprovedFeeds } from "../../../../../scraper/lib/approved-feeds.js";

export const runtime = "nodejs";
export const maxDuration = 300;

export async function POST() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in to sync partner feeds." }, { status: 401 });
  const { data: allowed, error } = await db.rpc("has_admin_permission", { perm: "scraper.manage" });
  if (error || allowed !== true) return NextResponse.json({ error: "Scraper access is required." }, { status: 403 });

  try {
    const result = await syncApprovedFeeds();
    revalidatePath("/", "layout");
    return NextResponse.json(result);
  } catch (reason) {
    return NextResponse.json({ error: reason instanceof Error ? reason.message : "Partner feed sync failed." }, { status: 500 });
  }
}
