import type { Tour } from "./tours";

export const activities: Tour[] = [
  {
    id: "balloon",
    kind: "activity",
    destination: "cappadocia",
    durationHours: 1,
    priceTry: 4500,
    translations: {
      en: { slug: "cappadocia-balloon-flight", title: "Cappadocia Balloon Flight", summary: "See Cappadocia’s valleys from a hot air balloon.", itinerary: "Meet at the launch area for a briefing. The flight depends on weather conditions." },
      tr: { slug: "kapadokya-balon-turu", title: "Kapadokya Balon Turu", summary: "Kapadokya vadilerini sıcak hava balonundan görün.", itinerary: "Kalkış alanında bilgilendirmeye katılın. Uçuş hava koşullarına bağlıdır." },
    },
  },
  {
    id: "atv",
    kind: "activity",
    destination: "cappadocia",
    durationHours: 2,
    priceTry: 1000,
    translations: {
      en: { slug: "cappadocia-atv", title: "Cappadocia ATV Tour", summary: "Ride through Cappadocia’s valley trails on an ATV.", itinerary: "Start with a briefing, then follow the route through the valleys." },
      tr: { slug: "kapadokya-atv-turu", title: "Kapadokya ATV Turu", summary: "Kapadokya’nın vadi patikalarını ATV ile keşfedin.", itinerary: "Bilgilendirmenin ardından vadilerden geçen rotayı takip edin." },
    },
  },
  {
    id: "turkish-night",
    kind: "activity",
    destination: "cappadocia",
    durationHours: 3,
    priceTry: 1250,
    translations: {
      en: { slug: "cappadocia-turkish-night", title: "Cappadocia Turkish Night", summary: "Spend an evening with traditional music and dance.", itinerary: "Head to the venue and watch the evening performances." },
      tr: { slug: "kapadokya-turk-gecesi", title: "Kapadokya Türk Gecesi", summary: "Geleneksel müzik ve dans eşliğinde bir akşam geçirin.", itinerary: "Etkinlik alanına gidip akşam gösterilerini izleyin." },
    },
  },
  {
    id: "region-one",
    kind: "activity",
    destination: "cappadocia",
    durationHours: 1,
    priceTry: 1500,
    translations: {
      en: { slug: "cappadocia-regional-tour-one", title: "Cappadocia Regional Tour 1", summary: "A short introduction to the scenery around Cappadocia.", itinerary: "Visit the viewpoints and stops on the first regional route." },
      tr: { slug: "kapadokya-bolge-turu-1", title: "Kapadokya Bölge Turu 1", summary: "Kapadokya çevresindeki manzaralara kısa bir giriş.", itinerary: "İlk bölge rotasının seyir noktalarını ve duraklarını ziyaret edin." },
    },
  },
  {
    id: "region-two",
    kind: "activity",
    destination: "cappadocia",
    durationHours: 2,
    priceTry: 2500,
    translations: {
      en: { slug: "cappadocia-regional-tour-two", title: "Cappadocia Regional Tour 2", summary: "A second regional route through Cappadocia.", itinerary: "Follow the second route through the region’s valley and scenic stops." },
      tr: { slug: "kapadokya-bolge-turu-2", title: "Kapadokya Bölge Turu 2", summary: "Kapadokya’da farklı bir bölge rotasını keşfedin.", itinerary: "Vadi ve manzara duraklarından geçen ikinci rotayı takip edin." },
    },
  },
  {
    id: "jeep",
    kind: "activity",
    destination: "cappadocia",
    durationHours: 3,
    priceTry: 3500,
    translations: {
      en: { slug: "cappadocia-jeep-safari", title: "Cappadocia Jeep Safari", summary: "Explore Cappadocia’s landscapes by jeep.", itinerary: "Travel between overlooks and stop to take in the views." },
      tr: { slug: "kapadokya-jeep-safari", title: "Kapadokya Jeep Safari", summary: "Kapadokya’nın doğal manzaralarını arazi aracıyla keşfedin.", itinerary: "Seyir noktaları arasında ilerleyip manzara molaları verin." },
    },
  },
  {
    id: "fethiye-paragliding",
    kind: "activity",
    destination: "fethiye",
    durationHours: 3,
    priceTry: 3500,
    translations: {
      en: { slug: "fethiye-paragliding", title: "Fethiye Paragliding", summary: "See the Fethiye coastline from above.", itinerary: "Meet the activity team for a briefing. The flight depends on conditions." },
      tr: { slug: "fethiye-yamac-parasutu", title: "Fethiye Yamaç Paraşütü", summary: "Fethiye kıyılarını gökyüzünden görün.", itinerary: "Etkinlik ekibinden bilgi alın. Uçuş koşullara bağlıdır." },
    },
  },
  {
    id: "fethiye-diving",
    kind: "activity",
    destination: "fethiye",
    durationHours: 3,
    priceTry: 3500,
    translations: {
      en: { slug: "fethiye-scuba-diving", title: "Fethiye Scuba Diving", summary: "Discover the underwater scenery off the Fethiye coast.", itinerary: "Meet the diving team for a briefing before the guided activity." },
      tr: { slug: "fethiye-sualti-dalisi", title: "Fethiye Sualtı Dalışı", summary: "Fethiye kıyılarındaki sualtı manzaralarını keşfedin.", itinerary: "Rehber eşliğindeki aktivite öncesinde dalış ekibinden bilgi alın." },
    },
  },
  {
    id: "lycian-way",
    kind: "activity",
    destination: "fethiye",
    durationHours: 3,
    priceTry: 2000,
    translations: {
      en: { slug: "fethiye-lycian-way", title: "Fethiye Lycian Way Walk", summary: "Walk a section of the Lycian Way near Fethiye.", itinerary: "Follow the coastal trail and pause at viewpoints along the way." },
      tr: { slug: "fethiye-likya-yolu", title: "Fethiye Likya Yolu Yürüyüşü", summary: "Likya Yolu’nun Fethiye yakınlarındaki bir bölümünde yürüyün.", itinerary: "Kıyı patikasını izleyip güzergâhtaki seyir noktalarında mola verin." },
    },
  },
  {
    id: "fethiye-boat",
    kind: "activity",
    destination: "fethiye",
    durationHours: 3,
    priceTry: 1500,
    translations: {
      en: { slug: "fethiye-day-boat-trip", title: "Fethiye Day Boat Trip", summary: "Explore the Fethiye coastline from the water.", itinerary: "Board in Fethiye and follow the day’s coastal route." },
      tr: { slug: "fethiye-gunubirlik-tekne-turu", title: "Fethiye Günübirlik Tekne Turu", summary: "Fethiye kıyılarını denizden keşfedin.", itinerary: "Fethiye’de tekneye binip günün kıyı rotasını izleyin." },
    },
  },
  {
    id: "dolmabahce",
    kind: "activity",
    destination: "istanbul",
    durationHours: 3,
    priceTry: 1500,
    translations: {
      en: { slug: "dolmabahce-palace-visit", title: "Dolmabahçe Palace Visit", summary: "Visit Dolmabahçe Palace on the Bosphorus.", itinerary: "Explore the palace and its waterfront setting." },
      tr: { slug: "dolmabahce-sarayi", title: "Dolmabahçe Sarayı Ziyareti", summary: "Boğaz kıyısındaki Dolmabahçe Sarayı’nı ziyaret edin.", itinerary: "Sarayı ve Boğaz kıyısındaki konumunu keşfedin." },
    },
  },
  {
    id: "hammam",
    kind: "activity",
    destination: "istanbul",
    durationHours: 3,
    priceTry: 3500,
    translations: {
      en: { slug: "istanbul-turkish-bath", title: "İstanbul Turkish Bath", summary: "Experience a traditional Turkish bath in İstanbul.", itinerary: "Arrive at the hammam for your scheduled visit." },
      tr: { slug: "istanbul-turk-hamami", title: "İstanbul Türk Hamamı", summary: "İstanbul’da geleneksel hamam deneyimi yaşayın.", itinerary: "Planlanan ziyaret saatinde hamama gidin." },
    },
  },
  {
    id: "cyprus-paragliding",
    kind: "activity",
    destination: "cyprus",
    durationHours: 3,
    priceTry: 2500,
    translations: {
      en: { slug: "cyprus-paragliding", title: "Cyprus Paragliding", summary: "Take in the Cyprus coastline from above.", itinerary: "Meet the activity team. The flight depends on conditions." },
      tr: { slug: "kibris-yamac-parasutu", title: "Kıbrıs Yamaç Paraşütü", summary: "Kıbrıs kıyılarını gökyüzünden seyredin.", itinerary: "Etkinlik ekibiyle buluşun. Uçuş koşullara bağlıdır." },
    },
  },
  {
    id: "cyprus-boat",
    kind: "activity",
    destination: "cyprus",
    durationHours: 3,
    priceTry: 2500,
    translations: {
      en: { slug: "cyprus-boat-trip", title: "Cyprus Boat Trip", summary: "See the coast of Cyprus on a boat outing.", itinerary: "Board the boat and follow the day’s coastal itinerary." },
      tr: { slug: "kibris-tekne-turu", title: "Kıbrıs Tekne Turu", summary: "Kıbrıs kıyılarını bir tekne gezisinde görün.", itinerary: "Tekneye binip günün kıyı güzergâhını takip edin." },
    },
  },
  {
    id: "cyprus-diving",
    kind: "activity",
    destination: "cyprus",
    durationHours: 3,
    priceTry: 4500,
    translations: {
      en: { slug: "cyprus-scuba-diving", title: "Cyprus Scuba Diving", summary: "Explore the waters off Cyprus on a diving outing.", itinerary: "Meet the diving team for a briefing before entering the water." },
      tr: { slug: "kibris-sualti-dalisi", title: "Kıbrıs Sualtı Dalışı", summary: "Kıbrıs açıklarını bir dalış deneyimiyle keşfedin.", itinerary: "Suya girmeden önce dalış ekibinden bilgi alın." },
    },
  },
];
