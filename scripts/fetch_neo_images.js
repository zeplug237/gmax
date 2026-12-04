const https = require('https');

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(fetchUrl(res.headers.location));
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', reject);
  });
}

(async () => {
  try {
    const res = await fetchUrl('https://www.apple.com/newsroom/2026/03/say-hello-to-macbook-neo/');
    console.log('Status:', res.status);
    const matches = res.data.match(/https:\/\/[^"']+\.(?:jpg|png|webp)/gi) || [];
    console.log('Found images:', matches.filter(m => m.includes('macbook-neo') || m.includes('newsroom')).slice(0, 10));
  } catch (e) {
    console.error(e);
  }
})();
