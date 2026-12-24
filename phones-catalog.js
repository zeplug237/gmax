(() => {
  const phones = [];
  const add = (brand, model, storage, display, chipset, camera, year) => phones.push({brand, model, storage, display, chipset, camera, year});

  // Samsung Galaxy S base, Plus and Ultra models. Chipsets can differ by sales region.
  const galaxy = [
    [20,'Exynos 990 / Snapdragon 865 (region dependent)',[['','6.2-inch AMOLED','12 + 64 + 12 MP'],['+','6.7-inch AMOLED','12 + 64 + 12 MP'],['Ultra','6.9-inch AMOLED','108 + 48 + 12 MP']], [['','128 GB'],['+','128 / 256 / 512 GB'],['Ultra','128 / 256 / 512 GB']]],
    [21,'Exynos 2100 / Snapdragon 888 (region dependent)',[['','6.2-inch AMOLED','12 + 64 + 12 MP'],['+','6.7-inch AMOLED','12 + 64 + 12 MP'],['Ultra','6.8-inch AMOLED','108 + 10 + 10 + 12 MP']], [['','128 / 256 GB'],['+','128 / 256 GB'],['Ultra','128 / 256 / 512 GB']]],
    [22,'Exynos 2200 / Snapdragon 8 Gen 1 (region dependent)',[['','6.1-inch AMOLED','50 + 10 + 12 MP'],['+','6.6-inch AMOLED','50 + 10 + 12 MP'],['Ultra','6.8-inch AMOLED','108 + 10 + 10 + 12 MP']], [['','128 / 256 GB'],['+','128 / 256 GB'],['Ultra','128 / 256 / 512 GB / 1 TB']]],
    [23,'Snapdragon 8 Gen 2 for Galaxy', [['','6.1-inch AMOLED','50 + 10 + 12 MP'],['+','6.6-inch AMOLED','50 + 10 + 12 MP'],['Ultra','6.8-inch AMOLED','200 + 10 + 10 + 12 MP']], [['','128 / 256 / 512 GB'],['+','256 / 512 GB'],['Ultra','256 / 512 GB / 1 TB']]],
    [24,'Snapdragon 8 Gen 3 / Exynos 2400 (region dependent)',[['','6.2-inch AMOLED','50 + 10 + 12 MP'],['+','6.7-inch AMOLED','50 + 10 + 12 MP'],['Ultra','6.8-inch AMOLED','200 + 10 + 12 + 50 MP']], [['','128 / 256 / 512 GB'],['+','256 / 512 GB'],['Ultra','256 / 512 GB / 1 TB']]],
    [25,'Snapdragon 8 Elite for Galaxy', [['','6.2-inch AMOLED','50 + 10 + 12 MP'],['+','6.7-inch AMOLED','50 + 10 + 12 MP'],['Ultra','6.9-inch AMOLED','200 + 50 + 10 + 50 MP']], [['','128 / 256 GB'],['+','256 / 512 GB'],['Ultra','256 / 512 GB / 1 TB']]],
    [26,'Snapdragon 8 Elite Gen 5 / Exynos 2600 (region dependent)',[['','6.3-inch AMOLED','50 MP triple camera'],['+','6.7-inch AMOLED','50 MP triple camera'],['Ultra','6.9-inch AMOLED','200 MP quad camera']], [['','256 / 512 GB'],['+','256 / 512 GB'],['Ultra','256 / 512 GB / 1 TB']]]
  ];
  galaxy.forEach(([year, chip, variants, capacities]) => variants.forEach(([suffix, screen, cam], i) => { const modelSuffix = suffix === '+' ? ' Plus' : suffix ? ` ${suffix}` : ''; add('Samsung',`Samsung Galaxy S${year}${modelSuffix}`,capacities[i][1].split(' / ').map(x=>x.trim().endsWith('GB') ? x.trim() : `${x.trim()} GB`),screen,chip,cam,2000+year); }));

  const iphones = [
    [11,'A13 Bionic',[['','6.1-inch LCD','12 + 12 MP'],['Pro','5.8-inch OLED','12 + 12 + 12 MP'],['Pro Max','6.5-inch OLED','12 + 12 + 12 MP']], [['64','128','256'],['64','256','512'],['64','256','512']]],
    [12,'A14 Bionic',[['mini','5.4-inch OLED','12 + 12 MP'],['','6.1-inch OLED','12 + 12 MP'],['Pro','6.1-inch OLED','12 + 12 + 12 MP'],['Pro Max','6.7-inch OLED','12 + 12 + 12 MP']], [['64','128','256'],['64','128','256'],['128','256','512'],['128','256','512']]],
    [13,'A15 Bionic',[['mini','5.4-inch OLED','12 + 12 MP'],['','6.1-inch OLED','12 + 12 MP'],['Pro','6.1-inch OLED, 120 Hz','12 + 12 + 12 MP'],['Pro Max','6.7-inch OLED, 120 Hz','12 + 12 + 12 MP']], [['128','256','512'],['128','256','512'],['128','256','512','1 TB'],['128','256','512','1 TB']]],
    [14,'A15 Bionic (standard) / A16 Bionic (Pro)',[['','6.1-inch OLED','12 + 12 MP'],['Plus','6.7-inch OLED','12 + 12 MP'],['Pro','6.1-inch OLED, 120 Hz','48 + 12 + 12 MP'],['Pro Max','6.7-inch OLED, 120 Hz','48 + 12 + 12 MP']], [['128','256','512'],['128','256','512'],['128','256','512','1 TB'],['128','256','512','1 TB']]],
    [15,'A16 Bionic (standard) / A17 Pro', [['','6.1-inch OLED','48 + 12 MP'],['Plus','6.7-inch OLED','48 + 12 MP'],['Pro','6.1-inch OLED, 120 Hz','48 + 12 + 12 MP'],['Pro Max','6.7-inch OLED, 120 Hz','48 + 12 + 12 MP']], [['128','256','512'],['128','256','512'],['128','256','512','1 TB'],['256','512','1 TB']]],
    [16,'A18 (standard) / A18 Pro', [['','6.1-inch OLED','48 + 12 MP'],['Plus','6.7-inch OLED','48 + 12 MP'],['Pro','6.3-inch OLED, 120 Hz','48 + 48 + 12 MP'],['Pro Max','6.9-inch OLED, 120 Hz','48 + 48 + 12 MP']], [['128','256','512'],['128','256','512'],['128','256','512','1 TB'],['256','512','1 TB']]],
    [17,'A19 (standard/Air) / A19 Pro', [['','6.3-inch OLED','48 + 48 MP'],['Air','6.5-inch OLED, 120 Hz','48 MP'],['Pro','6.3-inch OLED, 120 Hz','48 MP triple camera'],['Pro Max','6.9-inch OLED, 120 Hz','48 MP triple camera']], [['256','512'],['256','512','1 TB'],['256','512','1 TB'],['256','512','1 TB','2 TB']]],
    [18,'A20 Pro', [['Pro','6.3-inch OLED, 120 Hz','48 MP triple camera'],['Pro Max','6.9-inch OLED, 120 Hz','48 MP triple camera']], [['256','512','1 TB','2 TB'],['256','512','1 TB','2 TB']]]
  ];
  iphones.forEach(([year, chip, variants, capacities]) => variants.forEach(([suffix, screen, cam], i) => add('Apple',`iPhone ${year}${suffix ? ` ${suffix}` : ''}`,capacities[i].map(x=>`${x} GB`),screen,chip,cam,2000+year)));
  add('Apple','iPhone Duo',['256 GB','512 GB','1 TB','2 TB'],'7.6-inch inner / 5.4-inch outer OLED, ProMotion up to 120 Hz','Apple A20 Pro','48 + 48 MP',2026);

  const pixel = [
    [6,'Google Tensor', [['','6.4-inch OLED','50 + 12 MP'],['Pro','6.7-inch OLED, 120 Hz','50 + 48 + 12 MP']], [['128','256'],['128','256','512']]],
    [6,'Google Tensor', [['a','6.1-inch OLED','12.2 + 12 MP']], [['128']]],
    [7,'Google Tensor G2', [['','6.3-inch OLED','50 + 12 MP'],['Pro','6.7-inch OLED, 120 Hz','50 + 48 + 12 MP'],['a','6.1-inch OLED','64 + 13 MP']], [['128','256'],['128','256','512'],['128']]],
    [7,'Google Tensor G2', [['Fold','7.6-inch inner / 5.8-inch outer OLED','48 + 10.8 + 10.8 MP']], [['256','512']]],
    [8,'Google Tensor G3', [['','6.2-inch OLED','50 + 12 MP'],['Pro','6.7-inch OLED, 120 Hz','50 + 48 + 48 MP'],['a','6.1-inch OLED','64 + 13 MP']], [['128','256'],['128','256','512','1 TB'],['128','256']]],
    [9,'Google Tensor G4', [['','6.3-inch OLED','50 + 48 MP'],['Pro','6.3-inch OLED, 120 Hz','50 + 48 + 48 MP'],['Pro XL','6.8-inch OLED, 120 Hz','50 + 48 + 48 MP'],['Pro Fold','8.0-inch inner / 6.3-inch outer OLED','48 + 10.8 + 10.5 MP'],['a','6.3-inch OLED','48 + 13 MP']], [['128','256'],['128','256','512','1 TB'],['128','256','512','1 TB'],['256','512'],['128','256']]],
    [10,'Google Tensor G5', [['','6.3-inch OLED','48 + 13 + 10.8 MP'],['Pro','6.3-inch OLED, 120 Hz','50 + 48 + 48 MP'],['Pro XL','6.8-inch OLED, 120 Hz','50 + 48 + 48 MP'],['Pro Fold','8.0-inch inner / 6.4-inch outer OLED','48 + 10.8 + 10.5 MP'],['a','6.3-inch OLED','48 + 13 MP']], [['128','256'],['128','256','512'],['256','512','1 TB'],['256','512','1 TB'],['128','256']]],
    [11,'Google Tensor G6', [['','6.3-inch OLED','50 MP triple camera'],['Pro','6.3-inch OLED, 120 Hz','50 + 48 + 48 MP'],['Pro XL','6.8-inch OLED, 120 Hz','50 + 48 + 48 MP'],['Pro Fold','8.0-inch inner / 6.5-inch outer OLED','48 + 10.5 + 10.8 MP']], [['256','512'],['256','512','1 TB'],['256','512','1 TB'],['256','512','1 TB']]]
  ];
  pixel.forEach(([year, chip, variants, capacities]) => variants.forEach(([suffix, screen, cam], i) => {
    const name = suffix === 'a' ? `Google Pixel ${year}a` : year === 7 && suffix === 'Fold' ? 'Google Pixel Fold' : `Google Pixel ${year}${suffix ? ` ${suffix}` : ''}`;
    add('Google',name,capacities[i].map(x=>`${x} GB`),screen,chip,cam,2000+year);
  }));

  window.GMAX_PRODUCT_DATA = window.GMAX_PRODUCT_DATA || {};
  window.GMAX_PRODUCT_DATA.phone = { products: phones, photos: window.GMAX_PHONE_IMAGES };

  const families = [
    {brand:'Samsung',heading:'Samsung Galaxy S series',intro:'Galaxy S20 through S26: base, Plus and Ultra models.'},
    {brand:'Apple',heading:'Apple iPhone',intro:'iPhone 11 through iPhone 18, including mini, Plus, Air, Pro and the foldable iPhone Duo.'},
    {brand:'Google',heading:'Google Pixel',intro:'Pixel 6a through Pixel 11 Pro Fold, including available A, Pro, XL and Fold models.'}
  ];
  const groups = document.getElementById('phone-groups');
  const count = document.getElementById('phone-count');
  const empty = document.getElementById('no-phone-results');
  const search = document.getElementById('phone-search');
  let selectedBrand = 'all';
  const safe = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  if (!groups || !count || !empty || !search) return;

  function render() {
    const query = search.value.trim().toLowerCase();
    const visible = phones.filter(p => (selectedBrand === 'all' || p.brand === selectedBrand) && `${p.brand} ${p.model} ${p.display} ${p.chipset} ${p.camera} ${p.storage.join(' ')}`.toLowerCase().includes(query));
    count.textContent = `${visible.length} phone models`;
    empty.hidden = visible.length > 0;
    groups.innerHTML = families.filter(f => selectedBrand === 'all' || f.brand === selectedBrand).map(f => {
      const list = visible.filter(p => p.brand === f.brand);
      if (!list.length) return '';
      return `<section class="phone-family"><div class="phone-family-heading"><div><span class="family-brand">${safe(f.brand)}</span><h3>${safe(f.heading)}</h3></div><p>${safe(f.intro)}</p></div><div class="phone-grid">${list.map(p => {
        const photo = window.GMAX_PHONE_IMAGES[p.model];
        const detailUrl = `product-specifications.html?kind=phone&id=${phones.indexOf(p)}`;
        const summary = `${p.display} · ${p.chipset} · ${p.camera} rear camera`;
        return `<article class="phone-card product-card">
          <figure class="phone-card-photo"><a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(p.model)}">
            <img src="${safe(photo.src)}" alt="${safe(photo.alt)}" loading="lazy" decoding="async">
          </a></figure>
          <div class="product-card-content"><h4>${safe(p.model)}</h4><p class="product-card-summary">${safe(summary)}</p>
            <a class="phone-order-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a>
          </div>
        </article>`;
      }).join('')}</div></section>`;
    }).join('');
  }
  document.querySelectorAll('.brand-filter').forEach(button => button.addEventListener('click', () => {
    selectedBrand = button.dataset.brand;
    document.querySelectorAll('.brand-filter').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    render();
  }));
  const urlParams = typeof URLSearchParams === 'function' && typeof location !== 'undefined' ? new URLSearchParams(location.search) : null;
  const initialQuery = urlParams ? (urlParams.get('q') || '').trim() : '';
  const initialBrand = urlParams ? (urlParams.get('brand') || '').trim() : '';
  if (initialQuery) search.value = initialQuery;
  if (initialBrand) {
    const buttons = document.querySelectorAll('.brand-filter');
    const matched = Array.from(buttons).find(button => button.dataset.brand.toLowerCase() === initialBrand.toLowerCase());
    if (matched) {
      selectedBrand = matched.dataset.brand;
      buttons.forEach(item => { const active = item === matched; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    }
  }
  search.addEventListener('input', render);
  render();
})();



