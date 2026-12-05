import type { Locale } from "@/i18n/locales";
import { activities } from "./activities";

export const destinations = {
  cappadocia: {
    en: "Cappadocia",
    tr: "Kapadokya",
    image: "/images/kapadokya.jpg",
  },
  istanbul: {
    en: "İstanbul",
    tr: "İstanbul",
    image: "/images/istanbul.jpg",
  },
  cyprus: {
    en: "Cyprus",
    tr: "Kıbrıs",
    image: "/images/cyprus.jpg",
  },
  fethiye: {
    en: "Fethiye",
    tr: "Fethiye",
    image: "/images/fethiye.jpg",
  },
  antalya: {
    en: "Antalya",
    tr: "Antalya",
    image: "/images/antalya.jpg",
  },
  pamukkale: {
    en: "Pamukkale",
    tr: "Pamukkale",
    image: "/images/pamukkale.jpg",
  },
  izmir: { en: "İzmir", tr: "İzmir", image: "/images/izmir.jpg" },
} satisfies Record<string, Record<Locale, string> & { image: string }>;

type TourTranslation = {
  slug: string;
  title: string;
  summary: string;
  itinerary: string;
};

export type Tour = {
  id: string;
  kind: "tour" | "activity";
  destination: keyof typeof destinations;
  durationHours?: number;
  priceTry?: number;
  translations: Record<Locale, TourTranslation>;
};

