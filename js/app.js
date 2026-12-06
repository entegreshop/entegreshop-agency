/**
 * ENTEGRE SHOP - Digital Growth & E-Commerce Platform Engine
 * Inspired by Qukasoft UX: Live countdown timer, interactive tabs, FAQ accordions,
 * Medusa v2 cart engine, promo codes, and checkout pipeline.
 */

// Package Catalog Definition (Medusa v2 Compatible)
const PACKAGES_CATALOG = {
  // 1. Digital Advertising Packages
  'ad-meta': {
    id: 'ad-meta',
    title: 'Meta Ads (Instagram & Facebook) Danışmanlığı',
    category: 'Dijital Reklam',
    monthlyPrice: 12500,
    quarterlyPrice: 31875, // 15% discount
    badge: 'CAPI & Advantage+ Entegre',
    desc: 'Yüksek dönüşümlü e-ticaret satış hunisi, Meta CAPI Server-Side dönüşüm kurulumu ve haftalık A/B kreatif testleri.'
  },
  'ad-google': {
    id: 'ad-google',
    title: 'Google Ads (Performance Max & Search) Danışmanlığı',
    category: 'Dijital Reklam',
    monthlyPrice: 12500,
    quarterlyPrice: 31875,
    badge: 'Yüksek ROAS Hedefli',
    desc: 'Performance Max, Google Merchant Alışveriş (Shopping), dinamik yeniden pazarlama ve negatif bütçe filtresi.'
  },
  'ad-tiktok': {
    id: 'ad-tiktok',
    title: 'TikTok Ads & Viral Video Reklam Danışmanlığı',
    category: 'Dijital Reklam',
    monthlyPrice: 10000,
    quarterlyPrice: 25500,
    badge: 'Gen-Z & Viral Büyüme',
    desc: 'Spark Ads, trend video kurgu rehberliği, TikTok Pixel e-ticaret huni kurulumu ve katalog satışları.'
  },
  'ad-openai-full': {
    id: 'ad-openai-full',
    title: 'OpenAI Destekli Çok Kanallı Reklam Masası (Full-Stack)',
    category: 'Dijital Reklam',
    monthlyPrice: 24500,
    quarterlyPrice: 62475,
    badge: 'OpenAI Robot & Büyüme Masası 🤖',
    desc: 'Meta + Google + TikTok reklamlarının tek merkezden, OpenAI GPT-4o dinamik metin ve akıllı bütçe dağıtım robotuyla yönetimi.'
  },

  // 2. Corporate Web Package
  'web-corporate-onepage': {
    id: 'web-corporate-onepage',
    title: 'OnePage Modern Kurumsal Web Sitesi Paketi',
    category: 'Kurumsal Web',
    oneTimePrice: 8500,
    badge: 'Hızlı Kurulum & < 0.8s Hız',
    desc: 'Tek sayfa akışkan kurumsal web sitesi, %100 mobil uyumlu, SEO optimize altyapı, WhatsApp & form entegrasyonu, 1 yıl hosting dahil.'
  },
  'web-corporate-pro': {
    id: 'web-corporate-pro',
    title: 'Çok Sayfalı & Dinamik Kurumsal Web Paketi',
    category: 'Kurumsal Web',
    oneTimePrice: 18500,
    badge: 'Çok Sayfa & Özel CMS',
    desc: 'Hakkımızda, Hizmetler, Projeler, İletişim sayfaları, özel CMS içerik/blog yönetim paneli, kurumsal e-posta ve 1 yıl hosting.'
  },

  // 3. E-Commerce Packages
  'ecom-onepage': {
    id: 'ecom-onepage',
    title: 'OnePage E-Ticaret Paketi (Tek Ürün / Viral Satış)',
    category: 'E-Ticaret',
    oneTimePrice: 14500,
    badge: 'v5.2.1 Express Satış Hunisi',
    desc: '50 ürüne kadar varyant/stok, PayTR/iyzico/Moka/Param/SiPay + Kapıda Ödeme, 6 kargo firması sabit/ücretsiz limit, kupon & sepette indirim, e-posta bildirimleri ve OnePage tema.'
  },
  'ecom-standard': {
    id: 'ecom-standard',
    title: 'Standart Çoklu Ürün E-Ticaret Paketi',
    category: 'E-Ticaret',
    oneTimePrice: 24500,
    badge: 'E-Fatura & 13 Sanal POS',
    desc: '2.500 ürüne kadar yönetim, 13 Sanal POS & Banka taksit tablosu, 6 kargo bölgesel/desi barkod modülü, Trendyol E-Fatura/BirFatura/Paraşüt/BizimHesap/Logo İşbaşı/KolayBi, X Al Y Öde (BOGO), SMS bildirimleri ve 16 tasarım modülü.'
  },
  'ecom-professional': {
    id: 'ecom-professional',
    title: 'Profesyonel Çoklu Ürün E-Ticaret Paketi',
    category: 'E-Ticaret',
    oneTimePrice: 38500,
    badge: 'Pazaryeri + WhatsApp + 20 ERP',
    desc: '25.000 ürün, Rocket Cache, Yurtiçi Pazaryeri entegrasyonları (Trendyol, Hepsiburada, N11, ÇiçekSepeti, Pazarama, İdefix), 20+ ERP (Mikro, Netsis, Tiger 3, Akınsoft, Dia, Eta, Zirve), 7 kampanya kurgusu tamamı, WhatsApp + 70 bildirim şablonu ve 5 BI raporlama.'
  },
  'ecom-premium': {
    id: 'ecom-premium',
    title: 'Premium E-Ticaret Paketi (42 ERP + B2B + E-İhracat)',
    category: 'E-Ticaret',
    oneTimePrice: 58500,
    badge: '🌟 En Popüler / Önerilen',
    desc: 'Sınırsız ürün, Trendyol E-Fatura + tüm 42 kurumsal ERP entegrasyonu (Nebim V3, Canias, Workcube, Netsis, Mikro vb.), Global Pazaryeri & E-İhracat (Çoklu Dil/Döviz), B2B Bayi & Bayi XML/API, Affiliate/Influencer, Mağaza İçi Hızlı Satış (POS) ve Mobil Push bildirimleri.'
  }
};

// Application State
let currentBillingCycle = 'monthly'; // 'monthly' | 'quarterly'
let currentPricingTab = 'all'; // 'all' | 'ads' | 'ecom' | 'web'
let cart = [];
let appliedDiscountPercent = 0;

document.addEventListener('DOMContentLoaded', () => {
  initCountdownTimer();
  loadCartFromStorage();
  initCartDrawer();
  initBillingToggle();
  initPricingTabs();
  initFaqAccordion();
  initAddToCartButtons();
  initDirectBuyButtons();
  initCheckoutModal();
  initLeadForm();
  initCallbackTriggers();
  updateCartBadge();
  initReferencesMarquee();
  initTracking();
  initPackageComparisonModule();
});

/* -------------------------------------------------------------
 * 1. Live Countdown Timer (Qukasoft Signature Top Bar)
 * ------------------------------------------------------------- */
function initCountdownTimer() {
  const daysEl = document.getElementById('timer-days');
  if (!daysEl) return;
  // Set target date 6 days, 18 hours from now
  const savedEndTime = localStorage.getItem('entegre_promo_endtime');
  let endTime = savedEndTime ? parseInt(savedEndTime, 10) : 0;

  if (!endTime || endTime < Date.now()) {
    endTime = Date.now() + (6 * 24 * 3600 + 18 * 3600 + 45 * 60) * 1000;
    localStorage.setItem('entegre_promo_endtime', endTime.toString());
  }
  const hoursEl = document.getElementById('timer-hours');
  const minutesEl = document.getElementById('timer-minutes');
  const secondsEl = document.getElementById('timer-seconds');

  function updateTimer() {
    const now = Date.now();
    const diff = Math.max(0, endTime - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* -------------------------------------------------------------
 * 2. FAQ Accordion (Qukasoft 2-Column Collapsible)
 * ------------------------------------------------------------- */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-accordion-item');
  items.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      // Close other accordions in the same column
      const parentCol = item.closest('.faq-col');
      if (parentCol) {
        parentCol.querySelectorAll('.faq-accordion-item').forEach(other => {
          if (other !== item) other.classList.remove('active');
        });
      }
      item.classList.toggle('active', !isActive);
    });
  });
}

/* -------------------------------------------------------------
 * 3. Pricing Tab Filter (All | Reklam | E-Ticaret | Kurumsal)
 * Each tab has its own dedicated URL hash:
 * - #tum-paketler
 * - #e-ticaret-paketleri
 * - #kurumsal-web
 * - #dijital-reklam
 * ------------------------------------------------------------- */
const PRICING_TAB_HASH_MAP = {
  'all': '#tum-paketler',
  'ecom': '#e-ticaret-paketleri',
  'web': '#kurumsal-web',
  'ads': '#dijital-reklam'
};

const HASH_TO_PRICING_TAB = {
  '#tum-paketler': 'all',
  '#paketler': 'all',
  '#paketler-fiyatlar': 'all',
  '#fiyatlar': 'all',
  '#e-ticaret-paketleri': 'ecom',
  '#e-ticaret': 'ecom',
  '#eticaret': 'ecom',
  '#kurumsal-web': 'web',
  '#kurumsal-web-paketleri': 'web',
  '#kurumsal': 'web',
  '#dijital-reklam': 'ads',
  '#dijital-reklam-danismanligi': 'ads',
  '#reklam': 'ads'
};

