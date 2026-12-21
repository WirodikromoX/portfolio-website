// =====================================================
// about.js — only needed on about.html
// Crochet gallery: "See more photos" opens a popup grid;
// click a photo to enlarge it, then use the arrows (or the
// left/right arrow keys) to move between photos. Esc closes.
// =====================================================

const openBtn = document.getElementById('open-gallery');
const modal = document.getElementById('gallery-modal');

if (openBtn && modal) {
  const closeBtn = document.getElementById('gallery-close');
  const items = Array.from(modal.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  let current = 0;

  openBtn.addEventListener('click', () => {
    modal.showModal();
    document.body.style.overflow = 'hidden';
  });

  const closeGallery = () => modal.close();
  closeBtn.addEventListener('click', closeGallery);
  modal.addEventListener('close', () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    openBtn.focus();
  });

  // click on the dark backdrop (outside the dialog box) closes it
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeGallery();
  });

  function showPhoto(index) {
    current = (index + items.length) % items.length;
    const img = items[current].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    const caption = items[current].dataset.caption || '';
    lbCaption.textContent = caption;
    lbCaption.hidden = !caption;
    lightbox.hidden = false;
  }

  items.forEach((item, i) => item.addEventListener('click', () => showPhoto(i)));
  document.getElementById('lb-close').addEventListener('click', () => { lightbox.hidden = true; });
  document.getElementById('lb-prev').addEventListener('click', () => showPhoto(current - 1));
  document.getElementById('lb-next').addEventListener('click', () => showPhoto(current + 1));

  // Esc closes the enlarged photo first, then the gallery
  modal.addEventListener('cancel', (e) => {
    if (!lightbox.hidden) {
      e.preventDefault();
      lightbox.hidden = true;
    }
  });
  modal.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'ArrowLeft') showPhoto(current - 1);
    if (e.key === 'ArrowRight') showPhoto(current + 1);
  });

  // swipe left/right on the enlarged photo (phones)
  let startX = null;
  lightbox.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
}
