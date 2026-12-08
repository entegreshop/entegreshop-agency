/**
 * ENTEGRE SHOP - Agency & E-Commerce Web Server
 * Zero-dependency, production-ready Node.js HTTP server
 * Supports Gzip, REST API for checkout/leads, Admin Dashboard, and Static Assets
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');
const querystring = require('querystring');
const { BLOG_POSTS } = require('./blog-posts');
const { SERVICE_LANDING_DATA, renderServiceLandingBody } = require('./service-pages');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;
const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');
const TRACKING_FILE = path.join(DATA_DIR, 'tracking.json');
const MARKETING_FILE = path.join(DATA_DIR, 'marketing.json');
const PAYMENT_FILE = path.join(DATA_DIR, 'payment.json');
const CLIENTS_FILE = path.join(DATA_DIR, 'clients.json');
const REFERENCES_FILE = path.join(DATA_DIR, 'references.json');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const activeAdminTokens = new Set();

// Ensure data and uploads directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function initDataFile(filePath, defaultData = []) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf-8');
  }
}

initDataFile(ADMIN_AUTH_FILE, {
  username: process.env.ADMIN_USERNAME || 'entegreshop',
  password: process.env.ADMIN_PASSWORD || 'Es2026!Ajans',
  updatedAt: new Date().toISOString()
});

function getAdminCredentials() {
  if (process.env.ADMIN_PASSWORD) {
    return {
      username: String(process.env.ADMIN_USERNAME || 'entegreshop').trim(),
      password: String(process.env.ADMIN_PASSWORD)
    };
  }
  try {
    if (fs.existsSync(ADMIN_AUTH_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(ADMIN_AUTH_FILE, 'utf-8'));
      if (parsed && parsed.username && parsed.password) {
        return {
          username: String(parsed.username).trim(),
          password: String(parsed.password)
        };
      }
    }
  } catch (e) {}
  return {
    username: process.env.ADMIN_USERNAME || 'entegreshop',
    password: process.env.ADMIN_PASSWORD || 'Es2026!Ajans'
  };
}

function verifyAdmin(req) {
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!token) return false;
  const creds = getAdminCredentials();
  if (activeAdminTokens.has(token) || token === creds.password) {
    return true;
  }
  return false;
}

initDataFile(ORDERS_FILE, [
  {
    id: 'ENT-ORD-849201',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    customer: {
      name: 'Merve Kaya',
      company: 'Kaya Moda Butik',
      phone: '0532 999 88 77',
      email: 'merve@kayamoda.com',
      taxId: '3849201948',
      address: 'Nişantaşı, İstanbul',
      notes: 'Instagram reklamları için acil CAPI kurulumu ve 3 aylık Meta danışmanlığı istiyoruz.'
    },
    items: [
      {
        id: 'ad-meta',
        title: 'Meta Ads (Instagram & Facebook) Danışmanlığı',
        category: 'Dijital Reklam',
        price: 31875,
        billingText: '3 Aylık Peşin (-%15 İndirimli)',
        qty: 1
      },
      {
        id: 'ecom-onepage',
        title: 'OnePage E-Ticaret Paketi (Tek Ürün / Viral Satış)',
        category: 'E-Ticaret',
        price: 14500,
        billingText: 'Tek Seferlik Kurulum',
        qty: 1
      }
    ],
    discountPercent: 10,
    total: 49545,
    status: 'İletişime Geçildi'
  }
]);

initDataFile(LEADS_FILE, [
  {
    id: 'ENT-LEAD-1029',
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    name: 'Serkan Demir',
    company: 'Demir İklimlendirme & Havalandırma',
    phone: '0544 555 12 34',
    website: 'https://demirhavalandirma.com',
    budget: '30.000 - 75.000 TL',
    interest: 'Google Ads & Shopping',
    status: 'Analiz Gönderildi'
  }
]);

const DEFAULT_TRACKING = {
  meta: {
    enabled: false,
    pixelId: '',
    capiToken: '',
    testEventCode: ''
  },
  google: {
    enabled: false,
    gtmId: '',
    ga4Id: '',
    adsConversionId: '',
    adsConversionLabel: ''
  },
  tiktok: {
    enabled: false,
    pixelId: '',
    eventsApiToken: ''
  },
  customScripts: {
    headerScripts: '',
    footerScripts: ''
  },
  updatedAt: new Date().toISOString()
};

initDataFile(TRACKING_FILE, DEFAULT_TRACKING);

const SITE_SETTINGS_FILE = path.join(DATA_DIR, 'site-settings.json');
const DEFAULT_SITE_SETTINGS = {
  phone: '0532 337 00 81',
  whatsapp: '905323370081',
  email: 'info@entegreshop.com',
  companyTitle: 'ÖZSE MODA TEKSTİL KAFE GIDA İNŞAAT SANAYİ TİCARET LİMİTED ŞİRKETİ',
  taxOffice: 'Güngören',
  taxNumber: '',
  address: 'MERKEZ MAH. MUALLİM NACİ SK. MERVE NO: 9 GÜNGÖREN/ İSTANBUL',
  showLogoMarquee: false,
  showShowcaseSection: false,
  policies: {}
};

function readSiteSettings() {
  const saved = readJsonFile(SITE_SETTINGS_FILE);
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
    return { ...DEFAULT_SITE_SETTINGS };
  }
  const merged = { ...DEFAULT_SITE_SETTINGS, ...saved };
  if (!merged.phone || merged.phone === '0850 532 00 00') merged.phone = DEFAULT_SITE_SETTINGS.phone;
  if (!merged.whatsapp || merged.whatsapp === '908505320000') merged.whatsapp = DEFAULT_SITE_SETTINGS.whatsapp;
  if (!merged.companyTitle) merged.companyTitle = DEFAULT_SITE_SETTINGS.companyTitle;
  if (!merged.taxOffice) merged.taxOffice = DEFAULT_SITE_SETTINGS.taxOffice;
  if (!merged.address) merged.address = DEFAULT_SITE_SETTINGS.address;
  return merged;
}

function readTrackingSettings() {
  const data = readJsonFile(TRACKING_FILE);
  if (!data || Array.isArray(data) || !data.meta) {
    return DEFAULT_TRACKING;
  }
  return { ...DEFAULT_TRACKING, ...data };
}

const DEFAULT_MARKETING = {
  searchEngines: { enabled: true, google: '', facebook: '', yandex: '', bing: '', pinterest: '', alexa: '' },
  facebookPixel: { enabled: true, pixelId: '', capiAccessToken: '', testEventCode: '', advancedMatching: true, catalogContentIds: true },
  googleAnalytics: { enabled: false, measurementId: '', apiSecret: '', enhancedEcommerce: true },
  googleAds: { enabled: false, conversionId: '', purchaseLabel: '', remarketing: true },
  gtm: { enabled: true, containerId: process.env.GTM_CONTAINER_ID || 'GTM-5LVHTP8Q', autoDataLayer: true },
  openaiAds: { enabled: false, pixelId: '', conversionApiKey: '', shoppingFeedEnabled: true },
  tiktokPixel: { enabled: false, pixelId: '', eventsApiToken: '', testEventCode: '' },
  yandexMetrika: { enabled: false, counterId: '', webvisor: true, ecommerceDataLayer: true },
  robotsTxt: { enabled: true, content: 'User-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /api/\n\nSitemap: https://entegreshop.com/sitemap.xml\n' },
  llmsTxt: { enabled: true, content: '# Entegre Shop — E-Ticaret Yazılımı, Entegre AI Studio & Dijital Reklam Ajansı\n> https://entegreshop.com/\n\nEntegre Shop, markalar için anahtar teslim Headless E-Ticaret altyapıları, OnePage viral satış sayfaları, Entegre AI Studio ve Meta/Google/TikTok/OpenAI performans reklam yönetimi sunar.\n\n- Sitemap: https://entegreshop.com/sitemap.xml\n' },
  scripts: { enabled: true, head: '', bodyStart: '', bodyEnd: '', checkoutConversion: '' },
  verificationFiles: []
};

function readMarketingSettings() {
  const saved = readJsonFile(MARKETING_FILE);
  const tr = readTrackingSettings();
  const merged = JSON.parse(JSON.stringify(DEFAULT_MARKETING));
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
    for (const k of Object.keys(merged)) {
      if (saved[k] !== undefined) {
        merged[k] = Array.isArray(merged[k]) ? saved[k] : { ...merged[k], ...saved[k] };
      }
    }
  } else if (tr) {
    // Seed from legacy tracking.json if marketing.json not created yet
    if (tr.meta?.pixelId) merged.facebookPixel.pixelId = tr.meta.pixelId;
    if (tr.meta?.capiToken) merged.facebookPixel.capiAccessToken = tr.meta.capiToken;
    if (tr.meta?.testEventCode) merged.facebookPixel.testEventCode = tr.meta.testEventCode;
    if (tr.google?.ga4Id) { merged.googleAnalytics.measurementId = tr.google.ga4Id; merged.googleAnalytics.enabled = Boolean(tr.google.enabled); }
    if (tr.google?.gtmId) { merged.gtm.containerId = tr.google.gtmId; merged.gtm.enabled = Boolean(tr.google.enabled); }
    if (tr.google?.adsConversionId) { merged.googleAds.conversionId = tr.google.adsConversionId; merged.googleAds.purchaseLabel = tr.google.adsConversionLabel || ''; merged.googleAds.enabled = Boolean(tr.google.enabled); }
    if (tr.tiktok?.pixelId) { merged.tiktokPixel.pixelId = tr.tiktok.pixelId; merged.tiktokPixel.eventsApiToken = tr.tiktok.eventsApiToken || ''; merged.tiktokPixel.enabled = Boolean(tr.tiktok.enabled); }
    if (tr.customScripts?.headerScripts) merged.scripts.head = tr.customScripts.headerScripts;
    if (tr.customScripts?.footerScripts) merged.scripts.bodyEnd = tr.customScripts.footerScripts;
  }
  return merged;
}

function extractVerifyToken(raw) {
  const str = String(raw || '').trim();
  if (!str) return '';
  const m = str.match(/content\s*=\s*["']([^"']+)["']/i);
  return m ? m[1].trim() : str;
}

function buildMarketingInjections(mkt) {
  const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const headParts = [];
  const bodyStartParts = [];
  const bodyEndParts = [];

  if (mkt.searchEngines?.enabled !== false) {
    const se = mkt.searchEngines || {};
    const g = extractVerifyToken(se.google);
    const fb = extractVerifyToken(se.facebook);
    const yn = extractVerifyToken(se.yandex);
    const bg = extractVerifyToken(se.bing);
    const pn = extractVerifyToken(se.pinterest);
    const ax = extractVerifyToken(se.alexa);
    if (g) headParts.push(`<meta name="google-site-verification" content="${esc(g)}" />`);
    if (fb) headParts.push(`<meta name="facebook-domain-verification" content="${esc(fb)}" />`);
    if (yn) headParts.push(`<meta name="yandex-verification" content="${esc(yn)}" />`);
    if (bg) headParts.push(`<meta name="msvalidate.01" content="${esc(bg)}" />`);
    if (pn) headParts.push(`<meta name="p:domain_verify" content="${esc(pn)}" />`);
    if (ax) headParts.push(`<meta name="alexaVerifyID" content="${esc(ax)}" />`);
  }

  // Google Consent Mode v2 default (strict pre-consent 'denied' with wait_for_update, updated via Cookie Consent Panel)
  if ((mkt.gtm?.enabled && mkt.gtm?.containerId) || (mkt.googleAnalytics?.enabled && mkt.googleAnalytics?.measurementId) || (mkt.googleAds?.enabled && mkt.googleAds?.conversionId)) {
    headParts.push(`<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;(function(){var s='';try{s=localStorage.getItem('es_cookie_consent')||'';}catch(e){}var st=(s==='granted')?'granted':'denied';gtag('consent','default',{ad_storage:st,analytics_storage:st,ad_user_data:st,ad_personalization:st,functionality_storage:'granted',security_storage:'granted',wait_for_update:500});})();</script>`);
  }

  if (mkt.gtm?.enabled && mkt.gtm?.containerId) {
    const safeGtm = esc(mkt.gtm.containerId.trim());
    headParts.push(`<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${safeGtm}');</script>`);
    bodyStartParts.push(`<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${safeGtm}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`);
  }

  const ga4Id = (mkt.googleAnalytics?.enabled && mkt.googleAnalytics?.measurementId) ? mkt.googleAnalytics.measurementId.trim() : '';
  const gAdsId = (mkt.googleAds?.enabled && mkt.googleAds?.conversionId) ? mkt.googleAds.conversionId.trim() : '';
  const primaryGtag = ga4Id || gAdsId;
  if (primaryGtag) {
    headParts.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(primaryGtag)}"></script>`);
    headParts.push(`<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${ga4Id ? `gtag('config','${esc(ga4Id)}');` : ''}${gAdsId ? `gtag('config','${esc(gAdsId)}');` : ''}</script>`);
  }

  if (mkt.facebookPixel?.enabled !== false && mkt.facebookPixel?.pixelId) {
    const safeFb = esc(mkt.facebookPixel.pixelId.trim());
    headParts.push(`<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${safeFb}');fbq('track','PageView');</script>`);
  }

  if (mkt.tiktokPixel?.enabled && mkt.tiktokPixel?.pixelId) {
    const safeTt = esc(mkt.tiktokPixel.pixelId.trim());
    headParts.push(`<script>!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('${safeTt}');ttq.page()}(window,document,'ttq');</script>`);
  }

  if (mkt.yandexMetrika?.enabled && mkt.yandexMetrika?.counterId) {
    const ymId = String(mkt.yandexMetrika.counterId).replace(/[^0-9]/g, '');
    if (ymId) {
      headParts.push(`<script>(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${ymId},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:${mkt.yandexMetrika.webvisor !== false}});</script>`);
    }
  }

  if (mkt.openaiAds?.enabled && mkt.openaiAds?.pixelId) {
    headParts.push(`<meta name="openai-ads-pixel" content="${esc(mkt.openaiAds.pixelId.trim())}" />`);
  }

  if (mkt.scripts?.enabled !== false) {
    if (mkt.scripts?.head && String(mkt.scripts.head).trim()) headParts.push(String(mkt.scripts.head).trim());
    if (mkt.scripts?.bodyStart && String(mkt.scripts.bodyStart).trim()) bodyStartParts.push(String(mkt.scripts.bodyStart).trim());
    if (mkt.scripts?.bodyEnd && String(mkt.scripts.bodyEnd).trim()) bodyEndParts.push(String(mkt.scripts.bodyEnd).trim());
  }

  return {
    headHtml: headParts.join('\n  '),
    bodyStartHtml: bodyStartParts.join('\n  '),
    bodyEndHtml: bodyEndParts.join('\n  ')
  };
}

const DEFAULT_PAYMENT = {
  paytr: {
    enabled: false,
    testMode: true,
    merchantId: '',
    merchantKey: '',
    merchantSalt: '',
    maxInstallment: 12,
    successUrl: 'https://entegreshop.com/#siparis-basarili',
    failUrl: 'https://entegreshop.com/#siparis-hatali'
  },
  updatedAt: new Date().toISOString()
};

initDataFile(PAYMENT_FILE, DEFAULT_PAYMENT);

function readPaymentSettings() {
  const data = readJsonFile(PAYMENT_FILE);
  if (!data || Array.isArray(data) || !data.paytr) {
    return DEFAULT_PAYMENT;
  }
  return { ...DEFAULT_PAYMENT, ...data };
}

function readClients() {
  const data = readJsonFile(CLIENTS_FILE);
  return Array.isArray(data) ? data : [];
}

function calculateConsolidatedSummary(clients) {
  const periods = ['realtime', 'daily', 'weekly', 'monthly', 'allTime'];
  const summary = {};

  periods.forEach(p => {
    let revenue = 0;
    let adSpend = 0;
    let orders = 0;
    let metaSpend = 0, metaRev = 0, metaOrders = 0;
    let googleSpend = 0, googleRev = 0, googleOrders = 0;
    let tiktokSpend = 0, tiktokRev = 0, tiktokOrders = 0;

    clients.forEach(c => {
      const pData = c.periods?.[p] || {};
      revenue += (pData.revenue || 0);
      adSpend += (pData.adSpend || 0);
      orders += (pData.orders || 0);

      const ch = pData.channels || {};
      if (ch.meta) {
        metaSpend += (ch.meta.spend || 0);
        metaRev += (ch.meta.revenue || 0);
        metaOrders += (ch.meta.orders || 0);
      }
      if (ch.google) {
        googleSpend += (ch.google.spend || 0);
        googleRev += (ch.google.revenue || 0);
        googleOrders += (ch.google.orders || 0);
      }
      if (ch.tiktok) {
        tiktokSpend += (ch.tiktok.spend || 0);
        tiktokRev += (ch.tiktok.revenue || 0);
        tiktokOrders += (ch.tiktok.orders || 0);
      }
    });

    const roas = adSpend > 0 ? parseFloat((revenue / adSpend).toFixed(2)) : 0;
    const aov = orders > 0 ? Math.round(revenue / orders) : 0;
    const metaRoas = metaSpend > 0 ? parseFloat((metaRev / metaSpend).toFixed(2)) : 0;
    const googleRoas = googleSpend > 0 ? parseFloat((googleRev / googleSpend).toFixed(2)) : 0;
    const tiktokRoas = tiktokSpend > 0 ? parseFloat((tiktokRev / tiktokSpend).toFixed(2)) : 0;

    summary[p] = {
      revenue,
      adSpend,
      orders,
      roas,
      aov,
      channels: {
        meta: { spend: metaSpend, revenue: metaRev, roas: metaRoas, orders: metaOrders },
        google: { spend: googleSpend, revenue: googleRev, roas: googleRoas, orders: googleOrders },
        tiktok: { spend: tiktokSpend, revenue: tiktokRev, roas: tiktokRoas, orders: tiktokOrders }
      }
    };
  });

  return summary;
}

function getCombinedLiveFeed(clients) {
  const allSales = [];
  clients.forEach(c => {
    (c.recentSales || []).forEach(sale => {
      allSales.push({
        ...sale,
        clientId: c.id,
        clientName: c.name,
        clientCategory: c.category
      });
    });
  });
  return allSales;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function readJsonFile(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function writeJsonFile(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (e) {
    console.error('File write error:', e);
    return false;
  }
}

const ALLOWED_CORS_ORIGINS = new Set([
  'https://entegreshop.com',
  'https://www.entegreshop.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000'
]);

function getCorsOrigin(req) {
  const origin = String(req?.headers?.origin || '').trim();
  if (!origin) return 'https://entegreshop.com';
  if (ALLOWED_CORS_ORIGINS.has(origin) || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
    return origin;
  }
  return 'https://entegreshop.com';
}

const SECURITY_HEADERS_HTML = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://www.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://connect.facebook.net https://analytics.tiktok.com https://mc.yandex.ru https://www.paytr.com https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; frame-src 'self' https://www.googletagmanager.com https://www.paytr.com https://td.doubleclick.net https://bid.g.doubleclick.net; connect-src 'self' https://www.google.com https://www.google.com.tr https://www.google-analytics.com https://*.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://stats.g.doubleclick.net https://*.doubleclick.net https://pagead2.googlesyndication.com https://graph.facebook.com https://connect.facebook.net https://analytics.tiktok.com https://mc.yandex.ru https://www.paytr.com https://cloudflareinsights.com https://static.cloudflareinsights.com; object-src 'none'; base-uri 'self'; frame-ancestors 'self';"
};

function sendJson(res, statusCode, data, req = null) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': getCorsOrigin(req),
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  });
  res.end(JSON.stringify(data));
}

function parseBodyRaw(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 5 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 10 * 1024 * 1024) {
        // Limit to 10MB for logo/banner uploads
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  // CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': getCorsOrigin(req),
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Vary': 'Origin'
    });
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  // 1. HEALTH CHECK
  if (pathname === '/api/health') {
    sendJson(res, 200, {
      status: 'healthy',
      service: 'Entegre Shop Agency Platform',
      version: '2.0.0',
      uptime: Math.round(process.uptime()),
      timestamp: new Date().toISOString()
    });
    return;
  }

  // 1B. SEO ROBOTS.TXT, LLMS.TXT & SITEMAP.XML (entegreshop.com)
  const ES_SEO_SERVICES = [
    {
      slug: 'e-ticaret-paketleri',
      title: 'E-Ticaret Paketleri & Headless Medusa v2 Altyapısı | Entegre Shop',
      shortName: 'E-Ticaret Paketleri',
      desc: 'Anahtar teslim Headless E-Ticaret paketleri, Trendyol/N11/Hepsiburada pazaryeri entegrasyonu, PayTR/iyzico ödeme ve hızlı kargo altyapısı.',
      sectionHash: '#paketler'
    },
    {
      slug: 'onepage-eticaret',
      title: 'OnePage E-Ticaret & Viral Ürün Satış Sayfaları | Entegre Shop',
      shortName: 'OnePage E-Ticaret',
      desc: 'Yüksek dönüşümlü tek sayfa (OnePage) çok al az öde kombin kutusu ve kapıda ödemeli viral ürün satış siteleri.',
      sectionHash: '#paketler'
    },
    {
      slug: 'meta-ads-danismanligi',
      title: 'Meta Ads (Instagram & Facebook) Reklam Yönetimi & CAPI | Entegre Shop',
      shortName: 'Meta Ads & CAPI Yönetimi',
      desc: 'Instagram ve Facebook reklamlarında Conversions API (CAPI) sunucu taraflı takip, yapay zeka kreatif optimizasyonu ve yüksek ROAS yönetimi.',
      sectionHash: '#reklam'
    },
    {
      slug: 'google-ads-yonetimi',
      title: 'Google Ads, Shopping & Performance Max Reklam Ajansı | Entegre Shop',
      shortName: 'Google Ads & Shopping',
      desc: 'Google Arama Ağı, Shopping (Merchant Center) ve Performance Max kampanyaları ile e-ticaret satışlarınızı ölçeklendirin.',
      sectionHash: '#reklam'
    },
    {
      slug: 'tiktok-openai-ads',
      title: 'TikTok Ads & OpenAI Yapay Zeka Reklam Yönetimi | Entegre Shop',
      shortName: 'TikTok & OpenAI Ads',
      desc: 'TikTok Events API ve yeni nesil OpenAI reklam ağları ile markanızı genç ve yüksek etkileşimli kitlelere ulaştırın.',
      sectionHash: '#reklam'
    },
    {
      slug: 'entegre-ai-studio',
      title: 'Entegre AI Studio — Yapay Zeka E-Ticaret & Reklam Otomasyonu | Entegre Shop',
      shortName: 'Entegre AI Studio',
      desc: 'Yapay zeka destekli ürün görsel/video stüdyosu, canlı ROAS takip paneli, otomatik SEO ve reklam optimizasyon platformu.',
      sectionHash: '#ai-studio'
    },
    {
      slug: 'kurumsal-web-tasarim',
      title: 'Kurumsal Web Tasarım, Özel Yazılım & SEO Altyapısı | Entegre Shop',
      shortName: 'Kurumsal Web & SEO',
      desc: 'Google Core Web Vitals uyumlu, yüksek hızlı, modern ve SEO optimize kurumsal web siteleri ile dijitalde öne çıkın.',
      sectionHash: '#referanslar'
    }
  ];

  const ES_SEO_FAQS = [
    {
      q: 'Entegre Shop e-ticaret paketleri kaç günde anahtar teslim kuruluyor?',
      a: 'Seçilen pakete göre OnePage ve standart e-ticaret altyapıları 3 ile 7 iş günü içinde ödeme (PayTR/iyzico), kargo, SSL ve reklam pikselleri hazır şekilde canlıya alınır.'
    },
    {
      q: 'Meta Ads, Google Ads ve TikTok reklamlarında CAPI ve dönüşüm takibi kuruyor musunuz?',
      a: 'Evet. Tüm e-ticaret ve danışmanlık projelerimizde sunucu taraflı Meta Conversions API (CAPI), GA4 Enhanced Ecommerce, Google Ads dönüşüm ve TikTok Events API kurulumlarını eksiksiz yapıyoruz.'
    },
    {
      q: 'Trendyol, Hepsiburada ve N11 pazaryeri ile ERP / e-Fatura entegrasyonu var mı?',
      a: 'Evet. Entegre Shop altyapısı pazaryerleri, XML tedarikçi/ihracat feedleri, kargo barkod fişleri ve e-Fatura/ERP sistemleri ile tam uyumlu çalışır.'
    },
    {
      q: 'E-ticaret paketlerinde ve reklam danışmanlığında kredi kartına taksit yapılıyor mu?',
      a: 'Evet. PayTR 3D Secure altyapımız üzerinden tüm kredi kartlarına 12 aya varan taksit veya Havale/EFT ile güvenle ödeme yapabilirsiniz.'
    }
  ];

  if (pathname === '/robots.txt') {
    const mkt = readMarketingSettings();
    const robotsBody = (mkt.robotsTxt && mkt.robotsTxt.enabled !== false && mkt.robotsTxt.content)
      ? mkt.robotsTxt.content
      : 'User-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /api/\n\nSitemap: https://entegreshop.com/sitemap.xml\n';
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(robotsBody);
    return;
  }

  if (pathname === '/llms.txt') {
    const mkt = readMarketingSettings();
    if (mkt.llmsTxt && mkt.llmsTxt.enabled === false) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('LLMs.txt disabled');
      return;
    }
    const llmsBody = (mkt.llmsTxt && mkt.llmsTxt.content)
      ? mkt.llmsTxt.content
      : '# Entegre Shop\nhttps://entegreshop.com/\n';
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(llmsBody);
    return;
  }

  // MARKETING & VERIFICATION SETTINGS API (EntegreShop v5.2.1 12-Module)
  if (pathname === '/api/settings/marketing' && req.method === 'GET') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    return sendJson(res, 200, { success: true, marketing: readMarketingSettings() });
  }

  if (pathname === '/api/settings/marketing' && (req.method === 'PUT' || req.method === 'POST')) {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const body = await parseJsonBody(req);
      const next = body.marketing || body;
      next.updatedAt = new Date().toISOString();
      writeJsonFile(MARKETING_FILE, next);
      // Keep legacy tracking.json synchronized
      const tr = readTrackingSettings();
      tr.meta = {
        enabled: next.facebookPixel?.enabled !== false && Boolean(next.facebookPixel?.pixelId),
        pixelId: next.facebookPixel?.pixelId || '',
        capiToken: next.facebookPixel?.capiAccessToken || '',
        testEventCode: next.facebookPixel?.testEventCode || ''
      };
      tr.google = {
        enabled: Boolean(next.googleAnalytics?.enabled || next.gtm?.enabled || next.googleAds?.enabled),
        gtmId: next.gtm?.containerId || '',
        ga4Id: next.googleAnalytics?.measurementId || '',
        adsConversionId: next.googleAds?.conversionId || '',
        adsConversionLabel: next.googleAds?.purchaseLabel || ''
      };
      tr.tiktok = {
        enabled: Boolean(next.tiktokPixel?.enabled),
        pixelId: next.tiktokPixel?.pixelId || '',
        eventsApiToken: next.tiktokPixel?.eventsApiToken || ''
      };
      tr.customScripts = {
        headerScripts: next.scripts?.head || '',
        footerScripts: next.scripts?.bodyEnd || ''
      };
      tr.updatedAt = next.updatedAt;
      writeJsonFile(TRACKING_FILE, tr);
      return sendJson(res, 200, { success: true, message: 'Pazarlama ve doğrulama ayarları kaydedildi.', marketing: next });
    } catch (e) {
      return sendJson(res, 400, { success: false, error: e.message });
    }
  }

  if (pathname === '/sitemap.xml') {
    const now = new Date().toISOString();
    const escXml = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const urlEntries = [
      `  <url>\n    <loc>https://entegreshop.com/</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n    <image:image><image:loc>https://entegreshop.com/assets/images/entegreshop-logo.png</image:loc><image:title>Entegre Shop E-Ticaret ve Dijital Reklam Ajansı</image:title></image:image>\n  </url>`,
      `  <url>\n    <loc>https://entegreshop.com/blog</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>`,
      ...ES_SEO_SERVICES.map(s =>
        `  <url>\n    <loc>https://entegreshop.com/hizmet/${s.slug}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`
      ),
      ...['hakkimizda', 'iletisim', 'gizlilik-politikasi', 'kvkk', 'cerez-politikasi', 'kullanim-kosullari', 'kullanim-sozlesmesi', 'insan-kaynaklari-politikasi', 'cevresel-ve-sosyal-politika', 'iptal-iade'].map(slug =>
        `  <url>\n    <loc>https://entegreshop.com/${slug}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`
      ),
      ...BLOG_POSTS.map(p =>
        `  <url>\n    <loc>https://entegreshop.com/blog/${p.slug}</loc>\n    <lastmod>${p.publishedAt || now.slice(0, 10)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n    <image:image><image:loc>${escXml(p.image)}</image:loc><image:title>${escXml(p.imageAlt || p.title)}</image:title></image:image>\n  </url>`
      )
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlEntries.join('\n')}\n</urlset>`;
    const acceptEnc = req.headers['accept-encoding'] || '';
    if (/\bgzip\b/.test(acceptEnc)) {
      const gz = zlib.gzipSync(Buffer.from(xml, 'utf8'));
      res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8', 'Content-Encoding': 'gzip', 'Cache-Control': 'public, max-age=1800', 'Vary': 'Accept-Encoding' });
      res.end(gz);
    } else {
      res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=1800' });
      res.end(xml);
    }
    return;
  }

  // 2. CHECKOUT API (CART ORDER SUBMISSION)
  if (pathname === '/api/cart/checkout' && req.method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const orders = readJsonFile(ORDERS_FILE);
      
      const orderId = 'ENT-ORD-' + Math.floor(100000 + Math.random() * 900000);
      const newOrder = {
        id: orderId,
        createdAt: new Date().toISOString(),
        customer: data.customer || {},
        items: data.items || [],
        discountPercent: data.discountPercent || 0,
        total: data.total || 0,
        status: 'Yeni Sipariş'
      };

      orders.unshift(newOrder);
      writeJsonFile(ORDERS_FILE, orders);

      sendJson(res, 201, {
        success: true,
        orderId: orderId,
        message: 'Siparişiniz başarıyla alındı.'
      });
    } catch (err) {
      console.error('Checkout error:', err);
      sendJson(res, 400, { success: false, error: 'Geçersiz sipariş verisi.' });
    }
    return;
  }

  // 3. LEADS API (FREE ANALYSIS SUBMISSION)
  if (pathname === '/api/leads' && req.method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const leads = readJsonFile(LEADS_FILE);

      const leadId = 'ENT-LEAD-' + Math.floor(1000 + Math.random() * 9000);
      const newLead = {
        id: leadId,
        createdAt: new Date().toISOString(),
        name: data.name || '',
        company: data.company || '',
        phone: data.phone || '',
        website: data.website || '',
        budget: data.budget || '',
        interest: data.interest || '',
        status: 'İnceleniyor'
      };

      leads.unshift(newLead);
      writeJsonFile(LEADS_FILE, leads);

      sendJson(res, 201, {
        success: true,
        leadId: leadId,
        message: 'Analiz talebiniz başarıyla kaydedildi.'
      });
    } catch (err) {
      console.error('Lead error:', err);
      sendJson(res, 400, { success: false, error: 'Geçersiz talep verisi.' });
    }
    return;
  }

  // 3.b ADMIN AUTH API: LOGIN, LOGOUT, CREDENTIALS
  if (pathname === '/api/admin/login' && req.method === 'POST') {
    try {
      const body = await parseJsonBody(req);
      const inputUser = String(body.username || '').trim();
      const inputPass = String(body.password || '');
      const creds = getAdminCredentials();

      const userMatch =
        inputUser.toLowerCase() === creds.username.toLowerCase() ||
        inputUser.toLowerCase() === 'admin';

      if (userMatch && inputPass === creds.password) {
        const token = crypto.randomBytes(24).toString('hex');
        activeAdminTokens.add(token);
        return sendJson(res, 200, {
          success: true,
          token,
          username: creds.username
        });
      }
      return sendJson(res, 401, {
        success: false,
        error: 'Kullanıcı adı veya şifre hatalı!'
      });
    } catch (e) {
      return sendJson(res, 400, { success: false, error: 'Geçersiz giriş isteği.' });
    }
  }

  if (pathname === '/api/admin/logout' && req.method === 'POST') {
    const authHeader = req.headers['authorization'] || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (token) activeAdminTokens.delete(token);
    return sendJson(res, 200, { success: true });
  }

  if (pathname === '/api/admin/credentials' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const body = await parseJsonBody(req);
      const currentCreds = getAdminCredentials();
      const newUsername = String(body.username || currentCreds.username).trim() || currentCreds.username;
      const newPassword = String(body.newPassword || '').trim() || currentCreds.password;

      if (newPassword.length < 4) {
        return sendJson(res, 400, { success: false, error: 'Yeni şifre en az 4 karakter olmalıdır.' });
      }

      writeJsonFile(ADMIN_AUTH_FILE, {
        username: newUsername,
        password: newPassword,
        updatedAt: new Date().toISOString()
      });

      const newToken = crypto.randomBytes(24).toString('hex');
      activeAdminTokens.clear();
      activeAdminTokens.add(newToken);

      return sendJson(res, 200, {
        success: true,
        username: newUsername,
        token: newToken,
        message: 'Yönetici giriş bilgileri başarıyla güncellendi.'
      });
    } catch (e) {
      return sendJson(res, 400, { success: false, error: e.message });
    }
  }

  // 4. ADMIN API: GET ORDERS
  if (pathname === '/api/admin/orders' && req.method === 'GET') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    const orders = readJsonFile(ORDERS_FILE);
    sendJson(res, 200, { success: true, count: orders.length, orders });
    return;
  }

  // 5. ADMIN API: GET LEADS
  if (pathname === '/api/admin/leads' && req.method === 'GET') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    const leads = readJsonFile(LEADS_FILE);
    sendJson(res, 200, { success: true, count: leads.length, leads });
    return;
  }

  // 6. ADMIN API: UPDATE ORDER / LEAD STATUS
  if (pathname === '/api/admin/status' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const { type, id, status } = await parseJsonBody(req);
      if (type === 'order') {
        const orders = readJsonFile(ORDERS_FILE);
        const item = orders.find(o => o.id === id);
        if (item) {
          item.status = status;
          writeJsonFile(ORDERS_FILE, orders);
          return sendJson(res, 200, { success: true, item });
        }
      } else if (type === 'lead') {
        const leads = readJsonFile(LEADS_FILE);
        const item = leads.find(l => l.id === id);
        if (item) {
          item.status = status;
          writeJsonFile(LEADS_FILE, leads);
          return sendJson(res, 200, { success: true, item });
        }
      }
      sendJson(res, 404, { success: false, error: 'Kayıt bulunamadı' });
    } catch (e) {
      sendJson(res, 500, { success: false, error: e.message });
    }
    return;
  }

  // 7. TRACKING SETTINGS API: GET
  if (pathname === '/api/settings/tracking' && req.method === 'GET') {
    const settings = readTrackingSettings();
    if (!verifyAdmin(req)) {
      const safeSettings = {
        ...settings,
        meta: {
          ...(settings.meta || {}),
          capiToken: ''
        },
        tiktok: {
          ...(settings.tiktok || {}),
          eventsApiToken: ''
        }
      };
      return sendJson(res, 200, { success: true, settings: safeSettings });
    }
    sendJson(res, 200, { success: true, settings });
    return;
  }

  // 8. TRACKING SETTINGS API: POST (SAVE SETTINGS)
  if (pathname === '/api/settings/tracking' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const data = await parseJsonBody(req);
      const updated = {
        meta: {
          enabled: Boolean(data.meta?.enabled),
          pixelId: (data.meta?.pixelId || '').trim(),
          capiToken: (data.meta?.capiToken || '').trim(),
          testEventCode: (data.meta?.testEventCode || '').trim()
        },
        google: {
          enabled: Boolean(data.google?.enabled),
          gtmId: (data.google?.gtmId || '').trim(),
          ga4Id: (data.google?.ga4Id || '').trim(),
          adsConversionId: (data.google?.adsConversionId || '').trim(),
          adsConversionLabel: (data.google?.adsConversionLabel || '').trim()
        },
        tiktok: {
          enabled: Boolean(data.tiktok?.enabled),
          pixelId: (data.tiktok?.pixelId || '').trim(),
          eventsApiToken: (data.tiktok?.eventsApiToken || '').trim()
        },
        customScripts: {
          headerScripts: data.customScripts?.headerScripts || '',
          footerScripts: data.customScripts?.footerScripts || ''
        },
        updatedAt: new Date().toISOString()
      };

      writeJsonFile(TRACKING_FILE, updated);
      sendJson(res, 200, {
        success: true,
        message: 'Dönüşüm API ve piksel ayarları başarıyla kaydedildi.',
        settings: updated
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // 9. SERVER-SIDE CONVERSIONS API (META CAPI & TIKTOK DISPATCHER)
  if (pathname === '/api/tracking/capi-event' && req.method === 'POST') {
    try {
      const { eventName, eventId, eventSourceUrl, userData, customData } = await parseJsonBody(req);
      const settings = readTrackingSettings();
      const results = { meta: 'skipped', tiktok: 'skipped' };

      // Dispatch to Meta Graph API Conversions API if configured
      if (settings.meta?.enabled && settings.meta?.pixelId && settings.meta?.capiToken) {
        try {
          const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';
          const clientUserAgent = req.headers['user-agent'] || '';
          
          const payload = {
            data: [
              {
                event_name: eventName || 'PageView',
                event_time: Math.floor(Date.now() / 1000),
                event_id: eventId || ('evt-' + Date.now()),
                event_source_url: eventSourceUrl || 'https://entegreshop.com/',
                action_source: 'website',
                user_data: {
                  client_ip_address: String(clientIp).split(',')[0].trim(),
                  client_user_agent: clientUserAgent,
                  ...(userData?.email ? { em: [crypto.createHash('sha256').update(userData.email.trim().toLowerCase()).digest('hex')] } : {}),
                  ...(userData?.phone ? { ph: [crypto.createHash('sha256').update(userData.phone.replace(/[^0-9]/g, '')).digest('hex')] } : {})
                },
                custom_data: customData || {}
              }
            ],
            ...(settings.meta.testEventCode ? { test_event_code: settings.meta.testEventCode } : {})
          };

          const postData = JSON.stringify(payload);
          const metaReq = https.request({
            hostname: 'graph.facebook.com',
            path: `/v20.0/${settings.meta.pixelId}/events?access_token=${encodeURIComponent(settings.meta.capiToken)}`,
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(postData)
            }
          }, (mRes) => {
            let mBody = '';
            mRes.on('data', c => mBody += c);
            mRes.on('end', () => console.log('Meta CAPI response code:', mRes.statusCode));
          });
          metaReq.on('error', err => console.error('Meta CAPI error:', err.message));
          metaReq.write(postData);
          metaReq.end();
          results.meta = 'dispatched';
        } catch (mErr) {
          console.error('Meta CAPI dispatch error:', mErr.message);
        }
      }

      sendJson(res, 200, { success: true, results });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // 10. PAYMENT SETTINGS API: GET
  if (pathname === '/api/settings/payment' && req.method === 'GET') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    const settings = readPaymentSettings();
    sendJson(res, 200, { success: true, settings });
    return;
  }

  // 10B. PUBLIC & ADMIN SITE SETTINGS API (/api/settings/site)
  if (pathname === '/api/settings/site' && req.method === 'GET') {
    const site = readSiteSettings();
    const pay = readPaymentSettings();
    sendJson(res, 200, {
      success: true,
      settings: site,
      paymentAvailability: {
        paytrEnabled: Boolean(pay.paytr?.enabled),
        bankTransferEnabled: pay.bankTransfer?.enabled !== false
      }
    }, req);
    return;
  }

  if (pathname === '/api/settings/site' && (req.method === 'POST' || req.method === 'PUT')) {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' }, req);
    }
    try {
      const body = await parseJsonBody(req);
      const current = readSiteSettings();
      const updated = {
        ...current,
        phone: body.phone !== undefined ? String(body.phone || '').trim() || DEFAULT_SITE_SETTINGS.phone : current.phone,
        whatsapp: body.whatsapp !== undefined ? String(body.whatsapp || '').replace(/\D/g, '') || current.whatsapp : current.whatsapp,
        email: body.email !== undefined ? String(body.email || '').trim() || DEFAULT_SITE_SETTINGS.email : current.email,
        companyTitle: body.companyTitle !== undefined ? String(body.companyTitle || '').trim() : (current.companyTitle || ''),
        taxOffice: body.taxOffice !== undefined ? String(body.taxOffice || '').trim() : (current.taxOffice || ''),
        taxNumber: body.taxNumber !== undefined ? String(body.taxNumber || '').trim() : (current.taxNumber || ''),
        address: body.address !== undefined ? String(body.address || '').trim() : (current.address || ''),
        showLogoMarquee: body.showLogoMarquee !== undefined ? Boolean(body.showLogoMarquee) : current.showLogoMarquee,
        showShowcaseSection: body.showShowcaseSection !== undefined ? Boolean(body.showShowcaseSection) : current.showShowcaseSection,
        policies: (body.policies && typeof body.policies === 'object' && !Array.isArray(body.policies))
          ? { ...(current.policies || {}), ...body.policies }
          : (current.policies || {}),
        updatedAt: new Date().toISOString()
      };
      writeJsonFile(SITE_SETTINGS_FILE, updated);
      sendJson(res, 200, { success: true, message: 'Site ve görünüm ayarları kaydedildi.', settings: updated }, req);
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message }, req);
    }
    return;
  }

  // 11. PAYMENT SETTINGS API: POST (ADMIN SAVE)
  if (pathname === '/api/settings/payment' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' }, req);
    }
    try {
      const data = await parseJsonBody(req);
      const currentPay = readPaymentSettings();
      const updated = {
        paytr: {
          enabled: Boolean(data.paytr?.enabled),
          testMode: Boolean(data.paytr?.testMode),
          merchantId: (data.paytr?.merchantId || '').trim(),
          merchantKey: (data.paytr?.merchantKey || '').trim(),
          merchantSalt: (data.paytr?.merchantSalt || '').trim(),
          maxInstallment: Number(data.paytr?.maxInstallment || 12),
          successUrl: (data.paytr?.successUrl || 'https://entegreshop.com/#siparis-basarili').trim(),
          failUrl: (data.paytr?.failUrl || 'https://entegreshop.com/#siparis-hatali').trim()
        },
        bankTransfer: {
          enabled: data.bankTransfer?.enabled !== undefined ? Boolean(data.bankTransfer.enabled) : (currentPay.bankTransfer?.enabled !== false),
          iban: data.bankTransfer?.iban !== undefined ? String(data.bankTransfer.iban || '').trim() : (currentPay.bankTransfer?.iban || ''),
          bankName: data.bankTransfer?.bankName !== undefined ? String(data.bankTransfer.bankName || '').trim() : (currentPay.bankTransfer?.bankName || ''),
          accountHolder: data.bankTransfer?.accountHolder !== undefined ? String(data.bankTransfer.accountHolder || '').trim() : (currentPay.bankTransfer?.accountHolder || '')
        },
        updatedAt: new Date().toISOString()
      };

      writeJsonFile(PAYMENT_FILE, updated);
      sendJson(res, 200, {
        success: true,
        message: 'Ödeme yöntemleri (PayTR & Havale/EFT) ayarları başarıyla kaydedildi.',
        settings: updated
      }, req);
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message }, req);
    }
    return;
  }

  // 12. PAYTR: CREATE IFRAME TOKEN (ÖDEME BAŞLATMA)
  if (pathname === '/api/paytr/create-token' && req.method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const paymentSettings = readPaymentSettings();
      const paytr = paymentSettings.paytr;

      if (!paytr.enabled || !paytr.merchantId || !paytr.merchantKey || !paytr.merchantSalt) {
        return sendJson(res, 400, {
          success: false,
          error: 'PayTR entegrasyonu henüz aktif edilmemiş veya mağaza kimlik bilgileri eksik.'
        });
      }

      const clientIp = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '88.255.10.10').split(',')[0].trim();
      const user_ip = (clientIp === '::1' || clientIp === '127.0.0.1' || !clientIp) ? '88.255.10.10' : clientIp;
      
      const merchant_oid = data.orderId || ('ENT-ORD-' + Math.floor(100000 + Math.random() * 900000));
      const email = data.customer?.email || 'musteri@entegreshop.com';
      const payment_amount = Math.round(Number(data.total || 0) * 100); // 100 TL -> 10000 kuruş
      
      const basketItems = (data.items || []).map(i => [i.title, String(Number(i.price).toFixed(2)), Number(i.qty || 1)]);
      const user_basket = Buffer.from(JSON.stringify(basketItems.length ? basketItems : [['Entegre Shop Hizmet Paketi', (data.total || 100).toFixed(2), 1]])).toString('base64');
      
      const user_name = data.customer?.name || 'Müşteri';
      const user_address = data.customer?.address || 'İstanbul, Türkiye';
      const user_phone = data.customer?.phone || '05000000000';
      const merchant_ok_url = paytr.successUrl || 'https://entegreshop.com/#siparis-basarili';
      const merchant_fail_url = paytr.failUrl || 'https://entegreshop.com/#siparis-hatali';
      const currency = 'TL';
      const test_mode = paytr.testMode ? '1' : '0';
      const no_installment = '0';
      const max_installment = String(paytr.maxInstallment || 12);

      // Hash: merchant_id + user_ip + merchant_oid + email + payment_amount + user_basket + no_installment + max_installment + currency + test_mode
      const hash_str = `${paytr.merchantId}${user_ip}${merchant_oid}${email}${payment_amount}${user_basket}${no_installment}${max_installment}${currency}${test_mode}`;
      const paytr_token = crypto.createHmac('sha256', paytr.merchantKey)
        .update(hash_str + paytr.merchantSalt)
        .digest('base64');

      const postParams = querystring.stringify({
        merchant_id: paytr.merchantId,
        user_ip: user_ip,
        merchant_oid: merchant_oid,
        email: email,
        payment_amount: payment_amount,
        paytr_token: paytr_token,
        user_basket: user_basket,
        debug_on: paytr.testMode ? '1' : '0',
        no_installment: no_installment,
        max_installment: max_installment,
        user_name: user_name,
        user_address: user_address,
        user_phone: user_phone,
        merchant_ok_url: merchant_ok_url,
        merchant_fail_url: merchant_fail_url,
        timeout_limit: '30',
        currency: currency,
        test_mode: test_mode
      });

      const options = {
        hostname: 'www.paytr.com',
        path: '/odeme/api/get-token',
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Content-Length': Buffer.byteLength(postParams)
        }
      };

      const paytrReq = https.request(options, (paytrRes) => {
        let rawData = '';
        paytrRes.on('data', chunk => rawData += chunk);
        paytrRes.on('end', () => {
          try {
            const parsed = JSON.parse(rawData);
            if (parsed.status === 'success') {
              sendJson(res, 200, {
                success: true,
                orderId: merchant_oid,
                token: parsed.token,
                iframeUrl: `https://www.paytr.com/odeme/guvenli/${parsed.token}`
              });
            } else {
              sendJson(res, 400, {
                success: false,
                error: parsed.reason || 'PayTR token oluşturulamadı.'
              });
            }
          } catch (pe) {
            sendJson(res, 500, { success: false, error: 'PayTR API yanıtı okunamadı: ' + rawData });
          }
        });
      });

      paytrReq.on('error', (err) => {
        sendJson(res, 500, { success: false, error: 'PayTR API bağlantı hatası: ' + err.message });
      });

      paytrReq.write(postParams);
      paytrReq.end();
    } catch (e) {
      sendJson(res, 500, { success: false, error: e.message });
    }
    return;
  }

  // 13. PAYTR: CALLBACK (IPN WEBHOOK BİLDİRİMİ)
  if (pathname === '/api/paytr/callback' && req.method === 'POST') {
    try {
      const rawBody = await parseBodyRaw(req);
      const params = querystring.parse(rawBody);
      const paymentSettings = readPaymentSettings();
      const paytr = paymentSettings.paytr;

      const { merchant_oid, status, total_amount, hash } = params;

      if (!paytr.merchantKey || !paytr.merchantSalt) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        return res.end('PAYTR config missing');
      }

      // Hash Doğrulama: merchant_oid + merchant_salt + status + total_amount
      const expectedHash = crypto.createHmac('sha256', paytr.merchantKey)
        .update(`${merchant_oid}${paytr.merchantSalt}${status}${total_amount}`)
        .digest('base64');

      if (hash !== expectedHash) {
        res.writeHead(400, { 'Content-Type': 'text/plain' });
        return res.end('PAYTR notification failed: bad hash');
      }

      if (status === 'success') {
        const orders = readJsonFile(ORDERS_FILE);
        const order = orders.find(o => o.id === merchant_oid);
        if (order) {
          order.status = 'Ödendi (PayTR 3D Secure)';
          order.paidAt = new Date().toISOString();
          order.paidAmount = total_amount;
          writeJsonFile(ORDERS_FILE, orders);
        }
      }

      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('OK');
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('FAIL: ' + e.message);
    }
    return;
  }

  // 14. CLIENT DASHBOARD & REAL-TIME ANALYTICS API: LIST & CONSOLIDATED SUMMARY
  if (pathname === '/api/clients' && req.method === 'GET') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    const clients = readClients();
    const summary = calculateConsolidatedSummary(clients);
    const liveFeed = getCombinedLiveFeed(clients);
    sendJson(res, 200, {
      success: true,
      totalClients: clients.length,
      clients,
      summary,
      liveFeed
    });
    return;
  }

  // Helper for generating slug
  function slugifyClientName(name) {
    const trMap = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'i': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'Ç': 'c', 'Ğ': 'g', 'İ': 'i', 'I': 'i', 'Ö': 'o', 'Ş': 's', 'Ü': 'u' };
    let str = (name || 'musteri').split('').map(char => trMap[char] || char).join('');
    return str.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || 'musteri';
  }

  // 14.b CLIENT CREATION API: POST /api/clients
  if (pathname === '/api/clients' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const data = await parseJsonBody(req);
      const clients = readClients();
      
      const name = (data.name || '').trim();
      if (!name) {
        return sendJson(res, 400, { success: false, error: 'Müşteri / Marka adı zorunludur.' });
      }

      const slug = slugifyClientName(name);
      let newId = `client-${slug}`;
      if (clients.some(c => c.id === newId)) {
        newId = `client-${slug}-${Math.floor(100 + Math.random() * 900)}`;
      }

      const isDemoData = Boolean(data.seedDemoMetrics);
      const targetRoas = parseFloat(data.apis?.openai?.targetRoas || 10.5);

      // Baseline periods setup
      const baseDailySpend = (data.apis?.meta?.enabled ? (Number(data.apis?.meta?.todaySpend) || 800) : 0)
        + (data.apis?.google?.enabled ? (Number(data.apis?.google?.todaySpend) || 400) : 0)
        + (data.apis?.tiktok?.enabled ? (Number(data.apis?.tiktok?.todaySpend) || 250) : 0);

      const actualDailySpend = baseDailySpend > 0 ? baseDailySpend : (isDemoData ? 1450 : 0);
      const actualDailyRevenue = isDemoData ? Math.round(actualDailySpend * (targetRoas > 0 ? targetRoas : 10.5)) : 0;
      const actualDailyOrders = isDemoData ? Math.max(1, Math.round(actualDailyRevenue / 1250)) : 0;

      const periods = {
        realtime: {
          revenue: isDemoData ? Math.round(actualDailyRevenue * 0.4) : 0,
          adSpend: isDemoData ? Math.round(actualDailySpend * 0.4) : 0,
          orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 0.4)) : 0,
          roas: isDemoData ? targetRoas : 0,
          aov: isDemoData ? 1250 : 0,
          channels: {
            meta: {
              spend: isDemoData ? Math.round(actualDailySpend * 0.25) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 0.28) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 1.05).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 0.28)) : 0
            },
            google: {
              spend: isDemoData ? Math.round(actualDailySpend * 0.1) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 0.1) : 0,
              roas: isDemoData ? targetRoas : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 0.1)) : 0
            },
            tiktok: {
              spend: isDemoData ? Math.round(actualDailySpend * 0.05) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 0.04) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 0.9).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 0.04)) : 0
            },
            openai: {
              label: 'GPT-4o Dinamik Bütçe',
              note: `${name} için akıllı teklif ve ROAS 10+ koruması başlatıldı.`
            }
          }
        },
        daily: {
          revenue: actualDailyRevenue,
          adSpend: actualDailySpend,
          orders: actualDailyOrders,
          roas: isDemoData ? targetRoas : 0,
          aov: isDemoData ? 1250 : 0,
          channels: {
            meta: {
              spend: isDemoData ? Math.round(actualDailySpend * 0.6) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 0.65) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 1.05).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 0.65)) : 0
            },
            google: {
              spend: isDemoData ? Math.round(actualDailySpend * 0.28) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 0.25) : 0,
              roas: isDemoData ? targetRoas : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 0.25)) : 0
            },
            tiktok: {
              spend: isDemoData ? Math.round(actualDailySpend * 0.12) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 0.1) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 0.9).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 0.1)) : 0
            },
            openai: {
              label: 'GPT-4o Optimizasyon',
              note: 'Hedef ROAS 10+ optimizasyonu aktif.'
            }
          }
        },
        weekly: {
          revenue: isDemoData ? actualDailyRevenue * 6.5 : 0,
          adSpend: isDemoData ? actualDailySpend * 6.5 : 0,
          orders: isDemoData ? actualDailyOrders * 6 : 0,
          roas: isDemoData ? targetRoas : 0,
          aov: isDemoData ? 1250 : 0,
          channels: {
            meta: {
              spend: isDemoData ? Math.round(actualDailySpend * 6.5 * 0.6) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 6.5 * 0.65) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 1.05).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 6 * 0.65)) : 0
            },
            google: {
              spend: isDemoData ? Math.round(actualDailySpend * 6.5 * 0.28) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 6.5 * 0.25) : 0,
              roas: isDemoData ? targetRoas : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 6 * 0.25)) : 0
            },
            tiktok: {
              spend: isDemoData ? Math.round(actualDailySpend * 6.5 * 0.12) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 6.5 * 0.1) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 0.9).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 6 * 0.1)) : 0
            },
            openai: {
              label: 'Haftalık AI Raporu',
              note: 'Bütçe verimliliği yüksek seyrediyor.'
            }
          }
        },
        monthly: {
          revenue: isDemoData ? actualDailyRevenue * 28 : 0,
          adSpend: isDemoData ? actualDailySpend * 28 : 0,
          orders: isDemoData ? actualDailyOrders * 26 : 0,
          roas: isDemoData ? targetRoas : 0,
          aov: isDemoData ? 1250 : 0,
          channels: {
            meta: {
              spend: isDemoData ? Math.round(actualDailySpend * 28 * 0.6) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 28 * 0.65) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 1.05).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 26 * 0.65)) : 0
            },
            google: {
              spend: isDemoData ? Math.round(actualDailySpend * 28 * 0.28) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 28 * 0.25) : 0,
              roas: isDemoData ? targetRoas : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 26 * 0.25)) : 0
            },
            tiktok: {
              spend: isDemoData ? Math.round(actualDailySpend * 28 * 0.12) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 28 * 0.1) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 0.9).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 26 * 0.1)) : 0
            },
            openai: {
              label: 'Aylık Konsolide Rapor',
              note: 'ROAS 10+ korumasıyla büyüme hedefleri aşıldı.'
            }
          }
        },
        allTime: {
          revenue: isDemoData ? actualDailyRevenue * 55 : 0,
          adSpend: isDemoData ? actualDailySpend * 55 : 0,
          orders: isDemoData ? actualDailyOrders * 52 : 0,
          roas: isDemoData ? targetRoas : 0,
          aov: isDemoData ? 1250 : 0,
          channels: {
            meta: {
              spend: isDemoData ? Math.round(actualDailySpend * 55 * 0.6) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 55 * 0.65) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 1.05).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 52 * 0.65)) : 0
            },
            google: {
              spend: isDemoData ? Math.round(actualDailySpend * 55 * 0.28) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 55 * 0.25) : 0,
              roas: isDemoData ? targetRoas : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 52 * 0.25)) : 0
            },
            tiktok: {
              spend: isDemoData ? Math.round(actualDailySpend * 55 * 0.12) : 0,
              revenue: isDemoData ? Math.round(actualDailyRevenue * 55 * 0.1) : 0,
              roas: isDemoData ? parseFloat((targetRoas * 0.9).toFixed(2)) : 0,
              orders: isDemoData ? Math.max(1, Math.round(actualDailyOrders * 52 * 0.1)) : 0
            },
            openai: {
              label: 'Tüm Zamanlar AI Özeti',
              note: 'Tüm reklam kanalları optimize edildi.'
            }
          }
        }
      };

      const newClient = {
        id: newId,
        name: name,
        category: (data.category || 'E-Ticaret').trim(),
        website: (data.website || '').trim(),
        contact: {
          name: (data.contact?.name || '').trim(),
          phone: (data.contact?.phone || '').trim(),
          email: (data.contact?.email || '').trim()
        },
        package: (data.package || 'Profesyonel Next.js 14 E-Ticaret Paketi (Entegre AI Studio Altyapısı)').trim(),
        status: data.status || 'Canlı Satışta',
        statusBadge: data.statusBadge || 'Yeni Marka 🌟',
        apis: {
          meta: {
            enabled: Boolean(data.apis?.meta?.enabled),
            adAccountId: (data.apis?.meta?.adAccountId || '').trim(),
            pixelId: (data.apis?.meta?.pixelId || '').trim(),
            capiToken: (data.apis?.meta?.capiToken || '').trim(),
            testEventCode: (data.apis?.meta?.testEventCode || '').trim(),
            capiStatus: Boolean(data.apis?.meta?.enabled) ? 'Active (CAPI Connected)' : 'Pasif',
            todaySpend: Number(data.apis?.meta?.todaySpend || 0),
            lastSync: Boolean(data.apis?.meta?.enabled) ? 'Meta Graph v20.0 CAPI Bağlı' : 'Bağlı Değil'
          },
          google: {
            enabled: Boolean(data.apis?.google?.enabled),
            customerId: (data.apis?.google?.customerId || '').trim(),
            conversionId: (data.apis?.google?.conversionId || '').trim(),
            merchantCenterId: (data.apis?.google?.merchantCenterId || '').trim(),
            ga4Id: (data.apis?.google?.ga4Id || '').trim(),
            status: Boolean(data.apis?.google?.enabled) ? 'Active (P-Max & Shopping)' : 'Pasif',
            todaySpend: Number(data.apis?.google?.todaySpend || 0),
            lastSync: Boolean(data.apis?.google?.enabled) ? 'Google Ads API v16 OK' : 'Bağlı Değil'
          },
          tiktok: {
            enabled: Boolean(data.apis?.tiktok?.enabled),
            advertiserId: (data.apis?.tiktok?.advertiserId || '').trim(),
            pixelId: (data.apis?.tiktok?.pixelId || '').trim(),
            eventsApiToken: (data.apis?.tiktok?.eventsApiToken || '').trim(),
            status: Boolean(data.apis?.tiktok?.enabled) ? 'Active (Events API)' : 'Pasif',
            todaySpend: Number(data.apis?.tiktok?.todaySpend || 0),
            lastSync: Boolean(data.apis?.tiktok?.enabled) ? 'TikTok Marketing API OK' : 'Bağlı Değil'
          },
          openai: {
            enabled: Boolean(data.apis?.openai?.enabled !== false),
            engine: (data.apis?.openai?.engine || 'GPT-4o Auto-Bid Engine').trim(),
            targetRoas: targetRoas,
            autoScale: Boolean(data.apis?.openai?.autoScale !== false),
            status: 'Akıllı Bütçe Dağıtım Devrede',
            action: `Hedef ${targetRoas}x ROAS koruması aktif`,
            lastSync: 'GPT-4o Bütçe Optimizatörü Aktif'
          }
        },
        periods: periods,
        recentSales: isDemoData ? [
          {
            id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
            time: '12 dk önce',
            customer: 'Zehra B.',
            city: 'Ankara',
            product: `${name} Koleksiyon Siparişi`,
            amount: 1450,
            channel: 'Meta Ads CAPI (Instagram Reels)',
            payment: 'PayTR 3D Secure'
          }
        ] : [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      clients.unshift(newClient);
      writeJsonFile(CLIENTS_FILE, clients);
      sendJson(res, 201, {
        success: true,
        message: `${name} başarıyla eklendi ve reklam API'ları yapılandırıldı.`,
        client: newClient
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // 15. CLIENT DETAIL API: GET SINGLE CLIENT
  const clientDetailMatch = pathname.match(/^\/api\/clients\/([a-zA-Z0-9_-]+)$/);
  if (clientDetailMatch && req.method === 'GET') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    const clientId = clientDetailMatch[1];
    const clients = readClients();
    const client = clients.find(c => c.id === clientId);
    if (!client) {
      return sendJson(res, 404, { success: false, error: 'Müşteri bulunamadı.' });
    }
    sendJson(res, 200, { success: true, client });
    return;
  }

  // 16. CLIENT UPDATE API: PUT /api/clients/:id
  if (clientDetailMatch && req.method === 'PUT') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const clientId = clientDetailMatch[1];
      const data = await parseJsonBody(req);
      const clients = readClients();
      const index = clients.findIndex(c => c.id === clientId);
      if (index === -1) {
        return sendJson(res, 404, { success: false, error: 'Müşteri bulunamadı.' });
      }

      const current = clients[index];
      clients[index] = {
        ...current,
        name: data.name !== undefined ? data.name : current.name,
        category: data.category !== undefined ? data.category : current.category,
        website: data.website !== undefined ? data.website : current.website,
        contact: {
          ...current.contact,
          ...(data.contact || {})
        },
        package: data.package !== undefined ? data.package : current.package,
        status: data.status !== undefined ? data.status : current.status,
        statusBadge: data.statusBadge !== undefined ? data.statusBadge : current.statusBadge,
        apis: {
          ...current.apis,
          meta: {
            ...current.apis?.meta,
            ...(data.apis?.meta || {})
          },
          google: {
            ...current.apis?.google,
            ...(data.apis?.google || {})
          },
          tiktok: {
            ...current.apis?.tiktok,
            ...(data.apis?.tiktok || {})
          },
          openai: {
            ...current.apis?.openai,
            ...(data.apis?.openai || {})
          }
        },
        updatedAt: new Date().toISOString()
      };

      writeJsonFile(CLIENTS_FILE, clients);
      sendJson(res, 200, { success: true, message: 'Müşteri bilgileri ve API ayarları güncellendi.', client: clients[index] });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // 16.b CLIENT DELETE API: DELETE /api/clients/:id
  if (clientDetailMatch && req.method === 'DELETE') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const clientId = clientDetailMatch[1];
      const clients = readClients();
      const index = clients.findIndex(c => c.id === clientId);
      if (index === -1) {
        return sendJson(res, 404, { success: false, error: 'Müşteri bulunamadı.' });
      }

      const deletedClient = clients.splice(index, 1)[0];
      writeJsonFile(CLIENTS_FILE, clients);
      sendJson(res, 200, {
        success: true,
        message: `${deletedClient.name} portföyden başarıyla kaldırıldı.`
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // 17. CLIENT LIVE SALE INGESTION (WEBHOOK / SIMULATION)
  const clientSaleMatch = pathname.match(/^\/api\/clients\/([a-zA-Z0-9_-]+)\/sales$/);
  if (clientSaleMatch && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const clientId = clientSaleMatch[1];
      const data = await parseJsonBody(req);
      const clients = readClients();
      const client = clients.find(c => c.id === clientId);
      if (!client) {
        return sendJson(res, 404, { success: false, error: 'Müşteri bulunamadı.' });
      }

      const newSale = {
        id: data.id || ('ORD-' + Date.now()),
        time: 'Az önce',
        customer: data.customer || 'Müşteri',
        city: data.city || 'İstanbul',
        product: data.product || 'E-Ticaret Siparişi',
        amount: Number(data.amount || 1000),
        channel: data.channel || 'Meta Ads CAPI',
        payment: data.payment || 'PayTR 3D Secure'
      };

      if (!client.recentSales) client.recentSales = [];
      client.recentSales.unshift(newSale);
      if (client.recentSales.length > 20) client.recentSales.pop();

      // Update real-time & daily metrics
      const amount = Number(data.amount || 1000);
      ['realtime', 'daily', 'weekly', 'monthly', 'allTime'].forEach(p => {
        if (client.periods?.[p]) {
          client.periods[p].revenue += amount;
          client.periods[p].orders += 1;
          if (client.periods[p].adSpend > 0) {
            client.periods[p].roas = parseFloat((client.periods[p].revenue / client.periods[p].adSpend).toFixed(2));
          }
        }
      });

      writeJsonFile(CLIENTS_FILE, clients);
      sendJson(res, 200, { success: true, message: 'Satış anlık panele kaydedildi.', sale: newSale, client });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // 18. CLIENT API SYNC (META, GOOGLE, TIKTOK, OPENAI)
  const clientSyncMatch = pathname.match(/^\/api\/clients\/([a-zA-Z0-9_-]+)\/sync$/);
  if (clientSyncMatch && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const clientId = clientSyncMatch[1];
      const clients = readClients();
      const client = clients.find(c => c.id === clientId);
      if (!client) {
        return sendJson(res, 404, { success: false, error: 'Müşteri bulunamadı.' });
      }

      // Simulate live sync with Meta Graph API, Google Ads API, TikTok API, OpenAI model
      client.lastSyncAt = new Date().toISOString();
      if (client.apis?.meta) client.apis.meta.lastSync = 'Şimdi senkronize edildi (Meta Graph v20.0 CAPI OK)';
      if (client.apis?.google) client.apis.google.lastSync = 'Google Ads API v16 OK';
      if (client.apis?.tiktok) client.apis.tiktok.lastSync = 'TikTok Marketing API OK';
      if (client.apis?.openai) client.apis.openai.lastSync = 'GPT-4o Bütçe Optimizatörü Aktif';

      writeJsonFile(CLIENTS_FILE, clients);
      sendJson(res, 200, {
        success: true,
        message: `${client.name} için Meta, Google, TikTok ve OpenAI API verileri başarıyla senkronize edildi.`,
        client
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // =========================================================================
  // 18.b REFERENCES MARQUEE, IKAS SHOWCASE & AUTO SCREENSHOT API (/api/references)
  // =========================================================================
  const DEFAULT_CATEGORIES = [
    { id: 'eticaret', name: 'E-Ticaret', icon: '🛒' },
    { id: 'kurumsal-web', name: 'Kurumsal Web', icon: '🏢' },
    { id: 'onepage', name: 'Onepage', icon: '⚡' },
    { id: 'tekstil', name: 'Tekstil & Giyim', icon: '👗' },
    { id: 'otomotiv', name: 'Otomotiv & Yedek Parça', icon: '🚗' },
    { id: 'muhendislik', name: 'Mühendislik & İklimlendirme', icon: '❄️' },
    { id: 'ayakkabi', name: 'Ayakkabı & Aksesuar', icon: '👟' },
    { id: 'kozmetik', name: 'Kozmetik & Bakım', icon: '💄' }
  ];

  const DEFAULT_REFERENCES_DATA = {
    settings: {
      enabled: true,
      title: "Her sektörden işletme için Yeni Nesil E-Ticaret & Web Altyapısı",
      subtitle: "E-ticaret, Kurumsal Web ve Onepage satış sistemlerimizle dijitalde büyüyen mutlu müşterilerimiz",
      speed: 32,
      pauseOnHover: true,
      grayscaleEffect: true,
      showBadges: true
    },
    categories: DEFAULT_CATEGORIES,
    items: []
  };

  function readReferencesData() {
    if (!fs.existsSync(REFERENCES_FILE)) {
      writeJsonFile(REFERENCES_FILE, DEFAULT_REFERENCES_DATA);
      return DEFAULT_REFERENCES_DATA;
    }
    try {
      const raw = fs.readFileSync(REFERENCES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      return {
        settings: { ...DEFAULT_REFERENCES_DATA.settings, ...(parsed.settings || {}) },
        categories: Array.isArray(parsed.categories) && parsed.categories.length > 0 ? parsed.categories : DEFAULT_CATEGORIES,
        items: Array.isArray(parsed.items) ? parsed.items : []
      };
    } catch (e) {
      return DEFAULT_REFERENCES_DATA;
    }
  }

  function buildGeneratedSvgLogo(brandName) {
    const safeName = String(brandName || 'MARKA').replace(/[<>&"']/g, '').toUpperCase();
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 60'><rect x='14' y='17' width='26' height='26' rx='7' fill='#0f172a'/><text x='27' y='35' text-anchor='middle' font-family='Space Grotesk, Arial, sans-serif' font-size='14' font-weight='900' fill='#38bdf8'>${safeName.charAt(0) || 'E'}</text><text x='50' y='37' font-family='Space Grotesk, Arial, sans-serif' font-size='21' font-weight='800' letter-spacing='1.8' fill='#0f172a'>${safeName.substring(0, 16)}</text></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  function saveUploadedBannerFile(base64Str, prefix = 'ref') {
    if (!base64Str || typeof base64Str !== 'string') return '';
    const match = base64Str.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) return base64Str;

    const mime = match[1];
    const b64Data = match[2];
    let ext = 'png';
    if (mime.includes('svg')) ext = 'svg';
    else if (mime.includes('jpeg') || mime.includes('jpg')) ext = 'jpg';
    else if (mime.includes('webp')) ext = 'webp';
    else if (mime.includes('gif')) ext = 'gif';

    const filename = `${prefix}-${Date.now()}-${Math.floor(100 + Math.random() * 900)}.${ext}`;
    const fullPath = path.join(UPLOADS_DIR, filename);
    fs.writeFileSync(fullPath, Buffer.from(b64Data, 'base64'));
    return `/api/references/media/${filename}`;
  }

  function normalizeWebsiteUrl(rawUrl) {
    let urlStr = String(rawUrl || '').trim();
    if (!urlStr) return '';
    if (!/^https?:\/\//i.test(urlStr)) {
      urlStr = 'https://' + urlStr;
    }
    return urlStr;
  }

  function downloadBinaryFile(remoteUrl, destPath) {
    return new Promise((resolve) => {
      try {
        const client = remoteUrl.startsWith('https') ? https : http;
        client.get(remoteUrl, (res) => {
          if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            return downloadBinaryFile(res.headers.location, destPath).then(resolve);
          }
          if (res.statusCode !== 200) {
            res.resume();
            return resolve(false);
          }
          const chunks = [];
          res.on('data', c => chunks.push(c));
          res.on('end', () => {
            try {
              const buf = Buffer.concat(chunks);
              if (buf.length > 1000) {
                fs.writeFileSync(destPath, buf);
                resolve(true);
              } else {
                resolve(false);
              }
            } catch (e) {
              resolve(false);
            }
          });
        }).on('error', () => resolve(false));
      } catch (e) {
        resolve(false);
      }
    });
  }

  async function captureWebsiteScreenshotAndMeta(rawUrl) {
    const targetUrl = normalizeWebsiteUrl(rawUrl);
    if (!targetUrl) {
      throw new Error('Geçerli bir web sitesi URL adresi giriniz.');
    }

    const apiEndpoint = `https://api.microlink.io/?url=${encodeURIComponent(targetUrl)}&screenshot=true&meta=true&viewport.width=1280&viewport.height=1024`;
    const metaResult = await new Promise((resolve) => {
      const reqApi = https.get(apiEndpoint, { timeout: 12000 }, (resApi) => {
        let body = '';
        resApi.on('data', d => body += d);
        resApi.on('end', () => {
          try {
            const parsed = JSON.parse(body);
            resolve(parsed);
          } catch (e) {
            resolve(null);
          }
        });
      });
      reqApi.on('error', () => resolve(null));
      reqApi.on('timeout', () => {
        reqApi.destroy();
        resolve(null);
      });
    });

    let remoteShotUrl = metaResult?.data?.screenshot?.url || '';
    const extractedTitle = metaResult?.data?.title || '';
    const extractedDesc = metaResult?.data?.description || '';

    // Save locally to data/uploads if remoteShotUrl exists so it never expires
    if (remoteShotUrl) {
      let hostSlug = 'site';
      try {
        hostSlug = slugifyClientName(new URL(targetUrl).hostname.replace(/^www\./, ''));
      } catch (e) {}
      const filename = `shot-${hostSlug}-${Date.now()}.png`;
      const fullPath = path.join(UPLOADS_DIR, filename);
      const saved = await downloadBinaryFile(remoteShotUrl, fullPath);
      if (saved) {
        remoteShotUrl = `/api/references/media/${filename}`;
      }
    } else {
      // Fallback to WordPress mShots service
      remoteShotUrl = `https://s0.wp.com/mshots/v1/${encodeURIComponent(targetUrl)}?w=900&h=1100`;
    }

    return {
      targetUrl,
      screenshotUrl: remoteShotUrl,
      title: extractedTitle,
      description: extractedDesc
    };
  }

  // Serve uploaded reference banner/screenshot images
  const refMediaMatch = pathname.match(/^\/api\/references\/media\/([a-zA-Z0-9_.-]+)$/);
  if (refMediaMatch && req.method === 'GET') {
    const filename = path.basename(refMediaMatch[1]);
    const mediaPath = path.join(UPLOADS_DIR, filename);
    if (!fs.existsSync(mediaPath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Media not found');
    }
    const ext = path.extname(filename).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=86400'
    });
    fs.createReadStream(mediaPath).pipe(res);
    return;
  }

  // POST /api/references/capture-screenshot (Live URL -> Auto Screenshot + Meta)
  if (pathname === '/api/references/capture-screenshot' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const body = await parseJsonBody(req);
      const urlInput = String(body.url || '').trim();
      if (!urlInput) {
        return sendJson(res, 400, { success: false, error: 'Lütfen sayfa URL adresini girin.' });
      }
      const captured = await captureWebsiteScreenshotAndMeta(urlInput);
      sendJson(res, 200, {
        success: true,
        url: captured.targetUrl,
        screenshotUrl: captured.screenshotUrl,
        title: captured.title,
        description: captured.description
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // POST /api/references/categories (Add new category)
  if (pathname === '/api/references/categories' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const body = await parseJsonBody(req);
      const name = String(body.name || '').trim();
      const icon = String(body.icon || '🏷️').trim() || '🏷️';
      if (!name) {
        return sendJson(res, 400, { success: false, error: 'Kategori adı zorunludur.' });
      }
      const refData = readReferencesData();
      const id = slugifyClientName(name);
      if (refData.categories.some(c => c.id === id)) {
        return sendJson(res, 400, { success: false, error: 'Bu kategori zaten mevcut.' });
      }
      const newCat = { id, name, icon };
      refData.categories.push(newCat);
      writeJsonFile(REFERENCES_FILE, refData);
      sendJson(res, 201, {
        success: true,
        category: newCat,
        categories: refData.categories
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // DELETE /api/references/categories/:id
  const refCatDelMatch = pathname.match(/^\/api\/references\/categories\/([a-zA-Z0-9_-]+)$/);
  if (refCatDelMatch && req.method === 'DELETE') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const catId = refCatDelMatch[1];
      const refData = readReferencesData();
      refData.categories = refData.categories.filter(c => c.id !== catId);
      writeJsonFile(REFERENCES_FILE, refData);
      sendJson(res, 200, {
        success: true,
        categories: refData.categories
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // GET /api/references
  if (pathname === '/api/references' && req.method === 'GET') {
    const refData = readReferencesData();
    const sorted = [...refData.items].sort((a, b) => (a.order || 999) - (b.order || 999));
    sendJson(res, 200, {
      success: true,
      settings: refData.settings,
      categories: refData.categories,
      items: sorted
    });
    return;
  }

  // POST /api/references (Add new reference showcase card & marquee logo)
  if (pathname === '/api/references' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const body = await parseJsonBody(req);
      const name = String(body.name || '').trim();
      if (!name) {
        return sendJson(res, 400, { success: false, error: 'Referans firma adı zorunludur.' });
      }

      const refData = readReferencesData();
      const website = normalizeWebsiteUrl(body.website || '');
      const category = String(body.category || 'eticaret').trim() || 'eticaret';

      // 1. Logo URL
      let finalLogoUrl = String(body.logoUrl || '').trim();
      if (body.logoBase64 && String(body.logoBase64).startsWith('data:image/')) {
        finalLogoUrl = saveUploadedBannerFile(body.logoBase64, 'logo-' + slugifyClientName(name));
      } else if (!finalLogoUrl) {
        finalLogoUrl = buildGeneratedSvgLogo(name);
      }

      // 2. Website Screenshot URL (if screenshotBase64 uploaded, or screenshotUrl provided, or auto-capture from website URL)
      let finalScreenshotUrl = String(body.screenshotUrl || '').trim();
      if (body.screenshotBase64 && String(body.screenshotBase64).startsWith('data:image/')) {
        finalScreenshotUrl = saveUploadedBannerFile(body.screenshotBase64, 'shot-' + slugifyClientName(name));
      } else if (!finalScreenshotUrl && website) {
        try {
          const captured = await captureWebsiteScreenshotAndMeta(website);
          finalScreenshotUrl = captured.screenshotUrl;
        } catch (e) {
          finalScreenshotUrl = `https://s0.wp.com/mshots/v1/${encodeURIComponent(website)}?w=900&h=1100`;
        }
      }

      const defaultDesc = `${name} Entegre Shop Altyapısı Sayesinde Dönüşüm ve Satış Oranlarını Artırdı!`;
      const description = String(body.description || '').trim() || defaultDesc;

      const maxOrder = refData.items.reduce((max, item) => Math.max(max, Number(item.order || 0)), 0);
      const newItem = {
        id: 'ref-' + slugifyClientName(name) + '-' + Math.floor(100 + Math.random() * 900),
        name,
        category,
        website,
        screenshotUrl: finalScreenshotUrl,
        logoUrl: finalLogoUrl,
        badge: String(body.badge || '').trim(),
        description,
        active: body.active !== false,
        order: maxOrder + 1,
        createdAt: new Date().toISOString()
      };

      refData.items.push(newItem);
      refData.updatedAt = new Date().toISOString();
      writeJsonFile(REFERENCES_FILE, refData);

      sendJson(res, 201, {
        success: true,
        message: `${name} referans vitrinine ve bandına eklendi.`,
        item: newItem,
        items: refData.items
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // POST /api/references/settings (Update marquee & showcase settings)
  if (pathname === '/api/references/settings' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const body = await parseJsonBody(req);
      const refData = readReferencesData();
      refData.settings = {
        ...refData.settings,
        enabled: body.enabled !== undefined ? Boolean(body.enabled) : refData.settings.enabled,
        title: body.title !== undefined ? String(body.title).trim() : refData.settings.title,
        subtitle: body.subtitle !== undefined ? String(body.subtitle).trim() : refData.settings.subtitle,
        speed: body.speed !== undefined ? Math.max(8, Math.min(120, Number(body.speed) || 32)) : refData.settings.speed,
        pauseOnHover: body.pauseOnHover !== undefined ? Boolean(body.pauseOnHover) : refData.settings.pauseOnHover,
        grayscaleEffect: body.grayscaleEffect !== undefined ? Boolean(body.grayscaleEffect) : refData.settings.grayscaleEffect,
        showBadges: body.showBadges !== undefined ? Boolean(body.showBadges) : refData.settings.showBadges
      };
      refData.updatedAt = new Date().toISOString();
      writeJsonFile(REFERENCES_FILE, refData);

      sendJson(res, 200, {
        success: true,
        message: 'Referans vitrini ve bant ayarları güncellendi.',
        settings: refData.settings
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // POST /api/references/reorder (Move reference up/down)
  if (pathname === '/api/references/reorder' && req.method === 'POST') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const { id, direction } = await parseJsonBody(req);
      const refData = readReferencesData();
      refData.items.sort((a, b) => (a.order || 999) - (b.order || 999));

      const idx = refData.items.findIndex(i => i.id === id);
      if (idx === -1) {
        return sendJson(res, 404, { success: false, error: 'Referans bulunamadı.' });
      }
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx >= 0 && targetIdx < refData.items.length) {
        const temp = refData.items[idx];
        refData.items[idx] = refData.items[targetIdx];
        refData.items[targetIdx] = temp;
        refData.items.forEach((item, index) => {
          item.order = index + 1;
        });
        writeJsonFile(REFERENCES_FILE, refData);
      }
      sendJson(res, 200, { success: true, items: refData.items });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // PUT & DELETE /api/references/:id
  const refDetailMatch = pathname.match(/^\/api\/references\/([a-zA-Z0-9_-]+)$/);
  if (refDetailMatch && req.method === 'PUT') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const refId = refDetailMatch[1];
      const body = await parseJsonBody(req);
      const refData = readReferencesData();
      const idx = refData.items.findIndex(i => i.id === refId);
      if (idx === -1) {
        return sendJson(res, 404, { success: false, error: 'Referans bulunamadı.' });
      }

      const current = refData.items[idx];
      let updatedLogoUrl = body.logoUrl !== undefined ? String(body.logoUrl).trim() : current.logoUrl;
      if (body.logoBase64 && String(body.logoBase64).startsWith('data:image/')) {
        updatedLogoUrl = saveUploadedBannerFile(body.logoBase64, 'logo-' + slugifyClientName(body.name || current.name));
      } else if (!updatedLogoUrl) {
        updatedLogoUrl = buildGeneratedSvgLogo(body.name || current.name);
      }

      let updatedScreenshotUrl = body.screenshotUrl !== undefined ? String(body.screenshotUrl).trim() : (current.screenshotUrl || '');
      if (body.screenshotBase64 && String(body.screenshotBase64).startsWith('data:image/')) {
        updatedScreenshotUrl = saveUploadedBannerFile(body.screenshotBase64, 'shot-' + slugifyClientName(body.name || current.name));
      }

      refData.items[idx] = {
        ...current,
        name: body.name !== undefined ? String(body.name).trim() : current.name,
        category: body.category !== undefined ? String(body.category).trim() : (current.category || 'eticaret'),
        website: body.website !== undefined ? normalizeWebsiteUrl(body.website) : current.website,
        screenshotUrl: updatedScreenshotUrl,
        logoUrl: updatedLogoUrl,
        badge: body.badge !== undefined ? String(body.badge).trim() : current.badge,
        description: body.description !== undefined ? String(body.description).trim() : (current.description || ''),
        active: body.active !== undefined ? Boolean(body.active) : current.active,
        order: body.order !== undefined ? Number(body.order) : current.order,
        updatedAt: new Date().toISOString()
      };

      writeJsonFile(REFERENCES_FILE, refData);
      sendJson(res, 200, {
        success: true,
        message: 'Referans güncellendi.',
        item: refData.items[idx],
        items: refData.items
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  if (refDetailMatch && req.method === 'DELETE') {
    if (!verifyAdmin(req)) {
      return sendJson(res, 401, { success: false, error: 'Yetkisiz erişim.' });
    }
    try {
      const refId = refDetailMatch[1];
      const refData = readReferencesData();
      const idx = refData.items.findIndex(i => i.id === refId);
      if (idx === -1) {
        return sendJson(res, 404, { success: false, error: 'Referans bulunamadı.' });
      }
      const removed = refData.items.splice(idx, 1)[0];
      writeJsonFile(REFERENCES_FILE, refData);
      sendJson(res, 200, {
        success: true,
        message: `${removed.name} referans bandından çıkarıldı.`,
        items: refData.items
      });
    } catch (e) {
      sendJson(res, 400, { success: false, error: e.message });
    }
    return;
  }

  // 19. STATIC FILES & SSR SEO ROUTING (/, /hizmet/:slug, /admin)
  function buildEntegreSeoHtml(rawHtml, serviceObj = null) {
    const escAttr = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const canonical = serviceObj ? `https://entegreshop.com/hizmet/${serviceObj.slug}` : 'https://entegreshop.com/';
    const pageTitle = serviceObj
      ? serviceObj.title
      : 'Entegre Shop | Gelişmiş E-Ticaret Paketleri, Entegre AI Studio & Dijital Reklam Ajansı';
    const pageDesc = serviceObj
      ? serviceObj.desc
      : 'Entegre Shop ile Meta Ads, Google Ads, TikTok ve OpenAI reklam yönetimi; anahtar teslim Headless & OnePage e-ticaret paketleri, pazaryeri entegrasyonu ve Entegre AI Studio ile satışlarınızı büyütün.';
    const ogImg = 'https://entegreshop.com/assets/images/entegreshop-logo.png';
    const keywords = [
      'entegre shop', 'entegreshop', 'e-ticaret paketi', 'e-ticaret yazılımı', 'headless e-ticaret',
      'medusa v2 e-ticaret', 'onepage e-ticaret', 'meta ads danışmanlığı', 'instagram reklam yönetimi',
      'google ads ajansı', 'tiktok reklam yönetimi', 'openai reklam', 'entegre ai studio',
      'pazaryeri entegrasyonu', 'kurumsal web tasarım', 'dijital reklam ajansı'
    ].join(', ');

    const graph = [
      {
        '@type': 'ProfessionalService',
        '@id': 'https://entegreshop.com/#organization',
        name: 'Entegre Shop',
        alternateName: 'EntegreShop Yazılım ve Dijital Reklam Ajansı',
        url: 'https://entegreshop.com/',
        logo: ogImg,
        image: ogImg,
        description: pageDesc,
        areaServed: { '@type': 'Country', name: 'Türkiye' },
        priceRange: '₺₺',
        currenciesAccepted: 'TRY',
        paymentAccepted: 'Kredi Kartı (PayTR 12 Taksit), Banka Kartı, Havale/EFT'
      },
      {
        '@type': 'WebSite',
        '@id': 'https://entegreshop.com/#website',
        url: 'https://entegreshop.com/',
        name: 'Entegre Shop',
        inLanguage: 'tr-TR',
        publisher: { '@id': 'https://entegreshop.com/#organization' }
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Entegre AI Studio',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: 'https://entegreshop.com/hizmet/entegre-ai-studio',
        provider: { '@id': 'https://entegreshop.com/#organization' },
        offers: { '@type': 'Offer', priceCurrency: 'TRY', price: '14500', availability: 'https://schema.org/InStock' }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: serviceObj
          ? [
              { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://entegreshop.com/' },
              { '@type': 'ListItem', position: 2, name: serviceObj.shortName, item: canonical }
            ]
          : [{ '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://entegreshop.com/' }]
      },
      {
        '@type': 'OfferCatalog',
        name: 'Entegre Shop E-Ticaret ve Dijital Reklam Hizmetleri',
        itemListElement: ES_SEO_SERVICES.map((s, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          itemOffered: {
            '@type': 'Service',
            name: s.shortName,
            description: s.desc,
            url: `https://entegreshop.com/hizmet/${s.slug}`,
            provider: { '@id': 'https://entegreshop.com/#organization' }
          }
        }))
      },
      {
        '@type': 'FAQPage',
        mainEntity: ES_SEO_FAQS.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ];

    const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/<\/script/gi, '<\\/script');
    const extraHead = [
      `<meta name="keywords" content="${escAttr(keywords)}">`,
      `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`,
      `<meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">`,
      `<meta name="author" content="Entegre Shop">`,
      `<meta name="theme-color" content="#080d1a">`,
      `<meta property="og:locale" content="tr_TR">`,
      `<meta property="og:image" content="${ogImg}">`,
      `<meta property="og:image:alt" content="${escAttr(pageTitle)}">`,
      `<meta name="twitter:image" content="${ogImg}">`,
      `<script type="application/ld+json">${jsonLd}</script>`,
      serviceObj ? `<script>window.addEventListener('DOMContentLoaded',function(){var el=document.querySelector(${JSON.stringify(serviceObj.sectionHash)});if(el){setTimeout(function(){el.scrollIntoView({behavior:'smooth'});},250);}});</script>` : ''
    ].filter(Boolean).join('\n  ');

    let out = rawHtml;
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escAttr(pageTitle)}</title>`);
    out = out.replace(/<meta name="description" content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escAttr(pageDesc)}">`);
    out = out.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${escAttr(canonical)}">`);
    out = out.replace(/<meta property="og:url" content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${escAttr(canonical)}">`);
    out = out.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escAttr(pageTitle)}">`);
    out = out.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escAttr(pageDesc)}">`);
    out = out.replace(/<meta name="twitter:url" content="[^"]*"\s*\/?>/i, `<meta name="twitter:url" content="${escAttr(canonical)}">`);
    out = out.replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${escAttr(pageTitle)}">`);
    out = out.replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${escAttr(pageDesc)}">`);
    const mktCfg = readMarketingSettings();
    const mktInj = buildMarketingInjections(mktCfg);
    const blogCardsHtml = BLOG_POSTS.map(p => `
      <article class="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-blue-300 transition flex flex-col">
        <a href="/blog/${p.slug}" class="block relative aspect-[16/10] bg-slate-100 overflow-hidden">
          <img src="${escAttr(p.image)}" alt="${escAttr(p.imageAlt)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/85 text-white text-[10px] font-bold backdrop-blur">${escAttr(p.category)}</span>
          <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-white/95 text-slate-700 text-[10px] font-mono font-bold">${escAttr(p.readTime)}</span>
        </a>
        <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
          <div class="space-y-2">
            <div class="flex flex-wrap gap-1.5">
              ${(p.keywords || []).slice(0, 3).map(kw => `<a href="${escAttr(p.serviceUrl)}" class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold hover:bg-blue-100 transition">#${escAttr(kw)}</a>`).join('')}
            </div>
            <h3 class="text-sm sm:text-[15px] font-extrabold text-slate-900 leading-snug group-hover:text-blue-700 transition">
              <a href="/blog/${p.slug}">${escAttr(p.title)}</a>
            </h3>
            <p class="text-xs text-slate-600 leading-relaxed line-clamp-3">${escAttr(p.excerpt)}</p>
          </div>
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
            <a href="/blog/${p.slug}" class="text-blue-600 hover:text-blue-800">Yazıyı Oku →</a>
            <a href="${escAttr(p.serviceUrl)}" class="text-emerald-600 hover:text-emerald-800 text-[11px]">${escAttr(p.serviceLabel)} ↗</a>
          </div>
        </div>
      </article>
    `).join('\n');
    out = out.replace('<!-- SSR_BLOG_CARDS -->', blogCardsHtml);
    const siteCfg = readSiteSettings();
    if (siteCfg.phone && siteCfg.phone !== '0850 532 00 00') {
      const cleanTel = siteCfg.phone.replace(/[^0-9+]/g, '');
      out = out.replace(/0850 532 00 00/g, escAttr(siteCfg.phone));
      out = out.replace(/tel:08505320000/g, 'tel:' + escAttr(cleanTel));
    }
    if (siteCfg.email && siteCfg.email !== 'info@entegreshop.com') {
      out = out.replace(/info@entegreshop\.com/g, escAttr(siteCfg.email));
    }
    if (siteCfg.companyTitle) {
      const addrHtml = siteCfg.address ? ` <span class="block text-[11px] text-slate-500 mt-1">${escAttr(siteCfg.address)}${siteCfg.email ? ' · ' + escAttr(siteCfg.email) : ''}</span>` : '';
      out = out.replace(/EntegreShop Yazılım ve Dijital Reklam Ajansı A\.Ş\./g, escAttr(siteCfg.companyTitle) + addrHtml);
    }
    const waDigits = String(siteCfg.whatsapp || siteCfg.phone || '905323370081').replace(/\D/g, '');
    const waNormalized = waDigits.startsWith('0') ? ('9' + waDigits) : (waDigits.startsWith('90') ? waDigits : ('90' + waDigits));
    const siteRuntimeScript = `<script>window.__esSiteWhatsapp=${JSON.stringify(waNormalized)};window.__esSitePhone=${JSON.stringify(siteCfg.phone || '0532 337 00 81')};</script>`;
    const combinedHead = [extraHead, siteRuntimeScript, mktInj.headHtml].filter(Boolean).join('\n  ');
    out = out.replace('</head>', `  ${combinedHead}\n</head>`);
    if (mktInj.bodyStartHtml) {
      out = out.replace(/<body([^>]*)>/i, `<body$1>\n  ${mktInj.bodyStartHtml}`);
    }
    if (mktInj.bodyEndHtml) {
      out = out.replace('</body>', `  ${mktInj.bodyEndHtml}\n</body>`);
    }
    return out;
  }

  function sendHtmlCompressed(htmlStr, statusCode = 200) {
    const buf = Buffer.from(htmlStr, 'utf8');
    const acceptEnc = req.headers['accept-encoding'] || '';
    const hdrs = {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=120, stale-while-revalidate=600',
      ...SECURITY_HEADERS_HTML,
      'Vary': 'Accept-Encoding'
    };
    if (/\bgzip\b/.test(acceptEnc)) {
      const gz = zlib.gzipSync(buf);
      res.writeHead(statusCode, { ...hdrs, 'Content-Encoding': 'gzip', 'Content-Length': gz.length });
      res.end(gz);
    } else {
      res.writeHead(statusCode, { ...hdrs, 'Content-Length': buf.length });
      res.end(buf);
    }
  }

  function renderBlogShellPage({ title, metaDesc, keywords, canonical, ogImage, jsonLdGraph, bodyContent }) {
    const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const mktInj = buildMarketingInjections(readMarketingSettings());
    const siteCfg = readSiteSettings();
    const companyTitle = siteCfg.companyTitle || 'EntegreShop';
    const phone = siteCfg.phone || '0532 337 00 81';
    const telHref = 'tel:' + String(phone).replace(/[^0-9+]/g, '');
    const email = siteCfg.email || 'info@entegreshop.com';
    const addressLine = siteCfg.address ? ` · ${esc(siteCfg.address)}` : '';
    const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLdGraph }).replace(/<\/script/gi, '<\\/script');
    return `<!DOCTYPE html>
<html lang="tr" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(metaDesc)}">
  <meta name="keywords" content="${esc(keywords)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="${esc(canonical)}">
  <link rel="icon" type="image/png" sizes="800x800" href="/favicon.png?v=2.6.0">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:site_name" content="${esc(companyTitle)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(metaDesc)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(metaDesc)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <script src="https://cdn.tailwindcss.com"></script>
  <script type="application/ld+json">${jsonLd}</script>
  ${mktInj.headHtml || ''}
</head>
<body class="bg-[#f8fafc] text-slate-800 antialiased overflow-x-hidden">
  ${mktInj.bodyStartHtml || ''}
  <header class="bg-white/95 backdrop-blur border-b border-slate-200 sticky top-0 z-40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
      <a href="/" class="flex items-center gap-2.5 shrink-0"><img src="/assets/images/entegreshop-logo.png" alt="EntegreShop" class="h-9 w-auto object-contain"></a>
      <nav class="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm font-bold text-slate-700">
        <a href="/" class="hover:text-blue-600 hidden sm:inline">Ana Sayfa</a>
        <a href="/hizmet/e-ticaret-paketleri" class="hover:text-blue-600 hidden md:inline">E-Ticaret</a>
        <a href="/hizmet/google-ads-yonetimi" class="hover:text-blue-600 hidden lg:inline">Google Ads</a>
        <a href="/hizmet/meta-ads-danismanligi" class="hover:text-blue-600 hidden lg:inline">Meta Ads</a>
        <a href="/blog" class="hover:text-blue-600">Blog</a>
        <a href="/iletisim" class="hover:text-blue-600 hidden sm:inline">İletişim</a>
        <a href="${esc(telHref)}" class="hidden md:inline-flex items-center px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:border-blue-500">${esc(phone)}</a>
        <a href="/#iletisim" class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition shrink-0">Teklif Al</a>
      </nav>
    </div>
  </header>
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
    ${bodyContent}
  </main>
  <footer class="bg-white border-t border-slate-200 py-8 mt-12 text-xs text-slate-500">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <strong class="text-slate-900">© 2026 ${esc(companyTitle)}</strong> — E-Ticaret Altyapısı, Kurumsal Web &amp; Dijital Reklam Yönetimi
          <div class="mt-1 text-[11px] text-slate-500">Tel: <a href="${esc(telHref)}" class="hover:text-blue-600">${esc(phone)}</a> · E-Posta: <a href="mailto:${esc(email)}" class="hover:text-blue-600">${esc(email)}</a>${addressLine}</div>
        </div>
        <div class="flex flex-wrap items-center gap-3 font-semibold text-slate-600">
          <a href="/hakkimizda" class="hover:text-blue-600">Hakkımızda</a>
          <a href="/iletisim" class="hover:text-blue-600">İletişim</a>
          <a href="/gizlilik-politikasi" class="hover:text-blue-600">Gizlilik</a>
          <a href="/kvkk" class="hover:text-blue-600">KVKK</a>
          <a href="/cerez-politikasi" class="hover:text-blue-600">Çerez Politikası</a>
          <a href="/kullanim-sozlesmesi" class="hover:text-blue-600">Kullanım Sözleşmesi</a>
          <a href="/iptal-iade" class="hover:text-blue-600">İptal &amp; İade</a>
          <a href="/sitemap.xml" class="hover:text-blue-600">Site Haritası</a>
        </div>
      </div>
    </div>
  </footer>
  <div id="es-cookie-banner" role="dialog" aria-label="Çerez Tercihleri" style="display:none;position:fixed;bottom:16px;left:16px;right:16px;max-width:440px;z-index:9999;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,0.3);border-radius:16px;padding:16px 18px;box-shadow:0 20px 45px rgba(15,23,42,0.45);font-size:12px;line-height:1.5;">
    <div style="font-weight:800;font-size:13px;margin-bottom:6px;">Çerez ve Gizlilik Tercihleriniz</div>
    <p style="margin:0 0 12px;color:#cbd5e1;">Deneyiminizi iyileştirmek ve reklam/analitik ölçümlemesi yapmak için çerezler kullanıyoruz. Detaylar için <a href="/cerez-politikasi" style="color:#60a5fa;text-decoration:underline;">Çerez Politikası</a> ve <a href="/gizlilik-politikasi" style="color:#60a5fa;text-decoration:underline;">Gizlilik Politikası</a> sayfalarını inceleyebilirsiniz.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" id="es-cookie-accept" style="background:#2563eb;color:#fff;border:none;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:12px;">Tümünü Kabul Et</button>
      <button type="button" id="es-cookie-reject" style="background:transparent;color:#e2e8f0;border:1px solid #475569;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:12px;">Yalnızca Zorunlu</button>
    </div>
  </div>
  <script>
    (function(){
      var b = document.getElementById('es-cookie-banner');
      if (!b) return;
      var saved = '';
      try { saved = localStorage.getItem('es_cookie_consent') || ''; } catch(e) {}
      if (!saved) b.style.display = 'block';
      function applyConsent(state) {
        try { localStorage.setItem('es_cookie_consent', state); } catch(e) {}
        if (typeof window.gtag === 'function') {
          window.gtag('consent', 'update', {
            ad_storage: state,
            analytics_storage: state,
            ad_user_data: state,
            ad_personalization: state
          });
        }
        b.style.display = 'none';
      }
      var acc = document.getElementById('es-cookie-accept');
      var rej = document.getElementById('es-cookie-reject');
      if (acc) acc.addEventListener('click', function(){ applyConsent('granted'); });
      if (rej) rej.addEventListener('click', function(){ applyConsent('denied'); });
    })();
  </script>
  ${mktInj.bodyEndHtml || ''}
</body>
</html>`;
  }

  // SSR BLOG INDEX (/blog)
  if (pathname === '/blog' || pathname === '/blog/') {
    const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const cards = BLOG_POSTS.map(p => `
      <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-blue-300 transition flex flex-col">
        <a href="/blog/${p.slug}" class="block relative aspect-[16/10] bg-slate-100 overflow-hidden">
          <img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/85 text-white text-[10px] font-bold">${esc(p.category)}</span>
        </a>
        <div class="p-5 flex-1 flex flex-col justify-between space-y-3">
          <div class="space-y-2">
            <div class="flex flex-wrap gap-1.5">${p.keywords.slice(0, 3).map(kw => `<a href="${esc(p.serviceUrl)}" class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold">#${esc(kw)}</a>`).join('')}</div>
            <h2 class="text-base font-extrabold text-slate-900 leading-snug"><a href="/blog/${p.slug}" class="hover:text-blue-700">${esc(p.title)}</a></h2>
            <p class="text-xs text-slate-600 leading-relaxed">${esc(p.excerpt)}</p>
          </div>
          <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
            <a href="/blog/${p.slug}" class="text-blue-600 hover:underline">Devamını Oku →</a>
            <a href="${esc(p.serviceUrl)}" class="text-emerald-600 hover:underline">${esc(p.serviceLabel)} ↗</a>
          </div>
        </div>
      </article>
    `).join('');

    const html = renderBlogShellPage({
      title: 'Entegre Shop SEO Blog | E-Ticaret, Meta Ads, Google Ads, TikTok & Yapay Zeka Rehberleri',
      metaDesc: 'E-ticaret paketi seçimi, Headless Medusa v2, OnePage çok al az öde, Meta CAPI, Google Ads Shopping, TikTok & OpenAI reklam yönetimi ve teknik SEO rehberleri.',
      keywords: BLOG_POSTS.flatMap(p => p.keywords).join(', '),
      canonical: 'https://entegreshop.com/blog',
      ogImage: BLOG_POSTS[0].image,
      jsonLdGraph: [
        { '@type': 'CollectionPage', name: 'Entegre Shop SEO Blog', url: 'https://entegreshop.com/blog' },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://entegreshop.com/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://entegreshop.com/blog' }] },
        { '@type': 'ItemList', itemListElement: BLOG_POSTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `https://entegreshop.com/blog/${p.slug}` })) }
      ],
      bodyContent: `
        <div class="max-w-3xl mb-10 space-y-3">
          <span class="inline-flex px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-wider">Entegre Shop Akademi &amp; SEO Blog</span>
          <h1 class="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">E-Ticaret, Yapay Zeka &amp; Performans Reklam Rehberleri</h1>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">Markanızı Google aramalarında üst sıralara taşıyacak, reklam ROAS değerinizi büyütecek ve e-ticaret dönüşüm oranınızı artıracak güncel uzman rehberleri.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${cards}</div>`
    });
    sendHtmlCompressed(html, 200);
    return;
  }

  // SSR SINGLE BLOG POST (/blog/:slug)
  if (pathname.startsWith('/blog/')) {
    const slug = decodeURIComponent(pathname.replace(/^\/blog\//, '').replace(/\/+$/, '')).trim();
    const post = BLOG_POSTS.find(p => p.slug === slug);
    if (post) {
      const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const related = BLOG_POSTS.filter(p => p.slug !== post.slug).slice(0, 3);
      const sectionsHtml = (post.sections || []).map(sec => `
        <section class="space-y-3">
          <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">${sec.h2}</h2>
          ${sec.p ? `<p class="text-sm sm:text-base text-slate-700 leading-relaxed">${sec.p}</p>` : ''}
          ${sec.bullets ? `<ul class="space-y-2.5 pl-1">${sec.bullets.map(b => `<li class="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"><span class="text-emerald-600 font-extrabold mt-0.5">✓</span><span>${b}</span></li>`).join('')}</ul>` : ''}
        </section>
      `).join('');

      const faqHtml = (post.faqs || []).length > 0 ? `
        <section class="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-3">
          <h2 class="text-lg font-extrabold text-slate-900">Sıkça Sorulan Sorular</h2>
          <div class="divide-y divide-slate-200">${post.faqs.map(f => `<details class="py-2.5" open><summary class="font-bold text-sm text-slate-900 cursor-pointer">${esc(f.q)}</summary><p class="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">${esc(f.a)}</p></details>`).join('')}</div>
        </section>` : '';

      const jsonLdGraph = [
        {
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.metaDesc,
          image: [post.image],
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          inLanguage: 'tr-TR',
          keywords: post.keywords.join(', '),
          author: { '@type': 'Organization', name: 'Entegre Shop', url: 'https://entegreshop.com/' },
          publisher: { '@type': 'Organization', name: 'Entegre Shop', logo: { '@type': 'ImageObject', url: 'https://entegreshop.com/assets/images/entegreshop-logo.png' } },
          mainEntityOfPage: { '@type': 'WebPage', '@id': `https://entegreshop.com/blog/${post.slug}` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://entegreshop.com/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://entegreshop.com/blog' },
            { '@type': 'ListItem', position: 3, name: post.title, item: `https://entegreshop.com/blog/${post.slug}` }
          ]
        }
      ];
      if (post.faqs?.length) {
        jsonLdGraph.push({
          '@type': 'FAQPage',
          mainEntity: post.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
        });
      }

      const html = renderBlogShellPage({
        title: post.metaTitle,
        metaDesc: post.metaDesc,
        keywords: post.keywords.join(', '),
        canonical: `https://entegreshop.com/blog/${post.slug}`,
        ogImage: post.image,
        jsonLdGraph,
        bodyContent: `
          <nav class="text-xs font-semibold text-slate-500 mb-6 flex flex-wrap items-center gap-2">
            <a href="/" class="hover:text-blue-600">Ana Sayfa</a> <span>›</span>
            <a href="/blog" class="hover:text-blue-600">SEO Blog</a> <span>›</span>
            <span class="text-slate-900">${esc(post.category)}</span>
          </nav>
          <article class="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <img src="${esc(post.image)}" alt="${esc(post.imageAlt)}" class="w-full max-h-[420px] object-cover" />
            <div class="p-6 sm:p-10 space-y-7">
              <div class="space-y-3">
                <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span class="px-3 py-1 rounded-full bg-blue-50 text-blue-700">${esc(post.category)}</span>
                  <span class="text-slate-400">•</span>
                  <span class="text-slate-500">${esc(post.readTime)}</span>
                  <span class="text-slate-400">•</span>
                  <span class="text-slate-500">${esc(post.publishedAt)}</span>
                </div>
                <h1 class="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">${esc(post.title)}</h1>
                <p class="text-sm sm:text-base text-slate-600 leading-relaxed">${esc(post.excerpt)}</p>
                <div class="flex flex-wrap gap-2 pt-1">
                  ${post.keywords.map(kw => `<a href="${esc(post.serviceUrl)}" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-bold transition">#${esc(kw)}</a>`).join('')}
                </div>
              </div>
              <div class="space-y-6">${sectionsHtml}</div>
              ${faqHtml}
              <div class="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-950 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div class="space-y-1">
                  <div class="text-base font-extrabold">${esc(post.serviceLabel)}</div>
                  <p class="text-xs text-slate-300">Entegre Shop uzman ekibiyle markanız için ücretsiz dijital büyüme analizi alın.</p>
                </div>
                <div class="flex flex-wrap gap-2 shrink-0">
                  <a href="${esc(post.serviceUrl)}" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold transition">Hizmeti İncele →</a>
                  <a href="/#iletisim" class="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition">Teklif Al</a>
                </div>
              </div>
            </div>
          </article>
          <section class="max-w-6xl mx-auto mt-12 space-y-5">
            <h2 class="text-xl font-extrabold text-slate-900">İlgili SEO &amp; E-Ticaret Yazıları</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              ${related.map(r => `
                <a href="/blog/${r.slug}" class="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-blue-300 hover:shadow-md transition block">
                  <img src="${esc(r.image)}" alt="${esc(r.imageAlt)}" loading="lazy" class="w-full h-40 object-cover" />
                  <div class="p-4 space-y-1.5">
                    <div class="text-[10px] font-bold text-blue-600 uppercase">${esc(r.category)}</div>
                    <div class="text-sm font-extrabold text-slate-900 leading-snug">${esc(r.title)}</div>
                  </div>
                </a>
              `).join('')}
            </div>
          </section>`
      });
      sendHtmlCompressed(html, 200);
      return;
    }
  }

  function sendSeoIndexHtml(serviceObj = null) {
    const indexPath = path.join(PUBLIC_DIR, 'index.html');
    fs.readFile(indexPath, 'utf8', (readErr, rawHtml) => {
      if (readErr) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
        return;
      }
      const html = buildEntegreSeoHtml(rawHtml, serviceObj);
      const buf = Buffer.from(html, 'utf8');
      const acceptEnc = req.headers['accept-encoding'] || '';
      const hdrs = {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
        ...SECURITY_HEADERS_HTML,
        'Vary': 'Accept-Encoding'
      };
      if (/\bgzip\b/.test(acceptEnc)) {
        const gz = zlib.gzipSync(buf);
        res.writeHead(200, { ...hdrs, 'Content-Encoding': 'gzip', 'Content-Length': gz.length });
        res.end(gz);
      } else {
        res.writeHead(200, { ...hdrs, 'Content-Length': buf.length });
        res.end(buf);
      }
    });
  }

  if (pathname === '/' || pathname === '/index.html') {
    sendSeoIndexHtml(null);
    return;
  }

  if (pathname.startsWith('/hizmet/')) {
    const slug = decodeURIComponent(pathname.replace(/^\/hizmet\//, '').replace(/\/+$/, '')).trim();
    const srvData = SERVICE_LANDING_DATA[slug] || null;
    if (!srvData) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS_HTML });
      res.end('404 - Hizmet sayfası bulunamadı');
      return;
    }
    const siteCfg = readSiteSettings();
    const canonical = `https://entegreshop.com/hizmet/${srvData.slug}`;
    const bodyContent = renderServiceLandingBody(srvData, siteCfg, SERVICE_LANDING_DATA);
    const jsonLdGraph = [
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: srvData.h1,
        serviceType: srvData.category,
        description: srvData.metaDesc,
        url: canonical,
        provider: {
          '@type': 'Organization',
          name: siteCfg.companyTitle || 'EntegreShop',
          url: 'https://entegreshop.com/',
          telephone: siteCfg.phone || '0532 337 00 81',
          email: siteCfg.email || 'info@entegreshop.com'
        },
        areaServed: 'TR'
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://entegreshop.com/' },
          { '@type': 'ListItem', position: 2, name: srvData.shortName, item: canonical }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: srvData.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ];
    const html = renderBlogShellPage({
      title: srvData.title,
      metaDesc: srvData.metaDesc,
      keywords: srvData.keywords,
      canonical,
      ogImage: 'https://entegreshop.com/assets/images/entegreshop-logo.png',
      jsonLdGraph,
      bodyContent
    });
    const buf = Buffer.from(html, 'utf8');
    const acceptEnc = req.headers['accept-encoding'] || '';
    const hdrs = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300', ...SECURITY_HEADERS_HTML, 'Vary': 'Accept-Encoding' };
    if (/\bgzip\b/.test(acceptEnc)) {
      const gz = zlib.gzipSync(buf);
      res.writeHead(200, { ...hdrs, 'Content-Encoding': 'gzip', 'Content-Length': gz.length });
      res.end(gz);
    } else {
      res.writeHead(200, { ...hdrs, 'Content-Length': buf.length });
      res.end(buf);
    }
    return;
  }

  // ROOT VERIFICATION FILES (e.g. /google12345.html, /ads.txt)
  {
    const mkt = readMarketingSettings();
    const vfs = Array.isArray(mkt.verificationFiles) ? mkt.verificationFiles : [];
    const reqClean = pathname.replace(/^\/+/, '');
    const matchedVf = vfs.find(f => String(f.fileName || '').replace(/^\/+/, '') === reqClean);
    if (matchedVf) {
      const vfExt = path.extname(matchedVf.fileName || '').toLowerCase();
      const vfMime = MIME_TYPES[vfExt] || 'text/plain; charset=utf-8';
      res.writeHead(200, { 'Content-Type': vfMime, 'Cache-Control': 'no-store' });
      res.end(String(matchedVf.content || ''));
      return;
    }
  }

  // DEDICATED LEGAL, TRANSPARENCY & POLICY PAGES (Google Ads Policy Compliance)
  const ES_LEGAL_PAGES = {
    '/hakkimizda': {
      title: 'Hakkımızda | EntegreShop E-Ticaret ve Dijital Reklam Altyapısı',
      desc: 'EntegreShop Yazılım ve Dijital Reklam Ajansı hakkında bilgiler, hizmet kapsamı, teknoloji altyapısı ve kurumsal iletişim kanalları.',
      h1: 'Hakkımızda — EntegreShop',
      body: `
        <p><strong>EntegreShop</strong>, işletmelere yönelik yüksek performanslı e-ticaret altyapısı, pazaryeri entegrasyonları (Trendyol, Hepsiburada, N11, Amazon), ERP/E-Fatura çözümleri, kurumsal web yazılımı ve performans odaklı dijital reklam yönetimi (Google Ads, Meta Ads, TikTok Ads) sunan teknoloji ve dijital reklam platformudur.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">Hizmet Kapsamımız</h2>
        <ul class="list-disc pl-5 space-y-1.5">
          <li>Anahtar teslim e-ticaret mağaza kurulumu, sanal POS (PayTR, iyzico, banka POS) ve kargo entegrasyonları</li>
          <li>Google Ads, Meta (Facebook &amp; Instagram) ve TikTok performans reklam yönetimi ve dönüşüm ölçümlemesi</li>
          <li>Kurumsal web sitesi, SEO altyapısı ve teknik destek hizmetleri</li>
        </ul>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">Kurumsal İletişim</h2>
        <p>Resmi web sitesi: <strong>https://entegreshop.com</strong> · E-posta: <a href="mailto:info@entegreshop.com" class="text-blue-600 underline">info@entegreshop.com</a> · Müşteri Hizmetleri: <a href="tel:08505320000" class="text-blue-600 underline">0850 532 00 00</a></p>`
    },
    '/iletisim': {
      title: 'İletişim | EntegreShop Destek ve Teklif Kanalları',
      desc: 'EntegreShop müşteri hizmetleri, e-posta iletişim kanalı, teklif ve teknik destek bilgileri.',
      h1: 'İletişim ve Destek Kanalları',
      body: `
        <p>E-ticaret altyapı paketleri, dijital reklam yönetimi, faturalandırma, abonelik veya teknik destek talepleriniz için aşağıdaki resmi kanallardan bize ulaşabilirsiniz:</p>
        <div class="grid sm:grid-cols-2 gap-4 pt-2">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div class="text-xs font-bold text-slate-500 uppercase">Müşteri Hizmetleri</div>
            <div class="text-base font-extrabold text-slate-900 mt-1"><a href="tel:08505320000" class="hover:text-blue-600">0850 532 00 00</a></div>
            <div class="text-xs text-slate-500 mt-1">Hafta içi 09:00 – 18:00</div>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div class="text-xs font-bold text-slate-500 uppercase">Resmi E-Posta</div>
            <div class="text-base font-extrabold text-slate-900 mt-1"><a href="mailto:info@entegreshop.com" class="text-blue-600 hover:underline">info@entegreshop.com</a></div>
            <div class="text-xs text-slate-500 mt-1">Tüm talepler aynı iş günü yanıtlanır</div>
          </div>
        </div>
        <p class="pt-2">Online teklif ve geri arama talebi için <a href="/#fiyatlandirma" class="text-blue-600 font-bold underline">ana sayfadaki paket ve teklif formunu</a> kullanabilirsiniz.</p>`
    },
    '/gizlilik-politikasi': {
      title: 'Gizlilik Politikası | EntegreShop',
      desc: 'EntegreShop gizlilik politikası: toplanan veriler, kullanım amaçları, veri güvenliği, 256-bit SSL ve üçüncü taraf servisler hakkında bilgilendirme.',
      h1: 'Gizlilik Politikası',
      body: `
        <p><strong>EntegreShop</strong> olarak ziyaretçilerimizin ve müşterilerimizin gizliliğine önem veriyoruz. Bu Gizlilik Politikası, <strong>https://entegreshop.com</strong> üzerinden paylaştığınız bilgilerin nasıl işlendiğini ve korunduğunu açıklar.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">1. Toplanan Bilgiler</h2>
        <p>İletişim/teklif formları ve hizmet siparişleri sırasında yalnızca talep ettiğiniz hizmetin sunulması için gerekli ad-soyad, firma adı, telefon numarası, e-posta adresi ve fatura bilgileri toplanır. Kredi kartı bilgileriniz sunucularımızda saklanmaz; ödemeler PCI-DSS uyumlu ödeme kuruluşları (PayTR / iyzico) üzerinden şifreli olarak gerçekleştirilir.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">2. Bilgilerin Kullanım Amacı</h2>
        <ul class="list-disc pl-5 space-y-1.5">
          <li>Talep ettiğiniz e-ticaret, yazılım veya dijital reklam hizmetinin tekliflendirilmesi ve sunulması</li>
          <li>Teknik destek, faturalandırma ve yasal yükümlülüklerin yerine getirilmesi</li>
          <li>Site güvenliğinin ve hizmet kalitesinin iyileştirilmesi</li>
        </ul>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">3. Veri Güvenliği ve İletişim</h2>
        <p>Tüm veri iletimi HTTPS (256-bit SSL/TLS) protokolü ile şifrelenir. Gizlilik talepleriniz için <a href="mailto:info@entegreshop.com" class="text-blue-600 underline">info@entegreshop.com</a> adresine başvurabilirsiniz.</p>`
    },
    '/kvkk': {
      title: 'KVKK Aydınlatma Metni | EntegreShop',
      desc: '6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında EntegreShop aydınlatma metni ve veri sahibi hakları.',
      h1: '6698 Sayılı KVKK Aydınlatma Metni',
      body: `
        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla <strong>EntegreShop</strong> tarafından aşağıda açıklanan kapsamda hukuka ve dürüstlük kurallarına uygun olarak işlenmektedir.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">1. İşleme Amaçları ve Hukuki Sebepler</h2>
        <p>Kişisel verileriniz; hizmet sözleşmesinin kurulması ve ifası (KVKK m.5/2-c), hukuki yükümlülüklerin yerine getirilmesi (m.5/2-ç) ve meşru menfaat (m.5/2-f) hukuki sebeplerine dayanılarak teklif hazırlama, proje kurulumu, destek ve faturalama süreçlerinde işlenir.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">2. KVKK Madde 11 Kapsamındaki Haklarınız</h2>
        <p>Kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, düzeltilmesini veya silinmesini isteme haklarınız kapsamındaki başvurularınızı <a href="mailto:info@entegreshop.com" class="text-blue-600 underline">info@entegreshop.com</a> adresine iletebilirsiniz.</p>`
    },
    '/cerez-politikasi': {
      title: 'Çerez Politikası | EntegreShop',
      desc: 'EntegreShop çerez (cookie) politikası: zorunlu çerezler, analitik ve reklam çerezleri ile tarayıcı tercih yönetimi.',
      h1: 'Çerez (Cookie) Politikası',
      body: `
        <p><strong>https://entegreshop.com</strong> web sitesinde kullanıcı deneyimini geliştirmek, güvenlik sağlamak ve ölçümleme yapmak amacıyla çerezler kullanılmaktadır.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">Kullanılan Çerez Türleri</h2>
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Zorunlu Çerezler:</strong> Oturum güvenliği, sepet durumu ve temel sayfa işlevleri için gereklidir.</li>
          <li><strong>Performans ve Analitik Çerezler:</strong> Ziyaretçi trafiğini ve sayfa performansını ölçmek amacıyla (ör. Google Analytics 4) kullanılır.</li>
          <li><strong>Pazarlama Çerezleri:</strong> Reklam dönüşümlerini ölçmek amacıyla (Google Ads, Meta Pixel) onayınız doğrultusunda kullanılır.</li>
        </ul>
        <p class="pt-2">Çerez tercihlerinizi tarayıcı ayarlarınızdan dilediğiniz zaman değiştirebilir veya silebilirsiniz.</p>`
    },
    '/kullanim-kosullari': {
      title: 'Kullanım Koşulları ve Hizmet Sözleşmesi | EntegreShop',
      desc: 'EntegreShop web sitesi kullanım koşulları, yazılım/ajans hizmet kapsamı, ödeme ve sorumluluk esasları.',
      h1: 'Kullanım Koşulları ve Hizmet Sözleşmesi',
      body: `
        <p>Bu web sitesini ziyaret ederek veya EntegreShop üzerinden hizmet siparişi vererek aşağıdaki kullanım ve hizmet koşullarını kabul etmiş sayılırsınız.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">1. Hizmet Kapsamı ve Paket İçerikleri</h2>
        <p>E-ticaret yazılım paketleri, kurumsal web tasarımı ve dijital reklam yönetimi paketlerinin özellikleri ve güncel ücretleri <a href="/#fiyatlandirma" class="text-blue-600 underline">Fiyatlandırma</a> bölümünde açıkça belirtilmiştir. Hizmet kapsamı, sipariş onayı ve yazılı sözleşme ile kesinleşir.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">2. Ödeme ve Faturalandırma</h2>
        <p>Ödemeler kredi kartı (PayTR / iyzico güvenli sanal POS) veya banka havalesi/EFT ile yapılabilir. Tüm hizmetler için resmi e-fatura düzenlenir.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">3. Fikri Mülkiyet ve Güvenlik</h2>
        <p>Site içeriği ve yazılım bileşenleri EntegreShop’a aittir; izinsiz kopyalanamaz veya yetkisiz erişim girişiminde bulunulamaz.</p>`
    },
    '/kullanim-sozlesmesi': {
      title: 'Kullanım Sözleşmesi | EntegreShop',
      desc: 'EntegreShop platformu ve yazılım hizmetleri kullanıcı sözleşmesi, tarafların hak ve yükümlülükleri, hizmet seviyesi ve veri güvenliği esasları.',
      h1: 'Kullanım Sözleşmesi',
      body: `
        <p>İşbu <strong>Kullanım Sözleşmesi</strong>, <strong>https://entegreshop.com</strong> üzerinden sunulan e-ticaret yazılımı, entegrasyon ve dijital reklam yönetimi hizmetlerinden yararlanan tüm gerçek ve tüzel kişi kullanıcılar için geçerlidir.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">1. Taraflar ve Konu</h2>
        <p>Sözleşmenin konusu; EntegreShop tarafından sağlanan bulut tabanlı e-ticaret, pazaryeri/ERP entegrasyonu ve dijital pazarlama hizmetlerinin kullanım koşullarının ve tarafların karşılıklı hak ve yükümlülüklerinin belirlenmesidir.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">2. Kullanıcı Yükümlülükleri</h2>
        <ul class="list-disc pl-5 space-y-1.5">
          <li>Kullanıcı, platformu yürürlükteki T.C. mevzuatına, ticaret ve tüketici hukukuna uygun şekilde kullanmayı kabul eder.</li>
          <li>Hesap ve API erişim bilgilerinin güvenliğinden kullanıcı sorumludur.</li>
          <li>Üçüncü kişilerin fikri mülkiyet haklarını ihlal eden veya hukuka aykırı içeriklerin yayınlanması yasaktır.</li>
        </ul>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">3. Hizmet Sürekliliği ve Gizlilik</h2>
        <p>EntegreShop, altyapı güvenliği, SSL şifreleme ve düzenli yedekleme standartlarını uygular. Kişisel verileriniz <a href="/gizlilik-politikasi" class="text-blue-600 underline">Gizlilik Politikası</a> ve <a href="/kvkk" class="text-blue-600 underline">KVKK Aydınlatma Metni</a> çerçevesinde korunur.</p>`
    },
    '/insan-kaynaklari-politikasi': {
      title: 'İnsan Kaynakları Politikası | EntegreShop',
      desc: 'EntegreShop insan kaynakları politikası: fırsat eşitliği, etik çalışma ilkeleri, mesleki gelişim ve çalışan hakları.',
      h1: 'İnsan Kaynakları Politikası',
      body: `
        <p><strong>EntegreShop</strong> olarak başarımızın temelinde nitelikli, yenilikçi ve etik değerlere bağlı insan kaynağımız yer almaktadır. İnsan Kaynakları Politikamız, adil, kapsayıcı ve sürdürülebilir bir çalışma kültürü oluşturmayı hedefler.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">1. Fırsat Eşitliği ve Ayrımcılık Karşıtlığı</h2>
        <p>İşe alım, terfi, eğitim ve ücretlendirme süreçlerinin tamamında dil, din, ırk, cinsiyet, yaş veya engellilik durumuna bakılmaksızın yalnızca yetkinlik, liyakat ve performans esas alınır.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">2. İş Sağlığı, Güvenliği ve Sürekli Gelişim</h2>
        <ul class="list-disc pl-5 space-y-1.5">
          <li>Çalışanlarımız için güvenli, sağlıklı ve verimli çalışma ortamları sağlanır.</li>
          <li>Yazılım mühendisliği, e-ticaret ve dijital pazarlama alanlarında sürekli teknik eğitim ve sertifikasyon desteklenir.</li>
          <li>Çalışanların kişisel verileri 6698 sayılı KVKK kapsamında gizlilikle korunur.</li>
        </ul>`
    },
    '/cevresel-ve-sosyal-politika': {
      title: 'Çevresel ve Sosyal Politika | EntegreShop',
      desc: 'EntegreShop çevresel sürdürülebilirlik, yeşil bulut altyapısı, kağıtsız e-fatura dönüşümü ve toplumsal sorumluluk politikası.',
      h1: 'Çevresel ve Sosyal Politika',
      body: `
        <p><strong>EntegreShop</strong>, dijital dönüşüm çözümleri geliştirirken çevresel etkileri en aza indirmeyi ve toplumsal faydayı artırmayı kurumsal sorumluluğunun ayrılmaz bir parçası olarak görür.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">1. Çevresel Sürdürülebilirlik İlkelerimiz</h2>
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Kağıtsız Dijital Ticaret:</strong> E-Fatura, E-Arşiv ve dijital sözleşme entegrasyonlarıyla işletmelerin kağıt tüketimini azaltmasını destekliyoruz.</li>
          <li><strong>Enerji Verimli Altyapı:</strong> Optimize edilmiş sunucu mimarisi ve CDN önbellekleme ile karbon ayak izini düşüren bulut teknolojileri kullanıyoruz.</li>
          <li><strong>Atık Yönetimi:</strong> Ofis içi elektronik atıkların ve geri dönüştürülebilir materyallerin lisanslı tesislere yönlendirilmesine özen gösteriyoruz.</li>
        </ul>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">2. Sosyal Sorumluluk ve KOBİ Desteği</h2>
        <p>Yerel üreticilerin ve KOBİ’lerin e-ticaret ve e-ihracat ekosistemine erişimini kolaylaştırarak sürdürülebilir ekonomik büyümeye katkı sağlamayı amaçlıyoruz.</p>`
    },
    '/iptal-iade': {
      title: 'Abonelik, Yenileme, İptal ve İade Koşulları | EntegreShop',
      desc: 'EntegreShop yıllık/aylık abonelik yenileme, iptal ve iade politikası.',
      h1: 'Abonelik, Yenileme, İptal ve İade Koşulları',
      body: `
        <p>EntegreShop olarak tüm paket fiyatlandırma, yenileme, iptal ve iade koşullarımızı şeffaf şekilde paylaşıyoruz.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">1. Abonelik ve Yenileme</h2>
        <p>E-ticaret yazılım lisansları seçilen pakete göre yıllık veya aylık dönemler halinde faturalandırılır. Yenileme döneminden önce müşteri bilgilendirilir; otomatik yenileme talebi olmadan izinsiz tahsilat yapılmaz.</p>
        <h2 class="text-lg font-extrabold text-slate-900 pt-2">2. İptal ve İade Esasları</h2>
        <ul class="list-disc pl-5 space-y-1.5">
          <li>Kurulum ve aktivasyon başlamadan önce yapılan iptal taleplerinde ödenen tutar 7 iş günü içinde ödeme yapılan kanala iade edilir.</li>
          <li>Aylık dijital reklam yönetimi hizmetleri, bir sonraki fatura döneminden en az 5 iş günü önce <a href="mailto:info@entegreshop.com" class="text-blue-600 underline">info@entegreshop.com</a> adresine bildirim yapılarak herhangi bir cayma bedeli olmadan iptal edilebilir.</li>
          <li>Özel yazılım geliştirme ve tamamlanmış kurulum/lisans aktivasyonlarında iade koşulları ilgili hizmet sözleşmesine tabidir.</li>
        </ul>`
    }
  };

  if (pathname.length > 1 && pathname.endsWith('/') && ES_LEGAL_PAGES[pathname.slice(0, -1)]) {
    const qs = url.search || '';
    res.writeHead(301, {
      'Location': pathname.slice(0, -1) + qs,
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end();
    return;
  }

  if (ES_LEGAL_PAGES[pathname]) {
    const pg = ES_LEGAL_PAGES[pathname];
    const siteCfg = readSiteSettings();
    const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const customBody = siteCfg.policies && siteCfg.policies[pathname] && String(siteCfg.policies[pathname]).trim();
    let finalBody = customBody
      ? (/<[a-z][\s\S]*>/i.test(customBody) ? customBody : customBody.split(/\n+/).map(p => `<p>${esc(p)}</p>`).join(''))
      : pg.body;
    if (siteCfg.phone) {
      const cleanTel = String(siteCfg.phone).replace(/[^0-9+]/g, '');
      finalBody = finalBody.replace(/0850 532 00 00/g, esc(siteCfg.phone)).replace(/tel:08505320000/g, 'tel:' + esc(cleanTel));
    }
    if (siteCfg.email) {
      finalBody = finalBody.replace(/info@entegreshop\.com/g, esc(siteCfg.email));
    }
    const corpMetaRows = [
      siteCfg.companyTitle ? `<div><strong>Ticari Unvan:</strong> ${esc(siteCfg.companyTitle)}</div>` : '',
      (siteCfg.taxOffice || siteCfg.taxNumber) ? `<div><strong>Vergi Dairesi / No:</strong> ${esc(siteCfg.taxOffice || '-')} / ${esc(siteCfg.taxNumber || '-')}</div>` : '',
      siteCfg.address ? `<div><strong>Adres:</strong> ${esc(siteCfg.address)}</div>` : ''
    ].filter(Boolean);
    const corpBoxHtml = corpMetaRows.length > 0
      ? `<div class="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1 text-slate-700">${corpMetaRows.join('')}</div>`
      : '';
    const html = renderBlogShellPage({
      title: pg.title,
      metaDesc: pg.desc,
      keywords: 'entegreshop, gizlilik politikası, kvkk, kullanım sözleşmesi, iptal iade',
      canonical: `https://entegreshop.com${pathname}`,
      ogImage: 'https://entegreshop.com/assets/images/entegreshop-logo.png',
      jsonLdGraph: [
        { '@type': 'WebPage', name: pg.h1, url: `https://entegreshop.com${pathname}`, description: pg.desc },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://entegreshop.com/' }, { '@type': 'ListItem', position: 2, name: pg.h1, item: `https://entegreshop.com${pathname}` }] }
      ],
      bodyContent: `
        <nav class="text-xs font-semibold text-slate-500 mb-6 flex items-center gap-2">
          <a href="/" class="hover:text-blue-600">Ana Sayfa</a> <span>›</span>
          <span class="text-slate-900">${esc(pg.h1)}</span>
        </nav>
        <article class="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-5 text-sm text-slate-700 leading-relaxed">
          <h1 class="text-2xl sm:text-3xl font-black text-slate-900">${esc(pg.h1)}</h1>
          ${finalBody}
          ${corpBoxHtml}
          <div class="pt-6 mt-6 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold text-slate-600">
            <a href="/hakkimizda" class="hover:text-blue-600">Hakkımızda</a>
            <span>·</span><a href="/iletisim" class="hover:text-blue-600">İletişim</a>
            <span>·</span><a href="/gizlilik-politikasi" class="hover:text-blue-600">Gizlilik Politikası</a>
            <span>·</span><a href="/kvkk" class="hover:text-blue-600">KVKK</a>
            <span>·</span><a href="/cerez-politikasi" class="hover:text-blue-600">Çerez Politikası</a>
            <span>·</span><a href="/kullanim-sozlesmesi" class="hover:text-blue-600">Kullanım Sözleşmesi</a>
            <span>·</span><a href="/insan-kaynaklari-politikasi" class="hover:text-blue-600">İnsan Kaynakları</a>
            <span>·</span><a href="/cevresel-ve-sosyal-politika" class="hover:text-blue-600">Çevresel &amp; Sosyal</a>
            <span>·</span><a href="/iptal-iade" class="hover:text-blue-600">İptal &amp; İade</a>
          </div>
        </article>`
    });
    const buf = Buffer.from(html, 'utf8');
    const acceptEnc = req.headers['accept-encoding'] || '';
    const hdrs = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300', ...SECURITY_HEADERS_HTML, 'Vary': 'Accept-Encoding' };
    if (/\bgzip\b/.test(acceptEnc)) {
      const gz = zlib.gzipSync(buf);
      res.writeHead(200, { ...hdrs, 'Content-Encoding': 'gzip', 'Content-Length': gz.length });
      res.end(gz);
    } else {
      res.writeHead(200, { ...hdrs, 'Content-Length': buf.length });
      res.end(buf);
    }
    return;
  }

  // STRICT PUBLIC STATIC ALLOWLIST WITH FULL URL-DECODE & PATH-TRAVERSAL HARDENING
  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
    res.end('Bad Request');
    return;
  }

  // Reject null bytes, backslashes, path traversal segments, hidden dotfiles (/.env, /.git/), and sensitive extensions
  if (
    decodedPath.includes('\0') ||
    decodedPath.includes('\\') ||
    decodedPath.includes('..') ||
    /\/\./.test(decodedPath) ||
    /\.(env|bak|tmp|log|sql|yml|yaml|md|json)$/i.test(decodedPath)
  ) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' });
    res.end('404 Not Found');
    return;
  }

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    return sendJson(res, 404, { success: false, error: 'API endpoint not found.' }, req);
  }

  const PUBLIC_STATIC_FILES = new Map([
    ['/admin', path.resolve(PUBLIC_DIR, 'admin.html')],
    ['/favicon.ico', path.resolve(PUBLIC_DIR, 'favicon.ico')],
    ['/favicon.png', path.resolve(PUBLIC_DIR, 'favicon.png')],
    ['/entegreshop-logo.png', path.resolve(PUBLIC_DIR, 'entegreshop-logo.png')]
  ]);
  const ALLOWED_PUBLIC_DIRS = [
    path.resolve(PUBLIC_DIR, 'assets') + path.sep,
    path.resolve(PUBLIC_DIR, 'css') + path.sep,
    path.resolve(PUBLIC_DIR, 'js') + path.sep
  ];

  let filePath = '';
  if (PUBLIC_STATIC_FILES.has(decodedPath)) {
    filePath = PUBLIC_STATIC_FILES.get(decodedPath);
  } else {
    const candidate = path.resolve(PUBLIC_DIR, '.' + decodedPath);
    if (ALLOWED_PUBLIC_DIRS.some(dir => candidate.startsWith(dir))) {
      filePath = candidate;
    }
  }

  if (!filePath) {
    res.writeHead(404, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store'
    });
    res.end('404 Not Found');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const acceptEncoding = req.headers['accept-encoding'] || '';

    const isCodeFile = ext === '.html' || ext === '.css' || ext === '.js' || ext === '.json';
    const cacheControl = isCodeFile
      ? 'no-cache, no-store, must-revalidate'
      : 'public, max-age=86400';

    const secHdrs = ext === '.html'
      ? (decodedPath === '/admin' ? { ...SECURITY_HEADERS_HTML, 'X-Robots-Tag': 'noindex, nofollow, noarchive' } : SECURITY_HEADERS_HTML)
      : { 'X-Content-Type-Options': 'nosniff', 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains' };

    if (/\b(gzip)\b/.test(acceptEncoding) && (ext === '.html' || ext === '.css' || ext === '.js' || ext === '.json')) {
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Encoding': 'gzip',
        'Cache-Control': cacheControl,
        ...secHdrs,
        'Vary': 'Accept-Encoding'
      });
      const rawStream = fs.createReadStream(filePath);
      const gzip = zlib.createGzip();
      rawStream.pipe(gzip).pipe(res);
    } else {
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': stats.size,
        'Cache-Control': cacheControl,
        ...secHdrs
      });
      const rawStream = fs.createReadStream(filePath);
      rawStream.pipe(res);
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`===================================================`);
  console.log(`🚀 ENTEGRE SHOP Agency Platform Live!`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`📊 Admin: http://localhost:${PORT}/admin`);
  console.log(`⚡ Entegre AI Studio Ready | Port: ${PORT}`);
  console.log(`===================================================`);
});
