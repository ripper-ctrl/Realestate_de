/* ========================================
   PRESTIGE ESTATES — ENHANCED JAVASCRIPT
   ======================================== */

// ─── DATA ────────────────────────────────────────────────────────────────────
const properties = [
  {
    images: ["images/property-1.jpg","images/property-2.jpg","images/property-3.jpg"],
    title: "Skyline Penthouse Suite",
    location: "Upper East Side, Manhattan",
    price: "$4,250,000", priceNum: 4250000,
    beds: 4, baths: 3, sqft: "3,200", sqftNum: 3200,
    tag: "Featured", type: "Penthouse", year: 2019,
    description: "An architectural masterpiece perched above the Manhattan skyline. Soaring 12-ft ceilings, wraparound terrace, and finishes sourced from around the globe define this crown jewel of New York living.",
    features: ["Wraparound Terrace","Chef's Kitchen","Private Elevator","Smart Home System","Wine Cellar"],
    agent: { name: "Alexandra Reid", role: "Senior Agent", initial: "A" }
  },
  {
    images: ["images/property-2.jpg","images/property-4.jpg","images/property-5.jpg"],
    title: "Mediterranean Villa Retreat",
    location: "Beverly Hills, California",
    price: "$6,800,000", priceNum: 6800000,
    beds: 5, baths: 4, sqft: "5,600", sqftNum: 5600,
    tag: "New Listing", type: "Villa", year: 2021,
    description: "A breathtaking Mediterranean-inspired villa nestled in the prestigious hills of Beverly Hills. Terracotta accents, lush gardens, and a resort-style pool make this the pinnacle of California luxury.",
    features: ["Resort Pool & Spa","Home Theater","6-Car Garage","Guest House","Outdoor Kitchen"],
    agent: { name: "Marcus Sterling", role: "Luxury Specialist", initial: "M" }
  },
  {
    images: ["images/property-3.jpg","images/property-1.jpg","images/property-6.jpg"],
    title: "Historic Brownstone Charm",
    location: "Back Bay, Boston",
    price: "$2,950,000", priceNum: 2950000,
    beds: 4, baths: 3, sqft: "3,800", sqftNum: 3800,
    tag: "Reduced", type: "House", year: 1905,
    description: "A meticulously restored 1905 brownstone in the heart of Boston's most coveted neighborhood. Original architectural details meet modern luxury in this one-of-a-kind residence.",
    features: ["Original Fireplaces","Private Garden","Chef's Kitchen","Library","Period Details"],
    agent: { name: "Clara Whitmore", role: "Historic Properties", initial: "C" }
  },
  {
    images: ["images/property-4.jpg","images/property-5.jpg","images/property-2.jpg"],
    title: "Oceanfront Modern Escape",
    location: "Malibu, California",
    price: "$8,500,000", priceNum: 8500000,
    beds: 5, baths: 5, sqft: "4,900", sqftNum: 4900,
    tag: "Exclusive", type: "House", year: 2023,
    description: "Wake up to the Pacific Ocean in this stunning contemporary masterpiece. Retractable walls of glass blur indoor and outdoor living, opening to private beach access and an infinity pool.",
    features: ["Private Beach Access","Infinity Pool","Rooftop Deck","Gourmet Kitchen","4-Car Garage"],
    agent: { name: "James Holloway", role: "Coastal Specialist", initial: "J" }
  },
  {
    images: ["images/property-5.jpg","images/property-3.jpg","images/property-4.jpg"],
    title: "Grand Countryside Estate",
    location: "Greenwich, Connecticut",
    price: "$5,200,000", priceNum: 5200000,
    beds: 6, baths: 5, sqft: "7,200", sqftNum: 7200,
    tag: "Featured", type: "House", year: 2018,
    description: "Spanning over 7 manicured acres, this magnificent estate offers privacy and grandeur rarely seen. A grand foyer, formal entertaining rooms, and a state-of-the-art kitchen await.",
    features: ["7-Acre Grounds","Tennis Court","Heated Pool","Stable & Paddock","Guest Cottage"],
    agent: { name: "Victoria Crane", role: "Estate Specialist", initial: "V" }
  },
  {
    images: ["images/property-6.jpg","images/property-1.jpg","images/property-3.jpg"],
    title: "Industrial Loft Conversion",
    location: "SoHo, New York",
    price: "$3,100,000", priceNum: 3100000,
    beds: 3, baths: 2, sqft: "2,800", sqftNum: 2800,
    tag: "New Listing", type: "Apartment", year: 2020,
    description: "A spectacular conversion of a historic SoHo warehouse. Soaring 14-ft ceilings, original cast-iron columns, and exposed brick walls create an artistic backdrop for modern living.",
    features: ["14-ft Ceilings","Cast-Iron Details","Private Roof Access","Artist's Studio","Chef's Kitchen"],
    agent: { name: "Ethan Brooks", role: "Urban Specialist", initial: "E" }
  }
];

