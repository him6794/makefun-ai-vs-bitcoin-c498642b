import { writeFileSync, mkdirSync } from 'node:fs';

const LINE =
  "Bitcoin beats AI stocks over the next 12 months: AI capex has bought the future, but Bitcoin's 21 million cap can't be printed — scarcity reprices first when liquidity tightens.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