window.setPricingTab = function(targetCategory, updateUrl = true) {
  currentPricingTab = targetCategory;

  const tabBtns = document.querySelectorAll('.pricing-tab-btn');
  const cards = document.querySelectorAll('.pricing-card-item');
  const billingWrapper = document.getElementById('ad-billing-toggle-wrapper');

  // Update button styling
  tabBtns.forEach(b => {
    const tabKey = b.getAttribute('data-tab');
    if (tabKey === targetCategory) {
      b.classList.add('active', 'bg-blue-600', 'text-white', 'shadow-md');
      b.classList.remove('bg-white', 'text-slate-600', 'hover:bg-slate-50', 'border-slate-200');
      b.style.setProperty('background-color', '#2563eb', 'important');
      b.style.setProperty('color', '#ffffff', 'important');
      b.style.setProperty('border-color', '#2563eb', 'important');
    } else {
      b.classList.remove('active', 'bg-blue-600', 'text-white', 'shadow-md');
      b.classList.add('bg-white', 'text-slate-600', 'hover:bg-slate-50', 'border-slate-200');
      b.style.setProperty('background-color', '#ffffff', 'important');
      b.style.setProperty('color', '#475569', 'important');
      b.style.setProperty('border-color', '#e2e8f0', 'important');
    }
  });

  // Filter package card items
  cards.forEach(card => {
    const cat = card.getAttribute('data-category');
    if (targetCategory === 'all' || cat === targetCategory) {
      card.classList.remove('hidden');
      card.style.setProperty('display', 'flex', 'important');
    } else {
      card.classList.add('hidden');
      card.style.setProperty('display', 'none', 'important');
    }
  });

  // Toggle billing cycle toggle (only relevant for ads and all)
  if (billingWrapper) {
    if (targetCategory === 'ecom' || targetCategory === 'web') {
      billingWrapper.style.setProperty('display', 'none', 'important');
    } else {
      billingWrapper.style.setProperty('display', 'flex', 'important');
    }
  }

  // Toggle E-Commerce detailed comparison matrix (visible on 'all' and 'ecom')
  const comparisonMatrix = document.getElementById('paket-karsilastirma');
  if (comparisonMatrix) {
    if (targetCategory === 'all' || targetCategory === 'ecom') {
      comparisonMatrix.classList.remove('hidden');
      comparisonMatrix.style.removeProperty('display');
    } else {
      comparisonMatrix.classList.add('hidden');
      comparisonMatrix.style.setProperty('display', 'none', 'important');
    }
  }

  // Update browser URL hash if requested (separate URL per tab)
  if (updateUrl && PRICING_TAB_HASH_MAP[targetCategory]) {
    const targetHash = PRICING_TAB_HASH_MAP[targetCategory];
    if (window.location.hash !== targetHash) {
      history.pushState({ pricingTab: targetCategory }, '', targetHash);
    }
  }
};

function parseHashForPricingTab() {
  const hash = (window.location.hash || '').toLowerCase();
  if (HASH_TO_PRICING_TAB[hash]) {
    return HASH_TO_PRICING_TAB[hash];
  }
  return null;
}

function initPricingTabs() {
  const tabBtns = document.querySelectorAll('.pricing-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetCategory = btn.getAttribute('data-tab');
      window.setPricingTab(targetCategory, true);
    });
  });

  // Listen to browser navigation (back/forward or external hash link)
  window.addEventListener('popstate', () => {
    const cat = parseHashForPricingTab();
    if (cat) {
      window.setPricingTab(cat, false);
    }
  });
  window.addEventListener('hashchange', () => {
    const cat = parseHashForPricingTab();
    if (cat) {
      window.setPricingTab(cat, false);
    }
  });

  // Check URL hash on page load
  const initialFromHash = parseHashForPricingTab();
  if (initialFromHash) {
    window.setPricingTab(initialFromHash, false);
    setTimeout(() => {
      const section = document.getElementById('paketler-fiyatlar');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  } else {
    window.setPricingTab(currentPricingTab || 'all', false);
  }
}

/* -------------------------------------------------------------
 * 4. Billing Cycle Toggle (Monthly vs. 3-Months)
 * ------------------------------------------------------------- */
function initBillingToggle() {
  const toggleMonthly = document.getElementById('btn-billing-monthly');
  const toggleQuarterly = document.getElementById('btn-billing-quarterly');

  if (!toggleMonthly || !toggleQuarterly) return;

  toggleMonthly.addEventListener('click', () => {
    currentBillingCycle = 'monthly';
    toggleMonthly.classList.replace('bg-white', 'bg-blue-600');
    toggleMonthly.classList.replace('text-slate-700', 'text-white');
    toggleQuarterly.classList.replace('bg-blue-600', 'bg-white');
    toggleQuarterly.classList.replace('text-white', 'text-slate-700');
    updateAdPricesDisplay();
  });

  toggleQuarterly.addEventListener('click', () => {
    currentBillingCycle = 'quarterly';
    toggleQuarterly.classList.replace('bg-white', 'bg-blue-600');
    toggleQuarterly.classList.replace('text-slate-700', 'text-white');
    toggleMonthly.classList.replace('bg-blue-600', 'bg-white');
    toggleMonthly.classList.replace('text-white', 'text-slate-700');
    updateAdPricesDisplay();
  });
}

function updateAdPricesDisplay() {
  const priceElements = document.querySelectorAll('.ad-pkg-price');
  priceElements.forEach(el => {
    const pkgId = el.getAttribute('data-pkg-id');
    const pkg = PACKAGES_CATALOG[pkgId];
    if (pkg && pkg.monthlyPrice) {
      if (currentBillingCycle === 'quarterly') {
        el.innerHTML = `
          <div class="space-y-0.5">
            <span class="text-xs line-through text-slate-400 font-mono block">${(pkg.monthlyPrice * 3).toLocaleString('tr-TR')} ₺</span>
            <div class="text-3xl font-extrabold text-slate-900 font-mono pkg-amount" style="color: #0f172a !important;">${pkg.quarterlyPrice.toLocaleString('tr-TR')} ₺</div>
            <span class="text-[11px] text-emerald-600 font-bold font-mono block">3 Aylık Toplam (-%15)</span>
          </div>
        `;
      } else {
        el.innerHTML = `
          <div class="space-y-0.5">
            <div class="text-3xl font-extrabold text-slate-900 font-mono pkg-amount" style="color: #0f172a !important;">${pkg.monthlyPrice.toLocaleString('tr-TR')} ₺</div>
            <span class="text-[11px] text-slate-500 font-mono block">/ Ay</span>
          </div>
        `;
      }
    }
  });
}

/* -------------------------------------------------------------
 * 5. Cart Storage & Operations (Medusa v2 Compatible)
 * ------------------------------------------------------------- */
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem('entegreshop_cart');
    cart = raw ? JSON.parse(raw) : [];
  } catch (e) {
    cart = [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem('entegreshop_cart', JSON.stringify(cart));
  } catch (e) {}
  updateCartBadge();
  renderCartItems();
}

