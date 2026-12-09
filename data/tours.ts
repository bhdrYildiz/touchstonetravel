import type { Locale } from "@/i18n/locales";
import { activities } from "./activities";

export const destinations = {
  cappadocia: {
    en: "Cappadocia",
    tr: "Kapadokya",
    es: "Capadocia",
    fr: "Cappadoce",
    ru: "Каппадокия",
    de: "Kappadokien",
    image: "/images/kapadokya.jpg",
  },
  istanbul: {
    en: "İstanbul",
    tr: "İstanbul",
    es: "Estambul",
    fr: "Istanbul",
    ru: "Стамбул",
    de: "Istanbul",
    image: "/images/istanbul.jpg",
  },
  cyprus: {
    en: "Cyprus",
    tr: "Kıbrıs",
    es: "Chipre",
    fr: "Chypre",
    ru: "Кипр",
    de: "Zypern",
    image: "/images/kibris/cyprus.jpg",
  },
  fethiye: {
    en: "Fethiye",
    tr: "Fethiye",
    es: "Fethiye",
    fr: "Fethiye",
    ru: "Фетхие",
    de: "Fethiye",
    image: "/images/fethiye.jpg",
  },
  antalya: {
    en: "Antalya",
    tr: "Antalya",
    es: "Antalya",
    fr: "Antalya",
    ru: "Анталья",
    de: "Antalya",
    image: "/images/antalya.jpg",
  },
  pamukkale: {
    en: "Pamukkale",
    tr: "Pamukkale",
    es: "Pamukkale",
    fr: "Pamukkale",
    ru: "Памуккале",
    de: "Pamukkale",
    image: "/images/pamukkale.jpg",
  },
  izmir: { en: "İzmir", tr: "İzmir", es: "Esmirna", fr: "Izmir", ru: "Измир", de: "Izmir", image: "/images/izmir.jpg" },
} satisfies Record<string, Record<Locale, string> & { image: string }>;

