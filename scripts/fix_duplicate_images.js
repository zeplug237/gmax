const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const targets = [
  {
    id: 'macbook-neo-13-2026',
    candidates: [
      'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-neo-13-inch-a18-pro.png',
      'https://www.apple.com/v/macbook-neo/c/images/meta/macbook_neo__f2p1f7yafjyy_og.png',
      'https://www.apple.com/v/macbook-neo/a/images/overview/closer-look/all_colors__d6n5j330dseq_large.jpg'
    ]
  },
  {
    id: 'macbook-air-13-m4-2025',
    candidates: [
      'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-air-13-m4.png',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565840_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565839_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565844_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-15-2019',
    candidates: [
      'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-pro-15-inch-2019.png',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6289/6289644_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6289/6289643_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5430/5430541_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-16-m4-2024',
    candidates: [
      'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/macbook-pro-16-inch-nov-2024.png',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602739_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602738_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602736_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602744_sd.jpg'
    ]
  }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(download(res.headers.location, dest));
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      const ws = fs.createWriteStream(dest);
      res.pipe(ws);
      ws.on('finish', () => {
        ws.close(() => {
          const sz = fs.statSync(dest).size;
          if (sz < 1000) {
            fs.unlinkSync(dest);
            reject(new Error(`Too small: ${sz} bytes`));
          } else {
            resolve({ size: sz });
          }
        });
      });
      ws.on('error', reject);
    }).on('error', reject);
  });
}

(async () => {
  const dir = path.join(__dirname, '..', 'assets', 'macbooks');
  for (const t of targets) {
    const ext = '.jpg';
    const dest = path.join(dir, `${t.id}${ext}`);
    console.log(`Checking ${t.id}...`);
    for (const url of t.candidates) {
      try {
        const r = await download(url, dest);
        console.log(` -> SUCCESS from ${url} (${(r.size / 1024).toFixed(1)} KB)`);
        break;
      } catch (e) {
        console.log(` -> FAIL ${url}: ${e.message}`);
      }
    }
  }
})();
