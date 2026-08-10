/**
 * Tiny data-driven runner — not trying to replace Playwright.
 * Loads JSON/YAML cases, runs HTTP checks, prints a compact summary.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const CaseSchema = z.object({
  id: z.string(),
  suite: z.string().default('regression'),
  method: z.enum(['GET', 'POST', 'PUT', 'DELETE']).default('GET'),
  path: z.string(),
  expectStatus: z.number().default(200),
  expectBodyIncludes: z.string().optional(),
  jsonBody: z.record(z.any()).optional(),
});

function parseArgs(argv) {
  const out = { suite: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--suite') out.suite = argv[++i];
  }
  return out;
}

function loadCases() {
  const dataDir = path.join(root, 'framework', 'data');
  const files = fs.readdirSync(dataDir).filter((f) => /\.(json|ya?ml)$/i.test(f));
  const cases = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dataDir, file), 'utf8');
    const parsed = file.endsWith('.json') ? JSON.parse(raw) : yaml.load(raw);
    const list = Array.isArray(parsed) ? parsed : parsed.cases;
    for (const item of list) {
      cases.push(CaseSchema.parse(item));
    }
  }
  return cases;
}

async function runCase(baseUrl, c) {
  const res = await fetch(`${baseUrl}${c.path}`, {
    method: c.method,
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: c.jsonBody ? JSON.stringify(c.jsonBody) : undefined,
  });
  const text = await res.text();
  const errors = [];
  if (res.status !== c.expectStatus) {
    errors.push(`status ${res.status} != ${c.expectStatus}`);
  }
  if (c.expectBodyIncludes && !text.includes(c.expectBodyIncludes)) {
    errors.push(`body missing "${c.expectBodyIncludes}"`);
  }
  return errors;
}

const { suite } = parseArgs(process.argv.slice(2));
const baseUrl = process.env.API_URL ?? 'http://localhost:4000';
let cases = loadCases();
if (suite) cases = cases.filter((c) => c.suite === suite);

let failed = 0;
for (const c of cases) {
  const errors = await runCase(baseUrl, c);
  if (errors.length) {
    failed += 1;
    console.log(`FAIL ${c.id}: ${errors.join('; ')}`);
  } else {
    console.log(`PASS ${c.id}`);
  }
}

console.log(`\n${cases.length - failed}/${cases.length} passed`);
process.exit(failed ? 1 : 0);
