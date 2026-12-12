(() => {
  const params = new URLSearchParams(location.search);
  const model = params.get('model') || 'Surface device';
  const family = params.get('family') || 'Surface';
  let specs = [];
  try {
    const parsed = JSON.parse(params.get('specs') || '[]');
    if (Array.isArray(parsed)) specs = parsed.filter(spec => typeof spec === 'string');
  } catch { /* Keep the product page usable if the specification query is incomplete. */ }

  const photo = params.get('photo') || '';
  if (/^assets\/computers\/surface\/[\w.-]+\.(?:png|jpe?g|webp|svg)$/i.test(photo)) {
    document.getElementById('surface-detail-image').src = photo;
  }
  document.getElementById('surface-detail-image').alt = `Microsoft ${model}`;
  const galleryPhotos = window.GMAX_PRODUCT_GALLERIES && window.GMAX_PRODUCT_GALLERIES[`surface|${model}`];
  if (galleryPhotos) window.renderProductGallery(document.querySelector('.gaming-detail-photo'), model, galleryPhotos);
  document.getElementById('surface-detail-family').textContent = family;
  document.getElementById('surface-detail-title').textContent = model;
  document.getElementById('surface-detail-summary').textContent = params.get('summary') || '';
  document.title = `${model} specifications | GMAX Center CMR`;

  const specList = document.getElementById('surface-detail-specs');
  specs.forEach(spec => {
    const row = document.createElement('div');
    row.className = 'gaming-detail-spec-row';
    const colonIndex = spec.indexOf(':');
    if (colonIndex > 0) {
      const term = document.createElement('dt');
      term.textContent = spec.slice(0, colonIndex).trim();
      const detail = document.createElement('dd');
      detail.textContent = spec.slice(colonIndex + 1).trim();
      row.append(term, detail);
    } else {
      const term = document.createElement('dt');
      term.textContent = 'Specification';
      const detail = document.createElement('dd');
      detail.textContent = spec;
      row.append(term, detail);
    }
    specList.append(row);
  });
  const productReasons = window.renderProductReasons(document.getElementById('surface-detail-reasons-anchor'), {
    kind: 'surface', title: model, summary: params.get('summary') || '', specs
  });
  const detailLayout = document.querySelector('.gaming-detail-layout');
  if (productReasons && detailLayout) detailLayout.after(productReasons);
  const orderAction = document.querySelector('.surface-order-action');
  const photoFigure = document.querySelector('.gaming-detail-photo');
  if (orderAction && photoFigure) photoFigure.append(orderAction);

  const options = params.get('orderOptions') || '';
  const orderParams = new URLSearchParams({ kind: 'computer', surface: '1', brand: 'Microsoft Surface', model });
  if (options) orderParams.set('options', options);
  document.getElementById('surface-order-button').href = `order.html?${orderParams.toString()}`;
})();
