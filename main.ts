import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const f = readdirSync("/input")[0];
let t = readFileSync("/input/" + f, "utf8");
// ASCII letters flip case; digits, punctuation, whitespace and
// non-ASCII letters never match [a-zA-Z], so they pass through.
t = t.replace(/[a-zA-Z]/g, (c) =>
  c <= "Z" ? c.toLowerCase() : c.toUpperCase(),
);
// Guarantee the single trailing newline, without deleting any
// empty lines the input itself ends with.
if (!t.endsWith("\n")) t += "\n";
writeFileSync("/output/" + f.replace(/\.in$/, ".out"), t);
