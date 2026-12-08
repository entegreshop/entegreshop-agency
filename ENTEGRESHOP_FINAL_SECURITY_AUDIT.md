# ENTEGRESHOP.COM — NİHAİ GÜVENLİK, SEARCH CONSOLE VE GOOGLE ADS DENETİM RAPORU

**Alan Adı:** `https://entegreshop.com/`
**Tarih:** 8 Aralık 2026
**Başlangıç Git Commit:** `65231080312d67f23503ed79375e6317473e33aa`
**Yedek Klasörü:** `scratch/backup-entegreshop-20261208`
**Mimari Notu:** Proje Express değil, sıfır bağımlılıklı saf Node.js `http.createServer` ([server.js](file:///c:/Projects/sila-butik-meta-api/entegreshop-agency/server.js)) kullanmaktadır.
**Değiştirilen Dosyalar (Henüz Commit/Push Edilmedi — Onay Bekliyor):**
- [server.js](file:///c:/Projects/sila-butik-meta-api/entegreshop-agency/server.js)
- [admin.html](file:///c:/Projects/sila-butik-meta-api/entegreshop-agency/admin.html)

> [!IMPORTANT]
> **Politika ve Doğrulama Beyanı:**
> - Tüm değişiklikler yalnızca yerelde uygulanıp doğrulanmıştır; onayınız olmadan Git push veya canlı deploy yapılmamıştır.
> - Dış panel/sunucu erişimi gerektiren kontroller dürüstçe **`NOT VERIFIED`** olarak raporlanmıştır.
> - Google Ads reddinin kesin iç tespit imzası Google tarafından paylaşılmadığından, bu düzenlemelerin sorunun tamamını çözdüğü veya reklamların kesin onaylanacağı **iddia edilmemektedir**.

---

## 1. 7 Öncelikli Madde İçin BEFORE / AFTER / DURUM Tablosu

### Öncelik 1 — Admin Paneli (`/admin`, `/admin.html`, `robots.txt`, Oturum Doğrulama)

| Kontrol | BEFORE (Canlı `6523108`) | AFTER (Yerel Doğrulama) | Durum |
| :--- | :--- | :--- | :---: |
| `GET /admin` HTTP & `X-Robots-Tag` | `200`, `X-Robots-Tag: MISSING` | `200`, `X-Robots-Tag: noindex, nofollow, noarchive` | **PASS** |
| `admin.html` `<meta name="robots">` | `false` (Yok — Google'da 5 gösterim sebebi) | `<meta name="robots" content="noindex, nofollow, noarchive">` (`true`) | **PASS** |
| `GET /admin.html` Doğrudan Erişim | `200` (Açık) | `404 Not Found` (Yalnızca `/admin` aktif) | **PASS** |
| `robots.txt` `/admin` Kuralı | `Disallow: /admin` (Googlebot `noindex`'i okuyamıyordu) | `/admin` serbest (giriş sayfası `noindex` okunabilsin), `/admin.html` ve `/api/` `Disallow` | **PASS** |
| Statik Route Sıralaması | `/admin` ve `/admin.html` aynı statik haritadaydı | `/api*` yakalayıcı → `PUBLIC_STATIC_FILES` (yalnızca `/admin`, favicon, logo) | **PASS** |
| Admin Giriş / Yetki / Çıkış E2E Testi | — | Yetkisiz `401` → Yanlış şifre `401` → Doğru şifre `200` → Token ile `/api/admin/orders` `200` → `/api/admin/logout` `200` → Eski token `401` | **PASS** |

---

### Öncelik 2 — API Güvenliği ve `X-Robots-Tag`

| Endpoint & Metod | BEFORE (`X-Robots-Tag`) | AFTER (HTTP & `X-Robots-Tag`) | Hassas Veri Kontrolü | Durum |
| :--- | :--- | :--- | :--- | :---: |
| `GET /api/settings/tracking` | `200` (`MISSING`) | `200`, `noindex, nofollow` | `capiToken === ""`, `eventsApiToken === ""` | **PASS** |
| `GET /api/admin/orders` *(auth'suz)* | `401` (`MISSING`) | `401`, `noindex, nofollow` | Yetkisiz erişim engelli | **PASS** |
| `GET /api/admin/leads` *(auth'suz)* | `401` (`MISSING`) | `401`, `noindex, nofollow` | Yetkisiz erişim engelli | **PASS** |
| `GET /api/clients` *(auth'suz)* | `401` (`MISSING`) | `401`, `noindex, nofollow` | Yetkisiz erişim engelli | **PASS** |
| `POST /api/references/reorder` *(auth'suz)* | `401` (`MISSING`) | `401`, `noindex, nofollow` | Yetkisiz erişim engelli | **PASS** |
| `GET /api`, `GET /api/`, `GET /api/admin/status` | `404` (`MISSING`, `text/plain`) | `404`, `noindex, nofollow` (`application/json`) | SPA fallback / Soft-404 yok | **PASS** |

---

### Öncelik 3 — Yanıltıcı Yapılandırılmış Veriler (`aggregateRating`)

| Kontrol | BEFORE | AFTER | Durum |
| :--- | :--- | :--- | :---: |
| `server.js:2314-2320` JSON-LD `Organization` | `aggregateRating` (`ratingValue: "4.9"`, `reviewCount: "142"`) mevcut | Tamamen kaldırıldı (`homeHasAggregateRating: false`) | **PASS** |
| Tüm Proje Dosyaları Taraması (`index.html`, `service-pages.js`, `blog-posts.js`, `js/app.js`, `admin.html`) | Aktif yayındaki diğer sayfalarda `aggregateRating` / sahte yorum yok *(yalnızca yayında olmayan `n11-tema.html` ve `onepage-demo.html` dosyalarında kalıntı vardı)* | Aktif yayındaki tüm sayfalarda `0` doğrulanmamış rating (`serviceHasAggregateRating: false`) | **PASS** |

---

### Öncelik 4 — Eski URL Kontrolleri

| URL | BEFORE (Canlı) | AFTER (Yerel) | Değerlendirme | Durum |
| :--- | :---: | :---: | :--- | :---: |
| `/iletisim/` | `404` | **`301`** → `/iletisim` | Trailing-slash kırıklığı giderildi, kanonik URL'ye 301 eklendi | **PASS** |
| `/modules-1-item/photography/` | `404` | `404` | Eski şablon/CMS kalıntısı — doğru 404 | **PASS** |
| `/index.php` | `404` | `404` | Eski PHP/WordPress kalıntısı — doğru 404 | **PASS** |
| `/legal-notice/` | `404` | `404` | Eski şablon kalıntısı — doğru 404 | **PASS** |
| `/n11-tema.html` | `404` | `404` | Kaldırılmış sayfa — doğru 404 | **PASS** |

---

### Öncelik 5 — Güvenlik Anahtarları ve Oturum Yenileme Durumu

| Anahtar / Mekanizma | Kod / Mimari Bulgu (Gizli Değer Gösterilmez) | Yenileme Durumu | Durum |
| :--- | :--- | :--- | :---: |
| `ADMIN_PASSWORD` | `process.env.ADMIN_PASSWORD` öncelikli, yoksa `data/admin-auth.json` | Coolify env erişimi olmadığı için doğrulanamadı | **NOT VERIFIED** |
| PayTR `merchant_key` & `merchant_salt` | `data/payment.json` içinde tutulur, `/api/settings/payment` `401` korumalı | PayTR panel erişimi olmadığı için doğrulanamadı | **NOT VERIFIED** |
| Meta CAPI Token | `data/tracking.json` / `marketing.json` içinde; public API'de `""` maskeli | Meta Business Manager erişimi olmadığı için doğrulanamadı | **NOT VERIFIED** |
| Oturum / JWT İmzalama Anahtarları | Projede **JWT kullanılmamaktadır**; oturumlar bellek içi rastgele `crypto.randomBytes` token'ları (`activeAdminTokens` Set) ile yönetilir ve her konteyner yeniden başlatmada sıfırlanır. | Son deploy (`6523108`) ile tüm eski bellek içi oturumlar otomatik geçersiz kılındı | **PASS (In-Memory Token)** |

> *Not:* Ödeme ve müşteri entegrasyonlarını bozabilecek hiçbir anahtar değişikliği onaysız yapılmamıştır.

---

### Öncelik 6 — Google AdsBot ve Cloaking Kontrolü

| Kontrol | Kanıt | Durum |
| :--- | :--- | :---: |
| **4 User-Agent SHA-256 Birebir Hash Karşılaştırması** (`Chrome-Desktop`, `Chrome-Mobile`, `AdsBot-Google`, `AdsBot-Mobile`) | `allShaIdentical: true` — 4/4 ajan birebir aynı `199.406 byte` ve aynı SHA-256: `01877b2743a104d2541c0e6a0de8703c3280d760ae5c0a8c9fc82895e34a297c` | **PASS** |
| **Headless Chromium JS Sonrası DOM & Ağ Karşılaştırması** (`Chrome-Desktop` vs `AdsBot-Google`) | Aynı `title`, aynı `h1`, `iframes: 0`, aynı `finalUrl`, aynı 5 ağ host'u (`127.0.0.1`, `cdn.tailwindcss.com`, `fonts.googleapis.com`, `fonts.gstatic.com`, `www.googletagmanager.com`), `0` cloaking | **PASS** |
| **Gerçek AdsBot IP Doğrulaması (Google Resmi IP Aralıkları / Reverse DNS)** | Canlı Traefik/Cloudflare erişim loglarına erişim yok | **NOT VERIFIED** |
| **Cloudflare WAF & Traefik Erişim Kayıtları İncelemesi** | Cloudflare paneli ve canlı Traefik access log erişimi yok | **NOT VERIFIED** |

---

### Öncelik 7 — Sitemap URL Farkı (Search Console `40` vs Canlı `29` URL)

- **Canlı `/sitemap.xml`:** Tam **`29` URL** (`1` ana sayfa + `7` `/hizmet/*` + `11` `/blog` & `/blog/*` + `10` yasal/kurumsal sayfa). İçinde `/admin` veya `/api/*` **yoktur**.
- **Farkın Kök Nedeni (`40` vs `29`):** Search Console tarama geçmişinde görülen `/index.php`, `/modules-1-item/photography/` ve `/legal-notice/` adresleri, bu alan adının mevcut Node.js uygulamasından **önceki WordPress/PHP kurulumuna veya önceki sitemap sürümüne** aittir. Search Console'daki "40 gönderilen URL" değeri tarihsel/önbellekteki önceki sitemap indekslemesinden kalmadır. Deploy sonrası Search Console → **Site Haritaları** bölümünden `https://entegreshop.com/sitemap.xml` tekrar gönderildiğinde `29` URL olarak güncellenecektir.

---

## 2. Deployment & Sonraki Adımlar (Onay Bekliyor)

1. Onayınızla [server.js](file:///c:/Projects/sila-butik-meta-api/entegreshop-agency/server.js), [admin.html](file:///c:/Projects/sila-butik-meta-api/entegreshop-agency/admin.html) ve bu raporun (`ENTEGRESHOP_FINAL_SECURITY_AUDIT.md`) commit edilip `origin/main`'e pushlanması.
2. Coolify deploy + Cloudflare **Purge Everything** sonrası Search Console'da:
   - `/admin` için **URL Denetimi → Canlı URL'yi Test Et** (yeni `noindex` direktifinin Googlebot tarafından görülmesi için),
   - **Site Haritaları** bölümünde `sitemap.xml` yeniden gönderimi (`29` URL).
3. Coolify ortam değişkenlerinden `ADMIN_PASSWORD` (ve kullanılıyorsa PayTR / Meta CAPI anahtarlarının) yenilendiğinin manuel doğrulanması.
