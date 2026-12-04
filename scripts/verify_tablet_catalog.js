const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const script = fs.readFileSync(path.join(__dirname, '..', 'tablets-catalog.js'), 'utf8');
const detailPage = fs.readFileSync(path.join(__dirname, '..', 'product-specifications.html'), 'utf8');
const detailScript = fs.readFileSync(path.join(__dirname, '..', 'product-specifications.js'), 'utf8');
const viewerScript = fs.readFileSync(path.join(__dirname, '..', 'product-3d-viewer.js'), 'utf8');
const makeElement = () => ({
  value: '',
  textContent: '',
  innerHTML: '',
  hidden: false,
  dataset: {},
  listeners: {},
  attributes: {},
  classList: { toggle() {} },
  addEventListener(type, handler) { this.listeners[type] = handler; },
  setAttribute(name, value) { this.attributes[name] = value; }
});
const elements = {
  'tablet-groups': makeElement(),
  'tablet-count': makeElement(),
  'no-tablet-results': makeElement(),
  'tablet-search': makeElement()
};
const makeButton = (key, value) => {
  const button = makeElement();
  button.dataset[key] = value;
  return button;
};
const brandButtons = ['all', 'Samsung', 'Apple'].map(value => makeButton('brand', value));
const familyButtons = ['all', 'Galaxy Tab S', 'Galaxy Tab A', 'iPad Air', 'iPad Pro'].map(value => makeButton('family', value));
const document = {
  getElementById(id) { return elements[id]; },
  querySelectorAll(selector) {
    if (selector === '.tablet-brand-filter') return brandButtons;
    if (selector === '.tablet-family-filter') return familyButtons;
    throw new Error(`Unexpected selector: ${selector}`);
  }
};

const sandbox = { document, encodeURIComponent, window: {} };
vm.runInNewContext(script, sandbox);
const groups = elements['tablet-groups'];
const count = elements['tablet-count'];
const brandClick = value => brandButtons.find(button => button.dataset.brand === value).listeners.click();
const familyClick = value => familyButtons.find(button => button.dataset.family === value).listeners.click();