export const homeTours: Tour[] = [
  {
    id: "cappadocia",
    kind: "tour",
    destination: "cappadocia",
    translations: {
      en: {
        slug: "cappadocia-valleys",
        title: "Cappadocia Valleys",
        summary: "Discover Cappadocia’s rock formations and valley trails.",
        itinerary:
          "Start in Göreme and continue to the viewpoints around Uçhisar and Pigeon Valley.",
      },
      tr: {
        slug: "kapadokya-vadileri",
        title: "Kapadokya Vadileri",
        summary:
          "Kapadokya’nın kaya oluşumlarını ve vadi patikalarını keşfedin.",
        itinerary:
          "Göreme’den başlayıp Uçhisar ve Güvercinlik Vadisi çevresindeki seyir noktalarına uğrayın.",
      },
    },
  },
  {
    id: "istanbul",
    kind: "tour",
    destination: "istanbul",
    translations: {
      en: {
        slug: "istanbul-old-city",
        title: "İstanbul Old City",
        summary:
          "Explore the squares, courtyards and markets of İstanbul’s historic centre.",
        itinerary:
          "Start in Sultanahmet, walk through Gülhane Park and finish at the Spice Bazaar.",
      },
      tr: {
        slug: "istanbul-tarihi-yarimada",
        title: "İstanbul Tarihi Yarımada",
        summary:
          "İstanbul’un tarihi merkezindeki meydanları, avluları ve çarşıları keşfedin.",
        itinerary:
          "Sultanahmet’ten başlayın, Gülhane Parkı’ndan geçip Mısır Çarşısı’nda günü tamamlayın.",
      },
    },
  },
  {
    id: "cyprus",
    kind: "tour",
    destination: "cyprus",
    translations: {
      en: {
        slug: "cyprus-kyrenia-coast",
        title: "Cyprus: Kyrenia Coast",
        summary:
          "Explore the old harbour and the hills above the northern coast.",
        itinerary:
          "Walk around Kyrenia Harbour and continue to Bellapais village.",
      },
      tr: {
        slug: "kibris-girne-kiyilari",
        title: "Kıbrıs: Girne Kıyıları",
        summary: "Eski limanı ve kuzey kıyısına bakan tepeleri keşfedin.",
        itinerary: "Girne Limanı çevresinde yürüyüp Beylerbeyi köyüne geçin.",
      },
    },
  },
  {
    id: "fethiye",
    kind: "tour",
    destination: "fethiye",
    translations: {
      en: {
        slug: "fethiye-oludeniz",
        title: "Fethiye and Ölüdeniz",
        summary:
          "Spend a day between Fethiye’s waterfront and the turquoise lagoon at Ölüdeniz.",
        itinerary:
          "Start by Fethiye’s marina and continue to the beach at Ölüdeniz.",
      },
      tr: {
        slug: "fethiye-oludeniz",
        title: "Fethiye ve Ölüdeniz",
        summary:
          "Fethiye sahiliyle Ölüdeniz’in turkuaz lagünü arasında bir gün geçirin.",
        itinerary: "Fethiye marinasından başlayıp Ölüdeniz sahiline geçin.",
      },
    },
  },
  {
    id: "antalya",
    kind: "tour",
    destination: "antalya",
    translations: {
      en: {
        slug: "antalya-old-town",
        title: "Antalya Old Town",
        summary:
          "Explore Antalya’s historic lanes and Mediterranean waterfront.",
        itinerary:
          "Enter Kaleiçi through Hadrian’s Gate and walk down to the old harbour.",
      },
      tr: {
        slug: "antalya-kaleici",
        title: "Antalya Kaleiçi",
        summary: "Antalya’nın tarihi sokaklarını ve Akdeniz kıyısını keşfedin.",
        itinerary:
          "Hadrian Kapısı’ndan Kaleiçi’ne girip eski limana doğru yürüyün.",
      },
    },
  },
  {
    id: "pamukkale",
    kind: "tour",
    destination: "pamukkale",
    translations: {
      en: {
        slug: "pamukkale-hierapolis",
        title: "Pamukkale and Hierapolis",
        summary: "See the white travertine terraces and the ruins above them.",
        itinerary:
          "Explore Hierapolis before continuing to the viewpoints overlooking the travertines.",
      },
      tr: {
        slug: "pamukkale-hierapolis",
        title: "Pamukkale ve Hierapolis",
        summary:
          "Beyaz travertenleri ve üzerlerindeki antik kent kalıntılarını görün.",
        itinerary:
          "Hierapolis’i gezdikten sonra travertenleri gören seyir noktalarına geçin.",
      },
    },
  },
  {
    id: "izmir",
    kind: "tour",
    destination: "izmir",
    translations: {
      en: {
        slug: "izmir-ephesus",
        title: "İzmir and Ephesus",
        summary: "Discover ancient Ephesus on a route through İzmir province.",
        itinerary:
          "Start in Selçuk, then follow the ancient streets of Ephesus to the Library of Celsus.",
      },
      tr: {
        slug: "izmir-efes",
        title: "İzmir ve Efes",
        summary: "İzmir’de antik Efes’e uzanan bir rotayı keşfedin.",
        itinerary:
          "Selçuk’tan başlayıp Efes’in antik sokaklarını takip ederek Celsus Kütüphanesi’ne ulaşın.",
      },
    },
  },
  {
    id: "fethiye-waterfront",
    destination: "fethiye",
    translations: {
      en: {
        slug: "fethiye-waterfront-walk",
        title: "Fethiye Waterfront Walk",
        summary: "A gentle walk along Fethiye’s harbour and seafront.",
        itinerary: "Start near the marina, follow the waterfront promenade and finish near the old town."
      },
      tr: {
        slug: "fethiye-sahil-yuruyusu",
        title: "Fethiye Sahil Yürüyüşü",
        summary: "Fethiye Limanı ve sahilinde keyifli bir yürüyüş.",
        itinerary: "Marina çevresinden başlayıp sahil yolunu izleyin, yürüyüşü eski şehir yakınında tamamlayın."
      }
    },
    kind: "activity"
  },
  {
    id: "goreme-valley-walk",
    destination: "cappadocia",
    translations: {
      en: {
        slug: "goreme-valley-walk",
        title: "Göreme Valley Walk",
        summary: "Discover rock formations and valley viewpoints around Göreme on foot.",
        itinerary: "Start near Göreme and follow valley footpaths to viewpoints over the rock formations."
      },
      tr: {
        slug: "goreme-vadi-yuruyusu",
        title: "Göreme Vadi Yürüyüşü",
        summary: "Göreme çevresindeki kaya oluşumlarını ve vadi manzaralarını yürüyerek keşfedin.",
        itinerary: "Göreme yakınından başlayıp vadi patikalarını takip ederek kaya oluşumlarına bakan seyir noktalarına ulaşın."
      }
    },
    kind: "activity"
  },
];

