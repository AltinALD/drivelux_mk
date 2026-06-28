document.addEventListener('DOMContentLoaded', () => {
  initHeroCarousel();
  initMobileNav();
  initHeaderScroll();
  initBookingForm();
  initBookButtons();
  setMinDates();
});

const WHATSAPP_NUMBER = '38972223711';

/* Hero Carousel */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero__slide');
  const dots = document.querySelectorAll('.hero__dot');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  let current = 0;
  let interval;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAuto() {
    interval = setInterval(next, 5000);
  }

  function resetAuto() {
    clearInterval(interval);
    startAuto();
  }

  prevBtn?.addEventListener('click', () => { prev(); resetAuto(); });
  nextBtn?.addEventListener('click', () => { next(); resetAuto(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.slide));
      resetAuto();
    });
  });

  let touchStartX = 0;
  const hero = document.getElementById('hero');
  hero?.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  hero?.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
      resetAuto();
    }
  }, { passive: true });

  startAuto();
}

/* Mobile Navigation */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  toggle?.addEventListener('click', () => {
    toggle.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  nav?.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* Header scroll effect */
function initHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* Set minimum dates for booking */
function setMinDates() {
  const today = new Date().toISOString().split('T')[0];
  const pickup = document.getElementById('pickupDate');
  const ret = document.getElementById('returnDate');
  if (pickup) pickup.min = today;
  if (ret) ret.min = today;

  pickup?.addEventListener('change', () => {
    if (ret) {
      ret.min = pickup.value || today;
      if (ret.value && ret.value < pickup.value) ret.value = pickup.value;
    }
  });
}

/* Booking Form */
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const fields = ['pickupDate', 'returnDate', 'pickupLocation', 'carType', 'fullName', 'phone'];
    let valid = true;

    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        el.classList.add('error');
        valid = false;
      } else {
        el.classList.remove('error');
      }
    });

    if (!valid) return;

    const data = {
      pickupDate: document.getElementById('pickupDate').value,
      returnDate: document.getElementById('returnDate').value,
      pickupLocation: document.getElementById('pickupLocation').value,
      carType: document.getElementById('carType').value,
      fullName: document.getElementById('fullName').value,
      phone: document.getElementById('phone').value,
      email: document.getElementById('email').value,
      notes: document.getElementById('notes').value,
    };

    const message = buildWhatsAppMessage(data);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  });

  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => el.classList.remove('error'));
    el.addEventListener('change', () => el.classList.remove('error'));
  });
}

function buildWhatsAppMessage(data) {
  const lines = [
    '🚗 *New Luxury Car Booking – DriveLux*',
    '',
    `👤 *Name:* ${data.fullName}`,
    `📞 *Phone:* ${data.phone}`,
  ];
  if (data.email) lines.push(`📧 *Email:* ${data.email}`);
  lines.push(
    '',
    `🚙 *Vehicle:* ${data.carType}`,
    `📅 *Pickup:* ${formatDate(data.pickupDate)}`,
    `📅 *Return:* ${formatDate(data.returnDate)}`,
    `📍 *Location:* ${data.pickupLocation}`,
  );
  if (data.notes) lines.push('', `📝 *Notes:* ${data.notes}`);
  lines.push('', 'Please confirm availability. Thank you!');
  return lines.join('\n');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/* Fleet Book buttons */
function initBookButtons() {
  document.querySelectorAll('.book-car').forEach(btn => {
    btn.addEventListener('click', () => {
      const car = btn.dataset.car;
      const select = document.getElementById('carType');
      if (select) select.value = car;
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
