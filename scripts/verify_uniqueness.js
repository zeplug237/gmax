const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const dir = path.join(__dirname, '..', 'assets', 'macbooks');
const files = fs.readdirSync(dir);
console.log(`Found ${files.length} files in assets/macbooks`);

const hashes = new Map();
const duplicates = [];

for (const file of files) {
  const filePath = path.join(dir, file);
  const buf = fs.readFileSync(filePath);
  const hash = crypto.createHash('sha256').update(buf).digest('hex');
  if (hashes.has(hash)) {
    duplicates.push({ file, duplicateOf: hashes.get(hash), hash });
  } else {
    hashes.set(hash, file);
  }
}

if (duplicates.length > 0) {
  console.log('DUPLICATE IMAGES DETECTED:');
  console.log(JSON.stringify(duplicates, null, 2));
  process.exitCode = 1;
} else {
  console.log('ALL IMAGES ARE 100% UNIQUE!');
}
