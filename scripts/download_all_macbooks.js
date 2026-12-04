const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const macbooks = [
  {
    id: 'macbook-neo-13-2026',
    urls: [
      'https://www.apple.com/newsroom/images/2026/03/apple-introduces-macbook-neo/article/Apple-MacBook-Neo-hero-260304_big.jpg.large.jpg',
      'https://www.apple.com/v/macbook-neo/a/images/overview/hero/hero_hardware__b05szr6hglme_large.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565863_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-13-2018',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5998/5998800_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489840_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-13-2019',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6366/6366560_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6366/6366562_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-13-2020-intel',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6366/6366563_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6366/6366561_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-13-m1-2020',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489687_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6567/6567139_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-13-m2-2022',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6509/6509650_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6509/6509651_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-15-m2-2023',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6534/6534606_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6534/6534640_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-13-m3-2024',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565863_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565837_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-15-m3-2024',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565842_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565845_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-13-m4-2025',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565838_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565840_sd.jpg'
    ]
  },
  {
    id: 'macbook-air-15-m4-2025',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565846_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6565/6565847_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-13-2018',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489840_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5430/5430538_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-15-2018',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5430/5430556_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5998/5998700_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-13-2019',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489836_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6366/6366567_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-15-2019',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6366/6366568_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6289/6289644_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-16-2019-intel',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6471/6471145_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6366/6366564_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-13-2020-intel',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6366/6366565_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489837_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-13-m1-2020',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6489/6489696_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6418/6418601_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-14-m1-2021',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6544/6544232_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6450/6450853_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-16-m1-2021',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572631_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6450/6450858_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-13-m2-2022',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6509/6509654_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6509/6509652_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-14-m2-2023',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6455/6455369_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6534/6534608_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-16-m2-2023',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6550/6550202_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6534/6534614_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-14-m3-2023',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6568/6568121_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6567/6567948_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-16-m3-2023',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6568/6568113_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6567/6567954_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-14-m4-2024',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602741_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602745_sd.jpg'
    ]
  },
  {
    id: 'macbook-pro-16-m4-2024',
    urls: [
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602735_sd.jpg',
      'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6602/6602739_sd.jpg'
    ]
  }
];

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    const req = mod.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(downloadFile(res.headers.location, dest));
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      const stream = fs.createWriteStream(dest);
      res.pipe(stream);
      stream.on('finish', () => {
        stream.close(() => {
          const stats = fs.statSync(dest);
          if (stats.size < 1000) {
            fs.unlinkSync(dest);
            reject(new Error(`File too small: ${stats.size} bytes`));
          } else {
            resolve({ size: stats.size });
          }
        });
      });
      stream.on('error', reject);
    });
    req.on('error', reject);
    req.setTimeout(15000, () => {
      req.destroy();
      reject(new Error(`Timeout fetching ${url}`));
    });
  });
}

(async () => {
  const destDir = path.join(__dirname, '..', 'assets', 'macbooks');
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

  console.log(`Starting download for ${macbooks.length} MacBook models...`);
  const results = [];

  for (const item of macbooks) {
    const dest = path.join(destDir, `${item.id}.jpg`);
    let downloaded = false;
    let successfulUrl = null;

    for (const url of item.urls) {
      try {
        const res = await downloadFile(url, dest);
        console.log(`[SUCCESS] ${item.id} -> ${(res.size / 1024).toFixed(1)} KB from ${url}`);
        downloaded = true;
        successfulUrl = url;
        break;
      } catch (err) {
        console.log(`[FAIL] ${item.id} from ${url} : ${err.message}`);
      }
    }

    results.push({
      id: item.id,
      success: downloaded,
      url: successfulUrl
    });
  }

  const failed = results.filter(r => !r.success);
  console.log('\n--- Summary ---');
  console.log(`Total: ${macbooks.length}, Succeeded: ${results.length - failed.length}, Failed: ${failed.length}`);
  if (failed.length > 0) {
    console.log('Failed IDs:', failed.map(f => f.id).join(', '));
  }
})();
