// ═══════════════════════════════════════════════════════
//   ROADWAY – Main JavaScript
// ═══════════════════════════════════════════════════════

// ── Navbar Scroll ──────────────────────────────────────
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });
}

// ── Mobile Nav ─────────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const mobileNavClose = document.querySelector('.mobile-nav-close');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  if (mobileNavClose) mobileNavClose.addEventListener('click', () => mobileNav.classList.remove('open'));
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));
}

// ── Toast ───────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || '✅'}</span>${msg}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 3000);
}

// ── Testimonials Slider ─────────────────────────────────
const track = document.querySelector('.testimonials-track');
const prevBtn = document.querySelector('.slider-prev');
const nextBtn = document.querySelector('.slider-next');

if (track && prevBtn && nextBtn) {
  let current = 0;
  const cards = track.querySelectorAll('.testimonial-card');
  const getVisible = () => window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  
  function updateSlider() {
    const visible = getVisible();
    const cardW = cards[0].offsetWidth + 24;
    const maxIdx = Math.max(0, cards.length - visible);
    current = Math.min(current, maxIdx);
    track.style.transform = `translateX(-${current * cardW}px)`;
  }
  
  prevBtn.addEventListener('click', () => { if (current > 0) { current--; updateSlider(); } });
  nextBtn.addEventListener('click', () => {
    const maxIdx = Math.max(0, cards.length - getVisible());
    if (current < maxIdx) { current++; updateSlider(); }
  });
  
  window.addEventListener('resize', updateSlider);

  // Auto-play
  setInterval(() => {
    const maxIdx = Math.max(0, cards.length - getVisible());
    current = current >= maxIdx ? 0 : current + 1;
    updateSlider();
  }, 4000);
}

// ── Filter Buttons ──────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('.filters-bar');
    if (group) {
      group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    }
    btn.classList.add('active');
    filterVehicles(btn.dataset.filter);
  });
});

function filterVehicles(filter) {
  const cards = document.querySelectorAll('.vehicle-card[data-type]');
  cards.forEach(card => {
    if (!filter || filter === 'all') {
      card.style.display = '';
    } else {
      card.style.display = card.dataset.type === filter ? '' : 'none';
    }
  });
}

// ── Password Toggle ──────────────────────────────────────
document.querySelectorAll('.password-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    if (input.type === 'password') {
      input.type = 'text';
      btn.textContent = '🙈';
    } else {
      input.type = 'password';
      btn.textContent = '👁️';
    }
  });
});

// ── Tabs ────────────────────────────────────────────────
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const group = tab.closest('.tabs');
    group.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.target;
    if (target) {
      document.querySelectorAll('.tab-content').forEach(c => c.style.display = 'none');
      const el = document.getElementById(target);
      if (el) el.style.display = '';
    }
  });
});

// ── Ride Accept/Reject ──────────────────────────────────
document.querySelectorAll('.accept-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.ride-request');
    card.style.borderColor = 'var(--success)';
    showToast('Ride accepted! Navigate to pickup location.', 'success');
    btn.textContent = '✅ Accepted';
    btn.disabled = true;
    card.querySelector('.reject-btn').disabled = true;
  });
});

document.querySelectorAll('.reject-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.ride-request');
    card.style.opacity = '0.4';
    card.style.pointerEvents = 'none';
    showToast('Ride rejected.', 'error');
    setTimeout(() => card.remove(), 800);
  });
});

// ── Booking Form ────────────────────────────────────────
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Booking confirmed! Redirecting...', 'success');
    setTimeout(() => { window.location.href = 'confirmation.html'; }, 1500);
  });
}

// ── Signup Form ──────────────────────────────────────────
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    const pwd = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    if (pwd !== confirm) { showToast('Passwords do not match!', 'error'); return; }
    showToast('Account created! Redirecting...', 'success');
    setTimeout(() => window.location.href = 'login.html', 1500);
  });
}

// ── Login Forms ──────────────────────────────────────────
['loginForm', 'driverLoginForm', 'adminLoginForm'].forEach(id => {
  const form = document.getElementById(id);
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Logging in...', 'info');
      let dest = 'vehicles.html';
      if (id === 'driverLoginForm') dest = 'driver-dashboard.html';
      if (id === 'adminLoginForm') dest = 'admin-dashboard.html';
      setTimeout(() => window.location.href = dest, 1200);
    });
  }
});

