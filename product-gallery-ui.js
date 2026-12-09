(() => {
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
        button.append(thumb);
        button.addEventListener('click', () => select(photo, button));
        if (selectedPhotos.length > 1) thumbs.append(button);
        if (index === 0) select(photo, button);
      });
      anchor.append(caption, thumbs);
      return;
    }
    const figure = document.createElement('figure');
    figure.className = 'product-detail-gallery';
    const view = document.createElement('div');
    view.className = 'product-gallery-view';
    const image = document.createElement('img');
    image.className = 'product-gallery-main';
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
      button.append(thumb);
      button.addEventListener('click', () => select(photo, button));
      if (selectedPhotos.length > 1) thumbs.append(button);
      if (index === 0) select(photo, button);
    });
    anchor.hidden = true;
    anchor.after(figure);
  };
})();
