import { createClient } from "@/lib/supabase/server";
import { enquiryLabels } from "@/lib/data/enquiries";

export default async function EnquiriesPage() {
  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  const { data, error } = await db.from("vendor_messages")
    .select("id, created_at, enquiry_status, requested_service, preferred_date, message, vendors(name)")
    .eq("sender_id", user!.id).order("created_at", { ascending: false });

  return <section className="max-w-3xl space-y-4">
    <h1 className="text-4xl font-extrabold tracking-tight text-navy">My enquiries</h1>
    {error && <p role="alert" className="text-navy/70">Enquiry history is temporarily unavailable.</p>}
    {data?.length === 0 && <p className="text-navy/70">Your service enquiries will appear here.</p>}
    {data?.map(item => {
      const vendor = Array.isArray(item.vendors) ? item.vendors[0] : item.vendors;
      return <article key={item.id} className="rounded-2xl border border-paper-dim bg-surface p-5 text-navy">
        <h2 className="font-bold">{vendor?.name ?? "Service provider"}</h2>
        <p className="my-1 text-sm">{[enquiryLabels[item.enquiry_status], item.requested_service, item.preferred_date].filter(Boolean).join(" · ")}</p>
        <p className="whitespace-pre-wrap break-words text-sm text-navy/70">{item.message}</p>
      </article>;
    })}
  </section>;
}
