const fs = require('fs');
const path = require('path');

console.log('=== VERIFYING GMAX CENTER CMR SMART TVS CATALOG ===\n');
const originalConsoleError = console.error;
console.error = (...args) => {
  process.exitCode = 1;
  originalConsoleError(...args);
};

// 1. Read smart-tvs-catalog.js
const tvJsPath = path.resolve(__dirname, '../smart-tvs-catalog.js');
const tvJs = fs.readFileSync(tvJsPath, 'utf8');

// The catalog data is a JSON array embedded in the script.
const dataMatch = tvJs.match(/const tvProducts = (\[[\s\S]*?\n\s*\]);/);
if (!dataMatch) {
  console.error('[FAIL] Could not read the TV catalog data.');
  process.exit(1);
}
const tvProducts = JSON.parse(dataMatch[1]);
const photoMatches = tvProducts.map(tv => tv.photo);
console.log(`Total TV models: ${tvProducts.length}`);

let missingPhotos = 0;
for (const p of photoMatches) {
  const full = path.resolve(__dirname, '..', p);
  if (!fs.existsSync(full)) {
    console.error(`[MISSING PHOTO] ${p}`);
    missingPhotos++;
  } else {
    const stat = fs.statSync(full);
    if (stat.size === 0) {
      console.error(`[EMPTY PHOTO] ${p}`);
      missingPhotos++;
    }
  }
}

if (missingPhotos === 0) {
  console.log(`[PASS] All ${photoMatches.length} TV product images exist on disk with valid file size!`);
} else {
  console.error(`[FAIL] ${missingPhotos} photos missing or empty.`);
}

// 2. Verify brands and series requirements
const brandsRequired = ['Samsung', 'LG', 'TCL', 'Hisense'];
brandsRequired.forEach(b => {
  if (!tvProducts.some(tv => tv.brand === b)) {
    console.error(`[FAIL] Brand missing: ${b}`);
  } else {
    console.log(`[PASS] Brand verified: ${b}`);
  }
});

const seriesRequired = [
  // Samsung
  { brand: 'Samsung', series: 'CRYSTAL' },
  { brand: 'Samsung', series: 'OLED' },
  { brand: 'Samsung', series: 'QLED' },
  { brand: 'Samsung', series: 'Neo QLED' },
  // LG
  { brand: 'LG', series: 'LG UHD AI ThinQ' },
  { brand: 'LG', series: 'OLED' },
  { brand: 'LG', series: 'QNED' },
  // TCL
  { brand: 'TCL', series: 'GOOGLE TV' },
  { brand: 'TCL', series: 'QLED' },
  // Hisense
  { brand: 'Hisense', series: 'VIDAA' },
  { brand: 'Hisense', series: 'GOOGLE' },
  { brand: 'Hisense', series: 'QLED' },
  { brand: 'Hisense', series: 'ULED' },
  { brand: 'Hisense', series: 'MINI LED' }
];

seriesRequired.forEach(s => {
  if (!tvProducts.some(tv => tv.brand === s.brand && tv.series === s.series)) {
    console.error(`[FAIL] Series missing: ${s.brand} -> ${s.series}`);
  } else {
    console.log(`[PASS] Series verified: ${s.brand} -> ${s.series}`);
  }
});

// 3. Verify screen sizes range up to 100" and 115"
if (['50"', '98"', '100"', '115"'].every(size => tvProducts.some(tv => tv.size === size))) {
  console.log('[PASS] Screen sizes range from 50" up to 100" and 115"!');
} else {
  console.error('[FAIL] Screen size ranges missing.');
}

// 4. Verify photos open full specifications and ordering is on the details page.
if (tvJs.includes('product-specifications.html?kind=tv&id=') &&
    tvJs.includes('class="tv-order-button product-spec-button"') &&
    tvJs.includes('ORDER NOW <span>↗</span>') &&
    !tvJs.includes('order.html?kind=tv') &&
    !tvJs.includes('Manufacturer / catalog reference')) {
  console.log('[PASS] TV cards show a photo link, name, summary and specifications-only ORDER NOW button.');
} else {
  console.error('[FAIL] TV product cards do not follow the photo-to-details flow.');
}

// 5. Verify HTML element IDs
const htmlPath = path.resolve(__dirname, '../smart-tvs.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const expectedIds = ['smart-tv-catalog', 'tv-search', 'tv-brand-filters', 'tv-series-filters', 'tv-size-filters', 'tv-count', 'tv-grid'];
expectedIds.forEach(id => {
  if (!html.includes(`id="${id}"`)) {
    console.error(`[FAIL] HTML missing element ID: ${id}`);
  } else {
    console.log(`[PASS] HTML element ID verified: ${id}`);
  }
});

// 6. Verify order.js handles tvOrder
const orderJs = fs.readFileSync(path.resolve(__dirname, '../order.js'), 'utf8');
if (orderJs.includes('tvOrder') && orderJs.includes('kind === \'tv\'')) {
  console.log('[PASS] order.js handles kind=tv and pre-fills TV details for WhatsApp dispatch!');
} else {
  console.error('[FAIL] order.js missing tvOrder handler.');
}

console.log('\n=== ALL SMART TV VERIFICATIONS COMPLETE ===');