function addToCart(pkgId) {
  const pkg = PACKAGES_CATALOG[pkgId];
  if (!pkg) return;

  let price = 0;
  let billingText = '';

  if (pkg.category === 'Dijital Reklam') {
    if (currentBillingCycle === 'quarterly') {
      price = pkg.quarterlyPrice;
      billingText = '3 Aylık Peşin (-%15 İndirimli)';
    } else {
      price = pkg.monthlyPrice;
      billingText = 'Aylık Düzenli';
    }
  } else {
    price = pkg.oneTimePrice;
    billingText = 'Tek Seferlik Kurulum';
  }

  const existingIdx = cart.findIndex(item => item.id === pkgId && item.billingText === billingText);

  if (existingIdx > -1) {
    cart[existingIdx].qty += 1;
  } else {
    cart.push({
      id: pkg.id,
      title: pkg.title,
      category: pkg.category,
      badge: pkg.badge,
      price: price,
      billingText: billingText,
      qty: 1
    });
  }

  saveCartToStorage();
  openCartDrawer();
  showToast(`"${pkg.title}" sepete eklendi!`);

  // Multi-Channel Tracking: AddToCart
  if (window.trackConversionEvent) {
    window.trackConversionEvent('AddToCart', {
      content_name: pkg.title,
      content_ids: [pkg.id],
      content_type: 'product',
      value: price,
      currency: 'TRY'
    });
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCartToStorage();
}

function clearCart() {
  cart = [];
  appliedDiscountPercent = 0;
  saveCartToStorage();
}

/* -------------------------------------------------------------
 * 6. UI: Cart Drawer & Rendering
 * ------------------------------------------------------------- */
function initCartDrawer() {
  const cartBtn = document.getElementById('cart-open-btn');
  const cartMobileBtn = document.getElementById('cart-mobile-btn');
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const closeBtn = document.getElementById('cart-close-btn');

  if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);
  if (cartMobileBtn) cartMobileBtn.addEventListener('click', openCartDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
  if (backdrop) backdrop.addEventListener('click', closeCartDrawer);

  const promoBtn = document.getElementById('apply-promo-btn');
  if (promoBtn) {
    promoBtn.addEventListener('click', applyPromoCode);
  }
}

function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (drawer && backdrop) {
    renderCartItems();
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.classList.add('overflow-hidden');
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (drawer && backdrop) {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.classList.remove('overflow-hidden');
  }
}

function updateCartBadge() {
  const count = cart.reduce((acc, item) => acc + item.qty, 0);
  const badges = document.querySelectorAll('.cart-count-badge');
  badges.forEach(b => {
    b.textContent = count;
    b.classList.toggle('hidden', count === 0);
  });
}

function renderCartItems() {
  const container = document.getElementById('cart-items-list');
  const emptyState = document.getElementById('cart-empty-state');
  const footer = document.getElementById('cart-drawer-footer');
  const subtotalEl = document.getElementById('cart-subtotal');
  const vatEl = document.getElementById('cart-vat');
  const discountEl = document.getElementById('cart-discount-row');
  const discountValEl = document.getElementById('cart-discount-val');
  const totalEl = document.getElementById('cart-total');
  const waDirectBtn = document.getElementById('cart-wa-checkout-btn');

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    if (footer) footer.classList.add('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');
  if (footer) footer.classList.remove('hidden');

  container.innerHTML = cart.map((item, index) => `
    <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 relative group">
      <div class="flex items-start justify-between gap-3">
        <div>
          <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
            ${item.category}
          </span>
          <h4 class="text-xs font-bold text-white mt-1.5 leading-snug font-heading">${item.title}</h4>
          <span class="text-[11px] text-slate-400 font-mono block mt-0.5">${item.billingText}</span>
        </div>
        <button onclick="removeFromCart(${index})" class="text-slate-500 hover:text-rose-400 p-1" title="Kaldır">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="flex items-center justify-between pt-2 border-t border-slate-800 text-xs font-mono">
        <span class="text-slate-400">Adet: <strong class="text-slate-200">${item.qty}</strong></span>
        <span class="text-sky-400 font-bold">${(item.price * item.qty).toLocaleString('tr-TR')} ₺</span>
      </div>
    </div>
  `).join('');

  // Calculations
  const rawSubtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discountAmount = 0;

  if (appliedDiscountPercent > 0) {
    discountAmount = (rawSubtotal * appliedDiscountPercent) / 100;
    if (discountEl) discountEl.classList.remove('hidden');
    if (discountValEl) discountValEl.textContent = `-${discountAmount.toLocaleString('tr-TR')} ₺ (%${appliedDiscountPercent})`;
  } else {
    if (discountEl) discountEl.classList.add('hidden');
  }

  const subtotalAfterDiscount = rawSubtotal - discountAmount;
  const vat = subtotalAfterDiscount * 0.20; // %20 KDV
  const grandTotal = subtotalAfterDiscount + vat;

  if (subtotalEl) subtotalEl.textContent = `${subtotalAfterDiscount.toLocaleString('tr-TR')} ₺`;
  if (vatEl) vatEl.textContent = `${vat.toLocaleString('tr-TR')} ₺`;
  if (totalEl) totalEl.textContent = `${Math.round(grandTotal).toLocaleString('tr-TR')} ₺`;

  // WhatsApp link
  if (waDirectBtn) {
    const itemsSummary = cart.map(i => `• ${i.title} (${i.qty} adet) - ${i.billingText}: ${(i.price * i.qty).toLocaleString('tr-TR')} ₺`).join('\n');
    const waText = encodeURIComponent(
      `Merhaba Entegre Shop,\nSepetimdeki paketleri satın almak ve danışmanlık sürecini başlatmak istiyorum:\n\n${itemsSummary}\n\nToplam Tutar (KDV Dahil): ${Math.round(grandTotal).toLocaleString('tr-TR')} ₺\nBilgi rica ederim.`
    );
    waDirectBtn.href = `https://wa.me/905000000000?text=${waText}`;
  }
}

function applyPromoCode() {
  const input = document.getElementById('promo-code-input');
  const msg = document.getElementById('promo-msg');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (code === 'ENTEGRE10' || code === 'MEDUSA10' || code === 'QUKA10') {
    appliedDiscountPercent = 10;
    if (msg) {
      msg.textContent = '🎉 %10 Entegre Hoş Geldin İndirimi Uygulandı!';
      msg.className = 'text-xs font-mono text-emerald-400 mt-1 block';
    }
  } else if (code === '') {
    appliedDiscountPercent = 0;
    if (msg) msg.className = 'hidden';
  } else {
    appliedDiscountPercent = 0;
    if (msg) {
      msg.textContent = 'Geçersiz indirim kodu.';
      msg.className = 'text-xs font-mono text-rose-400 mt-1 block';
    }
  }
  renderCartItems();
}

/* -------------------------------------------------------------
 * 7. Buttons: Ücretsiz Demo / Reklam Analizi Modalı & WhatsApp
 * ------------------------------------------------------------- */
function getLiveWhatsAppNumber() {
  let raw = String(window.__esSiteWhatsapp || '').replace(/\D/g, '');
  if (!raw) {
    const telEl = document.querySelector('a[href^="tel:"]');
    if (telEl) raw = String(telEl.getAttribute('href') || '').replace(/\D/g, '');
  }
  if (!raw) raw = String(window.__esSitePhone || '905323370081').replace(/\D/g, '');
  if (raw.startsWith('0')) return '9' + raw;
  if (raw.startsWith('90')) return raw;
  return '90' + raw;
}

let __activeDemoPkgId = null;

function openDemoRequestForPackage(pkgId) {
  const pkg = PACKAGES_CATALOG[pkgId] || null;
  __activeDemoPkgId = pkgId || null;
  const modal = document.getElementById('demo-request-modal');
  if (!modal) {
    const formEl = document.getElementById('ucretsiz-analiz');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const isAds = pkg && pkg.category === 'Dijital Reklam';
  const badgeEl = document.getElementById('demo-modal-badge');
  const titleEl = document.getElementById('demo-modal-title');
  const pkgLabelEl = document.getElementById('demo-modal-pkg-label');
  const interestEl = document.getElementById('demo-modal-interest');
  const notesEl = document.getElementById('demo-modal-notes');
  const formEl = document.getElementById('demo-modal-form');
  const successEl = document.getElementById('demo-modal-success');
  const errEl = document.getElementById('demo-modal-error');

  const pkgPriceVal = pkg ? (pkg.monthlyPrice || pkg.oneTimePrice || pkg.price || 0) : 0;
  if (badgeEl) badgeEl.textContent = isAds ? 'Ücretsiz Reklam & Hesap Analizi' : 'Ücretsiz Demo & Teklif Talebi';
  if (titleEl) titleEl.textContent = isAds ? 'Ücretsiz Reklam Analizi Al' : 'Ücretsiz Demo Talebi';
  if (pkgLabelEl) {
    const formattedP = pkgPriceVal ? (Number(pkgPriceVal).toLocaleString('tr-TR') + ' ₺') : '';
    pkgLabelEl.textContent = pkg
      ? `Seçilen Hizmet: ${pkg.title}${formattedP ? ` (${formattedP}${isAds ? ' / Ay' : ''} + KDV)` : ''}`
      : 'Ücretsiz ön görüşme, canlı demo ve yazılı fiyat teklifi';
  }
  if (interestEl) interestEl.value = pkg ? pkg.title : 'Ücretsiz Demo Talebi';
  if (notesEl) {
    notesEl.value = pkg
      ? (isAds ? `Ücretsiz reklam analizi ve strateji görüşmesi talebi: ${pkg.title}` : `Ücretsiz demo ve kurulum bilgi talebi: ${pkg.title}`)
      : '';
  }
  if (formEl) formEl.classList.remove('hidden');
  if (successEl) successEl.classList.add('hidden');
  if (errEl) errEl.classList.add('hidden');

  modal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');
  setTimeout(() => {
    (document.getElementById('demo-modal-name') || document.getElementById('demo-modal-phone'))?.focus();
  }, 150);
}

function closeDemoRequestModal() {
  const modal = document.getElementById('demo-request-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.classList.remove('overflow-hidden');
}

function openWhatsAppForPackage(pkgId) {
  const pkg = PACKAGES_CATALOG[pkgId] || null;
  const waNum = getLiveWhatsAppNumber();
  const isAds = pkg && pkg.category === 'Dijital Reklam';
  const msg = pkg
    ? (isAds
      ? `Merhaba, EntegreShop "${pkg.title}" hizmeti hakkında ücretsiz reklam analizi ve bilgi almak istiyorum.`
      : `Merhaba, EntegreShop "${pkg.title}" paketi hakkında bilgi ve ücretsiz demo talep ediyorum.`)
    : 'Merhaba, EntegreShop e-ticaret ve dijital reklam paketleri hakkında bilgi almak istiyorum.';
  if (typeof window.trackConversionEvent === 'function') {
    window.trackConversionEvent('Contact', { content_name: pkg ? pkg.title : 'WhatsApp Bilgi Al' });
  }
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

function initDemoRequestModal() {
  const modal = document.getElementById('demo-request-modal');
  if (!modal || modal.dataset.bound === '1') return;
  modal.dataset.bound = '1';

  const closeBtn = document.getElementById('demo-modal-close');
  const backdrop = document.getElementById('demo-modal-backdrop');
  const doneBtn = document.getElementById('demo-modal-done-btn');
  const waBtn = document.getElementById('demo-modal-wa-btn');
  const successWaBtn = document.getElementById('demo-modal-success-wa');
  const form = document.getElementById('demo-modal-form');
  const submitBtn = document.getElementById('demo-modal-submit');
  const errEl = document.getElementById('demo-modal-error');
  const successEl = document.getElementById('demo-modal-success');

  if (closeBtn) closeBtn.addEventListener('click', closeDemoRequestModal);
  if (backdrop) backdrop.addEventListener('click', closeDemoRequestModal);
  if (doneBtn) doneBtn.addEventListener('click', closeDemoRequestModal);
  if (waBtn) waBtn.addEventListener('click', () => openWhatsAppForPackage(__activeDemoPkgId));
  if (successWaBtn) successWaBtn.addEventListener('click', () => openWhatsAppForPackage(__activeDemoPkgId));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeDemoRequestModal();
  });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (errEl) errEl.classList.add('hidden');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Gönderiliyor...';
      }
      const fd = new FormData(form);
      const payload = {
        name: String(fd.get('name') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        company: String(fd.get('company') || '').trim(),
        website: String(fd.get('website') || '').trim(),
        interest: String(fd.get('interest') || 'Ücretsiz Demo Talebi').trim(),
        budget: String(fd.get('notes') || '').trim()
      };
      try {
        const res = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Talep gönderilirken bir hata oluştu.');
        }
        if (typeof window.trackConversionEvent === 'function') {
          window.trackConversionEvent('Lead', { content_name: payload.interest });
        }
        form.classList.add('hidden');
        if (successEl) successEl.classList.remove('hidden');
        form.reset();
      } catch (err) {
        if (errEl) {
          errEl.textContent = err.message || 'Bağlantı hatası oluştu. WhatsApp üzerinden doğrudan ulaşabilirsiniz.';
          errEl.classList.remove('hidden');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Talebi Gönder →';
        }
      }
    });
  }
}

window.openDemoRequestForPackage = openDemoRequestForPackage;
window.openWhatsAppForPackage = openWhatsAppForPackage;

let __pkgDelegationBound = false;
function bindPackageButtonDelegation() {
  if (__pkgDelegationBound) return;
  __pkgDelegationBound = true;
  document.addEventListener('click', (e) => {
    const demoBtn = e.target.closest('.btn-add-to-cart');
    if (demoBtn) {
      e.preventDefault();
      openDemoRequestForPackage(demoBtn.getAttribute('data-pkg'));
      return;
    }
    const waBtn = e.target.closest('.btn-direct-buy');
    if (waBtn) {
      e.preventDefault();
      openWhatsAppForPackage(waBtn.getAttribute('data-pkg'));
    }
  });
}

function initAddToCartButtons() {
  initDemoRequestModal();
  bindPackageButtonDelegation();
}

function initDirectBuyButtons() {
  bindPackageButtonDelegation();
}

/* -------------------------------------------------------------
 * 8. Checkout Modal & Order Submission
 * ------------------------------------------------------------- */
function initCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  const openBtn = document.getElementById('cart-proceed-checkout-btn');
  const closeBtn = document.getElementById('checkout-modal-close');
  const backdrop = document.getElementById('checkout-modal-backdrop');
  const form = document.getElementById('checkout-order-form');
  const successBox = document.getElementById('checkout-success-box');
  const orderRefEl = document.getElementById('checkout-order-ref');
  const waCompleteBtn = document.getElementById('checkout-wa-complete-btn');

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      closeCartDrawer();
      openCheckoutModal();
    });
  }

  function openCheckoutModal() {
    if (!modal) return;
    modal.classList.add('active');
    document.body.classList.add('overflow-hidden');
    updateCheckoutSummary();
  }

  function closeCheckoutModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.classList.remove('overflow-hidden');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeCheckoutModal);
  if (backdrop) backdrop.addEventListener('click', closeCheckoutModal);

  window.openCheckoutModal = openCheckoutModal;

  const frameBackBtn = document.getElementById('paytr-frame-back-btn');
  if (frameBackBtn) {
    frameBackBtn.addEventListener('click', () => {
      document.getElementById('checkout-paytr-frame-box')?.classList.add('hidden');
      form.classList.remove('hidden');
    });
  }

  // Payment method radio style updater
  const methodRadios = document.querySelectorAll('input[name="orderPaymentMethod"]');
  methodRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.payment-method-label').forEach(label => {
        label.classList.remove('border-emerald-500/80', 'border-emerald-400');
        label.classList.add('border-slate-800');
      });
      const activeLabel = radio.closest('.payment-method-label');
      if (activeLabel) {
        activeLabel.classList.remove('border-slate-800');
        activeLabel.classList.add('border-emerald-500/80');
      }
      const submitText = document.querySelector('#checkout-submit-btn span');
      if (submitText) {
        submitText.textContent = radio.value === 'paytr' 
          ? 'Siparişi Onayla & Güvenli Ödemeye Geç' 
          : 'Siparişi Onayla & WhatsApp ile Başla';
      }
    });
  });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('order-name')?.value.trim();
      const company = document.getElementById('order-company')?.value.trim();
      const phone = document.getElementById('order-phone')?.value.trim();
      const email = document.getElementById('order-email')?.value.trim();
      const taxId = document.getElementById('order-tax')?.value.trim() || 'Belirtilmedi';
      const address = document.getElementById('order-address')?.value.trim() || 'Belirtilmedi';
      const notes = document.getElementById('order-notes')?.value.trim() || '';
      const paymentMethod = document.querySelector('input[name="orderPaymentMethod"]:checked')?.value || 'paytr';

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>İşlem Hazırlanıyor...</span>`;
      }

      const rawSubtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
      const discount = (rawSubtotal * appliedDiscountPercent) / 100;
      const subtotalAfterDiscount = rawSubtotal - discount;
      const grandTotal = Math.round(subtotalAfterDiscount * 1.20);

      let orderNumber = 'ENT-ORD-' + Math.floor(100000 + Math.random() * 900000);

      // PAYTR TOKEN CHECKOUT FLOW
      if (paymentMethod === 'paytr') {
        try {
          if (submitBtn) submitBtn.innerHTML = `<span>PayTR 3D Secure Başlatılıyor...</span>`;
          const paytrRes = await fetch('/api/paytr/create-token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: orderNumber,
              customer: { name, company, phone, email, taxId, address, notes },
              items: cart,
              total: grandTotal
            })
          });
          const paytrData = await paytrRes.json();
          if (paytrData.success && paytrData.iframeUrl) {
            // Save pending order record in backend
            fetch('/api/cart/checkout', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                customer: { name, company, phone, email, taxId, address, notes },
                items: cart,
                discountPercent: appliedDiscountPercent,
                total: grandTotal,
                orderId: paytrData.orderId,
                paymentStatus: 'PayTR 3D Secure Bekleniyor'
              })
            }).catch(() => {});

            // Multi-channel tracking
            if (window.trackConversionEvent) {
              window.trackConversionEvent('InitiateCheckout', {
                order_id: paytrData.orderId,
                value: grandTotal,
                currency: 'TRY',
                num_items: cart.length
              }, { email, phone, name });
            }

            // Display PayTR secure iFrame
            form.classList.add('hidden');
            const frameBox = document.getElementById('checkout-paytr-frame-box');
            const frameWrapper = document.getElementById('paytr-iframe-wrapper');
            if (frameBox && frameWrapper) {
              frameWrapper.innerHTML = `<iframe src="${paytrData.iframeUrl}" id="paytriframe" frameborder="0" scrolling="no" style="width: 100%; min-height: 580px; border: 0;"></iframe>`;
              frameBox.classList.remove('hidden');
            }
            clearCart();
            return;
          } else {
            console.warn('PayTR token fallback:', paytrData.error);
            alert('Bilgi: ' + (paytrData.error || 'Sanal POS bilgileri tamamlanmadığı için siparişiniz oluşturularak danışman hattına yönlendiriliyorsunuz.'));
          }
        } catch (err) {
          console.warn('PayTR request fallback:', err);
        }
      }

      // STANDARD ORDER / WHATSAPP FALLBACK FLOW
      try {
        const res = await fetch('/api/cart/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer: { name, company, phone, email, taxId, address, notes },
            items: cart,
            discountPercent: appliedDiscountPercent,
            total: grandTotal
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.orderId) orderNumber = data.orderId;
        }
      } catch (err) {
        console.warn('API fallback active:', err);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Siparişi Onayla & Güvenli Ödemeye Geç</span>`;
        }
      }

      if (orderRefEl) orderRefEl.textContent = orderNumber;

      // Multi-Channel Tracking: Purchase
      if (window.trackConversionEvent) {
        window.trackConversionEvent('Purchase', {
          order_id: orderNumber,
          value: grandTotal,
          currency: 'TRY',
          num_items: cart.length,
          contents: cart.map(i => ({ id: i.id, name: i.title, quantity: i.qty, item_price: i.price }))
        }, {
          email: email,
          phone: phone,
          name: name
        });
      }

      if (waCompleteBtn) {
        const waText = encodeURIComponent(
          `Merhaba Entegre Shop,\n${orderNumber} numaralı siparişimi oluşturdum.\nFirma/Yetkili: ${name} (${company || '-'})\nTel: ${phone}\nTutar: ${grandTotal.toLocaleString('tr-TR')} ₺\nÖdeme ve başlangıç adımları için iletişime geçmenizi rica ederim.`
        );
        waCompleteBtn.href = `https://wa.me/905000000000?text=${waText}`;
      }

      form.classList.add('hidden');
      if (successBox) successBox.classList.remove('hidden');
      clearCart();
    });
  }
}

function updateCheckoutSummary() {
  const listEl = document.getElementById('checkout-items-summary');
  const totalEl = document.getElementById('checkout-grand-total');
  if (!listEl) return;

  const rawSubtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discount = (rawSubtotal * appliedDiscountPercent) / 100;
  const grandTotal = Math.round((rawSubtotal - discount) * 1.20);

  listEl.innerHTML = cart.map(item => `
    <div class="flex justify-between items-center text-xs py-1 border-b border-slate-800 font-mono">
      <span class="text-slate-300 truncate max-w-[240px]">${item.title} (x${item.qty})</span>
      <span class="text-sky-400 font-bold">${(item.price * item.qty).toLocaleString('tr-TR')} ₺</span>
    </div>
  `).join('');

  if (totalEl) totalEl.textContent = `${grandTotal.toLocaleString('tr-TR')} ₺ (KDV Dahil)`;
}

/* -------------------------------------------------------------
 * 9. Lead / Callback Form
 * ------------------------------------------------------------- */
function initLeadForm() {
  const form = document.getElementById('lead-analysis-form');
  const successBox = document.getElementById('lead-success-box');
  const resetBtn = document.getElementById('lead-reset-btn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('lead-name')?.value.trim();
    const company = document.getElementById('lead-company')?.value.trim();
    const phone = document.getElementById('lead-phone')?.value.trim();
    const website = document.getElementById('lead-website')?.value.trim() || 'Yok';
    const budget = document.getElementById('lead-budget')?.value;
    const interest = document.getElementById('lead-interest')?.value;

    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;

    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, company, phone, website, budget, interest })
      });

      // Multi-Channel Tracking: Lead
      if (window.trackConversionEvent) {
        window.trackConversionEvent('Lead', {
          content_name: interest || 'Ücretsiz Büyüme Analizi',
          currency: 'TRY',
          value: 500
        }, {
          phone: phone,
          name: name,
          company: company
        });
      }
    } catch (e) {}

    form.classList.add('hidden');
    if (successBox) successBox.classList.remove('hidden');
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.classList.remove('hidden');
      if (successBox) successBox.classList.add('hidden');
    });
  }
}

function initCallbackTriggers() {
  const callbackBtns = document.querySelectorAll('.btn-trigger-callback');
  callbackBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const formEl = document.getElementById('ucretsiz-analiz');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          document.getElementById('lead-phone')?.focus();
        }, 500);
      }
    });
  });
}

/* -------------------------------------------------------------
 * 10. Toast Notification Helper
 * ------------------------------------------------------------- */
