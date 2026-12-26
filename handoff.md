# Agency proje devir notu

6 Aralık 2026 · Proje kökü `C:\Users\bahadır\Desktop\agency`

## Mevcut durum

Touchstone Travel için mobil uyumlu, İngilizce ve Türkçe bir turizm acentası sitesi geliştiriliyor. Varsayılan dil İngilizce ve `/` adresi `/en` rotasına yönlendiriyor. Next.js 16.5.0, React 19.3.1, TypeScript ve Tailwind CSS 4.3.3 kullanılıyor. Turbopack, Cache Components ve Partial Prefetching proje yapılandırmasında etkin.

| Yerel rota | İçerik |
| --- | --- |
| [Ana sayfa](http://localhost:3000/tr) | Videolu giriş ve tur araması, destinasyonlar, yatay tur vitrini, Neden Biz, turlar ve aktiviteler, yorumlar, blog ve CTA |
| [Hakkımızda](http://localhost:3000/tr/hakkimizda) | Alternatif yönlere yerleşen görsel ve metinlerle hikâye akışı, Neden Biz, beyaz zeminde üst üste kayan planlama kartları, yorumlar ve CTA |
| [Destinasyonlar](http://localhost:3000/tr/destinasyonlar) | Yedi bölge, İstanbul → Kapadokya ve Antalya → Fethiye rota fikirleri, yatay mevsim seçkisi ve açık kum taşı zeminli planlama CTA’sı |
| [Destinasyon detayı](http://localhost:3000/tr/destinasyonlar/kapadokya) | Bölgeye özel uzun giriş, planlama bağlantısı, ilgili turlar için ana sayfayla ortak vitrin ve görsel yanında açılır duraklar |
| [Tur kataloğu](http://localhost:3000/tr/turlar) | Bölgeye göre filtreleme, tarih ve kişi sayısı tercihleri, yerelleştirilmiş tur ve aktivite detaylarına bağlantılar |
| `/[lang]/blog/[slug]` | Yerelleştirilmiş blog yazısı |

Yedi destinasyon Kapadokya, İstanbul, Kıbrıs, Fethiye, Antalya, Pamukkale ve İzmir. Navbar’daki Destinations liste sayfasına açılıyor. Ana sayfa kartları, menü kartları ve footer’daki bölge bağlantıları ilgili destinasyon detayına gidiyor. Dil seçici detay rotasında aynı içeriğin diğer dildeki karşılığını açıyor. Planlama butonları ana sayfadaki `#tour-search` alanına yönlendiriyor.

Tarih ve kişi sayısı arama tercihi olarak taşınıyor. Katalog statik demo veri kullanıyor. Canlı müsaitlik, ödeme ve rezervasyon talebi entegrasyonu bekliyor.

## Dosya yapısı

| Yer | Sorumluluk |
| --- | --- |
| `app/[lang]/` | Dil bazlı layout, sayfalar ve rota metadatası |
| `app/[lang]/_components/` | Ana sayfaya özel bölümler. Video, arama formu ve seçim kontrolleri `Hero.tsx` içinde |
| `app/[lang]/<rota>/_components/` | Hakkımızda, Destinasyonlar, Blog ve Seyahat Planlama gibi rotalara ait bileşenler |
| `components/site/` | Ortak site yerleşimi, menü, altbilgi, sayfa hero’su ve bölüm menüsü |
| `components/sections/` | Birden fazla sayfada kullanılan yorumlar ve Neden Biz bölümü |
| `components/travel/` | Ortak tur vitrini, paket listesi, galeri ve bilgi alma bileşenleri |
| `data/tours/` | Tur kataloğu, destinasyon adları ve aktivite verileri |
| `data/tour-packages/` | Paket kataloğu, programlar ve fiyat biçimlendirme |
| `data/` | Destinasyon anlatıları, yorumlar, blog yazıları ve iletişim bilgileri |
| `hooks/` | Tur vitrini, galeri ve yorumlarda kullanılan ortak kaydırma durumu |
| `i18n/` | Desteklenen diller, arayüz metinleri ve `routes.ts` içindeki yerelleştirilmiş adresler |
| `public/images/` | Kapak fotoğrafları, bölge görselleri, `video.mp4` ve `videoPoster.jpg` |

## Tasarım ve geliştirme kararları

- Tek font ailesi **Urbanist**. Global palet lacivert `#171F49`, kayısı `#FA984E`, kırık beyaz `#FAF7F0`, kum taşı `#EAE0D2` ve koyu mürekkep `#292B33`.
- Köşeli butonlarda `btn`, `btn-primary` ve `btn-secondary` sınıflarını kullan. Birincil buton kayısı zemin ve lacivert yazı kullanıyor. İkon ihtiyacında mevcut `react-icons` kütüphanesini kullan.
- Kart görsellerinde doğal renkleri koru. Ana sayfa videosunda kullanıcının istediği koyu gri katman mevcut. Yeni bölümleri mobil ve masaüstünde birlikte kontrol et.
- Tüm özel animasyon stilleri `app/globals.css` içinde. Hikâye geçişleri için `story-reveal-*`, üst üste kayan kartlar için `scroll-stack*`, kaydırmayla beliren öğeler için `scroll-reveal-*` sınıflarını yeniden kullan. Hareketi azaltma davranışını koru.
- Sayfaya özel bölümleri ilgili rota altında, ortak bölümleri `components/` altında tut. Yeni bileşen dosyalarında kısa, anlaşılır ve tiresiz adlar kullan. Mevcut URL yapısını koru.
- Kullanıcı destinasyon detaylarında anlamlı uzun metin, bölgeye özgü anlatı ve görsel ile metin arasında denge istiyor. Yorumlarda kullanıcı tarafından sağlanan içerikleri kullan.
- Yorumlar `data/reviews.ts` içinde seçilen dile göre sunucuda hazırlanır. `components/sections/Reviews.tsx` karuseli, `hooks/useCarouselEdges.ts` kaydırma oklarının durumunu yönetir.

## İçerik ve dil ekleme

Bölge fotoğrafını değiştirmek için dosyayı `public/images/` altına koy ve `data/tours/catalog.ts` içindeki `destinations` kaydının `image` alanını güncelle. Detay anlatısı ve açılır durak açıklamaları `data/destinations.ts` içinden geliyor. Ana sayfa seçkisi `homeTours`, tam katalog `tours` üzerinden besleniyor.

Yeni dil için `i18n/locales.ts` dosyasına dil kodu ve görünen adı, `i18n/messages/` altına arayüz metinlerini ekle. Destinasyon adları ve anlatıları, tur ve blog çevirileri ile yorumları ilgili veri dosyalarında tamamla. Dışarıya açılan bölüm, destinasyon ve paket adresleri `i18n/routes.ts` içinden gelir. Tur ve blog detay adları kendi çeviri kayıtlarındadır. Eski adreslerin 308 yönlendirmeleri ve yerelleştirilmiş adreslerin sayfa eşlemeleri `next.config.ts` içinde bu tablodan üretilir. Takvim dil eşlemesi `app/[lang]/_components/Hero.tsx` içindedir.

## Çalıştırma ve doğrulama

PowerShell’de proje kökünden çalıştır.

```powershell
npm ci
npm run dev
```

- Klasör düzenlemesinden sonra TypeScript, kullanılmayan bildirim ve ESLint kontrolleri geçti. Altı dildeki ana sayfalar dahil 18 rota yerel sunucuda açıldı. Üretilen HTML, geçici React kimlikleri ve derleme bağlantıları hariç önceki çıktıyla eşleşti.
- Bazı sayfalarda `export const instant = false` mevcut. Bu ayar, bilinçli 404 davranışıyla Next.js anlık gezinme doğrulamasının önceki çakışmasını önlüyor.

## Performans

Klasör düzenlemesi için JavaScript paket boyutu ve yüklenme süresi karşılaştırılmadı. Ana sayfa hero’su tek dosyada toplandığında başlık ve açıklama da video ve aramayla birlikte istemci bileşenine geçti. Performans çalışmasına dönülürse önce üretim derlemesinde ana sayfanın JavaScript boyutunu ve tarayıcıdaki başlangıç maliyetini ölç.
