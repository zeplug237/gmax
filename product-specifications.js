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
      const isPhoneSpec = kind === 'phone';
      if (isPhoneSpec) content.classList.add('is-phone-spec');
      const galleryView = gallery.querySelector('.product-gallery-view');
      const hero = gallery.querySelector('.product-gallery-main');
      const caption = gallery.querySelector('.product-gallery-caption');
      const thumbs = gallery.querySelector('.product-gallery-thumbnails');
      const photoSet = (detail.gallery || []).filter(photo => photo && photo.src);
      if (!photoSet.some(photo => photo.src === detail.photo)) photoSet.unshift({ src: detail.photo, label: 'Product view' });
      const uniquePhotos = photoSet.filter((photo, index, list) => list.findIndex(candidate => candidate.src === photo.src) === index).slice(0, 5);
      gallery.hidden = false;

      // Live color preview & phone background-removal helpers
      const mediaLayer = document.createElement('div');
      mediaLayer.className = 'product-gallery-media';
      const tintOverlay = document.createElement('div');
      tintOverlay.className = 'product-color-tint';
      tintOverlay.setAttribute('aria-hidden', 'true');
      tintOverlay.hidden = true;
      const colorBadge = document.createElement('div');
      colorBadge.className = 'product-color-badge';
      colorBadge.hidden = true;
      const badgeDot = document.createElement('i');
      const badgeText = document.createElement('span');
      const badgeReset = document.createElement('button');
      badgeReset.type = 'button';
      badgeReset.textContent = 'Original';
      badgeReset.setAttribute('aria-label', 'Show original product photo');
      colorBadge.append(badgeDot, badgeText, badgeReset);
      if (galleryView) {
        galleryView.insertBefore(mediaLayer, hero);
        mediaLayer.append(hero, tintOverlay);
        galleryView.append(colorBadge);
      }

      const recolorCache = new Map();
      const phoneColorPhotos = (isPhoneSpec && window.GMAX_PHONE_COLOR_PHOTOS && window.GMAX_PHONE_COLOR_PHOTOS[detail.title]) || {};
      let activeOriginalSrc = '';
      let activePreviewColor = '';
      let activePreviewCss = '';
      let recolorToken = 0;

      function parseHexRgb(cssValue) {
        const match = String(cssValue || '').match(/#([0-9a-f]{6})/i);
        if (!match) return null;
        const hex = match[1];
        return [
          parseInt(hex.slice(0, 2), 16) / 255,
          parseInt(hex.slice(2, 4), 16) / 255,
          parseInt(hex.slice(4, 6), 16) / 255
        ];
      }

      function computeProcessedDataUrl(img, rgb, removeBackground) {
        const maxSide = 640;
        const natW = img.naturalWidth || img.width;
        const natH = img.naturalHeight || img.height;
        if (!natW || !natH) return null;
        const scale = Math.min(1, maxSide / Math.max(natW, natH));
        const w = Math.max(1, Math.round(natW * scale));
        const h = Math.max(1, Math.round(natH * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        const total = w * h;

        // Detect background using corner seeds & border pixels (works even when phone touches edges)
        const bgMask = new Uint8Array(total);
        const cornerPoints = [
          [0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]
        ];
        const borderSampleCount = 2 * w + 2 * Math.max(0, h - 2);
        let transparentBorder = 0;
        let brightNeutralR = 0, brightNeutralG = 0, brightNeutralB = 0, brightNeutralCount = 0;
        const seedPoints = [];

        for (let x = 0; x < w; x++) {
          const topIdx = x * 4;
          const botIdx = ((h - 1) * w + x) * 4;
          if (d[topIdx + 3] < 40) transparentBorder++;
          if (d[botIdx + 3] < 40) transparentBorder++;
        }
        for (let y = 1; y < h - 1; y++) {
          const leftIdx = (y * w) * 4;
          const rightIdx = (y * w + (w - 1)) * 4;
          if (d[leftIdx + 3] < 40) transparentBorder++;
          if (d[rightIdx + 3] < 40) transparentBorder++;
        }

        // First mark any genuinely transparent pixels as background
        let hasAlphaBg = transparentBorder > Math.max(4, borderSampleCount * 0.02);
        if (hasAlphaBg) {
          for (let p = 0; p < total; p++) {
            if (d[p * 4 + 3] < 40) bgMask[p] = 1;
          }
        }

        // Check actual corners for uniform light/neutral studio backdrop (e.g. white JPGs)
        for (const [cx, cy] of cornerPoints) {
          const i = (cy * w + cx) * 4;
          if (d[i + 3] < 40) continue;
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const chroma = Math.max(r, g, b) - Math.min(r, g, b);
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          if (lum >= 200 && chroma <= 28) {
            brightNeutralR += r; brightNeutralG += g; brightNeutralB += b;
            brightNeutralCount++;
            seedPoints.push([cx, cy]);
          }
        }

        let br = 255, bg = 255, bb = 255;
        let hasUniformBg = false;
        if (brightNeutralCount >= 1) {
          br = brightNeutralR / brightNeutralCount;
          bg = brightNeutralG / brightNeutralCount;
          bb = brightNeutralB / brightNeutralCount;
          hasUniformBg = true;
        } else if (!hasAlphaBg) {
          // Non-white uniform studio backdrop: cluster the 4 corners and pick majority match
          const opaqueCorners = cornerPoints.map(([cx, cy]) => {
            const i = (cy * w + cx) * 4;
            return { x: cx, y: cy, r: d[i], g: d[i + 1], b: d[i + 2], a: d[i + 3] };
          }).filter(c => c.a >= 40);
          for (const candidate of opaqueCorners) {
            const group = opaqueCorners.filter(other => Math.hypot(other.r - candidate.r, other.g - candidate.g, other.b - candidate.b) < 35);
            if (group.length >= 2) {
              br = group.reduce((s, c) => s + c.r, 0) / group.length;
              bg = group.reduce((s, c) => s + c.g, 0) / group.length;
              bb = group.reduce((s, c) => s + c.b, 0) / group.length;
              hasUniformBg = true;
              break;
            }
          }
        }

        if (hasUniformBg) {
          const threshold = 30;
          const maxChroma = 24;
          const queue = new Int32Array(total);
          let head = 0, tail = 0;
          const isBgColor = (o) => {
            if (d[o + 3] < 40) return true;
            const r = d[o], g = d[o + 1], b = d[o + 2];
            const chroma = Math.max(r, g, b) - Math.min(r, g, b);
            const dist = Math.hypot(r - br, g - bg, b - bb);
            return dist <= threshold && (brightNeutralCount >= 1 ? chroma <= maxChroma : true);
          };
          const tryPush = (x, y) => {
            if (x < 0 || y < 0 || x >= w || y >= h) return;
            const idx = y * w + x;
            if (bgMask[idx]) return;
            if (isBgColor(idx * 4)) {
              bgMask[idx] = 1;
              queue[tail++] = idx;
            }
          };
          for (let x = 0; x < w; x++) { tryPush(x, 0); tryPush(x, h - 1); }
          for (let y = 1; y < h - 1; y++) { tryPush(0, y); tryPush(w - 1, y); }
          while (head < tail) {
            const cur = queue[head++];
            const cx = cur % w;
            const cy = (cur - cx) / w;
            if (cx > 0) tryPush(cx - 1, cy);
            if (cx < w - 1) tryPush(cx + 1, cy);
            if (cy > 0) tryPush(cx, cy - 1);
            if (cy < h - 1) tryPush(cx, cy + 1);
          }
        }

        // Remove flood-filled background (with soft 1px edge feathering to prevent white halos)
        if (removeBackground) {
          for (let p = 0; p < total; p++) {
            if (bgMask[p]) d[p * 4 + 3] = 0;
          }
          if (hasUniformBg) {
            for (let y = 1; y < h - 1; y++) {
              for (let x = 1; x < w - 1; x++) {
                const p = y * w + x;
                if (bgMask[p]) continue;
                const touchesBg = bgMask[p - 1] || bgMask[p + 1] || bgMask[p - w] || bgMask[p + w];
                if (!touchesBg) continue;
                const i = p * 4;
                const dist = Math.hypot(d[i] - br, d[i + 1] - bg, d[i + 2] - bb);
                if (dist < 64) {
                  const factor = Math.max(0, Math.min(1, (dist - 22) / 42));
                  d[i + 3] = Math.round(d[i + 3] * factor);
                }
              }
            }
          }
        }

        if (rgb) {
          const [tR, tG, tB] = rgb;
          const tLum = 0.299 * tR + 0.587 * tG + 0.114 * tB;
          const tSat = Math.max(tR, tG, tB) - Math.min(tR, tG, tB);

          // Build foreground body luminance histogram so dark & light phones BOTH land on the exact target color
          const lumHist = new Uint32Array(256);
          let bodyCount = 0;
          for (let p = 0; p < total; p++) {
            if (bgMask[p]) continue;
            const i = p * 4;
            if (d[i + 3] < 140) continue;
            const lum255 = Math.min(255, Math.max(0, Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2])));
            // Ignore pitch-black lens holes & pure white specular glints when measuring body midtone
            if (lum255 >= 8 && lum255 <= 246) {
              lumHist[lum255]++;
              bodyCount++;
            }
          }
          if (bodyCount < 32) {
            lumHist.fill(0);
            bodyCount = 0;
            for (let p = 0; p < total; p++) {
              if (bgMask[p]) continue;
              const i = p * 4;
              if (d[i + 3] < 140) continue;
              const lum255 = Math.min(255, Math.max(0, Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2])));
              lumHist[lum255]++;
              bodyCount++;
            }
          }

          let p10 = 32, medLum = 128, p90 = 224;
          if (bodyCount > 0) {
            let acc = 0;
            let got10 = false, got50 = false, got90 = false;
            for (let k = 0; k < 256; k++) {
              acc += lumHist[k];
              if (!got10 && acc >= bodyCount * 0.10) { p10 = k; got10 = true; }
              if (!got50 && acc >= bodyCount * 0.50) { medLum = k; got50 = true; }
              if (!got90 && acc >= bodyCount * 0.90) { p90 = k; got90 = true; }
            }
          }
          const p10N = p10 / 255;
          const medN = Math.max(0.08, medLum / 255);
          const p90N = Math.min(0.96, p90 / 255);
          const spanDown = Math.max(0.10, medN - p10N);
          const spanUp = Math.max(0.10, p90N - medN);
          const darkCutoff = Math.min(0.035, Math.max(0.008, p10N * 0.55));
          const darkRamp = Math.max(0.04, darkCutoff + 0.045);

          for (let p = 0; p < total; p++) {
            if (bgMask[p]) continue;
            const i = p * 4;
            const a = d[i + 3];
            // Only recolor solid foreground phone pixels, never background or faint edge halos
            if (a < 140) continue;
            const r = d[i] / 255;
            const g = d[i + 1] / 255;
            const b = d[i + 2] / 255;
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;

            // Keep pitch-black lens holes & extreme pure white specular glints crisp, apply full exact color to the body
            let weight = 1.0;
            if (lum < darkRamp) {
              weight = lum <= darkCutoff ? 0 : (lum - darkCutoff) / (darkRamp - darkCutoff);
            } else if (lum > 0.96) {
              weight = (1 - lum) / 0.04;
            }
            if (weight <= 0) continue;

            // Map pixel luminance relative to the phone body's median so rel === 0 renders EXACT target RGB
            let nr, ng, nb;
            if (lum <= medN) {
              const rel = Math.max(-1, (lum - medN) / spanDown); // [-1, 0]
              const shadowDepth = tLum < 0.20 ? 0.52 : (tSat > 0.12 ? 0.40 : 0.34);
              const factor = Math.max(0.18, 1 + rel * shadowDepth);
              nr = tR * factor;
              ng = tG * factor;
              nb = tB * factor;
            } else {
              const rel = Math.min(1, (lum - medN) / spanUp); // [0, 1]
              // Smoothly lift highlights while preserving rich metallic/color saturation (no chalky washout)
              const sheen = rel * rel * (tLum < 0.22 ? 0.26 : (tSat > 0.12 ? 0.24 : 0.30));
              const lift = 1 + rel * (tLum < 0.22 ? 0.55 : (tLum > 0.80 ? 0.14 : 0.18));
              nr = Math.min(1, tR * lift + (1 - tR * lift) * sheen);
              ng = Math.min(1, tG * lift + (1 - tG * lift) * sheen);
              nb = Math.min(1, tB * lift + (1 - tB * lift) * sheen);
            }

            d[i] = Math.min(255, Math.max(0, Math.round((r * (1 - weight) + nr * weight) * 255)));
            d[i + 1] = Math.min(255, Math.max(0, Math.round((g * (1 - weight) + ng * weight) * 255)));
            d[i + 2] = Math.min(255, Math.max(0, Math.round((b * (1 - weight) + nb * weight) * 255)));
          }
        }

        ctx.putImageData(imgData, 0, 0);
        return canvas.toDataURL('image/png');
      }

      function renderProcessedForSrc(src, colorName, cssValue, token, onResult) {
        const keySuffix = colorName || (isPhoneSpec ? '__nobg__' : '__orig__');
        const cacheKey = `${src}::${keySuffix}`;
        if (!colorName && !isPhoneSpec) {
          onResult({ url: src, fallback: false, corsCutout: false });
          return;
        }
        if (recolorCache.has(cacheKey)) {
          onResult({ url: recolorCache.get(cacheKey), fallback: false, corsCutout: false });
          return;
        }
        const rgb = colorName ? parseHexRgb(cssValue) : null;
        if (colorName && !rgb && !isPhoneSpec) {
          onResult({ url: src, fallback: true, corsCutout: false });
          return;
        }
        const probe = new Image();
        const isExternal = /^https?:\/\//i.test(src) && !src.startsWith(window.location.origin);
        if (isExternal) probe.crossOrigin = 'anonymous';
        probe.onload = () => {
          if (token !== recolorToken) return;
          try {
            const url = computeProcessedDataUrl(probe, rgb, isPhoneSpec);
            if (!url) throw new Error('Empty canvas');
            recolorCache.set(cacheKey, url);
            onResult({ url, fallback: false, corsCutout: false });
          } catch {
            // Canvas tainted (e.g. file:// or CORS): use silhouette-safe CSS fallback (pure white stays untouched)
            onResult({ url: src, fallback: Boolean(colorName), corsCutout: isPhoneSpec, phoneFallback: isPhoneSpec && Boolean(colorName) });
          }
        };
        probe.onerror = () => {
          if (token !== recolorToken) return;
          onResult({ url: src, fallback: Boolean(colorName), corsCutout: isPhoneSpec, phoneFallback: isPhoneSpec && Boolean(colorName) });
        };
        probe.src = src;
      }

      function applyToThumbnails(colorName, cssValue, token) {
        thumbs.querySelectorAll('.product-gallery-thumb').forEach(btn => {
          const tImg = btn.querySelector('img');
          const tTint = btn.querySelector('.product-thumb-tint');
          const src = tImg && tImg.dataset.origSrc;
          if (!tImg || !src) return;
          renderProcessedForSrc(src, colorName, cssValue, token, ({ url, fallback, corsCutout, phoneFallback }) => {
            if (token !== recolorToken) return;
            tImg.src = url;
            tImg.classList.toggle('is-cors-cutout', Boolean(corsCutout));
            tImg.classList.toggle('is-fallback-gray', Boolean(phoneFallback));
            btn.classList.toggle('is-fallback-phone', Boolean(phoneFallback));
            if (tTint) {
              tTint.style.background = cssValue || '';
              tTint.hidden = !fallback;
            }
          });
        });
      }

      function clearColorPreview() {
        activePreviewColor = '';
        activePreviewCss = '';
        tintOverlay.hidden = true;
        mediaLayer.classList.remove('is-fallback-phone');
        hero.classList.remove('is-fallback-gray');
        colorBadge.hidden = true;
        const token = ++recolorToken;
        if (isPhoneSpec) {
          if (activeOriginalSrc) {
            renderProcessedForSrc(activeOriginalSrc, '', '', token, ({ url, corsCutout }) => {
              if (token !== recolorToken) return;
              hero.src = url;
              hero.classList.toggle('is-cors-cutout', Boolean(corsCutout));
            });
          }
          applyToThumbnails('', '', token);
          return;
        }
        if (activeOriginalSrc && hero.src !== activeOriginalSrc) {
          hero.src = activeOriginalSrc;
        }
        hero.classList.remove('is-cors-cutout');
        thumbs.querySelectorAll('.product-gallery-thumb').forEach(btn => {
          const tImg = btn.querySelector('img');
          const tTint = btn.querySelector('.product-thumb-tint');
          btn.classList.remove('is-fallback-phone');
          if (tImg && tImg.dataset.origSrc && tImg.src !== tImg.dataset.origSrc) {
            tImg.src = tImg.dataset.origSrc;
          }
          if (tImg) {
            tImg.classList.remove('is-cors-cutout');
            tImg.classList.remove('is-fallback-gray');
          }
          if (tTint) tTint.hidden = true;
        });
      }

      function applyColorToPhoto(colorName, cssValue) {
        if (!colorName || !activeOriginalSrc) {
          clearColorPreview();
          return;
        }
        activePreviewColor = colorName;
        activePreviewCss = cssValue || '#d5dbd6';
        badgeDot.style.background = activePreviewCss;
        colorBadge.hidden = false;

        const token = ++recolorToken;

        // Phones: swap to verified real per-color photo when available; otherwise show clean un-tinted photo with note (no faded tinting).
        if (isPhoneSpec) {
          const realPhoto = phoneColorPhotos[colorName];
          const targetSrc = realPhoto || activeOriginalSrc;
          badgeText.textContent = realPhoto ? colorName : `${colorName} · Color photo coming soon`;
          tintOverlay.hidden = true;
          mediaLayer.classList.remove('is-fallback-phone');
          hero.classList.remove('is-fallback-gray');

          // Show the swapped photo immediately for instant responsiveness, then strip white studio background if same-origin Canvas is available
          hero.src = targetSrc;
          hero.classList.add('is-cors-cutout');
          renderProcessedForSrc(targetSrc, '', '', token, ({ url, corsCutout }) => {
            if (token !== recolorToken) return;
            hero.src = url;
            hero.classList.toggle('is-cors-cutout', Boolean(corsCutout));
          });

          // Keep thumbnail #1 in sync with the swapped color photo and leave other angle thumbnails clean/un-tinted
          thumbs.querySelectorAll('.product-gallery-thumb').forEach((btn, idx) => {
            const tImg = btn.querySelector('img');
            const tTint = btn.querySelector('.product-thumb-tint');
            const src = tImg && tImg.dataset.origSrc;
            if (!tImg || !src) return;
            const thumbTarget = (idx === 0 && realPhoto) ? realPhoto : src;
            btn.classList.remove('is-fallback-phone');
            tImg.classList.remove('is-fallback-gray');
            tImg.classList.add('is-cors-cutout');
            tImg.src = thumbTarget;
            if (tTint) tTint.hidden = true;
            renderProcessedForSrc(thumbTarget, '', '', token, ({ url, corsCutout }) => {
              if (token !== recolorToken) return;
              tImg.src = url;
              tImg.classList.toggle('is-cors-cutout', Boolean(corsCutout));
            });
          });
          return;
        }

        // Headsets & Speakers: keep existing live color tint overlay on hero + thumbnails
        badgeText.textContent = colorName;
        renderProcessedForSrc(activeOriginalSrc, colorName, activePreviewCss, token, ({ url, fallback, corsCutout, phoneFallback }) => {
          if (token !== recolorToken) return;
          hero.src = url;
          hero.classList.toggle('is-cors-cutout', Boolean(corsCutout));
          hero.classList.toggle('is-fallback-gray', Boolean(phoneFallback));
          mediaLayer.classList.toggle('is-fallback-phone', Boolean(phoneFallback));
          tintOverlay.style.background = activePreviewCss;
          tintOverlay.hidden = !fallback;
        });
        applyToThumbnails(colorName, activePreviewCss, token);
      }

      badgeReset.addEventListener('click', clearColorPreview);

      function selectPhoto(photo, button) {
        activeOriginalSrc = photo.src;
        hero.alt = detail.title + ' - ' + photo.label;
        caption.textContent = photo.label;
        thumbs.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        if (activePreviewColor && !isPhoneSpec) {
          applyColorToPhoto(activePreviewColor, activePreviewCss);
        } else if (isPhoneSpec) {
          const isFirstThumb = button ? thumbs.querySelector('.product-gallery-thumb') === button : true;
          const realPhoto = (activePreviewColor && isFirstThumb) ? phoneColorPhotos[activePreviewColor] : '';
          const displaySrc = realPhoto || photo.src;
          const token = ++recolorToken;
          tintOverlay.hidden = true;
          mediaLayer.classList.remove('is-fallback-phone');
          hero.classList.remove('is-fallback-gray');
          hero.src = displaySrc;
          hero.classList.add('is-cors-cutout');
          renderProcessedForSrc(displaySrc, '', '', token, ({ url, corsCutout }) => {
            if (token !== recolorToken) return;
            hero.src = url;
            hero.classList.toggle('is-cors-cutout', Boolean(corsCutout));
          });
          if (!activePreviewColor) applyToThumbnails('', '', token);
        } else {
          tintOverlay.hidden = true;
          mediaLayer.classList.remove('is-fallback-phone');
          hero.classList.remove('is-fallback-gray');
          hero.src = photo.src;
        }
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
          thumb.dataset.origSrc = photo.src;
          thumb.alt = '';
          thumb.loading = 'lazy';
          thumb.decoding = 'async';
          const thumbTint = document.createElement('span');
          thumbTint.className = 'product-thumb-tint';
          thumbTint.setAttribute('aria-hidden', 'true');
          thumbTint.hidden = true;
          button.append(thumb, thumbTint);
          button.addEventListener('click', () => selectPhoto(photo, button));
          thumbs.append(button);
          if (index === 0) selectPhoto(photo, button);
        });
        if (isPhoneSpec && !activePreviewColor) {
          applyToThumbnails('', '', recolorToken);
        }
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
      const isAudioColorAccessory = kind === 'accessories' && (product.category === 'Headsets' || product.category === 'Speakers');
      if (kind === 'phone' || isAudioColorAccessory) {
        const colorField = document.getElementById('phone-color-field');
        const colorSelect = document.getElementById('phone-color-select');
        const colorSwatch = document.getElementById('phone-color-swatch');
        const colorPalette = document.getElementById('phone-color-palette');
        const originField = document.getElementById('phone-origin-field');
        const colorMap = kind === 'phone' ? window.GMAX_PHONE_COLORS : window.GMAX_ACCESSORY_COLORS;
        const swatchMap = window.GMAX_COLOR_SWATCHES || {};
        const modelSwatchMap = (kind === 'phone' && window.GMAX_MODEL_COLOR_SWATCHES && window.GMAX_MODEL_COLOR_SWATCHES[detail.title]) || {};
        const availableColors = (colorMap && colorMap[detail.title]) || [];
        const swatchValue = name => modelSwatchMap[name] || swatchMap[name] || '#d5dbd6';

        colorSelect.replaceChildren();
        if (colorPalette) colorPalette.replaceChildren();
        if (availableColors.length > 0) {
          const anyOpt = document.createElement('option');
          anyOpt.value = '';
          anyOpt.textContent = 'Any color (Optional)';
          colorSelect.append(anyOpt);
        }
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

        const syncColorUI = () => {
          const current = colorSelect.value;
          if (colorSwatch) {
            colorSwatch.style.background = current ? swatchValue(current) : '#e6eae6';
            colorSwatch.title = current || '';
          }
          if (colorPalette) {
            colorPalette.querySelectorAll('.color-swatch-btn').forEach(btn => {
              const active = btn.dataset.color === current;
              btn.classList.toggle('active', active);
              btn.setAttribute('aria-pressed', String(active));
            });
          }
        };

        const supportsUsedOrigin = kind === 'phone' && (
          /^iPhone (?:1[1-6])(?: (?:mini|Plus|Pro|Pro Max))?$/.test(detail.title) ||
          /^Samsung Galaxy S2[0-4](?: (?:Plus|Ultra))?$/.test(detail.title) ||
          /^Google Pixel (?:[6-8](?:a| Pro)?|Fold|9(?: Pro| Pro XL)?)$/.test(detail.title)
        );
        let selectedOrigin = '';
        if (originField && supportsUsedOrigin) {
          const originButtons = Array.from(originField.querySelectorAll('.origin-option'));
          // Origin is optional — start unselected and allow clicking an active option again to clear it
          selectedOrigin = '';
          originButtons.forEach(item => {
            item.classList.remove('active');
            item.setAttribute('aria-pressed', 'false');
          });
          originField.hidden = false;
          originButtons.forEach(btn => {
            btn.addEventListener('click', () => {
              const clicked = btn.dataset.origin || '';
              selectedOrigin = selectedOrigin === clicked ? '' : clicked;
              originButtons.forEach(item => {
                const active = (item.dataset.origin || '') === selectedOrigin && Boolean(selectedOrigin);
                item.classList.toggle('active', active);
                item.setAttribute('aria-pressed', String(active));
              });
              updateOrderUrl();
            });
          });
        } else if (originField) {
          originField.hidden = true;
        }

        const updateOrderUrl = () => {
          syncColorUI();
          const orderUrl = new URL(detail.orderUrl, window.location.href);
          if (colorSelect.value) orderUrl.searchParams.set('color', colorSelect.value);
          else orderUrl.searchParams.delete('color');
          if (selectedOrigin) orderUrl.searchParams.set('origin', selectedOrigin);
          else orderUrl.searchParams.delete('origin');
          order.href = orderUrl.href;
        };

        if (colorPalette && availableColors.length > 0) {
          availableColors.forEach(color => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'color-swatch-btn';
            btn.dataset.color = color;
            btn.title = color;
            btn.setAttribute('aria-label', color);
            btn.setAttribute('aria-pressed', 'false');
            btn.style.background = swatchValue(color);
            btn.addEventListener('click', () => {
              colorSelect.value = color;
              updateOrderUrl();
              applyColorToPhoto(color, swatchValue(color));
            });
            colorPalette.append(btn);
          });
          colorPalette.hidden = false;
        } else if (colorPalette) {
          colorPalette.hidden = true;
        }

        colorSelect.addEventListener('change', () => {
          updateOrderUrl();
          if (colorSelect.value) applyColorToPhoto(colorSelect.value, swatchValue(colorSelect.value));
          else clearColorPreview();
        });
        updateOrderUrl();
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
