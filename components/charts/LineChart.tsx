"use client";

import { useEffect, useMemo, useRef } from "react";
import { Chart } from "@/lib/chartConfig";
import { ensureChartRegistration } from "@/lib/chartConfig";
import { generateRevenueSeries } from "@/lib/data";
import { useAppStore } from "@/lib/store";

export default function LineChart() {
  ensureChartRegistration();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const { selectedCompany } = useAppStore();

  const series = useMemo(() => {
    const symbol = selectedCompany?.symbol ?? "TCS";
    return generateRevenueSeries(symbol);
  }, [selectedCompany]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const c = new Chart(ctx, {
      type: "line",
      data: {
        labels: series.map((p) => p.t),
        datasets: [
          {
            label: "Revenue YoY",
            data: series.map((p) => p.value),
            borderColor: "#008080",
            backgroundColor: "rgba(0,128,128,0.15)",
            tension: 0.3,
            fill: true,
            pointRadius: 3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { intersect: false, mode: "index" } },
        scales: {
          x: { type: "time", time: { unit: "year" }, grid: { display: false } },
          y: { beginAtZero: false, ticks: { callback: (v) => `?${v}` } },
        },
      },
    });

    chartRef.current = c;
    return () => c.destroy();
  }, [series]);

  return (
    <div className="h-[280px] w-full rounded-xl border border-zinc-200 bg-white p-3 shadow-sm" aria-label="Line chart showing revenue growth">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-800">Revenue Growth (YoY)</h3>
      </div>
      <canvas ref={canvasRef} />
    </div>
  );
}
