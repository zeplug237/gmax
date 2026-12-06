const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
}
const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.reveal').forEach((item, index) => {
  if (revealObserver) {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
    revealObserver.observe(item);
  } else item.classList.add('is-visible');
});
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const contactForm = document.querySelector('[data-whatsapp-form]');
if (contactForm) contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const message = `Hello GMAX Center CMR, my name is ${data.get('name')}. I need help with: ${data.get('topic')}. ${data.get('message')}`;
  window.open(`https://wa.me/23780320923?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

// Use local product photos so every page loads without a third-party image host.
const sitePhotos = {
  network: {src:'assets/networking/starlink-standard-x.webp', alt:'Starlink Standard X dish and kit'},
  phone: {src:'assets/phones/iphone-18-pro-max.jpg', alt:'iPhone 18 Pro Max'},
  computer: {src:'assets/macbooks/macbook-pro-14-m5-2025.jpg', alt:'MacBook Pro with M5 chip'},
  tv: {src:'assets/smart-tvs/samsung-oled-55-s90d.jpg', alt:'Samsung OLED television'},
  living: {src:'assets/living-room/center-table-704.jpg', alt:'Living room furniture'},
  samsung: {src:'assets/phones/galaxy-s26-ultra.png', alt:'Samsung Galaxy S26 Ultra'},
  apple: {src:'assets/phones/iphone-18-pro-max.jpg', alt:'iPhone 18 Pro Max'},
  google: {src:'assets/phones/pixel-11-pro-fold.jpg', alt:'Google Pixel 11 Pro Fold'}
};
function photoMarkup(photo, className) {
  const figure = document.createElement('figure');
  figure.className = className;
  const img = document.createElement('img');
  img.src = photo.src; img.alt = photo.alt; img.loading = 'lazy';
  figure.append(img);
  return figure;
}
const homeHeroArt = document.querySelector('.hero-art');
if (homeHeroArt) {
  const poster = document.createElement('section');
  poster.className = 'hero-product-poster';
  poster.setAttribute('aria-label', 'GMAX Center product collection: Starlink, routers, and MacBooks');

  const heading = document.createElement('div');
  heading.className = 'hero-poster-heading';
  heading.innerHTML = '<strong>GMAX CENTER CMR</strong><span>PRODUCTS FOR HOME, WORK & CONNECTIVITY</span>';

  const grid = document.createElement('div');
  grid.className = 'hero-poster-grid';
  const posterGroups = [
    {category: 'STARLINK KITS', models: 'Standard X · Mini · Gen 2', photos: ['assets/networking/starlink-standard-x.webp', 'assets/networking/starlink-mini-x.webp', 'assets/networking/starlink-gen2-v2.png'], href: 'networking.html'},
    {category: 'CABLES & MOUNTS', models: 'Gen 3 · V2 · Pipe adapter', photos: ['assets/networking/starlink-gen3-cable.webp', 'assets/networking/starlink-v2-15m-cable.png', 'assets/networking/starlink-standard-x-pipe-adapter.png'], href: 'networking.html'},
    {category: 'POWER & ROUTERS', models: 'Mini power · Universal · Router 3', photos: ['assets/networking/starlink-mini-power-supply.jpg', 'assets/networking/starlink-third-party-universal-power-adapter.jpg', 'assets/networking/starlink-router-3.png'], href: 'networking.html'},
    {category: 'NETWORKING & WI-FI', models: 'TP-Link routers · APs · Repeaters', photos: ['assets/networking/tp-link-archer-be550.webp', 'assets/networking/tp-link-omada-eap650-d120-outdoor.jpg', 'assets/networking/tp-link-re315.jpg'], href: 'networking.html#network-products'},
    {category: 'MACBOOKS', models: 'Neo · Air · Pro', photos: ['assets/macbooks/macbook-neo-13-2026.png', 'assets/macbooks/macbook-air-13-m4-2025.jpg', 'assets/macbooks/macbook-pro-14-m5-2025.jpg'], href: 'computers.html#macbook-catalog'},
    {category: 'MICROSOFT SURFACE', models: 'Surface Pro · Laptop · Book', photos: ['assets/computers/surface/surface-pro-11.jpg', 'assets/computers/surface/surface-laptop-7.jpg', 'assets/computers/surface/surface-book-3.jpg'], href: 'computers.html#surface-catalog'},
    {category: 'GAMING / HIGH PERFORMANCE', models: 'ASUS TUF · Alienware · Legion', photos: ['assets/computers/gaming/asus-tuf.jpg', 'assets/computers/gaming/alienware.png', 'assets/computers/gaming/lenovo-legion.jpg'], href: 'computers.html#gaming-machines'},
    {category: 'PHONES', models: 'iPhone · Galaxy · Pixel', photos: ['assets/phones/iphone-18-pro-max.jpg', 'assets/phones/galaxy-s26-ultra.png', 'assets/phones/pixel-11-pro-fold.jpg'], href: 'phones.html#phone-catalog'},
    {category: 'IPADS & TABLETS', models: 'iPad Pro · Galaxy Tab', photos: ['assets/tablets/apple/ipad-pro-m5-2025-13.png', 'assets/tablets/samsung/official/galaxy-tab-s11.png', 'assets/tablets/glotelho/galaxy-tab-a9-plus.jpg'], href: 'tablets.html#tablet-catalog'},
    {category: 'SMART TVs', models: 'Samsung · LG · TCL · Hisense', photos: ['assets/smart-tvs/samsung-oled-55-s90d.jpg', 'assets/smart-tvs/lg-oled-c4.jpg', 'assets/smart-tvs/tcl-google-50-p755.jpg'], href: 'smart-tvs.html#smart-tv-catalog'},
    {category: 'HOME & LIVING', models: 'Appliances · Tables · Furniture', photos: ['assets/living-room/center-table-704.jpg', 'assets/appliances/hisense-rd-16dr4sa.jpg', 'assets/living-room/tv-stand-703.png'], href: 'household-appliances.html'}
  ];
  posterGroups.forEach(group => {
    const column = document.createElement('a');
    column.className = 'hero-poster-item';
    column.href = group.href;
    column.setAttribute('aria-label', `${group.category}: ${group.models}`);
    const title = document.createElement('h3');
    title.textContent = group.category;
    const imageStrip = document.createElement('span');
    imageStrip.className = 'hero-poster-images';
    group.photos.forEach((src, index) => {
      const image = document.createElement('img');
      image.src = src;
      image.alt = `${group.category} product ${index + 1}`;
      image.loading = 'eager';
      imageStrip.append(image);
    });
    const modelList = document.createElement('p');
    modelList.className = 'hero-poster-model-list';
    modelList.textContent = group.models;
    column.append(title, imageStrip, modelList);
    grid.append(column);
  });

  poster.append(heading, grid);
  homeHeroArt.replaceChildren(poster);
}
const servicePhotos = [
  sitePhotos.network,
  {src:'assets/phones/iphone-18-pro-max.jpg', alt:'iPhone 18 Pro Max in deep red, front and back'},
  {src:'assets/macbooks/macbook-pro-14-m5-2025.jpg', alt:'14-inch MacBook Pro with M5 chip, released in 2025'},
  {src:'assets/smart-tvs/samsung-oled-55-s90d.jpg', alt:'Samsung OLED television displaying vivid purple imagery'},
  sitePhotos.living,
  {src:'assets/tablets/apple/ipad-pro-m5-2025-13.png', alt:'2025 iPad Pro with M5 chip in space black and silver'}
];
document.querySelectorAll('.service-visual').forEach((visual, index) => {
  const photo = servicePhotos[index];
  if (photo) visual.replaceChildren(photoMarkup(photo, 'service-photo'));
});
const pageKey = location.pathname.split('/').pop().replace('.html','');
const innerPhoto = ({networking:sitePhotos.network,phones:sitePhotos.phone,computers:sitePhotos.computer,'smart-tvs':sitePhotos.tv,'household-appliances':sitePhotos.living})[pageKey];
document.querySelectorAll('.inner-art').forEach(art => {
  if (innerPhoto) art.replaceChildren(photoMarkup(innerPhoto, 'inner-photo'));
});
const heroPhoto = pageKey === 'networking' ? sitePhotos.network : pageKey === 'phones' ? sitePhotos.phone : pageKey === 'computers' ? sitePhotos.computer : pageKey === 'smart-tvs' ? sitePhotos.tv : pageKey === 'household-appliances' ? sitePhotos.living : pageKey === 'contact' ? sitePhotos.network : null;
document.querySelectorAll('.page-hero').forEach(hero => {
  if (heroPhoto) {
    const image = document.createElement('img'); image.className = 'page-hero-photo'; image.src = heroPhoto.src; image.alt = heroPhoto.alt; image.loading = 'eager';
    hero.prepend(image);
  }
});

