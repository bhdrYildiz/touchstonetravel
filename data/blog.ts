import type { Locale } from "@/i18n/locales";
import { destinations } from "./tours";

type PostTranslation = {
  slug: string;
  title: string;
  summary: string;
  paragraphs: string[];
};

export const posts: {
  image: string;
  translations: Record<Locale, PostTranslation>;
}[] = [
  {
    image: destinations.cappadocia.image,
    translations: {
      en: {
        slug: "cappadocia-first-visit",
        title: "A first visit to Cappadocia",
        summary: "Build a relaxed itinerary around Göreme, the valleys and a few well-timed stops.",
        paragraphs: [
          "Start with Göreme and leave time to walk around before heading into the valleys. A short route with room for breaks can be more rewarding than trying to see every viewpoint in one day.",
          "If you want to watch the balloons, keep an early morning open and check the conditions before setting out. Save a second morning as a backup if the view is a priority.",
        ],
      },
      tr: {
        slug: "kapadokya-ilk-gezi",
        title: "Kapadokya’ya İlk Kez Gidenler İçin",
        summary: "Göreme, vadiler ve birkaç keyifli mola etrafında sakin bir gezi planlayın.",
        paragraphs: [
          "Göreme’den başlayın ve vadilere geçmeden önce kasabada yürümeye zaman ayırın. Molalara yer bırakan kısa bir rota, bir günde tüm seyir noktalarına yetişmeye çalışmaktan daha keyifli olabilir.",
          "Balonları izlemek istiyorsanız bir sabahı erken kalkmaya ayırın ve yola çıkmadan koşulları kontrol edin. Balon manzarası önceliğinizse ikinci bir sabahı da yedek bırakın.",
        ],
      },
    },
  },
  {
    image: destinations.istanbul.image,
    translations: {
      en: {
        slug: "istanbul-on-foot",
        title: "İstanbul on foot",
        summary: "Make time for courtyards, waterfront walks and the markets of the old city.",
        paragraphs: [
          "Use Sultanahmet as a starting point. Walk through Gülhane, then continue toward Eminönü when you are ready for a change of pace.",
          "Leave room in the route for a tea break or a market stop. If you plan to enter a museum, check its opening hours before you go.",
        ],
      },
      tr: {
        slug: "istanbul-yuruyerek-kesif",
        title: "İstanbul’u Yürüyerek Keşfetmek",
        summary: "Tarihi yarımadada avlulara, sahil yürüyüşlerine ve çarşılara zaman ayırın.",
        paragraphs: [
          "Sultanahmet’i başlangıç noktası olarak seçin. Gülhane’den geçip tempo değiştirmek istediğinizde Eminönü’ne doğru yürüyün.",
          "Rotada çay molasına veya çarşı ziyaretine yer bırakın. Müzeye girmeyi düşünüyorsanız gitmeden önce ziyaret saatlerini kontrol edin.",
        ],
      },
    },
  },
  {
    image: destinations.fethiye.image,
    translations: {
      en: {
        slug: "slow-day-fethiye",
        title: "A slow day in Fethiye",
        summary: "A simple plan for enjoying the waterfront and spending time by the sea.",
        paragraphs: [
          "Begin with a walk along Fethiye’s waterfront and keep the morning flexible. Stop for breakfast near the harbour or spend a little time in the old town.",
          "Set aside the afternoon for Ölüdeniz if you want time by the water. Bring water and sun protection, and avoid packing the day with transfers between too many stops.",
        ],
      },
      tr: {
        slug: "fethiyede-sakin-bir-gun",
        title: "Fethiye’de Sakin Bir Gün",
        summary: "Sahilde yürümek ve deniz kenarında vakit geçirmek için sade bir plan.",
        paragraphs: [
          "Güne Fethiye sahilinde bir yürüyüşle başlayın. Sabahı esnek tutup liman yakınında kahvaltı edebilir veya eski şehirde vakit geçirebilirsiniz.",
          "Deniz kenarında zaman geçirmek istiyorsanız öğleden sonrayı Ölüdeniz’e ayırın. Yanınıza su ve güneşten korunmak için gerekenleri alın. Gününüzü çok fazla durakla doldurmayın.",
        ],
      },
    },
  },
  {
    image: destinations.pamukkale.image,
    translations: {
      en: {
        slug: "pamukkale-and-hierapolis-guide",
        title: "Pamukkale and Hierapolis",
        summary: "Plan time for both the white terraces and the ancient city.",
        paragraphs: [
          "Plan to see both the travertines and Hierapolis. Give yourself enough time to explore the ruins and pause at the viewpoints above the terraces.",
          "Bring shoes you can walk comfortably in and check the current visitor rules before your visit, especially if you plan to enter the terrace area.",
        ],
      },
      tr: {
        slug: "pamukkale-ve-hierapolis-rehberi",
        title: "Pamukkale ve Hierapolis Gezi Rehberi",
        summary: "Beyaz travertenlere ve antik kente ayrı ayrı zaman ayırın.",
        paragraphs: [
          "Travertenleri ve Hierapolis’i aynı gezide görmeyi planlayın. Antik kalıntıları gezmek ve travertenlerin üzerindeki seyir noktalarında durmak için yeterli zaman ayırın.",
          "Rahat yürüyüş ayakkabısı alın. Özellikle traverten alanına girmeyi planlıyorsanız ziyaretinizden önce güncel kuralları kontrol edin.",
        ],
      },
    },
  },
];
