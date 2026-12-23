// What Your Empty Mug Texts You at 3 PM
// One line, max 160 characters: the mug finally says something.
import fs from "node:fs";
import path from "node:path";

const ENTRY =
  "hey. it's me. your mug. we've been through 3 meetings and 47 tabs together and i'm still empty. the kettle's right there. i can see it. i can SEE it.";

if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, over the 160 limit`);
}
// It has to read like a text FROM the mug: first person, names itself,
// and states the grievance (empty) out loud.
for (const required of ["mug", "empty", "i'm"]) {
  if (!ENTRY.toLowerCase().includes(required)) {
    throw new Error(`entry must mention "${required}"`);
  }
}
if (ENTRY[0] !== ENTRY[0].toLowerCase()) {
  throw new Error("a 3 PM text from a mug does not start with a capital");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY + "\n");

console.log(ENTRY);
console.log(`chars: ${ENTRY.length}/160`);