function showToast(text) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'fixed bottom-6 left-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 border border-blue-500/50 text-white text-xs font-mono shadow-2xl backdrop-blur-xl flex items-center gap-2 transform translate-y-20 opacity-0 transition-all duration-300';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
    <span>${text}</span>
  `;
  toast.classList.remove('translate-y-20', 'opacity-0');

  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 2800);
}

/* -------------------------------------------------------------
 * 10B. Cookie Consent Panel & Google Consent Mode v2 Update
 * ------------------------------------------------------------- */
window.esUpdateCookieConsent = function(choice) {
  const status = choice === 'granted' ? 'granted' : 'denied';
  try { localStorage.setItem('es_cookie_consent', status); } catch (e) {}
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      ad_storage: status,
      analytics_storage: status,
      ad_user_data: status,
      ad_personalization: status
    });
  }
  const banner = document.getElementById('es-cookie-banner');
  if (banner) banner.classList.add('hidden');
};

window.openCookiePreferences = function() {
  const banner = document.getElementById('es-cookie-banner');
  if (banner) banner.classList.remove('hidden');
};

document.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = localStorage.getItem('es_cookie_consent');
    if (!saved) {
      const banner = document.getElementById('es-cookie-banner');
      if (banner) banner.classList.remove('hidden');
    }
  } catch (e) {}
  initSiteDisplaySettings();
});

async function initSiteDisplaySettings() {
  try {
    const res = await fetch('/api/settings/site');
    if (!res.ok) return;
    const data = await res.json();
    if (!data.success) return;

    const s = data.settings || {};
    const pay = data.paymentAvailability || {};
    if (s.whatsapp) window.__esSiteWhatsapp = String(s.whatsapp).replace(/\D/g, '');

    // 1. Dynamic Phone & Email across header, mobile drawer, and footer
    if (s.phone) {
      const cleanTel = String(s.phone).replace(/[^0-9+]/g, '');
      document.querySelectorAll('a[href^="tel:"]').forEach(a => {
        a.setAttribute('href', 'tel:' + cleanTel);
        if (a.title && a.title.includes('Müşteri Hizmetleri')) a.title = 'Müşteri Hizmetleri: ' + s.phone;
        const innerSpan = a.querySelector('span');
        if (innerSpan) innerSpan.textContent = s.phone;
        else a.textContent = a.textContent.includes('📞') ? ('📞 ' + s.phone) : s.phone;
      });
    }
    if (s.email) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
        a.setAttribute('href', 'mailto:' + s.email);
        a.textContent = s.email;
      });
    }

    // 2. Active / Passive Toggles for Reference Logo Marquee (Image 2) & Showcase Section (Image 3)
    const marqueeSec = document.getElementById('references-marquee-section');
    const showcaseSec = document.getElementById('references-showcase-section');
    const mainRefSec = document.getElementById('referanslar');
    const showMarquee = s.showLogoMarquee !== false;
    const showShowcase = s.showShowcaseSection !== false;
    if (marqueeSec) marqueeSec.classList.toggle('hidden', !showMarquee);
    if (showcaseSec) showcaseSec.classList.toggle('hidden', !showShowcase);
    if (mainRefSec && !showMarquee && !showShowcase) {
      mainRefSec.classList.add('hidden');
    }

    // 3. Active / Passive Toggles for PayTR & Havale/EFT Payment Methods
    const paytrLbl = document.getElementById('checkout-method-paytr');
    const bankLbl = document.getElementById('checkout-method-bank');
    const paytrOn = pay.paytrEnabled !== false;
    const bankOn = pay.bankTransferEnabled !== false;
    if (paytrLbl) paytrLbl.classList.toggle('hidden', !paytrOn);
    if (bankLbl) bankLbl.classList.toggle('hidden', !bankOn);

    if (!paytrOn && bankOn) {
      const bankRadio = bankLbl?.querySelector('input[type="radio"]');
      if (bankRadio) {
        bankRadio.checked = true;
        bankRadio.dispatchEvent(new Event('change'));
      }
    } else if (paytrOn && !bankOn) {
      const paytrRadio = paytrLbl?.querySelector('input[type="radio"]');
      if (paytrRadio) {
        paytrRadio.checked = true;
        paytrRadio.dispatchEvent(new Event('change'));
      }
    }
  } catch (e) {}
}

/* -------------------------------------------------------------
 * 11. Multi-Channel Tracking Engine (Meta CAPI, GA4, GTM, TikTok)
 * ------------------------------------------------------------- */
let activeTrackingSettings = null;

async function initTracking() {
  try {
    const res = await fetch('/api/settings/tracking');
    const data = await res.json();
    if (!data.success || !data.settings) return;

    activeTrackingSettings = data.settings;
    const { meta, google, tiktok, customScripts } = activeTrackingSettings;

    // 1. Google Tag Manager (GTM) — skip if already injected via SSR
    if (google?.enabled && google?.gtmId && !document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) {
      const gtmScript = document.createElement('script');
      gtmScript.innerHTML = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','${google.gtmId}');`;
      document.head.appendChild(gtmScript);

      const noscript = document.createElement('noscript');
      noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${google.gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
      document.body.insertBefore(noscript, document.body.firstChild);
    }

    // 2. Google Analytics 4 (GA4) & Ads — skip if already injected via SSR
    if (google?.enabled && google?.ga4Id && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const gaScript = document.createElement('script');
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${google.ga4Id}`;
      document.head.appendChild(gaScript);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function() { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', google.ga4Id);

      if (google.adsConversionId) {
        window.gtag('config', google.adsConversionId);
      }
    }

    // 3. Meta (Facebook & Instagram) Pixel — skip if already initialized via SSR
    if (meta?.enabled && meta?.pixelId && typeof window.fbq !== 'function') {
      !(function(f,b,e,v,n,t,s) {
        if(f.fbq) return;
        n=f.fbq=function() { n.callMethod ? n.callMethod.apply(n,arguments) : n.queue.push(arguments); };
        if(!f._fbq) f._fbq=n;
        n.push=n; n.loaded=!0; n.version='2.0';
        n.queue=[];
        t=b.createElement(e); t.async=!0;
        t.src=v;
        s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

      fbq('init', meta.pixelId);
      fbq('track', 'PageView');
    }

    // 4. TikTok Pixel — skip if already initialized via SSR
    if (tiktok?.enabled && tiktok?.pixelId && !window.ttq) {
      !(function (w, d, t) {
        w.TiktokAnalyticsObject = t;
        var ttq = (w[t] = w[t] || []);
        ttq.methods = [
          "page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"
        ];
        ttq.setAndDefer = function (t, e) {
          t[e] = function () {
            t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
          };
        };
        for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
        ttq.load = function (e, n) {
          var r = "https://analytics.tiktok.com/i18n/pixel/events.js";
          ttq._i = ttq._i || {};
          ttq._i[e] = [];
          ttq._i[e]._u = r;
          ttq._t = ttq._t || {};
          ttq._t[e] = +new Date();
          ttq._o = ttq._o || {};
          ttq._o[e] = n || {};
          var o = document.createElement("script");
          o.type = "text/javascript";
          o.async = !0;
          o.src = r + "?sdkid=" + e + "&lib=" + t;
          var a = document.getElementsByTagName("script")[0];
          a.parentNode.insertBefore(o, a);
        };
        ttq.load(tiktok.pixelId);
        ttq.page();
      })(window, document, "ttq");
    }

    // 5. Custom Scripts Injection
    if (customScripts?.headerScripts) {
      const container = document.createElement('div');
      container.innerHTML = customScripts.headerScripts;
      Array.from(container.querySelectorAll('script')).forEach(oldScript => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
        newScript.appendChild(document.createTextNode(oldScript.innerHTML));
        document.head.appendChild(newScript);
      });
    }

    if (customScripts?.footerScripts) {
      const container = document.createElement('div');
      container.innerHTML = customScripts.footerScripts;
      Array.from(container.querySelectorAll('script')).forEach(oldScript => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
        newScript.appendChild(document.createTextNode(oldScript.innerHTML));
        document.body.appendChild(newScript);
      });
    }

  } catch (err) {
    console.error('Tracking init error:', err);
  }
}

window.trackConversionEvent = function(eventName, eventData = {}, userData = {}) {
  const eventId = 'ent-' + Date.now() + '-' + Math.floor(Math.random() * 10000);

  // 1. Meta Pixel (Browser)
  if (window.fbq) {
    try {
      window.fbq('track', eventName, eventData, { eventID: eventId });
    } catch (e) {}
  }

  // 2. Google Analytics 4 & Ads (Browser)
  if (window.gtag) {
    try {
      window.gtag('event', eventName, eventData);
      if (eventName === 'Purchase' && activeTrackingSettings?.google?.adsConversionId && activeTrackingSettings?.google?.adsConversionLabel) {
        window.gtag('event', 'conversion', {
          send_to: `${activeTrackingSettings.google.adsConversionId}/${activeTrackingSettings.google.adsConversionLabel}`,
          value: eventData.value || 0,
          currency: eventData.currency || 'TRY',
          transaction_id: eventData.order_id || eventId
        });
      }
    } catch (e) {}
  }

  // 3. Google Tag Manager DataLayer
  if (window.dataLayer) {
    try {
      window.dataLayer.push({
        event: eventName,
        eventId: eventId,
        ...eventData
      });
    } catch (e) {}
  }

  // 4. TikTok Pixel (Browser)
  if (window.ttq) {
    try {
      window.ttq.track(eventName, eventData, { event_id: eventId });
    } catch (e) {}
  }

  // 5. Server-Side Conversions API (Meta CAPI & TikTok Server Dispatch)
  try {
    fetch('/api/tracking/capi-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventName: eventName,
        eventId: eventId,
        eventSourceUrl: window.location.href,
        userData: userData,
        customData: eventData
      })
    }).catch(() => {});
  } catch (e) {}
};

/* -------------------------------------------------------------
 * 12. Shopify-Style Infinite Marquee + ikas-Style Categorized Showcase
 * ------------------------------------------------------------- */
let allReferenceItems = [];
let allReferenceCategories = [];
let activeReferenceCategory = 'all';

async function initReferencesMarquee() {
  const sectionEl = document.getElementById('referanslar');
  const wrapperEl = document.getElementById('references-marquee-wrapper');
  const trackEl = document.getElementById('references-marquee-track');
  const titleEl = document.getElementById('references-title');
  const subtitleEl = document.getElementById('references-subtitle');
  const pillsEl = document.getElementById('references-category-pills');
  const gridEl = document.getElementById('references-showcase-grid');

  if (!sectionEl) return;

  try {
    const res = await fetch('/api/references');
    if (!res.ok) return;
    const data = await res.json();
    if (!data.success) return;

    const settings = data.settings || {};
    const items = (data.items || []).filter(item => item.active !== false);
    allReferenceItems = items;
    allReferenceCategories = Array.isArray(data.categories) ? data.categories : [];

    if (settings.enabled === false || items.length === 0) {
      sectionEl.classList.add('hidden');
      return;
    }
    sectionEl.classList.remove('hidden');

    if (titleEl && settings.title) titleEl.textContent = settings.title;
    if (subtitleEl && settings.subtitle) subtitleEl.textContent = settings.subtitle;

    // 1. Render Shopify Marquee Band
    if (wrapperEl && trackEl) {
      const speed = Number(settings.speed) || 32;
      trackEl.style.setProperty('--marquee-duration', `${speed}s`);

      if (settings.pauseOnHover !== false) wrapperEl.classList.add('pause-on-hover');
      else wrapperEl.classList.remove('pause-on-hover');

      if (settings.grayscaleEffect !== false) wrapperEl.classList.add('grayscale-mode');
      else wrapperEl.classList.remove('grayscale-mode');

      const showBadges = settings.showBadges !== false;
      let baseList = [...items];
      while (baseList.length < 8) {
        baseList = baseList.concat(items);
      }
      const loopItems = [...baseList, ...baseList];

      trackEl.innerHTML = loopItems.map(item => {
        const safeName = (item.name || 'Marka').replace(/"/g, '&quot;');
        const badgeHtml = (showBadges && item.badge)
          ? `<span class="shopify-logo-badge">${item.badge}</span>`
          : '';
        const imgHtml = item.logoUrl
          ? `<img src="${item.logoUrl}" alt="${safeName}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
             <span style="display:none;" class="font-heading font-extrabold text-sm text-slate-800 tracking-wider">${safeName}</span>`
          : `<span class="font-heading font-extrabold text-sm text-slate-800 tracking-wider">${safeName}</span>`;

        if (item.website && item.website.trim() !== '') {
          return `<a href="${item.website}" target="_blank" rel="noopener noreferrer" class="shopify-logo-item" title="${safeName}">
            ${imgHtml}
            ${badgeHtml}
          </a>`;
        }
        return `<div class="shopify-logo-item" title="${safeName}">
          ${imgHtml}
          ${badgeHtml}
        </div>`;
      }).join('');
    }

    // 2. Render ikas-Style Category Filter Pills
    if (pillsEl) {
      const pillsHtml = [
        `<button type="button" class="ikas-filter-pill ${activeReferenceCategory === 'all' ? 'active' : ''}" data-category="all">Tümü</button>`,
        ...allReferenceCategories.map(cat => `
          <button type="button" class="ikas-filter-pill ${activeReferenceCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
            <span>${cat.icon || '🏷️'}</span>
            <span>${cat.name}</span>
          </button>
        `)
      ].join('');
      pillsEl.innerHTML = pillsHtml;

      pillsEl.querySelectorAll('.ikas-filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          activeReferenceCategory = btn.getAttribute('data-category') || 'all';
          pillsEl.querySelectorAll('.ikas-filter-pill').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderIkasShowcaseGrid(gridEl);
        });
      });
    }

    // 3. Render ikas-Style 4-Column Screenshot Cards Grid
    if (gridEl) {
      renderIkasShowcaseGrid(gridEl);
    }

    // If URL path is /referanslar, scroll directly to #referanslar
    if (window.location.pathname === '/referanslar') {
      setTimeout(() => {
        sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 250);
    }
  } catch (err) {
    // Keep static fallback if network fails
  }
}

function renderIkasShowcaseGrid(gridEl) {
  if (!gridEl) return;

  const filtered = activeReferenceCategory === 'all'
    ? allReferenceItems
    : allReferenceItems.filter(item => (item.category || 'eticaret') === activeReferenceCategory);

  if (filtered.length === 0) {
    gridEl.innerHTML = `
      <div class="col-span-full py-12 px-6 text-center rounded-2xl border border-dashed border-slate-300 bg-slate-50">
        <p class="text-sm font-semibold text-slate-600">Bu kategoride henüz vitrin referansı bulunmuyor.</p>
        <button type="button" onclick="document.querySelector('.ikas-filter-pill[data-category=all]')?.click()" class="mt-3 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-mono font-bold hover:bg-blue-600 transition-colors">
          Tüm Referansları Göster
        </button>
      </div>
    `;
    return;
  }

  const catMap = {};
  allReferenceCategories.forEach(c => {
    catMap[c.id] = c;
  });

  gridEl.innerHTML = filtered.map(item => {
    const safeName = (item.name || 'Marka').replace(/"/g, '&quot;');
    const catObj = catMap[item.category] || { name: 'E-Ticaret', icon: '🛒' };
    const fallbackShot = item.website
      ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(item.website)}?w=900&h=1100`
      : 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80';
    const bgUrl = item.screenshotUrl || fallbackShot;
    const descText = item.description || `${safeName}, Entegre Shop Altyapısı Sayesinde Dönüşüm Oranlarını Artırdı!`;
    const tag = item.website ? 'a' : 'div';
    const hrefAttr = item.website ? `href="${item.website}" target="_blank" rel="noopener noreferrer"` : '';

    return `
      <${tag} ${hrefAttr} class="ikas-ref-card group">
        <img src="${bgUrl}" alt="${safeName}" loading="lazy" class="ikas-ref-card-bg" onerror="this.src='https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80'">
        <div class="ikas-ref-card-shade"></div>

        <!-- Top Right Visit Pill -->
        <div class="relative z-10 p-4 flex items-center justify-between">
          ${item.badge
            ? `<span class="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold text-emerald-300">${item.badge}</span>`
            : `<span></span>`
          }
          ${item.website
            ? `<span class="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-[10px] font-mono font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">Siteyi İncele ↗</span>`
            : ''
          }
        </div>

        <!-- Center Brand Title (ikas style bold white mark) -->
        <div class="ikas-ref-center-brand">
          ${safeName}
        </div>

        <!-- Bottom Category Pill & Success Story -->
        <div class="relative z-10 p-5 pt-0 space-y-2.5">
          <div>
            <span class="ikas-ref-category-pill">
              <span>${catObj.icon || '🏷️'}</span>
              <span>${catObj.name}</span>
            </span>
          </div>
          <p class="text-white/95 text-[13px] leading-snug line-clamp-3">
            <strong class="font-extrabold text-white">${safeName}</strong> ${descText}
          </p>
        </div>
      </${tag}>
    `;
  }).join('');
}

