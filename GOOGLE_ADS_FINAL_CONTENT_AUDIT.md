# EntegreShop.com — Google Ads Politika, İçerik, UX ve Performans Son Denetim Raporu

**Denetlenen Alan Adı:** `https://entegreshop.com/`
**Denetim Tarihi:** 6 Aralık 2026
**İlgili Google Ads Kimlikleri:** Hesap `410-409-6566` | MCC `938-531-5637` | Reddedilen Reklam `833928129731` | GTM `GTM-5LVHTP8Q`
**Kapsam:** 29 sitemap URL'si, 7 özgün `/hizmet/*` Google Ads açılış sayfası, `/n11-tema.html` demo sayfası, `/admin`, ticari şeffaflık, 5 ekran boyutunda gerçek Headless Chromium tarayıcı testi, CSP & Consent Mode v2 testi, yerel Lighthouse CLI mobil/masaüstü performans testi ve 9 Google Ads politika kontrolü.

> [!IMPORTANT]
> **Politika ve Garanti Beyanı:**
> - Bu raporda yalnızca doğrulanmış gerçek test çıktıları **`PASS`** / **`FAIL`** olarak işaretlenmiştir. Dış panel erişimi gerektiren veya doğrulanamayan maddeler açıkça **`NOT VERIFIED`** olarak raporlanmıştır.
> - Web sitesindeki teknik ve içerik iyileştirmeleri **Google Ads onayını veya itiraz kabulünü garanti etmez**.
> - `CIRCUMVENTING_SYSTEMS` (Sistemleri Atlatma) politikası hesap geçmişi, ödeme yöntemleri ve MCC bağlantılarıyla ilişkili olabilir; kod değişiklikleri hesap geçmişini gizlemez.

---

## 1. Kategori Bazlı Özet Değerlendirme

| Kategori | Durum | Özet Değerlendirme |
| :--- | :---: | :--- |
| **1. Teknik Uygunluk** | **PASS** | 29/29 sitemap URL'si `HTTP 200`, 14/14 görsel `HTTP 200`, 4 URL varyantı `301` ile `https://entegreshop.com/` adresine ulaşıyor. `/n11-tema.html` `Dockerfile` içine eklendi (`HTTP 200`). 5 ekran boyutunda (`375×812`, `390×844`, `768×1024`, `1440×900`, `1920×1080`) yatay taşma = `0`, JS exception = `0`, CSP ihlali = `0`, konsol hatası = `0`. Lighthouse Masaüstü **94/100**, SEO **100/100**, Mobil **53/100** (CLS `0`). |
| **2. İçerik Uygunluğu** | **PASS*** *(Adres Eksik)* | 7 adet `/hizmet/*` rotasının tamamı özgün `H1`, SEO metadata, `Service` + `FAQPage` + `BreadcrumbList` yapılandırılmış veri, doğrulanmış paket fiyatları, KDV/hosting/yenileme şeffaflığı, teslimat süreci, SSS, teklif formu ve WhatsApp CTA ile bağımsız Google Ads açılış sayfalarına dönüştürüldü. Sahte geri sayım, `%30 indirim` ve `ROAS` vaatleri kaldırıldı. `/n11-tema.html` demo sayfasına sabit **"ÖRNEK TASARIM DEMOSU"** şeffaf uyarı bandı ve `noindex, follow` eklendi. **Kalan kullanıcı aksiyonu:** Admin → **AYARLAR** bölümünde **Açık İşletme Adresi (`address`)** doldurulmalıdır. |
| **3. Güvenlik** | **PASS** *(Anahtar Yenileme NOT VERIFIED)* | Hassas dosya yolları (`/data/*`, `/server.js`, encoded varyantlar) `404`; yetkisiz admin/ayar API'leri `401` (`SECRET_LEAK=false`). HSTS, CSP, X-Frame-Options, Permissions-Policy aktif. Google Ads (`www.google.com/ccm/collect`, `rmkt/collect`, `ad.doubleclick.net`) CSP engeli tespit edilip `connect-src` güncellemesiyle sıfırlandı (`CSP_COUNT: 0`). Önceki sızıntı sonrası Admin şifresi, PayTR anahtarları ve Meta CAPI token yenileme durumu dış panel erişimi olmadığından **`NOT VERIFIED`**. |
| **4. Dönüşüm Ölçümü** | **PASS** *(GTM İçi Etiketler NOT VERIFIED)* | Headless Chromium'da `GTM-5LVHTP8Q` yüklendiği (`dataLayer` aktif), çerez banner'ında **"Yalnızca Zorunlu"** tıklanınca `es_cookie_consent=denied` + `gtag('consent','update',{ad_storage:'denied'})`, **"Tümünü Kabul Et"** tıklanınca `granted` + `update granted` tetiklendiği doğrulandı. Çerez banner'ı tüm `/hizmet/*`, `/blog/*` ve yasal sayfalara eklendi. GTM konteyner içi etiketler panel erişimi olmadığından **`NOT VERIFIED`**. |
| **5. Hesap Politikası** | **NOT VERIFIED** | Site tarafında cloaking, sahte sayaç, gizli yönlendirme veya zararlı script yoktur. Ancak Google Ads hesap (`410-409-6566`) ve MCC (`938-531-5637`) geçmişi manuel panel incelemesi gerektirir. |

