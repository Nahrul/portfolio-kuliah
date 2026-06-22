document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const loader = document.getElementById('loader');
  const navToggle = document.getElementById('navToggle');
  const navPanel = document.getElementById('navPanel');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const themeToggle = document.getElementById('themeToggle');
  const themeToggleText = themeToggle.querySelector('.theme-toggle-text');
  const typingText = document.getElementById('typingText');
  const backToTop = document.getElementById('backToTop');
  const currentYear = document.getElementById('currentYear');
  const toast = document.getElementById('toast');
  const techTrack = document.getElementById('techTrack');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const certificateModal = document.getElementById('certificateModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalType = document.getElementById('modalType');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = certificateModal.querySelector('.modal-close');
  const skillItems = Array.from(document.querySelectorAll('.skill-item'));
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const certificateCards = Array.from(document.querySelectorAll('.certificate-card'));
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const countValues = Array.from(document.querySelectorAll('.stat-value'));
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');

  currentYear.textContent = new Date().getFullYear();

  const storedTheme = localStorage.getItem('portfolio-theme');
  if (storedTheme) {
    root.dataset.theme = storedTheme;
    updateThemeToggle(storedTheme);
  }

  window.setTimeout(() => {
    loader.classList.add('is-hidden');
    document.body.classList.remove('is-locked');
  }, 500);

  navToggle.addEventListener('click', () => {
    const isOpen = navPanel.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || !targetId.startsWith('#')) {
        return;
      }

      event.preventDefault();
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const offset = Math.max(0, targetSection.getBoundingClientRect().top + window.scrollY - 110);
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }

      navPanel.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  themeToggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = nextTheme;
    localStorage.setItem('portfolio-theme', nextTheme);
    updateThemeToggle(nextTheme);
    showToast(`Mode ${nextTheme === 'light' ? 'light' : 'dark'} aktif.`);
  });

  function updateThemeToggle(theme) {
    themeToggleText.textContent = theme === 'light' ? 'Light' : 'Dark';
    themeToggle.querySelector('.theme-toggle-icon').textContent = theme === 'light' ? '◑' : '◐';
  }

  const typingMessages = [
    'Mahasiswa Informatika',
    'Web Developer',
    'Machine Learning Enthusiast',
    'UI/UX Designer'
  ];

  let typingIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeMessage() {
    const currentMessage = typingMessages[typingIndex];
    if (!deleting) {
      charIndex += 1;
      typingText.textContent = currentMessage.slice(0, charIndex);
      if (charIndex === currentMessage.length) {
        deleting = true;
        window.setTimeout(typeMessage, 1300);
        return;
      }
    } else {
      charIndex -= 1;
      typingText.textContent = currentMessage.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        typingIndex = (typingIndex + 1) % typingMessages.length;
      }
    }

    window.setTimeout(typeMessage, deleting ? 48 : 75);
  }

  typeMessage();

  const observerOptions = {
    threshold: 0.22,
    rootMargin: '0px 0px -10% 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.classList.contains('skill-group')) {
          animateSkills(entry.target);
        }
        if (entry.target.classList.contains('stat-card')) {
          animateCounter(entry.target.querySelector('.stat-value'));
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const activeId = entry.target.getAttribute('id');
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('active', isActive);
      });
    });
  }, {
    threshold: 0.5,
    rootMargin: '-15% 0px -35% 0px'
  });

  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

  const progressObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateSkills(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.skill-group').forEach((group) => progressObserver.observe(group));

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateCounter(entry.target.querySelector('.stat-value'));
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.45 });

  document.querySelectorAll('.stat-card').forEach((card) => counterObserver.observe(card));

  function animateSkills(group) {
    const bars = group.querySelectorAll('.skill-item');
    bars.forEach((bar, index) => {
      const progress = bar.getAttribute('data-progress');
      const fill = bar.querySelector('.skill-bar span');
      window.setTimeout(() => {
        fill.style.width = `${progress}%`;
      }, index * 90);
    });
  }

  function animateCounter(node) {
    if (!node || node.dataset.animated === 'true') {
      return;
    }

    node.dataset.animated = 'true';
    const target = Number(node.dataset.count || 0);
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      node.textContent = Math.floor(elapsed * target).toString();
      if (elapsed < 1) {
        requestAnimationFrame(update);
      } else {
        node.textContent = `${target}+`;
      }
    }

    requestAnimationFrame(update);
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));

      projectCards.forEach((card) => {
        const categories = card.dataset.category.split(',').map((item) => item.trim());
        const shouldShow = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  certificateCards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.add('is-active');
      modalTitle.textContent = card.dataset.title;
      modalType.textContent = card.dataset.type;
      modalDesc.textContent = card.dataset.desc;
      modalImage.src = card.dataset.image;
      modalImage.alt = card.dataset.title;
      certificateModal.classList.add('is-open');
      certificateModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
    });
  });

  function closeModal() {
    certificateModal.classList.remove('is-open');
    certificateModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    modalImage.removeAttribute('src');
    modalImage.alt = 'Preview sertifikat';
    certificateCards.forEach((card) => card.classList.remove('is-active'));
  }

  certificateModal.addEventListener('click', (event) => {
    if (event.target === certificateModal) {
      closeModal();
    }
  });

  modalClose.addEventListener('click', closeModal);
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && certificateModal.classList.contains('is-open')) {
      closeModal();
    }
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    let valid = true;

    if (name.length < 3) {
      setError('name', 'Nama minimal 3 karakter.');
      valid = false;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('email', 'Masukkan email yang valid.');
      valid = false;
    }

    if (message.length < 20) {
      setError('message', 'Pesan minimal 20 karakter.');
      valid = false;
    }

    if (!valid) {
      formStatus.textContent = 'Periksa kembali isian form.';
      formStatus.style.color = '#ff8aa0';
      return;
    }

    formStatus.textContent = 'Pesan berhasil divalidasi. Silakan hubungi saya melalui email untuk tindak lanjut.';
    formStatus.style.color = 'var(--primary)';
    contactForm.reset();
    showToast('Pesan siap dikirim.');
  });

  function setError(fieldName, message) {
    const input = contactForm.querySelector(`[name="${fieldName}"]`);
    const error = document.querySelector(`[data-error-for="${fieldName}"]`);
    input.classList.add('is-invalid');
    error.textContent = message;
  }

  function clearErrors() {
    ['name', 'email', 'message'].forEach((fieldName) => {
      const input = contactForm.querySelector(`[name="${fieldName}"]`);
      const error = document.querySelector(`[data-error-for="${fieldName}"]`);
      input.classList.remove('is-invalid');
      error.textContent = '';
    });
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  const particles = [];
  let animationFrameId;

  function resizeCanvas() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function createParticles() {
    particles.length = 0;
    const count = Math.min(58, Math.floor(window.innerWidth / 18));
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 2.2 + 0.8,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.5 + 0.15
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((particle, index) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x < -20) particle.x = window.innerWidth + 20;
      if (particle.x > window.innerWidth + 20) particle.x = -20;
      if (particle.y < -20) particle.y = window.innerHeight + 20;
      if (particle.y > window.innerHeight + 20) particle.y = -20;

      ctx.beginPath();
      ctx.fillStyle = `rgba(122, 184, 255, ${particle.alpha})`;
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();

      for (let j = index + 1; j < particles.length; j += 1) {
        const other = particles[j];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(123, 97, 255, ${0.12 - distance / 1200})`;
          ctx.lineWidth = 1;
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        }
      }
    });
    animationFrameId = requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });

  window.addEventListener('scroll', () => {
    const isVisible = window.scrollY > 400;
    backToTop.classList.toggle('is-visible', isVisible);
  }, { passive: true });

  backToTop.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
