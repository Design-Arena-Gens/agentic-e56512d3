import { create } from "zustand";

export type Timeframe = "1M" | "3M" | "1Y" | "5Y" | "Max";

export type Company = {
  symbol: string;
  name: string;
  sector: string;
};

export interface AppState {
  selectedCompany: Company | null;
  timeframe: Timeframe;
  setCompany: (company: Company) => void;
  setTimeframe: (timeframe: Timeframe) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedCompany: null,
  timeframe: "1Y",
  setCompany: (company) => set({ selectedCompany: company }),
  setTimeframe: (timeframe) => set({ timeframe }),
}));
