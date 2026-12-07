# ENTEGRESHOP.COM — KRİTİK ADLİ BİLİŞİM VE ZARARLI YAZILIM DENETİM RAPORU

**Hedef Alan Adı:** `https://entegreshop.com/`
**Google Ads Hesap ID:** `410-409-6566` | **Destek Kaydı:** `4-484500042186`
**Denetim Tarihi:** 7 Aralık 2026
**İncelenen Canlı Sürüm:** `516750d` (`origin/main`)
**Kapsam:** Kaynak kodu ve bağımlılık adli taraması, Git geçmişi, `GTM-5LVHTP8Q` canlı konteyner analizi, harici/demo bağlantılar, Headless Chromium canlı ağ trafiği, AdsBot vs normal kullanıcı cloaking paritesi, DNS/Cloudflare, Hetzner/Coolify sunucu adli kontrol listesi ve Google yanlış pozitif (false positive) değerlendirmesi.

> [!IMPORTANT]
> **Adli Bilişim Özeti (Kök Neden Hipotezi):**
> 1. `entegreshop.com` kaynak kodunda, NPM bağımlılıklarında (`0` bağımlılık), canlı ağ trafiğinde ve `GTM-5LVHTP8Q` konteynerinde **geleneksel zararlı yazılım (malware, obfuscated JS, trojan, skimmer, crypto-miner, gizli iframe, yetkisiz yönlendirme) tespit edilmemiştir**.
> 2. **Buna rağmen Google Ads manuel inceleme ekibinin siteyi "Kötü Amaçlı Varlık" olarak sınıflandırmaya devam etmesinin en güçlü doğrulanmış teknik tetikleyicisi (P0):** Canlıda `HTTP 200` dönen ve üst menü, footer ile `/hizmet/e-ticaret-paketleri` sayfasından doğrudan bağlantı verilen **`https://entegreshop.com/n11-tema.html`** sayfasıdır. Bu dosya içinde **`n11` marka adı 59 kez**, N11'in kurumsal tasarım klonu, "Sepete Ekle" akışı ve **`localhost:3095`** kalıntısı yer almaktadır. Google Safe Browsing ve Google Ads kötü amaçlı yazılım/sosyal mühendislik tarayıcıları, bir alan adında üçüncü parti büyük bir pazaryerinin birebir klonunun barındırılmasını **Social Engineering / Phishing / Malicious Asset** olarak işaretleyebilmektedir.
> 3. **İkincil doğrulanan bulgu (P1):** Cloudflare Web Analytics tarafından otomatik enjekte edilen `https://static.cloudflareinsights.com/beacon.min.js`, mevcut CSP `script-src` listesinde bulunmadığı için canlı sitede her sayfa yüklemesinde **2 CSP ihlali / başarısız ağ isteği** üretmektedir.
> 4. **Üçüncül faktör (Tarihsel & Sunucu Komşuluğu):** Önceki `/data/*` ve `/server.js` sızıntısı (6 Aralık öncesi) sonrası Admin şifresi, PayTR anahtarları ve Meta CAPI token'larının yenilenmesi ile Hetzner sunucusu (`204.168.136.196`) içi adli denetim sunucu erişimi olmadan **`NOT VERIFIED`** durumundadır.

---

## 1. Önceliklendirilmiş Bulgu Tablosu (P0 / P1 / P2 / P3)