/* -------------------------------------------------------------
 * 12. Interactive Package Comparison Module (EntegreShop v5.2.1)
 * ------------------------------------------------------------- */
const COMPARISON_CATEGORIES = [
  { id: 'magaza', title: '1. Mağaza Altyapısı, Ürün & Sipariş Yönetimi' },
  { id: 'odeme', title: '2. Ödeme Yöntemleri & 13 Resmi Sanal POS Entegrasyonu (Araçlar › Ödeme Yöntemleri)' },
  { id: 'kargo', title: '3. Kargo & Lojistik Yönetimi — 6 Resmi Kargo Firması (Araçlar › Kargo ve Teslimat)' },
  { id: 'erp', title: '4. Muhasebe, Trendyol E-Fatura & 42 Orijinal ERP Entegrasyonu (Araçlar › Muhasebe / ERP)' },
  { id: 'pazaryeri', title: '5. Pazaryeri Entegrasyonları — 9 Kanal (Pazaryeri)' },
  { id: 'kampanya', title: '6. Kampanya Kurguları (7 Kurgu) & Promosyon Yönetimi (10 Alt Sekme)' },
  { id: 'bildirim', title: '7. E-Posta, SMS, WhatsApp & Mobil Bildirim Otomasyonu (70 Hazır Şablon)' },
  { id: 'tasarim', title: '8. Tasarım Yönetimi (16 Alt Kategori) & Sistem Eklentileri (9 Eklenti)' },
  { id: 'ayarlar', title: '9. Raporlar (5 BI Kategori), Mağaza Ayarları (14 Kategori), B2B Bayi & E-İhracat' }
];