---

## 2. 7 Özgün `/hizmet/*` Google Ads Açılış Sayfası Doğrulaması

Tüm 7 hizmet rotası [service-pages.js](file:///c:/Projects/sila-butik-meta-api/entegreshop-agency/service-pages.js) üzerinden bağımsız SSR sayfalar olarak oluşturulmuş ve yerelde doğrulanmıştır (`uniqueH1Count = 7/7`, bilinmeyen `/hizmet/*` slug → `HTTP 404`):

| # | URL | HTTP | Özgün H1 | Schema (`Service`+`FAQ`+`Breadcrumb`) | Teklif Formu & WA | Şeffaflık & Çerez | Durum |
| :-: | :--- | :-: | :--- | :-: | :-: | :-: | :-: |
| 1 | `/hizmet/e-ticaret-paketleri` | 200 | Anahtar Teslim E-Ticaret Paketleri ve Mağaza Altyapısı | PASS | PASS | PASS | **PASS** |
| 2 | `/hizmet/onepage-eticaret` | 200 | OnePage E-Ticaret: Tek Sayfada Hızlı ve Sade Satış Altyapısı | PASS | PASS | PASS | **PASS** |
| 3 | `/hizmet/meta-ads-danismanligi` | 200 | Meta Ads (Instagram & Facebook) Reklam Yönetimi ve CAPI Kurulumu | PASS | PASS | PASS | **PASS** |
| 4 | `/hizmet/google-ads-yonetimi` | 200 | Google Ads, Arama Ağı ve Shopping Kampanya Yönetimi | PASS | PASS | PASS | **PASS** |
| 5 | `/hizmet/tiktok-openai-ads` | 200 | TikTok Ads ve Çok Kanallı Dijital Reklam Yönetimi | PASS | PASS | PASS | **PASS** |
| 6 | `/hizmet/entegre-ai-studio` | 200 | Entegre AI Studio: E-Ticaret İçerik, SEO ve Veri Otomasyonu | PASS | PASS | PASS | **PASS** |
| 7 | `/hizmet/kurumsal-web-tasarim` | 200 | Kurumsal Web Tasarım ve Teknik SEO Altyapısı | PASS | PASS | PASS | **PASS** |

---

## 3. Sitemap (29 URL) ve Ek Rotalar Sayfa Bazlı Sonuçlar

| Sayfa Grubu | URL Sayısı | HTTP | Sonuç | Not |
| :--- | :-: | :-: | :---: | :--- |
| Ana Sayfa (`/`) | 1 | 200 | **PASS*** | Sahte sayaç/ROAS temizlendi, KDV/hosting kutusu eklendi, şirket unvanı dinamikleştirildi. Açık adres Admin'den girilmeli. |
| Özgün Hizmet Sayfaları (`/hizmet/*`) | 7 | 200 | **PASS** | 7/7 özgün H1, fiyat, kapsam, teslimat, SSS, teklif formu, WhatsApp ve Schema.org |
| Kurumsal & Yasal Sayfalar (`/hakkimizda`, `/iletisim`, `/gizlilik-politikasi`, `/kvkk`, `/cerez-politikasi`, `/kullanim-kosullari`, `/kullanim-sozlesmesi`, `/insan-kaynaklari-politikasi`, `/cevresel-ve-sosyal-politika`, `/iptal-iade`) | 10 | 200 | **PASS*** | Gerçek Türkçe hukuki içerik, Admin kurumsal bilgileri dinamik yansıyor; `address` alanı Admin'den doldurulmalı. |
| Blog Ana Sayfa & Yazılar (`/blog`, `/blog/*`) | 11 | 200 | **PASS** | 11/11 özgün içerik, bozuk görsel = 0 |
| Demo Sayfası (`/n11-tema.html`) | 1 | 200 | **PASS** | `Dockerfile` düzeltildi; sabit **"ÖRNEK TASARIM DEMOSU"** şeridi ve `noindex, follow` eklendi |
| Yönetim Paneli (`/admin`) | 1 | 200 | **PASS** | Kimlik doğrulamasız tüm korumalı API uçları `HTTP 401` (`SECRET_LEAK=false`) |

---

## 4. Gerçek Tarayıcı (Headless Chromium) & Lighthouse CLI Test Kanıtları

### 4.1. 5 Ekran Boyutu Test Sonuçları (Headless Chromium)

| Ekran Boyutu | Yatay Taşma | `scrollWidth / innerWidth` | Mobil Menü | GTM Script | Durum |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Mobil `375 × 812` | `false` | `375 / 375` | `true` | `true` | **PASS** |
| Mobil `390 × 844` | `false` | `390 / 390` | `true` | `true` | **PASS** |
| Tablet `768 × 1024` | `false` | `768 / 768` | `true` | `true` | **PASS** |
| Masaüstü `1440 × 900` | `false` | `1433 / 1440` | `true` | `true` | **PASS** |
| Masaüstü `1920 × 1080` | `false` | `1913 / 1920` | `true` | `true` | **PASS** |

- **JS İstisnaları (`Runtime.exceptionThrown`):** `0` (**PASS**)
- **CSP İhlalleri (Düzeltme Öncesi → Sonrası):** `24` (Google Ads `www.google.com/ccm/collect`, `rmkt/collect`, `ad.doubleclick.net`) → `0` (**PASS**)
- **Konsol Hataları (Düzeltme Sonrası):** `0` (**PASS**)
- **Çerez Banner & Consent Mode v2 İnteraktif Testi:**
  - İlk açılışta banner görünür: `true`
  - **"Yalnızca Zorunlu"** tıklama sonrası: `localStorage.es_cookie_consent = "denied"`, `dataLayer` → `consent update denied`
  - **"Tümünü Kabul Et"** tıklama sonrası: `localStorage.es_cookie_consent = "granted"`, `dataLayer` → `consent update granted` (**PASS**)
- **Kaydedilen Ekran Görüntüleri:** `home-mobile-375x812.png`, `home-mobile-390x844.png`, `home-tablet-768x1024.png`, `home-desktop-1440x900.png`, `home-desktop-1920x1080.png`, `service-google-ads-1440x900.png`, `demo-n11-1440x900.png` (çalışma alanı `scratch/audit-shots/` altında).

### 4.2. Yerel Lighthouse CLI Performans Sonuçları (`https://entegreshop.com/`)

> PageSpeed Insights genel API'si anahtarsız istekte `HTTP 429` döndüğü için ölçüm yerel **Lighthouse CLI** ile gerçekleştirilmiştir:

| Profil | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **Masaüstü (Desktop)** | **94** | **82** | **92** | **100** | `0.9 s` | `0.9 s` | `0.033` | `120 ms` |
| **Mobil (Mobile)** | **53** | **82** | **92** | **100** | `3.4 s` | `3.4 s` | `0` | `1.930 ms` |

- *Not:* Mobil TBT (`1.930 ms`) ağırlıklı olarak çalışma zamanı `cdn.tailwindcss.com` JIT derleyicisinden kaynaklanmaktadır; ileride derlenmiş statik CSS'e geçilirse mobil performans skoru önemli ölçüde artacaktır.

---

## 5. Google Ads 9 Politika Başlığı Son Kontrolü

| Google Ads Politikası | Durum | Teknik / İçerik Bulgusu |
| :--- | :---: | :--- |
| **Compromised Site** | **PASS*** | Hassas dosya/API sızıntısı kapatıldı (`404`/`401`), HSTS + CSP (`0` ihlal) + SSL Full (strict) aktif. *(Eski anahtarların yenilenmesi `NOT VERIFIED`)* |
| **Circumventing Systems** | **NOT VERIFIED** | Sitede cloaking, gizli yönlendirme veya sahte sayaç yok. Ancak hesap/ödeme/MCC geçmişi yalnızca Google Ads panelinde değerlendirilebilir. |
| **Misrepresentation** | **PASS*** | Sahte geri sayım, kanıtsız `%30 indirim` ve `ROAS` vaatleri kaldırıldı; KDV (%20), kurulum, alan adı, hosting, yenileme ve iptal koşulları açıkça yazıldı; demo sayfası açıkça işaretlendi. **Fiziksel işletme adresi Admin → AYARLAR'dan girilmelidir.** |
| **Destination Not Working** | **PASS** | 29/29 sitemap URL'si + `/n11-tema.html` + `/admin` `HTTP 200`, 0 kırık görsel, bilinmeyen `/hizmet/*` → gerçek `404`. |
| **Destination Not Crawlable** | **PASS** | `robots.txt` ve `sitemap.xml` erişilebilir, Cloudflare Challenge/CAPTCHA yok, AdsBot/Googlebot engeli yok. |
| **Destination Mismatch** | **PASS** | 4 alan adı varyantı `301` ile `https://entegreshop.com/` adresine yönleniyor, UTM/GCLID parametreleri korunuyor; her hizmet için ayrı açılış sayfası mevcut. |
| **Insufficient Original Content** | **PASS** | Ana sayfa, 7 bağımsız `/hizmet/*` sayfası, 10 blog yazısı ve 10 yasal/kurumsal sayfa özgün Türkçe içerikle sunuluyor. |
| **Malicious Software** | **PASS** | Bilinmeyen harici script/zararlı yük yok; CSP ile yalnızca izinli Google, Meta, TikTok, Yandex, PayTR ve Tailwind kaynakları çalışıyor. |
| **Unreliable Claims** | **PASS** | Garanti edilemeyecek satış/ROAS/sıralama vaatleri temizlendi; reklam bütçesinin yönetim ücretinden ayrı olduğu açıkça belirtildi. |

---

## 6. Doğrulanamayan (`NOT VERIFIED`) ve Kullanıcı Aksiyonu Gerektiren Maddeler

1. **Eksik Fiziksel İşletme Adresi (`address: ""`) — Kullanıcı Aksiyonu:** `https://entegreshop.com/admin` → **AYARLAR** bölümünden resmi vergi levhasındaki açık işletme adresini girip kaydedin.
2. **Önceki Sızıntı Sonrası Anahtar Yenileme & Oturum İptali — `NOT VERIFIED`:** Coolify (`ADMIN_PASSWORD`), PayTR (`merchant_key`, `merchant_salt`) ve Meta CAPI token yenileme durumu dış panel erişimi olmadığından manuel doğrulanmalıdır.
3. **Coolify `/app/data` Kalıcı Depolama (Persistent Volume) — `NOT VERIFIED`:** Coolify panelinden `/app/data` hacminin bağlı olduğu teyit edilmelidir.
4. **GTM (`GTM-5LVHTP8Q`) Konteyner İçi Etiketler & Google Ads Hesap Geçmişi — `NOT VERIFIED`:** GTM panelinde izinsiz üçüncü parti etiket bulunmadığı ve Google Ads (`410-409-6566` / MCC `938-531-5637`) hesap/ödeme profili geçmişi manuel kontrol edilmelidir.
