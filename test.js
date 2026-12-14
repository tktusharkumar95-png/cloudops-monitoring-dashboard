const fs = require("node:fs");
const assert = require("node:assert");

assert.ok(fs.existsSync("index.html"), "index.html must exist");
assert.ok(fs.existsSync("src/app.js"), "application JavaScript must exist");
assert.ok(fs.existsSync("src/style.css"), "application stylesheet must exist");

const html = fs.readFileSync("index.html", "utf8");
assert.ok(html.includes("Infrastructure overview"), "dashboard title must be present");
assert.ok(html.includes("/src/app.js"), "application script must be linked");

console.log("All basic project checks passed.");
