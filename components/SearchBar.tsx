"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { COMPANIES } from "@/lib/data";
import { useAppStore, type Company } from "@/lib/store";
import { Search, X } from "lucide-react";
import clsx from "classnames";

export default function SearchBar() {
  const { setCompany, selectedCompany } = useAppStore();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const options = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMPANIES;
    return COMPANIES.filter(
      (c) => c.symbol.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.sector.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [query]);

  useEffect(() => {
    if (!open) setActiveIndex(-1);
  }, [open]);

  function choose(company: Company) {
    setCompany(company);
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  }

  return (
    <div className="relative w-full" role="search">
      <div className="flex items-center rounded-full bg-white shadow-sm ring-1 ring-zinc-200 focus-within:ring-2 focus-within:ring-[#008080] transition p-2">
        <Search className="ml-2 size-5 text-zinc-500" aria-hidden="true" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIndex((i) => Math.min(i + 1, options.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIndex((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter") {
              if (activeIndex >= 0 && options[activeIndex]) {
                e.preventDefault();
                choose(options[activeIndex]);
              }
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          aria-autocomplete="list"
          aria-controls="company-listbox"
          aria-expanded={open}
          aria-activedescendant={activeIndex >= 0 ? `option-${activeIndex}` : undefined}
          placeholder="Search Indian companies (e.g., TCS, Reliance)"
          className="flex-1 bg-transparent outline-none px-3 py-2 text-[16px] text-zinc-800 placeholder:text-zinc-400"
        />
        {selectedCompany ? (
          <button
            type="button"
            aria-label="Clear selection"
            className="mr-2 rounded-full p-1 text-zinc-500 hover:bg-zinc-100"
            onClick={() => setCompany(selectedCompany)}
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>

      {open && options.length > 0 && (
        <ul
          ref={listRef}
          id="company-listbox"
          role="listbox"
          className="absolute z-20 mt-2 max-h-72 w-full overflow-auto rounded-lg border border-zinc-200 bg-white shadow-lg"
          onMouseLeave={() => setActiveIndex(-1)}
        >
          {options.map((c, idx) => (
            <li
              id={`option-${idx}`}
              key={c.symbol}
              role="option"
              aria-selected={idx === activeIndex}
              className={clsx(
                "cursor-pointer px-4 py-2 text-sm",
                idx === activeIndex ? "bg-teal-50" : "bg-white",
                "hover:bg-teal-50"
              )}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => choose(c)}
            >
              <div className="flex items-center justify-between">
                <div className="font-medium text-zinc-800">
                  {c.symbol}
                  <span className="ml-2 text-zinc-500">{c.name}</span>
                </div>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600">{c.sector}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
