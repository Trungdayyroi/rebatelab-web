#!/usr/bin/env node
/**
 * Build-time 4-Layer Quality Gate (RebateLab v2)
 * ----------------------------------------------
 * Scans dist/ (HTML, JSON-LD, XML, TXT, JSON, CSS, JS) and public/ to FAIL
 * the build with exit code 1 if any forbidden string, internal leak, dropped
 * broker, dropped locale, or internal Excel file appears.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');

const TARGET_EXTS = new Set(['.html', '.xml', '.txt', '.json', '.js', '.css']);

const DROPPED_LOCALES = ['th', 'id', 'es', 'ar', 'pt', 'ja', 'zh', 'ko'];

const FORBIDDEN_PATTERNS = [
  // Layer 1: Zero Placeholders
  { label: 'placeholder:[TO CONFIRM]', re: /\[TO CONFIRM\]/i },
  { label: 'placeholder:stale-vi-patch', re: /xác nhận theo hợp đồng sàn/i },
  { label: 'placeholder:TBD', re: /\bTBD\b/ },
  { label: 'placeholder:lorem-ipsum', re: /lorem ipsum/i },
  // Layer 2: Zero Internal Leaks (IB split / internal tiers / Zalo)
  { label: 'leak:90-10-split', re: /90\s*\/\s*10/i },
  { label: 'leak:internal-tier-vi', re: /đối tác thông thường/i },
  { label: 'leak:internal-tier-bronze', re: /\bBronze\b/i },
  { label: 'leak:internal-tier-amber', re: /\bAmber\b/i },
  { label: 'leak:ibShare', re: /\b(ibShare|clientShare|grossCommission)\b/i },
  { label: 'leak:zalo', re: /\bzalo\b/i },
  // Layer 3: Removed Brokers Scope Gate
  { label: 'scope:tickmill', re: /\btickmill\b/i },
  { label: 'scope:vantage', re: /\bvantage\b/i },
];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const violations = [];

  // Layer 4A: Ensure code_aff.xlsx NEVER exists in public/ or dist/
  for (const checkPath of [
    path.join(PUBLIC_DIR, 'code_aff.xlsx'),
    path.join(DIST_DIR, 'code_aff.xlsx'),
  ]) {
    if (await exists(checkPath)) {
      violations.push({
        file: path.relative(ROOT_DIR, checkPath),
        count: 1,
        pattern: 'leak:code_aff.xlsx-exposed',
      });
    }
  }

  // Layer 4B: Ensure dropped 8 locale directories do not exist in dist/
  for (const loc of DROPPED_LOCALES) {
    const locDir = path.join(DIST_DIR, loc);
    if (await exists(locDir)) {
      violations.push({
        file: `dist/${loc}/`,
        count: 1,
        pattern: `scope:dropped-locale-${loc}`,
      });
    }
  }

  // Scan all built files in dist/
  const allFiles = await walk(DIST_DIR);
  const scannedFiles = allFiles.filter((f) => TARGET_EXTS.has(path.extname(f).toLowerCase()));

  for (const file of scannedFiles) {
    const content = await fs.readFile(file, 'utf-8');
    for (const { label, re } of FORBIDDEN_PATTERNS) {
      const matches = content.match(new RegExp(re.source, re.flags.includes('i') ? 'gi' : 'g'));
      if (matches && matches.length > 0) {
        violations.push({
          file: path.relative(DIST_DIR, file),
          count: matches.length,
          pattern: label,
        });
      }
    }
  }

  if (violations.length > 0) {
    console.error(`[FAIL] RebateLab v2 4-Layer Build Gate failed (${violations.length} violation(s)):`);
    for (const v of violations.slice(0, 40)) {
      console.error(`  - ${v.file} (${v.count}x ${v.pattern})`);
    }
    if (violations.length > 40) {
      console.error(`  ... and ${violations.length - 40} more violation(s).`);
    }
    process.exit(1);
  }

  console.log(
    `[PASS] RebateLab v2 4-Layer Build Gate passed: 0 placeholders, 0 internal leaks, 0 removed brokers/locales across ${scannedFiles.length} built files.`
  );
}

main().catch((err) => {
  console.error('[ERROR] verify-zero-placeholders failed:', err);
  process.exit(1);
});
