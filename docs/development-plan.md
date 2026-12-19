# Touchstone Travel geliştirme planı

## 1. Müşteri sitesi

Önce mevcut çok dilli sitede ana sayfa, tur kataloğu ve tur detay sayfasını birlikte geliştir. İlk arayüz çalışmasında navigasyonu, tur keşfini, görsel hiyerarşiyi, arama ve filtreleri, tur bilgilerini ve rezervasyona geçişi incele.

- Mobil ve masaüstünde ana sayfadan tur detayına giden akış anlaşılır olmalı.
- Altı dilde mevcut rotalar ve dil geçişleri çalışmalı.
- Tasarım kararları mevcut marka, içerik ve fotoğraflarla birlikte gözden geçirilmeli.
- Mevcut statik katalogda görünen fiyat ve tarihler canlı müsaitlik gibi sunulmamalı.

## 2. Yönetim paneli ve doğrudan rezervasyon

Tur ve site içeriği yönetimi, seans, fiyat, ortak kontenjan, web ve manuel rezervasyonlar, ödeme ve operasyon takvimi. Önce bir örnek turu yayınlamadan rezervasyona kadar uçtan uca doğrula. Tahsilat, iade ve satış raporlarını bu aşamada ele al.

## 3. Satış kanalları

İlk pilotu erişimi doğrulanmış bir kanalda tek turla yap. GetYourGuide ve Klook için tedarikçi bağlantısını ve hesap kapsamını doğrula. FindGuide'ı iş ortağı erişimi doğrulanırsa değerlendir. Bağlantı kapsamına göre rezervasyonları ve iptalleri al, kontenjanı ve desteklenen fiyatları senkronize et.

## Codex oturumları

PM oturumu kapsamı ve kabul kriterlerini yönetir. İlk uygulama işi ayrı arayüz worktree'sinde yürür. İlk aşamada agency_pm, agency_frontend ve agency_qa rolleri kullanılır. agency_reservations ile agency_channels ilgili aşamalar başladığında kullanılır.
