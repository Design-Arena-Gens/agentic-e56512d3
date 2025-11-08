"use client";

import { useMemo, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { generateMultibaggerScore } from "@/lib/data";
import { useAppStore } from "@/lib/store";
import { Info } from "lucide-react";

export default function MultibaggerGauge() {
  const { selectedCompany } = useAppStore();
  const [open, setOpen] = useState(false);

  const { score, factors } = useMemo(() => {
    const symbol = selectedCompany?.symbol ?? "TCS";
    return generateMultibaggerScore(symbol);
  }, [selectedCompany]);

  const color = score >= 75 ? "#16a34a" : score >= 50 ? "#eab308" : "#ef4444";

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm" aria-label="Multibagger Potential gauge">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-800">Multibagger Potential</h3>
        <button
          className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs text-[#008080] hover:bg-teal-50"
          aria-label="View factor breakdown"
          onClick={() => setOpen(true)}
        >
          <Info className="size-4" /> Details
        </button>
      </div>

      <div className="mx-auto aspect-square w-40">
        <button className="h-full w-full" onClick={() => setOpen(true)} aria-label="Open multibagger factors modal">
          <CircularProgressbar
            value={score}
            text={`${score}`}
            styles={buildStyles({
              pathColor: color,
              textColor: "#0f172a",
              trailColor: "#e5e7eb",
            })}
          />
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mbagger-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 id="mbagger-title" className="mb-2 text-lg font-semibold text-zinc-900">
              Multibagger Potential Breakdown
            </h4>
            <p className="mb-4 text-sm text-zinc-600">
              Scores are indicative and derived from heuristic analysis of public signals.
            </p>
            <ul className="space-y-3">
              <Factor label="Market size" value={factors.marketSize} tooltip="TAM, growth rates, category penetration" />
              <Factor label="Competitive advantages" value={factors.competitiveAdvantages} tooltip="Moats: cost, brand, network, IP" />
              <Factor label="Management quality" value={factors.managementQuality} tooltip="Capital allocation, governance, track record" />
            </ul>
            <div className="mt-6 flex justify-end gap-2">
              <button className="rounded-full px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Factor({ label, value, tooltip }: { label: string; value: number; tooltip: string }) {
  const strength = value >= 75 ? "text-green-600" : value >= 50 ? "text-yellow-600" : "text-red-600";
  return (
    <li className="flex items-center justify-between rounded-lg border border-zinc-200 p-3">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-zinc-800">{label}</span>
          <span className="text-xs text-zinc-500" aria-label={`tooltip: ${tooltip}`}>?</span>
        </div>
        <p className="text-xs text-zinc-500">{tooltip}</p>
      </div>
      <span className={`text-sm font-semibold ${strength}`}>{value}</span>
    </li>
  );
}
