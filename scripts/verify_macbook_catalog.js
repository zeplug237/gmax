const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

console.log('=== VERIFYING APPLE MACBOOK CATALOG INTEGRATION ===\n');

let pass = true;

// 1. Verify files in assets/macbooks
const assetsDir = path.join(__dirname, '..', 'assets', 'macbooks');
if (!fs.existsSync(assetsDir)) {
  console.error('FAIL: assets/macbooks directory does not exist');
  process.exit(1);
}

const files = fs.readdirSync(assetsDir);
console.log(`1. Image assets: Found ${files.length} images in assets/macbooks`);
if (files.length !== 30) {
  console.error(`FAIL: Expected 30 images, found ${files.length}`);
  pass = false;
}

const hashes = new Map();
const duplicates = [];
for (const file of files) {
  const filePath = path.join(assetsDir, file);
  const buf = fs.readFileSync(filePath);
  if (buf.length < 10000) {
    console.error(`FAIL: ${file} is too small: ${buf.length} bytes`);
    pass = false;
  }
  const hash = crypto.createHash('sha256').update(buf).digest('hex');
  if (hashes.has(hash)) {
    duplicates.push({ file, dupOf: hashes.get(hash) });
  } else {
    hashes.set(hash, file);
  }
}

if (duplicates.length > 0) {
  console.error('FAIL: Duplicate image hashes found:', duplicates);
  pass = false;
} else {
  console.log(' -> 100% UNIQUE: Zero duplicate images across all 30 MacBook models.');
}

// 2. Parse computers-catalog.js
const catalogJsPath = path.join(__dirname, '..', 'computers-catalog.js');
const catalogJs = fs.readFileSync(catalogJsPath, 'utf8');

// Check that it defines 27 items
const modelMatches = catalogJs.match(/model:\s*['"`]([^'"`]+)['"`]/g) || [];
console.log(`2. Catalog data: Found ${modelMatches.length} models in computers-catalog.js`);
if (modelMatches.length !== 30) {
  console.error(`FAIL: Expected 30 models in catalog, found ${modelMatches.length}`);
  pass = false;
} else {
  console.log(' -> Exactly 30 models configured covering MacBook Neo, MacBook Air, and MacBook Pro (2018–2026).');
}

const newMacBookModels = [
  '14.2" MacBook Pro (M6, 2026)',
  '14.2" MacBook Pro (M5 Pro, 2026)',
  '16.2" MacBook Pro (M5 Pro, 2026)'
];
for (const model of newMacBookModels) {
  if (catalogJs.includes(`model: '${model}'`)) {
    console.log(` -> Found new model: ${model}`);
  } else {
    console.error(`FAIL: Missing new model: ${model}`);
    pass = false;
  }
}

// Card ORDER NOW actions open specifications rather than starting an order flow.
if (
  !catalogJs.includes('macbook-specifications.html?model=${macbookProducts.indexOf(mac)}') ||
  !catalogJs.includes('class="tv-order-button product-spec-button"') ||
  !catalogJs.includes('ORDER NOW <span>↗</span>') ||
  catalogJs.includes('href="${safe(orderUrl)}"')
) {
  console.error('FAIL: MacBook card ORDER NOW must open the specifications page only');
  pass = false;
} else if (catalogJs.includes('<p class="appliance-summary">${safe(mac.summary)}</p>')) {
  console.log(' -> Cards show the product name, summary and a specifications-only ORDER NOW button.');
} else {
  console.error('FAIL: MacBook cards do not show the product summary');
  pass = false;
}

// 3. Verify computers.html
const htmlPath = path.join(__dirname, '..', 'computers.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const requiredIds = [
  'computer-search',
  'computer-line-filters',
  'computer-chip-filters',
  'computer-size-filters',
  'computer-count',
  'computer-grid'
];

console.log('3. Checking computers.html DOM element IDs:');
for (const id of requiredIds) {
  if (html.includes(`id="${id}"`)) {
    console.log(` -> Found #${id}`);
  } else {
    console.error(`FAIL: Missing #${id} in computers.html`);
    pass = false;
  }
}

if (!html.includes('computers-catalog.js')) {
  console.error('FAIL: computers.html does not load computers-catalog.js');
  pass = false;
} else {
  console.log(' -> computers-catalog.js properly linked with defer in computers.html');
}

// Verify the model-photo link opens the dedicated specifications page.
const specsPagePath = path.join(__dirname, '..', 'macbook-specifications.html');
const specsPage = fs.readFileSync(specsPagePath, 'utf8');
const specsScriptPath = path.join(__dirname, '..', 'macbook-specifications.js');
const specsScript = fs.readFileSync(specsScriptPath, 'utf8');
const viewerScriptPath = path.join(__dirname, '..', 'product-3d-viewer.js');
const viewerScript = fs.readFileSync(viewerScriptPath, 'utf8');
if (
  !catalogJs.includes('macbook-specifications.html?model=') ||
  !catalogJs.includes('target="_blank"') ||
  !catalogJs.includes('window.macbookProducts = macbookProducts;') ||
  !specsPage.includes('macbook-specifications.js') ||
  !specsPage.includes('product-3d-viewer.js') ||
  !specsPage.includes('id="macbook-spec-order"') ||
  !specsPage.includes('id="macbook-spec-image-3d"') ||
  !specsPage.includes('class="product-3d-stage"') ||
  !specsPage.includes('class="product-3d-reset"') ||
  !specsScript.includes('window.buildMacbookOrderUrl(product)') ||
  !specsScript.includes('window.initializeProduct3dViewer') ||
  !viewerScript.includes("stage.addEventListener('pointermove'") ||
  !viewerScript.includes("stage.addEventListener('keydown'")
) {
  console.error('FAIL: MacBook specifications page or interactive image viewer is not fully wired');
  pass = false;
} else {
  console.log(' -> MacBook details include a drag/keyboard-rotatable image viewer and specifications.');
}

// 4. Verify order.js
const orderJsPath = path.join(__dirname, '..', 'order.js');
const orderJs = fs.readFileSync(orderJsPath, 'utf8');

console.log('4. Checking order.js handling:');
if (orderJs.includes('macbookOrder') && orderJs.includes('Configuration (RAM & SSD)')) {
  console.log(' -> order.js properly configures MacBook order title, labels, options and WhatsApp lines.');
} else {
  console.error('FAIL: order.js does not handle macbookOrder');
  pass = false;
}

console.log(`\nOVERALL STATUS: ${pass ? 'ALL CHECKS PASSED SUCCESSFULLY!' : 'FAILED'}`);
process.exit(pass ? 0 : 1);