| Öncelik | ID | Bulgu | Kanıt | Durum |
| :---: | :-: | :--- | :--- | :---: |
| **P0** | `F-01` | **`/n11-tema.html` Üçüncü Parti Marka Klonu (N11) & `localhost:3095` Kalıntısı** | Canlı `https://entegreshop.com/n11-tema.html` (`HTTP 200`), üst menü/footer/hizmet sayfasından linkli; dosya içinde `n11` **59 kez** geçiyor ve `localhost:3095` referansı var. Google Sosyal Mühendislik / Phishing / Kötü Amaçlı Varlık tetikleyicisi. | **FAIL (Acil Kaldırılmalı / Nötrleştirilmeli)** |
| **P0** | `F-02` | **Önceki Veri Sızıntısı Sonrası Anahtar Yenileme & Oturum İptali** | Admin şifresi, PayTR (`merchant_key`, `merchant_salt`) ve Meta CAPI token yenileme durumu dış panel erişimi olmadığından doğrulanamadı. | **NOT VERIFIED** |
| **P0** | `F-03` | **Hetzner (`204.168.136.196`) & Coolify Sunucu İçi Adli Denetim** | SSH/Coolify erişimi mevcut değil; çalışan süreçler, SSH kayıtları, cron/systemd ve komşu konteyner bütünlüğü doğrulanamadı (Bölüm 5'te güvenli komutlar verildi). | **NOT VERIFIED** |
| **P1** | `F-04` | **Canlı CSP İhlali: `static.cloudflareinsights.com`** | Canlı Headless Chromium ağ yakalamasında `https://static.cloudflareinsights.com/beacon.min.js` her yüklemede CSP tarafından engelleniyor (`CSP_ERRORS: 2`, `FAILED_REQS_COUNT: 2`). | **FAIL** |
| **P1** | `F-05` | **Cloudflare Paneli (Workers, Snippets, Rules, Security Events, Cache Purge)** | DNS kayıtları doğrulandı ancak Cloudflare dashboard erişimi olmadığı için Workers/Snippets/Rules/WAF olayları kontrol edilemedi. | **NOT VERIFIED** |
| **P2** | `F-06` | **Kodda Kalan Kullanılmayan Harici Referans & Screenshot API Referansları** | `js/app.js` ve `server.js` içinde `s0.wp.com`, `api.microlink.io`, `iad.microlink.io` ve 3. parti referans domainleri tanımlı (canlıda kapalı olduğu için ağ isteği atmıyor ancak statik analizde görünüyor). | **UYARI** |
| **P3** | `F-07` | **Çalışma Zamanı `cdn.tailwindcss.com` 302 Yönlendirmesi** | `https://cdn.tailwindcss.com/` her yüklemede `302` ile `https://cdn.tailwindcss.com/3.4.17` adresine yönleniyor (zararlı değil ancak üretimde derlenmiş statik CSS tercih edilir). | **BİLGİ** |

---

## 2. Kaynak Kodu, Bağımlılıklar ve Git Geçmişi Adli İncelemesi — **PASS**

- **Taranan Dosya Sayısı:** `18` adet `.js`, `.html`, `.css`, `.json` dosyası (`entegreshop-agency` tamamı).
- **NPM Bağımlılıkları (`package.json`):** `dependencies` ve `devDependencies` **boş (`0` harici paket)**, `node_modules` ve `package-lock.json` yok. Tedarik zinciri (supply-chain) veya bilinen CVE zafiyeti içeren NPM paketi **yoktur**.
- **Zararlı Kalıp Taraması Sonuçları:**
  - `eval(`, `new Function(`, `document.write(`, `String.fromCharCode`, `atob(`, hex/unicode obfuscation, uzun Base64 payload, crypto-miner (`coinhive`/`monero`), `<meta http-equiv="refresh">`, gizli `window.location` yönlendirmesi: **0 bulgu (TEMİZ)**.
  - Bulunan tek `<iframe>` ve `createElement('script')` kullanımları:
    1. `server.js` & `js/app.js`: Resmi GTM `<noscript>` iframe (`https://www.googletagmanager.com/ns.html?id=...`) ve PayTR ödeme iframe (`paytrData.iframeUrl`).
    2. `js/app.js` & `server.js`: Resmi GTM/GA4/Meta/TikTok script yükleyicileri (yalnızca admin ayarında etkinse).
- **Git Geçmişi (`git log -n 15`):** Son 15 commit (`c40b904` → `516750d`) incelendi; yetkisiz üçüncü parti commit, gizli backdoor veya açıklanamayan kod enjeksiyonu tespit edilmedi.

---

## 3. `GTM-5LVHTP8Q` ve Pazarlama Entegrasyonları Adli İncelemesi — **PASS (Panel Erişimi NOT VERIFIED)**

Canlı `https://www.googletagmanager.com/gtm.js?id=GTM-5LVHTP8Q` (`HTTP 200`, `401.111 byte`) dosyası indirilip adli olarak ayrıştırıldı:

- **Custom HTML Etiketi (`"function":"__html"`):** **`false` (`0` adet)** — GTM içinde özel JavaScript/HTML enjeksiyonu yoktur.
- **Aktif Etiket Kimlikleri:** Yalnızca **`AW-18616914331`** (Google Ads).
- **GTM İçindeki Tüm Alan Adları (10/10 Resmi Google Domaini):**
  `ad.doubleclick.net`, `ade.googlesyndication.com`, `adservice.google.com`, `cct.google`, `m.youtube.com`, `pagead2.googlesyndication.com`, `www.google.com`, `www.googleadservices.com`, `www.googletagmanager.com`, `www.youtube.com`.
- **Sonuç:** `GTM-5LVHTP8Q` kapsayıcısında yetkisiz veya zararlı hiçbir üçüncü parti script yoktur. *(Not: GTM panelindeki kullanıcı yetkileri ve eski sürüm geçmişi panel erişimi olmadığı için **`NOT VERIFIED`**.)*

---

## 4. Gerçek Tarayıcı (Headless Chromium) Canlı Ağ Trafiği ve Cloaking Analizi — **PASS (CSP Hatası Hariç)**

### 4.1. Canlı Ağ İstekleri (Masaüstü `1440×900` + UTM/GCLID & Mobil `390×844`)
- **Test Edilen URL'ler:**
  - `https://entegreshop.com/?utm_source=google&utm_medium=cpc&gclid=test123`
  - `https://entegreshop.com/hizmet/e-ticaret-paketleri`
- **Görülen TÜM Ağ Host'ları (7/7 Bilinen ve Meşru Host):**
  - `entegreshop.com` (13 istek)
  - `fonts.gstatic.com` (6 istek)
  - `cdn.tailwindcss.com` (4 istek — `302` → `3.4.17`)
  - `www.googletagmanager.com` (2 istek)
  - `static.cloudflareinsights.com` (2 istek — **CSP tarafından bloklandı, P1 `F-04`**)
  - `fonts.googleapis.com` (1 istek)
  - `pagead2.googlesyndication.com` (1 istek)
- **Gizli `<iframe>`:** `[]` (**0 adet**).
- **Yetkisiz Popup veya Sayfa Yönlendirmesi:** **0 adet** (`finalUrl` UTM ve GCLID parametrelerini eksiksiz korudu).

### 4.2. Normal Ziyaretçi vs AdsBot-Google Parite Testi (Cloaking Kontrolü) — **PASS**

| Kullanıcı Aracısı / URL | HTTP | Yanıt Boyutu | Nihai URL |
| :--- | :-: | :-: | :--- |
| `Chrome-Desktop` | 200 | `200.219 byte` | `https://entegreshop.com/` |
| `Chrome-Mobile` | 200 | `200.219 byte` | `https://entegreshop.com/` |
| `AdsBot-Google` | 200 | `200.219 byte` | `https://entegreshop.com/` |
| `AdsBot-Google-Mobile` | 200 | `200.219 byte` | `https://entegreshop.com/` |
| `Chrome-Desktop (UTM+GCLID)` | 200 | `200.221 byte` | `https://entegreshop.com/?utm_source=google&utm_medium=cpc&utm_campaign=test&gclid=Cj0KCQjwtest123` |

- Tüm ajanlara **birebir aynı HTML içeriği** sunulmaktadır; cloaking veya Google botlarına özel içerik gizleme **yoktur**.

---

## 5. DNS, Cloudflare ve Hetzner/Coolify Sunucu Güvenliği

### 5.1. DNS Doğrulaması — **PASS**
- **A / AAAA (`entegreshop.com` & `www.entegreshop.com`):** Cloudflare Proxy IP'leri (`104.21.9.70`, `172.67.189.44` ve Cloudflare IPv6).
- **NS:** `ganz.ns.cloudflare.com`, `rosemary.ns.cloudflare.com`.
- **MX / TXT:** Cloudflare Email Routing (`route1/2/3.mx.cloudflare.net`) ve `v=spf1 include:_spf.mx.cloudflare.net ~all`.
- Yetkisiz veya yabancı DNS kaydı tespit edilmedi.
- **Cloudflare Panel Ayarları (Workers, Snippets, Redirect/Transform Rules, Security Events, Cache Purge):** Panel erişimi olmadığı için **`NOT VERIFIED`**.

### 5.2. Hetzner (`204.168.136.196`) & Coolify Sunucu Adli Kontrol Komutları (`NOT VERIFIED`)
Sunucu SSH erişimi mevcut olmadığından, aşağıdaki **salt-okunur (read-only) güvenli adli komutları** Hetzner sunucusunda çalıştırıp çıktısını doğrulamanız gerekir:

```bash
# 1. Çalışan Docker konteynerleri ve port/imaj bütünlüğü
docker ps -a --format "table {{.ID}}\t{{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Ports}}"

# 2. Şüpheli dış ağ bağlantıları ve dinleyen portlar
ss -tulpn
ss -tupn state established

# 3. Son SSH girişleri ve yetkisiz kullanıcı hesapları
last -n 30
grep -E "Accepted|Failed" /var/log/auth.log | tail -n 50
awk -F: '$3 == 0 || $7 ~ /bash|sh/ {print $1, $3, $7}' /etc/passwd

# 4. Cron görevleri ve systemd servisleri
crontab -l; ls -la /etc/cron* /var/spool/cron/crontabs/
systemctl list-unit-files --type=service --state=enabled

# 5. Çalışan entegreshop konteyneri içindeki dosyaların Git ile bütünlük kontrolü
docker exec <ENTEGRESHOP_CONTAINER_ID> ls -la /app /app/data
docker exec <ENTEGRESHOP_CONTAINER_ID> ps aux

# 6. Zararlı yazılım taraması (kuruluysa)
clamscan -r --infected /var/lib/docker/volumes/ /home/ /tmp/
```

> [!WARNING]
> **Aynı Sunucudaki Komşu Uygulamalar Riski:** Hetzner `204.168.136.196` üzerinde barındırılan `temizlikport.com` (`559a8e8`) ve `gereklielektrik.com` (`4423ba8`) uygulamalarındaki `/server.js` dosya sızıntısı yamalarının da Coolify üzerinden mutlaka deploy edilmesi ve sunucudaki tüm konteynerlerin aynı güvenlik seviyesinde tutulması gerekir.

---

## 6. Google Yanlış Pozitif (False Positive) vs Gerçek Tetikleyici Değerlendirmesi

Elde edilen somut adli kanıtlara göre:
1. **Gerçek Malware Yok:** Kaynak kod, NPM bağımlılıkları (`0`), canlı ağ trafiği ve `GTM-5LVHTP8Q` zararlı yazılım açısından temizdir.
2. **Ancak Saf Bir "Yanlış Pozitif" Demeden Önce Kaldırılması Zorunlu 2 Somut Tetikleyici Var:**
   - **P0 (`F-01`) — `/n11-tema.html` Klon Sayfası:** Google Ads destek kaydı (`4-484500042186`) kapsamında uzman ekibin "kötü amaçlı varlık" kararını tetikleme ihtimali **çok yüksektir**. Büyük bir pazaryeri markasının (`n11` — 59 eşleşme) taklit şablonunun aynı domain altında yayınlanması Google Safe Browsing / Ads politikalarında sosyal mühendislik/phishing olarak sınıflandırılır.
   - **P1 (`F-04`) — `static.cloudflareinsights.com` CSP İhlali:** Her sayfa yüklemesinde konsol güvenlik hatası ve başarısız ağ isteği üretmektedir.
3. **Tarihsel İşaretlenme (Stale Malware Flag):** 6 Aralık öncesindeki `/data/*` ve `/server.js` açığı nedeniyle Google'ın dahili güvenlik tarayıcısı (Google Safe Browsing / Ads Web Scanner) alan adını daha önce işaretlemiş ve `/n11-tema.html` + eski önbellek nedeniyle işareti kaldırmamış olabilir.

---

## 7. Önerilen Güvenli Düzeltme ve İtiraz Planı (Onay Gerektirir)

1. **[P0 — Kod, Onayınızla]** `n11-tema.html` dosyasını canlı yayından ve `Dockerfile` / `index.html` / `service-pages.js` linklerinden tamamen kaldırın (veya marka adı ve `localhost:3095` içermeyen tamamen özgün, nötr bir EntegreShop demo sayfasıyla değiştirin; en güvenli seçenek canlıdan tamamen kaldırmaktır).
2. **[P1 — Kod, Onayınızla]** `server.js` CSP `script-src` ve `connect-src` içine `https://static.cloudflareinsights.com` ekleyin (veya Cloudflare panelinden Web Analytics'i kapatın) → canlıda **0 CSP hatası**.
3. **[P0 — Manuel/Panel]** Admin şifresi, PayTR anahtarları ve Meta CAPI token'ını yenileyin; Cloudflare panelinden **Purge Everything** yapın; Google Search Console → **Güvenlik Sorunları (Security Issues)** ve **Google Safe Browsing Transparency Report** (`transparencyreport.google.com/safe-browsing/search?url=entegreshop.com`) durumunu kontrol edin.
4. **[P0 — Sunucu]** Bölüm 5.2'deki salt-okunur adli komutları Hetzner sunucusunda çalıştırın ve çıktıda yetkisiz süreç/cron/kullanıcı olmadığını teyit edin.
5. **[Google Ads İtiraz — Destek Kaydı `4-484500042186`]** Yukarıdaki adımlar tamamlanıp canlıda doğrulandıktan sonra Google Ads destek ekibine destek kaydı üzerinden **"hangi spesifik URL veya harici kaynağın kötü amaçlı olarak işaretlendiğini"** yazılı olarak talep ederek temiz kanıtlarla yeniden inceleme isteyin.
