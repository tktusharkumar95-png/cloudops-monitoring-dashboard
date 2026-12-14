const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const output = path.join(root, "dist");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(path.join(output, "src"), { recursive: true });

for (const file of ["index.html"]) {
  fs.copyFileSync(path.join(root, file), path.join(output, file));
}
for (const file of ["app.js", "style.css"]) {
  fs.copyFileSync(path.join(root, "src", file), path.join(output, "src", file));
}
console.log("Build completed: static website is available in ./dist");
