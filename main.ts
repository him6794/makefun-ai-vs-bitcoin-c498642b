import { writeFileSync, mkdirSync } from 'node:fs';

const LINE =
  "Bitcoin beats AI stocks over the next 12 months: AI capex already bought the future, but Bitcoin's 21 million cap can't be printed — when liquidity tightens, scarcity reprices before earnings do.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
