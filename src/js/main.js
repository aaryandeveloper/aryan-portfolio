const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

/** @type {HTMLElement | null} */
const loadingEl = document.getElementById('loading');
/** @type {HTMLElement | null} */
const loadingTextEl = document.getElementById('loading-text');
/** @type {HTMLElement | null} */
const scrollProgressEl = document.getElementById('scroll-progress');
/** @type {HTMLElement | null} */
const typingEl = document.getElementById('typing-text');
/** @type {HTMLElement | null} */
const terminalOutputEl = document.getElementById('terminal-output');
/** @type {HTMLElement | null} */
const gitStatusEl = document.getElementById('git-status');
/** @type {HTMLCanvasElement | null} */
const canvas = document.getElementById('particles');
/** @type {HTMLElement | null} */
const menuToggle = document.getElementById('menu-toggle');
/** @type {HTMLElement | null} */
const navLinks = document.getElementById('nav-links');
/** @type {HTMLElement | null} */
const scrollTopBtn = document.getElementById('scroll-top');

function initLoadingScreen() {
  if (!loadingEl || !loadingTextEl || prefersReducedMotion) {
    if (loadingEl) loadingEl.style.display = 'none';
    return;
  }

  const loadingTexts = [
    '$ booting system...',
    '$ loading modules...',
    '$ compiling portfolio...',
    '$ almost ready...',
  ];
  let index = 0;

  const interval = setInterval(() => {
    index += 1;
    if (index < loadingTexts.length) {
      loadingTextEl.textContent = loadingTexts[index];
    }
  }, 400);

  setTimeout(() => {
    clearInterval(interval);
    loadingEl.style.opacity = '0';
    loadingEl.style.transition = 'opacity 0.5s';
    setTimeout(() => {
      loadingEl.style.display = 'none';
    }, 500);
  }, 2200);
}

function initCustomCursor() {
  if (isTouchDevice || prefersReducedMotion) return;

  document.body.classList.add('custom-cursor');

  const cursor = document.getElementById('custom-cursor');
  const ring = document.getElementById('cursor-ring');
  if (!cursor || !ring) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursor.style.left = `${mouseX - 6}px`;
    cursor.style.top = `${mouseY - 6}px`;
  });

  function animateRing() {
    ringX += (mouseX - ringX - 20) * 0.12;
    ringY += (mouseY - ringY - 20) * 0.12;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }

  animateRing();

  document.querySelectorAll('a, button, .project-card, .skill-card').forEach((element) => {
    element.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      ring.style.width = '60px';
      ring.style.height = '60px';
    });
    element.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      ring.style.width = '40px';
      ring.style.height = '40px';
    });
  });
}

