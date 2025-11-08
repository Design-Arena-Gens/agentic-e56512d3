import Parser from "rss-parser";
import { analyzeSentiment } from "@/lib/sentiment";
import { NextRequest } from "next/server";

const parser = new Parser();

const SOURCES: Record<string, string> = {
  general: "https://www.livemint.com/rss/markets",
  et: "https://economictimes.indiatimes.com/markets/stocks/rssfeeds/2146842.cms",
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const symbol = (searchParams.get("symbol") || "").toLowerCase();
  const feeds = await Promise.allSettled(Object.values(SOURCES).map((u) => parser.parseURL(u)));

  const items = feeds
    .flatMap((res) => (res.status === "fulfilled" ? res.value.items : []))
    .filter((i) => {
      const t = `${i.title ?? ""} ${i.contentSnippet ?? ""}`.toLowerCase();
      if (!symbol) return true;
      return t.includes(symbol);
    })
    .slice(0, 20)
    .map((i) => {
      const title = i.title ?? "Untitled";
      const link = i.link ?? "#";
      const pubDate = i.pubDate ?? new Date().toISOString();
      const sentiment = analyzeSentiment(title + " " + (i.contentSnippet ?? ""));
      const source = new URL(link).hostname.replace("www.", "");
      return { title, link, pubDate, sentiment, source };
    });

  return Response.json({ items });
}
