import type { Timeframe, Company } from "./store";

export const COMPANIES: Company[] = [
  { symbol: "TCS", name: "Tata Consultancy Services", sector: "IT Services" },
  { symbol: "RELIANCE", name: "Reliance Industries", sector: "Conglomerate" },
  { symbol: "INFY", name: "Infosys", sector: "IT Services" },
  { symbol: "HDFCBANK", name: "HDFC Bank", sector: "Banking" },
  { symbol: "ASIANPAINT", name: "Asian Paints", sector: "Chemicals" },
  { symbol: "DMART", name: "Avenue Supermarts (DMart)", sector: "Retail" },
  { symbol: "LT", name: "Larsen & Toubro", sector: "Engineering" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever", sector: "FMCG" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance", sector: "NBFC" },
  { symbol: "MARUTI", name: "Maruti Suzuki", sector: "Automobile" },
];

export type OhlcPoint = { t: number; o: number; h: number; l: number; c: number };

function pseudoRandom(seed: number) {
  // Linear congruential generator for deterministic series
  let _seed = seed % 2147483647;
  if (_seed <= 0) _seed += 2147483646;
  return () => (_seed = (16807 * _seed) % 2147483647) / 2147483647;
}

function timeframeToDays(timeframe: Timeframe): number {
  switch (timeframe) {
    case "1M":
      return 22;
    case "3M":
      return 66;
    case "1Y":
      return 252;
    case "5Y":
      return 252 * 5;
    case "Max":
      return 252 * 8;
  }
}

export function generateOHLC(symbol: string, timeframe: Timeframe): OhlcPoint[] {
  const days = timeframeToDays(timeframe);
  const rand = pseudoRandom(symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + days);
  const data: OhlcPoint[] = [];
  let price = 100 + Math.floor(rand() * 200);
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    // Skip weekends to mimic trading days
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    const vol = rand() * 2 - 1;
    const change = price * (vol * 0.02);
    const open = price;
    const close = Math.max(5, price + change);
    const high = Math.max(open, close) + Math.abs(change) * (0.5 + rand());
    const low = Math.min(open, close) - Math.abs(change) * (0.5 + rand());
    price = close;
    data.push({ t: date.getTime(), o: open, h: high, l: low, c: close });
  }
  return data;
}

export type MetricPoint = { t: number; value: number };

export function generateRevenueSeries(symbol: string): MetricPoint[] {
  const rand = pseudoRandom(symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + 999);
  const years = 8;
  const nowYear = new Date().getFullYear();
  const base = 1000 + Math.floor(rand() * 2000);
  const series: MetricPoint[] = [];
  let revenue = base;
  for (let i = years - 1; i >= 0; i--) {
    const growth = 0.05 + rand() * 0.25; // 5% to 30%
    revenue = Math.round(revenue * (1 + growth));
    const t = new Date(nowYear - i, 2, 31).getTime();
    series.push({ t, value: revenue });
  }
  return series;
}

export type MarginSnapshot = {
  gross: number;
  operating: number;
  net: number;
  dToE: number;
  roe: number;
};

export function generateMargins(symbol: string): MarginSnapshot {
  const rand = pseudoRandom(symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + 12345);
  return {
    gross: Math.round((0.3 + rand() * 0.4) * 100) / 100,
    operating: Math.round((0.15 + rand() * 0.25) * 100) / 100,
    net: Math.round((0.08 + rand() * 0.2) * 100) / 100,
    dToE: Math.round((0.1 + rand() * 0.9) * 100) / 100,
    roe: Math.round((0.12 + rand() * 0.25) * 100) / 100,
  };
}

export type FactorBreakdown = {
  marketSize: number;
  competitiveAdvantages: number;
  managementQuality: number;
};

export function generateMultibaggerScore(symbol: string): { score: number; factors: FactorBreakdown } {
  const rand = pseudoRandom(symbol.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + 54321);
  const factors: FactorBreakdown = {
    marketSize: Math.round(rand() * 100),
    competitiveAdvantages: Math.round(rand() * 100),
    managementQuality: Math.round(rand() * 100),
  };
  const score = Math.round((factors.marketSize * 0.35 + factors.competitiveAdvantages * 0.4 + factors.managementQuality * 0.25));
  return { score, factors };
}

export function formatCurrencyCr(value: number): string {
  const inCr = value / 1_00_00_000; // convert to Crores if value is in INR
  return `${inCr.toFixed(2)} Cr`;
}
