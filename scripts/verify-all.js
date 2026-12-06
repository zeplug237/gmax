const fs = require('fs');
const path = require('path');

let verificationFailed = false;

console.log('=== VERIFYING GMAX CENTER CMR HOME & LIVING CATALOG ===\n');

// 1. Read home-living-catalog.js
const catalogJsPath = path.resolve(__dirname, '../home-living-catalog.js');
const catalogCode = fs.readFileSync(catalogJsPath, 'utf8');

// Simple regex extraction of photos and models
const photoMatches = [...catalogCode.matchAll(/photo:\s*'(.*?)'/g)].map(m => m[1]);
const fallbackMatches = [...catalogCode.matchAll(/fallbackPhoto:\s*'(.*?)'/g)].map(m => m[1]);
const dimensionsMatches = [...catalogCode.matchAll(/dimensions:\s*'(.*?)'/g)].map(m => m[1]);

console.log(`Total photo paths referenced in catalog: ${photoMatches.length}`);
console.log(`Total dimensions specs in living room: ${dimensionsMatches.length}`);
if (fallbackMatches.length) {
  console.error(`[FAIL] Found ${fallbackMatches.length} external fallback photo references.`);
  verificationFailed = true;
}

let missingPhotos = 0;
for (const p of photoMatches) {
  const fullPath = path.resolve(__dirname, '..', p);
  if (!fs.existsSync(fullPath)) {
    console.error(`[MISSING PHOTO] ${p}`);
    missingPhotos++;
  } else {
    const stat = fs.statSync(fullPath);
    if (stat.size === 0) {
      console.error(`[EMPTY PHOTO] ${p}`);
      missingPhotos++;
    }
  }
}

if (missingPhotos === 0) {
  console.log(`[PASS] All ${photoMatches.length} product photos exist on disk with valid file size!`);
} else {
  console.error(`[FAIL] ${missingPhotos} photos are missing or empty.`);
  verificationFailed = true;
}

// 2. Read household-appliances.html and verify required element IDs
const htmlPath = path.resolve(__dirname, '../household-appliances.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const requiredIds = [
  'home-appliances',
  'appliance-search',
  'appliance-category-filters',
  'appliance-brand-filters',
  'appliance-result-count',
  'appliance-grid',
  'living-room-catalog',
  'living-search',
  'living-category-filters',
  'living-result-count',
  'living-grid'
];

let missingIds = 0;
for (const id of requiredIds) {
  if (!html.includes(`id="${id}"`)) {
    console.error(`[MISSING ID] HTML element with id="${id}" not found!`);
    missingIds++;
  }
}

if (missingIds === 0) {
  console.log(`[PASS] All ${requiredIds.length} critical DOM element IDs are present in household-appliances.html!`);
} else {
  console.error(`[FAIL] ${missingIds} DOM element IDs are missing.`);
  verificationFailed = true;
}

// 3. Verify order.js handles living room orders and dimensions
const orderJsPath = path.resolve(__dirname, '../order.js');
const orderCode = fs.readFileSync(orderJsPath, 'utf8');
if (orderCode.includes('living-room') && orderCode.includes('dimensions')) {
  console.log('[PASS] order.js supports living-room kind and dimensions parameters for WhatsApp dispatch!');
} else {
  console.error('[FAIL] order.js does not handle living-room orders and dimensions.');
  verificationFailed = true;
}

// 4. Verify style.css includes living room styles and jump bar
const cssPath = path.resolve(__dirname, '../style.css');
const css = fs.readFileSync(cssPath, 'utf8');
if (css.includes('.living-dimensions-pill') && css.includes('.catalog-jump-bar')) {
  console.log('[PASS] style.css contains living-dimensions-pill and catalog-jump-bar styles!');
} else {
  console.error('[FAIL] style.css missing living room custom styles.');
  verificationFailed = true;
}

console.log('\n=== VERIFICATION COMPLETE ===');
if (verificationFailed) process.exitCode = 1;