// ── Contact Form ─────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message sent! We\'ll reply soon. 🎉', 'success');
    contactForm.reset();
  });
}

// ── Hero Find Ride ───────────────────────────────────────
const findRideBtn = document.getElementById('findRideBtn');
if (findRideBtn) {
  findRideBtn.addEventListener('click', () => {
    window.location.href = 'vehicles.html';
  });
}

// ── Price Calculator ─────────────────────────────────────
function calcPrice() {
  const prices = { car: 14, tt: 18, tempo: 22, minibus: 28 };
  const pickup = document.getElementById('pickupLocation')?.value?.trim();
  const drop = document.getElementById('dropLocation')?.value?.trim();
  const type = document.getElementById('vehicleType')?.value;
  const priceDiv = document.getElementById('priceEstimate');
  
  if (priceDiv && pickup && drop && type && pickup.length > 2 && drop.length > 2) {
    const km = Math.floor(Math.random() * 30) + 10;
    const total = km * (prices[type] || 14);
    priceDiv.innerHTML = `
      <div style="background:rgba(0,229,160,0.08);border:1px solid rgba(0,229,160,0.2);border-radius:14px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:0.78rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">Estimated Price</div>
          <div style="font-family:'Syne',sans-serif;font-size:1.8rem;font-weight:800;color:var(--success);">₹${total}</div>
        </div>
        <div style="text-align:right">
          <div style="font-size:0.82rem;color:var(--text-muted);">${km} km approx</div>
          <div style="font-size:0.82rem;color:var(--text-muted);">₹${prices[type] || 14}/km</div>
        </div>
      </div>`;
    priceDiv.style.display = 'block';
  }
}

['pickupLocation', 'dropLocation', 'vehicleType'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('change', calcPrice);
  if (el && el.tagName === 'INPUT') el.addEventListener('keyup', calcPrice);
});

// ── AOS Init ─────────────────────────────────────────────
if (typeof AOS !== 'undefined') {
  AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 50 });
}

// ── GSAP Animations ──────────────────────────────────────
if (typeof gsap !== 'undefined') {
  // Hero
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  if (document.querySelector('.hero-badge')) {
    heroTl
      .from('.hero-badge', { y: 30, opacity: 0, duration: 0.7 })
      .from('.hero-title', { y: 40, opacity: 0, duration: 0.8 }, '-=0.4')
      .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('.hero-actions', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
      .from('.hero-stats .hero-stat', { y: 20, opacity: 0, stagger: 0.12, duration: 0.5 }, '-=0.3')
      .from('.booking-box', { x: 40, opacity: 0, duration: 0.8 }, '-=0.8');
  }

  // Floating elements
  document.querySelectorAll('.floating-el').forEach((el, i) => {
    gsap.to(el, {
      y: -20,
      rotation: 5,
      duration: 3 + i * 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.7
    });
  });

  // Number counter
  document.querySelectorAll('.hero-stat .num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      delay: 1,
      ease: 'power2.out',
      onUpdate: () => { el.textContent = Math.round(obj.val) + (el.dataset.suffix || ''); }
    });
  });
}

// ── Sidebar Toggle (mobile) ──────────────────────────────
const sidebarToggle = document.querySelector('.sidebar-toggle');
const sidebar = document.querySelector('.sidebar');
if (sidebarToggle && sidebar) {
  sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

// ── Table Search ─────────────────────────────────────────
document.querySelectorAll('.search-input').forEach(input => {
  input.addEventListener('keyup', () => {
    const val = input.value.toLowerCase();
    const table = input.closest('.table-card').querySelector('.data-table tbody');
    if (!table) return;
    table.querySelectorAll('tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(val) ? '' : 'none';
    });
  });
});

// ── Vehicle Card Book Now ────────────────────────────────
document.querySelectorAll('[data-book]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.location.href = `booking.html?vehicle=${btn.dataset.book}`;
  });
});

// ── Vehicle Details ──────────────────────────────────────
document.querySelectorAll('[data-details]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.location.href = `vehicle-details.html?id=${btn.dataset.details}`;
  });
});

// ── Booking History Toggle ───────────────────────────────
document.querySelectorAll('.booking-card').forEach(card => {
  card.addEventListener('click', () => {
    const meta = card.querySelector('.booking-meta');
    if (meta) { meta.style.display = meta.style.display === 'none' ? 'flex' : 'flex'; }
  });
});
