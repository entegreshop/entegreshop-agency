/**
 * ENTEGRE SHOP — 7 Dedicated Service Landing Pages (Google Ads & SEO Compliant)
 * Each /hizmet/* route renders unique H1, SEO metadata, Service + FAQPage + BreadcrumbList JSON-LD,
 * verified real pricing, commercial transparency (KDV %20, domain, hosting, SSL, renewal, cancellation),
 * honest non-exaggerated benefits, delivery process, FAQ, lead form, WhatsApp CTA, and internal links.
 */

const SERVICE_LANDING_DATA = {
  'e-ticaret-paketleri': {
    slug: 'e-ticaret-paketleri',
    shortName: 'E-Ticaret Paketleri',
    category: 'E-Ticaret Yazılımı',
    title: 'Anahtar Teslim E-Ticaret Paketleri ve Altyapı Çözümleri | EntegreShop',
    metaDesc: 'Sanal POS, kargo, e-fatura ve pazaryeri entegrasyonlu anahtar teslim e-ticaret paketleri. Şeffaf kurulum fiyatları, KDV ve yenileme koşullarıyla inceleyin.',
    keywords: 'e-ticaret paketleri, anahtar teslim e-ticaret, sanal pos entegrasyonu, pazaryeri entegrasyonu, e-ticaret yazılımı',
    h1: 'Anahtar Teslim E-Ticaret Paketleri ve Mağaza Altyapısı',
    subtitle: 'Küçük, orta ve yüksek hacimli işletmeler için hızlı açılan, mobil uyumlu, sanal POS, kargo, e-fatura ve pazaryeri entegrasyonlu e-ticaret altyapısı.',
    intro: 'EntegreShop e-ticaret paketleri; ürün kataloğunuzu, sipariş akışınızı, ödeme sistemlerinizi ve kargo süreçlerinizi tek yönetim panelinden yürütmeniz için tasarlanmıştır. Teknik bakım ve karmaşık eklenti sorunlarıyla uğraşmadan kendi alan adınızda profesyonel online mağazanızı yayına alabilirsiniz.',
    scope: [
      'Mobil öncelikli mağaza vitrini, kategori/varyant yönetimi ve hızlı arama altyapısı',
      'PayTR, iyzico, Param, Moka ve banka sanal POS entegrasyonları ile kapıda ödeme / Havale-EFT seçenekleri',
      'Yurtiçi, Aras, MNG, Sürat, PTT ve Kargoist entegrasyonları ile otomatik kargo barkod ve desi yönetimi',
      'Trendyol, Hepsiburada, N11, ÇiçekSepeti, Pazarama ve İdefix çift yönlü stok/sipariş senkronizasyonu (Profesyonel & Premium)',
      'E-Fatura, ön muhasebe ve ERP entegrasyonları (Standart paketten itibaren)',
      'SSL güvenlik sertifikası, teknik SEO yapılandırması, sitemap, robots.txt ve Google Analytics 4 / Meta CAPI uyumluluğu'
    ],
    packages: [
      {
        name: 'OnePage E-Ticaret Paketi',
        price: '14.500 ₺',
        billing: '+ %20 KDV · Tek Seferlik Kurulum',
        summary: 'Tek ürün veya sınırlı koleksiyon için hızlı açılan tek sayfa satış mağazası.',
        features: ['50 ürüne kadar varyant & stok yönetimi', 'PayTR, iyzico, Moka, Param, SiPay + Kapıda Ödeme & Havale/EFT', '6 kargo firması entegrasyonu', 'Kupon kodu ve sepet indirimi', 'Mobil OnePage tema ve temel SEO']
      },
      {
        name: 'Standart E-Ticaret Paketi',
        price: '24.500 ₺',
        billing: '+ %20 KDV · Tek Seferlik Kurulum',
        summary: 'Büyüyen markalar için çoklu kategori, 13 sanal POS ve E-Fatura destekli tam mağaza.',
        features: ['2.500 ürüne kadar toplu Excel ürün yönetimi', '13 banka & ödeme kuruluşu sanal POS + taksit tablosu', 'E-Fatura & ön muhasebe entegrasyonu (Paraşüt, BizimHesap, Logo İşbaşı vb.)', 'X Al Y Öde kampanya kurgusu ve SMS bildirimleri', '16 tasarım modülü, blog, SSS ve satış raporları']
      },
      {
        name: 'Profesyonel E-Ticaret Paketi',
        price: '38.500 ₺',
        billing: '+ %20 KDV · Tek Seferlik Kurulum',
        summary: 'Pazaryeri ve ERP entegrasyonlarıyla çok kanallı operasyon yürüten işletmeler için.',
        features: ['25.000 ürüne kadar yüksek hızlı vitrin önbellekleme', 'Trendyol, Hepsiburada, N11, ÇiçekSepeti, Pazarama, İdefix entegrasyonu', '20+ muhasebe & ERP entegrasyonu (Mikro, Netsis, Logo Tiger, Dia, Nebim vb.)', '7 kampanya kurgusu + WhatsApp/SMS sepet hatırlatma', 'GA4 Data Layer, Meta CAPI ve XML ürün feed altyapısı']
      },
      {
        name: 'Premium E-Ticaret Paketi',
        price: '58.500 ₺',
        billing: '+ %20 KDV · Tek Seferlik Kurulum',
        summary: 'B2B bayi ağı, e-ihracat ve yüksek katalog hacmine sahip kurumsal markalar için.',
        features: ['Sınırsız ürün ve kategori kapasitesi', '42 ERP entegrasyonu ve B2B bayi fiyatlandırma modülü', 'Çoklu dil ve para birimi ile e-ihracat altyapısı', 'Özel tema özelleştirme ve öncelikli teknik destek', 'Gelişmiş iş zekası (BI) ve dönüşüm ölçümleme raporları']
      }
    ],
    benefits: [
      { title: 'Şeffaf Tek Seferlik Kurulum', desc: 'Sipariş başına ekstra platform komisyonu ödemeden kendi mağazanızda satış yaparsınız (sanal POS komisyonları ödeme kuruluşunuzla yaptığınız sözleşmeye tabidir).' },
      { title: 'Tek Panelden Merkezi Yönetim', desc: 'Web mağazası, pazaryeri siparişleri, kargo barkodları ve fatura süreçleri tek yönetim ekranında toplanır.' },
      { title: 'Teknik SEO ve Hız Odaklı Mimari', desc: 'Temiz URL yapısı, otomatik sitemap, mobil uyumlu arayüz ve sunucu taraflı optimizasyon ile arama motoru taramasına uygun yapı sunar.' },
      { title: 'Ölçeklenebilir Paket Geçişi', desc: 'İşletmeniz büyüdükçe veri kaybı olmadan bir üst pakete yalnızca aradaki kapsam farkıyla geçiş yapabilirsiniz.' }
    ],
    deliverySteps: [
      { step: '1. İhtiyaç Analizi & Demo', desc: 'Sektörünüz, ürün sayınız, POS/kargo ve pazaryeri gereksinimleriniz netleştirilir; canlı demo paneli incelenir.' },
      { step: '2. Kurulum & Tasarım Uyarlama', desc: 'Alan adı yönlendirmesi, SSL sertifikası, kurumsal renk/logo giydirmesi ve hukuki sözleşme sayfaları hazırlanır.' },
      { step: '3. POS, Kargo & Entegrasyon Testi', desc: 'Ödeme kuruluşu API bağlantıları, kargo etiket akışı ve varsa pazaryeri/ERP senkronizasyonları test edilir.' },
      { step: '4. Eğitim & Canlıya Alma', desc: 'Yönetim paneli kullanım eğitimi verilir ve mağazanız canlı yayına alınır.' }
    ],
    transparencyNote: 'Tüm e-ticaret paketi kurulum bedelleri + %20 KDV olarak faturalandırılır. Alan adı (.com / .com.tr) müşteri adına tescil edilir; bulut sunucu (cloud hosting), SSL ve teknik bakım/güncelleme koşulları seçilen paketin yıllık altyapı planı dahilinde teklifte yazılı olarak paylaşılır. Üçüncü parti sanal POS, kargo ve e-fatura kontör ücretleri ilgili hizmet sağlayıcılarla yapılan sözleşmelere tabidir.',
    faqs: [
      { q: 'E-ticaret mağazam kaç günde teslim edilir?', a: 'Paket kapsamına, logo/ürün verilerinin hazır olma durumuna ve sanal POS onay sürecine bağlı olarak standart kurulumlar ortalama 3 ila 7 iş günü içinde tamamlanır.' },
      { q: 'Paket fiyatlarına KDV dahil midir?', a: 'Hayır, listelenen tüm fiyatlar KDV hariçtir. Faturalandırma aşamasında yürürlükteki %20 KDV yasal olarak eklenir.' },
      { q: 'Alan adı ve hosting hizmetini kendim sağlayabilir miyim?', a: 'Mevcut alan adınızı DNS yönlendirmesiyle kullanabilirsiniz. Sunucu tarafında yüksek hız, güvenlik güncellemeleri ve yedekleme için yönetilen cloud hosting altyapımız önerilir; yıllık yenileme bedeli kurulum öncesi yazılı teklifte açıkça belirtilir.' },
      { q: 'Satışlardan ek komisyon alıyor musunuz?', a: 'EntegreShop yazılım altyapısı siparişlerinizden ekstra satış komisyonu almaz. Yalnızca çalıştığınız sanal POS firmasının (PayTR, iyzico veya bankanız) kendi işlem komisyonu geçerlidir.' }
    ],
    demoLink: { label: 'Örnek Pazaryeri Teması Demosunu İncele', href: '/n11-tema.html' }
  },

  'onepage-eticaret': {
    slug: 'onepage-eticaret',
    shortName: 'OnePage E-Ticaret',
    category: 'Tek Sayfa Satış Altyapısı',
    title: 'OnePage E-Ticaret Altyapısı — Hızlı Tek Sayfa Satış Sitesi | EntegreShop',
    metaDesc: 'Tek ürün veya odaklanmış koleksiyonlar için mobil uyumlu, kapıda ödeme ve sanal POS destekli OnePage e-ticaret altyapısı. 14.500 ₺ + KDV kurulum.',
    keywords: 'onepage e-ticaret, tek sayfa e-ticaret, kapıda ödeme e-ticaret sitesi, hızlı satış sayfası, tek ürün sitesi',
    h1: 'OnePage E-Ticaret: Tek Sayfada Hızlı ve Sade Satış Altyapısı',
    subtitle: 'Tek ürün, set/paket kombinleri veya sınırlı koleksiyonlar için gereksiz adım barındırmayan, mobil odaklı tek sayfa e-ticaret çözümü.',
    intro: 'OnePage E-Ticaret altyapısı; ziyaretçiyi karmaşık kategori ağaçları arasında dolaştırmadan ürün görsellerini, varyant seçimini, teslimat/ödeme bilgilerini ve sipariş formunu tek ekranda net biçimde sunar. Özellikle sosyal medya ve arama reklamlarından gelen mobil kullanıcılar için sade bir satın alma akışı hedefler.',
    scope: [
      '50 ürüne kadar varyant (renk, beden, adet/paket) ve anlık stok yönetimi',
      'Tek ekranda ürün inceleme, varyant seçimi ve doğrudan sipariş formu akışı',
      'PayTR, iyzico, Param, Moka, SiPay sanal POS ile Kapıda Nakit/Kart ve Havale/EFT seçenekleri',
      '6 anlaşmalı kargo firması (Yurtiçi, Aras, MNG, Sürat, PTT, Kargoist) entegrasyonu',
      'Kupon kodu, adet bazlı şeffaf paket fiyatlandırması ve otomatik e-posta sipariş bildirimleri',
      'Yasal sözleşmeler (Mesafeli Satış, KVKK, İptal-İade), SSL ve GA4 / Meta / TikTok ölçümleme altyapısı'
    ],
    packages: [
      {
        name: 'OnePage E-Ticaret Paketi',
        price: '14.500 ₺',
        billing: '+ %20 KDV · Tek Seferlik Kurulum',
        summary: 'Odaklanmış ürün veya koleksiyon satışları için anahtar teslim tek sayfa mağaza.',
        features: ['50 ürüne kadar varyant & stok takibi', 'Tek sayfa mobil öncelikli vitrin', '5 sanal POS + Kapıda Ödeme + Havale/EFT', '6 kargo firması entegrasyonu', 'Meta, Google ve TikTok ölçümleme uyumu']
      },
      {
        name: 'Standart E-Ticaret (Üst Paket Seçeneği)',
        price: '24.500 ₺',
        billing: '+ %20 KDV · Tek Seferlik Kurulum',
        summary: 'Ürün sayınız 50’nin üzerindeyse çoklu kategori ve E-Fatura destekli tam mağaza.',
        features: ['2.500 ürüne kadar katalog desteği', '13 banka & ödeme kuruluşu sanal POS', 'E-Fatura ve ön muhasebe bağlantısı', 'SMS bildirimleri ve 16 tasarım modülü']
      }
    ],
    benefits: [
      { title: 'Mobil Odaklı Hızlı Sipariş Akışı', desc: 'Üyelik zorunluluğu olmadan, net fiyat ve kargo bilgisiyle ziyaretçinin sipariş adımlarını sadeleştirir.' },
      { title: 'Esnek Ödeme Seçenekleri', desc: 'Kredi kartı (sanal POS), kapıda ödeme ve Havale/EFT yöntemlerini yönetim panelinden dilediğiniz zaman açıp kapatabilirsiniz.' },
      { title: 'Kolay Yönetim Paneli', desc: 'Gelen siparişleri tek listeden takip eder, kargo barkodlarını oluşturur ve stokları anlık güncellersiniz.' },
      { title: 'Üst Pakete Sorunsuz Geçiş', desc: 'Ürün gamınız genişlediğinde Standart veya Profesyonel e-ticaret paketine geçiş yapabilirsiniz.' }
    ],
    deliverySteps: [
      { step: '1. Ürün & Kapsam Planlama', desc: 'Ürün görselleri, varyantlar, kargo ücret kuralları ve ödeme tercihleriniz belirlenir.' },
      { step: '2. Tasarım & Yasal Sayfalar', desc: 'Marka kimliğinize uygun tek sayfa arayüzü ve yasal bilgilendirme metinleri hazırlanır.' },
      { step: '3. Ödeme & Kargo Bağlantısı', desc: 'Sanal POS, kapıda ödeme ve kargo entegrasyonları test siparişleriyle doğrulanır.' },
      { step: '4. Yayın & Panel Eğitimi', desc: 'SSL ve alan adı yönlendirmesi tamamlanarak mağaza yayına alınır.' }
    ],
    transparencyNote: 'OnePage E-Ticaret Paketi kurulum bedeli 14.500 ₺ + %20 KDV (tek seferlik) olup satış başına ekstra platform komisyonu yoktur. Alan adı, yıllık cloud hosting yenileme ve üçüncü parti POS/kargo sözleşme koşulları kurulum öncesinde yazılı olarak paylaşılır.',
    faqs: [
      { q: 'OnePage E-Ticaret ile normal e-ticaret arasındaki fark nedir?', a: 'OnePage yapısı 1 ila 50 arası odaklanmış ürün için tek sayfa üzerinde hızlı inceleme ve sipariş akışı sunar. Yüzlerce ürün ve çok katmanlı kategori gerekiyorsa Standart veya Profesyonel paket daha uygundur.' },
      { q: 'Kapıda ödeme seçeneği eklenebilir mi?', a: 'Evet. Kapıda nakit/kart ve Havale/EFT seçenekleri panele dahildir ve kargo firmanızın sunduğu kapıda ödeme sözleşmesiyle birlikte kullanılabilir.' },
      { q: 'Reklam dönüşüm takibi (Google Ads & Meta Pixel) kuruluyor mu?', a: 'Evet. GTM, Google Analytics 4, Consent Mode v2 uyumlu çerez tercih paneli ve Meta Pixel/CAPI alanları yönetim panelinde hazır olarak bulunur.' },
      { q: 'Kurulum sonrası iptal ve iade koşulları nelerdir?', a: 'Kurulum başlamadan önce yapılan iptallerde 7 iş günü içinde iade sağlanır. Detaylar İptal ve İade Koşulları sayfamızda açıkça yer alır.' }
    ]
  },

  'meta-ads-danismanligi': {
    slug: 'meta-ads-danismanligi',
    shortName: 'Meta Ads & CAPI Yönetimi',
    category: 'Dijital Reklam Yönetimi',
    title: 'Meta Ads (Instagram & Facebook) Reklam Yönetimi ve CAPI Kurulumu | EntegreShop',
    metaDesc: 'Instagram ve Facebook reklamlarında stratejik kampanya yönetimi, Conversions API (CAPI) dönüşüm kurulumu ve şeffaf raporlama. 12.500 ₺/ay + KDV.',
    keywords: 'meta ads yönetimi, instagram reklam yönetimi, facebook reklam ajansı, conversions api kurulumu, meta capi',
    h1: 'Meta Ads (Instagram & Facebook) Reklam Yönetimi ve CAPI Kurulumu',
    subtitle: 'Instagram ve Facebook kampanyalarınız için veriye dayalı hedefleme, Conversions API (CAPI) sunucu taraflı ölçümleme ve düzenli performans raporlaması.',
    intro: 'EntegreShop Meta Ads Danışmanlığı; işletmenizin kendi Meta Business Manager ve reklam hesabı üzerinden şeffaf biçimde yürütülür. Kampanya kurgusu, katalog/feed bağlantısı, piksel ve Conversions API (CAPI) teknik doğrulaması ile haftalık optimizasyon süreçlerini kapsar.',
    scope: [
      'Meta Business Manager, Reklam Hesabı, Pixel ve Conversions API (CAPI) teknik denetimi ve kurulumu',
      'Ürün kataloğu (XML/Feed) entegrasyonu ve dinamik yeniden pazarlama (DPA) kampanya yapısı',
      'Soğuk kitle, yeniden pazarlama (remarketing) ve mevcut müşteri segmentlerine yönelik huni kurgusu',
      'Kreatif test planlaması (statik görsel, carousel, Reels/video format önerileri ve A/B test takibi)',
      'Haftalık bütçe verimliliği, tıklama/dönüşüm maliyeti (CPA) ve şeffaf dönem sonu performans raporu',
      'Reklam politikalarına uygun metin ve açılış sayfası (landing page) uyumluluk kontrolü'
    ],
    packages: [
      {
        name: 'Meta Ads Danışmanlığı',
        price: '12.500 ₺ / ay',
        billing: '+ %20 KDV · Aylık Yönetim Bedeli (Reklam Bütçesi Hariç)',
        summary: 'Instagram ve Facebook reklamlarının uçtan uca kurulumu, optimizasyonu ve aylık raporlaması.',
        features: ['Meta Pixel + CAPI dönüşüm kurulumu', 'Katalog & dinamik ürün reklamları', 'Kitle segmentasyonu ve A/B kreatif testleri', 'Haftalık optimizasyon ve şeffaf raporlama', 'Taahhütsüz aylık abonelik (5 iş günü önceden iptal hakkı)']
      },
      {
        name: 'OpenAI & Çok Kanallı Reklam Yönetimi',
        price: '24.500 ₺ / ay',
        billing: '+ %20 KDV · Aylık Yönetim Bedeli (Reklam Bütçesi Hariç)',
        summary: 'Meta Ads, Google Ads ve TikTok kanallarını tek merkezden birlikte yönetmek isteyen markalar için.',
        features: ['Çok kanallı (Meta + Google + TikTok) bütçe ve huni yönetimi', 'Birleşik GA4 + CAPI dönüşüm ölçümlemesi', 'Kapsamlı kreatif ve açılış sayfası önerileri', 'Haftalık strateji değerlendirme toplantısı']
      }
    ],
    benefits: [
      { title: 'Hesap Sahipliği Tamamen Sizde', desc: 'Tüm kampanyalar kendi Meta Business Manager hesabınızda yönetilir; verileriniz ve piksel geçmişiniz her zaman markanıza aittir.' },
      { title: 'Doğru Veri ile Ölçümleme', desc: 'Tarayıcı kısıtlamalarının etkisini azaltmak için Pixel + Conversions API (CAPI) olay eşleştirmesi (deduplication) teknik olarak yapılandırılır.' },
      { title: 'Şeffaf Bütçe Yönetimi', desc: 'Reklam harcamalarınız doğrudan kendi kartınızdan Meta platformuna ödenir; ajans yönetim bedeli ayrı ve sabit faturalandırılır.' },
      { title: 'Taahhütsüz Çalışma Modeli', desc: 'Uzun dönem zorunlu sözleşme olmadan, memnuniyete ve ölçülebilir verilere dayalı aylık danışmanlık sunulur.' }
    ],
    deliverySteps: [
      { step: '1. Hesap & Ölçümleme Denetimi', desc: 'Mevcut Business Manager, piksel, CAPI, ürün kataloğu ve web sitesi dönüşüm akışı incelenir.' },
      { step: '2. Teknik Kurulum & Strateji', desc: 'Olay takibi (ViewContent, AddToCart, InitiateCheckout, Purchase / Lead) doğrulanır ve kampanya mimarisi planlanır.' },
      { step: '3. Kampanya Yayını & Testler', desc: 'Belirlenen bütçe dahilinde hedef kitle ve kreatif varyasyonları kontrollü şekilde yayına alınır.' },
      { step: '4. Haftalık Optimizasyon & Rapor', desc: 'Verimsiz yerleşimler elenir, bütçe en sağlıklı metrikleri üreten kampanyalara yönlendirilir ve düzenli rapor sunulur.' }
    ],
    transparencyNote: 'Aylık 12.500 ₺ + %20 KDV yalnızca ajans yönetim ve danışmanlık bedelidir. Reklam yayın bütçesi bu tutara dahil değildir ve doğrudan reklam hesabınız üzerinden Meta’ya ödenir. Dijital reklam sonuçları sektör rekabeti, ürün/fiyat uyumu, sezon ve web sitesi dönüşüm deneyimine bağlı olduğundan sabit satış veya ROAS garantisi verilmez. Bir sonraki fatura döneminden en az 5 iş günü önce bildirimle cayma bedelsiz iptal edilebilir.',
    faqs: [
      { q: 'Reklam bütçesi yönetim ücretine dahil mi?', a: 'Hayır. 12.500 ₺ + KDV aylık yönetim ve optimizasyon ücretidir. Reklam bütçeniz kendi kredi kartınızla doğrudan Meta reklam hesabınızdan harcanır.' },
      { q: 'Belirli bir ROAS veya satış garantisi veriyor musunuz?', a: 'Hayır. Açık artırmaya dayalı dijital reklam platformlarında hiçbir ajans sabit satış veya ROAS garantisi veremez. Biz doğru ölçümleme, şeffaf test süreci ve veriye dayalı sürekli optimizasyon taahhüt ederiz.' },
      { q: 'Kendi Meta hesabım üzerinden mi çalışıyorsunuz?', a: 'Evet. Reklam hesabı, piksel ve kitle verileri tamamen sizin işletmenize ait kalır; ekibimize yalnızca iş ortağı erişimi tanımlanır.' },
      { q: 'Hizmeti istediğim zaman iptal edebilir miyim?', a: 'Evet. Bir sonraki fatura döneminden en az 5 iş günü önce e-posta ile bildirim yaparak cayma bedeli olmadan aboneliğinizi sonlandırabilirsiniz.' }
    ]
  },

  'google-ads-yonetimi': {
    slug: 'google-ads-yonetimi',
    shortName: 'Google Ads & Shopping',
    category: 'Arama & Alışveriş Reklamları',
    title: 'Google Ads, Arama Ağı ve Shopping Reklam Yönetimi | EntegreShop',
    metaDesc: 'Google Arama Ağı, Google Shopping (Merchant Center) ve Performance Max kampanya yönetimi, GA4/GTM dönüşüm kurulumu. 12.500 ₺/ay + KDV.',
    keywords: 'google ads yönetimi, google shopping reklamları, performance max yönetimi, google ads ajansı, gtm dönüşüm kurulumu',
    h1: 'Google Ads, Arama Ağı ve Shopping Kampanya Yönetimi',
    subtitle: 'Ürün ve hizmetlerinizi aktif olarak arayan kullanıcılara doğru anahtar kelimeler, Google Merchant Center ürün feed’i ve temiz dönüşüm ölçümlemesiyle ulaşın.',
    intro: 'EntegreShop Google Ads Yönetimi; Google Arama Ağı (Search), Google Shopping, Performance Max ve Yeniden Pazarlama kampanyalarının Google Ads politikalarına uyumlu, şeffaf ve ölçülebilir biçimde kurulup yönetilmesini sağlar.',
    scope: [
      'Anahtar kelime araştırması, arama niyeti segmentasyonu ve negatif anahtar kelime listesi yönetimi',
      'Google Merchant Center hesap yapılandırması ve ürün XML feed optimizasyonu (Shopping & PMax)',
      'Google Tag Manager (GTM), Google Analytics 4 (GA4) ve Consent Mode v2 dönüşüm ölçümleme kurulumu',
      'Google Ads politika ve açılış sayfası (landing page) uyumluluk kontrolü',
      'Teklif stratejisi yönetimi, reklam uzantıları ve haftalık arama terimi temizliği',
      'Aylık tıklama, maliyet, dönüşüm ve arama terimi performans raporlaması'
    ],
    packages: [
      {
        name: 'Google Ads Danışmanlığı',
        price: '12.500 ₺ / ay',
        billing: '+ %20 KDV · Aylık Yönetim Bedeli (Reklam Bütçesi Hariç)',
        summary: 'Arama Ağı, Shopping ve Performance Max kampanyalarının profesyonel kurulum ve optimizasyonu.',
        features: ['Arama Ağı + Negatif kelime optimizasyonu', 'Merchant Center & Shopping feed yönetimi', 'GA4 + GTM + Consent Mode v2 ölçümleme', 'Politika & açılış sayfası uyum kontrolü', 'Taahhütsüz aylık yönetim ve şeffaf raporlama']
      },
      {
        name: 'OpenAI & Çok Kanallı Reklam Yönetimi',
        price: '24.500 ₺ / ay',
        billing: '+ %20 KDV · Aylık Yönetim Bedeli (Reklam Bütçesi Hariç)',
        summary: 'Google Ads ile birlikte Meta Ads ve TikTok kampanyalarını entegre yönetmek isteyen işletmeler için.',
        features: ['Google + Meta + TikTok ortak strateji', 'Kanallar arası dönüşüm atıf (attribution) analizi', 'Haftalık optimizasyon ve kapsamlı yönetim raporu']
      }
    ],
    benefits: [
      { title: 'Yüksek Satın Alma Niyetine Odaklanma', desc: 'Ürün veya hizmetinizi doğrudan Google’da arayan kullanıcılara ilgili açılış sayfalarıyla erişim sağlanır.' },
      { title: 'Gereksiz Tıklama Maliyetinin Azaltılması', desc: 'Düzenli arama terimi analizi ve negatif anahtar kelime temizliğiyle bütçenin alakasız aramalara harcanması önlenir.' },
      { title: 'Politika ve Ölçümleme Uyumluluğu', desc: 'Consent Mode v2, net fiyat/hizmet uyumu ve temiz GTM kurulumu ile sürdürülebilir hesap sağlığı hedeflenir.' },
      { title: 'Tam Şeffaf Hesap Erişimi', desc: 'Tüm kampanyalar kendi Google Ads hesabınızda yürütülür; harcama ve metrikleri dilediğiniz an canlı izleyebilirsiniz.' }
    ],
    deliverySteps: [
      { step: '1. Hesap & Web Sitesi Denetimi', desc: 'Mevcut Google Ads, Merchant Center, GA4 ve açılış sayfalarının teknik/politika uygunluğu incelenir.' },
      { step: '2. Anahtar Kelime & Ölçümleme Kurulumu', desc: 'Hedef anahtar kelimeler, negatif listeler ve GTM/GA4 dönüşüm olayları yapılandırılır.' },
      { step: '3. Kampanya Yayını', desc: 'Arama Ağı, Shopping veya Performance Max kampanyaları reklam metinleri ve uzantılarıyla yayına alınır.' },
      { step: '4. Sürekli Optimizasyon & Raporlama', desc: 'Arama terimleri, teklifler ve açılış sayfası performansı düzenli analiz edilerek raporlanır.' }
    ],
    transparencyNote: 'Aylık 12.500 ₺ + %20 KDV yalnızca ajans yönetim bedelidir. Reklam harcamaları doğrudan Google Ads hesabınızdan Google’a ödenir. Google Ads açık artırma dinamikleri, sektör rekabeti ve web sitesi dönüşüm deneyimi nedeniyle sabit sıralama, tıklama veya kazanç garantisi verilmez. Bir sonraki fatura döneminden en az 5 iş günü önce bildirimle iptal edilebilir.',
    faqs: [
      { q: 'Google Ads reklam onayı veya ilk sıra garantisi veriyor musunuz?', a: 'Hayır. Reklam onay süreçleri ve açık artırma sıralamaları tamamen Google’ın politika ve kalite puanı algoritmalarına bağlıdır. Biz teknik uyumluluk, doğru kampanya mimarisi ve şeffaf yönetim sağlarız.' },
      { q: 'Google Shopping (Merchant Center) kurulumu hizmete dahil mi?', a: 'Evet. E-ticaret siteleri için Merchant Center bağlantısı ve ürün XML feed kontrolü danışmanlık kapsamına dahildir.' },
      { q: 'Reklam bütçesi ne kadar olmalıdır?', a: 'Önerilen bütçe sektörünüzdeki tıklama maliyetlerine ve hedeflenen bölgelere göre değişir; ön analiz görüşmesinde işletmenize uygun gerçekçi bir başlangıç bütçesi birlikte belirlenir.' },
      { q: 'Ödeme ve iptal koşulları nasıl işler?', a: 'Yönetim bedeli aylık olarak faturalandırılır. Zorunlu uzun dönem taahhüt yoktur; yeni dönemden en az 5 iş günü önce bildirimle iptal edebilirsiniz.' }
    ]
  },

  'tiktok-openai-ads': {
    slug: 'tiktok-openai-ads',
    shortName: 'TikTok & Çok Kanallı Ads',
    category: 'Yeni Nesil Dijital Reklam',
    title: 'TikTok Ads ve Çok Kanallı Dijital Reklam Yönetimi | EntegreShop',
    metaDesc: 'TikTok Ads kampanya yönetimi, TikTok Events API ölçümleme ve çok kanallı dijital reklam stratejisi. TikTok 10.000 ₺/ay, Çok Kanallı 24.500 ₺/ay + KDV.',
    keywords: 'tiktok ads yönetimi, tiktok reklam ajansı, tiktok events api, çok kanallı reklam yönetimi, dijital reklam danışmanlığı',
    h1: 'TikTok Ads ve Çok Kanallı Dijital Reklam Yönetimi',
    subtitle: 'Kısa video odaklı TikTok reklamları ve çok kanallı dijital kampanyalarla markanızı yeni kitlelere ölçülebilir biçimde tanıtın.',
    intro: 'TikTok Ads ve Çok Kanallı Reklam Yönetimi hizmetimiz; kısa video tüketiminin yüksek olduğu kitlelere doğru kreatif kurgusuyla ulaşmak ve Meta/Google/TikTok kanallarını tek strateji altında yönetmek isteyen işletmeler için tasarlanmıştır.',
    scope: [
      'TikTok Business Center, Reklam Hesabı, TikTok Pixel ve Events API dönüşüm ölçümleme kurulumu',
      'Kısa video (UGC ve ürün tanıtım) kreatif brief ve A/B test planlaması',
      'İlgi alanı, davranışsal hedefleme ve yeniden pazarlama kitle segmentasyonu',
      'Çok kanallı pakette Meta Ads + Google Ads + TikTok Ads bütçe dağılımı ve ortak dönüşüm raporlaması',
      'Platform reklam politikalarına uygun içerik ve açılış sayfası kontrolü'
    ],
    packages: [
      {
        name: 'TikTok Ads Danışmanlığı',
        price: '10.000 ₺ / ay',
        billing: '+ %20 KDV · Aylık Yönetim Bedeli (Reklam Bütçesi Hariç)',
        summary: 'TikTok video reklamları, Events API kurulumu ve haftalık kampanya optimizasyonu.',
        features: ['TikTok Pixel & Events API entegrasyonu', 'Video kreatif test kurgusu ve brief desteği', 'Kitle segmentasyonu & yeniden pazarlama', 'Haftalık optimizasyon ve aylık performans raporu']
      },
      {
        name: 'OpenAI & Çok Kanallı Reklam Yönetimi',
        price: '24.500 ₺ / ay',
        billing: '+ %20 KDV · Aylık Yönetim Bedeli (Reklam Bütçesi Hariç)',
        summary: 'Meta, Google ve TikTok reklam kanallarını yapay zeka destekli analizle birlikte yöneten kapsamlı paket.',
        features: ['Meta + Google + TikTok entegre kampanya yönetimi', 'Birleşik GA4 + CAPI + Events API ölçümleme', 'Kreatif metin/kanca analizi ve A/B test yönetimi', 'Haftalık performans değerlendirme raporu']
      }
    ],
    benefits: [
      { title: 'Kısa Video Dinamiklerine Uygun Kurgu', desc: 'TikTok kullanıcı alışkanlıklarına uygun ilk 3 saniye kancası ve net ürün faydası odaklı kreatif yönlendirmesi sunar.' },
      { title: 'Doğru Olay Takibi', desc: 'TikTok Pixel ve Events API kurulumuyla sepet ve sipariş/form olayları düzenli biçimde ölçülür.' },
      { title: 'Çok Kanallı Bütçe Verimliliği', desc: 'Tek kanala bağımlı kalmadan hangi kanalın daha verimli sonuç ürettiğini veriye dayalı olarak görmenizi sağlar.' },
      { title: 'Şeffaf ve Taahhütsüz Yönetim', desc: 'Reklam bütçesi doğrudan kendi hesabınızdan platforma ödenir; sabit taahhüt olmadan aylık çalışılır.' }
    ],
    deliverySteps: [
      { step: '1. Kanal & Kreatif Analizi', desc: 'Hedef kitleniz, mevcut video içerikleriniz ve web sitesi dönüşüm akışınız analiz edilir.' },
      { step: '2. Pixel & Events API Kurulumu', desc: 'Ölçümleme etiketleri doğrulanır ve kampanya/kreatif test planı hazırlanır.' },
      { step: '3. Kontrollü Yayın & Test', desc: 'Farklı kanca ve video varyasyonları test edilerek etkileşim ve dönüşüm verileri toplanır.' },
      { step: '4. Optimizasyon & Raporlama', desc: 'Veri analizine göre bütçe optimizasyonu yapılır ve aylık rapor paylaşılır.' }
    ],
    transparencyNote: 'Belirtilen 10.000 ₺/ay (TikTok) ve 24.500 ₺/ay (Çok Kanallı) tutarları + %20 KDV ajans yönetim bedelidir. Reklam yayın bütçeleri hariçtir ve doğrudan ilgili reklam platformuna ödenir. Sabit izlenme, satış veya ROAS garantisi verilmez. Yeni fatura döneminden en az 5 iş günü önce bildirimle iptal edilebilir.',
    faqs: [
      { q: 'Video çekimini de siz mi yapıyorsunuz?', a: 'Yönetim paketine kreatif brief, senaryo/kanca yönlendirmesi ve mevcut videoların reklam formatına uyarlanması dahildir. Fiziksel stüdyo/UGC çekimi gerekirse ayrı proje olarak tekliflendirilir.' },
      { q: 'TikTok reklamları her sektör için uygun mudur?', a: 'Özellikle görsel olarak anlatılabilen e-ticaret, moda, kozmetik, ev-yaşam ve hızlı tüketim ürünlerinde etkilidir. Ön görüşmede sektörünüz için uygunluğunu şeffaf biçimde değerlendiriyoruz.' },
      { q: 'OpenAI reklam ağı kapsamı nedir?', a: 'Çok kanallı paketimiz şu an aktif olan Meta, Google ve TikTok reklam kanallarını yönetirken, yapay zeka destekli kreatif/veri optimizasyonu ve yeni açılan yapay zeka reklam envanterlerine teknik hazırlık süreçlerini kapsar.' }
    ]
  },

  'entegre-ai-studio': {
    slug: 'entegre-ai-studio',
    shortName: 'Entegre AI Studio',
    category: 'E-Ticaret & İçerik Otomasyonu',
    title: 'Entegre AI Studio — E-Ticaret İçerik, SEO ve Raporlama Otomasyonu | EntegreShop',
    metaDesc: 'E-ticaret mağazaları için ürün açıklaması, teknik SEO metadata, görsel düzenleme ve reklam raporlama süreçlerini hızlandıran Entegre AI Studio.',
    keywords: 'entegre ai studio, yapay zeka e-ticaret, otomatik ürün açıklaması, ai seo otomasyonu, e-ticaret raporlama',
    h1: 'Entegre AI Studio: E-Ticaret İçerik, SEO ve Veri Otomasyonu',
    subtitle: 'Yüzlerce veya binlerce ürünün SEO uyumlu açıklamalarını, meta etiketlerini, katalog düzenini ve performans özetlerini hızlandıran yapay zeka destekli çalışma alanı.',
    intro: 'Entegre AI Studio; e-ticaret ekiplerinin en çok zaman harcadığı ürün metni yazımı, teknik SEO meta alanları, görsel hazırlık ve kampanya veri özetleme süreçlerini insan kontrolü altında hızlandırmak amacıyla geliştirilmiş bir yazılım modülüdür.',
    scope: [
      'Ürün kataloğu için marka diline uygun, özgün ürün açıklaması ve teknik özellik tablosu taslakları',
      'Otomatik SEO title, meta description, alt etiket ve yapılandırılmış veri önerileri',
      'Ürün görselleri için arka plan temizleme, oran/boyut standardizasyonu ve vitrin optimizasyonu',
      'E-ticaret sipariş, stok ve reklam harcama verilerinin tek panelde özet raporlanması',
      'İnsan onaylı yayın akışı (üretilen tüm içerikler yayın öncesi yönetici onayından geçer)'
    ],
    packages: [
      {
        name: 'Profesyonel & Premium E-Ticaret Dahil Modül',
        price: '38.500 ₺\'den başlayan',
        billing: '+ %20 KDV · E-Ticaret Paketi Kapsamında',
        summary: 'Profesyonel (38.500 ₺ + KDV) ve Premium (58.500 ₺ + KDV) e-ticaret paketlerinde entegre olarak sunulur.',
        features: ['AI SEO sihirbazı (Title, Meta Description, Alt metin)', 'Toplu ürün açıklama taslağı oluşturma', 'Google & Meta XML ürün feed optimizasyonu', '5 kategori iş zekası (BI) performans raporu']
      },
      {
        name: 'Özel Kurumsal Entegrasyon / Proje Teklifi',
        price: 'Proje Bazlı Teklif',
        billing: '+ %20 KDV · Kapsam ve API Kullanımına Göre',
        summary: 'Mevcut e-ticaret veya ERP sistemine özel AI içerik ve otomasyon akışı kurmak isteyen firmalar için.',
        features: ['Mevcut katalog veya ERP ile API entegrasyonu', 'Özel görsel işleme ve katalog standardizasyon hattı', 'Kullanım kotasına göre şeffaf maliyet planlaması']
      }
    ],
    benefits: [
      { title: 'Katalog Hazırlık Süresinde Zaman Tasarrufu', desc: 'Yüksek ürün sayısına sahip mağazalarda açıklama ve SEO alanı oluşturma iş yükünü önemli ölçüde azaltır.' },
      { title: 'İnsan Kontrolünde Kalite Standartı', desc: 'Üretilen taslaklar otomatik olarak kontrolsüz yayına alınmaz; ekip onayınızdan sonra mağazanıza işlenir.' },
      { title: 'Tutarlı Teknik SEO Yapısı', desc: 'Eksik meta açıklamaları, tekrarlayan başlıklar ve görsel alt metinleri düzenli hale getirilir.' },
      { title: 'Veriye Dayalı Karar Desteği', desc: 'Stok devir hızı, kategori performansı ve reklam metriklerini tek özet ekranda izlemenize yardımcı olur.' }
    ],
    deliverySteps: [
      { step: '1. Katalog & Süreç İncelemesi', desc: 'Ürün sayınız, mevcut veri kaliteniz ve otomasyon hedefleriniz analiz edilir.' },
      { step: '2. Modül Kurulumu & Marka Dili', desc: 'Mağazanıza özel ton, şablon kuralları ve SEO standartları tanımlanır.' },
      { step: '3. Pilot Test & Doğrulama', desc: 'Örnek ürün grubu üzerinde içerik/görsel çıktıları ekibinizle birlikte test edilir.' },
      { step: '4. Canlı Kullanım & Eğitim', desc: 'Panel eğitimi tamamlanarak ekibinizin günlük operasyonda kullanması sağlanır.' }
    ],
    transparencyNote: 'AI SEO ve raporlama modülleri Profesyonel (38.500 ₺ + %20 KDV) ve Premium (58.500 ₺ + %20 KDV) e-ticaret paketlerine dahildir. Harici sistemlere özel API/otomasyon kurulumları ve yüksek hacimli üçüncü parti AI API kullanımları proje başlangıcında yazılı teklifle şeffaf biçimde fiyatlandırılır.',
    faqs: [
      { q: 'Yapay zeka içerikleri doğrudan kontrolsüz mü yayınlanıyor?', a: 'Hayır. Tüm ürün metinleri ve SEO önerileri taslak olarak üretilir; yönetici onayından geçtikten sonra mağazanızda yayınlanır.' },
      { q: 'Mevcut e-ticaret siteme entegre edilebilir mi?', a: 'Evet. API veya XML/CSV katalog desteği bulunan mevcut mağazalara proje bazlı entegrasyon sağlanabilir.' },
      { q: 'Üçüncü parti AI API maliyetleri nasıl karşılanır?', a: 'Standart paket içi kotalar teklifte belirtilir; yüksek hacimli özel kullanımlarda kendi API anahtarınızla veya şeffaf kullanım bazlı faturalandırmayla ilerlenir.' }
    ]
  },

  'kurumsal-web-tasarim': {
    slug: 'kurumsal-web-tasarim',
    shortName: 'Kurumsal Web Tasarım',
    category: 'Kurumsal Web & SEO',
    title: 'Kurumsal Web Tasarım, Özel Yazılım ve Teknik SEO Altyapısı | EntegreShop',
    metaDesc: 'İşletmeler için hızlı, mobil uyumlu, yönetim panelli ve teknik SEO altyapılı kurumsal web tasarım paketleri. 8.500 ₺ ve 18.500 ₺ + KDV.',
    keywords: 'kurumsal web tasarım, seo uyumlu web sitesi, firma web sitesi, mobil uyumlu kurumsal site, web yazılım',
    h1: 'Kurumsal Web Tasarım ve Teknik SEO Altyapısı',
    subtitle: 'Firmanızı dijitalde güvenilir, hızlı ve profesyonel biçimde temsil eden; mobil uyumlu, yönetim panelli ve Google Ads / SEO uyumlu kurumsal web siteleri.',
    intro: 'EntegreShop Kurumsal Web Tasarım çözümleri; hizmet sektörü, üretim, mühendislik, sağlık, danışmanlık ve B2B firmaları için sade, hızlı açılan ve ziyaretçiyi teklif/iletişim aksiyonuna net biçimde yönlendiren modern web siteleri sunar.',
    scope: [
      'Kurumsal kimliğinize uygun, %100 mobil ve tablet uyumlu (responsive) özgün arayüz tasarımı',
      'Hakkımızda, Hizmetler, Projeler/Referanslar, SSS, Blog ve İletişim sayfa mimarisi',
      'Yönetim paneli üzerinden metin, görsel, telefon, adres ve yasal sayfa güncelleme imkanı',
      'Teklif talep formu, WhatsApp iletişim butonu ve e-posta bildirim entegrasyonu',
      'Teknik SEO (H1-H3 hiyerarşisi, canonical, sitemap.xml, robots.txt, Schema.org yapılandırılmış veri)',
      'SSL güvenlik sertifikası, KVKK/Gizlilik/Çerez Politikası sayfaları ve Consent Mode v2 uyumu'
    ],
    packages: [
      {
        name: 'OnePage Kurumsal Web',
        price: '8.500 ₺',
        billing: '+ %20 KDV · Tek Seferlik Kurulum',
        summary: 'Hızlı yayına alınmak isteyen girişimler ve lokal işletmeler için tek sayfa kurumsal tanıtım sitesi.',
        features: ['Modern tek sayfa kurumsal tasarım', 'Hizmet tanıtımı, iletişim formu ve WhatsApp butonu', 'Mobil uyumlu yapı ve SSL sertifikası', 'Temel teknik SEO ve Google Haritalar yerleşimi', 'Yasal bilgilendirme sayfaları (KVKK, Gizlilik, Çerez)']
      },
      {
        name: 'Çok Sayfalı Kurumsal Web',
        price: '18.500 ₺',
        billing: '+ %20 KDV · Tek Seferlik Kurulum',
        summary: 'Her hizmeti için ayrı SEO ve reklam açılış sayfası isteyen kurumsal firmalar için tam çözüm.',
        features: ['Sınırsız hizmet, proje ve blog sayfası altyapısı', 'Gelişmiş yönetim paneli ve içerik düzenleme', 'Her sayfa için özel SEO title, description ve Schema.org', 'Teklif formları, GA4 / GTM dönüşüm ölçümlemesi', 'Çoklu dil opsiyonu (proje kapsamına göre)']
      }
    ],
    benefits: [
      { title: 'Google Ads ve SEO’ya Hazır Altyapı', desc: 'Hızlı açılış süresi, temiz HTML semantiği ve şeffaf kurumsal bilgi alanlarıyla reklam kalite puanını destekler.' },
      { title: 'Kolay İçerik Güncelleme', desc: 'Telefon numarası, adres, hizmet metinleri ve blog yazılarını yazılımcıya ihtiyaç duymadan güncelleyebilirsiniz.' },
      { title: 'Güvenilir Kurumsal Görünüm', desc: 'Şablon karmaşasından uzak, sektörünüze ve marka renklerinize uygun profesyonel bir vitrin elde edersiniz.' },
      { title: 'Yasal Uyumluluk', desc: 'KVKK aydınlatma metni, gizlilik politikası ve çerez tercih yönetimi kurulum aşamasında eksiksiz hazırlanır.' }
    ],
    deliverySteps: [
      { step: '1. İçerik & Tasarım Planlama', desc: 'Kurumsal kimliğiniz, hizmet başlıklarınız ve hedef kitlenize uygun sayfa haritası çıkarılır.' },
      { step: '2. Arayüz Geliştirme', desc: 'Masaüstü, tablet ve mobil ekranlara uyumlu hızlı web arayüzü ve yönetim paneli hazırlanır.' },
      { step: '3. SEO & Form Testleri', desc: 'Tüm formlar, WhatsApp/telefon linkleri, SSL, sitemap ve hız optimizasyonları kontrol edilir.' },
      { step: '4. Canlı Yayın & Destek', desc: 'Alan adınızda yayına alınır ve yönetim paneli kullanım eğitimi paylaşılır.' }
    ],
    transparencyNote: 'OnePage Kurumsal Web (8.500 ₺ + %20 KDV) ve Çok Sayfalı Kurumsal Web (18.500 ₺ + %20 KDV) tek seferlik kurulum bedelleridir. Alan adı tescili müşteri adına yapılır; yıllık cloud hosting ve teknik bakım yenileme bedeli kurulum öncesi yazılı teklifte açıkça belirtilir. Çoklu dil veya özel yazılım modülleri ek kapsam olarak ayrıca tekliflendirilir.',
    faqs: [
      { q: 'Kurumsal web sitesi ne kadar sürede hazırlanır?', a: 'Kurumsal metin ve görsellerin temin edilmesinin ardından OnePage siteler ortalama 3-5 iş günü, Çok Sayfalı kurumsal siteler 7-10 iş günü içinde teslim edilir.' },
      { q: 'Sitemi ileride kendim güncelleyebilir miyim?', a: 'Evet. Çok Sayfalı Kurumsal Web paketinde yönetim paneli üzerinden hizmet, blog, iletişim ve yasal sayfaları kolayca düzenleyebilirsiniz.' },
      { q: 'Yıllık yenileme ücreti var mı?', a: 'Web sitesi yazılım kurulumu tek seferliktir. Yalnızca alan adı ve yönetilen cloud hosting/SSL hizmeti yıllık olarak yenilenir ve tutarı kurulum öncesi yazılı teklifte belirtilir.' },
      { q: 'İleride e-ticaret özelliği eklenebilir mi?', a: 'Evet. İşletmenizin ihtiyaçları doğrultusunda mevcut kurumsal altyapınız e-ticaret paketlerimize yükseltilebilir.' }
    ]
  }
};

