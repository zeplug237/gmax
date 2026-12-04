(() => {
  const products = window.macbookProducts;
  const modelParam = new URLSearchParams(window.location.search).get('model');
  const modelIndex = modelParam === null ? -1 : Number(modelParam);
  const product = Array.isArray(products) && Number.isInteger(modelIndex) && modelIndex >= 0
    ? products[modelIndex]
    : null;
  const errorEl = document.getElementById('macbook-spec-error');

  if (!product) {
    errorEl.hidden = false;
    return;
  }

  document.title = `${product.model} specifications | GMAX Center CMR`;
  document.getElementById('macbook-spec-content').hidden = false;
  document.getElementById('macbook-spec-eyebrow').textContent =
    `Apple · ${product.line} (${product.year}) · ${product.badge}`;
  document.getElementById('macbook-spec-title').textContent = product.model;
  document.getElementById('macbook-spec-summary').textContent = product.summary;

  const image = document.getElementById('macbook-spec-image');
  const image3d = document.getElementById('macbook-spec-image-3d');
  for (const [target, alt] of [[image, product.model], [image3d, `${product.model} 3D-style view`]]) {
    target.alt = alt;
    target.onerror = () => {
      if (product.fallbackPhoto && target.getAttribute('src') !== product.fallbackPhoto) {
        target.src = product.fallbackPhoto;
      }
    };
    target.src = product.photo;
  }
  window.initializeProduct3dViewer(image3d.closest('.product-spec-image-3d'));

  const order = document.getElementById('macbook-spec-order');
  order.href = window.buildMacbookOrderUrl(product);

  const specsList = document.getElementById('macbook-spec-items');
  product.specs.forEach(spec => {
    const item = document.createElement('li');
    item.textContent = spec;
    specsList.append(item);
  });
})();
