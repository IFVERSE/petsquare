"use client";

import { useState } from "react";

export default function ScraperControls() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function sync() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/scrape", { method: "POST" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Partner feed sync failed.");
      setMessage(result.feeds.length ? `Synced ${result.itemCount} products from ${result.feeds.length} approved partner feeds.` : "No approved Awin feeds configured.");
    } catch (reason) {
      setMessage(reason instanceof Error ? reason.message : "Partner feed sync failed.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="mt-6 rounded-2xl bg-surface p-4 shadow-card">
    <button type="button" onClick={sync} disabled={busy} className="rounded-xl bg-tangerine px-5 py-3 font-semibold text-white disabled:opacity-50">{busy ? "Syncing…" : "Sync approved Awin feeds"}</button>
    {message && <p role="status" className="mt-3 text-sm text-navy">{message}</p>}
  </div>;
}
