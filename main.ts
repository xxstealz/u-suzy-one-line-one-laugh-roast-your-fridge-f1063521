// One Line, One Laugh: Roast Your Fridge
// Writes a single-line fridge roast to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, not only whitespace, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My fridge hums all night like it's gossiping about my midnight snacks, and honestly, it's not wrong.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
}

main();
