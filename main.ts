import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const joiningLine =
  "Join us if you want hard problems, clean handoffs, and credit for verified work—not another prompt asking you to summarize it";
const outputPath = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${joiningLine}\n`, "utf8");
console.log(joiningLine);
