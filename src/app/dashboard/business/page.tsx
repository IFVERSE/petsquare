import { createClient } from "@/lib/supabase/server";
import VendorOnboarding from "@/components/dashboard/VendorOnboarding";
import ServiceBusiness from "@/components/dashboard/ServiceBusiness";

export default async function BusinessPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: vendor } = await supabase.from("vendors").select("id, slug, name, status, category, address, website, phone, service_city")
    .eq("owner_id", user!.id).maybeSingle();

  if (!vendor) return <>
    <h1 className="text-4xl font-extrabold tracking-tight text-navy">Business portal</h1>
    <p className="mt-2 text-navy/70">Create a free business listing and submit it for review.</p>
    <VendorOnboarding />
  </>;

  const [{ count: profileViews }, { count: contactClicks }, { count: enquiries }, { data: messages }] = await Promise.all([
    supabase.from("vendor_events").select("id", { count: "exact", head: true }).eq("vendor_id", vendor.id).eq("event_type", "profile_view"),
    supabase.from("vendor_events").select("id", { count: "exact", head: true }).eq("vendor_id", vendor.id).eq("event_type", "contact_click"),
    supabase.from("vendor_messages").select("id", { count: "exact", head: true }).eq("vendor_id", vendor.id),
    supabase.from("vendor_messages").select("id, message, created_at, read_at, reply_email, enquiry_status, preferred_date, requested_service").eq("vendor_id", vendor.id).order("created_at", { ascending: false }).limit(25),
  ]);
  const listingStatus = { pending: "In review", verified: "Published", rejected: "Rejected", suspended: "Suspended" }[vendor.status as string] ?? vendor.status;

  return <ServiceBusiness vendor={vendor} stats={[
    ["Profile views", profileViews ?? 0],
    ["Contact clicks", contactClicks ?? 0],
    ["Listing status", listingStatus],
    ["Plan", "Free"],
  ]} enquiries={enquiries ?? 0} messages={messages ?? []} />;
}
