"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useTransition } from "react";
import { enquiryLabels, enquiryTransitions } from "@/lib/data/enquiries";
import { markMessageRead, updateEnquiryStatus } from "@/app/dashboard/business/actions";
import { useI18n } from "@/i18n/I18nProvider";

type Vendor = { name: string; slug: string; status: string; category: string; address: string | null; service_city: string | null; phone: string | null; website: string | null };
type Message = { id: string; message: string; created_at: string; read_at: string | null; reply_email: string | null; enquiry_status: string; preferred_date: string | null; requested_service: string | null };

export default function ServiceBusiness({ vendor, stats, enquiries, messages }: { vendor: Vendor; stats: [string, string | number][]; enquiries: number; messages: Message[] }) {
  const { href } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  return <>
    <h1 className="text-4xl font-extrabold tracking-tight text-navy">Business portal</h1>
    <p className="mt-2 text-navy/70">Manage your business presence and respond to pet owners.</p>
    <div className="my-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
      {stats.map(([label, value]) => <div key={label} className="rounded-2xl border border-paper-dim bg-surface p-4 text-navy"><p className="text-sm text-navy/70">{label}</p><p className="mt-1 text-xl font-bold">{value}</p></div>)}
    </div>
    <div className="grid gap-4 xl:grid-cols-2">
      <section className="rounded-2xl border border-paper-dim bg-surface p-5 text-navy">
        <h2 className="text-xl font-bold">Business profile</h2>
        <div className="mt-3 space-y-2 border-t border-paper-dim pt-3 text-sm">
          <p className="font-semibold">{vendor.name}</p>
          <p>{vendor.category}</p>
          <p>{[vendor.address, vendor.service_city].filter(Boolean).join(" · ")}</p>
          {vendor.phone && <p>{vendor.phone}</p>}
          {vendor.website && <p className="break-all">{vendor.website}</p>}
        </div>
        {vendor.status === "verified" && vendor.category !== "retailer" && <Link href={href(`/vendors/${vendor.slug}`)} className="mt-4 inline-block text-sm font-semibold text-brand-blue">View listing ↗</Link>}
      </section>
      <section className="rounded-2xl border border-paper-dim bg-surface p-5 text-navy">
        <h2 className="text-xl font-bold">Enquiries ({enquiries})</h2>
        {error && <p role="alert" className="mt-3 text-sm text-coral">{error}</p>}
        {!messages.length && <p className="mt-3 text-sm text-navy/70">Customer enquiries will appear here.</p>}
        {messages.map(message => <article key={message.id} className="mt-3 border-t border-paper-dim pt-3">
          <p className="mb-1 text-xs font-semibold text-navy/70">{[enquiryLabels[message.enquiry_status], message.requested_service, message.preferred_date].filter(Boolean).join(" · ")}</p>
          <p className="whitespace-pre-wrap break-words text-sm">{message.message}</p>
          {message.reply_email && <a href={`mailto:${encodeURIComponent(message.reply_email)}`} className="mt-2 mr-4 inline-block text-sm font-semibold text-brand-blue">Reply by email</a>}
          {(enquiryTransitions[message.enquiry_status] ?? []).map(next => <button key={next} type="button" disabled={pending} onClick={() => startTransition(async () => {
            setError("");
            const result = await updateEnquiryStatus(message.id, message.enquiry_status, next);
            if (result.error) setError(result.error);
            else router.refresh();
          })} className="mr-3 mt-2 rounded-lg border border-paper-dim px-2 py-1 text-xs font-semibold text-navy">{enquiryLabels[next]}</button>)}
          {!message.read_at && <button disabled={pending} onClick={() => startTransition(async () => {
            await markMessageRead(message.id);
            router.refresh();
          })} className="mt-2 text-sm font-semibold text-brand-blue">Mark as read</button>}
        </article>)}
      </section>
    </div>
  </>;
}
