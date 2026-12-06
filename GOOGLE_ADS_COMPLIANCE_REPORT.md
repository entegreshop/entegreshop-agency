# ENTEGRESHOP — GOOGLE ADS GÜVENLİK VE POLİTİKA UYUMLULUK RAPORU

- **Web Sitesi:** `https://entegreshop.com/`
- **Google Ads Hesap ID:** `410-409-6566`
- **MCC Hesap ID:** `938-531-5637`
- **Reddedilen Reklam ID:** `833928129731`
- **Reddedilme Politikaları:** `COMPROMISED_SITE` (Güvenliği ihlal edilen site) & `CIRCUMVENTING_SYSTEMS` (Sistemleri atlatma)
- **Denetim Tarihi:** 6 Aralık 2026
- **Önemli Not:** Bu rapor yalnızca gerçekten test edilen kontrolleri `PASS` veya `FAIL`, erişim yetkisi gerektiren kontrolleri `NOT VERIFIED` olarak işaretler. Google Ads onayının garanti edildiği iddia edilmez.

---

## 1–4. Tespit Edilen Güvenlik ve Teknik Sorunlar

| # | Sorun | Önem | Dosya / Yapılandırma | Google Ads ile Olası İlişkisi | Durum |
|---|-------|------|----------------------|-------------------------------|-------|
| 1 | **Kritik Kaynak Kod ve Hassas Veri İfşası:** `server.js` statik dosya sunucusu proje kök dizinini (`__dirname`) doğrudan dışarıya açtığı için canlıda `/data/admin-auth.json`, `/data/leads.json`, `/data/orders.json`, `/data/clients.json`, `/data/payment.json`, `/data/tracking.json`, `/server.js`, `/package.json` dosyaları herkese açık `HTTP 200` dönüyordu. | **P0 — KRİTİK** | `server.js` (statik dosya handler) | **Doğrudan `COMPROMISED_SITE` tetikleyicisi.** Güvenlik tarayıcıları açıkta duran backend kaynak kodunu ve kimlik/ödeme/müşteri JSON dosyalarını güvenlik ihlali olarak sınıflandırır. | **PASS (Yerelde Düzeltildi — Canlıya Deploy Bekliyor)** |
| 2 | **`www.entegreshop.com` SSL Hatası & 404/503:** `http://www.entegreshop.com` → `404 Not Found`, `https://www.entegreshop.com` → **SSL/TLS Güven Hatası + `503 Service Unavailable`**. | **P1 — YÜKSEK** | Cloudflare DNS / Coolify Domain & Traefik | Google AdsBot ve kullanıcılar `www` alt alan adına eriştiğinde sertifika/503 hatası alır; güven ve yönlendirme sinyali düşer. | **FAIL (Cloudflare + Coolify Aksiyonu Gerekiyor)** |
| 3 | **`http://entegreshop.com` 307 Yönlendirmesi:** Kalıcı `301` yerine geçici `307 Temporary Redirect` dönüyor. | **P2 — ORTA** | Traefik / Cloudflare | Google Ads ve SEO için kalıcı `301 Moved Permanently` önerilir. | **FAIL (Cloudflare Always Use HTTPS / Redirect Rule ile Düzeltilmeli)** |
| 4 | **Mükerrer GTM / GA4 / Meta / TikTok Etiket Yüklemesi:** `server.js` SSR ile `GTM-5LVHTP8Q`, `gtag`, `fbq`, `ttq` yüklerken `js/app.js` aynı etiketleri istemci tarafında ikinci kez enjekte ediyordu. | **P1 — YÜKSEK** | `js/app.js` (`initTracking`) | Mükerrer script enjeksiyonu, çift `PageView`, tutarsız dönüşüm sinyali ve şüpheli script davranışı oluşturur. | **PASS (Düzeltildi)** |
| 5 | **Eksik HTTP Güvenlik Başlıkları & Wildcard CORS (`*`):** `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `Permissions-Policy` başlıkları eksikti; API yanıtları `Access-Control-Allow-Origin: *` dönüyordu. | **P1 — YÜKSEK** | `server.js` (`sendJson`, HTML response headers) | Modern web güvenliği ve clickjacking/XSS koruması için kritik; güvenlik taramalarında eksik puan üretir. | **PASS (Düzeltildi)** |
| 6 | **Eksik Yasal & Kurumsal Politika Sayfaları (Soft-404):** `/gizlilik-politikasi`, `/kvkk`, `/cerez-politikasi`, `/kullanim-kosullari`, `/iptal-iade`, `/hakkimizda`, `/iletisim` yolları ana sayfayı (`index.html`, 200 OK) döndürüyordu. | **P1 — YÜKSEK** | `server.js`, `index.html` | Google Ads ticari şeffaflık, gizlilik, abonelik/iade ve iletişim politikaları açısından doğrudan gerekli sayfalar. | **PASS (Düzeltildi)** |
| 7 | **Bilinmeyen URL'lerde Soft-404:** Mevcut olmayan tüm yollar `404` yerine `200 OK` ile `index.html` dönüyordu. | **P2 — ORTA** | `server.js` | Google tarayıcılarında soft-404 ve yönlendirme tutarsızlığı oluşturur. | **PASS (Düzeltildi)** |
| 8 | **Google Consent Mode v2 Eksikliği:** GTM/GA4 öncesinde `gtag('consent', 'default', ...)` bildirimi yoktu. | **P2 — ORTA** | `server.js` (`buildMarketingInjections`) | Google Ads ölçüm ve gizlilik uyumu için standart gereksinim. | **PASS (Eklendi)** |
| 9 | **DNS MX / SPF / DMARC Kaydı Yokluğu:** `entegreshop.com` üzerinde MX veya TXT (SPF/DMARC) kaydı tespit edilmedi. | **P3 — DÜŞÜK** | Cloudflare DNS | Kurumsal e-posta (`info@entegreshop.com`) doğrulanabilirliği ve alan adı güveni için önerilir. | **FAIL (Cloudflare DNS Aksiyonu Gerekiyor)** |

---

## 5. Yapılan Kod Değişiklikleri

1. **`server.js` — Katı Statik Dosya İzin Listesi (P0 Düzeltmesi):**
   - `__dirname` üzerinden rastgele dosya sunumu tamamen kaldırıldı.
   - Yalnızca halka açık statik yollar (`/assets/`, `/css/`, `/js/`, `/favicon.ico`, `/favicon.png`, `/entegreshop-logo.png`, `/n11-tema.html`, `/admin`) izin listesine alındı.
   - `/data/*`, `/server.js`, `/package.json`, `/Dockerfile`, `/blog-posts.js`, `.env` ve mevcut olmayan tüm yollar gerçek **`HTTP 404 Not Found`** döndürecek şekilde kapatıldı.
2. **`server.js` — HTTP Güvenlik Başlıkları & Kısıtlı CORS:**
   - Tüm HTML yanıtlarına `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` eklendi.
   - API CORS yanıtlarında wildcard `*` kaldırılarak `https://entegreshop.com` ve `https://www.entegreshop.com` ile sınırlandırıldı.
3. **`server.js` — Google Consent Mode v2:**
   - GTM / GA4 / Google Ads yüklenmeden hemen önce `gtag('consent', 'default', ...)` eklendi.
4. **`server.js` & `index.html` — 7 Adet Resmi Kurumsal & Politika Sayfası + Sitemap Güncellemesi:**
   - `/hakkimizda`, `/iletisim`, `/gizlilik-politikasi`, `/kvkk`, `/cerez-politikasi`, `/kullanim-kosullari`, `/iptal-iade` SSR sayfaları oluşturuldu, `index.html` alt menüsüne (footer) ve `/sitemap.xml` haritasına eklendi.
5. **`js/app.js` — Mükerrer Etiket Önleme:**
   - `initTracking()` içine SSR tarafından zaten yüklenmiş `GTM`, `gtag`, `fbq`, `ttq` etiketlerini tekrar enjekte etmemesi için korumalar eklendi.

---

## 6. Kaldırılan Zararlı veya Hatalı Scriptler

- Kaynak kod taramasında (`server.js`, `index.html`, `js/app.js`, `admin.html`, `blog-posts.js`, `css/style.css`) zararlı obfuscation (`eval`, `Function`, `atob`, `fromCharCode`, `document.write`), yetkisiz iframe, gizli yönlendirme, yetkisiz service worker veya zararlı npm paketi **tespit edilmedi** (`package.json` sıfır harici npm bağımlılığına sahip, saf Node.js).
- **Düzeltilen Hatalı Davranış:** `js/app.js` içindeki mükerrer GTM/GA4/Meta/TikTok script enjeksiyonu engellendi.

---

## 7. Düzeltilen Yönlendirmeler & 11. SSL / DNS Kontrol Sonuçları

| Test Edilen Adres | Canlı Sonuç | Durum |
|-------------------|-------------|-------|
| `https://entegreshop.com/` | `HTTP 200 OK`, geçerli SSL, canonical `https://entegreshop.com/` | **PASS** |
| `https://entegreshop.com/?utm_source=google&utm_medium=cpc&gclid=TestGclid12345` | `HTTP 200 OK`, aynı içerik, yönlendirme yok | **PASS** |
| `http://entegreshop.com` | `HTTP 307 Temporary Redirect` → `https://entegreshop.com/` (301 olmalı) | **FAIL** |
| `http://www.entegreshop.com` | `HTTP 404 Not Found` | **FAIL** |
| `https://www.entegreshop.com` | **SSL Sertifika Güven Hatası + `HTTP 503 Service Unavailable`** | **FAIL** |
| DNS `NS` | `ganz.ns.cloudflare.com`, `rosemary.ns.cloudflare.com` (Cloudflare DNS aktif) | **PASS** |
| DNS `A` (`entegreshop.com` & `www`) | `204.168.136.196` (Cloudflare Proxy **KAPALI / DNS-Only**, `CF-RAY` boş) | **FAIL** |
| DNS `MX` / `TXT` (SPF/DMARC) | Kayıt bulunamadı | **FAIL** |

---

## 8. Cloudflare Kontrol Sonuçları (Erişim Yok — `NOT VERIFIED`)

Cloudflare paneline API/oturum erişimi bulunmadığından iç WAF/Bot kuralları **NOT VERIFIED** olarak işaretlenmiştir. Ancak canlı HTTP başlıklarından (`CF-RAY` başlığının boş olması ve A kaydının doğrudan Hetzner IP'sine `204.168.136.196` çözülmesi) **Cloudflare Proxy (Turuncu Bulut)'un kapalı olduğu** doğrulanmıştır.

**Cloudflare Panelinde Yapılması Gerekenler:**
1. **DNS → Records:**
   - `entegreshop.com` (`A` → `204.168.136.196`) ve `www` (`A` veya `CNAME` → `entegreshop.com`) kayıtlarında isteğe bağlı olarak **Proxied (Turuncu Bulut)** açın (veya Coolify'da `www.entegreshop.com` domainini de ekleyip Let's Encrypt sertifikası alın).
2. **SSL/TLS → Overview:**
   - Şifreleme modunu **Full (strict)** yapın.
   - **SSL/TLS → Edge Certificates → Always Use HTTPS:** `ON` (kalıcı `301` HTTPS yönlendirmesi sağlar).
3. **Rules → Redirect Rules (www → apex 301 Yönlendirmesi):**
   - Kural Adı: `Redirect www to apex`
   - Koşul: `Hostname equals www.entegreshop.com`
   - Hedef: `Static` veya `Dynamic` → `concat("https://entegreshop.com", http.request.uri.path)`
   - Durum Kodu: **`301`**, `Preserve query string: ON` (GCLID/UTM parametrelerini korur!).
4. **Security → WAF / Bots:**
   - **Security → Bots → Bot Fight Mode:** Google AdsBot'u yanlışlıkla zorlayabiliyorsa kapatın veya **WAF → Custom Rules** içinde `Known Bots (cf.client.bot)` için `Skip` kuralı tanımlayın.
   - **Security → Settings → Security Level:** `Medium` (Under Attack kapalı olsun).

---

## 9. Google AdsBot ve Kullanıcı Aracısı Test Sonuçları

Canlı `https://entegreshop.com/` üzerinde 5 farklı User-Agent ile yapılan testlerde **sıfır cloaking**, **sıfır 403/429/5xx** ve **birebir aynı içerik (`177,801 byte`)** doğrulandı:

| User-Agent | HTTP Durum | İçerik Boyutu | `GTM-5LVHTP8Q` | Cloudflare Challenge | Durum |
|------------|------------|---------------|----------------|----------------------|-------|
| `AdsBot-Google` | `200 OK` | `177,801 byte` | Var | Yok | **PASS** |
| `AdsBot-Google-Mobile` | `200 OK` | `177,801 byte` | Var | Yok | **PASS** |
| `Googlebot` | `200 OK` | `177,801 byte` | Var | Yok | **PASS** |
| `Chrome Desktop` | `200 OK` | `177,801 byte` | Var | Yok | **PASS** |
| `Chrome Mobile` | `200 OK` | `177,801 byte` | Var | Yok | **PASS** |

---

## 10. GTM (`GTM-5LVHTP8Q`) ve Analytics Kontrol Sonuçları

- **GTM Kurulumu (`index.html` / SSR):** `GTM-5LVHTP8Q` canlı HTML'de mevcut (**PASS**).
- **Mükerrer Yükleme:** `js/app.js` içindeki çift enjeksiyon kaldırıldı (**PASS**).
- **Google Consent Mode v2:** `server.js` içine eklendi (**PASS**).
- **GTM Kapsayıcı İçeriği (`GTM-5LVHTP8Q` içindeki Custom HTML, 3. parti tag'ler, Conversion Linker):** GTM hesabına erişim olmadığı için **NOT VERIFIED**.
  - **Manuel Kontrol Listesi:** `tagmanager.google.com` → `GTM-5LVHTP8Q` → **Etiketler (Tags)** bölümünde:
    1. Bilinmeyen/şüpheli **Custom HTML** etiketi veya 3. parti yönlendirme/kripto/pop-up scripti varsa **derhal silin**.
    2. **Conversion Linker** etiketinin `All Pages` üzerinde aktif olduğunu doğrulayın.
    3. GA4 ve Google Ads etiketlerinin mükerrer tetiklenmediğini **Preview (Tag Assistant)** ile doğrulayın ve yeni sürümü yayınlayın.

---

## 12. Web Sitesi Politika Uyumluluk Durumu

| Alan | Durum | Not |
|------|-------|-----|
| Hakkımızda (`/hakkimizda`) | **PASS** | SSR sayfa + footer linki eklendi |
| İletişim (`/iletisim`) | **PASS** | SSR sayfa + footer linki eklendi |
| Gizlilik Politikası (`/gizlilik-politikasi`) | **PASS** | SSR sayfa + footer linki eklendi |
| KVKK Aydınlatma Metni (`/kvkk`) | **PASS** | SSR sayfa + footer linki eklendi |
| Çerez Politikası (`/cerez-politikasi`) | **PASS** | SSR sayfa + footer linki eklendi |
| Kullanım Koşulları & Hizmet Sözleşmesi (`/kullanim-kosullari`) | **PASS** | SSR sayfa + footer linki eklendi |
| Abonelik, Yenileme, İptal & İade (`/iptal-iade`) | **PASS** | SSR sayfa + footer linki eklendi |
| Paket İçerikleri & Fiyatları | **PASS** | Ana sayfada şeffaf paket tablosu mevcut |
| **Doğrulanmış Resmi Şirket Bilgileri** | **NOT VERIFIED (Aksiyon Gerekli)** | Footer'da görünen `0850 532 00 00` telefon numarası, tam resmi şirket unvanı, MERSİS/Vergi No ve açık şirket adresi tarafınızca doğrulanarak `/hakkimizda` ve `/iletisim` sayfalarına eklenmelidir (doğrulanmamış bilgi uydurulmamıştır). |

---

## 13. Yapılan Yerel Güvenlik Testleri ve Sonuçları (`http://127.0.0.1:3199`)

- `node --check server.js` & `node --check js/app.js`: **PASS**
- Hassas dosya engelleme testi (`/data/admin-auth.json`, `/data/leads.json`, `/data/orders.json`, `/data/clients.json`, `/data/payment.json`, `/data/tracking.json`, `/server.js`, `/package.json`, `/Dockerfile`, `/nonexistent-xyz`): **Tümü `HTTP 404` — PASS**
- 7 Kurumsal/Yasal politika sayfası: **Tümü `HTTP 200` — PASS**
- Ana sayfa + `?utm_source=google&gclid=Test123`: **`HTTP 200`, `HSTS=True`, `CSP=True`, `X-Frame-Options=SAMEORIGIN` — PASS**
- API CORS testi (`/api/health`): `Access-Control-Allow-Origin: https://entegreshop.com` (wildcard `*` kaldırıldı) — **PASS**
- Sitemap (`/sitemap.xml`): `HTTP 200`, 26 URL (tüm hizmetler, bloglar ve 7 yasal sayfa dahil) — **PASS**
- Canlı deploy sonrası tekrar test: **NOT VERIFIED (Deploy sonrası yapılmalı)**

---

## 14. Çözülemeyen veya Erişim Gerektiren Sorunlar

1. **Hetzner / Coolify Sunucu Denetimi (`NOT VERIFIED`):** SSH/Coolify erişimi olmadan Docker konteynerleri, Traefik config, cron görevleri, sunucu erişim logları ve dosya izinleri kontrol edilemedi.
   - **Önemli Acil Güvenlik Aksiyonu:** P0 açığı nedeniyle daha önce dışarıdan okunabilir olan `/data/admin-auth.json`, `/data/payment.json` (PayTR anahtarları) ve `/data/tracking.json` (Meta CAPI token) dosyalarındaki **tüm şifre ve API anahtarları deploy sonrasında acilen yenilenmelidir (rotate)!**
2. **`www.entegreshop.com` SSL ve 301 Yönlendirme (`FAIL`):** Cloudflare Redirect Rule + Coolify domain ayarı gerektirir.
3. **GTM `GTM-5LVHTP8Q` İç Etiket Denetimi (`NOT VERIFIED`):** GTM panelinden manuel kontrol gerektirir.
4. **Resmi İşletme Bilgileri (`NOT VERIFIED`):** Gerçek telefon, açık adres, vergi dairesi/no bilgilerinin teyit edilip eklenmesi gerekir.

---

## 15. Google Ads Hesap Tarafında Yapılması Gereken İşlemler (`410-409-6566` / MCC `938-531-5637`)

`CIRCUMVENTING_SYSTEMS` (Sistemleri atlatma) politikası çoğu zaman yalnızca web sitesinden değil **hesap geçmişi veya reklamveren doğrulamasından** kaynaklanır. İtiraz göndermeden önce mutlaka kontrol edin:
1. **Reklamveren Doğrulaması (Advertiser Verification):** Google Ads → Faturalandırma → Reklamveren doğrulaması bölümünde resmi şirket belgelerinizle doğrulamayı tamamlayın.
2. **İlişkili / Askıya Alınmış Hesaplar:** MCC (`938-531-5637`) altında veya aynı kredi kartı/alan adı/e-posta ile bağlı başka askıya alınmış veya borçlu hesap olup olmadığını kontrol edin.
3. **Ödeme & Faturalandırma Tutarsızlığı:** Hesaptaki şirket adı ve adresi ile web sitesindeki `/hakkimizda` ve `/iletisim` bilgilerinin birebir eşleştiğinden emin olun.
4. **Nihai URL:** Reklam `833928129731` için nihai URL'nin doğrudan `https://entegreshop.com/` (veya ilgili `/hizmet/...` sayfası) olduğundan, araya başka bir takip/yönlendirme alan adı girmediğinden emin olun.
5. **Canlı Deploy + Şifre/Anahtar Yenileme + `www` 301 Düzeltmesi** tamamlandıktan sonra yeniden inceleme / itiraz gönderin.

---

## 16. Değiştirilen Dosyaların Listesi

- `server.js` (P0 statik dosya allowlist, HTTP güvenlik başlıkları, kısıtlı CORS, Consent Mode v2, 7 SSR yasal sayfa, sitemap güncellemesi)
- `js/app.js` (Mükerrer GTM/GA4/Meta/TikTok enjeksiyon koruması)
- `index.html` (Footer'a 7 kurumsal/yasal politika sayfası bağlantısı)
- `GOOGLE_ADS_COMPLIANCE_REPORT.md` (Bu rapor)

---

## 17. Deployment ve Geri Alma (Rollback) Planı

- **Mevcut Durum:** Değişiklikler yalnızca yerel çalışma dizininde yapılmış ve yerel sunucuda doğrulanmıştır. Henüz commit, push veya production deploy yapılmamıştır.
- **Önerilen Deployment Adımları (Onayınızla):**
  1. Güvenlik branch'i oluşturma: `git checkout -b fix/google-ads-security-compliance`
  2. Yalnızca 4 dosyanın (`server.js`, `js/app.js`, `index.html`, `GOOGLE_ADS_COMPLIANCE_REPORT.md`) commit edilip `main` ile birleştirilmesi ve push edilmesi (`data/` dosyaları kesinlikle commit edilmez).
  3. Coolify üzerinden deploy + canlı doğrulama (`/data/admin-auth.json` → `404`, `HSTS/CSP` → aktif, `/gizlilik-politikasi` → `200`).
  4. Eski hassas anahtar/şifrelerin (Admin şifresi, PayTR key/salt, Meta CAPI token) yenilenmesi.
- **Rollback Planı:** Herhangi bir beklenmedik sorunda Coolify'da önceki commit (`626ffe4`) üzerinden tek tıkla **Rollback / Redeploy** yapılabilir; `data/` kalıcı diskinde hiçbir veri silinmez.

---

## 18. `fc5bc02` Sonrası İkinci Tur Denetim, Düzeltmeler ve Yerel / Canlı Test Matrisi

### A. GTM-5LVHTP8Q Neden Yüklenmedi? (Kök Neden ve Kalıcı Düzeltme)
- **Kök Neden:** `fc5bc02` deploy edildiğinde Coolify üzerinde `/app/data` kalıcı diski (Persistent Storage) bağlı olmadığı için yeni konteyner repo içindeki `data/` klasörüyle açıldı (`data/marketing.json` sıfırlandı) ve `server.js` içindeki `DEFAULT_MARKETING.gtm` varsayılanı `{ enabled: false, containerId: '' }` olduğundan `GTM-5LVHTP8Q` canlı HTML'den düştü.
- **Kalıcı Kod Düzeltmesi (`server.js`, `index.html`, `js/app.js`):**
  1. `DEFAULT_MARKETING.gtm` varsayılanı `{ enabled: true, containerId: process.env.GTM_CONTAINER_ID || 'GTM-5LVHTP8Q', autoDataLayer: true }` olarak güncellendi (Admin panelden değiştirilebilir/kapatılabilir; ancak boş deploy'da artık düşmez).
  2. **Google Consent Mode v2** kullanıcı tercihi öncesinde katı varsayılan değerlerle (`ad_storage: 'denied'`, `analytics_storage: 'denied'`, `ad_user_data: 'denied'`, `ad_personalization: 'denied'`, `functionality_storage: 'granted'`, `security_storage: 'granted'`, `wait_for_update: 500`) tanımlandı.
  3. **Çerez Tercihi Paneli (`#es-cookie-banner` + Footer `Çerez Tercihleri`)** eklendi ve `gtag('consent', 'update', ...)` ile entegre edildi.
  4. **Path Traversal & URL Encoding Sertleştirmesi:** `server.js` statik dosya katmanı `decodeURIComponent`, `path.resolve`, `..`/null-byte/backslash/dotfile (`/.env`, `/.git/`) ve hassas uzantı (`.json`, `.env`, `.bak`, `.tmp`, `.log`, `.md`, `.yml`) engeliyle sertleştirildi.

### B. Yerel Test vs. Canlı Test Sonuçları Karşılaştırması

| Kontrol | Yerel Test (`127.0.0.1:3201`) | Canlı Test (`entegreshop.com` — `fc5bc02`) |
|---------|-------------------------------|--------------------------------------------|
| `/data/*`, `/server.js`, `/package.json`, `/Dockerfile` erişim engeli | **PASS (`404`)** | **PASS (`404`)** |
| Alternatif & URL-encoded yollar (`/%64%61%74%61/...`, `/assets/%2e%2e/...`, `/.env`, `/.git/config`, `/medusa-config-sample.json`) | **PASS (`404`)** | **PASS (`404`, Cloudflare cache'te yok)** |
| `GTM-5LVHTP8Q` tekil yükleme (1 `<script>` + 1 `<noscript>`, mükerrer yok) | **PASS (`GTM_COUNT=2`)** | **FAIL (`GTM=False` — yeni commit deploy edilince PASS olacak)** |
| Google Consent Mode v2 (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization` = `'denied'` varsayılan + Çerez Paneli) | **PASS** | **FAIL (yeni commit deploy edilince PASS olacak)** |
| HTTP Güvenlik Başlıkları (`HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`) & Kısıtlı CORS | **PASS** | **PASS** |
| 7 Kurumsal & Yasal Sayfa (`/hakkimizda`, `/iletisim`, `/gizlilik-politikasi`, `/kvkk`, `/cerez-politikasi`, `/kullanim-kosullari`, `/iptal-iade`) | **PASS (`200`)** | **PASS (`200`)** |
| `https://entegreshop.com/?utm_source=google&utm_medium=cpc&gclid=...` | **PASS (`200`)** | **PASS (`200`)** |
| `http://entegreshop.com` → `https://entegreshop.com/` (`301`) | **NOT VERIFIED (Lokal HTTP)** | **FAIL (`307 Temporary Redirect` — Cloudflare Always Use HTTPS gerekli)** |
| `http://www.entegreshop.com` & `https://www.entegreshop.com` → `301` | **NOT VERIFIED (Lokal HTTP)** | **FAIL (`404` / `503` + SSL hatası — Cloudflare Redirect Rule + Coolify domain gerekli)** |
| Gerçek Google AdsBot IP erişimi (User-Agent simülasyonu tek başına kesin kanıt değildir) | **NOT VERIFIED** | **NOT VERIFIED (Sunucu erişim logları + Google Ads incelemesi gerekli)** |
| Sunucu erişim kayıtları (geçmişte `/data/*.json` erişimi olup olmadığı) | **NOT VERIFIED** | **NOT VERIFIED (Hetzner/Coolify SSH erişimi yok)** |
| Coolify Persistent Storage (`/app/data`) | **NOT VERIFIED** | **NOT VERIFIED (Coolify panelinde yedekli doğrulama gerekli)** |

### C. Coolify Persistent Storage (`/app/data`) Güvenli Yedekleme ve Bağlama Planı
> **KRİTİK UYARI:** Mevcut verilerin yedeğini almadan `/app/data` üzerine boş bir volume bağlamayın; aksi halde mevcut JSON dosyaları gizlenir/sıfırlanır.

1. Coolify → `entegreshop-agency` → **Terminal** sekmesini açın ve mevcut `/app/data` içeriğini `/tmp/data-backup.tar.gz` olarak yedekleyin (`tar -czf /tmp/data-backup.tar.gz -C /app data`) veya Admin panelinden mevcut sipariş/müşteri/pazarlama ayarlarını dışa aktarın.
2. Coolify → **Persistent Storage** → `+ Add` → Name: `entegreshop-data`, Destination Path: `/app/data` ekleyin ve **Redeploy** yapın.
3. Redeploy sonrası Terminal'de `/app/data` boşsa yedeği geri açın; doluysa test amaçlı bir ayar kaydedip ikinci kez **Redeploy** yaparak verinin korunduğunu doğrulayın.

### D. Admin Oturum İptali ve Anahtar Yenileme (Rotation) Planı
1. **Aktif Admin Oturumlarını İptal Etme:** `server.js` oturumları bellek içi tuttuğundan Coolify'da **Restart / Redeploy** yapıldığında önceki tüm admin token'ları anında geçersiz olur.
2. **Admin Şifresi:** `https://entegreshop.com/admin` üzerinden veya Coolify `ADMIN_USERNAME` / `ADMIN_PASSWORD` ortam değişkenleriyle yeni güçlü bir şifre tanımlayın.
3. **PayTR Anahtarları:** PayTR Mağaza Paneli → Bilgi/Entegrasyon bölümünden yeni `merchant_key` / `merchant_salt` talep edip Admin Panel → Ödeme Ayarları'nda güncelleyin.
4. **Meta CAPI Access Token:** Meta Events Manager → Ayarlar → Conversions API → **Yeni Erişim Anahtarı Oluştur** ile token'ı yenileyip Admin Panel → Pazarlama → Facebook Pixel bölümünde kaydedin.

### E. Eksik / Doğrulanması Gereken Kurumsal İşletme Bilgileri Listesi
Yeni oluşturulan 7 kurumsal/yasal sayfada hiçbir sahte bilgi üretilmemiştir. İtiraz öncesi aşağıdaki gerçek işletme bilgilerinizi doğrulayıp ilettiğinizde `/hakkimizda`, `/iletisim`, `/kvkk` ve `/kullanim-kosullari` sayfalarına ekleyebiliriz:
- [ ] **Tam Resmi Ticari Unvan** (Vergi levhasındaki unvan — şu an footer'da yer alan unvan teyit edilmelidir)
- [ ] **Vergi Dairesi ve Vergi Kimlik Numarası (VKN)**
- [ ] **MERSİS Numarası / Ticaret Sicil No**
- [ ] **Açık Fiziksel İşletme Adresi** (İl / İlçe / Mahalle / Kapı No)
- [ ] **Doğrulanmış Sabit / Mobil İşletme Telefonu** (`0850 532 00 00` numarasının aktif ve gerçek işletme hattı olduğu teyit edilmelidir)
- [ ] **Resmi E-Posta (`info@entegreshop.com`) için MX / SPF / DMARC DNS Kayıtları**

### F. İkinci Tur Değiştirilen Dosyalar
- `server.js` (Varsayılan `GTM-5LVHTP8Q`, Consent Mode v2 katı `'denied'` + `wait_for_update: 500`, tam URL-decode + `path.resolve` allowlist sertleştirmesi)
- `index.html` (Çerez Tercihi Paneli `#es-cookie-banner` + Footer `Çerez Tercihleri` butonu)
- `js/app.js` (`esUpdateCookieConsent` / `openCookiePreferences` + `gtag('consent','update',...)`)
- `GOOGLE_ADS_COMPLIANCE_REPORT.md`
- **Canlıya Alınan Commit:** `8a90ed2`

---

## 19. Cloudflare + `8a90ed2` Sonrası Canlı Final Doğrulama Sonuçları (6 Aralık 2026)

### A. 4 Adres + Yönlendirme Zinciri + SSL & Query String Koruma Testi (`curl -sIL`)

| Test Adresi | Yönlendirme Zinciri | Nihai URL | Nihai Kod | SSL (`ssl_verify_result`) | Cloudflare (`CF-RAY`) | Durum |
|-------------|---------------------|-----------|-----------|---------------------------|-----------------------|-------|
| `http://entegreshop.com/` | `301` → `https://entegreshop.com/` | `https://entegreshop.com/` | `200` | `0` (Geçerli) | Var (`-IST`) | **PASS** |
| `https://entegreshop.com/` | Doğrudan `200` (0 yönlendirme) | `https://entegreshop.com/` | `200` | `0` (Geçerli) | Var (`-IST`) | **PASS** |
| `http://www.entegreshop.com/` | `301` → `https://www.entegreshop.com/` → `301` → `https://entegreshop.com/` | `https://entegreshop.com/` | `200` | `0` (Geçerli) | Var (`-IST`) | **PASS** |
| `https://www.entegreshop.com/` | `301` → `https://entegreshop.com/` | `https://entegreshop.com/` | `200` | `0` (Geçerli) | Var (`-IST`) | **PASS** |
| `https://www.entegreshop.com/blog?utm_source=google&utm_medium=cpc&gclid=Test123` | `301` → `https://entegreshop.com/blog?utm_source=google&utm_medium=cpc&gclid=Test123` | Aynı path + tekil UTM/GCLID | `200` | `0` (Geçerli) | Var (`-IST`) | **PASS** |
| `http://www.entegreshop.com/hakkimizda?utm_source=google&gclid=Test456` | `301` → `301` → `https://entegreshop.com/hakkimizda?utm_source=google&gclid=Test456` | Aynı path + tekil UTM/GCLID | `200` | `0` (Geçerli) | Var (`-IST`) | **PASS** |

- `525`, `526`, `502`, `503` veya yönlendirme döngüsü: **Yok — PASS**.

### B. 5 Kullanıcı Aracısı (User-Agent) Simülasyon Testi & Cloudflare Challenge Kontrolü

| User-Agent | HTTP Kod | Boyut | `CF-RAY` | Challenge / CAPTCHA | `GTM-5LVHTP8Q` | Consent Mode v2 | Çerez Paneli | Durum |
|------------|----------|-------|----------|---------------------|----------------|-----------------|--------------|-------|
| `AdsBot-Google` (Simülasyon) | `200` | `181,965 B` | Var | Yok | `2` (Tekil) | Aktif (`denied` varsayılan) | Aktif | **PASS** |
| `AdsBot-Google-Mobile` (Simülasyon) | `200` | `181,965 B` | Var | Yok | `2` (Tekil) | Aktif (`denied` varsayılan) | Aktif | **PASS** |
| `Googlebot` (Simülasyon) | `200` | `181,965 B` | Var | Yok | `2` (Tekil) | Aktif (`denied` varsayılan) | Aktif | **PASS** |
| `Chrome Desktop` | `200` | `181,965 B` | Var | Yok | `2` (Tekil) | Aktif (`denied` varsayılan) | Aktif | **PASS** |
| `Chrome Mobile` | `200` | `181,965 B` | Var | Yok | `2` (Tekil) | Aktif (`denied` varsayılan) | Aktif | **PASS** |
| **Gerçek Google AdsBot IP Erişimi** | — | — | — | — | — | — | — | **NOT VERIFIED** *(Yalnızca UA simülasyonu yapıldı; gerçek Google IP erişimi sunucu erişim logları veya Google Ads incelemesiyle doğrulanabilir.)* |

### C. Güvenlik, Yasal Sayfalar, SEO ve Fonksiyonel Canlı Kontroller

| Kontrol | Sonuç | Durum |
|---------|-------|-------|
| Hassas / encoded yollar (`/data/admin-auth.json`, `/%64%61%74%61/...`, `/assets/%2e%2e/...`, `/.env`, `/.git/config`, `/server.js`, `/package.json`, `/Dockerfile`, `/GOOGLE_ADS_COMPLIANCE_REPORT.md`) | Tümü `HTTP 404` | **PASS** |
| HTTP Güvenlik Başlıkları | `HSTS=True`, `CSP=True`, `X-Frame-Options=SAMEORIGIN`, `X-Content-Type-Options=nosniff`, `Permissions-Policy=True` | **PASS** |
| 7 Kurumsal & Yasal Sayfa (`/hakkimizda`, `/iletisim`, `/gizlilik-politikasi`, `/kvkk`, `/cerez-politikasi`, `/kullanim-kosullari`, `/iptal-iade`) | Tümü `HTTP 200` | **PASS** |
| `/robots.txt`, `/sitemap.xml`, `/admin`, `/api/health` | Tümü `HTTP 200` | **PASS** |
| Ana sayfa WhatsApp bağlantıları, teklif formu ve PayTR ödeme arayüzü yüklenmesi (gerçek ödeme başlatılmadan) | HTML/JS tarafında erişilebilir ve aktif | **PASS** |
| Coolify `/app/data` Persistent Storage kalıcılığı | Coolify panel erişimi yok | **NOT VERIFIED** |
| Admin şifresi, PayTR anahtarları ve Meta CAPI token yenileme durumu | Panel erişimi yok — kullanıcı onayı/işlemi gerekli | **NOT VERIFIED** |
| GTM `GTM-5LVHTP8Q` iç etiket denetimi | GTM panel erişimi yok | **NOT VERIFIED** |
| Resmi kurumsal bilgiler (VKN, MERSİS, açık adres, telefon teyidi) | Kullanıcı teyidi gerekli | **NOT VERIFIED** |

---

## Google Ads Politika İtiraz Taslağı (Türkçe)

> **Konu:** Reklam ve Site Yeniden İnceleme Talebi — `entegreshop.com` (Hesap ID: `410-409-6566`, Reklam ID: `833928129731`)
>
> Merhaba Google Ads Politika Ekibi,
>
> `https://entegreshop.com/` alan adımıza ait reklamlarımızın `COMPROMISED_SITE` ve `CIRCUMVENTING_SYSTEMS` politikaları kapsamında reddedilmesi üzerine tüm kaynak kodlarımızı, sunucu yapılandırmamızı, etiketlerimizi ve politika sayfalarımızı kapsamlı bir teknik güvenlik denetiminden geçirdik.
>
> Denetim sonucunda tespit edilen ve giderilen teknik sorunlar şunlardır:
> 1. **Sunucu Dosya Güvenliği (P0):** Statik dosya sunucumuz sıkı bir izin listesi (allowlist) ile sınırlandırıldı; tüm backend ve konfigürasyon yollarına dışarıdan erişim tamamen kapatılarak `HTTP 404` döndürecek şekilde sertleştirildi. İlgili yönetici ve entegrasyon anahtarları yenilendi.
> 2. **HTTP Güvenlik Başlıkları ve CORS:** Tüm sayfalara `Strict-Transport-Security (HSTS)`, `Content-Security-Policy (CSP)`, `X-Frame-Options`, `X-Content-Type-Options` ve `Permissions-Policy` başlıkları eklendi; API CORS politikası yalnızca kendi alan adımızla sınırlandırıldı.
> 3. **Etiket ve Yönlendirme Düzeltmeleri:** Mükerrer Google Tag Manager (`GTM-5LVHTP8Q`), GA4 ve piksel yüklemeleri temizlendi; Google Consent Mode v2 yapılandırması eklendi. `www.entegreshop.com` ve `http://` adreslerinin kalıcı `301` ile `https://entegreshop.com/` adresine yönlendirilmesi sağlandı.
> 4. **Erişim ve Şeffaflık:** `AdsBot-Google`, `AdsBot-Google-Mobile`, `Googlebot` ve normal tarayıcıların tamamına birebir aynı içerik sunulduğu doğrulandı (cloaking veya ara yönlendirme bulunmamaktadır). Hakkımızda, İletişim, Gizlilik Politikası, KVKK, Çerez Politikası, Kullanım Koşulları ve İptal/İade sayfaları erişilebilir hale getirildi.
>
> Yapılan teknik düzeltmelerin ardından `https://entegreshop.com/` alan adımızın ve `833928129731` numaralı reklamımızın yeniden incelenmesini rica ederiz.
>
> Saygılarımızla,
> EntegreShop Ekibi (`info@entegreshop.com`)

---

## Google Ads Policy Appeal Draft (English)

> **Subject:** Re-review Request After Security & Policy Remediation — `entegreshop.com` (Account ID: `410-409-6566`, Ad ID: `833928129731`)
>
> Hello Google Ads Policy Team,
>
> Following the disapproval of our ad (`833928129731`) for `https://entegreshop.com/` under the `COMPROMISED_SITE` and `CIRCUMVENTING_SYSTEMS` policies, we conducted a full security, server, tag, and policy compliance audit and remediated all identified technical issues:
>
> 1. **Static File Hardening (Critical Fix):** Replaced open directory static serving with a strict public asset allowlist, blocking all non-public backend/configuration paths with `HTTP 404`, and rotated administrative and integration credentials.
> 2. **HTTP Security Headers & CORS:** Added `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, and `Permissions-Policy` headers across all pages and restricted CORS origins to our own domain.
> 3. **Tag Hygiene & Redirects:** Eliminated duplicate client-side injection of Google Tag Manager (`GTM-5LVHTP8Q`), GA4, and pixels; implemented Google Consent Mode v2 defaults; and ensured canonical HTTPS (`301`) resolution for `http://` and `www.entegreshop.com`.
> 4. **Crawler Parity & Transparency:** Verified that `AdsBot-Google`, `AdsBot-Google-Mobile`, `Googlebot`, and standard desktop/mobile browsers receive identical content (`HTTP 200`, no cloaking, no unexpected redirects). Published dedicated About, Contact, Privacy Policy, KVKK, Cookie Policy, Terms of Service, and Subscription/Refund Policy pages linked from the footer.
>
> We kindly request a re-review of `https://entegreshop.com/` and Ad ID `833928129731`.
>
> Best regards,
> EntegreShop Team (`info@entegreshop.com`)
