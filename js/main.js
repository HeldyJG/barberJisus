/* =============================================
   BARBERÍA YISUS — Main Logic
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // --- Theme Toggle ---
  const html = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  const setTheme = (theme) => {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  const toggleTheme = () => {
    const current = html.getAttribute('data-theme');
    html.classList.add('theme-transitioning');
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        html.classList.remove('theme-transitioning');
      });
    });
  };

  // Load saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  } else {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    if (prefersLight) {
      html.setAttribute('data-theme', 'light');
    }
  }

  themeToggle.addEventListener('click', toggleTheme);

  // --- Page Load & Hero Zoom Effect ---
  const loadBar = document.createElement('div');
  loadBar.className = 'page-load-bar';
  document.body.appendChild(loadBar);
  
  const heroBg = document.getElementById('hero-bg-img');
  window.addEventListener('load', () => {
    if (heroBg) {
      heroBg.classList.add('loaded');
    }
  });

  // --- Scroll Progress Bar ---
  const progressIndicator = document.createElement('div');
  progressIndicator.className = 'scroll-progress';
  document.body.appendChild(progressIndicator);

  window.addEventListener('scroll', () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight > 0) {
      const scrollPercent = (window.scrollY / scrollHeight);
      progressIndicator.style.transform = `scaleX(${scrollPercent})`;
    }
  });

  // --- Scrolled Navbar & Scrollspy ---
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    // Scrolled class toggle
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scrollspy active state matching
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', onScroll);
  onScroll(); // Run initially in case page loaded mid-way down

  // --- Mobile Hamburger Menu ---
  const hamburger = document.getElementById('hamburger-btn');
  const navLinksList = document.getElementById('nav-links');

  // Add mobile CTA button inside menu if on tablet/mobile
  const mobileCta = document.createElement('li');
  mobileCta.className = 'nav-cta-mobile';
  mobileCta.innerHTML = `
    <a href="https://wa.me/981296974?text=Hola!%20Quiero%20reservar%20una%20cita" class="btn-primary btn-sm" target="_blank" rel="noopener">
      Reservar Cita
    </a>
  `;
  navLinksList.appendChild(mobileCta);

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    navLinksList.classList.toggle('open');
  });

  // Close menu when clicking nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      navLinksList.classList.remove('open');
    });
  });

  // --- Scroll Animations (Intersection Observer) ---
  const animateElements = document.querySelectorAll('[data-animate]');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Apply stagger delay if present
        const delay = entry.target.getAttribute('data-delay');
        if (delay) {
          setTimeout(() => {
            entry.target.classList.add('animated');
          }, delay);
        } else {
          entry.target.classList.add('animated');
        }
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, observerOptions);

  animateElements.forEach(el => observer.observe(el));

  // --- Hero Floating Particles ---
  const particlesContainer = document.getElementById('hero-particles');
  if (particlesContainer) {
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // Randomize values
      const size = Math.random() * 3 + 1;
      const left = Math.random() * 100;
      const duration = Math.random() * 5 + 4;
      const delay = Math.random() * 5;
      const drift = Math.random() * 40 - 20;

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.setProperty('--drift', `${drift}px`);

      particlesContainer.appendChild(particle);
    }
  }

  // --- Section Particles (only on edges where there's no content) ---
  const sectionParticlesContainers = document.querySelectorAll('.section-particles');
  sectionParticlesContainers.forEach(container => {
    const count = 18;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'section-particle';

      const size = Math.random() * 2 + 1;
      const edge = Math.floor(Math.random() * 4);
      let left, top;

      switch (edge) {
        case 0: left = Math.random() * 8;      top = Math.random() * 100; break;
        case 1: left = Math.random() * 8 + 92; top = Math.random() * 100; break;
        case 2: left = Math.random() * 100;    top = Math.random() * 8;   break;
        case 3: left = Math.random() * 100;    top = Math.random() * 8 + 92; break;
      }

      const duration = Math.random() * 6 + 6;
      const delay = Math.random() * 6;
      const driftX = Math.random() * 30 + 10;
      const driftY = Math.random() * 15 + 5;
      let driftX2, driftY2;

      switch (edge) {
        case 0:
          driftX2 = driftX + Math.random() * 15;
          driftY2 = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 20 + 5);
          break;
        case 1:
          driftX2 = -(driftX + Math.random() * 15);
          driftY2 = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 20 + 5);
          break;
        case 2:
          driftX2 = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 20 + 5);
          driftY2 = driftY + Math.random() * 15;
          break;
        case 3:
          driftX2 = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 20 + 5);
          driftY2 = -(driftY + Math.random() * 15);
          break;
      }

      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${left}%`;
      p.style.top = `${top}%`;
      p.style.animationDuration = `${duration}s`;
      p.style.animationDelay = `${delay}s`;
      p.style.setProperty('--drift-x', `${driftX}px`);
      p.style.setProperty('--drift-y', `${driftY}px`);
      p.style.setProperty('--drift-x2', `${driftX2}px`);
      p.style.setProperty('--drift-y2', `${driftY2}px`);

      container.appendChild(p);
    }
  });

  // --- Testimonials Slider Track ---
  const track = document.getElementById('testimonials-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  const dotsContainer = document.getElementById('slider-dots');
  
  if (track && cards.length > 0) {
    let currentIndex = 0;
    
    // Create dots navigation dynamically
    cards.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      dot.setAttribute('aria-label', `Testimonio ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    const updateSlider = () => {
      const isMobile = window.innerWidth <= 768;
      const gap = 24; // 1.5rem gap
      let width = cards[0].clientWidth + gap;
      
      // On desktop, width represents a single slide movement
      track.style.transform = `translateX(-${currentIndex * width}px)`;
      
      // Update active state on cards
      cards.forEach((card, idx) => {
        card.classList.toggle('active', idx === currentIndex);
      });

      // Update dots
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
        dot.setAttribute('aria-selected', idx === currentIndex ? 'true' : 'false');
      });
    };

    const goToSlide = (index) => {
      const maxIndex = cards.length - (window.innerWidth > 992 ? 3 : window.innerWidth > 768 ? 2 : 1);
      currentIndex = Math.max(0, Math.min(index, maxIndex));
      updateSlider();
    };

    nextBtn.addEventListener('click', () => {
      const maxIndex = cards.length - (window.innerWidth > 992 ? 3 : window.innerWidth > 768 ? 2 : 1);
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0; // wrap around
      }
      updateSlider();
    });

    prevBtn.addEventListener('click', () => {
      const maxIndex = cards.length - (window.innerWidth > 992 ? 3 : window.innerWidth > 768 ? 2 : 1);
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        currentIndex = maxIndex; // wrap around to last page
      }
      updateSlider();
    });

    // Handle resize
    window.addEventListener('resize', () => {
      currentIndex = 0;
      updateSlider();
    });
    
    updateSlider(); // Init
  }

  // --- Real-time Barber Shop Open/Closed Status ---
  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');

  const updateShopStatus = () => {
    if (!statusDot || !statusText) return;

    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours + minutes / 60;

    let isOpen = false;
    let scheduleText = '';

    // Schedule Rules:
    // Lun-Vie: 9:00 AM - 8:00 PM (9 to 20)
    // Sábado: 8:00 AM - 6:00 PM (8 to 18)
    // Domingo: Cerrado

    if (day >= 1 && day <= 5) { // Monday to Friday
      if (currentTime >= 9 && currentTime < 20) {
        isOpen = true;
        scheduleText = 'Abierto ahora (Cierra a las 8:00 PM)';
      } else {
        scheduleText = 'Cerrado ahora (Abre mañana a las 9:00 AM)';
      }
    } else if (day === 6) { // Saturday
      if (currentTime >= 8 && currentTime < 18) {
        isOpen = true;
        scheduleText = 'Abierto ahora (Cierra a las 6:00 PM)';
      } else {
        scheduleText = 'Cerrado ahora (Abre el lunes a las 9:00 AM)';
      }
    } else { // Sunday
      scheduleText = 'Cerrado hoy (Abre el lunes a las 9:00 AM)';
    }

    if (isOpen) {
      statusDot.className = 'status-dot open';
      statusText.textContent = scheduleText;
    } else {
      statusDot.className = 'status-dot closed';
      statusText.textContent = scheduleText;
    }
  };

  updateShopStatus();
  setInterval(updateShopStatus, 60000); // Check status every minute

});
