(() => {
  const trigger = document.getElementById("open-gallery");
  const overlay = document.getElementById("gallery-overlay");
  const image = document.getElementById("gallery-image");
  const closeButton = document.getElementById("gallery-close");
  const nextButton = document.getElementById("gallery-next");
  const counter = document.getElementById("gallery-counter");

  // Keep this list in sync with gallery/images.json when changing gallery files.
  const images = Array.from({ length: 32 }, (_, i) => `images/${i + 1}.jpg`);
  let current = 0;
  let previousFocus = null;
  let touchStartX = 0;

  function showImage() {
    image.src = "gallery/" + images[current];
    counter.textContent = `${current + 1} / ${images.length}`;
    nextButton.hidden = images.length < 2;
  }

  function openGallery(event) {
    event.preventDefault();
    if (!images.length) return;
    previousFocus = document.activeElement;
    current = 0;
    showImage();
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("gallery-open");
    closeButton.focus();
  }

  function closeGallery() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gallery-open");
    if (previousFocus) previousFocus.focus();
  }

  function nextImage() {
    if (!images.length) return;
    current = (current + 1) % images.length;
    showImage();
  }

  trigger.addEventListener("click", openGallery);
  closeButton.addEventListener("click", closeGallery);
  nextButton.addEventListener("click", nextImage);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeGallery();
  });
  document.addEventListener("keydown", event => {
    if (!overlay.classList.contains("is-open")) return;
    if (event.key === "Escape") closeGallery();
    if (event.key === "ArrowRight" || event.key === " ") {
      event.preventDefault();
      nextImage();
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      current = (current - 1 + images.length) % images.length;
      showImage();
    }
  });
  overlay.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  overlay.addEventListener("touchend", event => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) {
      if (delta < 0) nextImage();
      else {
        current = (current - 1 + images.length) % images.length;
        showImage();
      }
    }
  }, { passive: true });
})();
