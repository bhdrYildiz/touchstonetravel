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
    image: "/images/kibris/cyprus.jpg",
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
  details?: {
    overview: string[];
    stops: { title: string; description: string }[];
    questions: { icon: "route" | "meeting" | "essentials"; title: string; description: string }[];
  };
};

export type Tour = {
  id: string;
  kind: "tour" | "activity";
  destination: keyof typeof destinations;
  gallery?: { photo: number; alt: Record<Locale, string> }[];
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
  {
    id: "perge-aspendos",
    kind: "tour",
    destination: "antalya",
    gallery: [
      { photo: 1, alt: { en: "Rocky Antalya shore beside turquoise water", tr: "Turkuaz denizin kıyısındaki Antalya kayalıkları" } },
      { photo: 3, alt: { en: "A boat off the Antalya cliffs", tr: "Antalya falezlerinin açığında bir tekne" } },
      { photo: 4, alt: { en: "A small bay below a wooded hillside", tr: "Ağaçlık yamacın eteğindeki küçük bir koy" } },
      { photo: 6, alt: { en: "A beach between the sea and a steep mountain", tr: "Denizle sarp dağın arasındaki kumsal" } },
    ],
    translations: {
      en: {
        slug: "perge-aspendos-tour",
        title: "Perge and Aspendos Tour",
        summary: "Explore two ancient cities and the Roman theatre at Aspendos.",
        itinerary: "Start in Perge and walk through the ancient city’s colonnaded streets. Continue to Aspendos to explore its Roman theatre and the remains of the surrounding city.",
        details: {
          overview: [
            "Perge and Aspendos tell two different stories about life in ancient Pamphylia. This route begins among the public spaces of Perge, then moves on to the Roman theatre at Aspendos, where the scale of the seating and stage makes it easy to picture an audience gathering.",
            "In Perge, follow the main street past the remains of shops, baths and the agora. The water channel running down the middle of the street is a detail worth slowing down for. At Aspendos, the focus shifts to the theatre itself, from the height of the stage building to the way the stone seats curve around it.",
            "This tour is a good fit if you enjoy exploring archaeological sites on foot. The two stops offer time to look closely at the architecture and see how each place served a different part of city life.",
          ],
          stops: [
            {
              title: "Perge Ancient City",
              description: "Begin on the colonnaded street and look for the channel that once carried water through its centre. The remains of the agora and Roman baths give you a sense of how daily life was organised. As you walk, notice how the broad main street connects these public spaces.",
            },
            {
              title: "Aspendos Roman Theatre",
              description: "Continue to the Roman theatre at Aspendos. Take in the stage building from below, then look up at the curved tiers of stone seating. The contrast with Perge is part of the route’s appeal: you move from the streets of a city to a building designed to bring its residents together.",
            },
          ],
          questions: [
            { icon: "route", title: "Which sites are on the route?", description: "The route takes in Perge Ancient City and the Roman theatre at Aspendos. Check the package details for admission fees, transport and any guided services before making plans." },
            { icon: "meeting", title: "Where do we meet?", description: "Confirm the meeting point and any pickup arrangements for your chosen date before setting off." },
            { icon: "essentials", title: "What should I bring?", description: "Both stops involve outdoor walking, including uneven stone surfaces. Wear comfortable walking shoes and bring water and sun protection." },
          ],
        },
      },
      tr: {
        slug: "perge-aspendos-turu",
        title: "Perge ve Aspendos Turu",
        summary: "İki antik kenti ve Aspendos’un Roma tiyatrosunu keşfedin.",
        itinerary: "Perge’den başlayıp antik kentin sütunlu caddelerinde yürüyün. Ardından Aspendos’a geçerek Roma tiyatrosunu ve çevresindeki kent kalıntılarını görün.",
        details: {
          overview: [
            "Perge ve Aspendos, antik Pamfilya’da yaşamın iki farklı yönünü gösteriyor. Rota Perge’nin kamusal alanlarında başlıyor, ardından Aspendos’un Roma tiyatrosuna uzanıyor. Tiyatronun sahnesi ve seyirci sıraları, bir zamanlar burada toplanan kalabalığı hayal etmeyi kolaylaştırıyor.",
            "Perge’de ana caddeden yürürken dükkânların, hamamların ve agoranın kalıntılarını görebilirsiniz. Caddenin ortasından geçen eski su kanalı, yakından bakmaya değer ayrıntılardan biri. Aspendos’ta ise dikkatiniz sahne binasının yüksekliğine ve onu çevreleyen taş oturma sıralarına kayıyor.",
            "Antik kentleri yürüyerek keşfetmeyi seviyorsanız bu rota size uygun. İki durakta da yapılara yakından bakabilir, her birinin kent yaşamında nasıl farklı bir rol üstlendiğini görebilirsiniz.",
          ],
          stops: [
            {
              title: "Perge Antik Kenti",
              description: "Sütunlu caddede yürümeye başlayın ve ortasından geçen eski su kanalına dikkat edin. Agora ve Roma hamamı kalıntıları, kentin günlük yaşamı hakkında fikir verir. Yürürken geniş ana caddenin bu kamusal alanları nasıl birbirine bağladığına bakın.",
            },
            {
              title: "Aspendos Roma Tiyatrosu",
              description: "Gezinin ikinci durağında Aspendos’un Roma tiyatrosuna geçin. Sahne binasını aşağıdan inceleyin ve kavis boyunca yükselen taş oturma sıralarına bakın. Perge’de gündelik hayatın geçtiği sokakları gördükten sonra burada bir kentin bir araya gelmek için nasıl bir yapı tasarladığını keşfedin.",
            },
          ],
          questions: [
            { icon: "route", title: "Rotada hangi duraklar var?", description: "Rota Perge Antik Kenti’ni ve Aspendos Roma Tiyatrosu’nu kapsıyor. Gezinizi planlamadan önce giriş ücretleri, ulaşım ve rehberlik için paket kapsamını kontrol edin." },
            { icon: "meeting", title: "Buluşma noktası nerede?", description: "Yola çıkmadan önce seçtiğiniz tarih için buluşma noktasını ve varsa transfer ayrıntılarını teyit edin." },
            { icon: "essentials", title: "Yanıma ne almalıyım?", description: "İki durakta da açık havada ve yer yer engebeli taş zeminde yürünüyor. Rahat yürüyüş ayakkabısı giyin, yanınıza su ve güneşten korunmak için gerekenleri alın." },
          ],
        },
      },
    },
  },
  {
    id: "side-manavgat",
    kind: "tour",
    destination: "antalya",
    translations: {
      en: {
        slug: "side-manavgat-waterfall-tour",
        title: "Side and Manavgat Waterfall Tour",
        summary: "Pair a walk through ancient Side with a stop at Manavgat Waterfall.",
        itinerary: "Explore the ancient streets of Side and head towards the harbour. Continue to Manavgat Waterfall for a walk and a break beside the river.",
      },
      tr: {
        slug: "side-manavgat-selalesi-turu",
        title: "Side ve Manavgat Şelalesi Turu",
        summary: "Side Antik Kenti’ndeki yürüyüşü Manavgat Şelalesi’nde bir molayla tamamlayın.",
        itinerary: "Side’nin antik sokaklarında yürüyüp limana doğru ilerleyin. Ardından Manavgat Şelalesi’ne geçerek nehir kenarında yürüyüş yapın ve manzaraya karşı mola verin.",
      },
    },
  },
  {
    id: "koprulu-canyon-rafting",
    kind: "activity",
    destination: "antalya",
    translations: {
      en: {
        slug: "koprulu-canyon-rafting",
        title: "Köprülü Canyon Rafting",
        summary: "Experience the Köprüçay River from the water on a rafting outing in Köprülü Canyon.",
        itinerary: "Head to Köprülü Canyon for a rafting outing on the Köprüçay. Ask about current river conditions and participation requirements before choosing a date.",
      },
      tr: {
        slug: "koprulu-kanyon-rafting",
        title: "Köprülü Kanyon Rafting",
        summary: "Köprülü Kanyon’da rafting yaparak Köprüçay’ı su üzerinden keşfedin.",
        itinerary: "Köprüçay’da rafting yapmak için Köprülü Kanyon’a gidin. Tarih seçmeden önce nehrin güncel koşullarını ve etkinliğe katılım şartlarını öğrenin.",
      },
    },
  },
  {
    id: "laodikeia-kaklik",
    kind: "tour",
    destination: "pamukkale",
    translations: {
      en: {
        slug: "laodikeia-kaklik-cave-tour",
        title: "Laodikeia and Kaklık Cave Tour",
        summary: "Pair the ancient streets of Laodikeia with the travertine pools inside Kaklık Cave.",
        itinerary: "Walk along Laodikeia’s colonnaded streets and explore the remains of the ancient city. Continue to Kaklık Cave to see the travertine formations and pools along the visitor walkway.",
      },
      tr: {
        slug: "laodikeia-kaklik-magarasi-turu",
        title: "Laodikeia ve Kaklık Mağarası Turu",
        summary: "Laodikeia’nın antik sokaklarını ve Kaklık Mağarası’nın traverten havuzlarını aynı rotada keşfedin.",
        itinerary: "Laodikeia’nın sütunlu caddelerinde yürüyüp antik kentin kalıntılarını inceleyin. Ardından Kaklık Mağarası’na geçerek ziyaretçi yolundan traverten oluşumlarını ve havuzları görün.",
      },
    },
  },
  {
    id: "tripolis-buldan",
    kind: "tour",
    destination: "pamukkale",
    translations: {
      en: {
        slug: "tripolis-buldan-weaving-tour",
        title: "Tripolis and Buldan Weaving Route",
        summary: "Explore the ancient city of Tripolis and Buldan’s streets and weaving shops.",
        itinerary: "Begin among the ruins of Tripolis, then continue to Buldan. Walk through the historic centre and browse local textiles in the weaving quarter.",
      },
      tr: {
        slug: "tripolis-buldan-dokuma-rotasi",
        title: "Tripolis ve Buldan Dokuma Rotası",
        summary: "Tripolis Antik Kenti’ni ve Buldan’ın dokuma çarşısını keşfedin.",
        itinerary: "Tripolis’in antik kalıntılarından başlayıp Buldan’a geçin. Tarihi merkezde yürüyün ve çarşıdaki dükkânlarda yöresel dokumaları inceleyin.",
      },
    },
  },
  {
    id: "karahayit-thermal",
    kind: "activity",
    destination: "pamukkale",
    translations: {
      en: {
        slug: "karahayit-thermal-break",
        title: "Karahayıt Thermal Break",
        summary: "Spend time around Karahayıt’s red mineral springs at an unhurried pace.",
        itinerary: "Walk around the Kırmızı Su spring and look at the colour of the mineral deposits. If you’d like to use a thermal pool, check access and facility options before your visit.",
      },
      tr: {
        slug: "karahayit-termal-molasi",
        title: "Karahayıt Termal Molası",
        summary: "Karahayıt’ın Kırmızı Su çevresini sakin bir tempoda keşfedin.",
        itinerary: "Kırmızı Su kaynağı çevresinde yürüyüp mineral birikimlerinin renklerine bakın. Termal havuza girmek isterseniz ziyaret öncesinde tesis seçeneklerini ve giriş koşullarını öğrenin.",
      },
    },
  },
  ...activities,
];

export function tourPath(tour: Tour, lang: Locale) {
  return `/${lang}/tours/${tour.translations[lang].slug}`;
}
