(() => {
  function initializeProduct3dViewer(view) {
    const stage = view.querySelector('.product-3d-stage');
    const image = stage && stage.querySelector('img');
    const centerButton = view.querySelector('.product-3d-reset');

    if (!stage || !image || !centerButton) {
      throw new Error('The interactive product image viewer is missing required elements.');
    }

    let rotationX = 0;
    let rotationY = 0;
    let activePointerId = null;
    let lastX = 0;
    let lastY = 0;

    function normalizeAngle(angle) {
      return ((angle + 180) % 360 + 360) % 360 - 180;
    }

    function updateView() {
      image.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
    }

    function centerView() {
      rotationX = 0;
      rotationY = 0;
      updateView();
    }

    stage.setAttribute(
      'aria-label',
      `Interactive view of ${image.alt}. Drag to rotate, use arrow keys to turn, or press Home to center.`
    );

    stage.addEventListener('pointerdown', event => {
      if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;

      activePointerId = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      stage.classList.add('is-dragging');
      stage.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    stage.addEventListener('pointermove', event => {
      if (event.pointerId !== activePointerId) return;

      rotationY = normalizeAngle(rotationY + (event.clientX - lastX) * 0.75);
      rotationX = normalizeAngle(rotationX - (event.clientY - lastY) * 0.75);
      lastX = event.clientX;
      lastY = event.clientY;
      updateView();
    });

    function stopDragging(event) {
      if (event.pointerId !== activePointerId) return;
      activePointerId = null;
      stage.classList.remove('is-dragging');
    }

    stage.addEventListener('pointerup', stopDragging);
    stage.addEventListener('pointercancel', stopDragging);
    stage.addEventListener('lostpointercapture', stopDragging);

    stage.addEventListener('keydown', event => {
      const step = event.shiftKey ? 30 : 12;

      if (event.key === 'ArrowLeft') rotationY -= step;
      else if (event.key === 'ArrowRight') rotationY += step;
      else if (event.key === 'ArrowUp') rotationX += step;
      else if (event.key === 'ArrowDown') rotationX -= step;
      else if (event.key === 'Home') {
        centerView();
        event.preventDefault();
        return;
      } else {
        return;
      }

      rotationX = normalizeAngle(rotationX);
      rotationY = normalizeAngle(rotationY);
      updateView();
      event.preventDefault();
    });

    centerButton.addEventListener('click', centerView);
  }

  window.initializeProduct3dViewer = initializeProduct3dViewer;
})();
