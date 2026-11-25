#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'chemical_service_alloy_matrix.json'), 'utf8'));

export function listServices() {
  return DATA;
}

export function searchChemicalService(query, { minTempC = 0 } = {}) {
  const q = String(query || '').trim().toLowerCase();
  return DATA.filter((row) => {
    if (minTempC && row.max_temp_c < minTempC) return false;
    if (!q) return true;
    return Object.values(row).join(' ').toLowerCase().includes(q);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const [, , cmd, ...args] = process.argv;
  if (cmd === 'search') {
    const hits = searchChemicalService(args.join(' '));
    console.log(JSON.stringify({ count: hits.length, results: hits }, null, 2));
  } else {
    console.log('Usage: node alloy_selector.mjs search <chemical-or-alloy>');
  }
}
