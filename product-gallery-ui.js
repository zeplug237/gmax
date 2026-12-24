(() => {
  window.enableProductGalleryCarousel = function (thumbs) {
    if (!thumbs || thumbs.children.length < 2 || !thumbs.parentElement) return;
    const controls = document.createElement('div');
    controls.className = 'product-gallery-controls';
    const viewport = document.createElement('div');
    viewport.className = 'product-gallery-thumbnails-viewport';
    const previous = document.createElement('button');
    previous.type = 'button';
    previous.className = 'product-gallery-scroll product-gallery-scroll-previous';
    previous.setAttribute('aria-label', 'Show previous product photos');
    previous.textContent = '‹';
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'product-gallery-scroll product-gallery-scroll-next';
    next.setAttribute('aria-label', 'Show next product photos');
    next.textContent = '›';
    const parent = thumbs.parentElement;
    parent.insertBefore(controls, thumbs);
    viewport.append(thumbs);
    controls.append(previous, viewport, next);
    const sync = () => {
      previous.disabled = viewport.scrollLeft <= 1;
      next.disabled = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 1;
    };
    previous.addEventListener('click', () => viewport.scrollBy({ left: -Math.max(90, viewport.clientWidth * 0.75), behavior: 'smooth' }));
    next.addEventListener('click', () => viewport.scrollBy({ left: Math.max(90, viewport.clientWidth * 0.75), behavior: 'smooth' }));
    viewport.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    requestAnimationFrame(sync);
  };

  window.renderProductGallery = function (anchor, title, photos) {
    if (!anchor || !Array.isArray(photos) || photos.length < 1) return;
    if (anchor.classList.contains('gaming-detail-photo')) {
      const image = anchor.querySelector('img');
      if (!image) return;
      const caption = document.createElement('figcaption');
      caption.className = 'product-gallery-caption';
      const thumbs = document.createElement('div');
      thumbs.className = 'product-gallery-thumbnails';
      thumbs.setAttribute('aria-label', 'Product image angles');
      const selectedPhotos = photos.slice(0, 5);
      const select = (photo, button) => {
        image.src = photo.src;
        image.alt = `${title} - ${photo.label}`;
        caption.textContent = photo.label;
        thumbs.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      };
      selectedPhotos.forEach((photo, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'product-gallery-thumb';
        button.setAttribute('aria-label', `${title}: ${photo.label}`);
        button.setAttribute('aria-pressed', 'false');
        const thumb = document.createElement('img');
        thumb.src = photo.src;
        thumb.alt = '';
        thumb.loading = 'lazy';
        thumb.decoding = 'async';
        button.append(thumb);
        button.addEventListener('click', () => select(photo, button));
        if (selectedPhotos.length > 1) thumbs.append(button);
        if (index === 0) select(photo, button);
      });
      anchor.append(caption, thumbs);
      window.enableProductGalleryCarousel(thumbs);
      return;
    }
    const figure = document.createElement('figure');
    figure.className = 'product-detail-gallery';
    const view = document.createElement('div');
    view.className = 'product-gallery-view';
    const image = document.createElement('img');
    image.className = 'product-gallery-main';
    image.decoding = 'async';
    const caption = document.createElement('figcaption');
    caption.className = 'product-gallery-caption';
    view.append(image, caption);
    const thumbs = document.createElement('div');
    thumbs.className = 'product-gallery-thumbnails';
    thumbs.setAttribute('aria-label', 'Product image angles');
    figure.append(view, thumbs);
    const selectedPhotos = photos.slice(0, 5);
    const select = (photo, button) => {
      image.src = photo.src;
      image.alt = `${title} - ${photo.label}`;
      caption.textContent = photo.label;
      thumbs.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    };
    selectedPhotos.forEach((photo, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'product-gallery-thumb';
      button.setAttribute('aria-label', `${title}: ${photo.label}`);
      button.setAttribute('aria-pressed', 'false');
      const thumb = document.createElement('img');
      thumb.src = photo.src;
      thumb.alt = '';
      thumb.loading = 'lazy';
      thumb.decoding = 'async';
      button.append(thumb);
      button.addEventListener('click', () => select(photo, button));
      if (selectedPhotos.length > 1) thumbs.append(button);
      if (index === 0) select(photo, button);
    });
    window.enableProductGalleryCarousel(thumbs);
    anchor.hidden = true;
    anchor.after(figure);
  };
})();
