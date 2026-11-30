import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line — make.fun bounty u-plucky-marten-98-one-funny-line-d685b47a
// The line: a meal-prep disaster where the smoke alarm gets seasoned instead
// of the food. Setup (meal-prep) -> payoff (dinner tastes like regret and
// beeping). Written as a single line, no trailing newline, so the file is
// byte-identical to the line itself.
const LINE =
  "I tried to meal-prep and accidentally seasoned the smoke alarm — dinner now tastes like regret and beeping.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line is ${chars} chars, gate needs 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
