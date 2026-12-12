#!/usr/bin/env node
/**
 * Build-time Zero-Placeholder Gate
 * --------------------------------
 * Scans every generated file in dist/ (HTML, JSON-LD, XML, TXT) and FAILS
 * the build with exit code 1 if any `[TO CONFIRM]` placeholder remains.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const TARGET_EXTS = new Set(['.html', '.xml', '.txt', '.json']);
const FORBIDDEN_PATTERNS = [/\[TO CONFIRM\]/i];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (TARGET_EXTS.has(path.extname(e.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

async function main() {
  const files = await walk(DIST_DIR);
  const violations = [];

  for (const file of files) {
    const content = await fs.readFile(file, 'utf-8');
    for (const re of FORBIDDEN_PATTERNS) {
      const matches = content.match(new RegExp(re.source, 'gi'));
      if (matches && matches.length > 0) {
        violations.push({
          file: path.relative(DIST_DIR, file),
          count: matches.length,
          pattern: re.source,
        });
      }
    }
  }

  if (violations.length > 0) {
    console.error(`[FAIL] Zero-placeholder gate failed! Found forbidden placeholders in ${violations.length} file(s):`);
    for (const v of violations.slice(0, 30)) {
      console.error(`  - dist/${v.file} (${v.count}x ${v.pattern})`);
    }
    if (violations.length > 30) {
      console.error(`  ... and ${violations.length - 30} more file(s).`);
    }
    process.exit(1);
  }

  console.log(`[PASS] Zero-placeholder gate passed: 0 [TO CONFIRM] occurrences across ${files.length} built files in dist/.`);
}

main().catch((err) => {
  console.error('[ERROR] verify-zero-placeholders failed:', err);
  process.exit(1);
});