function renderServiceLandingBody(srv, siteCfg, allServices) {
  const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const phone = (siteCfg && siteCfg.phone) || '0532 337 00 81';
  const telHref = 'tel:' + String(phone).replace(/[^0-9+]/g, '');
  const waNum = String((siteCfg && siteCfg.whatsapp) || '905323370081').replace(/[^0-9]/g, '');
  const waMsg = encodeURIComponent(`Merhaba, ${srv.shortName} hizmetiniz hakkında detaylı bilgi ve teklif almak istiyorum.`);
  const waHref = `https://wa.me/${waNum}?text=${waMsg}`;
  const email = (siteCfg && siteCfg.email) || 'info@entegreshop.com';

  const pkgGridCols = srv.packages.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2';

  const packagesHtml = srv.packages.map(pkg => `
    <div class="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs hover:border-blue-400 transition">
      <div class="space-y-3">
        <div class="text-xs font-bold uppercase tracking-wider text-blue-600">${esc(srv.category)}</div>
        <h3 class="text-lg font-black text-slate-900">${esc(pkg.name)}</h3>
        <div class="pt-1">
          <div class="text-2xl font-black text-slate-900">${esc(pkg.price)}</div>
          <div class="text-xs font-semibold text-slate-500 mt-0.5">${esc(pkg.billing)}</div>
        </div>
        <p class="text-xs text-slate-600 leading-relaxed">${esc(pkg.summary)}</p>
        <ul class="space-y-2 pt-2 text-xs text-slate-700">
          ${pkg.features.map(f => `<li class="flex items-start gap-2"><span class="text-emerald-600 font-bold mt-0.5">✓</span><span>${esc(f)}</span></li>`).join('')}
        </ul>
      </div>
      <div class="pt-5 mt-5 border-t border-slate-100 space-y-2">
        <a href="#teklif-formu" class="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition">Ücretsiz Teklif &amp; Demo Talebi</a>
        <a href="https://wa.me/${waNum}?text=${encodeURIComponent(`Merhaba, ${pkg.name} (${pkg.price}) hakkında bilgi almak istiyorum.`)}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-extrabold transition">WhatsApp ile Bilgi Al</a>
      </div>
    </div>
  `).join('');

  const relatedLinksHtml = Object.values(allServices)
    .filter(s => s.slug !== srv.slug)
    .map(s => `
      <a href="/hizmet/${esc(s.slug)}" class="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-xs transition block">
        <div class="text-[11px] font-bold text-blue-600 uppercase">${esc(s.category)}</div>
        <div class="text-sm font-extrabold text-slate-900 mt-1">${esc(s.shortName)} →</div>
        <p class="text-xs text-slate-500 mt-1 line-clamp-2">${esc(s.subtitle)}</p>
      </a>
    `).join('');

  const corpMetaRows = [
    siteCfg && siteCfg.companyTitle ? `<div><strong>Ticari Unvan:</strong> ${esc(siteCfg.companyTitle)}</div>` : '',
    siteCfg && (siteCfg.taxOffice || siteCfg.taxNumber) ? `<div><strong>Vergi Dairesi / No:</strong> ${esc(siteCfg.taxOffice || '-')} / ${esc(siteCfg.taxNumber || '-')}</div>` : '',
    siteCfg && siteCfg.address ? `<div><strong>Adres:</strong> ${esc(siteCfg.address)}</div>` : '',
    `<div><strong>Telefon:</strong> <a href="${esc(telHref)}" class="text-blue-600 hover:underline">${esc(phone)}</a> · <strong>E-Posta:</strong> <a href="mailto:${esc(email)}" class="text-blue-600 hover:underline">${esc(email)}</a></div>`
  ].filter(Boolean).join('');

  return `
    <!-- Breadcrumb -->
    <nav aria-label="Breadcrumb" class="text-xs font-semibold text-slate-500 mb-6 flex flex-wrap items-center gap-2">
      <a href="/" class="hover:text-blue-600">Ana Sayfa</a>
      <span>›</span>
      <a href="/#paketler" class="hover:text-blue-600">Hizmetler</a>
      <span>›</span>
      <span class="text-slate-900">${esc(srv.shortName)}</span>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm mb-10">
      <div class="max-w-4xl space-y-5">
        <span class="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider">${esc(srv.category)}</span>
        <h1 class="text-2xl sm:text-4xl lg:text-[42px] font-black leading-tight tracking-tight">${esc(srv.h1)}</h1>
        <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">${esc(srv.subtitle)}</p>
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a href="#teklif-formu" class="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-extrabold transition shadow-sm">Ücretsiz Teklif &amp; Demo Al</a>
          <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold transition">WhatsApp ile Bilgi Al</a>
          <a href="${esc(telHref)}" class="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-bold transition">${esc(phone)}</a>
          ${srv.demoLink ? `<a href="${esc(srv.demoLink.href)}" class="px-5 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-sm font-extrabold transition">${esc(srv.demoLink.label)} ↗</a>` : ''}
        </div>
      </div>
    </section>

    <!-- Intro & Scope -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
      <div class="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
        <h2 class="text-xl font-black text-slate-900">Hizmet Özeti</h2>
        <p class="text-sm text-slate-600 leading-relaxed">${esc(srv.intro)}</p>
        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
          ${corpMetaRows}
        </div>
      </div>
      <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
        <h2 class="text-xl font-black text-slate-900">Hizmet Kapsamı</h2>
        <ul class="space-y-3 text-sm text-slate-700">
          ${srv.scope.map(item => `<li class="flex items-start gap-2.5"><span class="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">✓</span><span>${esc(item)}</span></li>`).join('')}
        </ul>
      </div>
    </section>

    <!-- Verified Pricing & Packages -->
    <section id="fiyatlar" class="mb-12 space-y-6">
      <div class="space-y-2">
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">Paket Seçenekleri ve Doğrulanmış Fiyatlandırma</h2>
        <p class="text-sm text-slate-600">Tüm fiyatlar şeffaf biçimde sunulur. Kurulum öncesi kapsam, teslimat takvimi ve yenileme koşulları yazılı teklifte netleştirilir.</p>
      </div>
      <div class="grid grid-cols-1 ${pkgGridCols} gap-5">
        ${packagesHtml}
      </div>
      <!-- Commercial Transparency Box -->
      <div class="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 sm:p-6 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <div class="font-extrabold text-slate-900 text-sm">Ticari Şeffaflık: KDV, Alan Adı, Hosting, SSL, Yenileme ve İptal Koşulları</div>
        <p>${esc(srv.transparencyNote)}</p>
        <div class="flex flex-wrap gap-4 pt-1 text-xs font-bold text-blue-700">
          <a href="/iptal-iade" class="underline hover:text-blue-900">Abonelik, Yenileme, İptal ve İade Koşulları →</a>
          <a href="/kullanim-kosullari" class="underline hover:text-blue-900">Kullanım Koşulları ve Hizmet Sözleşmesi →</a>
          <a href="/kvkk" class="underline hover:text-blue-900">KVKK Aydınlatma Metni →</a>
        </div>
      </div>
    </section>

    <!-- Real Benefits -->
    <section class="mb-12 space-y-6">
      <h2 class="text-2xl sm:text-3xl font-black text-slate-900">İşletmenize Sağladığı Avantajlar</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${srv.benefits.map(b => `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
            <h3 class="text-base font-extrabold text-slate-900">${esc(b.title)}</h3>
            <p class="text-xs text-slate-600 leading-relaxed">${esc(b.desc)}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Delivery Process -->
    <section class="mb-12 space-y-6">
      <h2 class="text-2xl sm:text-3xl font-black text-slate-900">Teslimat ve Çalışma Süreci</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${srv.deliverySteps.map(st => `
          <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
            <div class="text-xs font-black text-blue-600 uppercase tracking-wide">${esc(st.step)}</div>
            <p class="text-xs text-slate-600 leading-relaxed">${esc(st.desc)}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="mb-12 space-y-5">
      <h2 class="text-2xl sm:text-3xl font-black text-slate-900">Sıkça Sorulan Sorular</h2>
      <div class="space-y-3">
        ${srv.faqs.map(f => `
          <details class="bg-white rounded-2xl border border-slate-200 p-5 group">
            <summary class="font-extrabold text-sm sm:text-base text-slate-900 cursor-pointer list-none flex items-center justify-between gap-4">
              <span>${esc(f.q)}</span>
              <span class="text-blue-600 font-black text-lg leading-none">+</span>
            </summary>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3 pt-3 border-t border-slate-100">${esc(f.a)}</p>
          </details>
        `).join('')}
      </div>
    </section>

    <!-- Quote / Demo Request Form -->
    <section id="teklif-formu" class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs mb-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-5 space-y-4">
          <span class="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">Ücretsiz Ön Görüşme &amp; Demo</span>
          <h2 class="text-2xl font-black text-slate-900">${esc(srv.shortName)} İçin Teklif Alın</h2>
          <p class="text-sm text-slate-600 leading-relaxed">Formu doldurarak projenizin kapsamına uygun yazılı fiyat teklifi ve canlı demo talebi oluşturabilirsiniz. Talebiniz sonrasında ekibimiz mesai saatleri içinde sizinle iletişime geçer.</p>
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition">WhatsApp Destek</a>
            <a href="${esc(telHref)}" class="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition">${esc(phone)}</a>
          </div>
        </div>
        <form id="es-service-lead-form" class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="hidden" name="interest" value="${esc(srv.shortName)}">
          <div>
            <label for="srv-name" class="block text-xs font-bold text-slate-700 mb-1">Ad Soyad *</label>
            <input id="srv-name" name="name" type="text" required placeholder="Adınız Soyadınız" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600">
          </div>
          <div>
            <label for="srv-phone" class="block text-xs font-bold text-slate-700 mb-1">Telefon / WhatsApp *</label>
            <input id="srv-phone" name="phone" type="tel" required placeholder="05XX XXX XX XX" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600">
          </div>
          <div>
            <label for="srv-company" class="block text-xs font-bold text-slate-700 mb-1">Firma Adı</label>
            <input id="srv-company" name="company" type="text" placeholder="Firma / Marka Adı" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600">
          </div>
          <div>
            <label for="srv-website" class="block text-xs font-bold text-slate-700 mb-1">Web Sitesi (Varsa)</label>
            <input id="srv-website" name="website" type="text" placeholder="https://firmaniz.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600">
          </div>
          <div class="sm:col-span-2">
            <label for="srv-notes" class="block text-xs font-bold text-slate-700 mb-1">Proje Detayları</label>
            <textarea id="srv-notes" name="notes" rows="3" placeholder="İhtiyacınızı kısaca yazabilirsiniz..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"></textarea>
          </div>
          <div class="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p class="text-[11px] text-slate-500">Göndererek <a href="/kvkk" class="underline text-blue-600">KVKK Aydınlatma Metni</a> ve <a href="/gizlilik-politikasi" class="underline text-blue-600">Gizlilik Politikası</a>’nı incelediğinizi onaylarsınız.</p>
            <button type="submit" id="srv-submit-btn" class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold transition shrink-0">Ücretsiz Teklif İste</button>
          </div>
          <div id="srv-form-status" class="sm:col-span-2 hidden text-xs font-bold p-3 rounded-xl"></div>
        </form>
      </div>
    </section>

    <!-- Related Services Internal Links -->
    <section class="space-y-5">
      <h2 class="text-xl font-black text-slate-900">Diğer EntegreShop Hizmetleri</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${relatedLinksHtml}
      </div>
    </section>

    <script>
      (function () {
        var form = document.getElementById('es-service-lead-form');
        if (!form) return;
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var btn = document.getElementById('srv-submit-btn');
          var statusEl = document.getElementById('srv-form-status');
          btn.disabled = true;
          btn.textContent = 'Gönderiliyor...';
          var fd = new FormData(form);
          var payload = {
            name: fd.get('name') || '',
            phone: fd.get('phone') || '',
            company: fd.get('company') || '',
            website: fd.get('website') || '',
            interest: fd.get('interest') || '',
            budget: fd.get('notes') || ''
          };
          fetch('/api/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          })
            .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, data: d }; }); })
            .then(function (res) {
              statusEl.classList.remove('hidden', 'bg-red-50', 'text-red-700', 'bg-emerald-50', 'text-emerald-700');
              if (res.ok && res.data && res.data.success) {
                statusEl.classList.add('bg-emerald-50', 'text-emerald-700');
                statusEl.textContent = 'Talebiniz başarıyla alındı. Ekibimiz en kısa sürede sizinle iletişime geçecektir.';
                form.reset();
              } else {
                statusEl.classList.add('bg-red-50', 'text-red-700');
                statusEl.textContent = (res.data && res.data.error) || 'Gönderim sırasında bir hata oluştu. Lütfen tekrar deneyin.';
              }
            })
            .catch(function () {
              statusEl.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-700');
              statusEl.classList.add('bg-red-50', 'text-red-700');
              statusEl.textContent = 'Bağlantı hatası oluştu. WhatsApp veya telefon üzerinden doğrudan ulaşabilirsiniz.';
            })
            .finally(function () {
              btn.disabled = false;
              btn.textContent = 'Ücretsiz Teklif İste';
            });
        });
      })();
    </script>
  `;
}

module.exports = { SERVICE_LANDING_DATA, renderServiceLandingBody };
