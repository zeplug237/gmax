(() => {
  const params = new URLSearchParams(location.search);
  const model = document.getElementById('order-model');
  const storage = document.getElementById('order-storage');
  const kind = params.get('kind');
  const tvOrder = kind === 'tv';
  const networkingOrder = kind === 'networking';
  const applianceOrder = kind === 'appliance';
  const accessoriesOrder = kind === 'accessories';
  const livingOrder = kind === 'living-room';
  const gamingOrder = kind === 'computer' && params.get('gaming') === '1';
  const surfaceOrder = kind === 'computer' && params.get('surface') === '1';
  const macbookOrder = kind === 'macbook' || (kind === 'computer' && !gamingOrder && !surfaceOrder);
  const tabletOrder = kind === 'tablet';
  const dimensions = params.get('dimensions') || '';
  const brand = params.get('brand') || '';
  const category = params.get('category') || '';
  const passedSize = params.get('size') || '';
  const preferredColor = params.get('color') || '';
  const preferredOrigin = params.get('origin') || '';

  const orderLabel = document.querySelector('label[for="order-storage"]');
  const modelLabel = document.querySelector('label[for="order-model"]');
  const orderIntro = document.querySelector('.order-intro');
  const backLink = document.querySelector('.order-back');
  const footerBack = document.querySelector('.site-footer .footer-return');
  const options = (params.get('options') || '').split('|').filter(Boolean);
  model.value = params.get('model') || '';

  const setPlaceholder = text => {
    if (storage && storage.options && storage.options[0] && storage.options[0].value === '') {
      storage.options[0].textContent = text;
    }
  };
  const appendUniqueOption = (value, selectIt = false) => {
    if (!value) return;
    const existing = Array.from(storage.options).find(opt => opt.value.toLowerCase() === value.toLowerCase());
    if (existing) {
      if (selectIt) existing.selected = true;
      return;
    }
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    if (selectIt) option.selected = true;
    storage.append(option);
  };

  if (surfaceOrder) {
    document.title = `Enquire about ${model.value || brand || 'Microsoft Surface'} | GMAX Center CMR`;
    orderLabel.textContent = 'Configuration / option';
    modelLabel.textContent = 'Surface model';
    storage.setAttribute('aria-label', 'Configuration / option');
    setPlaceholder('Choose configuration');
    if (backLink) {
      backLink.textContent = 'Back to Microsoft Surface';
      backLink.href = 'computers.html#surface-catalog';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to Microsoft Surface';
      footerBack.href = 'computers.html#surface-catalog';
    }
    const surfaceOptions = options.length
      ? options
      : model.value
      ? ['Standard configuration', 'Custom configuration (specify via WhatsApp)']
      : ['Surface Pro (11th Edition)', 'Surface Laptop (7th Edition)', 'Surface Laptop Studio 2', 'Surface Book 3', 'Surface Studio 2+'];
    surfaceOptions.forEach(surfaceOption => appendUniqueOption(surfaceOption));
    if (surfaceOptions.length === 1) storage.value = surfaceOptions[0];
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' MICROSOFT SURFACE ENQUIRY';
    orderIntro.querySelector('h1').innerHTML = 'Let’s find your<br><em>Surface device.</em>';
  } else if (gamingOrder) {
    document.title = `Enquire about ${brand || 'Gaming Machines'} | GMAX Center CMR`;
    orderLabel.textContent = 'Preferred graphics card';
    modelLabel.textContent = 'Gaming PC model';
    storage.setAttribute('aria-label', 'Preferred graphics card');
    setPlaceholder('Choose graphics card');
    if (backLink) {
      backLink.textContent = 'Back to Gaming Machines';
      backLink.href = 'computers.html#gaming-machines';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to Gaming Machines';
      footerBack.href = 'computers.html#gaming-machines';
    }
    const gpuChoices = options.length ? options : ['RTX 3050', 'RTX 3050 Ti', 'RTX 3060', 'RTX 3070', 'RTX 4050', 'RTX 4060', 'RTX 4070', 'RTX 4080', 'RTX 4090', 'RTX 5050', 'RTX 5060', 'RTX 5070', 'RTX 5070 Ti', 'RTX 5080', 'RTX 5090'];
    gpuChoices.forEach(gpu => appendUniqueOption(gpu));
    if (gpuChoices.length === 1) storage.value = gpuChoices[0];
    const preferenceField = document.createElement('div');
    preferenceField.className = 'gaming-preference-field';
    const preferenceLabel = document.createElement('label');
    preferenceLabel.htmlFor = 'preferred-specifications';
    preferenceLabel.textContent = 'Preferred specifications';
    const preferenceInput = document.createElement('textarea');
    preferenceInput.id = 'preferred-specifications';
    preferenceInput.name = 'preferredSpecifications';
    preferenceInput.rows = 4;
    preferenceInput.placeholder = 'Add your preferred RAM, storage, screen, keyboard layout, or other requirements.';
    preferenceField.append(preferenceLabel, preferenceInput);
    document.querySelector('#phone-order-form .form-submit').before(preferenceField);
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' GAMING MACHINE ENQUIRY';
    orderIntro.querySelector('h1').innerHTML = 'Let’s find your<br><em>gaming machine.</em>';
  } else if (macbookOrder) {
    document.title = 'Place Your Apple MacBook Order | GMAX Center CMR';
    orderLabel.textContent = 'Configuration (RAM & SSD)';
    modelLabel.textContent = 'MacBook model';
    storage.setAttribute('aria-label', 'Configuration (RAM & SSD)');
    setPlaceholder('Choose configuration');
    if (backLink) {
      backLink.textContent = 'Back to Computers & MacBooks';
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
    defaultConfigs.forEach(cfg => appendUniqueOption(cfg));
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' APPLE MACBOOK ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>MacBook sorted.</em>';
  } else if (tabletOrder) {
    document.title = `Place Your ${brand ? `${brand} ` : ''}Tablet Order | GMAX Center CMR`;
    orderLabel.textContent = 'Storage';
    modelLabel.textContent = 'Tablet model';
    storage.setAttribute('aria-label', 'Storage');
    setPlaceholder('Choose storage');
    if (backLink) {
      backLink.textContent = 'Back to iPads & Tablets';
      backLink.href = 'tablets.html#tablet-catalog';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to iPads & Tablets';
      footerBack.href = 'tablets.html#tablet-catalog';
    }
    const tabletStorage = options.length ? options : ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'];
    const passedTabletStorage = params.get('storage') || '';
    tabletStorage.forEach(size => appendUniqueOption(size, size.toLowerCase() === passedTabletStorage.toLowerCase()));
    if (passedTabletStorage) appendUniqueOption(passedTabletStorage, true);
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ` ${brand ? brand.toUpperCase() + ' ' : ''}TABLET ORDER`;
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>tablet sorted.</em>';
  } else if (tvOrder) {
    document.title = 'Place Your Smart TV Order | GMAX Center CMR';
    orderLabel.textContent = 'Screen size';
    modelLabel.textContent = 'Smart TV model';
    storage.setAttribute('aria-label', 'Screen size');
    setPlaceholder('Choose screen size');
    if (backLink) {
      backLink.textContent = 'Back to Smart TVs';
      backLink.href = 'smart-tvs.html';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to Smart TVs';
      footerBack.href = 'smart-tvs.html';
    }
    const tvSizes = ['50"', '55"', '65"', '75"', '77"', '83"', '85"', '86"', '97"', '98"', '100"', '115"'];
    tvSizes.forEach(sz => appendUniqueOption(sz, sz.toLowerCase() === passedSize.toLowerCase()));
    if (passedSize) appendUniqueOption(passedSize, true);
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' SMART TV ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>screen sorted.</em>';
  } else if (livingOrder) {
    document.title = 'Place Your Living Room Order | GMAX Center CMR';
    orderLabel.textContent = 'Furniture category';
    modelLabel.textContent = 'Living room item';
    storage.setAttribute('aria-label', 'Furniture category');
    setPlaceholder('Choose category');
    if (backLink) {
      backLink.textContent = 'Back to Living Room Collection';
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
    categories.forEach(cat => appendUniqueOption(cat, cat.toLowerCase() === currentCat.toLowerCase()));
    appendUniqueOption(currentCat, true);
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' LIVING ROOM ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>living room sorted.</em>';
  } else if (applianceOrder) {
    document.title = 'Place Your Appliance Order | GMAX Center CMR';
    orderLabel.textContent = 'Appliance category';
    modelLabel.textContent = 'Appliance model';
    storage.setAttribute('aria-label', 'Appliance category');
    setPlaceholder('Choose category');
    if (backLink) {
      backLink.textContent = 'Back to Home & Living';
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
    categories.forEach(cat => appendUniqueOption(cat, cat.toLowerCase() === currentCat.toLowerCase()));
    appendUniqueOption(currentCat, true);
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' APPLIANCE ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>appliances sorted.</em>';
  } else if (accessoriesOrder) {
    document.title = 'Place Your Accessory Order | GMAX Center CMR';
    orderLabel.textContent = 'Accessory category';
    modelLabel.textContent = 'Accessory model';
    storage.setAttribute('aria-label', 'Accessory category');
    setPlaceholder('Choose category');
    if (backLink) {
      backLink.textContent = 'Back to Accessories';
      backLink.href = 'accessories.html';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to Accessories';
      footerBack.href = 'accessories.html';
    }
    const categories = ['Headsets', 'Speakers', 'Monitors', 'Chargers', 'Power Banks', 'Power Stations'];
    const currentCat = params.get('category') || 'Headsets';
    categories.forEach(cat => appendUniqueOption(cat, cat.toLowerCase() === currentCat.toLowerCase()));
    appendUniqueOption(currentCat, true);
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' ACCESSORIES ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>accessory sorted.</em>';
  } else if (networkingOrder) {
    document.title = 'Place Your Equipment Order | GMAX Center CMR';
    orderLabel.textContent = 'Equipment type';
    modelLabel.textContent = 'Equipment model';
    storage.setAttribute('aria-label', 'Equipment type');
    setPlaceholder('Choose equipment type');
    if (backLink) {
      backLink.textContent = 'Back to networking';
      backLink.href = 'networking.html';
    }
    if (footerBack) {
      footerBack.textContent = 'Back to networking catalog';
      footerBack.href = 'networking.html';
    }
    appendUniqueOption(params.get('category') || 'Networking equipment', true);
    orderIntro.querySelector('.eyebrow').lastChild.textContent = ' EQUIPMENT ORDER';
    orderIntro.querySelector('h1').innerHTML = 'Let’s get your<br><em>equipment sorted.</em>';
  } else {
    options.forEach(size => appendUniqueOption(size));
    if (!options.length) ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB', '2 TB'].forEach(size => appendUniqueOption(size));
    if (params.get('storage')) appendUniqueOption(params.get('storage'), true);

    // Optional Color & Country (Origin) fields for phone orders, pre-filled from the spec page
    const submitBtn = document.querySelector('#phone-order-form .form-submit');
    const colorMap = window.GMAX_PHONE_COLORS || {};
    const findModelColors = name => {
      if (!name) return [];
      if (colorMap[name]) return colorMap[name];
      const lower = name.trim().toLowerCase();
      const key = Object.keys(colorMap).find(k => k.toLowerCase() === lower);
      return key ? colorMap[key] : [];
    };
    const supportsUsedOrigin = name => (
      /^iPhone (?:1[1-6])(?: (?:mini|Plus|Pro|Pro Max))?$/i.test(name) ||
      /^Samsung Galaxy S2[0-4](?: (?:Plus|Ultra))?$/i.test(name) ||
      /^Google Pixel (?:[6-8](?:a| Pro)?|Fold|9(?: Pro| Pro XL)?)$/i.test(name)
    );

    const colorLabel = document.createElement('label');
    colorLabel.htmlFor = 'order-color';
    colorLabel.textContent = 'Color (Optional)';
    const colorSelect = document.createElement('select');
    colorSelect.id = 'order-color';
    colorSelect.name = 'color';
    colorSelect.setAttribute('aria-label', 'Color (Optional)');
    const populateColorOptions = (name, selectedValue) => {
      colorSelect.replaceChildren();
      const blank = document.createElement('option');
      blank.value = '';
      blank.textContent = 'No preference (Optional)';
      colorSelect.append(blank);
      const list = [...findModelColors(name)];
      if (selectedValue && !list.some(c => c.toLowerCase() === selectedValue.toLowerCase())) {
        list.unshift(selectedValue);
      }
      list.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        if (selectedValue && c.toLowerCase() === selectedValue.toLowerCase()) opt.selected = true;
        colorSelect.append(opt);
      });
    };
    populateColorOptions(model.value, preferredColor);
    submitBtn.before(colorLabel, colorSelect);

    const originLabel = document.createElement('label');
    originLabel.htmlFor = 'order-origin';
    originLabel.textContent = 'Country / Origin (Optional)';
    const originSelect = document.createElement('select');
    originSelect.id = 'order-origin';
    originSelect.name = 'origin';
    originSelect.setAttribute('aria-label', 'Country / Origin (Optional)');
    const originBlank = document.createElement('option');
    originBlank.value = '';
    originBlank.textContent = 'No preference (Optional)';
    originSelect.append(originBlank);
    ['USA Used', 'UK Used', 'Europe Used'].forEach(originName => {
      const opt = document.createElement('option');
      opt.value = originName;
      opt.textContent = originName;
      if (preferredOrigin && originName.toLowerCase() === preferredOrigin.toLowerCase()) opt.selected = true;
      originSelect.append(opt);
    });
    if (preferredOrigin && !Array.from(originSelect.options).some(o => o.value.toLowerCase() === preferredOrigin.toLowerCase())) {
      const custom = document.createElement('option');
      custom.value = preferredOrigin;
      custom.textContent = preferredOrigin;
      custom.selected = true;
      originSelect.append(custom);
    }
    const syncOriginVisibility = () => {
      const show = supportsUsedOrigin(model.value.trim()) || Boolean(preferredOrigin);
      originLabel.hidden = !show;
      originSelect.hidden = !show;
      if (!show) originSelect.value = '';
    };
    syncOriginVisibility();
    submitBtn.before(originLabel, originSelect);

    model.addEventListener('change', () => {
      populateColorOptions(model.value, colorSelect.value);
      syncOriginVisibility();
    });
  }

  document.getElementById('phone-order-form').addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const orderType = surfaceOrder
      ? 'Microsoft Surface computer'
      : gamingOrder
      ? 'gaming machine'
      : macbookOrder
      ? 'Apple MacBook'
      : tabletOrder
      ? 'tablet'
      : tvOrder
      ? 'Smart TV'
      : livingOrder
      ? 'living room & furniture'
      : applianceOrder
      ? 'home appliance'
      : accessoriesOrder
      ? 'accessory'
      : networkingOrder
      ? 'networking equipment'
      : 'phone';

    const lines = [
      `Hello GMAX Center CMR, I would like to place a ${orderType} order.`,
      `Name: ${data.get('name')}`,
      `Phone number: ${data.get('number')}`,
      `Location: ${data.get('location')}`,
      `${surfaceOrder ? 'Surface model' : gamingOrder ? 'Gaming machine family' : macbookOrder ? 'MacBook model' : tabletOrder ? 'Tablet model' : tvOrder ? 'Smart TV model' : livingOrder ? 'Item / Model' : applianceOrder ? 'Appliance model' : networkingOrder ? 'Equipment' : 'Phone model'}: ${data.get('model')}`,
      `${surfaceOrder ? 'Configuration' : gamingOrder ? 'Preferred graphics card (subject to model availability)' : macbookOrder ? 'Configuration (RAM & SSD)' : tvOrder ? 'Screen size' : livingOrder ? 'Category' : applianceOrder ? 'Category' : networkingOrder ? 'Equipment type' : 'Storage'}: ${data.get('storage')}`
    ];
    const selectedColor = String(data.has('color') ? data.get('color') : (preferredColor || '')).trim();
    const selectedOrigin = String(data.has('origin') ? data.get('origin') : (preferredOrigin || '')).trim();
    if (selectedColor) lines.push(`Preferred color: ${selectedColor}`);
    if (selectedOrigin) lines.push(`Origin / condition: ${selectedOrigin}`);

    const email = data.get('email');
    if (email) {
      lines.splice(2, 0, `Email: ${email}`);
    }

    if (tabletOrder && brand) {
      lines.push(`Brand: ${brand}`);
    }
    if (gamingOrder && brand) {
      lines.push(`Brand / series: ${brand}`);
      lines.push(`Preferred specifications: ${data.get('preferredSpecifications') || 'No additional preferences'}`);
    }
    if (surfaceOrder && brand) {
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
