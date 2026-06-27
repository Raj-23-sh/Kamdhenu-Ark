/* Kamdhenu Ark - interaction layer */
;(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var hamburger = document.getElementById('navHamburger');
  var menu = document.getElementById('navMenu');
  var overlay;

  function setMenuState(isOpen) {
    if (!menu || !hamburger) return;

    menu.classList.toggle('open', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', isOpen);

    if (isOpen) {
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'nav__overlay';
        overlay.addEventListener('click', function () {
          setMenuState(false);
        });
        document.body.appendChild(overlay);
      }
      requestAnimationFrame(function () {
        overlay.classList.add('visible');
      });
    } else if (overlay) {
      overlay.classList.remove('visible');
      window.setTimeout(function () {
        if (overlay && !overlay.classList.contains('visible')) {
          overlay.remove();
          overlay = null;
        }
      }, 220);
    }
  }

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      setMenuState(!menu.classList.contains('open'));
    });
  }

  if (menu) {
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuState(false);
      });
    });
  }

  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setMenuState(false);
  });

  var scrollTicking = false;
  function updateNavState() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 12);
    scrollTicking = false;
  }

  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateNavState);
      scrollTicking = true;
    }
  }, { passive: true });
  updateNavState();

  var revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('visible');
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      var href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      var target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  var sections = document.querySelectorAll('main section[id], header[id]');
  var navLinks = document.querySelectorAll('.nav__link');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      });
    }, { threshold: 0.12, rootMargin: '-20% 0px -62% 0px' });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }
})();