const COMPARISON_FEATURES = [
  // 1. MAĞAZA & ÜRÜN
  { cat: 'magaza', title: 'Ürün, Varyant & Stok Kapasitesi', sub: 'Renk, beden, asorti ve sınırsız varyant kombinasyonu', onepage: '50 Ürün', standart: '2.500 Ürün', profesyonel: '25.000 Ürün', premium: 'Sınırsız Ürün' },
  { cat: 'magaza', title: 'Canlı Ziyaretçi Sayacı & Anlık Sipariş Akışı Dashboard', sub: 'Masaüstü/mobil anlık ziyaretçi ve çember içinde canlı yeni sipariş aksiyonu', onepage: '✓ Dahil', standart: '✓ Dahil', profesyonel: '✓ Dahil', premium: '✓ Dahil' },
  { cat: 'magaza', title: 'Kategori, Marka & Toplu Excel/XML Ürün Yönetimi', sub: 'Toplu fiyat güncelleme, stok eşitleme ve dışa/içe aktarım', onepage: 'Temel', standart: '✓ Excel Aktarım', profesyonel: '✓ Excel + XML', premium: '✓ Sınırsız XML + API' },
  { cat: 'magaza', title: 'Sipariş Yönetimi & Barkodlu Yazdırma Etiketleri', sub: 'Sipariş durumu, kargo fişi ve özel barkodlu paketleme etiketi', onepage: '✓ Dahil', standart: '✓ Dahil', profesyonel: '✓ Dahil', premium: '✓ Dahil' },

  // 2. ÖDEME & 13 SANAL POS
  { cat: 'odeme', title: 'Ödeme Kuruluşları (PayTR, iyzico, Moka United, Param, SiPay)', sub: 'Ertesi gün ödeme, komisyonlu/taksitli hazır ödeme geçitleri', onepage: '✓ 5 Kuruluş Dahil', standart: '✓ 5 Kuruluş Dahil', profesyonel: '✓ 5 Kuruluş Dahil', premium: '✓ 5 Kuruluş Dahil' },
  { cat: 'odeme', title: '8 Banka Sanal POS (Garanti, Akbank, İş Bankası, Yapı Kredi, Ziraat, QNB, Halkbank, VakıfBank)', sub: 'Doğrudan banka sanal POS entegrasyonları ve 3D Secure tahsilat', onepage: '—', standart: '✓ 8 Banka Dahil', profesyonel: '✓ 8 Banka Dahil', premium: '✓ 8 Banka Dahil' },
  { cat: 'odeme', title: 'Taksit Oranları Yönetimi, Havale/EFT & Kapıda Nakit/Kredi Kartı Ödeme', sub: 'Banka bazlı taksit matrisi, IBAN bildirim formu ve kapıda tahsilat', onepage: '✓ Dahil', standart: '✓ Dahil', profesyonel: '✓ Dahil', premium: '✓ Dahil' },

  // 3. KARGO & LOJİSTİK (6 FİRMA)
  { cat: 'kargo', title: '6 Resmi Kargo Firması (Yurtiçi Kargo, Aras Kargo, Kargoist, PTT Kargo, MNG / DHL, Sürat Kargo)', sub: 'Kargo API entegrasyonu ile otomatik takip kodu ve barkod oluşturma', onepage: '✓ Sabit / Limitli', standart: '✓ API + Barkod', profesyonel: '✓ Tam Otomasyon', premium: '✓ Tam Otomasyon' },
  { cat: 'kargo', title: 'Gelişmiş / Basit Kargo Sistemi & Bölgesel Teslimat (Ülke / İl / İlçe)', sub: 'Desi, ağırlık, miktar veya sepet tutarına göre bölgesel kargo ücretlendirme', onepage: 'Basit Kargo', standart: '✓ Gelişmiş Sistem', profesyonel: '✓ Gelişmiş Sistem', premium: '✓ Yurt İçi + Yurt Dışı' },
  { cat: 'kargo', title: 'Ücretsiz Kargo Limiti & Ürünlere / Kategorilere Özel Kargo Ücreti', sub: 'Belirli sepet tutarı üzeri ücretsiz kargo ve ürün bazlı ek lojistik bedeli', onepage: '✓ Ücretsiz Limit', standart: '✓ Dahil', profesyonel: '✓ Dahil', premium: '✓ Dahil' },

  // 4. MUHASEBE, TRENDYOL E-FATURA & 42 ERP
  { cat: 'erp', title: 'Trendyol E-Fatura (Trendyol E-Faturam & E-Arşiv Entegrasyonu)', sub: 'Mevcut seri ön eki (TYA/TYF) ve VKN ayarlarınızla otomatik canlı E-Fatura / E-Arşiv kesimi', onepage: '—', standart: '✓ Dahil (Canlı)', profesyonel: '✓ Dahil (Canlı)', premium: '✓ Dahil (Canlı)' },
  { cat: 'erp', title: 'Bulut Ön Muhasebe & E-Fatura (Paraşüt, BirFatura, BizimHesap, Logo İşbaşı, KolayBi, BenimPOS)', sub: 'Otomatik cari kart, stok ve e-belge senkronizasyonu', onepage: '—', standart: '✓ 6 Entegrasyon', profesyonel: '✓ Tümü Dahil', premium: '✓ Tümü Dahil' },
  { cat: 'erp', title: 'Ticari ERP Paketi (Mikro, Netsis [Logo], Tiger 3 [Logo], Akınsoft, Dia, Eta, Zirve, Vega, Sentez, Netsim, Standart XML)', sub: 'Orijinal logolu çift yönlü stok, fiyat listesi ve sipariş fişi aktarımı', onepage: '—', standart: '—', profesyonel: '✓ 20+ ERP Dahil', premium: '✓ Tümü Dahil' },
  { cat: 'erp', title: 'Kurumsal 42 ERP Tam Paket (Nebim V3, Canias ERP, Workcube, Self ERP, Self B2B, ERP12, Derinsis, YeniYol Oselo, Karpin, Bay.t, Webticari, Korgün, Barsoft, JBI, Flap ERP, Hitit, Pusula, Evobulut, Visera, DaraPlus, Winka, ASB Yazılım, Luca NET, Barkodsis, Opak)', sub: '42 muhasebe ve kurumsal ERP entegrasyonunun tamamına tam erişim', onepage: '—', standart: '—', profesyonel: 'Opsiyonel', premium: '✓ 42 ERP Tamamı Dahil' },
  { cat: 'erp', title: 'Tek Tıkla Ürünleri & Kategorileri Muhasebeye Aktar + E-Fatura Vergi Muafiyetleri', sub: 'Kategori bazlı %0 KDV ve 301 Mal İhracatı vergi muafiyet kodu tanımlama', onepage: '—', standart: '✓ Ürün/Kategori Aktarım', profesyonel: '✓ Aktarım + Muafiyet', premium: '✓ Tam Otomasyon' },

  // 5. PAZARYERİ ENTEGRASYONLARI
  { cat: 'pazaryeri', title: 'Yurtiçi Pazaryerleri (Trendyol, Hepsiburada, N11, ÇiçekSepeti, Pazarama, İdefix)', sub: 'Tek panelden ürün gönderimi, anlık stok/fiyat eşitleme ve sipariş çekme', onepage: '—', standart: 'Opsiyonel', profesyonel: '✓ 6 Pazaryeri Dahil', premium: '✓ 6 Pazaryeri Dahil' },
  { cat: 'pazaryeri', title: 'Global Pazaryerleri (Amazon, Etsy, PTT AVM & Global XML)', sub: 'Yurt dışı pazaryeri mağazalarıyla döviz bazlı entegrasyon', onepage: '—', standart: '—', profesyonel: 'Opsiyonel', premium: '✓ 9 Pazaryeri Tamamı' },

  // 6. KAMPANYALAR (7 KURGU & 10 SEKME)
  { cat: 'kampanya', title: 'Kupon & Klasik İndirim + Sepette İndirim + Hediye Çekleri', sub: 'Yüzde veya tutar bazlı kupon kodları, alt limitsiz/limitli sepet indirimleri', onepage: '✓ Kupon & Sepet', standart: '✓ Dahil', profesyonel: '✓ Dahil', premium: '✓ Dahil' },
  { cat: 'kampanya', title: 'X Al Y Öde (BOGO) & Sipariş Limitleri', sub: '3 Al 2 Öde, 2. ürüne %50 indirim ve minimum/maksimum sipariş kuralları', onepage: '—', standart: '✓ Dahil', profesyonel: '✓ Dahil', premium: '✓ Dahil' },
  { cat: 'kampanya', title: 'Sepete Özel İndirim, Hediye Ürünler, Sepette Fırsat & Dinamik İndirim Otomasyonu', sub: '7 dinamik kampanya kurgusunun tamamı + Hızlı İndirimler, E-Posta & SMS Bültenleri', onepage: '—', standart: '—', profesyonel: '✓ 7 Kurgu Tamamı', premium: '✓ 7 Kurgu Tamamı' },
  { cat: 'kampanya', title: 'Bayi İndirimleri, Affiliate (Satış Ortaklığı & Influencer) & Satış Kotaları', sub: 'Influencer referans linki komisyon takibi, bayi iskonto grupları ve ürün satış kotaları', onepage: '—', standart: '—', profesyonel: '—', premium: '✓ 10 Sekme Tamamı' },

  // 7. BİLDİRİMLER (E-POSTA, SMS, WHATSAPP, MOBİL)
  { cat: 'bildirim', title: 'E-Posta Otomasyonu (Varsayılan, SMTP, Mailjet) & Şablon Editörü', sub: 'Sipariş, üyelik ve kargo aşamalarında otomatik kurumsal e-posta gönderimi', onepage: '✓ Dahil', standart: '✓ Dahil', profesyonel: '✓ Dahil', premium: '✓ Dahil' },
  { cat: 'bildirim', title: 'SMS Otomasyonu (Verimor, Mobildev, Sanal Santral, Netgsm, Self SMS)', sub: 'Başlıklı SMS ile sipariş onayı, kargo takip ve doğrulama kodu gönderimi', onepage: '—', standart: '✓ 5 SMS Servisi', profesyonel: '✓ 5 SMS Servisi', premium: '✓ 5 SMS Servisi' },
  { cat: 'bildirim', title: 'WhatsApp Mesajları (Ultramsg, Qpien, Connexease) & 70 Hazır Bildirim Şablonu', sub: 'Müşteri ve yöneticiye otomatik WhatsApp sipariş, kargo ve sepet kurtarma mesajları', onepage: '—', standart: '35 Şablon', profesyonel: '✓ WhatsApp + 70 Şablon', premium: '✓ WhatsApp + 70 Şablon' },
  { cat: 'bildirim', title: 'Mobil Uygulama Push Bildirimleri', sub: 'Mobil uygulamanızı yükleyen müşterilere anlık kampanya ve sipariş bildirimi', onepage: '—', standart: '—', profesyonel: '—', premium: '✓ Dahil' },

  // 8. TASARIM (16 MODÜL) & EKLENTİLER (9 EKLENTİ)
  { cat: 'tasarim', title: '16 Tasarım Modülü (Temalar, Blok Yönetimi, Menüler, Slaytlar, Bannerlar, Vitrinler, Story Bar, Popup, Sayfalar, Blog, SSS, Yorumlar, Formlar, Dosya Yöneticisi, CSS/JS, Bakım Modu)', sub: 'Kod bilmeden sürükle-bırak vitrin, Instagram hikaye barı ve içerik yönetimi', onepage: 'OnePage Tema', standart: '✓ 16 Modül Tamamı', profesyonel: '✓ 16 Modül Tamamı', premium: '✓ 16 Modül + Özel Tema' },
  { cat: 'tasarim', title: 'Rocket Cache (Tam Sayfa Önbellek), AI SEO Sihirbazı & Google/Meta Dinamik XML Feed', sub: '45ms altı açılış hızı, yapay zeka ürün açıklaması ve otomatik reklam katalog beslemesi', onepage: '—', standart: 'XML Feed', profesyonel: '✓ Rocket Cache + AI SEO', premium: '✓ Rocket Cache + AI SEO' },
  { cat: 'tasarim', title: 'Terk Edilen Sepet Kurtarma, Fotoğraflı Ürün Yorumları, Kurumsal Webmail & 301 Kırık Link', sub: 'Sepetini yarım bırakan müşteriyi otomatik kuponla geri kazanan dönüşüm eklentileri', onepage: 'WhatsApp & 301', standart: '✓ 5 Eklenti', profesyonel: '✓ 8 Eklenti', premium: '✓ 9 Eklenti Tamamı' },

  // 9. RAPORLAR (5 BI), AYARLAR (14 KATEGORİ), B2B & E-İHRACAT
  { cat: 'ayarlar', title: '5 BI Raporlama Kategorisi (Satış, Ürün & Stok, Müşteri & Sepet, Pazaryeri & Kanal, Muhasebe & Vergi)', sub: 'Tarih aralığı filtreli ciro, karlılık, en çok satanlar ve vergi/muhasebe raporları', onepage: 'Temel Satış', standart: 'Satış & Stok', profesyonel: '✓ 5 BI Rapor Tamamı', premium: '✓ 5 BI Rapor + Excel/CSV' },
  { cat: 'ayarlar', title: 'Mağaza Ayarları, 5\'li Logo & AI Favicon, Sözleşmeler, Pazarlama & Doğrulama (Meta CAPI, GA4, TikTok, GTM)', sub: 'Genel, Logo, İletişim, Sipariş, İade, Ürün, Müşteri, Güvenlik ve Bakım Modu ayarları', onepage: '✓ Dahil', standart: '✓ Dahil', profesyonel: '✓ + Server-Side CAPI', premium: '✓ + Server-Side CAPI' },
  { cat: 'ayarlar', title: 'Çoklu Para Birimi (TRY, USD, EUR, GBP) & Çoklu Dil (Global E-İhracat)', sub: 'Ülkeye göre otomatik dil, döviz kuru çevirici ve e-ihracat fatura altyapısı', onepage: '—', standart: '—', profesyonel: 'Opsiyonel', premium: '✓ Dahil (Sıfır Komisyon)' },
  { cat: 'ayarlar', title: 'B2B Bayi Ekosistemi (Bayi Ayarları, Bayi XML, Bayi API, B2B Cari Tahsilat) & Mağaza İçi Hızlı Satış (POS)', sub: 'Bayilere özel fiyat/iskonto, XML/API tedarik paylaşımı ve barkodlu fiziki mağaza POS ekranı', onepage: '—', standart: '—', profesyonel: 'Web Servis API', premium: '✓ B2B + POS Tamamı' },
  { cat: 'ayarlar', title: 'Personel Yetki Grubu Yönetimi, Ücretsiz Sunucu Bakımı & 7/24 Destek', sub: 'Departman bazlı admin yetkilendirme ve Docker/Cloud sunucu yönetimi', onepage: '1 Personel • 1 Ay', standart: '2 Personel • 2 Ay', profesyonel: '5 Personel • 3 Ay', premium: 'Sınırsız Personel • 6 Ay VIP' }
];

