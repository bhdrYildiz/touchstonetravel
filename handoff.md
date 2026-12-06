# Agency proje devir notu

6 Aralık 2026 · Proje kökü `C:\Users\bahadır\Desktop\agency`

## Mevcut durum

Touchstone Travel için mobil uyumlu, İngilizce ve Türkçe bir turizm acentası sitesi geliştiriliyor. Varsayılan dil İngilizce ve `/` adresi `/en` rotasına yönlendiriyor. Next.js 16.5.0, React 19.3.1, TypeScript ve Tailwind CSS 4.3.3 kullanılıyor. Turbopack, Cache Components ve Partial Prefetching proje yapılandırmasında etkin.

| Yerel rota | İçerik |
| --- | --- |
| [Ana sayfa](http://localhost:3000/tr) | Videolu giriş ve tur araması, destinasyonlar, yatay tur vitrini, Neden Biz, turlar ve aktiviteler, yorumlar, blog ve CTA |
| [Hakkımızda](http://localhost:3000/tr/about) | Alternatif yönlere yerleşen görsel ve metinlerle hikâye akışı, Neden Biz, beyaz zeminde üst üste kayan planlama kartları, yorumlar ve CTA |
| [Destinasyonlar](http://localhost:3000/tr/destinations) | Yedi bölge, İstanbul → Kapadokya ve Antalya → Fethiye rota fikirleri, yatay mevsim seçkisi ve açık kum taşı zeminli planlama CTA’sı |
| [Destinasyon detayı](http://localhost:3000/tr/destinations/cappadocia) | Bölgeye özel uzun giriş, planlama bağlantısı, ilgili turlar için ana sayfayla ortak vitrin ve görsel yanında açılır duraklar |
| [Tur kataloğu](http://localhost:3000/tr/tours) | Bölgeye göre filtreleme, tarih ve kişi sayısı tercihleri, yerelleştirilmiş tur ve aktivite detaylarına bağlantılar |
| `/[lang]/blog/[slug]` | Yerelleştirilmiş blog yazısı |
| `/[lang]/photo-credits` | Footer’dan erişilen fotoğraf kaynakları ve lisans sayfası |

Yedi destinasyon Kapadokya, İstanbul, Kıbrıs, Fethiye, Antalya, Pamukkale ve İzmir. Navbar’daki Destinations liste sayfasına açılıyor. Ana sayfa kartları, menü kartları ve footer’daki bölge bağlantıları ilgili destinasyon detayına gidiyor. Dil seçici detay rotasında aynı içeriğin diğer dildeki karşılığını açıyor. Planlama butonları ana sayfadaki `#tour-search` alanına yönlendiriyor.

Tarih ve kişi sayısı arama tercihi olarak taşınıyor. Katalog statik demo veri kullanıyor. Canlı müsaitlik, ödeme ve rezervasyon talebi entegrasyonu bekliyor.

## Dosya yapısı

| Yer | Sorumluluk |
| --- | --- |
| `app/[lang]/` | Dil bazlı layout, sayfalar ve rota metadatası |
| `app/[lang]/about/` | `StorySections.tsx` görünürlük geçişini, `TripPlanning.tsx` üst üste kayan kartları yönetir |
| `app/[lang]/destinations/` | Liste ve `[slug]` detay rotası. `RouteIdeas.tsx` rota fikirleri ve CTA, `Seasons.tsx` yatay mevsim seçkisi |
| `components/Home/` | Ana sayfa bölümleri. `TripShowcase.tsx` destinasyon detayında da kullanılır |
| `components/Home/Hero/` | Video, arama formu ve Radix/DayPicker seçim kontrolleri |
| `components/Layout/` | Ortak `SiteLayout`, `Navbar` ve `Footer` |
| `components/WhyUs.tsx` | Ana sayfa ve Hakkımızda için ortak dört kartlı bölüm |
| `data/` | `tours.ts` destinasyon adları, görseller ve tur kataloğu. `activities.ts` aktiviteler. `destinations.ts` iki dilli bölge anlatıları ve duraklar. `reviews.ts` yorumlar. `blog.ts` yazılar |
| `i18n/` | `locales.ts` desteklenen diller ve varsayılan dil. `messages/en.ts` ve `messages/tr.ts` arayüz metinleri |
| `public/images/` | Kapak fotoğrafları, bölge görselleri, `video.mp4` ve `videoPoster.jpg` |

## Tasarım ve geliştirme kararları

- Tek font ailesi **Urbanist**. Global palet lacivert `#171F49`, kayısı `#FA984E`, kırık beyaz `#FAF7F0`, kum taşı `#EAE0D2` ve koyu mürekkep `#292B33`.
- Köşeli butonlarda `btn`, `btn-primary` ve `btn-secondary` sınıflarını kullan. Birincil buton kayısı zemin ve lacivert yazı kullanıyor. İkon ihtiyacında mevcut `react-icons` kütüphanesini kullan.
- Kart görsellerinde doğal renkleri koru. Ana sayfa videosunda kullanıcının istediği koyu gri katman mevcut. Yeni bölümleri mobil ve masaüstünde birlikte kontrol et.
- Tüm özel animasyon stilleri `app/globals.css` içinde. Hikâye geçişleri için `story-reveal-*`, üst üste kayan kartlar için `scroll-stack*`, kaydırmayla beliren öğeler için `scroll-reveal-*` sınıflarını yeniden kullan. Hareketi azaltma davranışını koru.
- Sayfaya özel bölümleri ilgili rota altında, ortak bölümleri `components/` altında tut. Yeni bileşen dosyalarında kısa, anlaşılır ve tiresiz adlar kullan. Mevcut URL yapısını koru.
- Kullanıcı destinasyon detaylarında anlamlı uzun metin, bölgeye özgü anlatı ve görsel ile metin arasında denge istiyor. Yorumlarda kullanıcı tarafından sağlanan içerikleri kullan.
- Son sadeleştirmede yorumlar seçilen dile göre sunucuda hazırlandı. `ReviewCarousel.tsx` etkileşimi, `useCarouselEdges.ts` yorum ve tur vitrinlerindeki ortak ok durumunu yönetiyor. Arama ve menüdeki mevcut etkileşimleri koru.

## İçerik ve dil ekleme

Bölge fotoğrafını değiştirmek için dosyayı `public/images/` altına koy ve `data/tours.ts` içindeki `destinations` kaydının `image` alanını güncelle. Detay anlatısı ve açılır durak açıklamaları `data/destinations.ts` içinden geliyor. Ana sayfa seçkisi `homeTours`, tam katalog `tours` üzerinden besleniyor.

Yeni dil için `i18n/locales.ts` dosyasına dil kodu ve görünen adı, `i18n/messages/` altına arayüz metinlerini ekle. Destinasyon adları ve anlatıları, tur ve blog çevirileri ile yorumları ilgili veri dosyalarında tamamla. Tur ve blog URL adları dile göre değişir. Destinasyon detayları iki dilde aynı bölge anahtarını kullanır. Takvim dil eşlemesi `components/Home/Hero/SearchControls.tsx` içindedir.

## Çalıştırma ve doğrulama

PowerShell’de proje kökünden çalıştır.

```powershell
npm ci
npm run dev
```

- Son kontrolde TypeScript ve kullanılmayan bildirim kontrolleri geçti. Yorumların iki dilde sunucu HTML çıktısı değişiklik öncesiyle aynı çıktı. Ortak slider mantığının kenar, yeniden boyutlanma ve temizleme davranışları ayrıca sınandı.
- Daha önce Hakkımızda, destinasyon listesi ve yedi detay rotası mobil ve masaüstünde tarayıcıda doğrulandı. Mevsim kaydırması, durakların klavyeyle açılması ve ilgili sayfa bağlantıları da sınandı.
- En son çalıştırma denemesinde Next.js, Windows kullanıcı dizinindeki `lstat EPERM` hatası nedeniyle açılamadı. Son sadeleştirmenin tam sayfa görsel karşılaştırması ve üretim derlemesi doğrulanmayı bekliyor.
- Çalışma ağacında commit edilmemiş değişiklikler ve yeni görseller var. Yeni bir işten önce `git status --short` ile durumu kontrol et.
- Bazı sayfalarda `export const instant = false` mevcut. Bu ayar, bilinçli 404 davranışıyla Next.js anlık gezinme doğrulamasının önceki çakışmasını önlüyor.
