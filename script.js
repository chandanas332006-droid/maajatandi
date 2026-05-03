// ========== MENU DATA ==========
const menuData = [
  { cat:'breakfast', name:'Idli (2 pcs)', desc:'Soft steamed rice cakes with sambar & chutney', price:'₹25', emoji:'🍚', img:'images/idli_vada.png', badge:'bestseller' },
  { cat:'breakfast', name:'Vada (2 pcs)', desc:'Crispy fried lentil donuts, golden perfection', price:'₹30', emoji:'🍩', img:null, badge:'bestseller' },
  { cat:'breakfast', name:'Idli Vada Combo', desc:'Best of both worlds — most popular morning combo', price:'₹55', emoji:'🍱', img:'images/idli_vada.png', badge:'bestseller' },
  { cat:'breakfast', name:'Kesari Bath', desc:'Sweet semolina halwa with saffron & cashews', price:'₹30', emoji:'🍮', img:'images/kesari_bath.png', badge:'new' },
  { cat:'dosa', name:'Plain Dosa', desc:'Thin crispy dosa with chutney & sambar', price:'₹35', emoji:'🫓', img:null, badge:'' },
  { cat:'dosa', name:'Masala Dosa', desc:'Crispy dosa stuffed with spiced potato filling', price:'₹45', emoji:'🫓', img:'images/masala_dosa.png', badge:'bestseller' },
  { cat:'dosa', name:'Benne Dosa', desc:'Butter-roasted dosa, melt-in-mouth texture', price:'₹55', emoji:'🧈', img:'images/benne_dosa.png', badge:'bestseller' },
  { cat:'dosa', name:'Onion Dosa', desc:'Loaded with caramelized onions & green chilli', price:'₹45', emoji:'🫓', img:null, badge:'' },
  { cat:'dosa', name:'Rava Dosa', desc:'Crispy semolina dosa with coriander & jeera', price:'₹50', emoji:'🫓', img:null, badge:'' },
  { cat:'dosa', name:'Set Dosa', desc:'Soft, spongy mini dosas served in a set of 3', price:'₹40', emoji:'🫓', img:null, badge:'' },
  { cat:'rice', name:'Lemon Rice', desc:'Zesty temple-style lemon rice with peanuts', price:'₹60', emoji:'🍋', img:null, badge:'' },
  { cat:'rice', name:'Bisibele Bath', desc:'Hearty Karnataka rice-lentil spiced medley', price:'₹70', emoji:'🥘', img:null, badge:'' },
  { cat:'rice', name:'Curd Rice', desc:'Cooling yoghurt rice — comfort in a bowl', price:'₹55', emoji:'🍚', img:null, badge:'' },
  { cat:'rice', name:'Puliyogare', desc:'Tangy tamarind rice, temple-style preparation', price:'₹55', emoji:'🍚', img:null, badge:'' },
  { cat:'extras', name:'Filter Coffee', desc:'Strong, frothy South Indian filter kaapi', price:'₹20', emoji:'☕', img:null, badge:'bestseller' },
  { cat:'extras', name:'Tea / Chai', desc:'Classic Indian masala chai', price:'₹15', emoji:'🫖', img:null, badge:'' },
  { cat:'extras', name:'Extra Chutney', desc:'Coconut or tomato — your pick', price:'₹5', emoji:'🥥', img:null, badge:'' },
  { cat:'extras', name:'Sambar Bowl', desc:'Hot tangy lentil soup — free refill!', price:'₹10', emoji:'🫕', img:null, badge:'' },
];

// ========== REVIEW DATA ==========
const reviews = [
  { stars: 5, text: '"Best dosa in the entire NTI area. Crispy, buttery, and filling — all for ₹45! Can\'t beat it."', name: 'Ranjith K.', loc: 'HMT Layout resident' },
  { stars: 5, text: '"Super fast service, always crowded! That\'s how you know the food is good. My daily morning stop."', name: 'Priya S.', loc: 'Regular · 2 years' },
  { stars: 5, text: '"Benne dosa is heaven. Been coming here for 3 years now. Never disappoints. Sambar is next level!"', name: 'Suresh M.', loc: 'NTI Ground area' },
  { stars: 5, text: '"As a student on a tight budget, Majaa Thindi is a lifesaver. Idli vada combo under ₹60!"', name: 'Kavya R.', loc: 'College student' },
  { stars: 5, text: '"Fresh chutneys, hot sambar, crispy vadas. Classic Bangalore morning done right!"', name: 'Ananth P.', loc: 'Vidyaranyapura local' },
  { stars: 4, text: '"₹100 for two — find better value in Bangalore, I dare you. Filter coffee alone is worth the trip."', name: 'Deepak V.', loc: 'New BEL Road' },
];

// ========== BESTSELLERS DATA ==========
const bestsellers = [
  { name: 'Masala Dosa', desc: 'Crispy golden dosa stuffed with spiced potato filling', price: '₹45', img: 'images/masala_dosa.png', badge: '⭐ #1 Bestseller', badgeClass: '', stars: '★★★★★' },
  { name: 'Benne Dosa', desc: 'Butter-roasted dosa with melt-in-mouth texture', price: '₹55', img: 'images/benne_dosa.png', badge: '❤️ Customer Fave', badgeClass: 'bs-badge-fav', stars: '★★★★★' },
  { name: 'Idli-Vada Combo', desc: 'Best of both worlds — the most popular morning combo', price: '₹55', img: 'images/idli_vada.png', badge: '💰 Great Value', badgeClass: 'bs-badge-value', stars: '★★★★☆' },
  { name: 'Kesari Bath', desc: 'Sweet saffron semolina halwa with cashews & raisins', price: '₹30', img: 'images/kesari_bath.png', badge: '🌟 Weekend Special', badgeClass: 'bs-badge-special', stars: '★★★★★' },
];