const neighborhoods = [
  { image:"images/neighborhood-1.jpg", name:"Downtown District", listings:142, description:"Vibrant city living with galleries, restaurants & nightlife at your doorstep" },
  { image:"images/neighborhood-2.jpg", name:"Waterfront Marina", listings:87,  description:"Coastal luxury with ocean views, yacht clubs and private docks" },
  { image:"images/neighborhood-3.jpg", name:"Suburban Heights", listings:203, description:"Family-friendly neighborhoods with top-rated schools and lush parks" }
];

const testimonials = [
  { name:"Sarah & Michael Chen", role:"Homebuyers", text:"Prestige Estates made our dream of owning a waterfront property a reality. Their attention to detail and market knowledge is truly unmatched." },
  { name:"David Richardson",    role:"Property Investor", text:"I've worked with many agencies, but the level of professionalism and dedication here is truly exceptional. They found properties I didn't even know existed." },
  { name:"Emily & James Watson", role:"First-time Buyers", text:"As first-time buyers we were nervous about the process. The team guided us every step of the way with patience and genuine expertise." }
];

// ─── SVG HELPERS ─────────────────────────────────────────────────────────────
const svgBed   = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`;
const svgBath  = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1z"/><path d="M6 12V5a2 2 0 0 1 2-2h3v2.25"/></svg>`;
const svgSqft  = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>`;
const svgHeart = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
const svgStar  = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
const svgQuote = `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3z"/></svg>`;
const svgArrow = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const svgX     = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

// ─── STATE ────────────────────────────────────────────────────────────────────
let wishlist = [];
let activeFilter = 'all';
let activeSortField = '';
let loanYears = 30;
let filteredProps = [...properties];

