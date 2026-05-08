// === NAV SCROLL EFFECT ===
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 20);
}, { passive: true });

// === MOBILE MENU ===
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  burger.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.setAttribute('aria-label', 'Menü öffnen');
  });
});

// === REVEAL ON SCROLL ===
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

reveals.forEach(el => revealObserver.observe(el));

// === COUNTER ANIMATION ===
function animateCounter(el, target, duration = 1800) {
  let start = null;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statsSection = document.querySelector('.stats');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    document.querySelectorAll('.stat__number[data-target]').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target));
    });
  }
}, { threshold: 0.5 });

if (statsSection) statsObserver.observe(statsSection);

// === COUNTDOWN TIMER ===
function updateCountdown() {
  const el = document.getElementById('countdown');
  if (!el) return;

  const stored = sessionStorage.getItem('dealCountdown');
  let end;

  if (stored) {
    end = parseInt(stored);
  } else {
    end = Date.now() + (4 * 3600 + 32 * 60 + 17) * 1000;
    sessionStorage.setItem('dealCountdown', end.toString());
  }

  const tick = () => {
    const remaining = Math.max(0, end - Date.now());
    const h = Math.floor(remaining / 3600000).toString().padStart(2, '0');
    const m = Math.floor((remaining % 3600000) / 60000).toString().padStart(2, '0');
    const s = Math.floor((remaining % 60000) / 1000).toString().padStart(2, '0');
    el.textContent = `${h}:${m}:${s}`;
    if (remaining > 0) setTimeout(tick, 1000);
  };

  tick();
}

updateCountdown();

// === DEAL FILTER ===
const filterBtns = document.querySelectorAll('.filter-btn');
const dealCards = document.querySelectorAll('.deal-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    dealCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      if (match) {
        card.style.opacity = '1';
        card.style.transform = '';
        card.style.display = '';
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.96)';
        setTimeout(() => {
          if (card.dataset.category !== filter && filter !== 'all') {
            card.style.display = 'none';
          }
        }, 300);
      }
    });
  });
});

// === NEWSLETTER SUBMIT ===
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const input = form.querySelector('input[type="email"]');
  const btn = form.querySelector('button');

  btn.textContent = '✓ Angemeldet!';
  btn.style.background = '#30d158';
  btn.disabled = true;
  input.disabled = true;
  input.value = '';
  input.placeholder = 'Du bist dabei!';

  setTimeout(() => {
    btn.textContent = 'Abonnieren';
    btn.style.background = '';
    btn.disabled = false;
    input.disabled = false;
    input.placeholder = 'deine@email.de';
  }, 4000);
}
