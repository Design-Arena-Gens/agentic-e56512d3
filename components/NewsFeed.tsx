"use client";

import { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { ThumbsUp, Minus, ThumbsDown, ExternalLink } from "lucide-react";

interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  source: string;
  sentiment: "positive" | "neutral" | "negative";
}

function SentimentIcon({ s }: { s: NewsItem["sentiment"] }) {
  if (s === "positive") return <ThumbsUp className="size-4 text-green-600" aria-label="Positive" />;
  if (s === "negative") return <ThumbsDown className="size-4 text-red-600" aria-label="Negative" />;
  return <Minus className="size-4 text-zinc-500" aria-label="Neutral" />;
}

export default function NewsFeed() {
  const { selectedCompany } = useAppStore();
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      try {
        const symbol = selectedCompany?.symbol ?? "";
        const res = await fetch(`/api/news${symbol ? `?symbol=${encodeURIComponent(symbol)}` : ""}`);
        const data = await res.json();
        if (!ignore) setItems(data.items ?? []);
      } catch {
        if (!ignore) setItems([]);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [selectedCompany]);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm" aria-label="Company-specific news feed">
      <h3 className="mb-3 text-sm font-semibold text-zinc-800">Real-time News & Filings</h3>
      {loading && <div className="text-sm text-zinc-500">Loading news?</div>}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((n, idx) => (
          <a
            key={idx}
            className="group block rounded-lg border border-zinc-200 p-3 hover:border-[#008080] focus:outline-none focus:ring-2 focus:ring-[#008080]"
            href={n.link}
            target="_blank"
            rel="noreferrer"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-1 line-clamp-2 text-sm font-medium text-zinc-800 group-hover:text-[#008080]">
                  {n.title}
                </div>
                <div className="text-xs text-zinc-500">
                  <span>{new Date(n.pubDate).toLocaleString()}</span>
                  <span className="mx-2">?</span>
                  <span>{n.source}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <SentimentIcon s={n.sentiment} />
                <ExternalLink className="size-4 text-zinc-400" aria-hidden />
              </div>
            </div>
          </a>
        ))}
        {items.length === 0 && !loading && (
          <div className="rounded-lg border border-dashed border-zinc-200 p-6 text-sm text-zinc-500">
            No recent items found. Try a broader search or different company.
          </div>
        )}
      </div>
    </div>
  );
}
