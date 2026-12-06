(() => {
  const params = new URLSearchParams(window.location.search);
  const kind = params.get('kind');
  const productIndex = Number(params.get('id'));
  const content = document.getElementById('product-detail-content');
  const error = document.getElementById('product-detail-error');
  const back = document.getElementById('product-detail-back');

  const catalogs = {
    phone: { scripts: ['phone-images.js', 'phones-catalog.js'], back: ['phones.html#phone-catalog', 'Back to Phones'] },
    tablet: { scripts: ['tablets-catalog.js'], back: ['tablets.html#tablet-catalog', 'Back to iPads & Tablets'] },
    tv: { scripts: ['smart-tvs-catalog.js'], back: ['smart-tvs.html#smart-tv-catalog', 'Back to Smart TVs'] },
    appliance: { scripts: ['home-living-catalog.js'], back: ['household-appliances.html#home-appliances', 'Back to Appliances'] },
    living: { scripts: ['home-living-catalog.js'], back: ['household-appliances.html#living-room-catalog', 'Back to Home & Living'] },
    accessories: { scripts: ['accessories-catalog.js'], back: ['accessories.html#accessories-catalog', 'Back to Accessories'] },
    networking: { scripts: ['networking-products.js'], back: ['networking.html#network-products', 'Back to Networking'] }
  };

  function showError(message) {
    error.textContent = message;
    error.hidden = false;
    content.hidden = true;
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Could not load catalog data: ${src}`));
      document.head.append(script);
    });
  }

  function detailFor(kindName, registry, product) {
    if (kindName === 'phone') {
      return {
        title: product.model,
        eyebrow: `${product.brand} · ${product.year}`,
        summary: `${product.display} · ${product.chipset} · ${product.camera} rear camera`,
        photo: registry.photos[product.model].src,
        specs: [
          `Brand: ${product.brand}`,
          `Release year: ${product.year}`,
          `Display: ${product.display}`,
          `Chipset: ${product.chipset}`,
          `Rear camera: ${product.camera}`,
          `Storage options: ${product.storage.join(', ')}`
        ],
        orderUrl: `order.html?model=${encodeURIComponent(product.model)}&options=${encodeURIComponent(product.storage.join('|'))}`
      };
    }

    if (kindName === 'tablet') {
      return {
        title: product.model,
        eyebrow: `${product.brand} · ${product.year} · ${product.family}`,
        summary: `${product.display} · ${product.chipset} · ${product.camera} rear camera`,
        photo: registry.photos[product.model] && registry.photos[product.model].src,
        specs: [
          `Brand: ${product.brand}`,
          `Family: ${product.family}`,
          `Release year: ${product.year}`,
          `Display: ${product.display}`,
          `Chipset: ${product.chipset}`,
          `Rear camera: ${product.camera}`,
          `Storage options: ${product.storage.join(', ')}`
        ],
        orderUrl: `order.html?kind=tablet&brand=${encodeURIComponent(product.brand)}&category=${encodeURIComponent(product.family)}&model=${encodeURIComponent(product.model)}&options=${encodeURIComponent(product.storage.join('|'))}`
      };
    }

    if (kindName === 'tv') {
      return {
        title: `${product.brand} ${product.model}`,
        eyebrow: `${product.brand} · ${product.series} · ${product.size}`,
        summary: product.summary,
        photo: product.photo,
        specs: [`Brand: ${product.brand}`, `Series: ${product.series}`, `Screen size: ${product.size}`, ...product.specs],
        orderUrl: `order.html?kind=tv&brand=${encodeURIComponent(product.brand)}&category=${encodeURIComponent(product.series)}&model=${encodeURIComponent(product.brand + ' ' + product.model)}&size=${encodeURIComponent(product.size)}`
      };
    }

    if (kindName === 'appliance') {
      return {
        title: `${product.brand} ${product.model}`,
        eyebrow: `${product.brand} · ${product.category}`,
        summary: product.summary,
        photo: product.photo,
        specs: [`Brand: ${product.brand}`, `Category: ${product.category}`, ...(product.badge ? [`Model note: ${product.badge}`] : []), ...product.specs],
        orderUrl: `order.html?kind=appliance&category=${encodeURIComponent(product.category)}&model=${encodeURIComponent(product.brand + ' ' + product.model)}`
      };
    }

    if (kindName === 'living') {
      return {
        title: product.name,
        eyebrow: `${product.category} · ${product.dimensions}`,
        summary: product.summary,
        photo: product.photo,
        specs: [`Category: ${product.category}`, `Dimensions: ${product.dimensions}`, ...(product.badge ? [`Model note: ${product.badge}`] : []), ...product.specs],
        orderUrl: `order.html?kind=living-room&category=${encodeURIComponent(product.category)}&model=${encodeURIComponent(product.name)}&dimensions=${encodeURIComponent(product.dimensions)}`
      };
    }

    if (kindName === 'accessories') {
      return {
        title: `${product.brand} ${product.model}`,
        eyebrow: `${product.brand} · ${product.category}`,
        summary: product.summary,
        photo: product.photo,
        specs: [`Brand: ${product.brand}`, `Category: ${product.category}`, ...(product.badge ? [`Model note: ${product.badge}`] : []), ...product.specs],
        orderUrl: `order.html?kind=accessories&category=${encodeURIComponent(product.category)}&model=${encodeURIComponent(product.brand + ' ' + product.model)}`
      };
    }

    const [brand, model, category, summary, specs, photo] = product;
    return {
      title: `${brand} ${model}`,
      eyebrow: `${brand} · ${category}`,
      summary,
      photo,
      specs: [`Brand: ${brand}`, `Category: ${category}`, ...specs],
      orderUrl: `order.html?kind=networking&model=${encodeURIComponent(`${brand} ${model}`)}&category=${encodeURIComponent(category)}`
    };
  }

  async function render() {
    const config = catalogs[kind];
    if (!config || !/^\d+$/.test(params.get('id') || '')) {
      showError('This product could not be found. Return to the catalog and choose a product.');
      return;
    }

    back.href = config.back[0];
    back.textContent = config.back[1];

    try {
      for (const script of config.scripts) await loadScript(script);

      const registry = window.GMAX_PRODUCT_DATA && window.GMAX_PRODUCT_DATA[kind];
      const product = registry && registry.products[productIndex];
      if (!product) {
        showError('This product could not be found. Return to the catalog and choose a product.');
        return;
      }

      const detail = detailFor(kind, registry, product);
      if (!detail.photo) {
        showError('A product photo is not available for this item. Return to the catalog and choose another product.');
        return;
      }

      document.title = `${detail.title} specifications | GMAX Center CMR`;
      document.getElementById('product-detail-eyebrow').textContent = detail.eyebrow;
      document.getElementById('product-detail-title').textContent = detail.title;
      document.getElementById('product-detail-summary').textContent = detail.summary;

      const image = document.getElementById('product-detail-image');
      const image3d = document.getElementById('product-detail-image-3d');
      for (const [target, alt] of [[image, detail.title], [image3d, `${detail.title} 3D-style view`]]) {
        target.alt = alt;
        target.onerror = () => target.remove();
        target.src = detail.photo;
      }
      window.initializeProduct3dViewer(image3d.closest('.product-spec-image-3d'));

      const order = document.getElementById('product-detail-order');
      order.href = detail.orderUrl;

      const specs = document.getElementById('product-detail-specs');
      for (const value of detail.specs) {
        const item = document.createElement('li');
        item.textContent = value;
        specs.append(item);
      }
      content.hidden = false;
    } catch (loadError) {
      console.error(loadError);
      showError('Product specifications could not be loaded. Please return to the catalog and try again.');
    }
  }

  render();
})();
