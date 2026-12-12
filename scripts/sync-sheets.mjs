#!/usr/bin/env node
/**
 * RebateLab Google Sheets Prebuild Sync
 * -------------------------------------
 * Runs automatically via `npm run prebuild` before `astro build`.
 *
 * Environment variables (set in Cloudflare Pages -> Settings -> Environment variables):
 *   SHEETS_BROKERS_CSV_URL  — Published CSV URL of the `Brokers_Config` tab
 *   SHEETS_RATES_CSV_URL    — Published CSV URL of the `Rebate_Rates` tab
 *
 * When neither variable is set, this script is a fast no-op and uses the local
 * JSON files in src/data/brokers/*.json.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BROKERS_DIR = path.resolve(__dirname, '../src/data/brokers');

const BROKERS_CSV_URL = process.env.SHEETS_BROKERS_CSV_URL?.trim() || '';
const RATES_CSV_URL = process.env.SHEETS_RATES_CSV_URL?.trim() || '';

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && next === '\n') i++;
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cells) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cells[idx] ?? '';
    });
    return obj;
  });
}

async function fetchCsv(url, label) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      console.warn(`[sync-sheets] ${label} returned HTTP ${res.status} — skipping.`);
      return [];
    }
    return parseCsv(await res.text());
  } catch (err) {
    console.warn(`[sync-sheets] Failed to fetch ${label}: ${err.message} — keeping local JSON.`);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  if (!BROKERS_CSV_URL && !RATES_CSV_URL) {
    console.log('[sync-sheets] No Google Sheets CSV URLs set — using local src/data/brokers/*.json.');
    return;
  }

  const [brokerRows, rateRows] = await Promise.all([
    BROKERS_CSV_URL ? fetchCsv(BROKERS_CSV_URL, 'Brokers_Config') : Promise.resolve([]),
    RATES_CSV_URL ? fetchCsv(RATES_CSV_URL, 'Rebate_Rates') : Promise.resolve([]),
  ]);

  const files = (await fs.readdir(BROKERS_DIR)).filter((f) => f.endsWith('.json'));
  const byId = new Map();

  for (const file of files) {
    const id = file.replace(/\.json$/, '');
    const fullPath = path.join(BROKERS_DIR, file);
    const data = JSON.parse(await fs.readFile(fullPath, 'utf-8'));
    byId.set(id, { file, fullPath, data, dirty: false });
  }

  // Apply Brokers_Config updates
  for (const row of brokerRows) {
    const id = (row.broker_id || '').toLowerCase();
    const entry = byId.get(id);
    if (!entry) continue;

    const fieldMap = [
      ['affiliate_link', 'partnerLink'],
      ['ib_code', 'ibCode'],
      ['payout_frequency', 'payoutFrequency'],
      ['payout_methods', 'payoutMethods'],
      ['min_withdrawal', 'minWithdrawal'],
      ['withdrawal_fee', 'withdrawalFee'],
      ['last_updated', 'lastUpdated'],
    ];

    for (const [csvCol, jsonKey] of fieldMap) {
      if (row[csvCol]) {
        entry.data[jsonKey] = row[csvCol];
        entry.dirty = true;
      }
    }
  }

  // Apply Rebate_Rates updates
  for (const row of rateRows) {
    const id = (row.broker_id || '').toLowerCase();
    const entry = byId.get(id);
    if (!entry || !row.asset_class || !row.account_type || !row.net_client_rebate) continue;

    const targetRow = entry.data.rebateMatrix.find(
      (r) => r.assetClass.toLowerCase() === row.asset_class.toLowerCase()
    );
    if (targetRow && Object.prototype.hasOwnProperty.call(targetRow.rates, row.account_type)) {
      targetRow.rates[row.account_type] = row.net_client_rebate;
      entry.dirty = true;
    }
  }

  let updatedCount = 0;
  for (const entry of byId.values()) {
    if (!entry.dirty) continue;
    await fs.writeFile(entry.fullPath, JSON.stringify(entry.data, null, 2) + '\n', 'utf-8');
    updatedCount++;
  }

  console.log(`[sync-sheets] Synced ${updatedCount} broker JSON file(s) from Google Sheets.`);
}

main().catch((err) => {
  console.error('[sync-sheets] Unexpected error:', err);
  process.exitCode = 1;
});
