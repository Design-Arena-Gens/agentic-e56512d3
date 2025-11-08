"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";

const RISKS: { title: string; severity: "low" | "medium" | "high"; description: string }[] = [
  {
    title: "Industry disruption",
    severity: "medium",
    description:
      "Emerging technologies or new entrants could erode market share and pricing power.",
  },
  {
    title: "Regulatory changes",
    severity: "high",
    description:
      "Policy shifts, compliance costs, or adverse rulings may impact profitability and growth.",
  },
  {
    title: "Management issues",
    severity: "medium",
    description:
      "Leadership turnover or poor capital allocation could weaken long-term compounding.",
  },
];

export default function RiskAssessment() {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm" aria-label="Risk assessment">
      <h3 className="mb-3 text-sm font-semibold text-zinc-800">Risk Assessment</h3>
      <div className="space-y-2">
        {RISKS.map((r, idx) => (
          <RiskCard key={idx} title={r.title} severity={r.severity} description={r.description} />)
        )}
      </div>
    </div>
  );
}

function RiskCard({ title, severity, description }: { title: string; severity: "low" | "medium" | "high"; description: string }) {
  const [open, setOpen] = useState(false);
  const color = severity === "high" ? "bg-red-500" : severity === "medium" ? "bg-yellow-500" : "bg-green-500";

  return (
    <div className="rounded-lg border border-zinc-200">
      <button
        className="flex w-full items-center justify-between px-4 py-3 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span className={`inline-block size-3 rounded-full ${color}`} aria-hidden="true" />
          <span className="text-sm font-medium text-zinc-800">{title}</span>
        </div>
        <AlertTriangle className="size-4 text-zinc-500" aria-hidden />
      </button>
      {open && (
        <div className="border-t border-zinc-200 px-4 py-3 text-sm text-zinc-600">{description}</div>
      )}
    </div>
  );
}
