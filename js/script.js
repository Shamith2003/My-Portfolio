/**
 * ================================================================
 * CYBERSECURITY PORTFOLIO — JavaScript
 * Author: Shamith Nimhara Abeykoon
 *
 * Features:
 * 1. Light / Dark theme toggle
 * 2. Mobile navigation toggle
 * 3. Smooth scroll with active section highlighting
 * 4. Scroll progress bar & Back-to-Top button
 * 5. Project domain filter tabs
 * 6. Project detail modals (open, switch, close, keyboard trap)
 * 7. One-click copy to clipboard with toast notification
 * 8. Scroll-triggered reveal animations with stagger
 * 9. Particle network background (hero)
 * 10. Typing effect (hero greeting)
 * 11. Animated counters (highlight numbers)
 * ================================================================
 */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rootEl = document.documentElement;

  // ================================================================
  // 1. LIGHT / DARK THEME TOGGLE
  // ================================================================
  var themeToggle = document.getElementById('theme-toggle');
  var THEME_STORAGE_KEY = 'portfolio-theme-v2';

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      // Storage unavailable (e.g. private browsing); continue without persistence
    }
  }

  function applyTheme(theme) {
    rootEl.setAttribute('data-theme', theme);
    if (themeToggle) {
      var isLight = theme === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark theme' : 'Switch to light theme'
      );
    }
  }

  var initialTheme = getSavedTheme() === 'dark' ? 'dark' : 'light';
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      var next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      saveTheme(next);
    });
  }

  // ================================================================
  // 2. MOBILE NAVIGATION
  // ================================================================
  var navToggle = document.getElementById('nav-toggle');
  var navLinks  = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ================================================================
  // 3. ACTIVE SECTION HIGHLIGHTING & 4. SCROLL EFFECTS (PARALLAX / TIMELINE / BACK-TO-TOP)
  // ================================================================
  var sections         = document.querySelectorAll('section[id], footer[id]');
  var navItems         = document.querySelectorAll('.nav-links a');
  var header           = document.getElementById('site-header');
  var scrollProgress   = document.getElementById('scroll-progress');
  var backToTopBtn     = document.getElementById('back-to-top');
  var heroSection      = document.getElementById('hero');
  var heroText         = document.querySelector('.hero-text');
  var heroPhotoWrap    = document.querySelector('.hero-photo-wrap');
  var heroGrid         = document.querySelector('.hero-bg-grid');
  var heroScrollCue    = document.getElementById('hero-scroll-cue');
  var timelineEl       = document.querySelector('.timeline');
  var timelineProgress = document.getElementById('timeline-progress');
  var scrollRafPending = false;

  function handleScrollUI() {
    var scrollY = window.scrollY;
    var scrollPos = scrollY + 120;
    var currentId = '';

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.getAttribute('id');
      }
    });

    navItems.forEach(function (item) {
      item.classList.remove('active');
      if (item.getAttribute('href') === '#' + currentId) {
        item.classList.add('active');
      }
    });

    if (header) {
      header.style.borderBottomColor = scrollY > 50 ? 'var(--border-light)' : 'var(--border)';
    }

    if (scrollProgress) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = percent.toFixed(1) + '%';
    }

    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.removeAttribute('hidden');
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
        backToTopBtn.setAttribute('hidden', '');
      }
    }

    // Scroll-linked Hero Parallax & Scroll Cue Fade
    if (!prefersReducedMotion && heroSection) {
      var heroHeight = heroSection.offsetHeight || window.innerHeight;
      if (scrollY <= heroHeight) {
        var heroRatio = Math.min(1, Math.max(0, scrollY / heroHeight));
        var heroFade = String(Math.max(0.15, 1 - heroRatio * 1.15));
        if (heroText) {
          heroText.style.transform = 'translateY(' + (scrollY * 0.14).toFixed(1) + 'px)';
          heroText.style.opacity = heroFade;
        }
        if (heroPhotoWrap) {
          heroPhotoWrap.style.transform = 'translateY(' + (scrollY * 0.09).toFixed(1) + 'px)';
          heroPhotoWrap.style.opacity = heroFade;
        }
        if (heroGrid) {
          heroGrid.style.transform = 'translateY(' + (scrollY * 0.08).toFixed(1) + 'px)';
        }
        if (heroScrollCue) {
          var cueOpacity = Math.max(0, 1 - scrollY / 140);
          heroScrollCue.style.opacity = cueOpacity.toFixed(2);
          heroScrollCue.style.pointerEvents = cueOpacity < 0.05 ? 'none' : 'auto';
        }
      }
    }

    // Scroll-linked Education Timeline Spine Progress
    if (!prefersReducedMotion && timelineEl && timelineProgress) {
      var rect = timelineEl.getBoundingClientRect();
      var triggerY = window.innerHeight * 0.68;
      var traveled = triggerY - rect.top;
      var pct = rect.height > 0 ? Math.min(100, Math.max(0, (traveled / rect.height) * 100)) : 0;
      timelineProgress.style.height = pct.toFixed(1) + '%';
    }
  }

  function requestScrollTick() {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(function () {
      scrollRafPending = false;
      handleScrollUI();
    });
  }

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener('resize', requestScrollTick, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  // ================================================================
  // 5. PROJECT DOMAIN FILTER TABS
  // ================================================================
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards  = document.querySelectorAll('.project-card');
  var filterStatus  = document.getElementById('filter-status');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      filterButtons.forEach(function (other) {
        var active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });

      var visibleCount = 0;
      projectCards.forEach(function (card) {
        var matches = filter === 'all' || card.getAttribute('data-domain') === filter;
        card.classList.toggle('is-filtered-out', !matches);
        if (matches) {
          card.classList.add('is-visible', 'reveal-settled');
          visibleCount++;
        }
      });

      if (filterStatus) {
        filterStatus.textContent = 'Showing ' + visibleCount + ' of ' + projectCards.length + ' labs';
      }
    });
  });

  // ================================================================
  // 6. PROJECT MODALS
  // ================================================================
  var detailButtons = document.querySelectorAll('.project-details-btn');
  var switchButtons = document.querySelectorAll('.modal-switch-btn');
  var activeModal   = null;
  var lastFocused   = null;

  function openModal(modalId, preserveFocusOrigin) {
    var modal = document.getElementById(modalId);
    if (!modal) return;

    if (!preserveFocusOrigin) {
      lastFocused = document.activeElement;
    }

    if (activeModal && activeModal !== modal) {
      activeModal.classList.remove('is-open');
      activeModal.setAttribute('hidden', '');
    }

    activeModal = modal;
    modal.removeAttribute('hidden');
    void modal.offsetWidth;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    var content = modal.querySelector('.modal-content');
    if (content) modal.scrollTop = 0;

    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!activeModal) return;

    var closingModal = activeModal;
    closingModal.classList.remove('is-open');
    document.body.style.overflow = '';
    activeModal = null;

    setTimeout(function () {
      if (!closingModal.classList.contains('is-open')) {
        closingModal.setAttribute('hidden', '');
      }
    }, 300);

    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  detailButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-project'), false);
    });
  });

  switchButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-open-project'), true);
    });
  });

  document.querySelectorAll('.modal-close').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && activeModal) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !activeModal) return;

    var focusable = activeModal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;

    var first = focusable[0];
    var last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ================================================================
  // 7. ONE-CLICK COPY WITH TOAST NOTIFICATION
  // ================================================================
  var copyButtons  = document.querySelectorAll('.copy-btn');
  var toastEl      = document.getElementById('toast');
  var toastMsgEl   = document.getElementById('toast-message');
  var toastTimer   = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;

    toastMsgEl.textContent = message;
    toastEl.removeAttribute('hidden');
    void toastEl.offsetWidth;
    toastEl.classList.add('is-visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
      setTimeout(function () {
        if (!toastEl.classList.contains('is-visible')) {
          toastEl.setAttribute('hidden', '');
        }
      }, 250);
    }, 2600);
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  copyButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      var label = btn.getAttribute('data-copy-label') || 'value';
      if (!value) return;

      function onSuccess() {
        btn.classList.add('is-copied');
        showToast('Copied ' + label + ' to clipboard');
        setTimeout(function () {
          btn.classList.remove('is-copied');
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(onSuccess, function () {
          if (fallbackCopy(value)) onSuccess();
        });
      } else if (fallbackCopy(value)) {
        onSuccess();
      }
    });
  });

  // ================================================================
  // 8. SCROLL-TRIGGERED REVEAL WITH DIRECTIONAL CHOREOGRAPHY & STAGGER
  // ================================================================
  function addRevealClass(selector, extraClass) {
    var nodes = document.querySelectorAll(selector);
    nodes.forEach(function (el) {
      el.classList.add('reveal');
      if (extraClass) el.classList.add(extraClass);
    });
    return nodes;
  }

  addRevealClass('.section-title, .section-subtitle, .project-filters-wrap, .footer-intro');
  addRevealClass('.about-text', 'reveal-left');
  addRevealClass('.highlight-card', 'reveal-scale');
  addRevealClass('.project-card', 'reveal-scale');
  addRevealClass('.skill-category');
  addRevealClass('.timeline-item', 'reveal-right');
  addRevealClass('.cert-group:first-child .cert-card', 'reveal-left');
  addRevealClass('.cert-group:last-child .cert-card', 'reveal-right');
  addRevealClass('.achievement-card', 'reveal-scale');
  addRevealClass('.contact-card, .footer-social');

  var revealElements = document.querySelectorAll('.reveal');

  var parentGroups = new Map();
  revealElements.forEach(function (el) {
    if (
      el.classList.contains('highlight-card') ||
      el.classList.contains('project-card') ||
      el.classList.contains('skill-category') ||
      el.classList.contains('timeline-item') ||
      el.classList.contains('cert-card') ||
      el.classList.contains('achievement-card') ||
      el.classList.contains('contact-card')
    ) {
      var parent = el.parentElement;
      if (!parentGroups.has(parent)) parentGroups.set(parent, []);
      parentGroups.get(parent).push(el);
    }
  });

  parentGroups.forEach(function (children) {
    children.forEach(function (el, i) {
      if (i < 8) el.classList.add('stagger-' + (i + 1));
    });
  });

  function revealAndSettle(el) {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
    if (prefersReducedMotion) {
      el.classList.add('reveal-settled');
    } else {
      setTimeout(function () {
        el.classList.add('reveal-settled');
      }, 1350);
    }
  }

  // Reveal any elements already visible or scrolled past (e.g., anchor jump links)
  function revealScrolledPast() {
    var viewportBottom = window.innerHeight;
    revealElements.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < viewportBottom - 20) {
        revealAndSettle(el);
      }
    });
  }

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            revealAndSettle(entry.target);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach(function (el) { revealObserver.observe(el); });
    window.addEventListener('scroll', revealScrolledPast, { passive: true });
    revealScrolledPast();
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible', 'reveal-settled');
    });
  }

  // ================================================================
  // 9. PARTICLE NETWORK BACKGROUND
  // ================================================================
  if (!prefersReducedMotion) {
    var canvas = document.getElementById('hero-canvas');
    if (canvas) {
      var ctx = canvas.getContext('2d');
      var particles = [];
      var mouseX = -1000;
      var mouseY = -1000;
      var PARTICLE_COUNT = 60;
      var CONNECT_DIST = 140;
      var MOUSE_DIST = 180;

      function resizeCanvas() {
        var hero = canvas.parentElement;
        canvas.width  = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
      }

      function createParticles() {
        particles = [];
        for (var i = 0; i < PARTICLE_COUNT; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            radius: Math.random() * 1.5 + 0.8,
            opacity: Math.random() * 0.5 + 0.2
          });
        }
      }

      function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        var isLight = rootEl.getAttribute('data-theme') === 'light';
        var lineRgb = isLight ? '37, 99, 235' : '59, 130, 246';
        var nodeRgb = isLight ? '37, 99, 235' : '96, 165, 250';

        for (var i = 0; i < particles.length; i++) {
          for (var j = i + 1; j < particles.length; j++) {
            var dx = particles[i].x - particles[j].x;
            var dy = particles[i].y - particles[j].y;
            var dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < CONNECT_DIST) {
              var alpha = (1 - dist / CONNECT_DIST) * (isLight ? 0.18 : 0.15);
              ctx.beginPath();
              ctx.strokeStyle = 'rgba(' + lineRgb + ', ' + alpha + ')';
              ctx.lineWidth = 0.6;
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }

          var dmx = particles[i].x - mouseX;
          var dmy = particles[i].y - mouseY;
          var mouseDist = Math.sqrt(dmx * dmx + dmy * dmy);

          if (mouseDist < MOUSE_DIST) {
            var mouseAlpha = (1 - mouseDist / MOUSE_DIST) * 0.3;
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(' + nodeRgb + ', ' + mouseAlpha + ')';
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouseX, mouseY);
            ctx.stroke();
          }
        }

        for (var k = 0; k < particles.length; k++) {
          var p = particles[k];
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + nodeRgb + ', ' + p.opacity + ')';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + lineRgb + ', ' + (p.opacity * 0.15) + ')';
          ctx.fill();
        }
      }

      function updateParticles() {
        for (var i = 0; i < particles.length; i++) {
          var p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

          p.x = Math.max(0, Math.min(canvas.width, p.x));
          p.y = Math.max(0, Math.min(canvas.height, p.y));
        }
      }

      function animateParticles() {
        updateParticles();
        drawParticles();
        requestAnimationFrame(animateParticles);
      }

      canvas.parentElement.addEventListener('mousemove', function (e) {
        var rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
      });

      canvas.parentElement.addEventListener('mouseleave', function () {
        mouseX = -1000;
        mouseY = -1000;
      });

      window.addEventListener('resize', function () {
        resizeCanvas();
        createParticles();
      });

      canvas.style.pointerEvents = 'none';
      canvas.parentElement.style.cursor = 'default';

      resizeCanvas();
      createParticles();
      animateParticles();
    }
  }

  // ================================================================
  // 10. TYPING EFFECT
  // ================================================================
  var greetingEl = document.getElementById('hero-greeting');
  if (greetingEl) {
    if (!prefersReducedMotion) {
      var fullText = greetingEl.getAttribute('data-text') || '';
      var cursor = document.createElement('span');
      cursor.className = 'typing-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      greetingEl.textContent = '';
      greetingEl.appendChild(cursor);

      var charIndex = 0;
      var typingDelay = 80;

      function typeChar() {
        if (charIndex < fullText.length) {
          cursor.insertAdjacentText('beforebegin', fullText.charAt(charIndex));
          charIndex++;
          setTimeout(typeChar, typingDelay);
        } else {
          setTimeout(function () {
            cursor.style.animation = 'none';
            cursor.style.opacity = '0';
            cursor.style.transition = 'opacity 0.5s ease';
          }, 2000);
        }
      }

      setTimeout(typeChar, 700);
    } else {
      greetingEl.textContent = greetingEl.getAttribute('data-text') || '';
    }
  }

  // ================================================================
  // 11. ANIMATED COUNTERS
  // ================================================================
  var highlightCards = document.querySelectorAll('.highlight-card');

  function animateCounter(card) {
    var numberEl = card.querySelector('.highlight-number');
    if (!numberEl || card.classList.contains('counted')) return;

    var finalText = numberEl.textContent.trim();
    card.classList.add('counted');

    if (finalText === 'Top 4%') {
      if (prefersReducedMotion) return;
      var count = 0;
      var target = 4;
      var interval = setInterval(function () {
        count++;
        numberEl.textContent = 'Top ' + count + '%';
        if (count >= target) clearInterval(interval);
      }, 120);
      return;
    }

    if (finalText === '3+') {
      if (prefersReducedMotion) return;
      var count2 = 0;
      var target2 = 3;
      var interval2 = setInterval(function () {
        count2++;
        numberEl.textContent = count2 + '+';
        if (count2 >= target2) clearInterval(interval2);
      }, 150);
      return;
    }

    var target3 = parseInt(finalText, 10);
    if (isNaN(target3) || prefersReducedMotion) return;

    var count3 = 0;
    var step = Math.max(1, Math.floor(target3 / 20));
    var interval3 = setInterval(function () {
      count3 += step;
      if (count3 >= target3) {
        count3 = target3;
        clearInterval(interval3);
      }
      numberEl.textContent = count3;
    }, 60);
  }

  if ('IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    highlightCards.forEach(function (card) {
      counterObserver.observe(card);
    });
  }

})();
