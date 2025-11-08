"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useAppStore, type Timeframe } from "@/lib/store";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { timeframe, setTimeframe } = useAppStore();
  const timeframes: Timeframe[] = ["1M", "3M", "1Y", "5Y", "Max"];

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between p-3">
          <div className="flex items-center gap-2">
            <button
              className="rounded-lg p-2 hover:bg-zinc-100 md:hidden"
              aria-label="Toggle navigation"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            <Link href="/" className="text-lg font-semibold text-[#008080]">
              MultiFinder
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-zinc-600" htmlFor="timeframe">Timeframe</label>
            <select
              id="timeframe"
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value as Timeframe)}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-[#008080]"
            >
              {timeframes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 p-3 md:grid-cols-[220px_1fr]">
        <nav
          className={`${open ? "block" : "hidden"} md:block rounded-xl border border-zinc-200 bg-white p-3 shadow-sm`}
          aria-label="Sidebar navigation"
        >
          <ul className="space-y-1 text-sm">
            <li>
              <Link className="block rounded-lg px-3 py-2 hover:bg-teal-50" href="/">Dashboard</Link>
            </li>
            <li>
              <Link className="block rounded-lg px-3 py-2 hover:bg-teal-50" href="/profile">Profile</Link>
            </li>
            <li>
              <Link className="block rounded-lg px-3 py-2 hover:bg-teal-50" href="/settings">Settings</Link>
            </li>
            <li>
              <Link className="block rounded-lg px-3 py-2 hover:bg-teal-50" href="/subscription">Subscription</Link>
            </li>
            <li>
              <Link className="block rounded-lg px-3 py-2 hover:bg-teal-50" href="/help">Help / FAQ</Link>
            </li>
          </ul>
        </nav>
        <main>{children}</main>
      </div>

      <footer className="mt-8 border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl p-4 text-center text-xs text-zinc-500">
          Data sources: public RSS feeds, heuristic metrics generator. Not investment advice.
        </div>
      </footer>
    </div>
  );
}
