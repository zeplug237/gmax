const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (nav) {
  const navSubmenus = {
    'networking.html': {
      title: 'Networking & Starlink',
      subtitle: 'Choose a networking equipment category or brand to browse.',
      allLabel: 'View all Networking & Starlink',
      items: [
        { label: 'Routers', desc: 'Wi-Fi 5, Wi-Fi 6 & Wi-Fi 7 routers', href: 'category.html?section=networking&category=Router' },
        { label: 'Switches', desc: 'Unmanaged & PoE Gigabit network switches', href: 'category.html?section=networking&category=Switch' },
        { label: 'Access points', desc: 'Indoor, outdoor and long-range Wi-Fi access points', href: 'networking.html?category=Access%20point#network-products' },
        { label: 'Repeaters', desc: 'TP-Link and Xiaomi Wi-Fi range extenders', href: 'networking.html?category=Repeater#network-products' },
        { label: 'Starlink', desc: 'Starlink kits, cables, mounts & power supplies', href: 'category.html?section=networking&brand=Starlink' },
        { label: 'MikroTik routers', desc: 'MikroTik router models and specifications', href: 'networking.html?brand=MikroTik#network-products' },
        { label: 'WiFiZone', desc: 'Hotspot bundles, voucher access and venue setup options', href: 'networking.html#wifizone' }
      ]
    },
    'phones.html': {
      title: 'Phones',
      subtitle: 'Select a phone brand to view available models and storage options.',
      allLabel: 'View all Phones',
      items: [
        { label: 'Samsung', desc: 'Galaxy S, Z Fold & Z Flip series', href: 'category.html?section=phones&brand=Samsung' },
        { label: 'iPhone', desc: 'Apple iPhone models & storage tiers', href: 'category.html?section=phones&brand=Apple' },
        { label: 'Google Pixel', desc: 'Google Pixel Pro, Fold & standard models', href: 'category.html?section=phones&brand=Google' }
      ]
    },
    'tablets.html': {
      title: 'iPads & Tablets',
      subtitle: 'Select Samsung tablets or Apple iPads.',
      allLabel: 'View all iPads & Tablets',
      items: [
        { label: 'Samsung', desc: 'Samsung Galaxy Tab S & Galaxy Tab A series', href: 'category.html?section=tablets&brand=Samsung' },
        { label: 'iPad', desc: 'Apple iPad Air & iPad Pro generations', href: 'category.html?section=tablets&brand=Apple' }
      ]
    },
    'computers.html': {
      title: 'Computers',
      subtitle: 'Select a computer collection to explore specifications and models.',
      allLabel: 'View all Computers',
      items: [
        { label: 'MacBooks', desc: 'MacBook Neo, MacBook Air & MacBook Pro', href: 'category.html?section=macbooks' },
        { label: 'Microsoft Surface', desc: 'Surface Pro, Laptop, Book, Studio & Laptop Studio', href: 'category.html?section=surface' },
        { label: 'Gaming / High Performance', desc: 'ASUS, Alienware, Acer, Lenovo, HP, MSI & Dell', href: 'category.html?section=gaming' }
      ]
    },
    'smart-tvs.html': {
      title: 'Smart TVs',
      subtitle: 'Choose a Smart TV brand from 50" up to 115".',
      allLabel: 'View all Smart TVs',
      items: [
        { label: 'LG', desc: 'LG UHD AI ThinQ, OLED & QNED MiniLED', href: 'category.html?section=tvs&brand=LG' },
        { label: 'Samsung', desc: 'Crystal UHD, OLED, QLED & Neo QLED', href: 'category.html?section=tvs&brand=Samsung' },
        { label: 'TCL', desc: 'TCL Google TV & QLED Smart TVs', href: 'category.html?section=tvs&brand=TCL' },
        { label: 'Hisense', desc: 'VIDAA, Google TV, QLED, ULED & Mini-LED', href: 'category.html?section=tvs&brand=Hisense' }
      ]
    },
    'household-appliances.html': {
      title: 'Home & Living',
      subtitle: 'Browse appliances and living essentials for your home.',
      allLabel: 'View all Home & Living',
      items: [
        { label: 'Home Appliances', desc: 'Fridges, microwaves, washers, cookers, fans & ACs', href: 'category.html?section=appliances' }
      ]
    },
    'accessories.html': {
      title: 'Accessories',
      subtitle: 'Browse headsets, speakers, chargers, power banks, power stations, monitors and more.',
      allLabel: 'View all Accessories',
      items: [
        { label: 'Headsets', desc: 'Soundcore by Anker, Sony WH-1000XM3 to XM6 & oraimo', href: 'category.html?section=accessories&category=Headsets' },
        { label: 'Speakers', desc: 'JBL, Harman Kardon Onyx Studio 9 & Soundcore by Anker speakers', href: 'category.html?section=accessories&category=Speakers' },
        { label: 'Monitors', desc: 'Browse every monitor together: Samsung, MSI, Dell, LG & more', href: 'category.html?section=accessories&category=Monitors' },
        { label: 'Chargers', desc: 'Anker 45W–160W GaN, iPhone (Apple) & Samsung chargers', href: 'category.html?section=accessories&category=Chargers' },
        { label: 'Power Banks', desc: 'Anker 737, Prime, Zolo, MagGo, oraimo PowerJet & itel Power Go', href: 'category.html?section=accessories&category=Power%20Banks' },
        { label: 'Power Stations', desc: 'HiTHIUM HeroEE, ColaSolar, EcoFlow, Anker SOLIX C1000 & itel Power Tank', href: 'category.html?section=accessories&category=Power%20Stations' }
      ]
    }
  };

  const escapeMenuHtml = value => String(value || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const headerEl = document.querySelector('.site-header');
  const isMobileViewport = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 980px)').matches
      : false;

  const syncNavTop = () => {
    if (!document.documentElement || !document.documentElement.style || !headerEl || !headerEl.getBoundingClientRect) return;
    const rect = headerEl.getBoundingClientRect();
    if (rect && typeof rect.bottom === 'number') {
      document.documentElement.style.setProperty('--gmax-nav-top', `${Math.max(0, Math.round(rect.bottom))}px`);
    }
  };

  const backdrop = document.createElement('div');
  backdrop.id = 'nav-backdrop';
  backdrop.className = 'nav-backdrop';
  backdrop.hidden = true;
  document.body.append(backdrop);

  const drillPanel = document.createElement('section');
  drillPanel.id = 'nav-drill-panel';
  drillPanel.className = 'nav-drill-panel';
  drillPanel.setAttribute('aria-label', 'Category menu');
  drillPanel.hidden = true;
  document.body.append(drillPanel);

  const desktopDropdown = document.createElement('div');
  desktopDropdown.id = 'nav-desktop-dropdown';
  desktopDropdown.className = 'nav-desktop-dropdown';
  desktopDropdown.setAttribute('aria-label', 'Category navigation');
  desktopDropdown.hidden = true;
  (headerEl || document.body).append(desktopDropdown);

  let activeTrigger = null;
  let desktopPinnedByClick = false;
  let desktopCloseTimer = 0;

  const syncBackdrop = () => {
    backdrop.hidden = drillPanel.hidden && !nav.classList.contains('open');
  };

  const closeDesktopDropdown = () => {
    clearTimeout(desktopCloseTimer);
    desktopPinnedByClick = false;
    desktopDropdown.hidden = true;
    desktopDropdown.innerHTML = '';
    if (activeTrigger && !isMobileViewport()) {
      activeTrigger.setAttribute('aria-expanded', 'false');
      activeTrigger = null;
    }
  };

  const closeDrillPanel = () => {
    drillPanel.hidden = true;
    drillPanel.innerHTML = '';
    if (activeTrigger && (isMobileViewport() || nav.classList.contains('open'))) {
      activeTrigger.setAttribute('aria-expanded', 'false');
      activeTrigger = null;
    }
    syncBackdrop();
  };

  const closeMobileMenuAll = () => {
    closeDrillPanel();
    nav.classList.remove('open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }
    syncBackdrop();
  };

  const openDesktopDropdown = (href, config, trigger, pinned = false) => {
    clearTimeout(desktopCloseTimer);
    closeDrillPanel();
    if (activeTrigger && activeTrigger !== trigger) {
      activeTrigger.setAttribute('aria-expanded', 'false');
    }
    activeTrigger = trigger;
    desktopPinnedByClick = pinned;
    trigger.setAttribute('aria-expanded', 'true');

    const linksHtml = config.items.map(item => `
      <a class="nav-desktop-link" href="${item.href}">${escapeMenuHtml(item.label)}</a>
    `).join('');

    desktopDropdown.innerHTML = `
      <div class="container nav-desktop-bar">
        <span class="nav-desktop-title">${escapeMenuHtml(config.title)}</span>
        <div class="nav-desktop-links">${linksHtml}</div>
        <a class="nav-desktop-all" href="${href}">${escapeMenuHtml(config.allLabel)} &rarr;</a>
      </div>
    `;
    desktopDropdown.hidden = false;
  };

  const openDrillPanel = (href, config, trigger) => {
    closeDesktopDropdown();
    syncNavTop();
    if (activeTrigger && activeTrigger !== trigger) {
      activeTrigger.setAttribute('aria-expanded', 'false');
    }
    activeTrigger = trigger;
    trigger.setAttribute('aria-expanded', 'true');

    const backLabel = 'Return to main menu';
    const itemsHtml = config.items.map(item => `
      <a class="nav-drill-link" href="${item.href}">${escapeMenuHtml(item.label)}</a>
    `).join('');

    drillPanel.innerHTML = `
      <div class="nav-drill-topbar">
        <button type="button" class="nav-drill-back" id="nav-drill-back">${backLabel}</button>
        <span class="nav-drill-title">${escapeMenuHtml(config.title)}</span>
      </div>
      <div class="nav-drill-list">
        ${itemsHtml}
        <a class="nav-drill-link nav-drill-link-all" href="${href}">${escapeMenuHtml(config.allLabel)} &rarr;</a>
      </div>
    `;
    drillPanel.hidden = false;
    syncBackdrop();

    const backBtn = document.getElementById('nav-drill-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        const returnFocus = activeTrigger;
        closeDrillPanel();
        if (returnFocus && returnFocus.focus) returnFocus.focus();
      });
    }
  };

  const scheduleDesktopClose = () => {
    if (desktopPinnedByClick) return;
    clearTimeout(desktopCloseTimer);
    desktopCloseTimer = setTimeout(closeDesktopDropdown, 280);
  };

  backdrop.addEventListener('click', closeMobileMenuAll);

  desktopDropdown.addEventListener('mouseenter', () => {
    clearTimeout(desktopCloseTimer);
  });

  if (headerEl) {
    headerEl.addEventListener('mouseleave', scheduleDesktopClose);
  } else {
    nav.addEventListener('mouseleave', scheduleDesktopClose);
    desktopDropdown.addEventListener('mouseleave', scheduleDesktopClose);
  }

  Array.from(nav.children).forEach(link => {
    if (link.tagName !== 'A') return;
    const href = (link.getAttribute('href') || '').split('#')[0].split('?')[0];
    const config = navSubmenus[href];
    if (!config) {
      const closeOnPointerEntry = () => {
        if (!isMobileViewport() && !desktopDropdown.hidden) closeDesktopDropdown();
      };
      link.addEventListener('pointerenter', closeOnPointerEntry);
      link.addEventListener('focus', closeOnPointerEntry);
      return;
    }

    link.classList.add('nav-dropdown-trigger');
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');

    const showDesktopMenu = () => {
      if (isMobileViewport() || nav.classList.contains('open')) return;
      openDesktopDropdown(href, config, link, false);
    };
    link.addEventListener('pointerenter', showDesktopMenu);
    link.addEventListener('focus', showDesktopMenu);

    link.addEventListener('click', event => {
      event.preventDefault();
      if (isMobileViewport() || nav.classList.contains('open')) {
        if (activeTrigger === link && !drillPanel.hidden) {
          closeDrillPanel();
        } else {
          openDrillPanel(href, config, link);
        }
        return;
      }
      if (activeTrigger === link && !desktopDropdown.hidden && desktopPinnedByClick) {
        closeDesktopDropdown();
      } else {
        openDesktopDropdown(href, config, link, true);
      }
    });
  });

  document.addEventListener('click', event => {
    if (!desktopDropdown.hidden && headerEl && headerEl.contains && !headerEl.contains(event.target)) {
      closeDesktopDropdown();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!desktopDropdown.hidden) closeDesktopDropdown();
    if (!drillPanel.hidden || nav.classList.contains('open')) closeMobileMenuAll();
  });

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('resize', () => {
      if (isMobileViewport()) {
        closeDesktopDropdown();
      } else {
        closeMobileMenuAll();
      }
    });
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const nextOpen = toggle.getAttribute('aria-expanded') !== 'true';
      if (nextOpen) {
        syncNavTop();
        closeDesktopDropdown();
        nav.classList.add('open');
      } else {
        closeMobileMenuAll();
        return;
      }
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation');
      syncBackdrop();
    });
    nav.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || link.classList.contains('nav-dropdown-trigger')) return;
      closeMobileMenuAll();
    });
  }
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
  img.src = photo.src; img.alt = photo.alt; img.loading = 'lazy'; img.decoding = 'async';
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
      cta: 'Explore',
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
      cta: 'Explore',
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
      cta: 'Explore',
      items: [
        { name: 'Universal &\nDC Adaptors', specs: '48V 144W &\nMini 30V PSU', tag: 'POWER', photo: 'assets/networking/starlink-third-party-universal-power-adapter.jpg' },
        { name: 'Mini PSU &\nRouter 3', specs: 'Genuine Mini\n& Gen 3 Wi-Fi', tag: 'ROUTERS', photo: 'assets/networking/starlink-mini-power-supply.jpg' }
      ]
    },
    {
      brand: 'TP-LINK · WI-FI 6 ROUTERS',
      kicker: 'NETWORK GEAR',
      headline: 'WI-FI 6 &\nOMADA APs',
      noteLabel: 'Home Wi-Fi',
      noteText: 'Dual-band router & Omada APs',
      href: 'networking.html#network-products',
      cta: 'Explore',
      items: [
        { name: 'Archer\nAX73 Wi-Fi 6', specs: 'AX5400 dual-band\n6 antennas', tag: 'WI-FI 6', photo: 'assets/networking/tp-link-archer-ax73.jpg' },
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
      cta: 'Explore',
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
      cta: 'Explore',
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
      cta: 'Explore',
      items: [
        { name: 'MacBook\nNeo & Air', specs: 'A18 Pro / M4\n13.0" – 15.3"', tag: 'NEW 2026', photo: 'assets/macbooks/macbook-neo-13-2026.png' },
        { name: 'MacBook Pro\n14" & 16" M5', specs: 'Liquid XDR\nUp to 128GB', tag: 'PRO M5/M6', photo: 'assets/macbooks/macbook-pro-14-m1-2021.jpg' }
      ]
    },
    {
      brand: 'MICROSOFT',
      kicker: 'SURFACE FAMILY',
      headline: 'MICROSOFT\nSURFACE',
      noteLabel: '27 Models',
      noteText: 'Pro, Laptop, Book & Studio',
      href: 'computers.html#surface-catalog',
      cta: 'Explore',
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
      cta: 'Explore',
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
      cta: 'Explore',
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
      cta: 'Explore',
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
      cta: 'Explore',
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
      cta: 'Explore',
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
      img.decoding = 'async';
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
      setTimeout(cleanup, 760);
    }, 3000);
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
    const image = document.createElement('img'); image.className = 'page-hero-photo'; image.src = heroPhoto.src; image.alt = heroPhoto.alt; image.loading = 'eager'; image.decoding = 'async';
    hero.prepend(image);
  }
});

