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
  const promoBanners = [
    {
      brand: 'STARLINK KITS',
      kicker: 'HIGH SPEED',
      headline: 'STARLINK\nKITS',
      noteLabel: 'Cameroon',
      noteText: 'Install & Wi-Fi setup',
      href: 'networking.html#network-products',
      cta: 'Explore ↗',
      items: [
        { name: 'Standard\n4 X Kit', specs: 'Up to 297 m²\nRouter 3 · V4', tag: 'BEST SELLER', photo: 'assets/networking/starlink-standard-x.webp' },
        { name: 'Starlink\nMini Kit', specs: 'Portable Wi-Fi\nCompact dish', tag: 'PORTABLE', photo: 'assets/networking/starlink-mini.webp' }
      ]
    },
    {
      brand: 'STARLINK',
      kicker: 'ACCESSORIES',
      headline: 'MOUNTS &\nCABLES',
      noteLabel: '15m – 60m',
      noteText: 'Gen 3, V2 & pole mounts',
      href: 'networking.html#network-products',
      cta: 'Explore ↗',
      items: [
        { name: 'Pipe & Pole\nAdapters', specs: 'Standard 4 X &\nMini mounts', tag: 'MOUNTS', photo: 'assets/networking/starlink-standard-x-pipe-adapter.png' },
        { name: 'Gen 3 & V2\nCables', specs: '15m · 23m · 46m\n60m outdoor', tag: 'CABLES', photo: 'assets/networking/starlink-gen3-cable.webp' }
      ]
    },
    {
      brand: 'STARLINK POWER',
      kicker: 'POWER & WI-FI',
      headline: 'ADAPTORS\n& ROUTERS',
      noteLabel: 'Mini & V4',
      noteText: 'AC/DC & Router 3/Mini',
      href: 'networking.html#network-products',
      cta: 'Explore ↗',
      items: [
        { name: 'Universal &\nDC Adaptors', specs: '48V 144W &\nMini 30V PSU', tag: 'POWER', photo: 'assets/networking/starlink-third-party-universal-power-adapter.jpg' },
        { name: 'Mini PSU &\nRouter 3', specs: 'Genuine Mini\n& Gen 3 Wi-Fi', tag: 'ROUTERS', photo: 'assets/networking/starlink-mini-power-supply.jpg' }
      ]
    },
    {
      brand: 'TP-LINK · WAVLINK',
      kicker: 'NETWORK GEAR',
      headline: 'WI-FI 7 &\nOMADA APs',
      noteLabel: 'Home & Pro',
      noteText: 'Routers, switches & CPE',
      href: 'networking.html#network-products',
      cta: 'Explore ↗',
      items: [
        { name: 'Archer\nBE550 Wi-Fi 7', specs: 'Tri-band 9.2G\n5 × 2.5G ports', tag: 'WI-FI 7', photo: 'assets/networking/tp-link-archer-be550.webp' },
        { name: 'Omada AP &\nPoE Switch', specs: 'Outdoor EAP\n& CPE bridges', tag: 'OMADA', photo: 'assets/networking/tp-link-omada-eap650-d120-outdoor.jpg' }
      ]
    },
    {
      brand: 'RTX 40 & 50 SERIES',
      kicker: 'HIGH PERFORMANCE',
      headline: 'GAMING\nMACHINES',
      noteLabel: '69 Configs',
      noteText: 'TUF, ROG, Alienware, Legion',
      href: 'computers.html#gaming-machines',
      cta: 'Explore ↗',
      items: [
        { name: 'ASUS TUF &\nROG Strix', specs: 'RTX 3050–5090\n144Hz–300Hz', tag: 'GAMING PC', photo: 'assets/computers/gaming/asus-tuf.jpg' },
        { name: 'Alienware &\nLegion Pro', specs: 'QHD+ OLED\nDDR5 · NVMe', tag: 'RTX 50', photo: 'assets/computers/gaming/alienware.png' }
      ]
    },
    {
      brand: 'PRO & GAMING',
      kicker: 'WORKSTATIONS',
      headline: 'PREDATOR\n& ZBOOK',
      noteLabel: 'RTX Ada/PRO',
      noteText: 'Acer, MSI, Dell & HP',
      href: 'computers.html#gaming-machines',
      cta: 'Explore ↗',
      items: [
        { name: 'Predator &\nMSI Raider', specs: 'Mini LED 18"\nUp to RTX 5090', tag: 'EXTREME', photo: 'assets/computers/gaming/acer-predator.png' },
        { name: 'Precision &\nZBook Fury', specs: 'RTX Ada &\nBlackwell PRO', tag: 'STUDIO', photo: 'assets/computers/gaming/dell-precision-5690.png' }
      ]
    },
    {
      brand: 'APPLE MACBOOKS',
      kicker: 'NEO · AIR · PRO',
      headline: 'MACBOOK\nLINEUP',
      noteLabel: '2018 – 2026',
      noteText: 'A18 Pro, M1–M6 & Intel',
      href: 'computers.html#macbook-catalog',
      cta: 'Explore ↗',
      items: [
        { name: 'MacBook\nNeo & Air', specs: 'A18 Pro / M4\n13.0" – 15.3"', tag: 'NEW 2026', photo: 'assets/macbooks/macbook-neo-13-2026.png' },
        { name: 'MacBook Pro\n14" & 16" M5', specs: 'Liquid XDR\nUp to 128GB', tag: 'PRO M5/M6', photo: 'assets/macbooks/macbook-pro-14-m5-2025.jpg' }
      ]
    },
    {
      brand: 'MICROSOFT',
      kicker: 'SURFACE FAMILY',
      headline: 'MICROSOFT\nSURFACE',
      noteLabel: '24 Models',
      noteText: 'Pro, Laptop, Book & Studio',
      href: 'computers.html#surface-catalog',
      cta: 'Explore ↗',
      items: [
        { name: 'Surface\nPro 11', specs: '13" 120Hz\nCopilot+ 2-in-1', tag: '2-IN-1', photo: 'assets/computers/surface/surface-pro-11.jpg' },
        { name: 'Laptop Studio\n& Book 3', specs: 'RTX Graphics\nTouchscreen', tag: 'CREATOR', photo: 'assets/computers/surface/surface-laptop-studio-2.png' }
      ]
    },
    {
      brand: 'IPHONE · GALAXY · PIXEL',
      kicker: 'GMAX PHONES',
      headline: 'FLAGSHIP\nPHONES',
      noteLabel: '75 Models',
      noteText: 'Warranty & setup included',
      href: 'phones.html#phone-catalog',
      cta: 'Explore ↗',
      items: [
        { name: 'iPhone 18\nPro Max', specs: '256GB – 2TB\nA20 Pro · 48MP', tag: 'NEW 2026', photo: 'assets/phones/iphone-18-pro-max.jpg' },
        { name: 'Galaxy S26 &\nPixel Fold', specs: '200MP Ultra &\nTensor Fold', tag: 'FLAGSHIP', photo: 'assets/phones/pixel-11-pro-fold.jpg' }
      ]
    },
    {
      brand: 'IPAD · GALAXY TAB',
      kicker: 'TABLET PICK',
      headline: 'IPADS &\nTABLETS',
      noteLabel: '50 Models',
      noteText: 'Air, Pro, Tab S & Tab A',
      href: 'tablets.html#tablet-catalog',
      cta: 'Explore ↗',
      items: [
        { name: 'iPad Pro\n13" M5', specs: 'Ultra Retina\nXDR OLED', tag: 'M5 PRO', photo: 'assets/tablets/apple/ipad-pro-m5-2025-13.png' },
        { name: 'Galaxy Tab\nS11 & A9+', specs: 'AMOLED 120Hz\n64GB – 1TB', tag: 'GALAXY TAB', photo: 'assets/tablets/samsung/official/galaxy-tab-s11.png' }
      ]
    },
    {
      brand: 'SAMSUNG · LG · TCL · HISENSE',
      kicker: '50" TO 115"',
      headline: 'SMART\nTV DEALS',
      noteLabel: '67 Models',
      noteText: 'OLED, QLED, QNED & MiniLED',
      href: 'smart-tvs.html#smart-tv-catalog',
      cta: 'Explore ↗',
      items: [
        { name: 'Samsung &\nLG OLED', specs: '4K 144Hz\nDolby Vision', tag: 'OLED 4K', photo: 'assets/smart-tvs/samsung-oled-55-s90d.jpg' },
        { name: 'TCL & Hisense\nMini-LED', specs: 'Google / VIDAA\nUp to 115"', tag: 'CINEMA', photo: 'assets/smart-tvs/tcl-google-50-p755.jpg' }
      ]
    },
    {
      brand: 'HISENSE · INNOVA · OSCAR',
      kicker: 'HOME APPLIANCES',
      headline: 'COOLING &\nKITCHEN',
      noteLabel: '52 Models',
      noteText: 'Fridges, ACs, Washers, Fans',
      href: 'household-appliances.html#home-appliances',
      cta: 'Explore ↗',
      items: [
        { name: 'Hisense\nFridges', specs: 'Low Noise\nEnergy Saver', tag: 'APPLIANCE', photo: 'assets/appliances/hisense-rd-16dr4sa.jpg' },
        { name: 'Standing ACs\n& Fans', specs: '9000–12000 BTU\nPortable AC', tag: 'COOLING', photo: 'assets/appliances/hisense-ap12-ac.jpg' }
      ]
    },
    {
      brand: 'LIVING & WORKSPACE',
      kicker: 'HOME SETUP',
      headline: 'FURNITURE\n& DESKS',
      noteLabel: 'Verified Size',
      noteText: 'TV stands, carpets & RGB desks',
      href: 'household-appliances.html#living-room-catalog',
      cta: 'Explore ↗',
      items: [
        { name: 'TV Stands &\nCenter Tables', specs: 'Up to 85" TV\nModern Salon', tag: 'FURNITURE', photo: 'assets/living-room/tv-stand-cronos.jpg' },
        { name: 'Electric RGB\nGaming Desk', specs: '140 × 70 cm\nSit-Stand Lift', tag: 'GAMING DESK', photo: 'assets/living-room/gaming-desk-electric-rgb.webp' }
      ]
    }
  ];

  for (let i = promoBanners.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [promoBanners[i], promoBanners[j]] = [promoBanners[j], promoBanners[i]];
  }
  let activeIndex = 0;
  const stageWrap = document.createElement('div');
  stageWrap.className = 'hero-promo-stage';

  function buildBanner(idx) {
    const slide = promoBanners[idx];
    const banner = document.createElement('a');
    banner.className = 'hero-promo-banner';
    banner.href = slide.href;
    banner.setAttribute('aria-label', `${slide.headline.replace('\n', ' ')} — ${slide.brand}`);

    const left = document.createElement('div');
    left.className = 'promo-left';

    const brandTag = document.createElement('span');
    brandTag.className = 'promo-shop-tag';
    brandTag.textContent = 'GMAX';

    const badge = document.createElement('div');
    badge.className = 'promo-ribbon';
    badge.innerHTML = `<small>${slide.kicker}</small><strong>${slide.headline.replace('\n', '<br>')}</strong>`;

    const note = document.createElement('div');
    note.className = 'promo-note-box';
    note.innerHTML = `<small>${slide.noteLabel}</small><span>${slide.noteText}</span>`;

    left.append(brandTag, badge, note);

    const stage = document.createElement('div');
    stage.className = 'promo-stage';

    const topBrand = document.createElement('span');
    topBrand.className = 'promo-brand-corner';
    topBrand.textContent = slide.brand;
    stage.append(topBrand);

    const pair = document.createElement('div');
    pair.className = 'promo-products';

    slide.items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'promo-item';

      const title = document.createElement('strong');
      title.className = 'promo-item-title';
      title.innerHTML = item.name.replace('\n', '<br>');

      const body = document.createElement('div');
      body.className = 'promo-item-body';

      const specBox = document.createElement('div');
      specBox.className = 'promo-item-meta';
      const specs = document.createElement('span');
      specs.className = 'promo-item-specs';
      specs.innerHTML = item.specs.replace('\n', '<br>');
      const tag = document.createElement('b');
      tag.className = 'promo-item-tag';
      tag.textContent = item.tag;
      specBox.append(specs, tag);

      const imgWrap = document.createElement('div');
      imgWrap.className = 'promo-item-photo';
      const img = document.createElement('img');
      img.src = item.photo;
      img.alt = item.name.replace('\n', ' ');
      img.loading = 'eager';
      imgWrap.append(img);

      body.append(specBox, imgWrap);
      card.append(title, body);
      pair.append(card);
    });

    const cta = document.createElement('span');
    cta.className = 'promo-cta-pill';
    cta.textContent = slide.cta;

    stage.append(pair, cta);
    banner.append(left, stage);
    return banner;
  }

  let currentBanner = buildBanner(activeIndex);
  stageWrap.append(currentBanner);
  homeHeroArt.replaceChildren(stageWrap);

  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let paused = false;
    stageWrap.addEventListener('mouseenter', () => { paused = true; });
    stageWrap.addEventListener('mouseleave', () => { paused = false; });
    setInterval(() => {
      if (paused) return;
      activeIndex = (activeIndex + 1) % promoBanners.length;
      const outgoing = currentBanner;
      const incoming = buildBanner(activeIndex);
      outgoing.classList.add('is-leaving-left');
      incoming.classList.add('is-entering-right');
      stageWrap.append(incoming);
      currentBanner = incoming;

      let cleaned = false;
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        outgoing.remove();
        incoming.classList.remove('is-entering-right');
      };
      outgoing.addEventListener('animationend', cleanup, { once: true });
      setTimeout(cleanup, 650);
    }, 4500);
  }
}
const servicePhotos = [
  sitePhotos.network,
  {src:'assets/phones/iphone-18-pro-max.jpg', alt:'iPhone 18 Pro Max in deep red, front and back'},
  {src:'assets/macbooks/macbook-pro-16-m4-2024.jpg', alt:'2024 MacBook Pro with M4 chip'},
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

