(() => {
  const params = new URLSearchParams(location.search);
  const brand = params.get('brand') || 'Gaming computer';
  const model = params.get('model') || 'Gaming machine';
  const gpu = params.get('gpu') || '';
  let specs = [];
  try {
    const parsed = JSON.parse(params.get('specs') || '[]');
    if (Array.isArray(parsed)) specs = parsed.filter(row => Array.isArray(row) && row.length >= 2);
  } catch { /* A missing specification list still leaves the order enquiry usable. */ }

  const photo = params.get('photo') || '';
  if (/^assets\/computers\/gaming\/[\w.-]+\.(?:png|jpe?g|webp)$/i.test(photo)) {
    document.getElementById('gaming-detail-image').src = photo;
  }
  document.getElementById('gaming-detail-image').alt = `${model} gaming computer`;
  const galleryPhotos = window.GMAX_PRODUCT_GALLERIES && window.GMAX_PRODUCT_GALLERIES[`gaming|${model}`];
  if (galleryPhotos) window.renderProductGallery(document.querySelector('.gaming-detail-photo'), model, galleryPhotos);
  document.getElementById('gaming-detail-brand').textContent = brand;
  document.getElementById('gaming-detail-gpu').textContent = gpu;
  document.getElementById('gaming-detail-title').textContent = model;
  document.title = `${model} specifications | GMAX Center CMR`;

  const summaryLabels = ['Processor', 'Graphics', 'Display', 'Memory', 'Storage'];
  const summary = specs.filter(([label]) => summaryLabels.includes(label)).slice(0, 3);
  document.getElementById('gaming-detail-summary').textContent = summary.map(([label, value]) => `${label}: ${value}`).join(' · ');

  const specList = document.getElementById('gaming-detail-specs');
  specs.forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'gaming-detail-spec-row';
    const term = document.createElement('dt');
    term.textContent = label;
    const detail = document.createElement('dd');
    detail.textContent = value;
    row.append(term, detail);
    specList.append(row);
  });
  const productReasons = window.renderProductReasons(document.getElementById('gaming-detail-reasons-anchor'), {
    kind: 'gaming',
    title: model,
    summary: summary.map(([label, value]) => `${label}: ${value}`).join(' · '),
    specs
  });
  const detailLayout = document.querySelector('.gaming-detail-layout');
  if (productReasons && detailLayout) detailLayout.after(productReasons);
  const orderAction = document.querySelector('.gaming-detail-order-action');
  const photoFigure = document.querySelector('.gaming-detail-photo');
  if (orderAction && photoFigure) photoFigure.append(orderAction);

  const orderParams = new URLSearchParams({ kind: 'computer', gaming: '1', brand, model, options: gpu });
  document.getElementById('gaming-order-now').href = `order.html?${orderParams.toString()}`;
})();
