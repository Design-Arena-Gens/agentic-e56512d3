"use client";

import {
  Chart,
  CategoryScale,
  LinearScale,
  TimeScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { CandlestickController, CandlestickElement } from "chartjs-chart-financial";
import zoomPlugin from "chartjs-plugin-zoom";
import "chartjs-adapter-date-fns";

let registered = false;

export function ensureChartRegistration() {
  if (registered) return;
  Chart.register(
    CategoryScale,
    LinearScale,
    TimeScale,
    BarElement,
    LineElement,
    PointElement,
    Tooltip,
    Legend,
    Filler,
    CandlestickController,
    CandlestickElement,
    zoomPlugin
  );
  registered = true;
}

export { Chart };