let cmpActiveCategory = 'all';
let cmpVisibleCols = { onepage: true, standart: true, profesyonel: true, premium: true };
let cmpActiveNeeds = new Set();

function formatCmpCell(val, isPremium = false) {
  if (val === '—') {
    return '<span class="inline-block text-slate-300 font-mono text-sm">—</span>';
  }
  if (val.startsWith('✓')) {
    const cls = isPremium
      ? 'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 text-white font-bold text-[11px] shadow-2xs'
      : 'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[11px]';
    return `<span class="${cls}">${val}</span>`;
  }
  return `<span class="inline-block font-mono font-semibold text-slate-700 text-[11.5px]">${val}</span>`;
}

function initPackageComparisonModule() {
  const tbody = document.getElementById('cmp-table-tbody');
  if (!tbody) return;
  renderComparisonTableRows();
}

function renderComparisonTableRows() {
  const tbody = document.getElementById('cmp-table-tbody');
  if (!tbody) return;

  const searchInput = document.getElementById('cmp-search-input');
  const diffOnlyCheckbox = document.getElementById('cmp-diff-only');
  const countEl = document.getElementById('cmp-visible-count');

  const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
  const diffOnly = diffOnlyCheckbox ? diffOnlyCheckbox.checked : false;

  let totalShown = 0;
  let html = '';

  COMPARISON_CATEGORIES.forEach(cat => {
    if (cmpActiveCategory !== 'all' && cmpActiveCategory !== cat.id) return;

    const rows = COMPARISON_FEATURES.filter(f => {
      if (f.cat !== cat.id) return false;
      if (diffOnly) {
        const allSame = f.onepage === f.standart && f.standart === f.profesyonel && f.profesyonel === f.premium;
        if (allSame) return false;
      }
      if (query) {
        const hay = `${f.title} ${f.sub} ${f.onepage} ${f.standart} ${f.profesyonel} ${f.premium}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (rows.length === 0) return;

    html += `
      <tr class="bg-slate-100/90 border-y border-slate-200">
        <td colspan="5" class="py-2.5 px-5 font-mono text-[11px] uppercase tracking-wider font-extrabold text-blue-700">
          ${cat.title}
        </td>
      </tr>
    `;

    rows.forEach(r => {
      totalShown++;
      html += `
        <tr class="hover:bg-slate-50/90 transition-colors">
          <td class="py-3.5 px-5">
            <div class="font-bold text-slate-900 text-xs">${r.title}</div>
            <div class="text-[11px] text-slate-500 mt-0.5 leading-snug">${r.sub}</div>
          </td>
          <td data-col="onepage" class="py-3.5 px-4 text-center border-l border-slate-100 ${cmpVisibleCols.onepage ? '' : 'hidden'}">
            ${formatCmpCell(r.onepage, false)}
          </td>
          <td data-col="standart" class="py-3.5 px-4 text-center border-l border-slate-100 ${cmpVisibleCols.standart ? '' : 'hidden'}">
            ${formatCmpCell(r.standart, false)}
          </td>
          <td data-col="profesyonel" class="py-3.5 px-4 text-center border-l border-slate-100 ${cmpVisibleCols.profesyonel ? '' : 'hidden'}">
            ${formatCmpCell(r.profesyonel, false)}
          </td>
          <td data-col="premium" class="py-3.5 px-4 text-center bg-blue-50/40 border-l border-blue-100 ${cmpVisibleCols.premium ? '' : 'hidden'}">
            ${formatCmpCell(r.premium, true)}
          </td>
        </tr>
      `;
    });
  });

  if (totalShown === 0) {
    html = `
      <tr>
        <td colspan="5" class="py-12 px-6 text-center text-slate-500">
          <div class="text-base font-bold text-slate-700 mb-1">Aradığınız kriterlere uygun özellik bulunamadı.</div>
          <div class="text-xs">Farklı bir entegrasyon adı deneyebilir veya filtreleri sıfırlayabilirsiniz.</div>
        </td>
      </tr>
    `;
  }

  tbody.innerHTML = html;

  if (countEl) {
    countEl.textContent = `${totalShown} detaylı modül & özellik karşılaştırılıyor`;
  }

  // Re-bind add-to-cart / direct-buy buttons inside header/footer if needed
  initAddToCartButtons();
  initDirectBuyButtons();
}

window.filterComparisonTable = function() {
  renderComparisonTableRows();
};

window.setComparisonCategory = function(catId, btnEl) {
  cmpActiveCategory = catId;
  document.querySelectorAll('.cmp-cat-btn').forEach(b => {
    b.classList.remove('active', 'bg-blue-600', 'text-white', 'font-bold');
    b.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200', 'font-semibold');
  });
  if (btnEl) {
    btnEl.classList.add('active', 'bg-blue-600', 'text-white', 'font-bold');
    btnEl.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200', 'font-semibold');
  }
  renderComparisonTableRows();
};

window.toggleCompareColumn = function(colKey, isChecked) {
  const activeCount = Object.values(cmpVisibleCols).filter(Boolean).length;
  if (!isChecked && activeCount <= 2) {
    // Keep at least 2 columns for meaningful comparison
    const cb = document.querySelector(`input[data-col-pkg="${colKey}"]`);
    if (cb) cb.checked = true;
    return;
  }
  cmpVisibleCols[colKey] = isChecked;
  document.querySelectorAll(`#cmp-main-table [data-col="${colKey}"]`).forEach(el => {
    if (isChecked) {
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  });
};

window.toggleWizardNeed = function(needKey, btnEl) {
  if (cmpActiveNeeds.has(needKey)) {
    cmpActiveNeeds.delete(needKey);
    btnEl.classList.remove('bg-cyan-400', 'text-slate-950', 'border-cyan-300', 'font-bold');
    btnEl.classList.add('bg-white/10', 'text-slate-200', 'border-white/20');
  } else {
    cmpActiveNeeds.add(needKey);
    btnEl.classList.add('bg-cyan-400', 'text-slate-950', 'border-cyan-300', 'font-bold');
    btnEl.classList.remove('bg-white/10', 'text-slate-200', 'border-white/20');
  }

  const recBox = document.getElementById('cmp-wizard-recommendation');
  const recTitle = document.getElementById('cmp-wizard-rec-title');
  const recBtn = document.getElementById('cmp-wizard-rec-btn');
  if (!recBox || !recTitle || !recBtn) return;

  if (cmpActiveNeeds.size === 0) {
    recBox.classList.add('hidden');
    return;
  }

  recBox.classList.remove('hidden');
  if (cmpActiveNeeds.has('erp42') || cmpActiveNeeds.has('b2b')) {
    recTitle.textContent = '🌟 Premium E-Ticaret Paketi (58.500 ₺)';
    recBtn.setAttribute('data-pkg', 'ecom-premium');
  } else if (cmpActiveNeeds.has('pazaryeri') || cmpActiveNeeds.has('whatsapp')) {
    recTitle.textContent = '🚀 Profesyonel E-Ticaret Paketi (38.500 ₺)';
    recBtn.setAttribute('data-pkg', 'ecom-professional');
  } else {
    recTitle.textContent = '✅ Standart E-Ticaret Paketi (24.500 ₺)';
    recBtn.setAttribute('data-pkg', 'ecom-standard');
  }
};

window.resetPkgComparison = function() {
  cmpActiveCategory = 'all';
  cmpVisibleCols = { onepage: true, standart: true, profesyonel: true, premium: true };
  cmpActiveNeeds.clear();

  const searchInput = document.getElementById('cmp-search-input');
  if (searchInput) searchInput.value = '';

  const diffOnlyCheckbox = document.getElementById('cmp-diff-only');
  if (diffOnlyCheckbox) diffOnlyCheckbox.checked = false;

  document.querySelectorAll('input[data-col-pkg]').forEach(cb => {
    cb.checked = true;
  });
  document.querySelectorAll('#cmp-main-table [data-col]').forEach(el => {
    el.classList.remove('hidden');
  });
  document.querySelectorAll('.cmp-need-pill').forEach(btn => {
    btn.classList.remove('bg-cyan-400', 'text-slate-950', 'border-cyan-300', 'font-bold');
    btn.classList.add('bg-white/10', 'text-slate-200', 'border-white/20');
  });
  const recBox = document.getElementById('cmp-wizard-recommendation');
  if (recBox) recBox.classList.add('hidden');

  const firstCatBtn = document.querySelector('.cmp-cat-btn[data-cmp-cat="all"]');
  window.setComparisonCategory('all', firstCatBtn);
};
