const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'assets', 'macbooks');
const files = fs.readdirSync(dir);

console.log(`Checking ${files.length} images in assets/macbooks:`);
let allValid = true;

for (const f of files) {
  const p = path.join(dir, f);
  const st = fs.statSync(p);
  const kb = (st.size / 1024).toFixed(1);
  if (st.size < 10000) {
    console.log(`[WARN - SMALL] ${f} : ${kb} KB`);
    allValid = false;
  } else {
    console.log(`[VALID] ${f.padEnd(30)} : ${kb.padStart(6)} KB`);
  }
}

console.log(`\nAll files > 10KB: ${allValid}`);
if (!allValid) process.exitCode = 1;