type TourTranslation = {
  slug: string;
  title: string;
  summary: string;
  itinerary: string;
  details?: {
    overview: string[];
    stops: { title: string; description: string; mapQuery?: string }[];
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
      de: {
        slug: "taeler-kappadokiens",
        title: "Täler Kappadokiens",
        summary: "Entdecken Sie die Felsformationen und Talwege Kappadokiens.",
        itinerary: "Starten Sie in Göreme und gehen Sie weiter zu den Aussichtspunkten rund um Uçhisar und das Taubental."
      },
      ru: {
        slug: "doliny-kappadokii",
        title: "Долины Каппадокии",
        summary: "Откройте скальные образования и тропы в долинах Каппадокии.",
        itinerary: "Начните в Гёреме и продолжите к смотровым площадкам Учхисара и Голубиной долины."
      },
      fr: {
        slug: "vallees-de-cappadoce",
        title: "Vallées de Cappadoce",
        summary: "Découvrez les formations rocheuses et les sentiers des vallées de Cappadoce.",
        itinerary: "Partez de Göreme et rejoignez les points de vue autour d’Uçhisar et de la vallée des Pigeons."
      },
      es: {
        slug: "valles-de-capadocia",
        title: "Valles de Capadocia",
        summary: "Descubre las formaciones rocosas y los senderos de Capadocia.",
        itinerary: "Empieza en Göreme y continúa hacia los miradores de Uçhisar y del Valle de las Palomas.",
      },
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
      de: {
        slug: "altstadt-istanbul",
        title: "Istanbuls Altstadt",
        summary: "Entdecken Sie Plätze, Innenhöfe und Märkte im historischen Zentrum Istanbuls.",
        itinerary: "Beginnen Sie in Sultanahmet, durchqueren Sie den Gülhane-Park und beschließen Sie den Ausflug am Gewürzbasar."
      },
      ru: {
        slug: "staryy-stambul",
        title: "Старый Стамбул",
        summary: "Посмотрите площади, дворы и рынки исторического центра Стамбула.",
        itinerary: "Начните в Султанахмете, пройдите через парк Гюльхане и завершите прогулку на Египетском базаре."
      },
      fr: {
        slug: "vieille-ville-istanbul",
        title: "Vieille ville d’Istanbul",
        summary: "Explorez les places, les cours et les marchés du centre historique d’Istanbul.",
        itinerary: "Commencez à Sultanahmet, traversez le parc de Gülhane et terminez au Bazar aux épices."
      },
      es: {
        slug: "casco-historico-de-estambul",
        title: "Casco histórico de Estambul",
        summary: "Pasea por las plazas y calles de la península histórica.",
        itinerary: "Empieza en Sultanahmet, atraviesa el parque de Gülhane y termina en el Bazar de las Especias.",
      },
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
      de: {
        slug: "kueste-von-kyrenia",
        title: "Zypern: Küste von Kyrenia",
        summary: "Entdecken Sie den alten Hafen und die Hügel oberhalb der Nordküste.",
        itinerary: "Spazieren Sie um den Hafen von Kyrenia und besuchen Sie anschließend das Dorf Bellapais."
      },
      ru: {
        slug: "poberezhe-kirenii",
        title: "Кипр: побережье Кирении",
        summary: "Исследуйте старую гавань и холмы над северным побережьем.",
        itinerary: "Прогуляйтесь по гавани Кирении и продолжите поездку в деревню Беллапаис."
      },
      fr: {
        slug: "cote-de-kyrenia",
        title: "Chypre : côte de Kyrenia",
        summary: "Découvrez le vieux port et les collines du nord de l’île.",
        itinerary: "Promenez-vous autour du port de Kyrenia, puis continuez jusqu’au village de Bellapais."
      },
      es: {
        slug: "costa-de-kirenia",
        title: "Costa de Kirenia",
        summary: "Descubre el puerto de Kirenia y la costa de Chipre.",
        itinerary: "Pasea por el puerto de Kirenia y continúa hacia el pueblo de Bellapais.",
      },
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
      de: {
        slug: "fethiye-und-oludeniz",
        title: "Fethiye und Ölüdeniz",
        summary: "Verbringen Sie einen Tag zwischen der Uferpromenade von Fethiye und der türkisblauen Lagune von Ölüdeniz.",
        itinerary: "Starten Sie an der Marina von Fethiye und fahren Sie weiter zum Strand von Ölüdeniz."
      },
      ru: {
        slug: "fethie-i-olyudeniz",
        title: "Фетхие и Олюдениз",
        summary: "Проведите день между набережной Фетхие и бирюзовой лагуной Олюдениза.",
        itinerary: "Начните у пристани Фетхие, а затем отправляйтесь на пляж Олюдениза."
      },
      fr: {
        slug: "fethiye-et-oludeniz",
        title: "Fethiye et Ölüdeniz",
        summary: "Passez une journée entre le front de mer de Fethiye et le lagon turquoise d’Ölüdeniz.",
        itinerary: "Partez de la marina de Fethiye, puis rejoignez la plage d’Ölüdeniz."
      },
      es: {
        slug: "fethiye-y-oludeniz",
        title: "Fethiye y Ölüdeniz",
        summary: "Combina un paseo por Fethiye con tiempo junto al mar en Ölüdeniz.",
        itinerary: "Empieza junto al puerto deportivo de Fethiye y continúa hasta la playa de Ölüdeniz.",
      },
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
      de: {
        slug: "altstadt-antalya",
        title: "Altstadt von Antalya",
        summary: "Entdecken Sie die historischen Gassen Antalyas und die Mittelmeerküste.",
        itinerary: "Betreten Sie Kaleiçi durch das Hadrianstor und gehen Sie zum alten Hafen hinunter."
      },
      ru: {
        slug: "staryy-gorod-antalii",
        title: "Старый город Антальи",
        summary: "Откройте исторические улочки Антальи и средиземноморское побережье.",
        itinerary: "Войдите в Калеичи через ворота Адриана и спуститесь пешком к старому порту."
      },
      fr: {
        slug: "vieille-ville-antalya",
        title: "Vieille ville d’Antalya",
        summary: "Parcourez les ruelles historiques d’Antalya et le littoral méditerranéen.",
        itinerary: "Entrez dans Kaleiçi par la porte d’Hadrien et descendez à pied jusqu’au vieux port."
      },
      es: {
        slug: "casco-antiguo-de-antalya",
        title: "Casco antiguo de Antalya",
        summary: "Explora las calles históricas de Antalya y su litoral mediterráneo.",
        itinerary: "Entra en Kaleiçi por la Puerta de Adriano y baja a pie hasta el puerto antiguo.",
      },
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
      de: {
        slug: "pamukkale-und-hierapolis",
        title: "Pamukkale und Hierapolis",
        summary: "Sehen Sie die weißen Kalksinterterrassen und die Ruinen oberhalb der Hänge.",
        itinerary: "Erkunden Sie Hierapolis und gehen Sie anschließend zu den Aussichtspunkten über den Terrassen."
      },
      ru: {
        slug: "pamukkale-i-ierapolis",
        title: "Памуккале и Иераполис",
        summary: "Посмотрите белые травертиновые террасы и руины над ними.",
        itinerary: "Осмотрите Иераполис, затем пройдите к смотровым площадкам над травертинами."
      },
      fr: {
        slug: "pamukkale-et-hierapolis",
        title: "Pamukkale et Hiérapolis",
        summary: "Découvrez les terrasses blanches de travertin et les ruines qui les surplombent.",
        itinerary: "Explorez Hiérapolis, puis rejoignez les belvédères qui donnent sur les terrasses."
      },
      es: {
        slug: "pamukkale-e-hierapolis",
        title: "Pamukkale e Hierápolis",
        summary: "Descubre las terrazas blancas de Pamukkale y la antigua ciudad de Hierápolis.",
        itinerary: "Explora Hierápolis y continúa hacia los miradores que dominan las terrazas de travertino.",
      },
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
      de: {
        slug: "izmir-und-ephesos",
        title: "Izmir und Ephesos",
        summary: "Entdecken Sie das antike Ephesos auf einem Ausflug in der Region Izmir.",
        itinerary: "Beginnen Sie in Selçuk und folgen Sie den antiken Straßen von Ephesos bis zur Celsus-Bibliothek."
      },
      ru: {
        slug: "izmir-i-efes",
        title: "Измир и Эфес",
        summary: "Познакомьтесь с древним Эфесом на маршруте по региону Измира.",
        itinerary: "Начните в Сельчуке и пройдите по древним улицам Эфеса до библиотеки Цельса."
      },
      fr: {
        slug: "izmir-et-ephese",
        title: "Izmir et Éphèse",
        summary: "Découvrez l’ancienne Éphèse lors d’une excursion dans la région d’Izmir.",
        itinerary: "Partez de Selçuk et suivez les rues antiques d’Éphèse jusqu’à la bibliothèque de Celsus."
      },
      es: {
        slug: "esmirna-y-efeso",
        title: "Esmirna y Éfeso",
        summary: "Explora el patrimonio de Esmirna y la antigua ciudad de Éfeso.",
        itinerary: "Empieza en Selçuk y sigue las calles antiguas de Éfeso hasta la Biblioteca de Celso.",
      },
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
      de: {
        slug: "uferspaziergang-fethiye",
        title: "Uferspaziergang in Fethiye",
        summary: "Erkunden Sie das Ufer von Fethiye zu Fuß.",
        itinerary: "Starten Sie nahe der Marina, folgen Sie der Uferpromenade und beenden Sie den Spaziergang nahe der Altstadt."
      },
      ru: {
        slug: "progulka-po-naberezhnoy-fethie",
        title: "Прогулка по набережной Фетхие",
        summary: "Пройдите пешком вдоль побережья Фетхие.",
        itinerary: "Начните у пристани, пройдите вдоль воды и закончите прогулку рядом со старым городом."
      },
      fr: {
        slug: "promenade-front-de-mer-fethiye",
        title: "Promenade sur le front de mer de Fethiye",
        summary: "Découvrez le littoral de Fethiye à pied.",
        itinerary: "Commencez près de la marina, suivez la promenade au bord de l’eau et terminez près de la vieille ville."
      },
      es: {
        slug: "paseo-maritimo-de-fethiye",
        title: "Paseo marítimo de Fethiye",
        summary: "Explora la costa urbana de Fethiye a pie.",
        itinerary: "Empieza cerca del puerto deportivo, recorre el paseo marítimo y termina cerca del casco antiguo.",
      },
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
      de: {
        slug: "talwanderung-goereme",
        title: "Talwanderung bei Göreme",
        summary: "Entdecken Sie zu Fuß die Felsformationen und die Landschaft der Täler bei Göreme.",
        itinerary: "Starten Sie in der Nähe von Göreme und folgen Sie den Talwegen zu Aussichtspunkten über den Felsformationen."
      },
      ru: {
        slug: "progulka-po-dolinam-gereme",
        title: "Прогулка по долинам Гёреме",
        summary: "Посмотрите скальные образования и пейзажи долин пешком.",
        itinerary: "Начните рядом с Гёреме и следуйте по тропам до смотровых площадок над долинами."
      },
      fr: {
        slug: "randonnee-vallees-de-goreme",
        title: "Randonnée dans les vallées de Göreme",
        summary: "Découvrez les formations rocheuses et les paysages des vallées à pied.",
        itinerary: "Partez des environs de Göreme et suivez les sentiers jusqu’aux points de vue sur les formations rocheuses."
      },
      es: {
        slug: "senderismo-por-los-valles-de-goreme",
        title: "Senderismo por los valles de Göreme",
        summary: "Descubre a pie las formaciones rocosas y las vistas de los valles de Göreme.",
        itinerary: "Sal desde los alrededores de Göreme y sigue los senderos hasta los miradores del valle.",
      },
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
      de: {
        slug: "tour-historische-halbinsel-istanbul",
        title: "Tour auf der historischen Halbinsel",
        summary: "Entdecken Sie Istanbuls historische Halbinsel und das Viertel Sultanahmet.",
        itinerary: "Beginnen Sie in Sultanahmet und erkunden Sie die historischen Plätze und Sehenswürdigkeiten der Halbinsel."
      },
      ru: {
        slug: "ekskursiya-po-istoricheskomu-poluostrovu",
        title: "Экскурсия по историческому полуострову",
        summary: "Откройте исторический полуостров Стамбула и район Султанахмет.",
        itinerary: "Начните в Султанахмете и пройдите по историческим площадям и достопримечательностям полуострова."
      },
      fr: {
        slug: "excursion-peninsule-historique-istanbul",
        title: "Excursion dans la péninsule historique",
        summary: "Explorez la péninsule historique d’Istanbul et le quartier de Sultanahmet.",
        itinerary: "Partez de Sultanahmet et découvrez les places et les monuments de la péninsule."
      },
      es: {
        slug: "excursion-peninsula-historica",
        title: "Excursión por la península histórica",
        summary: "Explora la península histórica de Estambul y el barrio de Sultanahmet.",
        itinerary: "Empieza en Sultanahmet y recorre las plazas históricas y los monumentos de la península.",
      },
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
      de: {
        slug: "bootsfahrt-auf-dem-bosporus",
        title: "Bootsfahrt auf dem Bosporus",
        summary: "Sehen Sie Istanbul bei einer Bootsfahrt vom Wasser aus.",
        itinerary: "Fahren Sie über den Bosporus und betrachten Sie die Gebäude und Sehenswürdigkeiten an den Ufern."
      },
      ru: {
        slug: "kruiz-po-bosforu",
        title: "Круиз по Босфору",
        summary: "Посмотрите на Стамбул с воды во время прогулки на лодке.",
        itinerary: "Проплывите по Босфору и посмотрите на достопримечательности вдоль его берегов."
      },
      fr: {
        slug: "croisiere-sur-le-bosphore",
        title: "Croisière sur le Bosphore",
        summary: "Découvrez Istanbul depuis l’eau lors d’une sortie en bateau.",
        itinerary: "Naviguez sur le Bosphore et admirez les monuments qui bordent ses rives."
      },
      es: {
        slug: "crucero-por-el-bosforo",
        title: "Crucero por el Bósforo",
        summary: "Contempla Estambul desde el agua en un paseo en barco.",
        itinerary: "Navega por el Bósforo y observa los edificios y monumentos que bordean sus orillas.",
      },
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
      de: {
        slug: "museumstour-istanbul",
        title: "Museumstour in Istanbul",
        summary: "Lernen Sie Istanbuls Geschichte in seinen Museen kennen.",
        itinerary: "Entdecken Sie Museumssammlungen und historische Orte in der Altstadt."
      },
      ru: {
        slug: "muzei-stambula",
        title: "Экскурсия по музеям Стамбула",
        summary: "Познакомьтесь с историей Стамбула через его музеи.",
        itinerary: "Посмотрите музейные коллекции и исторические места старого города."
      },
      fr: {
        slug: "visite-musees-istanbul",
        title: "Visite des musées d’Istanbul",
        summary: "Découvrez l’histoire d’Istanbul à travers ses musées.",
        itinerary: "Découvrez les collections des musées et les sites historiques de la vieille ville."
      },
      es: {
        slug: "excursion-museos-de-estambul",
        title: "Excursión por los museos de Estambul",
        summary: "Conoce la historia de Estambul a través de sus museos.",
        itinerary: "Explora colecciones de museos y lugares históricos en el casco antiguo.",
      },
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
      de: {
        slug: "ausflug-prinzeninseln",
        title: "Ausflug zu den Prinzeninseln",
        summary: "Entdecken Sie die Prinzeninseln bei einem Tagesausflug.",
        itinerary: "Setzen Sie auf die Inseln über und erkunden Sie ihre Straßen und das Ufer zu Fuß."
      },
      ru: {
        slug: "ekskursiya-na-printsevy-ostrova",
        title: "Экскурсия на Принцевы острова",
        summary: "Выделите день на знакомство с Принцевыми островами.",
        itinerary: "Переправьтесь на острова и пройдитесь по их улицам и набережным."
      },
      fr: {
        slug: "excursion-iles-des-princes",
        title: "Excursion aux îles des Princes",
        summary: "Partez à la journée découvrir les îles des Princes.",
        itinerary: "Traversez jusqu’aux îles et parcourez leurs rues et le littoral à pied."
      },
      es: {
        slug: "excursion-islas-de-los-principes",
        title: "Excursión a las Islas de los Príncipes",
        summary: "Dedica un día a descubrir las Islas de los Príncipes.",
        itinerary: "Cruza a las islas y recorre a pie sus calles y paseos junto al mar.",
      },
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
      de: {
        slug: "naturausflug-istanbul",
        title: "Naturausflug bei Istanbul",
        summary: "Verbringen Sie Zeit im Freien abseits des belebten Istanbuler Zentrums.",
        itinerary: "Besuchen Sie natürliche Schauplätze und machen Sie unterwegs Pausen."
      },
      ru: {
        slug: "priroda-v-okrestnostyah-stambula",
        title: "Поездка на природу в окрестностях Стамбула",
        summary: "Проведите время на свежем воздухе вдали от оживлённого центра.",
        itinerary: "Посетите природные места и делайте остановки для отдыха по пути."
      },
      fr: {
        slug: "excursion-nature-istanbul",
        title: "Excursion nature à Istanbul",
        summary: "Passez du temps en plein air, loin de l’animation du centre d’Istanbul.",
        itinerary: "Découvrez des espaces naturels et prévoyez des pauses le long du parcours."
      },
      es: {
        slug: "excursion-naturaleza-estambul",
        title: "Excursión de naturaleza en Estambul",
        summary: "Pasa tiempo al aire libre lejos del bullicio del centro de Estambul.",
        itinerary: "Visita espacios naturales y haz pausas a lo largo de la ruta.",
      },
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
      de: {
        slug: "fotoshooting-fliegendes-kleid-istanbul",
        title: "Fotoshooting im fliegenden Kleid in Istanbul",
        summary: "Ein Fotoshooting in Istanbul in einem Kleid mit langer, fließender Schleppe.",
        itinerary: "Treffen Sie sich zur Aufnahme, wählen Sie die Kulisse und posieren Sie für die Fotos."
      },
      ru: {
        slug: "fotosessiya-v-letyashchem-plate",
        title: "Фотосессия в летящем платье в Стамбуле",
        summary: "Фотосессия в Стамбуле в платье с длинным шлейфом.",
        itinerary: "Встретьтесь с командой, выберите место и примите участие в съёмке."
      },
      fr: {
        slug: "seance-photo-robe-volante-istanbul",
        title: "Séance photo en robe volante à Istanbul",
        summary: "Une séance photo à Istanbul dans une robe à longue traîne.",
        itinerary: "Présentez-vous au rendez-vous, choisissez le cadre et prenez la pose."
      },
      es: {
        slug: "sesion-fotografica-vestido-volador-estambul",
        title: "Sesión fotográfica con vestido volador en Estambul",
        summary: "Una sesión de fotos en Estambul con un vestido de larga cola.",
        itinerary: "Acude al encuentro, elige el escenario y posa para las fotografías.",
      },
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
      de: {
        slug: "gruene-tour-kappadokien",
        title: "Grüne Tour durch Kappadokien",
        summary: "Entdecken Sie die Täler und Landschaften Kappadokiens auf einer Rundfahrt.",
        itinerary: "Erkunden Sie die Landschaft der Region und halten Sie an Aussichtspunkten über den Tälern."
      },
      ru: {
        slug: "zelenyy-tur-kappadokii",
        title: "Зелёный тур по Каппадокии",
        summary: "Познакомьтесь с долинами и пейзажами Каппадокии на региональной экскурсии.",
        itinerary: "Посетите природные места региона и остановитесь на площадках с видом на долины."
      },
      fr: {
        slug: "circuit-vert-cappadoce",
        title: "Circuit vert de Cappadoce",
        summary: "Découvrez les vallées et les paysages de Cappadoce lors d’un circuit régional.",
        itinerary: "Explorez les paysages de la région et arrêtez-vous aux belvédères des vallées."
      },
      es: {
        slug: "excursion-verde-capadocia",
        title: "Excursión Verde de Capadocia",
        summary: "Descubre los valles y paisajes de Capadocia en una ruta por la región.",
        itinerary: "Explora los paisajes de la región y haz paradas en los miradores de los valles.",
      },
      en: { slug: "cappadocia-green-tour", title: "Cappadocia Green Tour", summary: "Discover Cappadocia’s valleys and landscapes on a regional tour.", itinerary: "Explore the region’s landscapes and stop at valley viewpoints." },
      tr: { slug: "kapadokya-yesil-tur", title: "Kapadokya Yeşil Tur", summary: "Kapadokya’nın vadilerini ve doğal manzaralarını bölge turuyla keşfedin.", itinerary: "Bölgenin doğal güzelliklerini ve vadilere bakan seyir noktalarını gezin." },
    },
  },
  {
    id: "perge-aspendos",
    kind: "tour",
    destination: "antalya",
    gallery: [
      { photo: 1, alt: { en: "Rocky Antalya shore beside turquoise water", tr: "Turkuaz denizin kıyısındaki Antalya kayalıkları", es: "Costa rocosa de Antalya junto al mar turquesa", fr: "Côte rocheuse d’Antalya au bord d’une mer turquoise", ru: "Каменистый берег Антальи у бирюзового моря", de: "Felsküste von Antalya am türkisblauen Meer" } },
      { photo: 3, alt: { en: "A boat off the Antalya cliffs", tr: "Antalya falezlerinin açığında bir tekne", es: "Una embarcación frente a los acantilados de Antalya", fr: "Un bateau au large des falaises d’Antalya", ru: "Лодка у прибрежных скал Антальи", de: "Ein Boot vor den Klippen von Antalya" } },
      { photo: 4, alt: { en: "A small bay below a wooded hillside", tr: "Ağaçlık yamacın eteğindeki küçük bir koy", es: "Una pequeña cala al pie de una ladera arbolada", fr: "Une petite crique au pied d’une colline boisée", ru: "Небольшая бухта у подножия лесистого холма", de: "Eine kleine Bucht am Fuß eines bewaldeten Hangs" } },
      { photo: 6, alt: { en: "A beach between the sea and a steep mountain", tr: "Denizle sarp dağın arasındaki kumsal", es: "Una playa entre el mar y una montaña escarpada", fr: "Une plage entre la mer et une montagne escarpée", ru: "Пляж между морем и крутой горой", de: "Ein Strand zwischen dem Meer und einem steilen Berg" } },
    ],
    translations: {
      de: {
        slug: "tour-perge-und-aspendos",
        title: "Tour nach Perge und Aspendos",
        summary: "Erkunden Sie zwei antike Städte und das römische Theater von Aspendos.",
        itinerary: "Beginnen Sie in Perge und gehen Sie durch die antiken Säulenstraßen. Besuchen Sie anschließend in Aspendos das römische Theater und die Überreste der Stadt.",
        details: {
          overview: [
            "Perge und Aspendos zeigen zwei Seiten des Lebens im antiken Pamphylien. Die Route beginnt an den öffentlichen Plätzen von Perge und führt zum römischen Theater von Aspendos. Bühne und Zuschauerränge lassen erahnen, wie sich das Publikum hier versammelte.",
            "In Perge führt die Hauptstraße an den Überresten von Läden, Thermen und der Agora vorbei. Achten Sie auf den alten Wasserkanal in der Mitte der Straße. In Aspendos fallen die Höhe des Bühnengebäudes und die geschwungenen steinernen Sitzreihen ins Auge.",
            "Diese Tour eignet sich für alle, die archäologische Stätten gern zu Fuß erkunden. An beiden Stationen können Sie die Bauwerke aus der Nähe betrachten und nachvollziehen, welche Rolle sie im Leben der Stadt spielten."
          ],
          stops: [
            {
              title: "Antike Stadt Perge",
              mapQuery: "Perge Antik Kenti, Antalya",
              description: "Beginnen Sie in der Säulenstraße und suchen Sie den Kanal, der einst in ihrer Mitte Wasser führte. Die Überreste der Agora und der römischen Thermen vermitteln einen Eindruck vom Alltag der Stadt. Achten Sie darauf, wie die breite Hauptstraße diese öffentlichen Orte miteinander verbindet."
            },
            {
              title: "Römisches Theater von Aspendos",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description: "Weiter geht es zum römischen Theater von Aspendos. Betrachten Sie das Bühnengebäude von unten und richten Sie den Blick zu den geschwungenen steinernen Sitzreihen. Nach den Straßen von Perge sehen Sie hier ein Bauwerk, das Menschen zusammenbrachte."
            }
          ],
          questions: [
            {
              icon: "route",
              title: "Welche Orte liegen auf der Route?",
              description: "Die Route umfasst die antike Stadt Perge und das römische Theater von Aspendos. Erkundigen Sie sich vor der Planung, ob Eintritt, Transport und eine Führung im Angebot enthalten sind."
            },
            {
              icon: "meeting",
              title: "Wo ist der Treffpunkt?",
              description: "Lassen Sie sich den Treffpunkt und eine eventuelle Abholung für Ihren Termin vor der Abfahrt bestätigen."
            },
            {
              icon: "essentials",
              title: "Was sollte ich mitbringen?",
              description: "An beiden Orten gehen Sie im Freien und teilweise auf unebenem Steinboden. Tragen Sie bequeme Schuhe und nehmen Sie Wasser und Sonnenschutz mit."
            }
          ]
        }
      },
      ru: {
        slug: "ekskursiya-perge-i-aspendos",
        title: "Экскурсия в Перге и Аспендос",
        summary: "Посмотрите два античных города и римский театр Аспендоса.",
        itinerary: "Начните в Перге с прогулки по улицам с колоннадами. Затем отправляйтесь в Аспендос, чтобы увидеть римский театр и руины города.",
        details: {
          overview: [
            "Перге и Аспендос показывают разные стороны жизни античной Памфилии. Маршрут начинается среди общественных пространств Перге и продолжается в римском театре Аспендоса. Сцена и зрительские ряды позволяют представить, как здесь собиралась публика.",
            "В Перге пройдите по главной улице мимо остатков лавок, терм и агоры. Присмотритесь к каналу, по которому вода когда-то шла посередине улицы. В Аспендосе обратите внимание на высоту здания сцены и изгиб каменных рядов вокруг неё.",
            "Экскурсия подойдёт тем, кто любит осматривать археологические памятники пешком. На каждой остановке можно рассмотреть архитектуру и понять, какую роль эти места играли в жизни города."
          ],
          stops: [
            {
              title: "Античный город Перге",
              mapQuery: "Perge Antik Kenti, Antalya",
              description: "Начните прогулку по улице с колоннадами и обратите внимание на старый водный канал посередине. Руины агоры и римских терм дают представление о повседневной жизни города. Посмотрите, как широкая улица связывает эти общественные места."
            },
            {
              title: "Римский театр Аспендоса",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description: "Затем отправляйтесь к римскому театру Аспендоса. Посмотрите на здание сцены снизу и поднимите взгляд на каменные ряды, расположенные полукругом. После улиц Перге здесь можно увидеть здание, где жители города собирались вместе."
            }
          ],
          questions: [
            {
              icon: "route",
              title: "Какие места входят в маршрут?",
              description: "Маршрут включает античный город Перге и римский театр Аспендоса. Перед поездкой уточните, входят ли в программу входные билеты, транспорт и услуги гида."
            },
            {
              icon: "meeting",
              title: "Где мы встречаемся?",
              description: "Перед выездом уточните место встречи и возможность трансфера на выбранную дату."
            },
            {
              icon: "essentials",
              title: "Что взять с собой?",
              description: "На обеих остановках предстоит ходить на открытом воздухе, местами по неровным камням. Наденьте удобную обувь, возьмите воду и средства защиты от солнца."
            }
          ]
        }
      },
      fr: {
        slug: "excursion-perge-aspendos",
        title: "Excursion à Pergé et Aspendos",
        summary: "Explorez deux cités antiques et le théâtre romain d’Aspendos.",
        itinerary: "Commencez dans les rues à colonnades de Pergé. Poursuivez à Aspendos pour découvrir son théâtre romain et les vestiges de la ville.",
        details: {
          overview: [
            "Pergé et Aspendos racontent deux aspects de la vie dans l’ancienne Pamphylie. Le parcours commence dans les espaces publics de Pergé, puis se poursuit au théâtre romain d’Aspendos. L’ampleur de la scène et des gradins aide à imaginer le public qui s’y rassemblait.",
            "À Pergé, suivez la rue principale entre les vestiges des boutiques, des thermes et de l’agora. Prenez le temps de repérer le canal qui passe au milieu de la rue. À Aspendos, observez la hauteur du bâtiment de scène et la manière dont les gradins en pierre se déploient autour de lui.",
            "Cette excursion conviendra aux personnes qui aiment visiter des sites archéologiques à pied. Les deux étapes laissent du temps pour observer les bâtiments et comprendre leur rôle dans la vie de la cité."
          ],
          stops: [
            {
              title: "Cité antique de Pergé",
              mapQuery: "Perge Antik Kenti, Antalya",
              description: "Commencez dans la rue à colonnades et repérez le canal qui passait en son milieu. Les vestiges de l’agora et des thermes romains donnent une idée de la vie quotidienne. En marchant, observez comment l’axe principal relie ces espaces publics."
            },
            {
              title: "Théâtre romain d’Aspendos",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description: "Poursuivez au théâtre romain d’Aspendos. Observez le bâtiment de scène depuis le bas, puis levez les yeux vers les rangées de sièges en pierre. Après les rues de Pergé, vous découvrez un édifice conçu pour rassembler les habitants."
            }
          ],
          questions: [
            {
              icon: "route",
              title: "Quels sites sont au programme ?",
              description: "L’itinéraire comprend la cité antique de Pergé et le théâtre romain d’Aspendos. Renseignez-vous sur les entrées, le transport et les éventuelles prestations de guidage avant votre départ."
            },
            {
              icon: "meeting",
              title: "Où se trouve le point de rendez-vous ?",
              description: "Avant de partir, confirmez le point de rendez-vous et les modalités de prise en charge pour la date choisie."
            },
            {
              icon: "essentials",
              title: "Que faut-il emporter ?",
              description: "Les deux sites se visitent à pied, en plein air et parfois sur des pierres irrégulières. Prévoyez des chaussures confortables, de l’eau et de quoi vous protéger du soleil."
            }
          ]
        }
      },
      es: {
        slug: "excursion-perge-y-aspendos",
        title: "Excursión a Perge y Aspendos",
        summary: "Explora dos ciudades antiguas y el teatro romano de Aspendos.",
        itinerary: "Empieza en Perge y recorre sus calles porticadas. Continúa a Aspendos para visitar el teatro romano y las ruinas de la ciudad.",
        details: {
          overview: [
            "Perge y Aspendos muestran dos aspectos de la vida en la antigua Panfilia. La ruta comienza en los espacios públicos de Perge y continúa en el teatro romano de Aspendos. El escenario y las gradas ayudan a imaginar al público que se reunía allí.",
            "En Perge, recorre la calle principal entre los restos de tiendas, termas y el ágora. Fíjate en el antiguo canal que discurre por el centro de la calle. En Aspendos, detente a observar la altura del edificio escénico y las gradas de piedra que lo rodean.",
            "Esta excursión es adecuada si te gusta recorrer yacimientos arqueológicos a pie. Las dos paradas permiten observar la arquitectura y entender qué papel desempeñaba cada lugar en la vida de la ciudad."
          ],
          stops: [
            {
              title: "Ciudad antigua de Perge",
              mapQuery: "Perge Antik Kenti, Antalya",
              description: "Empieza por la calle porticada y busca el canal que llevaba el agua por el centro. Los restos del ágora y las termas romanas dan una idea de cómo se organizaba la vida cotidiana. Observa cómo la avenida principal conecta esos espacios públicos."
            },
            {
              title: "Teatro romano de Aspendos",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description: "Continúa hacia el teatro romano de Aspendos. Observa desde abajo el edificio del escenario y las filas curvas de asientos de piedra. Tras recorrer las calles de Perge, aquí puedes ver cómo una ciudad diseñaba un espacio para reunir a sus habitantes."
            }
          ],
          questions: [
            {
              icon: "route",
              title: "¿Qué lugares se visitan?",
              description: "La ruta incluye la ciudad antigua de Perge y el teatro romano de Aspendos. Antes de hacer planes, consulta si el programa incluye las entradas, el transporte y el servicio de guía."
            },
            {
              icon: "meeting",
              title: "¿Dónde nos encontramos?",
              description: "Antes de salir, confirma el punto de encuentro y las opciones de recogida para la fecha elegida."
            },
            {
              icon: "essentials",
              title: "¿Qué debo llevar?",
              description: "En ambas paradas se camina al aire libre y hay tramos de piedra irregular. Lleva calzado cómodo, agua y protección solar."
            }
          ]
        },
      },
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
              mapQuery: "Perge Antik Kenti, Antalya",
              description: "Begin on the colonnaded street and look for the channel that once carried water through its centre. The remains of the agora and Roman baths give you a sense of how daily life was organised. As you walk, notice how the broad main street connects these public spaces.",
            },
            {
              title: "Aspendos Roman Theatre",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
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
              mapQuery: "Perge Antik Kenti, Antalya",
              description: "Sütunlu caddede yürümeye başlayın ve ortasından geçen eski su kanalına dikkat edin. Agora ve Roma hamamı kalıntıları, kentin günlük yaşamı hakkında fikir verir. Yürürken geniş ana caddenin bu kamusal alanları nasıl birbirine bağladığına bakın.",
            },
            {
              title: "Aspendos Roma Tiyatrosu",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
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
      de: {
        slug: "tour-side-und-manavgat-wasserfall",
        title: "Tour nach Side und zum Manavgat-Wasserfall",
        summary: "Verbinden Sie einen Spaziergang durch das antike Side mit einem Halt am Manavgat-Wasserfall.",
        itinerary: "Gehen Sie durch die antiken Straßen von Side zum Hafen. Am Manavgat-Wasserfall bleibt Zeit für einen Spaziergang und eine Pause am Fluss."
      },
      ru: {
        slug: "ekskursiya-side-i-vodopad-manavgat",
        title: "Экскурсия в Сиде и к водопаду Манавгат",
        summary: "Совместите прогулку по древнему Сиде с остановкой у водопада Манавгат.",
        itinerary: "Пройдите по улицам древнего Сиде в сторону гавани. Затем отправляйтесь к водопаду Манавгат на прогулку и отдых у реки."
      },
      fr: {
        slug: "excursion-side-cascade-manavgat",
        title: "Excursion à Sidé et à la cascade de Manavgat",
        summary: "Associez une promenade dans l’antique Sidé à une halte à la cascade de Manavgat.",
        itinerary: "Parcourez les rues antiques de Sidé jusqu’au port. Rejoignez ensuite la cascade de Manavgat pour une promenade et une pause au bord de la rivière."
      },
      es: {
        slug: "excursion-side-y-cascada-de-manavgat",
        title: "Excursión a Side y la cascada de Manavgat",
        summary: "Combina un paseo por la antigua Side con una parada en la cascada de Manavgat.",
        itinerary: "Pasea por las calles antiguas de Side hacia el puerto. Continúa a la cascada de Manavgat para caminar y descansar junto al río.",
      },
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
      de: {
        slug: "rafting-im-koepruelue-canyon",
        title: "Rafting im Köprülü-Canyon",
        summary: "Erleben Sie den Köprüçay bei einer Raftingtour durch den Köprülü-Canyon.",
        itinerary: "Fahren Sie in den Köprülü-Canyon zum Rafting auf dem Köprüçay. Erkundigen Sie sich vor der Terminwahl nach den aktuellen Flussbedingungen und Teilnahmevoraussetzungen."
      },
      ru: {
        slug: "rafting-v-kanone-kepryulyu",
        title: "Рафтинг в каньоне Кёпрюлю",
        summary: "Откройте реку Кёпрючай во время сплава по каньону Кёпрюлю.",
        itinerary: "Отправляйтесь в каньон Кёпрюлю для сплава по Кёпрючаю. Перед выбором даты уточните состояние реки и требования к участникам."
      },
      fr: {
        slug: "rafting-canyon-koprulu",
        title: "Rafting dans le canyon de Köprülü",
        summary: "Découvrez la rivière Köprüçay lors d’une sortie de rafting dans le canyon de Köprülü.",
        itinerary: "Rejoignez le canyon de Köprülü pour une descente sur le Köprüçay. Avant de choisir une date, renseignez-vous sur l’état de la rivière et les conditions de participation."
      },
      es: {
        slug: "rafting-en-el-canon-koprulu",
        title: "Rafting en el cañón de Köprülü",
        summary: "Descubre el río Köprüçay en una salida de rafting por el cañón de Köprülü.",
        itinerary: "Dirígete al cañón de Köprülü para hacer rafting en el Köprüçay. Consulta las condiciones del río y los requisitos de participación antes de elegir una fecha.",
      },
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
      de: {
        slug: "tour-laodikeia-und-kaklik-hoehle",
        title: "Tour nach Laodikeia und zur Kaklık-Höhle",
        summary: "Verbinden Sie die antiken Straßen von Laodikeia mit den Travertinbecken der Kaklık-Höhle.",
        itinerary: "Spazieren Sie durch die Säulenstraßen von Laodikeia und besichtigen Sie die Ruinen. Folgen Sie anschließend dem Besucherweg der Kaklık-Höhle zu den Travertinformationen und Becken."
      },
      ru: {
        slug: "ekskursiya-laodikiya-i-peshchera-kaklyk",
        title: "Экскурсия в Лаодикию и пещеру Каклык",
        summary: "Посмотрите античные улицы Лаодикии и травертиновые бассейны пещеры Каклык.",
        itinerary: "Пройдитесь по улицам Лаодикии с колоннадами и осмотрите руины. В пещере Каклык следуйте по дорожке, чтобы увидеть травертиновые образования и бассейны."
      },
      fr: {
        slug: "excursion-laodicee-grotte-kaklik",
        title: "Excursion à Laodicée et à la grotte de Kaklık",
        summary: "Associez les rues antiques de Laodicée aux bassins de travertin de la grotte de Kaklık.",
        itinerary: "Promenez-vous dans les rues à colonnades de Laodicée et découvrez les vestiges. À Kaklık, suivez le parcours de visite pour observer les bassins et les formations de travertin."
      },
      es: {
        slug: "excursion-laodicea-y-cueva-de-kaklik",
        title: "Excursión a Laodicea y la cueva de Kaklık",
        summary: "Combina las calles antiguas de Laodicea con las pozas de travertino de la cueva de Kaklık.",
        itinerary: "Pasea por las calles porticadas de Laodicea y explora las ruinas. Después, sigue el sendero de la cueva de Kaklık para observar las formaciones de travertino y sus pozas.",
      },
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
      de: {
        slug: "tripolis-und-webtradition-buldan",
        title: "Tripolis und die Webtradition von Buldan",
        summary: "Entdecken Sie das antike Tripolis und die Straßen und Webereigeschäfte von Buldan.",
        itinerary: "Beginnen Sie mit den Ruinen von Tripolis. Fahren Sie dann nach Buldan, spazieren Sie durch den historischen Ortskern und sehen Sie sich die Textilien in den Läden an."
      },
      ru: {
        slug: "tripolis-i-tkachestvo-buldana",
        title: "Триполис и ткацкие традиции Булдана",
        summary: "Посетите античный Триполис, исторические улицы и ткацкие лавки Булдана.",
        itinerary: "Начните с руин Триполиса, затем отправляйтесь в Булдан. Прогуляйтесь по историческому центру и познакомьтесь с местными тканями в торговых рядах."
      },
      fr: {
        slug: "circuit-tripolis-tissage-buldan",
        title: "Circuit de Tripolis et des tissages de Buldan",
        summary: "Explorez la cité antique de Tripolis et les boutiques de tissage de Buldan.",
        itinerary: "Commencez dans les ruines de Tripolis, puis rejoignez Buldan. Parcourez le centre historique et découvrez les textiles locaux dans les boutiques du quartier des tisserands."
      },
      es: {
        slug: "ruta-tripolis-y-tejidos-de-buldan",
        title: "Ruta de Trípolis y los tejidos de Buldan",
        summary: "Explora la antigua ciudad de Trípolis y las calles y tiendas de tejidos de Buldan.",
        itinerary: "Empieza entre las ruinas de Trípolis y continúa a Buldan. Recorre el centro histórico y descubre los tejidos locales en las tiendas del bazar.",
      },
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
      de: {
        slug: "thermalpause-karahayit",
        title: "Thermalpause in Karahayıt",
        summary: "Entdecken Sie die roten Mineralquellen von Karahayıt in Ruhe.",
        itinerary: "Spazieren Sie an der Quelle Kırmızı Su entlang und achten Sie auf die Farbe der Mineralablagerungen. Wenn Sie in einem Thermalbecken baden möchten, prüfen Sie vorher die Möglichkeiten und Zugangsbedingungen."
      },
      ru: {
        slug: "termalnyy-otdyh-v-karahayyte",
        title: "Термальная прогулка в Карахайыте",
        summary: "Познакомьтесь с красными минеральными источниками Карахайыта без спешки.",
        itinerary: "Пройдитесь возле источника Кырмызы Су и обратите внимание на цвет минеральных отложений. Если хотите посетить термальный бассейн, заранее уточните варианты и правила посещения."
      },
      fr: {
        slug: "pause-thermale-karahayit",
        title: "Pause thermale à Karahayıt",
        summary: "Prenez le temps de découvrir les sources minérales rouges de Karahayıt.",
        itinerary: "Promenez-vous près de la source de Kırmızı Su et observez la couleur des dépôts minéraux. Si vous souhaitez profiter d’un bassin thermal, vérifiez les conditions d’accès et les installations avant votre visite."
      },
      es: {
        slug: "pausa-termal-en-karahayit",
        title: "Pausa termal en Karahayıt",
        summary: "Descubre con calma los manantiales minerales rojizos de Karahayıt.",
        itinerary: "Pasea por el manantial Kırmızı Su y observa el color de los depósitos minerales. Si quieres usar una piscina termal, consulta antes las instalaciones y condiciones de acceso.",
      },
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
