(() => {
  const params = new URLSearchParams(window.location.search);
  const kind = params.get('kind');
  const productIndex = Number(params.get('id'));
  const content = document.getElementById('product-detail-content');
  const error = document.getElementById('product-detail-error');
  const back = document.getElementById('product-detail-back');

  const catalogs = {
    phone: { scripts: ['phone-images.js', 'phones-catalog.js?v=2'], back: ['phones.html#phone-catalog', 'Back to Phones'] },
    tablet: { scripts: ['tablets-catalog.js'], back: ['tablets.html#tablet-catalog', 'Back to iPads & Tablets'] },
    tv: { scripts: ['smart-tvs-catalog.js'], back: ['smart-tvs.html#smart-tv-catalog', 'Back to Smart TVs'] },
    appliance: { scripts: ['home-living-catalog.js'], back: ['household-appliances.html#home-appliances', 'Back to Appliances'] },
    living: { scripts: ['home-living-catalog.js'], back: ['household-appliances.html#living-room-catalog', 'Back to Home & Living'] },
    accessories: { scripts: ['accessories-catalog.js?v=8'], back: ['accessories.html#accessories-catalog', 'Back to Accessories'] },
    networking: { scripts: ['networking-products.js?v=11'], back: ['networking.html#network-products', 'Back to Networking'] }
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
        eyebrow: product.brand,
        summary: `${product.display} · ${product.chipset} · ${product.camera} rear camera`,
        photo: registry.photos[product.model].src,
        gallery: product.gallery || registry.photos[product.model].gallery,
        specs: [
          `Brand: ${product.brand}`,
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
        gallery: product.gallery || (registry.photos[product.model] && registry.photos[product.model].gallery),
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
        gallery: product.gallery,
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
        gallery: product.gallery,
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
        gallery: product.gallery,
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
        gallery: product.gallery,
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
      gallery: product.gallery,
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
    const navTarget = config.back[0].split('#')[0];
    document.querySelectorAll('#main-nav > a').forEach(link => {
      const linkTarget = (link.getAttribute('href') || '').split('#')[0].split('?')[0];
      link.classList.toggle('active', linkTarget === navTarget);
    });

    try {
      for (const script of config.scripts) await loadScript(script);

      const registry = window.GMAX_PRODUCT_DATA && window.GMAX_PRODUCT_DATA[kind];
      const product = registry && registry.products[productIndex];
      if (!product) {
        showError('This product could not be found. Return to the catalog and choose a product.');
        return;
      }

      const detail = detailFor(kind, registry, product);
      const localGallery = window.GMAX_PRODUCT_GALLERIES && window.GMAX_PRODUCT_GALLERIES[`${kind}|${detail.title}`];
      if (localGallery && localGallery.length > 1) {
        const mergedGallery = [...localGallery, ...(detail.gallery || [])];
        detail.gallery = mergedGallery.filter((photo, index, list) => photo && photo.src && list.findIndex(candidate => candidate.src === photo.src) === index).slice(0, 5);
      }
      if (!detail.photo) {
        showError('A product photo is not available for this item. Return to the catalog and choose another product.');
        return;
      }

      document.title = `${detail.title} specifications | GMAX Center CMR`;
      document.getElementById('product-detail-eyebrow').textContent = detail.eyebrow;
      document.getElementById('product-detail-title').textContent = detail.title;
      document.getElementById('product-detail-summary').textContent = detail.summary;

      const gallery = document.getElementById('product-detail-gallery');
      const hero = gallery.querySelector('.product-gallery-main');
      const caption = gallery.querySelector('.product-gallery-caption');
      const thumbs = gallery.querySelector('.product-gallery-thumbnails');
      const photoSet = (detail.gallery || []).filter(photo => photo && photo.src);
      if (!photoSet.some(photo => photo.src === detail.photo)) photoSet.unshift({ src: detail.photo, label: 'Product view' });
      const uniquePhotos = photoSet.filter((photo, index, list) => list.findIndex(candidate => candidate.src === photo.src) === index).slice(0, 5);
      gallery.hidden = false;
      function selectPhoto(photo, button) {
        hero.src = photo.src;
        hero.alt = detail.title + ' - ' + photo.label;
        caption.textContent = photo.label;
        thumbs.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      }
      if (uniquePhotos.length > 1) {
        uniquePhotos.forEach((photo, index) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'product-gallery-thumb';
          button.setAttribute('aria-label', detail.title + ': ' + photo.label);
          button.setAttribute('aria-pressed', 'false');
          const thumb = document.createElement('img');
          thumb.src = photo.src;
          thumb.alt = '';
          thumb.loading = 'lazy';
          thumb.decoding = 'async';
          button.append(thumb);
          button.addEventListener('click', () => selectPhoto(photo, button));
          thumbs.append(button);
          if (index === 0) selectPhoto(photo, button);
        });
      } else {
        selectPhoto(uniquePhotos[0], null);
      }
      window.enableProductGalleryCarousel?.(thumbs);

      const order = document.getElementById('product-detail-order');
      order.href = detail.orderUrl;
      if (kind === 'tv') {
        const fullSpecifications = content.querySelector('.macbook-spec-list');
        const reasons = document.getElementById('product-detail-reasons-anchor');
        (reasons || fullSpecifications)?.after(order);
        order.classList.add('tv-spec-order');
      }
      if (kind === 'networking') order.classList.add('network-spec-order');
      if (kind === 'phone') {
        const colorField = document.getElementById('phone-color-field');
        const colorSelect = document.getElementById('phone-color-select');
        const availableColors = window.GMAX_PHONE_COLORS?.[detail.title] || [];
        colorSelect.replaceChildren();
        availableColors.forEach(color => {
          const option = document.createElement('option');
          option.value = color;
          option.textContent = color;
          colorSelect.append(option);
        });
        if (availableColors.length === 0) {
          const unavailable = document.createElement('option');
          unavailable.textContent = 'No verified colors listed';
          unavailable.value = '';
          colorSelect.append(unavailable);
        }
        colorSelect.disabled = availableColors.length === 0;
        colorField.hidden = false;
        const updatePhoneOrderColor = () => {
          const orderUrl = new URL(detail.orderUrl, window.location.href);
          orderUrl.searchParams.set('color', colorSelect.value);
          order.href = orderUrl.href;
        };
        colorSelect.addEventListener('change', updatePhoneOrderColor);
        updatePhoneOrderColor();
      }

      const specs = document.getElementById('product-detail-specs');
      for (const value of detail.specs) {
        const item = document.createElement('li');
        item.textContent = value;
        specs.append(item);
      }
      const productReasons = window.renderProductReasons(document.getElementById('product-detail-reasons-anchor'), {
        kind, title: detail.title, summary: detail.summary, specs: detail.specs
      });
      if (productReasons) content.append(productReasons);
      const mobileSpecsLayout = window.matchMedia('(max-width: 680px)');
      const detailColumn = content.firstElementChild;
      const placeGalleryForViewport = () => {
        if (mobileSpecsLayout.matches && kind === 'tv') {
          document.getElementById('product-detail-title').after(gallery);
          gallery.append(order);
        } else if (mobileSpecsLayout.matches) {
          const fullSpecifications = content.querySelector('.macbook-spec-list');
          detailColumn.insertBefore(order, fullSpecifications);
          detailColumn.insertBefore(gallery, order);
        } else {
          content.append(gallery);
          gallery.append(order);
          if (productReasons) gallery.after(productReasons);
        }
      };
      placeGalleryForViewport();
      mobileSpecsLayout.addEventListener('change', placeGalleryForViewport);
      content.hidden = false;
    } catch (loadError) {
      console.error(loadError);
      showError('Product specifications could not be loaded. Please return to the catalog and try again.');
    }
  }

  render();
})();
