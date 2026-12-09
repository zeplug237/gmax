const fs = require('node:fs');
const path = require('node:path');

const records = fs.readFileSync(path.join(__dirname, 'gallery-sources.jsonl'), 'utf8')
  .split(/\r?\n/).filter(Boolean).map(JSON.parse);
const requestedKinds = process.argv.find(arg => arg.startsWith('--kinds='))?.slice(8).split(',');
const titleFilterArg = process.argv.find(arg => arg.startsWith('--title-filter='))?.slice(15);
const requestedTitles = titleFilterArg ? new Set(JSON.parse(fs.readFileSync(path.resolve(titleFilterArg), 'utf8'))) : null;
const work = records.filter(record =>
  (!requestedKinds || requestedKinds.includes(record.kind)) &&
  (!requestedTitles || requestedTitles.has(`${record.kind}|${record.title}`))
);
const root = path.resolve(__dirname, '..');
const galleryRoot = path.join(root, 'assets', 'product-gallery');
const slug = value => value.toLowerCase().replace(/\+/g, ' plus ').normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
let activeDownloads = 0;
const downloadQueue = [];

async function fetchImage(url) {
  const imageOrigin = new URL(url).origin;
  const response = await fetch(url, { signal: AbortSignal.timeout(12000), headers: { 'User-Agent': 'Mozilla/5.0 GMAX-Catalog-ImageFetcher/1.0', 'Referer': `${imageOrigin}/`, 'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8' } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const type = (response.headers.get('content-type') || '').split(';')[0].toLowerCase();
  const extension = ({ 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/avif': '.avif' })[type];
  if (!extension) throw new Error(`Unsupported content type ${type}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 5000) throw new Error('Image response was too small');
  return { bytes, extension };
}

async function fetchImageLimited(url) {
  if (activeDownloads >= 20) await new Promise(resolve => downloadQueue.push(resolve));
  activeDownloads++;
  try {
    return await fetchImage(url);
  } finally {
    activeDownloads--;
    downloadQueue.shift()?.();
  }
}

async function run() {
  fs.mkdirSync(galleryRoot, { recursive: true });
  const result = await Promise.all(work.map(async (item, i) => {
    const folder = `${slug(item.kind)}-${slug(item.title)}`;
    const photos = [{ src: item.photo, label: 'Main product photo' }];
    const angles = await Promise.all(item.angles.map(async (url, j) => {
      try {
        const dir = path.join(galleryRoot, folder);
        fs.mkdirSync(dir, { recursive: true });
        const existing = fs.readdirSync(dir).find(file => file.startsWith(`angle-${String(j + 2).padStart(2, '0')}.`));
        if (existing) return { src: `assets/product-gallery/${folder}/${existing}`, label: `Product angle ${j + 2}`, slot: j };
        const { bytes, extension } = await fetchImageLimited(url);
        const name = `angle-${String(j + 2).padStart(2, '0')}${extension}`;
        fs.writeFileSync(path.join(dir, name), bytes);
        return { src: `assets/product-gallery/${folder}/${name}`, label: `Product angle ${j + 2}`, slot: j };
      } catch (error) {
        console.error(`Image failed: ${item.title} angle ${j + 2}: ${error.message}`);
        return null;
      }
    }));
    photos.push(...angles.filter(Boolean).sort((a, b) => a.slot - b.slot).map(({ src, label }) => ({ src, label })));
    if ((i + 1) % 10 === 0) console.log(`Processed ${i + 1}/${work.length} products`);
    return { kind: item.kind, title: item.title, photos };
  }));
  const galleryFile = path.join(root, 'product-galleries.js');
  const prior = fs.existsSync(galleryFile) ? fs.readFileSync(galleryFile, 'utf8') : '';
  const priorEntries = prior.match(/window\.GMAX_PRODUCT_GALLERIES = Object\.fromEntries\((.*)\.map\(item => \[item\.kind \+ "\|" \+ item\.title, item\.photos\]\)\);/s)?.[1];
  const merged = new Map();
  if (priorEntries) for (const item of JSON.parse(priorEntries)) merged.set(`${item.kind}|${item.title}`, item);
  for (const item of result) merged.set(`${item.kind}|${item.title}`, item);
  const galleryData = JSON.stringify([...merged.values()]);
  const galleryUi = `window.renderProductGallery = function(anchor, title, photos) {\n  if (!anchor || !Array.isArray(photos) || photos.length < 2) return;\n  const figure = document.createElement('figure'); figure.className = 'product-detail-gallery';\n  const view = document.createElement('div'); view.className = 'product-gallery-view';\n  const image = document.createElement('img'); image.className = 'product-gallery-main'; image.alt = '';\n  const caption = document.createElement('figcaption'); caption.className = 'product-gallery-caption'; view.append(image, caption);\n  const thumbs = document.createElement('div'); thumbs.className = 'product-gallery-thumbnails'; thumbs.setAttribute('aria-label', 'Product image angles'); figure.append(view, thumbs);\n  const select = (photo, button) => { image.src = photo.src; image.alt = title + ' — ' + photo.label; caption.textContent = photo.label; thumbs.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button))); };\n  photos.slice(0, 5).forEach((photo, index) => { const button = document.createElement('button'); button.type = 'button'; button.className = 'product-gallery-thumb'; button.setAttribute('aria-label', title + ': ' + photo.label); button.setAttribute('aria-pressed', 'false'); const thumb = document.createElement('img'); thumb.src = photo.src; thumb.alt = ''; thumb.loading = 'lazy'; button.append(thumb); button.addEventListener('click', () => select(photo, button)); thumbs.append(button); if (index === 0) select(photo, button); });\n  anchor.hidden = true; anchor.after(figure);\n};\n`;
  fs.writeFileSync(galleryFile, 'window.GMAX_PRODUCT_GALLERIES = Object.fromEntries(' + galleryData + '.map(item => [item.kind + "|" + item.title, item.photos]));\n');
  const counts = result.reduce((map, item) => (map[item.photos.length] = (map[item.photos.length] || 0) + 1, map), {});
  console.log(`Finished ${work.length} products: ${JSON.stringify(counts)} gallery photo counts`);
}

run().catch(error => { console.error(error); process.exitCode = 1; });
