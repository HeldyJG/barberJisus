document.addEventListener('DOMContentLoaded', () => {
  const images = [
    { src: 'images/gallery/fondo1.jpg', label: 'Sala de Trabajo' },
    { src: 'images/gallery/diseño5.png', label: 'Diseño 5' },
    { src: 'images/gallery/diseño1.png', label: 'Diseño 1' },
    { src: 'images/gallery/diseño2.png', label: 'Diseño 2' },
    { src: 'images/gallery/diseño3.png', label: 'Diseño 3' },
    { src: 'images/gallery/diseño4.png', label: 'Diseño 4' },
    { src: 'images/gallery/diseño6.jpg', label: 'Diseño 6' },
    { src: 'images/gallery/equipo.png', label: 'Equipo' },
    { src: 'images/gallery/equipo2.jpg', label: 'Equipo 2' },
    { src: 'images/gallery/equipo3.jpg', label: 'Equipo 3' },
    { src: 'images/gallery/fondo2.jpg', label: 'Sala de Trabajo 2' },
  ];

  const featuredImg = document.getElementById('showcase-img');
  const featuredLabel = document.getElementById('showcase-label');
  const dotsContainer = document.getElementById('showcase-dots');
  const thumbsContainer = document.getElementById('showcase-thumbs');
  const prevBtn = document.getElementById('showcase-prev');
  const nextBtn = document.getElementById('showcase-next');

  let currentIndex = 0;
  let autoInterval = null;
  let pauseTimeout = null;
  const AUTO_DELAY = 4000;
  const PAUSE_RESUME = 4000;

  function updateGallery(index, userAction) {
    const data = images[index];

    featuredImg.classList.add('fade-transition');
    setTimeout(() => {
      featuredImg.src = data.src;
      featuredImg.alt = data.label;
      featuredLabel.textContent = data.label;
      featuredImg.classList.remove('fade-transition');
    }, 450);

    document.querySelectorAll('.showcase-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    document.querySelectorAll('.showcase-thumb').forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });

    if (userAction) {
      thumbsContainer.querySelector(`[data-index="${index}"]`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }

    currentIndex = index;
  }

  function nextImage() {
    const next = (currentIndex + 1) % images.length;
    updateGallery(next, false);
  }

  function prevImage() {
    const prev = (currentIndex - 1 + images.length) % images.length;
    updateGallery(prev, false);
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoInterval = setInterval(nextImage, AUTO_DELAY);
  }

  function stopAutoSlide() {
    if (autoInterval) {
      clearInterval(autoInterval);
      autoInterval = null;
    }
  }

  function pauseAutoSlide() {
    stopAutoSlide();
    if (pauseTimeout) clearTimeout(pauseTimeout);
    pauseTimeout = setTimeout(startAutoSlide, PAUSE_RESUME);
  }

  function goToImage(index) {
    if (index === currentIndex) return;
    updateGallery(index, true);
    pauseAutoSlide();
  }

  function buildDots() {
    images.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `showcase-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Ir a ${images[i].label}`);
      dot.addEventListener('click', () => goToImage(i));
      dotsContainer.appendChild(dot);
    });
  }

  function initThumbsClick() {
    document.querySelectorAll('.showcase-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const index = parseInt(thumb.getAttribute('data-index'), 10);
        goToImage(index);
      });
    });
  }

  buildDots();
  initThumbsClick();

  prevBtn.addEventListener('click', () => {
    const prev = (currentIndex - 1 + images.length) % images.length;
    updateGallery(prev, true);
    pauseAutoSlide();
  });
  nextBtn.addEventListener('click', () => {
    const next = (currentIndex + 1) % images.length;
    updateGallery(next, true);
    pauseAutoSlide();
  });

  featuredImg.addEventListener('load', () => {
    featuredImg.classList.remove('fade-transition');
  });

  const gallerySection = document.getElementById('gallery');
  let hasStarted = false;

  const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasStarted) {
        hasStarted = true;
        updateGallery(0);
        startAutoSlide();
      } else if (!entry.isIntersecting) {
        stopAutoSlide();
        if (pauseTimeout) {
          clearTimeout(pauseTimeout);
          pauseTimeout = null;
        }
      }
    });
  }, { threshold: 0.3 });

  if (gallerySection) {
    galleryObserver.observe(gallerySection);
  }
});