function ensureGlobalSearchStrip() {
  if (document.getElementById('home-search-form')) return;
  const header = document.querySelector('.site-header');
  if (!header) return;
  const strip = document.createElement('section');
  strip.className = 'home-search-strip';
  strip.setAttribute('aria-label', 'Search products');
  strip.innerHTML = `
    <div class="container home-search-wrap">
      <form class="home-search-form" id="home-search-form" role="search">
        <span class="home-search-icon" aria-hidden="true">⌕</span>
        <input id="home-search-input" class="home-search-input" type="search" placeholder="What are you looking for ?" aria-label="What are you looking for ?" autocomplete="off">
        <button type="submit" class="home-search-submit">Search</button>
      </form>
      <div class="home-search-results" id="home-search-results" hidden></div>
    </div>
  `;
  header.insertAdjacentElement('afterend', strip);
}

ensureGlobalSearchStrip();

const homeSearchForm = document.getElementById('home-search-form');
const homeSearchInput = document.getElementById('home-search-input');
const homeSearchResults = document.getElementById('home-search-results');
if (homeSearchForm && homeSearchInput && homeSearchResults) {
  const escapeHtml = value => String(value || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const loadedScripts = new Set(
    Array.from(document.querySelectorAll('script[src]')).map(s => (s.getAttribute('src') || '').split('?')[0])
  );
  const scriptPromises = new Map();

  function loadCatalogScript(src) {
    if (loadedScripts.has(src)) return Promise.resolve();
    if (scriptPromises.has(src)) return scriptPromises.get(src);
    const promise = new Promise(resolve => {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = () => {
        loadedScripts.add(src);
        resolve();
      };
      script.onerror = () => resolve();
      document.head.append(script);
    });
    scriptPromises.set(src, promise);
    return promise;
  }

  let catalogLoadPromise = null;
  let cachedProductIndex = null;

  function ensureAllCatalogsLoaded() {
    if (catalogLoadPromise) return catalogLoadPromise;
    const data = window.GMAX_PRODUCT_DATA || {};
    const tasks = [];
    if (!data.networking) tasks.push(loadCatalogScript('networking-products.js?v=11'));
    if (!data.phone) {
      tasks.push(
        (window.GMAX_PHONE_IMAGES ? Promise.resolve() : loadCatalogScript('phone-images.js'))
          .then(() => loadCatalogScript('phones-catalog.js?v=2'))
      );
    }
    if (!data.tablet) tasks.push(loadCatalogScript('tablets-catalog.js'));
    if (!data.macbook || !data.surface || !data.gaming) tasks.push(loadCatalogScript('computers-catalog.js?v=4'));
    if (!data.tv) tasks.push(loadCatalogScript('smart-tvs-catalog.js'));
    if (!data.appliance || !data.living) tasks.push(loadCatalogScript('home-living-catalog.js'));
    if (!data.accessories) tasks.push(loadCatalogScript('accessories-catalog.js?v=8'));

    catalogLoadPromise = Promise.all(tasks).then(() => {
      cachedProductIndex = null;
    });
    return catalogLoadPromise;
  }

  function buildExactProductIndex() {
    if (cachedProductIndex) return cachedProductIndex;
    const data = window.GMAX_PRODUCT_DATA || {};
    const items = [];

    if (data.networking && Array.isArray(data.networking.products)) {
      data.networking.products.forEach((p, idx) => {
        const [brand, model, category, summary, specs, photo] = p;
        const title = `${brand} ${model}`.trim();
        items.push({
          title,
          subtitle: `${category} · ${summary}`,
          badge: 'Networking',
          photo,
          href: `product-specifications.html?kind=networking&id=${idx}`,
          catalogHref: 'networking.html#network-products',
          searchText: `${title} ${category} ${summary} ${(specs || []).join(' ')}`.toLowerCase()
        });
      });
    }

    if (data.phone && Array.isArray(data.phone.products)) {
      const photos = data.phone.photos || {};
      data.phone.products.forEach((p, idx) => {
        const photo = photos[p.model] ? photos[p.model].src : '';
        items.push({
          title: p.model,
          subtitle: `${p.brand} · ${p.display} · ${p.chipset}`,
          badge: 'Phones',
          photo,
          href: `product-specifications.html?kind=phone&id=${idx}`,
          catalogHref: 'phones.html#phone-catalog',
          searchText: `${p.brand} ${p.model} ${p.display} ${p.chipset} ${p.camera} ${(p.storage || []).join(' ')} phone smartphone`.toLowerCase()
        });
      });
    }

    if (data.tablet && Array.isArray(data.tablet.products)) {
      const photos = data.tablet.photos || {};
      data.tablet.products.forEach((p, idx) => {
        const photo = photos[p.model] ? photos[p.model].src : '';
        items.push({
          title: p.model,
          subtitle: `${p.brand} · ${p.family} · ${p.display}`,
          badge: 'iPads & Tablets',
          photo,
          href: `product-specifications.html?kind=tablet&id=${idx}`,
          catalogHref: 'tablets.html#tablet-catalog',
          searchText: `${p.brand} ${p.family} ${p.model} ${p.year} ${p.display} ${p.chipset} ${p.camera} ${(p.storage || []).join(' ')} tablet ipad`.toLowerCase()
        });
      });
    }

    if (data.macbook && Array.isArray(data.macbook.products)) {
      data.macbook.products.forEach((p, idx) => {
        items.push({
          title: p.model,
          subtitle: `Apple ${p.line} · ${p.chipFamily} · ${p.summary}`,
          badge: 'MacBooks',
          photo: p.photo,
          href: `macbook-specifications.html?model=${idx}`,
          catalogHref: 'computers.html#macbook-catalog',
          searchText: `apple ${p.line} ${p.chipFamily} ${p.model} ${p.year} ${p.size} ${p.screenExact} ${p.badge || ''} ${p.summary} ${(p.specs || []).join(' ')} macbook laptop`.toLowerCase()
        });
      });
    }

    if (data.surface && Array.isArray(data.surface.products)) {
      data.surface.products.forEach(p => {
        const configOptions = (p.specs || []).filter(spec => /^(?:Processor|Graphics|Core i\d)/i.test(spec));
        const detailQuery = new URLSearchParams({
          family: p.family,
          model: p.model,
          photo: p.photo,
          summary: p.summary,
          specs: JSON.stringify(p.specs || []),
          orderOptions: configOptions.join('|')
        });
        items.push({
          title: `Microsoft ${p.model}`,
          subtitle: `${p.family} · ${p.summary}`,
          badge: 'Surface',
          photo: p.photo,
          href: `surface-details.html?${detailQuery.toString()}`,
          catalogHref: 'computers.html#surface-catalog',
          searchText: `microsoft ${p.family} ${p.model} ${p.summary} ${(p.specs || []).join(' ')}`.toLowerCase()
        });
      });
    }

    if (data.gaming && Array.isArray(data.gaming.products)) {
      data.gaming.products.forEach(p => {
        const detailQuery = new URLSearchParams({
          brand: p.brand,
          model: p.model,
          gpu: p.gpu,
          photo: p.photo,
          specs: JSON.stringify(p.specs || [])
        });
        const specsText = (p.specs || []).map(row => row.join(' ')).join(' ');
        items.push({
          title: `${p.model} (${p.gpu})`,
          subtitle: `${p.brand} · ${p.gpu}`,
          badge: 'Gaming PC',
          photo: p.photo,
          href: `gaming-details.html?${detailQuery.toString()}`,
          catalogHref: 'computers.html#gaming-machines',
          searchText: `${p.brand} ${p.model} ${p.gpu} ${specsText} gaming computer laptop pc`.toLowerCase()
        });
      });
    }

    if (data.tv && Array.isArray(data.tv.products)) {
      data.tv.products.forEach((p, idx) => {
        const title = `${p.brand} ${p.model}`.trim();
        items.push({
          title,
          subtitle: `${p.series} · ${p.size} · ${p.summary}`,
          badge: 'Smart TVs',
          photo: p.photo,
          href: `product-specifications.html?kind=tv&id=${idx}`,
          catalogHref: 'smart-tvs.html#smart-tv-catalog',
          searchText: `${title} ${p.series} ${p.size} ${p.summary} ${(p.specs || []).join(' ')} tv smart tv television`.toLowerCase()
        });
      });
    }

    if (data.appliance && Array.isArray(data.appliance.products)) {
      data.appliance.products.forEach((p, idx) => {
        const title = `${p.brand} ${p.model}`.trim();
        items.push({
          title,
          subtitle: `${p.category} · ${p.summary}`,
          badge: 'Appliances',
          photo: p.photo,
          href: `product-specifications.html?kind=appliance&id=${idx}`,
          catalogHref: 'household-appliances.html#home-appliances',
          searchText: `${title} ${p.category} ${p.badge || ''} ${p.summary} ${(p.specs || []).join(' ')} appliance`.toLowerCase()
        });
      });
    }

    if (data.living && Array.isArray(data.living.products)) {
      data.living.products.forEach((p, idx) => {
        items.push({
          title: p.name,
          subtitle: `${p.category} · ${p.dimensions} · ${p.summary}`,
          badge: 'Home & Living',
          photo: p.photo,
          href: `product-specifications.html?kind=living&id=${idx}`,
          catalogHref: 'household-appliances.html#living-room-catalog',
          searchText: `${p.name} ${p.category} ${p.dimensions} ${p.badge || ''} ${p.summary} ${(p.specs || []).join(' ')} furniture living`.toLowerCase()
        });
      });
    }

    if (data.accessories && Array.isArray(data.accessories.products)) {
      data.accessories.products.forEach((p, idx) => {
        const title = `${p.brand} ${p.model}`.trim();
        items.push({
          title,
          subtitle: `${p.category} · ${p.summary}`,
          badge: p.category,
          photo: p.photo,
          href: `product-specifications.html?kind=accessories&id=${idx}`,
          catalogHref: 'accessories.html#accessories-catalog',
          searchText: `${title} ${p.category} ${p.badge || ''} ${p.summary} ${(p.specs || []).join(' ')} accessories accessory headset headphone charger power bank powerbank power station powerstation`.toLowerCase()
        });
      });
    }

    cachedProductIndex = items;
    return items;
  }

  function findExactProducts(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const items = buildExactProductIndex();
    const scored = [];

    for (const item of items) {
      const titleLower = item.title.toLowerCase();
      let tokenHits = 0;
      for (const token of tokens) {
        if (item.searchText.includes(token)) tokenHits += 1;
      }
      if (tokenHits === 0) continue;

      let score = tokenHits === tokens.length ? 100 : tokenHits * 10;
      if (titleLower === q) score += 200;
      else if (titleLower.startsWith(q)) score += 120;
      else if (titleLower.includes(q)) score += 80;
      for (const token of tokens) {
        if (titleLower.includes(token)) score += 18;
      }
      if (tokens.length > 1 && tokenHits < tokens.length) {
        score -= (tokens.length - tokenHits) * 25;
      }
      if (score > 0) scored.push({ item, score, allMatched: tokenHits === tokens.length });
    }

    const strictMatches = scored.filter(entry => entry.allMatched);
    const results = (strictMatches.length ? strictMatches : scored)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
      .map(entry => entry.item);

    return results;
  }

  function renderHomeSearchResults(rawQuery, maxItems = 8) {
    const q = rawQuery.trim();
    if (!q) {
      homeSearchResults.hidden = true;
      homeSearchResults.innerHTML = '';
      return [];
    }
    const matches = findExactProducts(q);
    const shown = matches.slice(0, maxItems);
    const whatsappHref = `https://wa.me/23780320923?text=${encodeURIComponent(`Hello GMAX Center CMR, I'm looking for: ${q}`)}`;

    const statusText = matches.length
      ? `${matches.length} exact product${matches.length === 1 ? '' : 's'} found for "${escapeHtml(q)}"`
      : `No exact product matched "${escapeHtml(q)}"`;
    const statusHtml = `<div class="home-search-status">${statusText}</div>`;

    const itemsHtml = shown.map(item => `
      <a class="home-search-result" href="${item.href}">
        <span class="home-search-result-main">
          ${item.photo ? `<img class="home-search-thumb" src="${escapeHtml(item.photo)}" alt="" loading="lazy" decoding="async">` : ''}
          <span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(item.subtitle)}</small>
          </span>
        </span>
        <span class="home-search-result-badge">${escapeHtml(item.badge)}</span>
      </a>
    `).join('');

    const askHtml = `
      <a class="home-search-result" href="${whatsappHref}" target="_blank" rel="noopener">
        <span class="home-search-result-main">
          <span>
            <strong>Ask GMAX on WhatsApp for "${escapeHtml(q)}"</strong>
            <small>Get direct availability, pricing and setup advice from our team</small>
          </span>
        </span>
        <span class="home-search-result-badge">WhatsApp</span>
      </a>
    `;

    homeSearchResults.innerHTML = statusHtml + itemsHtml + askHtml;
    homeSearchResults.hidden = false;
    return matches;
  }

  let searchRenderToken = 0;
  async function updateSearch(maxItems = 8) {
    const q = homeSearchInput.value.trim();
    if (!q) {
      homeSearchResults.hidden = true;
      homeSearchResults.innerHTML = '';
      return [];
    }
    const token = ++searchRenderToken;
    homeSearchResults.innerHTML = `<div class="home-search-status">Searching all GMAX products for "${escapeHtml(q)}"…</div>`;
    homeSearchResults.hidden = false;
    await ensureAllCatalogsLoaded();
    if (token !== searchRenderToken) return [];
    return renderHomeSearchResults(homeSearchInput.value, maxItems);
  }

  let searchDebounceTimer = 0;
  homeSearchInput.addEventListener('focus', () => {
    if (homeSearchInput.value.trim()) updateSearch(8);
  });
  homeSearchInput.addEventListener('input', () => {
    clearTimeout(searchDebounceTimer);
    if (!homeSearchInput.value.trim()) {
      homeSearchResults.hidden = true;
      homeSearchResults.innerHTML = '';
      return;
    }
    ensureAllCatalogsLoaded();
    searchDebounceTimer = setTimeout(() => updateSearch(8), 140);
  });
  homeSearchForm.addEventListener('submit', async event => {
    event.preventDefault();
    const q = homeSearchInput.value.trim();
    if (!q) {
      homeSearchInput.focus();
      return;
    }
    const matches = await updateSearch(15);
    if (matches && matches.length === 1) {
      window.location.href = matches[0].href;
    }
  });
  document.addEventListener('click', event => {
    if (!homeSearchForm.contains(event.target) && !homeSearchResults.contains(event.target)) {
      homeSearchResults.hidden = true;
    }
  });
  homeSearchInput.addEventListener('keydown', event => {
    if (event.key === 'Escape') homeSearchResults.hidden = true;
  });
}

(() => {
  const orderButtonSelector = '.network-buy-button,.appliance-order-button,.phone-order-button,.product-spec-button,.tv-order-button,.gaming-detail-order-action .button,.surface-order-action .button';
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

  const showOrderBubble = (button, clientX, clientY) => {
    if (reduceMotion?.matches) return;
    const rect = button.getBoundingClientRect();
    const diameter = Math.max(36, Math.hypot(rect.width, rect.height) * 1.5);
    const x = Number.isFinite(clientX) ? clientX : rect.left + rect.width / 2;
    const y = Number.isFinite(clientY) ? clientY : rect.top + rect.height / 2;
    const bubble = document.createElement('span');
    bubble.className = 'order-bubble-ripple';
    bubble.setAttribute('aria-hidden', 'true');
    bubble.style.width = `${diameter}px`;
    bubble.style.height = `${diameter}px`;
    bubble.style.left = `${x - rect.left - diameter / 2}px`;
    bubble.style.top = `${y - rect.top - diameter / 2}px`;
    button.append(bubble);
    window.setTimeout(() => bubble.remove(), 650);
  };

  document.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    const button = event.target.closest?.(orderButtonSelector);
    if (button) showOrderBubble(button, event.clientX, event.clientY);
  });

  document.addEventListener('click', event => {
    const button = event.target.closest?.(orderButtonSelector);
    if (!button || event.defaultPrevented) return;
    if (event.detail === 0) showOrderBubble(button);

    const link = button.matches('a[href]') ? button : button.closest('a[href]');
    if (!link || link.target === '_blank' || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduceMotion?.matches) return;
    event.preventDefault();
    window.setTimeout(() => window.location.assign(link.href), 180);
  });
})();

