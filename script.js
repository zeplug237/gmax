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

// Web sourced photography for the homepage and service pages.
const sitePhotos = {
  network: {src:'https://www.networkcablingkensington.uk/optimised/420225294fast-wifi-router-laptop-home-network-setup11567.webp', alt:'Wi-Fi router and laptop on a home desk', source:'https://www.networkcablingkensington.uk/a-room-by-room-guide-to-home-wifi-setup'},
  phone: {src:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1100&q=82', alt:'Smartphone product photograph', source:'https://unsplash.com/photos'},
  computer: {src:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1100&q=82', alt:'Laptop computer on a desk', source:'https://unsplash.com/photos'},
  tv: {src:'https://images.unsplash.com/photo-1558888401-3cc1de77652d?auto=format&fit=crop&w=1100&q=82', alt:'Television and media console in a living room', source:'https://unsplash.com/photos/flat-screen-tv'},
  living: {src:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=82', alt:'Contemporary living room interior', source:'https://unsplash.com/photos'},
  samsung: {src:'https://smartkoshk.com/cdn/shop/files/uk-galaxy-s26-ultra-s948-577114-sm-s948bzkgeub-550747263.png?v=1772052040&width=1200', alt:'Samsung Galaxy S26 Ultra product photograph', source:'https://smartkoshk.com/products/samsung-galaxy-s26-ultra-6-9-dynamic-ltpo-amoled-2x-120hz-snapdragon-8-elite-gen-5-3-nm-200-mp-f-1-4-camera-ip68'},
  apple: {src:'https://www.phonebunch.com/phone-pictures/apple_iphone_18_pro_max-6142%20%281%29.jpg', alt:'Apple iPhone 18 Pro Max product photograph', source:'https://www.phonebunch.com/apple_iphone_18_pro_max-images-6142/'},
  google: {src:'https://m-cdn.phonearena.com/images/hubs/6320-image/P11P-Fold-Back-Open-Obsidian.webp', alt:'Google Pixel 11 Pro Fold product photograph', source:'https://www.phonearena.com/google-pixel-11-pro-fold-release-date-price-features-news'}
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
  homeHeroArt.replaceChildren(photoMarkup(sitePhotos.network, 'home-photo'));
}
const servicePhotos = [sitePhotos.network, sitePhotos.phone, sitePhotos.computer, sitePhotos.tv, sitePhotos.living];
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

