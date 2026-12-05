import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  'My AI has read the entire internet and still asks me to clarify "that thing from earlier."';
const OUTPUT_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY_TEXT, "utf8");