export const tours: Tour[] = [
  ...homeTours,
  {
    id: "historic-peninsula",
    kind: "tour",
    destination: "istanbul",
    durationHours: 6,
    priceTry: 350,
    translations: {
      en: { slug: "historic-peninsula-tour", title: "Historic Peninsula Tour", summary: "Explore İstanbul’s historic peninsula and Sultanahmet.", itinerary: "Begin in Sultanahmet and explore the historic squares and landmarks of the peninsula." },
      tr: { slug: "tarihi-yarimada-turu", title: "Yarımada Turu", summary: "İstanbul’un tarihi yarımadasını ve Sultanahmet’i keşfedin.", itinerary: "Sultanahmet’ten başlayıp yarımadanın tarihi meydanlarını ve önemli yapılarını keşfedin." },
    },
  },
  {
    id: "bosphorus",
    kind: "tour",
    destination: "istanbul",
    durationHours: 6,
    priceTry: 350,
    translations: {
      en: { slug: "bosphorus-cruise", title: "Bosphorus Cruise", summary: "See the city from the water on a Bosphorus boat trip.", itinerary: "Cruise along the Bosphorus and take in İstanbul’s waterfront landmarks." },
      tr: { slug: "bogaz-turu", title: "Boğaz Turu", summary: "Bir tekne gezisiyle İstanbul’u Boğaz’dan görün.", itinerary: "Boğaz boyunca ilerleyip İstanbul’un kıyıdaki tarihi yapılarını seyredin." },
    },
  },
  {
    id: "museum",
    kind: "tour",
    destination: "istanbul",
    durationHours: 6,
    priceTry: 350,
    translations: {
      en: { slug: "istanbul-museum-tour", title: "İstanbul Museum Tour", summary: "Discover İstanbul’s history through its museums.", itinerary: "Explore museum collections and historic sites in the old city." },
      tr: { slug: "istanbul-muze-turu", title: "Müze Turu", summary: "İstanbul’un geçmişini müzeleri üzerinden keşfedin.", itinerary: "Eski şehrin müze koleksiyonlarını ve tarihi duraklarını keşfedin." },
    },
  },
  {
    id: "islands",
    kind: "tour",
    destination: "istanbul",
    durationHours: 6,
    priceTry: 350,
    translations: {
      en: { slug: "princes-islands-tour", title: "Princes’ Islands Tour", summary: "Take a day trip to the Princes’ Islands.", itinerary: "Cross to the islands and explore their streets and waterfront on foot." },
      tr: { slug: "adalar-turu", title: "Adalar Turu", summary: "Adalar’a günübirlik bir geziye katılın.", itinerary: "Adalar’a geçip sokakları ve sahili yürüyerek keşfedin." },
    },
  },
  {
    id: "nature",
    kind: "tour",
    destination: "istanbul",
    durationHours: 6,
    priceTry: 450,
    translations: {
      en: { slug: "istanbul-nature-tour", title: "İstanbul Nature Tour", summary: "Spend time outdoors away from İstanbul’s busy centre.", itinerary: "Explore outdoor stops and take breaks along the route." },
      tr: { slug: "istanbul-doga-turu", title: "Doğa Turu", summary: "İstanbul’un hareketli merkezinden uzaklaşıp doğada vakit geçirin.", itinerary: "Rota boyunca doğa duraklarını keşfedip molalar verin." },
    },
  },
  {
    id: "flying-dress",
    kind: "tour",
    destination: "istanbul",
    durationHours: 6,
    priceTry: 450,
    translations: {
      en: { slug: "istanbul-flying-dress", title: "İstanbul Flying Dress Experience", summary: "A flying-dress photography experience in İstanbul.", itinerary: "Meet for the shoot, choose the setting and pose for photographs." },
      tr: { slug: "istanbul-ucan-elbise", title: "Uçan Elbise Turu", summary: "İstanbul’da uçan elbiseyle fotoğraf çekimi deneyimi.", itinerary: "Çekim için buluşun, mekânı belirleyip fotoğraf çekimine katılın." },
    },
  },
  {
    id: "green-tour",
    kind: "tour",
    destination: "cappadocia",
    durationHours: 6,
    priceTry: 400,
    translations: {
      en: { slug: "cappadocia-green-tour", title: "Cappadocia Green Tour", summary: "Discover Cappadocia’s valleys and landscapes on a regional tour.", itinerary: "Explore the region’s landscapes and stop at valley viewpoints." },
      tr: { slug: "kapadokya-yesil-tur", title: "Kapadokya Yeşil Tur", summary: "Kapadokya’nın vadilerini ve doğal manzaralarını bölge turuyla keşfedin.", itinerary: "Bölgenin doğal güzelliklerini ve vadilere bakan seyir noktalarını gezin." },
    },
  },
  ...activities,
];

export function tourPath(tour: Tour, lang: Locale) {
  return `/${lang}/tours/${tour.translations[lang].slug}`;
}
