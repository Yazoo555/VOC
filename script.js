/**
 * Vision Optical Center — Premium Interactions
 * Minimal, elegant, purposeful motion.
 */
(function () {
  'use strict';

  /* Navigation & Routing — clean URLs via the History API */
  var BASE_URL = 'https://visionopticalcenter.vercel.app';

  var routes = {
    '/': {
      viewId: 'home',
      title: 'Vision Optical Center | Premium Eye Care in Madhyapur Thimi, Bhaktapur',
      description: 'Professional eye exams, prescription glasses & contact lenses in Madhyapur Thimi, Bhaktapur. Book your appointment at Vision Optical Center today.'
    },
    '/about': {
      viewId: 'about',
      title: 'About Us | Vision Optical Center | Eye Care in Madhyapur Thimi, Bhaktapur',
      description: 'Vision Optical Center has served Bhaktapur since 2016 with expert eye care, precision prescriptions, and quality optical solutions. Book your visit today.'
    },
    '/services': {
      viewId: 'services',
      title: 'Our Services | Vision Optical Center | Eye Care in Madhyapur Thimi, Bhaktapur',
      description: 'Comprehensive eye care services in Madhyapur Thimi, Bhaktapur — eye exams, vision testing, prescription glasses, progressive lenses, contact lenses and styling.'
    },
    '/eyewear': {
      viewId: 'eyewear',
      title: 'Eyewear & Lenses | Vision Optical Center | Madhyapur Thimi',
      description: 'Premium prescription glasses, progressive lenses, blue light and UV protection, and curated frame collections in Madhyapur Thimi.'
    },
    '/contact-lenses': {
      viewId: 'contact-lenses',
      title: 'Contact Lenses | Vision Optical Center | Madhyapur Thimi, Bhaktapur',
      description: 'Professional contact lens fitting in Bhaktapur — daily, monthly, toric and multifocal options. Comfort and clarity at Vision Optical Center.'
    },
    '/faq': {
      viewId: 'faq',
      title: 'FAQ | Vision Optical Center | Eye Care in Madhyapur Thimi, Bhaktapur',
      description: 'Answers to common questions about eye exams, prescription glasses, contact lenses, progressive lenses and operating hours at Vision Optical Center.'
    },
    '/contact': {
      viewId: 'contact',
      title: 'Contact Us | Vision Optical Center | Book an Eye Appointment in Bhaktapur',
      description: 'Book your eye appointment at Vision Optical Center in Madhyapur Thimi, Bhaktapur. Call 986-0479291, email us, or walk in during business hours.'
    }
  };

  var notFoundRoute = {
    viewId: 'not-found',
    title: 'Page Not Found | Vision Optical Center | Madhyapur Thimi, Bhaktapur',
    description: 'The page you were looking for could not be found. Explore eye care at Vision Optical Center in Madhyapur Thimi, Bhaktapur.'
  };

  var serviceLabels = {
    'eye-examination': 'Eye Examination',
    'vision-testing': 'Vision Testing',
    'prescription-glasses': 'Prescription Glasses',
    'progressive-lenses': 'Progressive Lenses',
    'contact-lenses': 'Contact Lenses',
    'frame-consultation': 'Frame Consultation',
    other: 'Other'
  };

  var legacyPaths = {
    '': '/',
    home: '/',
    about: '/about',
    services: '/services',
    eyewear: '/eyewear',
    'contact-lenses': '/contact-lenses',
    faq: '/faq',
    contact: '/contact',
    glasses: '/eyewear',
    lenses: '/contact-lenses'
  };

  var scrollPositions = {};
  var lastKey = 'initial';
  var keyCount = 0;

  function normalizePath(path) {
    var clean = (path || '/').split(/[?#]/)[0].toLowerCase();
    if (clean.charAt(0) !== '/') clean = '/' + clean;
    clean = clean.replace(/\/+$/, '');
    return clean || '/';
  }

  function nextKey() {
    lastKey = 'route-' + (++keyCount);
    return lastKey;
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function scrollBehavior() {
    return prefersReducedMotion() ? 'auto' : 'smooth';
  }

  function slugFromLabel(label) {
    var value = String(label || '').trim().toLowerCase().replace(/[\s_]+/g, '-');
    if (serviceLabels[value]) return value;
    var found = null;
    Object.keys(serviceLabels).forEach(function (slug) {
      if (serviceLabels[slug].toLowerCase() === value) found = slug;
    });
    return found;
  }

  function applyServiceParam(params) {
    var select = document.getElementById('contact-service');
    if (!select) return;
    var slug = params ? params.get('service') : null;
    select.value = (slug && serviceLabels[slug]) || '';
  }

  function updatePageMeta(path, route) {
    var isNotFound = route.viewId === 'not-found';
    var robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) robotsMeta.content = isNotFound ? 'noindex, nofollow' : 'index, follow';

    var canonicalUrl = BASE_URL + (isNotFound ? '/' : path);
    var canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.href = canonicalUrl;

    document.title = route.title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = route.description;

    var ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonicalUrl;

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = route.title;

    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = route.description;

    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.content = route.title;

    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.content = route.description;
  }

  function setActiveState(viewId) {
    var activePage = viewId === 'not-found' ? '' : viewId;
    document.querySelectorAll('a[data-page]').forEach(function (link) {
      var isActive = !!activePage && link.getAttribute('data-page') === activePage;
      link.classList.toggle('active', isActive);
      if (isActive && link.closest('.nav-links')) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function render(url, options) {
    options = options || {};
    var path = normalizePath(url.pathname);
    var route = routes[path] || notFoundRoute;
    var stateKey = (history.state && history.state.key) || lastKey;

    document.querySelectorAll('.page').forEach(function (page) {
      page.classList.toggle('active', page.id === route.viewId);
    });
    setActiveState(route.viewId);
    window.closeMobileNav();
    updatePageMeta(path, route);
    applyServiceParam(url.searchParams);

    if (route.viewId === 'contact') requestAnimationFrame(refreshMap);

    var announcer = document.getElementById('route-announcer');
    if (announcer) {
      announcer.textContent = '';
      setTimeout(function () { announcer.textContent = route.title; }, 60);
    }

    var view = document.getElementById(route.viewId);
    var heading = view && view.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }

    var anchorId = decodeURIComponent((url.hash || '').replace(/^#/, ''));
    var anchor = anchorId ? document.getElementById(anchorId) : null;
    if (options.scroll !== false) {
      if (anchor) anchor.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      else window.scrollTo({ top: 0, behavior: scrollBehavior() });
    } else {
      if (anchor) anchor.scrollIntoView({ behavior: 'auto', block: 'start' });
      else window.scrollTo({ top: scrollPositions[stateKey] || 0, behavior: 'auto' });
    }

    setTimeout(checkReveal, 200);
    lastKey = stateKey;
  }

  window.navigate = function (path, options) {
    options = options || {};
    var url = new URL(path || '/', window.location.origin);
    url.pathname = normalizePath(url.pathname);

    if (options.push !== false) {
      scrollPositions[lastKey] = window.scrollY;
      history.pushState({ key: nextKey() }, '', url.pathname + url.search + url.hash);
    }
    render(url, { scroll: options.scroll !== false });
  };

  function legacyUrl(url) {
    if (!url.hash || url.hash === '#') return null;
    var raw = url.hash.replace(/^#/, '');
    var queryAt = raw.indexOf('?');
    var pathPart = queryAt === -1 ? raw : raw.slice(0, queryAt);
    var queryPart = queryAt === -1 ? '' : raw.slice(queryAt + 1);
    var segments = pathPart.split('/').filter(Boolean);
    var page = (segments[0] || '').toLowerCase();

    if (!Object.prototype.hasOwnProperty.call(legacyPaths, page)) return null;

    var target = new URL(legacyPaths[page], window.location.origin);
    if (segments.length > 1 && document.getElementById(segments[1])) {
      target.hash = segments[1];
    }
    if (queryPart) {
      var params = new URLSearchParams(queryPart);
      var service = params.get('service');
      if (service) {
        var slug = slugFromLabel(service);
        if (slug) target.searchParams.set('service', slug);
      }
    }
    url.searchParams.forEach(function (value, key) {
      if (!target.searchParams.has(key)) target.searchParams.set(key, value);
    });
    return target;
  }

  /* Browser back/forward: restore the previous scroll position when practical */
  window.addEventListener('popstate', function () {
    scrollPositions[lastKey] = window.scrollY;
    render(new URL(window.location.href), { scroll: false });
  });

  /* One delegated listener for every internal link */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!e.target || typeof e.target.closest !== 'function') return;

    var link = e.target.closest('a[href]');
    if (!link) return;
    var target = link.getAttribute('target');
    if (link.hasAttribute('download') || (target && target !== '_self')) return;

    var href = link.getAttribute('href');
    if (!href) return;

    if (href.charAt(0) === '#') {
      var localId = decodeURIComponent(href.slice(1));
      var localTarget = localId ? document.getElementById(localId) : null;
      e.preventDefault();
      if (localTarget) {
        localTarget.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        if (localId === 'main-content') localTarget.focus({ preventScroll: true });
      } else {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      }
      return;
    }

    if (/^(mailto:|tel:|sms:|javascript:|data:)/i.test(href)) return;

    var url;
    try {
      url = new URL(href, window.location.href);
    } catch (err) {
      return;
    }
    if (url.origin !== window.location.origin) return;
    if (/\.[a-z0-9]+$/i.test(url.pathname)) return;

    e.preventDefault();
    window.navigate(url.pathname + url.search + url.hash, { push: true, scroll: true });
  });

  /* Mobile Navigation — Toggle */
  window.toggleMobileNav = function () {
    var nav = document.getElementById('mobileNav');
    var overlay = document.getElementById('mobileNavOverlay');
    var btn = document.querySelector('.hamburger');
    var isOpen = nav.classList.contains('open');
    if (isOpen) {
      nav.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      if (btn) btn.setAttribute('aria-expanded', 'false');
    } else {
      nav.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (btn) btn.setAttribute('aria-expanded', 'true');
    }
  };

  window.closeMobileNav = function () {
    var nav = document.getElementById('mobileNav');
    var overlay = document.getElementById('mobileNavOverlay');
    nav.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    var btn = document.querySelector('.hamburger');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  };

  /* Scroll Effects — Nav background */
  window.addEventListener('scroll', function () {
    var nav = document.getElementById('mainNav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
    checkReveal();
  });

  /* Reveal Animations — Gentle fade-in on scroll */
  function checkReveal() {
    document.querySelectorAll('.reveal').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight - 60) {
        el.classList.add('visible');
      }
    });
  }
  setTimeout(checkReveal, 100);

  /* Counter Animations — Subtle number count-up */
  function animateCounters() {
    document.querySelectorAll('[data-target]').forEach(function (el) {
      var target = parseInt(el.dataset.target, 10);
      var suffix = el.dataset.suffix || '+';
      var current = 0;
      var step = target / 60;
      var timer = setInterval(function () {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current) + suffix;
        if (current >= target) clearInterval(timer);
      }, 25);
    });
  }

  /* FAQ Accordion */
  window.toggleFaq = function (questionEl) {
    var faqItem = questionEl.parentElement;
    var answer = faqItem.querySelector('.faq-a');
    var isOpen = faqItem.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(function (item) {
      if (item !== faqItem) {
        item.classList.remove('open');
        item.querySelector('.faq-a').style.maxHeight = '0';
      }
    });

    if (isOpen) {
      faqItem.classList.remove('open');
      answer.style.maxHeight = '0';
    } else {
      faqItem.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  };

  /* Contact Form -> Google Docs (Apps Script Web App) */
  var CONTACT_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyecn-jWEZVdBwp-PzeDzaoU_3ZfqWuDegge63f9208B8pr8OKoqKd5KvIyaEGNtb99/exec';
  var NEPALI_MOBILE_RE = /^(97|98)\d{8}$/;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorId, message) {
    var errorEl = document.getElementById(errorId);
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (errorEl) errorEl.textContent = message || '';
  }

  function validateNameField(input) {
    var val = input ? input.value.trim() : '';
    var msg = val ? '' : 'Please enter your full name.';
    setFieldError(input, 'contact-name-error', msg);
    return !msg;
  }

  function validatePhoneField(input) {
    var val = input ? input.value.replace(/\D/g, '') : '';
    if (input && input.value !== val) input.value = val;
    var msg = '';
    if (!val) {
      msg = 'Please enter your 10-digit Nepali mobile number.';
    } else if (!NEPALI_MOBILE_RE.test(val)) {
      msg = 'Enter a valid 10-digit Nepali mobile number starting with 98 or 97.';
    }
    setFieldError(input, 'contact-phone-error', msg);
    return !msg;
  }

  function validateEmailField(input) {
    var val = input ? input.value.trim() : '';
    var msg = '';
    if (val && !EMAIL_RE.test(val)) {
      msg = 'Please enter a valid email address (e.g. name@example.com).';
    }
    setFieldError(input, 'contact-email-error', msg);
    return !msg;
  }

  function validateMessageField(input) {
    var val = input ? input.value.trim() : '';
    var msg = val ? '' : 'Please enter a message.';
    setFieldError(input, 'contact-message-error', msg);
    return !msg;
  }

  var contactNameEl = document.getElementById('contact-name');
  var contactPhoneEl = document.getElementById('contact-phone');
  var contactEmailEl = document.getElementById('contact-email');
  var contactMessageEl = document.getElementById('contact-message');

  if (contactNameEl) {
    contactNameEl.addEventListener('input', function () {
      if (this.classList.contains('is-invalid')) validateNameField(this);
    });
    contactNameEl.addEventListener('blur', function () { validateNameField(this); });
  }

  if (contactPhoneEl) {
    contactPhoneEl.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var allowed = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (allowed.indexOf(e.key) !== -1) return;
      if (!/^[0-9]$/.test(e.key)) {
        e.preventDefault();
      }
    });
    contactPhoneEl.addEventListener('input', function () {
      var cleaned = this.value.replace(/\D/g, '').slice(0, 10);
      if (this.value !== cleaned) this.value = cleaned;
      if (this.classList.contains('is-invalid') || cleaned.length === 10) {
        validatePhoneField(this);
      }
    });
    contactPhoneEl.addEventListener('blur', function () { validatePhoneField(this); });
  }

  if (contactEmailEl) {
    contactEmailEl.addEventListener('input', function () {
      if (this.classList.contains('is-invalid')) validateEmailField(this);
    });
    contactEmailEl.addEventListener('blur', function () { validateEmailField(this); });
  }

  if (contactMessageEl) {
    contactMessageEl.addEventListener('input', function () {
      if (this.classList.contains('is-invalid')) validateMessageField(this);
    });
    contactMessageEl.addEventListener('blur', function () { validateMessageField(this); });
  }

  window.handleFormSubmit = function (e) {
    e.preventDefault();
    var form = e.target;
    var nameInput = document.getElementById('contact-name') || form.querySelector('input[type="text"]');
    var phoneInput = document.getElementById('contact-phone');
    var emailInput = document.getElementById('contact-email');
    var serviceInput = document.getElementById('contact-service');
    var messageInput = document.getElementById('contact-message');
    var submitBtn = form.querySelector('button[type="submit"]');

    var isNameValid = validateNameField(nameInput);
    var isPhoneValid = validatePhoneField(phoneInput);
    var isEmailValid = validateEmailField(emailInput);
    var isMessageValid = validateMessageField(messageInput);

    if (!isNameValid) { if (nameInput) nameInput.focus(); return; }
    if (!isPhoneValid) { if (phoneInput) phoneInput.focus(); return; }
    if (!isEmailValid) { if (emailInput) emailInput.focus(); return; }
    if (!isMessageValid) { if (messageInput) messageInput.focus(); return; }

    var payload = {
      name: nameInput.value.trim(),
      phone: phoneInput ? phoneInput.value.trim() : '',
      email: emailInput ? emailInput.value.trim() : '',
      service: serviceInput ? serviceInput.value.trim() : '',
      message: messageInput ? messageInput.value.trim() : '',
      pageUrl: window.location.href
    };

    var originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;

    var finishSuccess = function () {
      submitBtn.innerHTML = '✓ Message Sent';
      submitBtn.style.background = 'var(--color-success)';
      submitBtn.style.color = 'white';

      setTimeout(function () {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        submitBtn.disabled = false;
        form.reset();
      }, 3000);
    };

    var finishError = function () {
      submitBtn.innerHTML = 'Failed — Please Call Us';
      submitBtn.style.background = '#B91C1C';
      submitBtn.style.color = 'white';

      setTimeout(function () {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.style.color = '';
        submitBtn.disabled = false;
      }, 3500);
    };

    if (!CONTACT_SCRIPT_URL || CONTACT_SCRIPT_URL.indexOf('https://script.google.com/') !== 0) {
      finishSuccess();
      return;
    }

    fetch(CONTACT_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(finishSuccess)
      .catch(finishError);
  };

  /* Keep the service query parameter in sync with manual dropdown changes */
  var serviceSelect = document.getElementById('contact-service');
  if (serviceSelect) {
    serviceSelect.addEventListener('change', function () {
      var url = new URL(window.location.href);
      var slug = slugFromLabel(this.value);
      if (slug) url.searchParams.set('service', slug);
      else url.searchParams.delete('service');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    });
  }

  /* Keyboard Support */
  document.addEventListener('keydown', function (e) {
    if (e.target.classList.contains('faq-q') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      e.target.click();
    }
  });

  /* Initialize counters when page loads */
  setTimeout(animateCounters, 800);

  /* Initialize Map with Leaflet */
  var mapInstance = null;
  var mapInitialized = false;
  var mapLeafletRetry = null;

  function initMap() {
    var mapContainer = document.getElementById('map');
    if (mapInitialized || !mapContainer) return false;

    // Leaflet may still be loading; wait for it instead of failing silently.
    if (typeof L === 'undefined') {
      if (!mapLeafletRetry) {
        mapLeafletRetry = setTimeout(function () {
          mapLeafletRetry = null;
          initMap();
        }, 400);
      }
      return false;
    }

    // Never create the map while the contact page is hidden (display:none):
    // Leaflet would measure a 0x0 container and misplace the tiles afterwards.
    if (!mapContainer.offsetWidth || !mapContainer.offsetHeight) return false;

    mapInitialized = true;

    // Vision Optical Center coordinates
    var lat = 27.68427876747787;
    var lng = 85.38776157055217;

    mapInstance = L.map(mapContainer, {
      center: [lat, lng],
      zoom: 17,
      scrollWheelZoom: false,
      zoomControl: true
    });

    var osmUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    var osmFallbackUrl = 'https://tile.openstreetmap.de/{z}/{x}/{y}.png';
    var isFileProtocol = window.location.protocol === 'file:';

    var tileLayer = L.tileLayer(isFileProtocol ? osmFallbackUrl : osmUrl, {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(mapInstance);

    if (!isFileProtocol) {
      var switchedToFallback = false;
      tileLayer.on('tileerror', function () {
        if (switchedToFallback) return;
        switchedToFallback = true;
        tileLayer.setUrl(osmFallbackUrl);
      });
    }

    // Custom marker
    var markerIcon = L.divIcon({
      className: '',
      html: '<div class="map-marker-icon"><span>V</span></div>',
      iconSize: [40, 48],
      iconAnchor: [20, 48],
      popupAnchor: [0, -48]
    });

    var osmDirectionsUrl = 'https://www.openstreetmap.org/?mlat=' + lat + '&mlon=' + lng + '#map=18/' + lat + '/' + lng;
    L.marker([lat, lng], { icon: markerIcon })
      .addTo(mapInstance)
      .bindPopup(
        '<strong>Vision Optical Center</strong><br>Madhyapur Thimi, Bhaktapur, Nepal<br>' +
        '<a href="' + osmDirectionsUrl + '" target="_blank" rel="noopener noreferrer" style="color:#1A1A1A;text-decoration:underline;font-weight:500;">View on Map →</a>'
      )
      .openPopup();

    // Enable scroll after first interaction
    mapInstance.once('click', function () { mapInstance.scrollWheelZoom.enable(); });

    // Recalculate once the browser has settled the visible layout.
    setTimeout(function () { if (mapInstance) mapInstance.invalidateSize(); }, 150);
    return true;
  }

  // Create or refresh the map when the contact page becomes visible.
  function refreshMap() {
    var mapContainer = document.getElementById('map');
    if (!mapContainer) return;

    if (mapInitialized) {
      if (mapInstance) {
        setTimeout(function () { mapInstance.invalidateSize(); }, 300);
      }
      return;
    }

    if (initMap()) {
      refreshMap._attempts = 0;
      return;
    }

    // The container may not be laid out yet or Leaflet is still loading.
    // Retry a bounded number of times so we don't loop forever.
    refreshMap._attempts = (refreshMap._attempts || 0) + 1;
    if (refreshMap._attempts < 15) {
      setTimeout(refreshMap, 200);
    }
  }

  // Keep the map correct when the viewport (and grid column) changes size.
  var mapResizeTimer = null;
  window.addEventListener('resize', function () {
    if (!mapInstance) return;
    clearTimeout(mapResizeTimer);
    mapResizeTimer = setTimeout(function () { mapInstance.invalidateSize(); }, 200);
  });

  /* First load: route from location.pathname, with backward compatibility for old hashes */
  var initialUrl = new URL(window.location.href);
  var redirected = legacyUrl(initialUrl);
  if (redirected) initialUrl = redirected;
  var normalized = normalizePath(initialUrl.pathname);
  if (normalized !== initialUrl.pathname || redirected || !history.state) {
    initialUrl.pathname = normalized;
    history.replaceState({ key: lastKey }, '', initialUrl.pathname + initialUrl.search + initialUrl.hash);
  }
  render(initialUrl, { scroll: false });

  // Only initialize now if the contact page is already visible; otherwise the
  // map is created lazily the first time the user opens the contact page.
  initMap();

})();
