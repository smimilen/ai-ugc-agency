// ── NAV active state ──
(function () {
  const path = location.pathname.replace(/\/$/, '').replace(/\/index\.html$/, '') || '/';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').replace(/\/$/, '').replace(/\/index\.html$/, '') || '/';
    if (href === path || (href !== '/' && path.startsWith(href))) {
      a.classList.add('active');
    }
  });
})();

// ── HAMBURGER ──
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── COUNT UP ──
function countUp(el, target, duration, prefix, suffix) {
  const start = performance.now();
  const isFloat = String(target).includes('.');
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = isFloat ? (ease * target).toFixed(1) : Math.round(ease * target);
    el.textContent = prefix + val + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      countUp(el, target, 1600, prefix, suffix);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

// ── PRICING TOGGLE ──
const pricingToggle = document.querySelector('.toggle');
if (pricingToggle) {
  const usdPrices = [499, 1199, 2499];
  const eurPrices = [459, 1099, 2299];
  const priceEls = document.querySelectorAll('.price-main');

  pricingToggle.addEventListener('click', () => {
    pricingToggle.classList.toggle('active');
    const isEur = pricingToggle.classList.contains('active');
    const prices = isEur ? eurPrices : usdPrices;
    const symbol = isEur ? '€' : '$';
    priceEls.forEach((el, i) => {
      el.textContent = prices[i];
    });
    document.querySelectorAll('.price-currency-symbol').forEach(el => {
      el.textContent = symbol;
    });
  });
}

// ── CATALOG FILTER ──
function filterCreators() {
  const platform = document.getElementById('f-platform')?.value || 'all';
  const niche    = document.getElementById('f-niche')?.value || 'all';
  const size     = document.getElementById('f-size')?.value || 'all';

  document.querySelectorAll('.catalog-item').forEach(card => {
    const cp = card.dataset.platform || '';
    const cn = card.dataset.niche || '';
    const cs = parseInt(card.dataset.subs || '0');

    let show = true;
    if (platform !== 'all' && !cp.includes(platform)) show = false;
    if (niche !== 'all' && !cn.includes(niche)) show = false;
    if (size === '5k-50k' && (cs < 5000 || cs > 50000)) show = false;
    if (size === '50k-200k' && (cs < 50000 || cs > 200000)) show = false;
    if (size === '200k+' && cs < 200000) show = false;

    card.style.display = show ? '' : 'none';
  });
}

['f-platform','f-niche','f-size'].forEach(id => {
  document.getElementById(id)?.addEventListener('change', filterCreators);
});

// ── FORM VALIDATION ──
function validateField(field) {
  const input = field.querySelector('input, select, textarea');
  if (!input) return true;

  const required = input.hasAttribute('required');
  const val = input.value.trim();
  let err = '';

  if (required && !val) {
    err = 'This field is required';
  } else if (val && input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    err = 'Enter a valid email address';
  } else if (val && input.type === 'url' && !/^https?:\/\/.+/.test(val)) {
    err = 'Enter a valid URL starting with https://';
  } else if (input.minLength && val.length < input.minLength) {
    err = `Minimum ${input.minLength} characters required`;
  }

  const errEl = field.querySelector('.field-error');
  if (errEl) errEl.textContent = err;
  field.classList.toggle('error', !!err);
  return !err;
}

document.querySelectorAll('.field input, .field select, .field textarea').forEach(input => {
  input.addEventListener('blur', () => validateField(input.closest('.field')));
  input.addEventListener('input', () => {
    if (input.closest('.field').classList.contains('error')) {
      validateField(input.closest('.field'));
    }
  });
});

// ── FORM SUBMIT ──
document.querySelectorAll('form[data-validate]').forEach(form => {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('.field').forEach(field => {
      if (!validateField(field)) valid = false;
    });

    // check required checkboxes
    form.querySelectorAll('.checkbox-required').forEach(cb => {
      if (!cb.querySelector('input[type="checkbox"]').checked) {
        valid = false;
        cb.classList.add('error');
      }
    });

    if (!valid) return;

    // simulate success (replace with actual form action e.g. Formspree)
    const successEl = form.nextElementSibling;
    if (successEl && successEl.classList.contains('form-success')) {
      form.style.display = 'none';
      successEl.classList.add('show');
    } else {
      window.location.href = form.dataset.redirect || '../thank-you/index.html';
    }
  });
});

// ── HORIZONTAL SCROLL ARROWS (creators section) ──
const scrollWrap = document.querySelector('.creators-scroll');
if (scrollWrap) {
  document.querySelector('.scroll-prev')?.addEventListener('click', () => {
    scrollWrap.scrollBy({ left: -340, behavior: 'smooth' });
  });
  document.querySelector('.scroll-next')?.addEventListener('click', () => {
    scrollWrap.scrollBy({ left: 340, behavior: 'smooth' });
  });
}
