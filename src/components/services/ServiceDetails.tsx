"use client";

import { useState } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { createClient } from "@/lib/supabase/client";
import { safeUrl } from "@/lib/products/model";
import { trackVendorEvent, useTrackProfileView } from "@/lib/hooks/use-track-event";
import type { Vendor } from "@/lib/mock-data";

export default function ServiceDetails({ vendor }: { vendor: Vendor }) {
  const { href } = useI18n();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  useTrackProfileView(vendor.id);
  const website = safeUrl(vendor.website);
  const phone = vendor.phone.replace(/[^+\d]/g, "");

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const message = String(fields.get("message") ?? "").trim();
    const replyEmail = String(fields.get("reply_email") ?? "").trim();
    const preferredDate = String(fields.get("preferred_date") ?? "") || null;
    const requestedService = String(fields.get("requested_service") ?? "").trim() || null;
    if (!message) return;
    const db = createClient();
    if (!db) { setStatus("Enquiries are currently unavailable."); return; }
    setBusy(true);
    try {
      const { data: { user } } = await db.auth.getUser();
      if (!user) {
        setStatus("Sign in to send an enquiry.");
        return;
      }
      const { error } = await db.from("vendor_messages").insert({ vendor_id: vendor.id, sender_id: user.id, message, reply_email: replyEmail, preferred_date: preferredDate, requested_service: requestedService });
      if (error) throw error;
      form.reset();
      setStatus("Enquiry submitted. The provider can confirm availability.");
    } catch {
      setStatus("Could not send your enquiry. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="mx-auto min-h-[70vh] max-w-3xl px-5 py-8">
    <Link href={href("/services")} className="text-sm font-semibold text-brand-blue">← Pet services</Link>
    <article className="mt-5 rounded-2xl border border-paper-dim bg-surface p-6 text-navy sm:p-8">
      <h1 className="text-3xl font-extrabold">{vendor.name}</h1>
      <p className="mt-2 text-navy/70">{[vendor.address, vendor.city].filter(Boolean).join(" · ")}</p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-brand-blue">
        {website && <a href={website} target="_blank" rel="noopener noreferrer" onClick={() => trackVendorEvent(vendor.id, "website_click")}>Provider website ↗</a>}
        {phone && <a href={`tel:${phone}`} onClick={() => trackVendorEvent(vendor.id, "contact_click")}>{vendor.phone}</a>}
      </div>
      <form onSubmit={send} className="mt-6 border-t border-paper-dim pt-6">
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-semibold">Requested service
            <input name="requested_service" required maxLength={120} className="mt-2 block w-full rounded-xl border border-paper-dim bg-paper p-3" />
          </label>
          <label className="block text-sm font-semibold">Preferred date (optional)
            <input name="preferred_date" type="date" className="mt-2 block w-full rounded-xl border border-paper-dim bg-paper p-3" />
          </label>
        </div>
        <label className="mb-4 block text-sm font-semibold">Your reply email
          <input name="reply_email" type="email" required maxLength={254} className="mt-2 block w-full rounded-xl border border-paper-dim bg-paper p-3" />
          <small className="mt-1 block font-normal text-navy/70">Shared with this provider so they can respond.</small>
        </label>
        <label className="block font-semibold" htmlFor="enquiry">Your message</label>
        <textarea id="enquiry" name="message" required maxLength={2000} rows={4} placeholder="Tell the provider what you need…" className="mt-2 block w-full rounded-xl border border-paper-dim bg-paper p-3 text-sm" />
        <button type="submit" disabled={busy} className="mt-3 rounded-xl bg-brand-blue px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">{busy ? "Sending…" : "Send enquiry"}</button>
        {status && <p role="status" className="mt-3 text-sm">{status} {status.startsWith("Enquiry submitted") && <Link href={href("/dashboard/enquiries")} className="font-semibold text-brand-blue">View your enquiries</Link>} {status.startsWith("Sign in") && <Link href={href(`/auth/sign-in?next=${encodeURIComponent(href(`/vendors/${vendor.slug}`))}`)} className="font-semibold text-brand-blue">Sign in</Link>}</p>}
      </form>
    </article>
  </main>;
}
