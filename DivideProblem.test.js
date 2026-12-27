// Minimum versions: ECMAScript 5 (ES5), Node.js 0.12
var Constants = require('./Constants.js');
var Helpers = require('./Helpers.js')

var assert = require("assert");
var execFileSync = require("child_process").execFileSync;
var path = require("path");

var script = path.join(__dirname, "DivideProblem.js");
var lines = execFileSync(process.execPath, [script], { encoding: "utf8" })
  .trim()
  .split("\n");

assert.strictEqual(lines.length, 100);
// With the current (27 Dec 2026) implementation,
// all results of the function are trimmed:
assert.strictEqual(lines[0], "1" + Helpers.trimEnd(Constants.MSG_NON_DIV));
assert.strictEqual(lines[2], "First");
assert.strictEqual(lines[4], "Second");
assert.strictEqual(lines[14], "First Second");

console.log("All tests passed");
