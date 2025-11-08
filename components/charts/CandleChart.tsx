"use client";

import { useEffect, useMemo, useRef } from "react";
import { Chart } from "@/lib/chartConfig";
import { ensureChartRegistration } from "@/lib/chartConfig";
import { generateOHLC, type OhlcPoint } from "@/lib/data";
import { useAppStore } from "@/lib/store";

export default function CandleChart() {
  ensureChartRegistration();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const { selectedCompany, timeframe } = useAppStore();

  const data = useMemo<OhlcPoint[]>(() => {
    const symbol = selectedCompany?.symbol ?? "TCS";
    return generateOHLC(symbol, timeframe);
  }, [selectedCompany, timeframe]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const c = new Chart(ctx, {
      type: "candlestick" as any,
      data: {
        datasets: [
          {
            label: `${selectedCompany?.symbol ?? "TCS"} OHLC`,
            data: data.map((d) => ({ x: d.t, o: d.o, h: d.h, l: d.l, c: d.c })) as any,
            borderColor: "#008080",
            color: {
              up: "#16a34a",
              down: "#ef4444",
              unchanged: "#64748b",
            } as any,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        parsing: false,
        plugins: {
          legend: { display: false },
          tooltip: { intersect: false, mode: "index" },
          zoom: {
            pan: { enabled: true, mode: "x" },
            zoom: { wheel: { enabled: true }, pinch: { enabled: true }, mode: "x" },
            limits: { x: { minRange: 5 } },
          },
        },
        scales: {
          x: {
            type: "time",
            time: { unit: "month" },
            ticks: { maxRotation: 0, source: "auto" },
            grid: { display: false },
          },
          y: {
            beginAtZero: false,
            ticks: { callback: (v: number | string) => `?${v}` },
          },
        },
      },
    });

    chartRef.current = c;

    return () => {
      c.destroy();
    };
  }, [data, selectedCompany]);

  return (
    <div className="h-[320px] w-full rounded-xl border border-zinc-200 bg-white p-3 shadow-sm" aria-label="Candlestick chart showing OHLC data" role="img">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-800">Candlestick (OHLC)</h3>
      </div>
      <canvas ref={canvasRef} aria-describedby="candlestick-desc" />
      <span id="candlestick-desc" className="sr-only">
        Use mouse wheel or pinch to zoom, drag to pan horizontally.
      </span>
    </div>
  );
}
