"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState("Free");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("profile");
    if (raw) {
      const p = JSON.parse(raw);
      setName(p.name ?? "");
      setEmail(p.email ?? "");
      setPlan(p.plan ?? "Free");
    }
  }, []);

  function save() {
    localStorage.setItem("profile", JSON.stringify({ name, email, plan }));
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-zinc-900">Profile</h1>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-600">Name</span>
            <input className="rounded-lg border border-zinc-200 px-3 py-2 outline-none focus:ring-2 focus:ring-[#008080]" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-zinc-600">Email</span>
            <input type="email" className="rounded-lg border border-zinc-200 px-3 py-2 outline-none focus:ring-2 focus:ring-[#008080]" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
        </div>
        <div className="mt-3">
          <button className="rounded-full bg-[#008080] px-4 py-2 text-sm text-white" onClick={save}>Save</button>
          {saved && <span className="ml-2 text-xs text-green-600">Saved</span>}
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <h2 className="mb-2 text-sm font-semibold text-zinc-800">Subscription Plan</h2>
        <div className="grid gap-2 sm:grid-cols-3">
          {(["Free", "Pro", "Enterprise"] as const).map((p) => (
            <label key={p} className="flex items-center gap-2 text-sm">
              <input type="radio" name="plan" value={p} checked={plan === p} onChange={(e) => setPlan(e.target.value)} />
              {p}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
