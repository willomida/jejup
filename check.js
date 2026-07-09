const fs = require("fs");
const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
console.log("inline script blocks:", scripts.length);
const vm = require("vm");
let ok = true;
scripts.forEach((s, i) => {
  try { new vm.Script(s, { filename: "inline-"+i+".js" }); console.log("block "+i+": OK ("+s.length+" chars)"); }
  catch (e) { ok = false; console.log("block "+i+": SYNTAX ERROR -> "+e.message); }
});
process.exit(ok ? 0 : 1);
