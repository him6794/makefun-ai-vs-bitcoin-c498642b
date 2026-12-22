import { writeFileSync, mkdirSync } from 'node:fs';

// AI Stocks or Bitcoin: one sharp line, 180 characters or fewer.
const LINE =
  "AI stocks beat Bitcoin over the next 12 months: datacenters compound earnings every quarter, while Bitcoin's fixed supply just waits for a story — cash flow beats scarcity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