// ========== GALLERY DATA ==========
const gallery = [
  { img: 'images/hero.png', label: 'Breakfast Thali', large: true },
  { img: 'images/masala_dosa.png', label: 'Masala Dosa' },
  { img: 'images/WhatsApp Image 2026-04-26 at 21.04.12.jpeg', label: 'Benne Dosa' },
  { img: 'images/idli_vada.png', label: 'Idli-Vada Combo' },
  { img: 'images/kesari_bath.png', label: 'Kesari Bath' },
];

// ========== RENDER MENU ==========
function renderMenu(filter = 'all') {
  const grid = document.getElementById('menuGrid');
  const items = filter === 'all' ? menuData : menuData.filter(i => i.cat === filter);
  grid.innerHTML = items.map(item => `
    <div class="menu-item">
      ${item.img 
        ? `<img class="menu-img" src="${item.img}" alt="${item.name}" loading="lazy">` 
        : `<div class="menu-emoji">${item.emoji}</div>`
      }
      <div class="menu-info">
        <div class="menu-name">${item.name}</div>
        <div class="menu-desc">${item.desc}</div>
        <div class="menu-price">${item.price}</div>
      </div>
      ${item.badge === 'bestseller' ? '<div class="badge-best">🔥 Best</div>' : ''}
      ${item.badge === 'new' ? '<div class="badge-new">✨ New</div>' : ''}
    </div>
  `).join('');
}

// ========== RENDER MENU TABS ==========
function renderMenuTabs() {
  const container = document.getElementById('menuTabs');
  const tabs = [
    { cat: 'all', label: 'All Items' },
    { cat: 'breakfast', label: '🥞 Breakfast' },
    { cat: 'dosa', label: '🫓 Dosas' },
    { cat: 'rice', label: '🍚 Rice & Meals' },
    { cat: 'extras', label: '☕ Extras' },
  ];
  container.innerHTML = tabs.map(t => 
    `<button class="tab${t.cat === 'all' ? ' active' : ''}" data-category="${t.cat}">${t.label}</button>`
  ).join('');

  container.addEventListener('click', e => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    container.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.category);
  });
}

// ========== RENDER BESTSELLERS ==========
function renderBestsellers() {
  const container = document.getElementById('bsScroll');
  container.innerHTML = bestsellers.map((b, i) => `
    <div class="bs-card anim" data-delay="${i * 100}">
      <div class="bs-badge ${b.badgeClass}">${b.badge}</div>
      <div class="bs-img-wrap"><img src="${b.img}" alt="${b.name}" loading="lazy"></div>
      <div class="bs-name">${b.name}</div>
      <div class="bs-desc">${b.desc}</div>
      <div class="bs-bottom">
        <span class="bs-price">${b.price}</span>
        <div class="bs-stars">${b.stars}</div>
      </div>
    </div>
  `).join('');
}

// ========== RENDER REVIEWS ==========
function renderReviews() {
  const container = document.getElementById('reviewsScroll');
  container.innerHTML = reviews.map(r => `
    <div class="review-card anim">
      <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-text">${r.text}</p>
      <div class="review-author">
        <div class="review-avatar">${r.name[0]}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-loc">${r.loc}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ========== RENDER GALLERY ==========
function renderGallery() {
  const container = document.getElementById('galleryGrid');
  container.innerHTML = gallery.map(g => `
    <div class="gal-item ${g.large ? 'gal-large' : ''}">
      <img src="${g.img}" alt="${g.label}" loading="lazy">
      <div class="gal-overlay"><span>${g.label}</span></div>
    </div>
  `).join('');
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.anim').forEach(el => observer.observe(el));
}

// ========== ANIMATED COUNTER ==========
function initCounters() {
  const counterEl = document.querySelector('[data-target]');
  if (!counterEl) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        let current = 0;
        const step = Math.ceil(target / 80);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          if (current >= 1000) {
            entry.target.textContent = (current / 1000).toFixed(current >= target ? 0 : 1) + 'k+';
          } else {
            entry.target.textContent = current + '+';
          }
          if (current >= target) clearInterval(timer);
        }, 20);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(counterEl);
}

// ========== NAVBAR SCROLL EFFECT ==========
function initNavbar() {
  const nav = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

// ========== STICKY CTA ==========
function initStickyCta() {
  const stickyCta = document.getElementById('stickyCta');
  if (!stickyCta) return;

  // Only show on mobile
  if (window.innerWidth > 768) return;

  window.addEventListener('scroll', () => {
    stickyCta.style.display = window.scrollY > 400 ? 'flex' : 'none';
  }, { passive: true });
}

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 70; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ========== BUTTON RIPPLE EFFECT ==========
function initRipple() {
  document.querySelectorAll('.btn, .tab, .menu-item').forEach(el => {
    el.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute;left:${e.offsetX}px;top:${e.offsetY}px;
        width:0;height:0;border-radius:50%;
        background:rgba(255,255,255,0.3);
        transform:translate(-50%,-50%);
        animation:ripple-anim 0.6s ease-out forwards;
        pointer-events:none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-anim {
      to { width: 300px; height: 300px; opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  renderMenuTabs();
  renderMenu();
  renderBestsellers();
  renderReviews();
  renderGallery();

  // Trigger hero animations with stagger
  document.querySelectorAll('.hero .anim').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 100 + (i * 150));
  });

  initScrollAnimations();
  initCounters();
  initNavbar();
  initStickyCta();
  initSmoothScroll();

  // Delayed ripple init (after DOM rendering)
  setTimeout(initRipple, 500);
});
