(() => {
  const params = new URLSearchParams(location.search);
  const section = (params.get('section') || 'networking').toLowerCase();
  const categoryFilter = (params.get('category') || '').trim();
  const brandFilter = (params.get('brand') || '').trim();

  const eyebrowEl = document.getElementById('category-eyebrow');
  const titleEl = document.getElementById('category-title');
  const subtitleEl = document.getElementById('category-subtitle');
  const fullLinkEl = document.getElementById('category-full-link');
  const searchInput = document.getElementById('category-local-search');
  const subfiltersEl = document.getElementById('category-subfilters');
  const countEl = document.getElementById('category-count');
  const gridEl = document.getElementById('category-grid');
  const emptyEl = document.getElementById('category-empty');

  const safe = value => String(value || '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Could not load catalog script: ${src}`));
      document.head.append(script);
    });
  }

  function highlightNavForSection(navHref) {
    document.querySelectorAll('#main-nav .nav-dropdown-trigger').forEach(link => {
      const href = (link.getAttribute('href') || '').split('#')[0].split('?')[0];
      link.classList.toggle('active', href === navHref);
    });
  }

  function buildMeta() {
    if (section === 'networking') {
      const label = categoryFilter === 'Router'
        ? 'Routers'
        : categoryFilter === 'Switch'
        ? 'Switches'
        : brandFilter
        ? brandFilter
        : 'Networking & Starlink';
      return {
        eyebrow: `NETWORKING · ${label.toUpperCase()}`,
        title: label,
        subtitle: 'Tap any product photo or ORDER NOW button for full technical specifications and ordering.',
        fullHref: 'networking.html#network-products',
        fullLabel: 'View all Networking & Starlink',
        navHref: 'networking.html',
        gridClass: 'network-product-grid',
        scripts: ['networking-products.js?v=11']
      };
    }

    if (section === 'phones') {
      const label = brandFilter === 'Apple' ? 'iPhone' : brandFilter === 'Google' ? 'Google Pixel' : brandFilter || 'Phones';
      return {
        eyebrow: `PHONES · ${label.toUpperCase()}`,
        title: `${label} Phones`,
        subtitle: 'Compare models, displays, chipsets and storage options. Tap any phone to view full specs and order.',
        fullHref: 'phones.html#phone-catalog',
        fullLabel: 'View all Phones',
        navHref: 'phones.html',
        gridClass: 'phone-grid',
        scripts: ['phone-images.js', 'phones-catalog.js?v=2']
      };
    }

    if (section === 'tablets') {
      const label = brandFilter === 'Apple' ? 'iPad' : brandFilter ? `${brandFilter} Tablets` : 'iPads & Tablets';
      return {
        eyebrow: `IPADS & TABLETS · ${label.toUpperCase()}`,
        title: label,
        subtitle: 'Tap any tablet photo or ORDER NOW button to view full specifications and storage choices.',
        fullHref: 'tablets.html#tablet-catalog',
        fullLabel: 'View all iPads & Tablets',
        navHref: 'tablets.html',
        gridClass: 'phone-grid tablet-grid',
        scripts: ['tablets-catalog.js']
      };
    }

    if (section === 'macbooks') {
      return {
        eyebrow: 'COMPUTERS · MACBOOKS',
        title: 'Apple MacBooks',
        subtitle: 'Browse MacBook Neo, MacBook Air and MacBook Pro configurations from 2018 to 2026.',
        fullHref: 'computers.html#macbook-catalog',
        fullLabel: 'View all Computers',
        navHref: 'computers.html',
        gridClass: 'appliance-grid',
        scripts: ['computers-catalog.js?v=4']
      };
    }

    if (section === 'surface') {
      return {
        eyebrow: 'COMPUTERS · MICROSOFT SURFACE',
        title: 'Microsoft Surface',
        subtitle: 'Browse Surface Pro, Surface Laptop, Surface Book, Laptop Studio and Surface Studio models.',
        fullHref: 'computers.html#surface-catalog',
        fullLabel: 'View all Computers',
        navHref: 'computers.html',
        gridClass: 'appliance-grid',
        scripts: ['computers-catalog.js?v=4']
      };
    }

    if (section === 'gaming') {
      return {
        eyebrow: 'COMPUTERS · GAMING / HIGH PERFORMANCE',
        title: 'Gaming & High-Performance PCs',
        subtitle: 'Browse gaming laptops and mobile workstations by brand and NVIDIA GeForce RTX graphics.',
        fullHref: 'computers.html#gaming-machines',
        fullLabel: 'View all Computers',
        navHref: 'computers.html',
        gridClass: 'gaming-spec-list',
        scripts: ['computers-catalog.js?v=4']
      };
    }

    if (section === 'tvs') {
      const label = brandFilter ? `${brandFilter} Smart TVs` : 'Smart TVs';
      return {
        eyebrow: `SMART TVS · ${(brandFilter || 'ALL').toUpperCase()}`,
        title: label,
        subtitle: 'Compare screen sizes and display technologies. Tap any TV for full specifications and ordering.',
        fullHref: 'smart-tvs.html#smart-tv-catalog',
        fullLabel: 'View all Smart TVs',
        navHref: 'smart-tvs.html',
        gridClass: 'appliance-grid',
        scripts: ['smart-tvs-catalog.js']
      };
    }

    if (section === 'accessories') {
      const label = categoryFilter || 'Accessories';
      return {
        eyebrow: `ACCESSORIES · ${label.toUpperCase()}`,
        title: label,
        subtitle: 'Browse Soundcore by Anker, Sony WH-1000XM3 to XM6, oraimo, Anker GaN, Apple, Samsung, HiTHIUM, ColaSolar, EcoFlow and itel accessories.',
        fullHref: 'accessories.html#accessories-catalog',
        fullLabel: 'View all Accessories',
        navHref: 'accessories.html',
        gridClass: 'appliance-grid',
        scripts: ['accessories-catalog.js?v=7']
      };
    }

    return {
      eyebrow: 'HOME & LIVING · HOME APPLIANCES',
      title: 'Home Appliances',
      subtitle: 'Browse Hisense, Innova & Oscar refrigerators, microwaves, washers, cookers, blenders, fans and portable ACs.',
      fullHref: 'household-appliances.html#home-appliances',
      fullLabel: 'View all Home & Living',
      navHref: 'household-appliances.html',
      gridClass: 'appliance-grid',
      scripts: ['home-living-catalog.js']
    };
  }

  function buildItems(meta) {
    const data = window.GMAX_PRODUCT_DATA || {};

    if (section === 'networking') {
      const products = (data.networking && data.networking.products) || [];
      return products
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => (!categoryFilter || p[2].toLowerCase() === categoryFilter.toLowerCase()) && (!brandFilter || p[0].toLowerCase() === brandFilter.toLowerCase()))
        .map(({ p, idx }) => {
          const [brand, model, category, summary, specs, photo] = p;
          const detailUrl = `product-specifications.html?kind=networking&id=${idx}`;
          return {
            subGroup: categoryFilter ? brand : category,
            searchText: `${brand} ${model} ${category} ${summary} ${(specs || []).join(' ')}`.toLowerCase(),
            html: `<article class="network-product-card product-card">
              <figure class="network-product-photo"><a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(brand + ' ' + model)}"><div class="network-product-image"><img src="${safe(photo)}" alt="${safe(brand + ' ' + model)}" loading="lazy" decoding="async"></div></a></figure>
              <div class="network-product-info"><h3>${safe(brand + ' ' + model)}</h3><p class="network-product-speed">${safe(summary)}</p><a class="network-buy-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a></div>
            </article>`
          };
        });
    }

    if (section === 'phones') {
      const products = (data.phone && data.phone.products) || [];
      const photos = (data.phone && data.phone.photos) || {};
      return products
        .map((p, idx) => ({ p, idx }))
        .filter(({ p }) => !brandFilter || p.brand.toLowerCase() === brandFilter.toLowerCase())
        .map(({ p, idx }) => {
          const photo = photos[p.model] || { src: '', alt: p.model };
          const detailUrl = `product-specifications.html?kind=phone&id=${idx}`;
          const summary = `${p.display} · ${p.chipset} · ${p.camera} rear camera`;
          return {
            subGroup: p.year,
            searchText: `${p.brand} ${p.model} ${p.year} ${p.display} ${p.chipset} ${p.camera} ${(p.storage || []).join(' ')}`.toLowerCase(),
            html: `<article class="phone-card product-card">
              <figure class="phone-card-photo"><a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(p.model)}"><img src="${safe(photo.src)}" alt="${safe(photo.alt)}" loading="lazy" decoding="async"></a></figure>
              <div class="product-card-content"><h4>${safe(p.model)}</h4><p class="product-card-summary">${safe(summary)}</p><a class="phone-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a></div>
            </article>`
          };
        });
    }

    if (section === 'tablets') {
      const products = (data.tablet && data.tablet.products) || [];
      const photos = (data.tablet && data.tablet.photos) || {};
      return products
        .map((t, idx) => ({ t, idx }))
        .filter(({ t }) => !brandFilter || t.brand.toLowerCase() === brandFilter.toLowerCase())
        .map(({ t, idx }) => {
          const photo = photos[t.model];
          const detailUrl = `product-specifications.html?kind=tablet&id=${idx}`;
          const summary = `${t.display} · ${t.chipset} · ${t.camera} rear camera`;
          const photoMarkup = photo
            ? `<img class="tablet-product-photo" src="${safe(photo.src)}" alt="${safe(t.model)} product photo" loading="lazy" decoding="async">`
            : `<div class="tablet-illustration ${t.brand === 'Apple' ? 'tablet-apple' : 'tablet-samsung'}"><div class="tablet-device"><span class="tablet-camera-dot"></span><div class="tablet-screen"><span>${safe(t.brand === 'Apple' ? 'APPLE' : 'SAMSUNG')}</span><b>${safe(t.family)}</b><small>${safe(t.year)}</small></div></div></div>`;
          return {
            subGroup: t.family,
            searchText: `${t.brand} ${t.family} ${t.model} ${t.year} ${t.display} ${t.chipset} ${t.camera} ${(t.storage || []).join(' ')}`.toLowerCase(),
            html: `<article class="phone-card tablet-card product-card">
              <figure class="tablet-card-photo"><a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(t.model)}">${photoMarkup}</a></figure>
              <div class="product-card-content"><h4>${safe(t.model)}</h4><p class="product-card-summary">${safe(summary)}</p><a class="phone-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a></div>
            </article>`
          };
        });
    }

    if (section === 'macbooks') {
      const products = (data.macbook && data.macbook.products) || [];
      return products.map((mac, idx) => ({
        subGroup: mac.line,
        searchText: `${mac.line} ${mac.chipFamily} ${mac.model} ${mac.year} ${mac.size} ${mac.screenExact} ${mac.summary} ${mac.badge} ${(mac.specs || []).join(' ')}`.toLowerCase(),
        html: `<article class="appliance-card tv-card macbook-product-card">
          <figure class="appliance-photo"><a class="macbook-spec-toggle" href="macbook-specifications.html?model=${idx}" target="_blank" rel="noopener" aria-label="Open specifications for ${safe(mac.model)} in a new tab"><div class="appliance-image"><img src="${safe(mac.photo)}" alt="${safe(mac.model)}" loading="lazy" decoding="async" onerror="this.remove()"></div></a></figure>
          <div class="appliance-card-content"><h3>${safe(mac.model)}</h3><p class="appliance-summary">${safe(mac.summary)}</p><a class="tv-order-button product-spec-button" href="macbook-specifications.html?model=${idx}" target="_blank" rel="noopener">ORDER NOW</a></div>
        </article>`
      }));
    }

    if (section === 'surface') {
      const products = (data.surface && data.surface.products) || [];
      return products.map(item => {
        const configOptions = (item.specs || []).filter(spec => /^(?:Processor|Graphics|Core i\d)/i.test(spec));
        const detailQuery = new URLSearchParams({
          family: item.family,
          model: item.model,
          photo: item.photo,
          summary: item.summary,
          specs: JSON.stringify(item.specs || []),
          orderOptions: configOptions.join('|')
        });
        const detailsUrl = `surface-details.html?${detailQuery.toString()}`;
        const summary = (item.specs || []).slice(0, 3).join(' · ');
        return {
          subGroup: item.family,
          searchText: `${item.family} ${item.model} ${item.summary} ${(item.specs || []).join(' ')}`.toLowerCase(),
          html: `<article class="appliance-card surface-machine-card">
            <a class="appliance-photo surface-photo-link" href="${detailsUrl}" aria-label="View ${safe(item.model)} specifications"><div class="appliance-image"><img src="${safe(item.photo)}" alt="Microsoft ${safe(item.model)}" loading="lazy" decoding="async"></div></a>
            <div class="appliance-card-content"><div class="appliance-brand-line"><span>Microsoft</span><small>${safe(item.family)}</small></div><h3>${safe(item.model)}</h3><p class="appliance-summary">${safe(summary)}</p><a class="tv-order-button product-spec-button catalog-centered-button" href="${detailsUrl}">ORDER NOW</a></div>
          </article>`
        };
      });
    }

    if (section === 'gaming') {
      const products = (data.gaming && data.gaming.products) || [];
      const shortSpec = (item, label, max = 46) => {
        const row = (item.specs || []).find(([name]) => name === label);
        if (!row) return '';
        const value = row[1].split(';')[0].split(' (')[0].trim();
        return value.length > max ? value.slice(0, max - 1).trimEnd() + '...' : value;
      };
      return products.map(item => {
        const availabilityUrl = `gaming-details.html?${new URLSearchParams({ brand: item.brand, model: item.model, gpu: item.gpu, photo: item.photo, specs: JSON.stringify(item.specs || []) }).toString()}`;
        const summary = [shortSpec(item, 'Processor', 40), item.gpu, shortSpec(item, 'Memory', 32), shortSpec(item, 'Storage', 30)].filter(Boolean).join(' / ');
        return {
          subGroup: item.brand,
          searchText: `${item.brand} ${item.model} ${item.gpu} ${(item.specs || []).map(s => s.join(' ')).join(' ')}`.toLowerCase(),
          html: `<article class="gaming-compact-card">
            <a class="gaming-compact-photo" href="${availabilityUrl}" aria-label="View ${safe(item.model)} ${safe(item.gpu)} specifications"><img src="${safe(item.photo)}" alt="${safe(item.model)}" loading="lazy" decoding="async"></a>
            <div class="gaming-compact-info"><div class="appliance-brand-line"><span>${safe(item.brand)}</span></div><h3>${safe(item.model)}</h3><p class="gaming-compact-summary">${safe(summary)}</p><a class="tv-order-button product-spec-button gaming-availability-button" href="${availabilityUrl}">CHECK FOR AVAILABILITY</a></div>
          </article>`
        };
      });
    }

    if (section === 'tvs') {
      const products = (data.tv && data.tv.products) || [];
      return products
        .map((tv, idx) => ({ tv, idx }))
        .filter(({ tv }) => !brandFilter || tv.brand.toLowerCase() === brandFilter.toLowerCase())
        .map(({ tv, idx }) => {
          const detailUrl = `product-specifications.html?kind=tv&id=${idx}`;
          return {
            subGroup: tv.series,
            searchText: `${tv.brand} ${tv.series} ${tv.model} ${tv.size} ${tv.summary} ${(tv.specs || []).join(' ')}`.toLowerCase(),
            html: `<article class="appliance-card tv-card product-card">
              <figure class="appliance-photo"><a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(tv.brand + ' ' + tv.model)}"><div class="appliance-image"><img src="${safe(tv.photo)}" alt="${safe(tv.brand + ' ' + tv.model)}" loading="lazy" decoding="async" onerror="this.remove()"></div></a></figure>
              <div class="appliance-card-content"><h3>${safe(tv.brand + ' ' + tv.model)}</h3><p class="appliance-summary">${safe(tv.summary)}</p><a class="tv-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a></div>
            </article>`
          };
        });
    }

    if (section === 'accessories') {
      const products = (data.accessories && data.accessories.products) || [];
      return products
        .map((item, idx) => ({ item, idx }))
        .filter(({ item }) => (!categoryFilter || item.category.toLowerCase() === categoryFilter.toLowerCase()) && (!brandFilter || item.brand.toLowerCase() === brandFilter.toLowerCase()))
        .map(({ item, idx }) => {
          const detailUrl = `product-specifications.html?kind=accessories&id=${idx}`;
          return {
            subGroup: categoryFilter
              ? (categoryFilter.toLowerCase() === 'monitors' ? 'Monitors' : item.brand)
              : item.category,
            searchText: `${item.brand} ${item.category} ${item.model} ${item.badge || ''} ${item.summary} ${(item.specs || []).join(' ')}`.toLowerCase(),
            html: `<article class="appliance-card product-card">
              <figure class="appliance-photo"><a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(item.brand + ' ' + item.model)}"><div class="appliance-image"><img src="${safe(item.photo)}" alt="${safe(item.brand + ' ' + item.model)}" loading="lazy" decoding="async" onerror="this.remove()"></div></a></figure>
              <div class="appliance-card-content"><h3>${safe(item.brand + ' ' + item.model)}</h3><p class="appliance-summary">${safe(item.summary)}</p><a class="appliance-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a></div>
            </article>`
          };
        });
    }

    const products = (data.appliance && data.appliance.products) || [];
    return products.map((product, idx) => {
      const detailUrl = `product-specifications.html?kind=appliance&id=${idx}`;
      return {
        subGroup: product.category,
        searchText: `${product.brand} ${product.category} ${product.model} ${product.summary} ${product.badge || ''} ${(product.specs || []).join(' ')}`.toLowerCase(),
        html: `<article class="appliance-card product-card">
          <figure class="appliance-photo"><a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(product.brand + ' ' + product.model)}"><div class="appliance-image"><img src="${safe(product.photo)}" alt="${safe(product.brand + ' ' + product.model)}" loading="lazy" decoding="async" onerror="this.remove()"></div></a></figure>
          <div class="appliance-card-content"><h3>${safe(product.brand + ' ' + product.model)}</h3><p class="appliance-summary">${safe(product.summary)}</p><a class="appliance-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a></div>
        </article>`
      };
    });
  }

  async function init() {
    const meta = buildMeta();
    document.title = `${meta.title} | GMAX Center CMR`;
    eyebrowEl.textContent = meta.eyebrow;
    titleEl.textContent = meta.title;
    subtitleEl.textContent = meta.subtitle;
    fullLinkEl.href = meta.fullHref;
    fullLinkEl.textContent = meta.fullLabel;
    gridEl.className = meta.gridClass;
    highlightNavForSection(meta.navHref);

    for (const src of meta.scripts) {
      await loadScript(src);
    }

    const items = buildItems(meta);
    const groups = ['All', ...Array.from(new Set(items.map(i => i.subGroup).filter(Boolean)))];
    let selectedGroup = 'All';

    function renderSubfilters() {
      if (groups.length <= 2) {
        subfiltersEl.hidden = true;
        subfiltersEl.innerHTML = '';
        return;
      }
      subfiltersEl.hidden = false;
      subfiltersEl.innerHTML = groups.map(group => {
        const active = selectedGroup === group;
        return `<button type="button" class="appliance-filter${active ? ' active' : ''}" data-subgroup="${safe(group)}" aria-pressed="${active}">${safe(group)}</button>`;
      }).join('');
    }

    function render() {
      const q = (searchInput.value || '').trim().toLowerCase();
      const visible = items.filter(item =>
        (selectedGroup === 'All' || item.subGroup === selectedGroup) &&
        (!q || item.searchText.includes(q))
      );
      countEl.textContent = `Showing ${visible.length} of ${items.length} ${meta.title}`;
      gridEl.innerHTML = visible.map(item => item.html).join('');
      gridEl.hidden = visible.length === 0;
      emptyEl.hidden = visible.length > 0;
    }

    subfiltersEl.addEventListener('click', event => {
      const btn = event.target.closest('[data-subgroup]');
      if (!btn) return;
      selectedGroup = btn.dataset.subgroup;
      renderSubfilters();
      render();
    });

    searchInput.addEventListener('input', render);
    renderSubfilters();
    render();
  }

  init().catch(() => {
    emptyEl.hidden = false;
    emptyEl.textContent = 'Could not load this product selection. Please return to the main page.';
  });
})();