function initParticles() {
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  /** @type {Array<{x:number,y:number,vx:number,vy:number,size:number,opacity:number,color:string}>} */
  let particles = [];
  let mouseX = 0;
  let mouseY = 0;
  let animationId = 0;

  const particleCount = window.innerWidth < 768 ? 35 : 80;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
      color: Math.random() > 0.5 ? '0,245,255' : '108,99,255',
    };
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
      const dx = mouseX - particle.x;
      const dy = mouseY - particle.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 150) {
        particle.vx += (dx / dist) * 0.02;
        particle.vy += (dy / dist) * 0.02;
      }

      particle.vx *= 0.99;
      particle.vy *= 0.99;
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${particle.color},${particle.opacity})`;
      ctx.fill();

      particles.forEach((other, otherIndex) => {
        if (index === otherIndex) return;
        const dx2 = particle.x - other.x;
        const dy2 = particle.y - other.y;
        const distance = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        if (distance < 100) {
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(0,245,255,${0.03 * (1 - distance / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });

    animationId = requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  particles = Array.from({ length: particleCount }, createParticle);

  window.addEventListener('resize', () => {
    resizeCanvas();
    particles = Array.from({ length: window.innerWidth < 768 ? 35 : 80 }, createParticle);
  });

  if (!isTouchDevice) {
    document.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    });
  }

  drawParticles();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      drawParticles();
    }
  });
}

function initScrollProgress() {
  if (!scrollProgressEl) return;

  window.addEventListener(
    'scroll',
    () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      scrollProgressEl.style.width = `${pct}%`;
    },
    { passive: true }
  );
}

function initRevealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  reveals.forEach((element) => observer.observe(element));
}

function initTypingEffect() {
  if (!typingEl || prefersReducedMotion) {
    if (typingEl) typingEl.textContent = 'Senior Software Engineer';
    return;
  }

  const phrases = [
    'Senior Software Engineer',
    'WordPress Technical Lead',
    'WooCommerce Specialist',
    'API Integration Expert',
    'Performance Optimizer',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    const current = phrases[phraseIndex];

    if (deleting) {
      typingEl.textContent = current.substring(0, charIndex - 1);
      charIndex -= 1;
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, 400);
        return;
      }
      setTimeout(typeEffect, 50);
    } else {
      typingEl.textContent = current.substring(0, charIndex + 1);
      charIndex += 1;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeEffect, 2000);
        return;
      }
      setTimeout(typeEffect, 80);
    }
  }

  setTimeout(typeEffect, 2500);
}

function initTerminalAnimation() {
  if (!terminalOutputEl) return;

  const termLines = [
    '<span class="t-dim">$</span> <span class="t-cyan">whoami</span>',
    '<span class="t-green">→ aryan-bhatt</span> <span class="t-dim">// Senior Software Engineer</span>',
    '',
    '<span class="t-dim">$</span> <span class="t-cyan">git log --oneline -3</span>',
    '<span class="t-purple">a3f9c21</span> <span class="t-white">feat: shipped WheelFront marketplace</span>',
    '<span class="t-purple">b8e2d14</span> <span class="t-white">perf: 95+ Lighthouse across all clients</span>',
    '<span class="t-purple">c1a5f78</span> <span class="t-white">feat: led team of 5 devs to launch</span>',
    '',
    '<span class="t-dim">$</span> <span class="t-cyan">node --version && php --version</span>',
    '<span class="t-green">v20.11.0</span>',
    '<span class="t-green">PHP 8.3.0 (cli)</span>',
    '',
    '<span class="t-dim">$</span> <span class="t-pink">echo</span> <span class="t-white">"7 years. 176 projects. Let\'s build."</span>',
    '<span class="t-green">✔ Ready to ship.</span>_',
  ];

  let lineIndex = 0;

  function addTermLine() {
    if (lineIndex >= termLines.length) return;

    terminalOutputEl.innerHTML += `${termLines[lineIndex]}<br>`;
    lineIndex += 1;
    terminalOutputEl.scrollTop = terminalOutputEl.scrollHeight;

    const previousLine = termLines[lineIndex - 1];
    const delay =
      previousLine === ''
        ? 100
        : previousLine.startsWith('<span class="t-dim">$</span>')
          ? 800
          : 120;

    setTimeout(addTermLine, delay + Math.random() * 60);
  }

  setTimeout(addTermLine, prefersReducedMotion ? 0 : 2800);
}

function animateCounter(element, target, suffix = '') {
  const duration = 1500;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    element.textContent = `${Math.round(eased * target)}${suffix}`;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = parseInt(element.dataset.target || '0', 10);
        const label = element.parentElement?.querySelector('.stat-label')?.textContent || '';
        const suffix = label.includes('Years') || label.includes('Projects') ? '+' : '';

        animateCounter(element, target, suffix);
        counterObserver.unobserve(element);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('[data-target]').forEach((element) => {
    counterObserver.observe(element);
  });
}

function initFloatingSnippets() {
  if (prefersReducedMotion || window.innerWidth < 768) return;

  const snippets = [
    'const wp = new WordPress()',
    '{user_role: "admin"}',
    'SELECT * FROM wp_posts',
    'npm run build',
    'git commit -m "feat: ..."',
    '<?php if(is_user_logged_in()) ?>',
    'add_action("init", callback)',
    'WC()->cart->add_to_cart()',
    'wp_enqueue_script("app")',
    '.wp-block-group { gap: 2rem }',
    'register_rest_route("api/v1",...)',
  ];

  snippets.forEach((snippet) => {
    const element = document.createElement('div');
    element.className = 'float-snippet';
    element.textContent = snippet;
    element.style.left = `${10 + Math.random() * 80}%`;
    element.style.animationDuration = `${15 + Math.random() * 20}s`;
    element.style.animationDelay = `${Math.random() * 15}s`;
    element.style.fontSize = `${0.6 + Math.random() * 0.15}rem`;
    document.body.appendChild(element);
  });
}

function initCardTilt() {
  if (isTouchDevice || prefersReducedMotion) return;

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
      card.style.transition = 'transform 0.1s';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
    });
  });
}

function initGitStatusCycle() {
  if (!gitStatusEl || prefersReducedMotion) return;

  const gitMessages = [
    '176 commits · 7 years · 0 regrets',
    'on branch: main · status: clean',
    'last push: always on time',
    'next release: right now',
  ];

  let messageIndex = 0;

  setInterval(() => {
    messageIndex = (messageIndex + 1) % gitMessages.length;
    gitStatusEl.style.opacity = '0';
    setTimeout(() => {
      gitStatusEl.textContent = gitMessages[messageIndex];
      gitStatusEl.style.opacity = '1';
      gitStatusEl.style.transition = 'opacity 0.3s';
    }, 200);
  }, 3000);
}

function initMobileNav() {
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollTop() {
  if (!scrollTopBtn) return;

  window.addEventListener(
    'scroll',
    () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    },
    { passive: true }
  );

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

function initNavActions() {
  const hireBtn = document.getElementById('hire-btn');
  const contactSection = document.getElementById('contact');
  const projectsSection = document.getElementById('projects');

  hireBtn?.addEventListener('click', () => {
    contactSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  document.querySelectorAll('[data-scroll]').forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-scroll');
      const target = targetId ? document.getElementById(targetId) : null;
      target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  document.getElementById('view-projects-btn')?.addEventListener('click', () => {
    projectsSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  document.getElementById('contact-btn')?.addEventListener('click', () => {
    contactSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = 'aryanbhatt5300@gmail.com';
    const subjectInput = form.querySelector('input[name="subject"]');
    const messageInput = form.querySelector('textarea[name="message"]');
    const subject = subjectInput instanceof HTMLInputElement ? subjectInput.value : 'Portfolio Inquiry';
    const body = messageInput instanceof HTMLTextAreaElement ? messageInput.value : '';
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

function init() {
  initLoadingScreen();
  initCustomCursor();
  initParticles();
  initScrollProgress();
  initRevealOnScroll();
  initTypingEffect();
  initTerminalAnimation();
  initCounters();
  initFloatingSnippets();
  initCardTilt();
  initGitStatusCycle();
  initMobileNav();
  initScrollTop();
  initNavActions();
  initContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
