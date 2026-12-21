/* test-node.js — the entry point a checker looks for.
 *
 * `npm test` is `node --test tests/`, which prints TAP (`# pass 37`) and not the
 * `N/M assertions passed` shape the rest of the fleet uses. This runs it, reads TAP and prints the
 * total in the fleet's own shape, which is what makes the number in the README checkable.
 */
"use strict";
const { spawnSync } = require("child_process");
const path = require("path");

const run = spawnSync(process.execPath, ["--test", path.join(__dirname, "tests")], { encoding: "utf8", timeout: 300000 });
const out = String(run.stdout || "") + String(run.stderr || "");
const p = /^# pass (\d+)$/m.exec(out);
const f = /^# fail (\d+)$/m.exec(out);
const passed = p ? Number(p[1]) : 0;
const failed = f ? Number(f[1]) : 0;
if (!p) console.error(out.trim().split("\n").slice(-3).join("\n"));
console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(run.status === 0 && failed === 0 && p ? 0 : 1);
