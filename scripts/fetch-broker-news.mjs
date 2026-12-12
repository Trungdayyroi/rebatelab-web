#!/usr/bin/env node
/**
 * RebateLab Daily Broker & Forex Market News Fetcher
 * --------------------------------------------------
 * Zero-dependency Node.js 20+ ESM script for GitHub Actions (00:00 UTC cron).
 * Fetches configured RSS/Atom feeds, sanitizes & deduplicates entries, and
 * writes clean JSON to src/data/news.json.
 *
 * Usage:
 *   node scripts/fetch-broker-news.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../src/data/news.json');

/**
 * Configure verified RSS / Atom feeds here.
 * Keep feeds limited to official broker blogs or reputable Forex market news.
 */
const FEEDS = [
  {
    id: 'fxstreet-news',
    source: 'FXStreet',
    category: 'market',
    url: 'https://www.fxstreet.com/rss/news',
  },
  {
    id: 'forexlive-feed',
    source: 'ForexLive',
    category: 'market',
    url: 'https://www.forexlive.com/feed/news',
  },
  // Add official broker RSS/Atom endpoints once verified:
  // { id: 'exness-blog', source: 'Exness', category: 'broker', url: 'https://...' },
  // { id: 'xm-news', source: 'XM', category: 'broker', url: 'https://...' },
  // { id: 'tickmill-blog', source: 'Tickmill', category: 'broker', url: 'https://...' },
  // { id: 'hfm-analysis', source: 'HFM', category: 'broker', url: 'https://...' },
];

const MAX_ITEMS_PER_FEED = 8;
const MAX_TOTAL_ITEMS = 24;
const REQUEST_TIMEOUT_MS = 12000;

function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? decodeEntities(m[1]) : '';
}

function extractAtomLink(block) {
  const m = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
  return m ? m[1].trim() : '';
}

function parseFeedXml(xml, feedMeta) {
  const items = [];
  const rssBlocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];
  const atomBlocks = rssBlocks.length === 0 ? (xml.match(/<entry\b[\s\S]*?<\/entry>/gi) ?? []) : [];
  const blocks = rssBlocks.length > 0 ? rssBlocks : atomBlocks;

  for (const block of blocks.slice(0, MAX_ITEMS_PER_FEED)) {
    const title = extractTag(block, 'title');
    const link = extractTag(block, 'link') || extractAtomLink(block);
    const pubDateRaw =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated');
    const summaryRaw =
      extractTag(block, 'description') ||
      extractTag(block, 'summary');

    if (!title || !link || !/^https?:\/\//i.test(link)) continue;

    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
    const publishedAt = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    items.push({
      id: `${feedMeta.id}-${Buffer.from(link).toString('base64url').slice(0, 12)}`,
      source: feedMeta.source,
      category: feedMeta.category,
      title: title.slice(0, 160),
      summary: summaryRaw.slice(0, 240),
      url: link,
      publishedAt,
    });
  }
  return items;
}

async function fetchFeed(feed) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'RebateLabNewsBot/1.0 (+https://rebatelab.org)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml',
      },
    });
    if (!res.ok) {
      console.warn(`[warn] ${feed.source} returned HTTP ${res.status}`);
      return [];
    }
    const xml = await res.text();
    return parseFeedXml(xml, feed);
  } catch (err) {
    console.warn(`[warn] Failed to fetch ${feed.source}: ${err.message}`);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const results = await Promise.all(FEEDS.map(fetchFeed));
  const seen = new Set();
  const merged = [];

  for (const list of results) {
    for (const item of list) {
      if (seen.has(item.url)) continue;
      seen.add(item.url);
      merged.push(item);
    }
  }

  if (merged.length === 0) {
    console.warn('[warn] No news items fetched; preserving existing src/data/news.json.');
    return;
  }

  merged.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  const payload = {
    updatedAt: new Date().toISOString(),
    sources: FEEDS.map((f) => ({ id: f.id, source: f.source, category: f.category })),
    items: merged.slice(0, MAX_TOTAL_ITEMS),
  };

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
  console.log(`[ok] Wrote ${payload.items.length} news items to ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error('[error] News updater failed:', err);
  process.exitCode = 1;
});
