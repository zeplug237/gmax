(() => {
  const params = new URLSearchParams(location.search);
  const model = document.getElementById('order-model');
  const storage = document.getElementById('order-storage');
  const kind = params.get('kind');
  const tvOrder = kind === 'tv';
  const networkingOrder = kind === 'networking';
  const applianceOrder = kind === 'appliance';
  const livingOrder = kind === 'living-room';
  const macbookOrder = kind === 'macbook' || kind === 'computer';
  const tabletOrder = kind === 'tablet';
  const dimensions = params.get('dimensions') || '';
  const brand = params.get('brand') || '';
  const category = params.get('category') || '';
  const passedSize = params.get('size') || '';

  const orderLabel = document.querySelector('label[for="order-storage"]');
  const modelLabel = document.querySelector('label[for="order-model"]');
  const orderIntro = document.querySelector('.order-intro');
  const backLink = document.querySelector('.order-back');
  const footerBack = document.querySelector('.site-footer a');
  const options = (params.get('options') || '').split('|').filter(Boolean);
  model.value = params.get('model') || '';

  if (macbookOrder) {
    document.title = 'Place Your Apple MacBook Order | GMAX Center CMR';
    orderLabel.textContent = 'Configuration (RAM & SSD)';
    modelLabel.textContent = 'MacBook model';
    storage.setAttribute('aria-label', 'Configuration (RAM & SSD)');
    if (backLink) {
      backLink.textContent = '← Back to Computers & MacBooks';
      backLink.href = 'computers.html#macbook-catalog';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to Computers & MacBooks';
      footerBack.href = 'computers.html#macbook-catalog';
    }
    const defaultConfigs = options.length ? options : [
      '8GB RAM / 256GB SSD',
      '8GB RAM / 512GB SSD',
      '16GB RAM / 512GB SSD',
      '16GB RAM / 1TB SSD',
      '24GB RAM / 512GB SSD',
      '24GB RAM / 1TB SSD',
      '32GB RAM / 1TB SSD',
      '36GB RAM / 1TB SSD',
      '48GB RAM / 1TB SSD',
      '64GB RAM / 2TB SSD',
      '128GB RAM / 2TB SSD'
    ];
    defaultConfigs.forEach(cfg => {
      const option = document.createElement('option');
      option.value = cfg;
      option.textContent = cfg;
      storage.append(option);
    });
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' APPLE MACBOOK ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>MacBook sorted.</em>';
  } else if (tabletOrder) {
    document.title = `Place Your ${brand ? `${brand} ` : ''}Tablet Order | GMAX Center CMR`;
    orderLabel.textContent = 'Storage';
    modelLabel.textContent = 'Tablet model';
    storage.setAttribute('aria-label', 'Storage');
    if (backLink) {
      backLink.textContent = '← Back to iPads & Tablets';
      backLink.href = 'tablets.html#tablet-catalog';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to iPads & Tablets';
      footerBack.href = 'tablets.html#tablet-catalog';
    }
    const tabletStorage = options.length ? options : ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'];
    tabletStorage.forEach(size => {
      const option = document.createElement('option');
      option.value = size;
      option.textContent = size;
      if (size.toLowerCase() === (params.get('storage') || '').toLowerCase()) option.selected = true;
      storage.append(option);
    });
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ` ${brand ? brand.toUpperCase() + ' ' : ''}TABLET ORDER`;
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>tablet sorted.</em>';
  } else if (tvOrder) {
    document.title = 'Place Your Smart TV Order | GMAX Center CMR';
    orderLabel.textContent = 'Screen size';
    modelLabel.textContent = 'Smart TV model';
    storage.setAttribute('aria-label', 'Screen size');
    if (backLink) {
      backLink.textContent = '← Back to Smart TVs';
      backLink.href = 'smart-tvs.html';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to Smart TVs';
      footerBack.href = 'smart-tvs.html';
    }
    const tvSizes = ['50"', '55"', '65"', '75"', '85"', '98"', '100"', '115"'];
    tvSizes.forEach(sz => {
      const option = document.createElement('option');
      option.value = sz;
      option.textContent = sz;
      if (sz.toLowerCase() === passedSize.toLowerCase()) option.selected = true;
      storage.append(option);
    });
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' SMART TV ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>screen sorted.</em>';
  } else if (livingOrder) {
    document.title = 'Place Your Living Room Order | GMAX Center CMR';
    orderLabel.textContent = 'Furniture category';
    modelLabel.textContent = 'Living room item';
    storage.setAttribute('aria-label', 'Furniture category');
    if (backLink) {
      backLink.textContent = '← Back to Living Room Collection';
      backLink.href = 'household-appliances.html#living-room-catalog';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to Living Room Collection';
      footerBack.href = 'household-appliances.html#living-room-catalog';
    }
    const categories = [
      'TV Stands',
      'Center Tables',
      'Carpets & Rugs',
      'Imported Chairs & Sets',
      'Gaming Standing Desks'
    ];
    const currentCat = params.get('category') || 'TV Stands';
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat;
      option.textContent = cat;
      if (cat.toLowerCase() === currentCat.toLowerCase()) option.selected = true;
      storage.append(option);
    });
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' LIVING ROOM ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>living room sorted.</em>';
  } else if (applianceOrder) {
    document.title = 'Place Your Appliance Order | GMAX Center CMR';
    orderLabel.textContent = 'Appliance category';
    modelLabel.textContent = 'Appliance model';
    storage.setAttribute('aria-label', 'Appliance category');
    if (backLink) {
      backLink.textContent = '← Back to Home & Living';
      backLink.href = 'household-appliances.html';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to Home & Living';
      footerBack.href = 'household-appliances.html';
    }
    const categories = [
      'Refrigerators',
      'Microwaves',
      'Washing machines',
      'Cookers',
      'Blenders',
      'Juicers',
      'Fans',
      'Standing ACs'
    ];
    const currentCat = params.get('category') || 'Refrigerators';
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat;
      option.textContent = cat;
      if (cat.toLowerCase() === currentCat.toLowerCase()) option.selected = true;
      storage.append(option);
    });
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' APPLIANCE ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>appliances sorted.</em>';
  } else if (networkingOrder) {
    document.title = 'Place Your Equipment Order | GMAX Center CMR';
    orderLabel.textContent = 'Equipment type';
    modelLabel.textContent = 'Equipment model';
    storage.setAttribute('aria-label', 'Equipment type');
    if (backLink) {
      backLink.textContent = '← Back to networking';
      backLink.href = 'networking.html';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to networking catalog';
      footerBack.href = 'networking.html';
    }
    const option = document.createElement('option');
    option.value = params.get('category') || 'Networking equipment';
    option.textContent = option.value;
    option.selected = true;
    storage.append(option);
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' EQUIPMENT ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>equipment sorted.</em>';
  } else {
    options.forEach(size => {
      const option = document.createElement('option');
      option.value = size;
      option.textContent = size;
      storage.append(option);
    });
    if (!options.length) ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB', '2 TB'].forEach(size => {
      const option = document.createElement('option'); option.value = size; option.textContent = size; storage.append(option);
    });
    if (params.get('storage')) storage.value = params.get('storage');
  }

  document.getElementById('phone-order-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const orderType = macbookOrder
      ? 'Apple MacBook'
      : tabletOrder
      ? 'tablet'
      : tvOrder
      ? 'Smart TV'
      : livingOrder
      ? 'living room & furniture'
      : applianceOrder
      ? 'home appliance'
      : networkingOrder
      ? 'networking equipment'
      : 'phone';

    const lines = [
      `Hello GMAX Center CMR, I would like to place a ${orderType} order.`,
      `Name: ${data.get('name')}`,
      `Phone number: ${data.get('number')}`,
      `Location: ${data.get('location')}`,
      `${macbookOrder ? 'MacBook model' : tabletOrder ? 'Tablet model' : tvOrder ? 'Smart TV model' : livingOrder ? 'Item / Model' : applianceOrder ? 'Appliance model' : networkingOrder ? 'Equipment' : 'Phone model'}: ${data.get('model')}`,
      `${macbookOrder ? 'Configuration (RAM & SSD)' : tvOrder ? 'Screen size' : livingOrder ? 'Category' : applianceOrder ? 'Category' : networkingOrder ? 'Equipment type' : 'Storage'}: ${data.get('storage')}`
    ];

    const email = data.get('email');
    if (email) {
      lines.splice(2, 0, `Email: ${email}`);
    }

    if (tabletOrder && brand) {
      lines.push(`Brand: ${brand}`);
    }
    if (macbookOrder && passedSize) {
      lines.push(`Display screen size: ${passedSize}`);
    }
    if (tvOrder && category) {
      lines.push(`Display Technology / Series: ${category}`);
    }
    if (livingOrder && dimensions) {
      lines.push(`Dimensions: ${dimensions}`);
    }

    window.open(`https://wa.me/23780320923?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
})();
