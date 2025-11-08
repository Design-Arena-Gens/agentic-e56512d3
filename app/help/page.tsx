"use client";

import { useMemo, useState } from "react";

const FAQ = [
  { q: "What is a multibagger?", a: "A stock that returns multiple times its initial investment over time." },
  { q: "How is the potential score calculated?", a: "It's a heuristic combining market size, competitive advantages, and management quality." },
  { q: "Are these recommendations?", a: "No. This platform is for research only and is not investment advice." },
  { q: "How often is data updated?", a: "News feeds update frequently; metrics here are illustrative and may be refreshed periodically." },
];

export default function HelpPage() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ;
    return FAQ.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-zinc-900">Help / FAQ</h1>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search help"
          aria-label="Search help"
          className="w-full rounded-full border border-zinc-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#008080]"
        />
        <ul className="mt-3 space-y-3">
          {results.map((f, idx) => (
            <li key={idx} className="rounded-lg border border-zinc-200 p-3">
              <div className="font-medium text-zinc-800">{f.q}</div>
              <div className="text-sm text-zinc-600">{f.a}</div>
            </li>
          ))}
          {results.length === 0 && <li className="text-sm text-zinc-500">No results.</li>}
        </ul>
      </div>
    </div>
  );
}
