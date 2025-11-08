"use client";

import { useEffect, useMemo, useRef } from "react";
import { Chart } from "@/lib/chartConfig";
import { ensureChartRegistration } from "@/lib/chartConfig";
import { generateMargins } from "@/lib/data";
import { useAppStore } from "@/lib/store";

export default function BarCharts() {
  ensureChartRegistration();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const { selectedCompany } = useAppStore();

  const snapshot = useMemo(() => {
    const symbol = selectedCompany?.symbol ?? "TCS";
    return generateMargins(symbol);
  }, [selectedCompany]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const labels = [
      "Gross Margin",
      "Operating Margin",
      "Net Margin",
      "Debt-to-Equity",
      "ROE",
    ];
    const values = [
      snapshot.gross * 100,
      snapshot.operating * 100,
      snapshot.net * 100,
      snapshot.dToE * 100,
      snapshot.roe * 100,
    ];

    const c = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "%",
            data: values,
            backgroundColor: labels.map((l) =>
              l === "Debt-to-Equity" ? "rgba(239,68,68,0.2)" : "rgba(0,128,128,0.2)"
            ),
            borderColor: labels.map((l) => (l === "Debt-to-Equity" ? "#ef4444" : "#008080")),
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: (v) => `${v}%` },
          },
        },
      },
    });

    chartRef.current = c;
    return () => c.destroy();
  }, [snapshot]);

  return (
    <div className="h-[280px] w-full rounded-xl border border-zinc-200 bg-white p-3 shadow-sm" aria-label="Bar charts showing margins and ratios">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-800">Profit Margins & Ratios</h3>
      </div>
      <canvas ref={canvasRef} />
    </div>
  );
}
