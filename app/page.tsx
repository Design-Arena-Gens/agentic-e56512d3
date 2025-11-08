"use client";
import dynamic from "next/dynamic";
import SearchBar from "@/components/SearchBar";
const CandleChart = dynamic(() => import("@/components/charts/CandleChart"), { ssr: false });
const LineChart = dynamic(() => import("@/components/charts/LineChart"), { ssr: false });
const BarCharts = dynamic(() => import("@/components/charts/BarCharts"), { ssr: false });
const MultibaggerGauge = dynamic(() => import("@/components/MultibaggerGauge"), { ssr: false });
const NewsFeed = dynamic(() => import("@/components/NewsFeed"), { ssr: false });
const RiskAssessment = dynamic(() => import("@/components/RiskAssessment"), { ssr: false });
const DataTable = dynamic(() => import("@/components/DataTable"), { ssr: false });
const AlertsSettings = dynamic(() => import("@/components/AlertsSettings"), { ssr: false });

export default function Home() {
  return (
    <div className="space-y-4">
      <div className="sticky top-[56px] z-30">{/* Stick below header */}
        <SearchBar />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <CandleChart />
          <LineChart />
        </div>
        <div className="space-y-4">
          <MultibaggerGauge />
          <BarCharts />
        </div>
      </div>
      <NewsFeed />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <RiskAssessment />
        <AlertsSettings />
      </div>
      <DataTable />
    </div>
  );
}
