document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const loadingOverlay = document.getElementById('loadingOverlay');
  const header = document.querySelector('.site-header');
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id], footer');
  const revealItems = document.querySelectorAll('.reveal');
  const statItems = document.querySelectorAll('.stat-card h3');
  const testimonialItems = document.querySelectorAll('.testimonial');
  const sliderButtons = document.querySelectorAll('.slider-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const openModalButtons = document.querySelectorAll('.open-modal');
  const admissionModal = document.getElementById('admissionModal');
  const modalClose = document.querySelector('.modal-close');
  const admissionForm = document.getElementById('admissionForm');
  const admissionMessage = document.getElementById('admissionMessage');
  const contactForm = document.getElementById('contactForm');
  const backToTop = document.getElementById('backToTop');
  let currentTestimonial = 0;
  let testimonialInterval;

  setTimeout(() => {
    body.classList.add('loaded');
  }, 700);

  const closeLoading = () => {
    loadingOverlay.style.display = 'none';
  };

  window.addEventListener('load', closeLoading);

  const handleHeaderScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    backToTop.classList.toggle('show', window.scrollY > 600);
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  hamburger.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('stat-card')) {
            animateCounter(entry.target.querySelector('h3'));
          }
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));

  const animateCounter = (element) => {
    if (element.dataset.animated) return;
    const target = Number(element.dataset.target || 0);
    const suffix = target === 95 ? '%' : target === 15 ? '+' : target === 2500 ? '+' : '+';
    const duration = 1400;
    const startTime = performance.now();

    const update = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      element.textContent = `${value}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = `${target}${suffix}`;
      }
    };

    element.dataset.animated = 'true';
    requestAnimationFrame(update);
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${id}`);
        });
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  const showTestimonial = (index) => {
    testimonialItems.forEach((item, itemIndex) => {
      item.classList.toggle('active', itemIndex === index);
    });
  };

  const nextTestimonial = () => {
    currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
    showTestimonial(currentTestimonial);
  };

  const prevTestimonial = () => {
    currentTestimonial = (currentTestimonial - 1 + testimonialItems.length) % testimonialItems.length;
    showTestimonial(currentTestimonial);
  };

  sliderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.classList.contains('next-btn')) {
        nextTestimonial();
      } else {
        prevTestimonial();
      }
    });
  });

  const startSlider = () => {
    clearInterval(testimonialInterval);
    testimonialInterval = setInterval(nextTestimonial, 5000);
  };

  startSlider();

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.getAttribute('data-src');
      lightboxImage.src = src;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.classList.contains('lightbox-close')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
      closeModal();
    }
  });

  const openModal = () => {
    admissionModal.classList.add('open');
    admissionModal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    admissionModal.classList.remove('open');
    admissionModal.setAttribute('aria-hidden', 'true');
  };

  openModalButtons.forEach((button) => {
    button.addEventListener('click', () => {
      openModal();
    });
  });

  modalClose.addEventListener('click', closeModal);
  admissionModal.addEventListener('click', (event) => {
    if (event.target === admissionModal) {
      closeModal();
    }
  });

  admissionForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(admissionForm);
    const values = Array.from(formData.values());
    const isValid = values.every((value) => String(value).trim() !== '');

    if (!isValid) {
      admissionMessage.textContent = 'Please fill out all admission fields before submitting.';
      admissionMessage.style.color = '#c0392b';
      return;
    }

    admissionMessage.textContent = 'Application submitted successfully! We will contact you soon.';
    admissionMessage.style.color = '#2e7d32';
    admissionForm.reset();
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = contactForm.querySelectorAll('input, textarea');
    const isValid = Array.from(fields).every((field) => field.value.trim() !== '');
    const message = contactForm.querySelector('.form-message');

    if (!isValid) {
      message.textContent = 'Please complete all contact form fields.';
      message.style.color = '#c0392b';
      return;
    }

    message.textContent = 'Thank you! Your message has been sent successfully.';
    message.style.color = '#2e7d32';
    contactForm.reset();
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        event.preventDefault();
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if (window.matchMedia('(max-width: 980px)').matches) {
    mainNav.classList.remove('open');
  }
});
