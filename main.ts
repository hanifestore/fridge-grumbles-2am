// What the Fridge Grumbles at 2 AM
// One scene: the door swings open in the dark and the fridge takes
// stock. Canonical shredded-cheese/raccoon motif, but the complaint
// reverses at the end: the salad gets shut in like it caused this,
// while the person with cheese on their chin walks away innocent.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const hour = "2 AM";
const snack = "shredded cheese";
const simile = "a raccoon with a mortgage";
const victim = "the salad";

const beats = [
  `You open me at ${hour}, eat ${snack} like ${simile},`,
  `then shut me on ${victim} like it's the one with a problem.`,
];
const line = beats.join(" ");

if (line.length < 1 || line.length > 139) {
  throw new Error(`entry must be 1-139 characters, got ${line.length}`);
}

const outDir = existsSync("/output") ? "/output" : ".";
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
