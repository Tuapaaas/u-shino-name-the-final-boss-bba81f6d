// Entry for make.fun bounty: u-shino-name-the-final-boss-bba81f6d
// Writes ONE original final-boss name to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const FINAL_BOSS_NAME = "The Quiet End";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FINAL_BOSS_NAME + "\n", "utf8");