// ─── RENDER PROPERTIES ───────────────────────────────────────────────────────
function renderProperties(list) {
  const grid = document.getElementById('propertiesGrid');
  const noRes = document.getElementById('noResults');
  if (!list.length) {
    grid.innerHTML = '';
    noRes.style.display = 'flex';
    return;
  }
  noRes.style.display = 'none';
  grid.innerHTML = list.map((p, i) => {
    const realIdx = properties.indexOf(p);
    const isLiked = wishlist.includes(realIdx);
    return `
    <div class="property-card" onclick="openModal(${realIdx})" style="animation-delay:${i * 0.08}s">
      <div class="property-image">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy" />
        <span class="property-tag">${p.tag}</span>
        <button class="property-heart ${isLiked ? 'liked' : ''}"
          onclick="event.stopPropagation(); toggleWishlist(${realIdx}, this)"
          aria-label="Save property">${svgHeart}</button>
        <div class="property-view-btn">View Details →</div>
      </div>
      <div class="property-info">
        <h3 class="property-title">${p.title}</h3>
        <p class="property-location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;margin-right:3px"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${p.location}
        </p>
        <div class="property-meta">
          <span>${svgBed} ${p.beds} Beds</span>
          <span>${svgBath} ${p.baths} Baths</span>
          <span>${svgSqft} ${p.sqft} sqft</span>
        </div>
        <div class="property-footer">
          <span class="property-price">${p.price}</span>
          <a class="property-link" href="#">View Details →</a>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ─── RENDER NEIGHBORHOODS ────────────────────────────────────────────────────
function renderNeighborhoods() {
  document.getElementById('neighborhoodsGrid').innerHTML = neighborhoods.map(n => `
    <div class="neighborhood-card">
      <img src="${n.image}" alt="${n.name}" loading="lazy" />
      <div class="neighborhood-overlay"></div>
      <div class="neighborhood-content">
        <p class="neighborhood-listings">${n.listings} Listings Available</p>
        <h3 class="neighborhood-name">${n.name}</h3>
        <p class="neighborhood-desc">${n.description}</p>
        <span class="neighborhood-explore">Explore ${svgArrow}</span>
      </div>
    </div>`).join('');
}

// ─── RENDER TESTIMONIALS ─────────────────────────────────────────────────────
function renderTestimonials() {
  document.getElementById('testimonialsGrid').innerHTML = testimonials.map(t => `
    <div class="testimonial-card animate-on-scroll">
      <div class="testimonial-quote">${svgQuote}</div>
      <div class="testimonial-stars">${svgStar.repeat(5)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <p class="testimonial-name">${t.name}</p>
      <p class="testimonial-role">${t.role}</p>
    </div>`).join('');
}

// ─── FILTER & SORT ───────────────────────────────────────────────────────────
function filterByTag(btn, tag) {
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = tag;
  applyAll();
}

function sortProperties(val) {
  activeSortField = val;
  applyAll();
}

function applyFilters() {
  activeFilter = 'all';
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-filter="all"]').classList.add('active');
  applyAll();
  document.getElementById('properties').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function applyAll() {
  const searchVal  = (document.getElementById('searchInput').value || '').toLowerCase();
  const typeVal    = document.getElementById('typeFilter').value;
  const priceRange = document.getElementById('priceFilter').value;

  filteredProps = properties.filter(p => {
    const matchTag    = activeFilter === 'all' || p.tag === activeFilter;
    const matchSearch = !searchVal || p.title.toLowerCase().includes(searchVal) || p.location.toLowerCase().includes(searchVal);
    const matchType   = !typeVal  || p.type === typeVal;
    let matchPrice = true;
    if (priceRange) {
      const [lo, hi] = priceRange.split('-').map(Number);
      matchPrice = p.priceNum >= lo && p.priceNum <= hi;
    }
    return matchTag && matchSearch && matchType && matchPrice;
  });

  if (activeSortField) {
    filteredProps = [...filteredProps].sort((a, b) => {
      if (activeSortField === 'price-asc')  return a.priceNum - b.priceNum;
      if (activeSortField === 'price-desc') return b.priceNum - a.priceNum;
      if (activeSortField === 'beds-desc')  return b.beds - a.beds;
      if (activeSortField === 'sqft-desc')  return b.sqftNum - a.sqftNum;
      return 0;
    });
  }
  renderProperties(filteredProps);
  requestAnimationFrame(initScrollAnimations);
}

function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('typeFilter').value  = '';
  document.getElementById('priceFilter').value = '';
  document.getElementById('sortSelect').value  = '';
  activeFilter = 'all'; activeSortField = '';
  filteredProps = [...properties];
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  document.querySelector('[data-filter="all"]').classList.add('active');
  renderProperties(filteredProps);
}

// ─── WISHLIST ─────────────────────────────────────────────────────────────────
function toggleWishlist(idx, btn) {
  const pos = wishlist.indexOf(idx);
  if (pos === -1) {
    wishlist.push(idx);
    btn.classList.add('liked');
    showToast(`❤️ "${properties[idx].title}" saved!`);
  } else {
    wishlist.splice(pos, 1);
    btn.classList.remove('liked');
    showToast(`Removed from saved properties`);
  }
  updateWishlistBadge();
  renderWishlistItems();
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlistBadge');
  if (wishlist.length) {
    badge.textContent = wishlist.length;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

function renderWishlistItems() {
  const empty = document.getElementById('drawerEmpty');
  const items = document.getElementById('wishlistItems');
  if (!wishlist.length) {
    empty.style.display = 'flex';
    items.innerHTML = '';
    return;
  }
  empty.style.display = 'none';
  items.innerHTML = wishlist.map(idx => {
    const p = properties[idx];
    return `
    <div class="wishlist-item">
      <img src="${p.images[0]}" alt="${p.title}" />
      <div class="wishlist-item-info">
        <p class="wishlist-item-title">${p.title}</p>
        <p class="wishlist-item-location">${p.location}</p>
        <p class="wishlist-item-price">${p.price}</p>
      </div>
      <button class="wishlist-remove" onclick="removeFromWishlist(${idx})" aria-label="Remove">${svgX}</button>
    </div>`;
  }).join('');
}

function removeFromWishlist(idx) {
  const pos = wishlist.indexOf(idx);
  if (pos !== -1) wishlist.splice(pos, 1);
  updateWishlistBadge();
  renderWishlistItems();
  // sync heart buttons
  document.querySelectorAll('.property-heart').forEach((btn, i) => {
    if (filteredProps[i] && properties.indexOf(filteredProps[i]) === idx) {
      btn.classList.remove('liked');
    }
  });
}

function openWishlist() {
  document.getElementById('wishlistDrawer').classList.add('open');
  document.getElementById('drawerOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  renderWishlistItems();
}

function closeWishlist() {
  document.getElementById('wishlistDrawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ─── PROPERTY MODAL ──────────────────────────────────────────────────────────
let currentModalIdx = 0;

function openModal(idx) {
  currentModalIdx = idx;
  const p = properties[idx];
  const overlay = document.getElementById('modalOverlay');

  // Gallery
  document.getElementById('modalGallery').innerHTML = `
    <img src="${p.images[0]}" alt="${p.title}" class="modal-main-img" id="modalMainImg" />
    <div class="modal-thumbs">
      ${p.images.map((img, i) => `
        <img src="${img}" alt="View ${i+1}" class="modal-thumb ${i===0?'active':''}"
          onclick="switchModalImg('${img}', this)" />
      `).join('')}
    </div>`;

  // Info panel
  const isLiked = wishlist.includes(idx);
  document.getElementById('modalInfo').innerHTML = `
    <span class="modal-tag">${p.tag}</span>
    <h2 class="modal-title">${p.title}</h2>
    <p class="modal-location">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;margin-right:4px"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
      ${p.location}
    </p>
    <p class="modal-price">${p.price}</p>
    <div class="modal-meta">
      <span>${svgBed} ${p.beds} Bedrooms</span>
      <span>${svgBath} ${p.baths} Bathrooms</span>
      <span>${svgSqft} ${p.sqft} sq ft</span>
    </div>
    <p class="modal-desc">${p.description}</p>
    <p class="modal-features-title">Key Features</p>
    <div class="modal-features">
      ${p.features.map(f => `<span class="modal-feature">✓ ${f}</span>`).join('')}
    </div>
    <div class="modal-agent">
      <div class="agent-avatar">${p.agent.initial}</div>
      <div>
        <p class="agent-name">${p.agent.name}</p>
        <p class="agent-role">${p.agent.role}</p>
      </div>
    </div>
    <div class="modal-cta">
      <a href="#contact" class="btn btn-gold" onclick="closeModal()">Request a Tour</a>
      <button class="btn ${isLiked ? 'btn-gold' : ''}"
        style="${isLiked ? '' : 'border:1.5px solid var(--border);background:var(--card-bg);color:var(--foreground)'}"
        onclick="toggleWishlistModal(${idx}, this)">
        ${svgHeart} ${isLiked ? 'Saved' : 'Save'}
      </button>
    </div>`;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function switchModalImg(src, thumb) {
  document.getElementById('modalMainImg').src = src;
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function toggleWishlistModal(idx, btn) {
  const pos = wishlist.indexOf(idx);
  const heartBtns = document.querySelectorAll('.property-heart');
  heartBtns.forEach((hb, i) => {
    if (filteredProps[i] && properties.indexOf(filteredProps[i]) === idx) {
      hb.classList.toggle('liked', pos === -1);
    }
  });
  if (pos === -1) {
    wishlist.push(idx);
    btn.className = 'btn btn-gold';
    btn.innerHTML = `${svgHeart} Saved`;
    showToast(`❤️ "${properties[idx].title}" saved!`);
  } else {
    wishlist.splice(pos, 1);
    btn.className = 'btn';
    btn.style = 'border:1.5px solid var(--border);background:var(--card-bg);color:var(--foreground)';
    btn.innerHTML = `${svgHeart} Save`;
  }
  updateWishlistBadge();
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('modalOverlay')) return;
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
});

document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) {
    this.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ─── MORTGAGE CALCULATOR ─────────────────────────────────────────────────────
function updateDown() {
  document.getElementById('downPct').textContent = document.getElementById('downPayment').value;
}
function updateRate() {
  document.getElementById('ratePct').textContent = parseFloat(document.getElementById('interestRate').value).toFixed(1);
}
function setTerm(btn) {
  document.querySelectorAll('.term-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  loanYears = parseInt(btn.dataset.years);
  calcMortgage();
}

function calcMortgage() {
  const price    = parseFloat(document.getElementById('homePrice').value) || 0;
  const downPct  = parseFloat(document.getElementById('downPayment').value) / 100;
  const rate     = parseFloat(document.getElementById('interestRate').value) / 100 / 12;
  const n        = loanYears * 12;
  const loan     = price * (1 - downPct);

  let pi = 0;
  if (rate > 0 && loan > 0) {
    pi = loan * (rate * Math.pow(1 + rate, n)) / (Math.pow(1 + rate, n) - 1);
  }

  const tax = (price * 0.012) / 12;
  const ins = (price * 0.004) / 12;
  const total = pi + tax + ins;

  const fmt = v => '$' + Math.round(v).toLocaleString();

  document.getElementById('monthlyPayment').textContent = fmt(total);
  document.getElementById('piVal').textContent  = fmt(pi);
  document.getElementById('taxVal').textContent = fmt(tax);
  document.getElementById('insVal').textContent = fmt(ins);

  drawDonut(pi, tax, ins);
}

function drawDonut(pi, tax, ins) {
  const canvas = document.getElementById('calcDonut');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const total = pi + tax + ins || 1;
  const slices = [
    { val: pi,  color: '#c5943a' },
    { val: tax, color: '#5b82c5' },
    { val: ins, color: '#6ec8a0' }
  ];
  ctx.clearRect(0, 0, 150, 150);
  let startAngle = -Math.PI / 2;
  const cx = 75, cy = 75, r = 60, inner = 38;
  slices.forEach(s => {
    const sweep = (s.val / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, startAngle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    startAngle += sweep;
  });
  // punch hole
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = getComputedStyle(document.documentElement)
    .getPropertyValue('--charcoal').trim() || '#1a1e2b';
  ctx.fill();
}

// ─── MOBILE MENU ─────────────────────────────────────────────────────────────
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu   = document.getElementById('mobileMenu');
const hamburgerIcon = document.getElementById('hamburgerIcon');

mobileToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  hamburgerIcon.classList.toggle('active');
});

function closeMenu() {
  mobileMenu.classList.remove('open');
  hamburgerIcon.classList.remove('active');
}

// ─── DARK MODE ───────────────────────────────────────────────────────────────
function toggleDarkMode() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
  // redraw donut with updated bg colour
  setTimeout(calcMortgage, 50);
}

function initTheme() {
  const saved = localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', saved);
}

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────
function initScrollAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));
}

// ─── ANIMATED COUNTERS ───────────────────────────────────────────────────────
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.target);
      const dur    = 1800;
      const step   = 16;
      const inc    = target / (dur / step);
      let cur = 0;
      const timer = setInterval(() => {
        cur = Math.min(cur + inc, target);
        el.textContent = Math.floor(cur).toLocaleString();
        if (cur >= target) clearInterval(timer);
      }, step);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-value[data-target]').forEach(el => obs.observe(el));
}

// ─── NAVBAR SCROLL ───────────────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ─── BACK TO TOP ─────────────────────────────────────────────────────────────
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ─── CURSOR GLOW ─────────────────────────────────────────────────────────────
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  let tx = 0, ty = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    glow.style.opacity = '1';
  });
  (function loop() {
    cx += (tx - cx) * 0.1;
    cy += (ty - cy) * 0.1;
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(loop);
  })();
}

// ─── HERO PARALLAX ───────────────────────────────────────────────────────────
function initParallax() {
  const bg = document.getElementById('heroBg');
  if (!bg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      bg.style.transform = `translateY(${y * 0.35}px)`;
    }
  }, { passive: true });
  // trigger ken-burns
  document.querySelector('.hero').classList.add('loaded');
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.display = 'none'; }, 3200);
}

// ─── CONTACT FORM ────────────────────────────────────────────────────────────
function submitForm(e) {
  e.preventDefault();
  const btn  = document.getElementById('submitBtn');
  const text = document.getElementById('submitText');
  const spin = document.getElementById('submitSpinner');
  btn.disabled = true;
  text.style.display = 'none';
  spin.style.display = 'inline-block';

  setTimeout(() => {
    btn.disabled = false;
    text.style.display = 'inline';
    spin.style.display = 'none';
    document.getElementById('contactForm').reset();
    showToast('✅ Message sent! We\'ll be in touch within 24 hours.');
  }, 1800);
}

// ─── NEWSLETTER ──────────────────────────────────────────────────────────────
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast(`📬 You're subscribed! Welcome to PrestigeEstates.`);
  input.value = '';
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProperties(filteredProps);
  renderNeighborhoods();
  renderTestimonials();
  initScrollAnimations();
  initCounters();
  initNavbar();
  initBackToTop();
  initCursorGlow();
  initParallax();
  calcMortgage();
});
