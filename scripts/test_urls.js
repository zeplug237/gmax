const fs = require('fs');
const path = require('path');

const candidates = {
  'macbook-air-13-m4-2025': [
    'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-air-13-inch-m4.png',
    'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-air-13-inch-m3-2024.png',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565839_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565840_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565844_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565843_sd.jpg',
    'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-202402?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1708367688034'
  ],
  'macbook-pro-15-2019': [
    'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-pro-15-inch-2019.png',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6289/6289644_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6289/6289643_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5430/5430541_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5430/5430537_sd.jpg',
    'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp15touch-space-select-201905?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1557960350419'
  ],
  'macbook-pro-16-m4-2024': [
    'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-pro-16-inch-m4-pro-max.png',
    'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-pro-16-inch-nov-2024.png',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602738_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602736_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602744_sd.jpg',
    'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-select-202410?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1728916305541',
    'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-silver-select-202410?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1728916305541'
  ]
};

async function testAll() {
  for (const [id, urls] of Object.entries(candidates)) {
    console.log(`\nTesting for ${id}:`);
    for (const url of urls) {
      try {
        const resp = await fetch(url, {
          method: 'GET',
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
          signal: AbortSignal.timeout(5000)
        });
        if (resp.ok) {
          const buf = Buffer.from(await resp.arrayBuffer());
          console.log(`  [OK ${resp.status}] ${url} (${(buf.length / 1024).toFixed(1)} KB)`);
          const dest = path.join(__dirname, '..', 'assets', 'macbooks', `${id}.jpg`);
          fs.writeFileSync(dest, buf);
          console.log(`  Saved to ${dest}!`);
          break;
        } else {
          console.log(`  [FAIL ${resp.status}] ${url}`);
        }
      } catch (err) {
        console.log(`  [ERR ${err.message}] ${url}`);
      }
    }
  }
}

testAll();
