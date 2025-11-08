"use client";

import { useEffect, useState } from "react";

export default function AlertsSettings() {
  const [email, setEmail] = useState("");
  const [priceAlerts, setPriceAlerts] = useState(true);
  const [newsAlerts, setNewsAlerts] = useState(true);
  const [push, setPush] = useState(false);
  const [threshold, setThreshold] = useState(5);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("alertsSettings");
    if (raw) {
      const p = JSON.parse(raw);
      setEmail(p.email ?? "");
      setPriceAlerts(!!p.priceAlerts);
      setNewsAlerts(!!p.newsAlerts);
      setPush(!!p.push);
      setThreshold(p.threshold ?? 5);
    }
  }, []);

  function save() {
    localStorage.setItem(
      "alertsSettings",
      JSON.stringify({ email, priceAlerts, newsAlerts, push, threshold })
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm" aria-label="Alerts preferences">
      <h3 className="mb-3 text-sm font-semibold text-zinc-800">Alerts</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-600">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="rounded-lg border border-zinc-200 px-3 py-2 outline-none focus:ring-2 focus:ring-[#008080]"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-zinc-600">Price change threshold (%)</span>
          <input
            type="number"
            min={1}
            max={50}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="rounded-lg border border-zinc-200 px-3 py-2 outline-none focus:ring-2 focus:ring-[#008080]"
          />
        </label>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={priceAlerts} onChange={(e) => setPriceAlerts(e.target.checked)} /> Price alerts
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={newsAlerts} onChange={(e) => setNewsAlerts(e.target.checked)} /> News alerts
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={push} onChange={(e) => setPush(e.target.checked)} /> Push notifications
        </label>
      </div>
      <div className="mt-4 flex justify-end">
        <button
          className="rounded-full bg-[#008080] px-4 py-2 text-sm text-white hover:brightness-110"
          onClick={save}
        >
          Save preferences
        </button>
      </div>
      {saved && <div className="mt-2 text-xs text-green-600">Saved!</div>}
    </div>
  );
}