assert.strictEqual(count.textContent, '50 tablet models');
for (const model of [
  'Samsung Galaxy Tab S5e',
  'Samsung Galaxy Tab S12 Ultra',
  'Samsung Galaxy Tab A9',
  'Samsung Galaxy Tab A11+',
  'Apple iPad Air 11-inch (M4)',
  'Apple iPad Pro 13-inch (M5)'
]) {
  assert(groups.innerHTML.includes(model), `Missing catalog model: ${model}`);
}
assert(!groups.innerHTML.includes('Samsung Galaxy Tab A 10.1 (2016)'), 'Do not show Galaxy Tab A models older than A9');
assert(!groups.innerHTML.includes('Samsung Galaxy Tab A 8.0 with S Pen (2019)'), 'Do not show Galaxy Tab A models older than A9');
assert(groups.innerHTML.includes('product-specifications.html?kind=tablet'), 'Tablet photos must open the full specifications page');
assert(groups.innerHTML.includes('class="phone-order-button product-spec-button"'), 'Tablet ORDER NOW buttons must be displayed');
assert(!groups.innerHTML.includes('order.html?kind=tablet'), 'Card ORDER NOW must open specifications, not place an order');
assert(detailPage.includes('product-3d-viewer.js'), 'The shared specifications page must load the interactive image viewer');
assert(detailPage.includes('class="product-3d-stage"') && detailPage.includes('class="product-3d-reset"'), 'The tablet detail page must expose rotation and center controls');
assert(detailScript.includes('window.initializeProduct3dViewer'), 'The tablet detail page must initialize the interactive image viewer');
assert(viewerScript.includes("stage.addEventListener('pointermove'") && viewerScript.includes("stage.addEventListener('keydown'"), 'The image viewer must support pointer and keyboard rotation');
assert(!groups.innerHTML.includes('gsmarena.com'), 'Do not render watermarked GSMArena photos');
const photoFigures = groups.innerHTML.match(/<figure class="tablet-card-photo"[\s\S]*?<\/figure>/g) || [];
const photoCards = photoFigures.filter(figure => figure.includes('class="tablet-product-photo"'));
assert.strictEqual(photoCards.length, 50, 'Expected model-matched photos for all tablet models');
const illustrationCards = photoFigures.filter(figure => figure.includes('Illustration · not a product photo'));
assert.strictEqual(illustrationCards.length, 0, 'All catalog models must use verified product photos');
const photoMappings = Object.values(sandbox.window.GMAX_PRODUCT_DATA.tablet.photos);
const glotelhoPhotos = photoMappings.filter(photo => photo.source.includes('https://glotelho.cm/product/'));
assert.strictEqual(glotelhoPhotos.length, 10, 'Expected Glotelho photos only for verified exact-model matches');
const samsungPressPhotos = photoMappings.filter(photo => photo.source.includes('https://www.samsungmobilepress.com/media-assets/'));
assert.strictEqual(samsungPressPhotos.length, 18, 'Expected exact-model Samsung Mobile Press sources for official product photos');
for (const [model, filename, gallery] of [
  ['Samsung Galaxy Tab S6', 'galaxy-tab-s6.jpg', 'galaxy_tabs6'],
  ['Samsung Galaxy Tab S7', 'galaxy-tab-s7.jpg', 'galaxy_tabs7'],
  ['Samsung Galaxy Tab S7+', 'galaxy-tab-s7-plus.jpg', 'galaxy_tabs7_plus'],
  ['Samsung Galaxy Tab S7 FE', 'galaxy-tab-s7-fe.jpg', 'galaxy_tab_s7_fe'],
  ['Samsung Galaxy Tab S8+', 'galaxy-tab-s8-plus.jpg', 'galaxy-tab-s8-plus'],
  ['Samsung Galaxy Tab S9+', 'galaxy-tab-s9-plus.jpg', 'galaxy-tab-s9plus']
]) {
  const figure = photoCards.find(card => card.includes(`data-model="${model}"`));
  assert(figure, `Missing verified product photo for ${model}`);
  assert(figure.includes(`src="assets/tablets/samsung/official/${filename}"`), `Unexpected photo asset for ${model}`);
  assert(figure.includes('product-specifications.html?kind=tablet&id='), `Photo does not open specifications for ${model}`);
  assert.strictEqual(sandbox.window.GMAX_PRODUCT_DATA.tablet.photos[model].source, `https://www.samsungmobilepress.com/media-assets/${gallery}`, `Unexpected photo source for ${model}`);
}
for (const figure of photoCards) {
  const image = figure.match(/<img class="tablet-product-photo" data-model="([^"]+)" src="([^"]+)" alt="([^"]+)"/);
  assert(image, 'Product photos must include a model-specific alt label and local asset path');
  assert(image[3].includes(image[1]), `Product photo alt text must identify ${image[1]}`);
  assert(/^assets\/tablets\/(?:apple|glotelho|samsung\/(?:commons|official))\//.test(image[2]), `Product photo must use a clean local asset: ${image[1]}`);
  const assetPath = path.resolve(__dirname, '..', image[2]);
  assert(fs.existsSync(assetPath), `Missing local tablet product photo: ${assetPath}`);
  assert(!figure.includes('<figcaption>'), `Do not show source links or captions on product photos: ${image[1]}`);
  assert(!/href="https?:\/\//.test(figure), `Product photos must not link to external websites: ${image[1]}`);
}

brandClick('Samsung');
assert.strictEqual(count.textContent, '29 tablet models');
familyClick('Galaxy Tab A');
assert.strictEqual(count.textContent, '4 tablet models');
assert(!groups.innerHTML.includes('Samsung Galaxy Tab A 10.1 (2016)'));
assert(!/Samsung Galaxy Tab A(?:8\b| 8\b| 10\b| 7\b)/.test(groups.innerHTML), 'Do not show Galaxy Tab A models older than A9');
familyClick('Galaxy Tab S');
assert.strictEqual(count.textContent, '25 tablet models');
elements['tablet-search'].value = 'S5e';
elements['tablet-search'].listeners.input();
assert.strictEqual(count.textContent, '1 tablet model');
assert(groups.innerHTML.includes('13 MP'), 'Show the Tab S5e rear camera specification');
assert(!groups.innerHTML.includes('13 MP + 5 MP'), 'Do not list the Tab S5e front camera as a second rear camera');
elements['tablet-search'].value = 'S12 Ultra';
elements['tablet-search'].listeners.input();
assert.strictEqual(count.textContent, '1 tablet model');
assert(groups.innerHTML.includes('MediaTek Dimensity 9500'));
assert(groups.innerHTML.includes('product-specifications.html?kind=tablet&id='));

brandClick('Apple');
familyClick('iPad Pro');
elements['tablet-search'].value = '';
elements['tablet-search'].listeners.input();
assert.strictEqual(count.textContent, '12 tablet models');
assert(!groups.innerHTML.includes('iPad Pro 2026'), 'Do not advertise an unreleased 2026 iPad Pro');

console.log('PASS: 50 tablets render with working filters and specifications-only ORDER NOW links.');
