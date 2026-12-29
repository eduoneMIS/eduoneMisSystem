const dialog = document.getElementById('image-zoom-dialog');
const zoomImage = document.getElementById('image-zoom-img');
const zoomCaption = document.getElementById('image-zoom-caption');
const closeButton = document.getElementById('image-zoom-close');

if (dialog && zoomImage && zoomCaption && closeButton) {
  let lastTrigger = null;

  const open = (trigger) => {
    const thumbnail = trigger.querySelector('img');
    if (!thumbnail) return;

    lastTrigger = trigger;
    zoomImage.src = thumbnail.currentSrc || thumbnail.src;
    zoomImage.alt = thumbnail.alt || '';
    zoomCaption.textContent = trigger.dataset.caption || thumbnail.alt || '';
    document.body.classList.add('has-dialog');

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  };

  const close = () => {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
      return;
    }

    dialog.removeAttribute('open');
    document.body.classList.remove('has-dialog');
    if (zoomImage) zoomImage.removeAttribute('src');
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  };

  for (const trigger of document.querySelectorAll('[data-zoom]')) {
    trigger.addEventListener('click', () => open(trigger));
  }

  closeButton.addEventListener('click', close);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener('close', () => {
    document.body.classList.remove('has-dialog');
    zoomImage.removeAttribute('src');
    zoomImage.alt = '';
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  });
}
