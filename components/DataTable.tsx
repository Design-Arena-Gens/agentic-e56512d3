"use client";

import { useMemo, useState } from "react";
import { COMPANIES, generateMargins, generateMultibaggerScore } from "@/lib/data";
import { ChevronDown, ChevronUp } from "lucide-react";

interface Row {
  symbol: string;
  name: string;
  sector: string;
  score: number;
  roe: number;
  netMargin: number;
  dToE: number;
}

type SortKey = keyof Pick<Row, "symbol" | "name" | "sector" | "score" | "roe" | "netMargin" | "dToE">;

export default function DataTable() {
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const rows = useMemo<Row[]>(() => {
    const all = COMPANIES.map((c) => {
      const margins = generateMargins(c.symbol);
      const score = generateMultibaggerScore(c.symbol).score;
      return {
        symbol: c.symbol,
        name: c.name,
        sector: c.sector,
        score,
        roe: Math.round(margins.roe * 100),
        netMargin: Math.round(margins.net * 100),
        dToE: Math.round(margins.dToE * 100),
      };
    });
    const f = filter.trim().toLowerCase();
    const filtered = f
      ? all.filter((r) => r.symbol.toLowerCase().includes(f) || r.name.toLowerCase().includes(f) || r.sector.toLowerCase().includes(f))
      : all;
    const sorted = [...filtered].sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filter, sortKey, sortDir]);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const pageRows = rows.slice((page - 1) * pageSize, page * pageSize);

  function setSort(k: SortKey) {
    if (k === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir("desc");
    }
  }

  const headers: { key: SortKey; label: string }[] = [
    { key: "symbol", label: "Symbol" },
    { key: "name", label: "Name" },
    { key: "sector", label: "Sector" },
    { key: "score", label: "Potential" },
    { key: "roe", label: "ROE %" },
    { key: "netMargin", label: "Net Margin %" },
    { key: "dToE", label: "D/E %" },
  ];

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm" aria-label="Company metrics table">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-zinc-800">Companies</h3>
        <input
          value={filter}
          onChange={(e) => {
            setPage(1);
            setFilter(e.target.value);
          }}
          placeholder="Filter companies"
          className="w-64 rounded-full border border-zinc-200 px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-[#008080]"
          aria-label="Filter companies"
        />
      </div>

      <div className="overflow-auto" role="region" aria-label="Scrollable table">
        <table className="min-w-full text-left text-sm" role="table">
          <thead className="sticky top-0 bg-zinc-50" role="rowgroup">
            <tr role="row">
              {headers.map((h) => (
                <th key={h.key} role="columnheader" scope="col" className="whitespace-nowrap px-3 py-2 font-medium text-zinc-600">
                  <button
                    className="inline-flex items-center gap-1 hover:text-zinc-900"
                    onClick={() => setSort(h.key)}
                    aria-sort={sortKey === h.key ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
                  >
                    {h.label}
                    {sortKey === h.key ? sortDir === "asc" ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" /> : null}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {pageRows.map((r) => (
              <tr key={r.symbol} role="row" className="border-t border-zinc-100 hover:bg-zinc-50">
                <td role="cell" className="px-3 py-2 font-medium text-zinc-900">{r.symbol}</td>
                <td role="cell" className="px-3 py-2">{r.name}</td>
                <td role="cell" className="px-3 py-2">{r.sector}</td>
                <td role="cell" className="px-3 py-2">{r.score}</td>
                <td role="cell" className="px-3 py-2">{r.roe}</td>
                <td role="cell" className="px-3 py-2">{r.netMargin}</td>
                <td role="cell" className="px-3 py-2">{r.dToE}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-zinc-600">
          Page {page} of {totalPages}
        </span>
        <div className="flex items-center gap-2">
          <button
            className="rounded-full border border-zinc-200 px-3 py-1 disabled:opacity-50"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Prev
          </button>
          <button
            className="rounded-full border border-zinc-200 px-3 py-1 disabled:opacity-50"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
