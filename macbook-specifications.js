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

  const galleryPhotos = window.GMAX_PRODUCT_GALLERIES && window.GMAX_PRODUCT_GALLERIES['macbook|' + product.model];
  const fallbackPhoto = [{ src: product.photo, label: 'Product photo' }];
  window.renderProductGallery(document.getElementById('macbook-spec-gallery-anchor'), product.model, galleryPhotos && galleryPhotos.length ? galleryPhotos : fallbackPhoto);

  const order = document.getElementById('macbook-spec-order');
  order.href = window.buildMacbookOrderUrl(product);
  const galleryAnchor = document.getElementById('macbook-spec-gallery-anchor');
  const gallery = galleryAnchor.nextElementSibling;
  const content = document.getElementById('macbook-spec-content');
  const detailColumn = content.firstElementChild;
  const mobileSpecsLayout = window.matchMedia('(max-width: 680px)');
  const placeOrderForViewport = () => {
    if (!gallery) return;
    if (mobileSpecsLayout.matches) detailColumn.before(gallery);
    else galleryAnchor.after(gallery);
    gallery.append(order);
  };
  placeOrderForViewport();
  mobileSpecsLayout.addEventListener('change', placeOrderForViewport);

  const specsList = document.getElementById('macbook-spec-items');
  product.specs.forEach(spec => {
    const item = document.createElement('li');
    item.textContent = spec;
    specsList.append(item);
  });
  window.renderProductReasons(document.getElementById('macbook-spec-reasons-anchor'), {
    kind: 'macbook', title: product.model, summary: product.summary, specs: product.specs
  });
})();
