// ── Lightbox for Galeries page ──────────────────────────
(function () {
  const overlay = document.getElementById('lightbox-overlay');
  const img = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const counter = document.getElementById('lightbox-counter');

  if (!overlay) return;

  const photos = Array.from(document.querySelectorAll('.galerie-photo img'));
  let currentIndex = 0;

  function open(index) {
    currentIndex = index;
    img.src = photos[index].src;
    counter.textContent = (index + 1) + ' / ' + photos.length;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function next() {
    currentIndex = (currentIndex + 1) % photos.length;
    img.src = photos[currentIndex].src;
    counter.textContent = (currentIndex + 1) + ' / ' + photos.length;
    img.style.animation = 'none';
    img.offsetHeight; // trigger reflow
    img.style.animation = '';
  }

  function prev() {
    currentIndex = (currentIndex - 1 + photos.length) % photos.length;
    img.src = photos[currentIndex].src;
    counter.textContent = (currentIndex + 1) + ' / ' + photos.length;
    img.style.animation = 'none';
    img.offsetHeight;
    img.style.animation = '';
  }

  // Click on photo to open
  photos.forEach(function (photo, i) {
    photo.parentElement.addEventListener('click', function () {
      open(i);
    });
  });

  // Controls
  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  // Click overlay backdrop to close
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) close();
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  overlay.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  overlay.addEventListener('touchend', function (e) {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
  }, { passive: true });
})();
