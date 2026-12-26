import type { Locale } from "@/i18n/locales";
import { sitePath } from "../../i18n/routes";
import { activities } from "./activities";
import { cappadociaActivities, cappadociaBalloon } from "./cappadocia-activities";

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
    image: "/images/kibris/kibris.jpg",
  },
  fethiye: {
    en: "Fethiye",
    tr: "Fethiye",
    es: "Fethiye",
    fr: "Fethiye",
    ru: "Фетхие",
    de: "Fethiye",
    image: "/images/fethiye/fethiye5.jpg",
  },
  antalya: {
    en: "Antalya",
    tr: "Antalya",
    es: "Antalya",
    fr: "Antalya",
    ru: "Анталья",
    de: "Antalya",
    image: "/images/antalya/antalya6.jpg",
  },
  pamukkale: {
    en: "Pamukkale",
    tr: "Pamukkale",
    es: "Pamukkale",
    fr: "Pamukkale",
    ru: "Памуккале",
    de: "Pamukkale",
    image: "/images/denizli/denizli3.jpg",
  },
  izmir: {
    en: "İzmir",
    tr: "İzmir",
    es: "Esmirna",
    fr: "Izmir",
    ru: "Измир",
    de: "Izmir",
    image: "/images/izmir.jpg",
  },
} satisfies Record<string, Record<Locale, string> & { image: string }>;

type TourTranslation = {
  slug: string;
  title: string;
  summary: string;
  itinerary: string;
  details?: {
    overview: string[];
    stops: { title: string; description: string; mapQuery?: string | null }[];
    coverage?: { included: string[]; excluded: string[] };
    questions?: {
      icon: "route" | "meeting" | "essentials";
      title: string;
      description: string;
    }[];
  };
};

export type Tour = {
  id: string;
  kind: "tour" | "activity";
  destination: keyof typeof destinations;
  photo?: number;
  gallery?: { photo: number; alt: Record<Locale, string> }[];
  durationHours?: number;
  priceTry?: number;
  translations: Record<Locale, TourTranslation>;
};

export const homeTours: Tour[] = [
  {
    id: "green-tour",
    kind: "tour",
    destination: "cappadocia",
    photo: 3,
    durationHours: 6,
    priceTry: 400,
    translations: {
      de: {
        slug: "gruene-tour-kappadokien",
        title: "Grüne Tour durch Kappadokien",
        summary:
          "Besuchen Sie die unterirdische Stadt Kaymaklı und wandern Sie mit Ihrem Guide durch das Ihlara-Tal bis zum Mittagessen am Melendiz.",
        itinerary:
          "Die Grüne Tour führt Sie ins Ihlara-Tal, wo Ihr Guide Sie auf der Wanderung begleitet und Ihnen die Geschichte der Region näherbringt. Das Tal liegt ungefähr anderthalb Autostunden von den Ortschaften rund um Nevşehir entfernt.",
        details: {
          overview: [
            "Die Grüne Tour führt Sie ins Ihlara-Tal, wo Ihr Guide Sie auf der Wanderung begleitet und Ihnen die Geschichte der Region näherbringt. Das Tal liegt ungefähr anderthalb Autostunden von den Ortschaften rund um Nevşehir entfernt.",
            "Von Ürgüp, Göreme, Uçhisar oder Avanos aus brauchen Sie für die Anfahrt auf eigene Faust ein Auto oder ein Taxi. Auf dieser Tour werden Sie morgens am Hotel abgeholt und abends wieder dorthin gebracht. Ein Taxi kann teuer werden. Auf der geführten Tour sind die Fahrten zwischen den Stationen organisiert, und Ihr Guide begleitet Sie bei den Besichtigungen.",
          ],
          stops: [
            {
              title: "Unterirdische Stadt Kaymaklı",
              description:
                "Nach dem Frühstück werden Sie um 09:00 Uhr am Hotel abgeholt. Auf dem Weg in Richtung Aksaray besuchen wir zuerst Kaymaklı. Ihr Guide erzählt vom Leben unter der Erde und davon, wie die Anlage seit der Zeit der Hethiter bis in die Römerzeit genutzt wurde. Ihr Guide erzählt auch, wie Tausende Menschen in den unterirdischen Räumen lebten.",
              mapQuery: "Kaymaklı Underground City, Nevşehir",
            },
            {
              title: "Wanderung und Mittagessen im Ihlara-Tal",
              description:
                "Nach Kaymaklı bringt uns der Fahrer zum Eingang des Ihlara-Tals. Über rund 350 Stufen steigen wir ins Tal hinab. Nach etwa einer Stunde zu Fuß erreichen wir das Dorf Belisırma und essen in einem Restaurant am Melendiz zu Mittag. Belisırma liegt mitten im Tal.",
              mapQuery: "Ihlara Valley, Aksaray",
            },
            {
              title: "Kloster Selime",
              description:
                "Nach dem Mittagessen besuchen wir das Kloster Selime. Ihr Guide erklärt, wie die Klosteranlage entstand, was dort gelehrt wurde und wie die Mönche lebten.",
              mapQuery: "Selime Monastery, Aksaray",
            },
            {
              title: "Taubental",
              description:
                "Zurück in Uçhisar besuchen wir das Taubental. Hier sehen Sie die in den Fels gehauenen Taubenhäuser und haben Zeit für Fotos. Ihr Guide erzählt, welche Rolle die Taubenhaltung in der Region seit der Römerzeit spielte.",
              mapQuery: "Pigeon Valley, Uçhisar",
            },
            {
              title: "Kappadokisches Kunsthandwerk mit Vulkangestein",
              description:
                "Zum Abschluss besuchen wir ein Kunsthandwerkszentrum. Dort erfahren Sie mehr über Kappadokiens vulkanische Landschaft und sehen, wie das Gestein gewonnen und bearbeitet wird. Nach Zeit zum Stöbern und Einkaufen bringen wir Sie zurück zu Ihrem Hotel.",
            },
          ],
          coverage: {
            included: [
              "Abholung am Hotel",
              "Professionelle englischsprachige Reiseleitung",
              "Fahrt im klimatisierten Kleinbus",
              "Eintrittsgelder",
              "Mittagessen",
              "Rückfahrt zum Hotel",
            ],
            excluded: ["Persönliche Ausgaben"],
          },
        },
      },
      ru: {
        slug: "zelenyy-tur-kappadokii",
        title: "Зелёный тур по Каппадокии",
        summary:
          "Посетите подземный город Каймаклы и пройдите с гидом по долине Ихлара до ресторана на берегу Мелендиза.",
        itinerary:
          "Зелёный тур по Каппадокии включает прогулку с гидом по долине Ихлара, где можно познакомиться с природой и историей региона. Долина находится примерно в полутора часах езды от населённых пунктов в окрестностях Невшехира.",
        details: {
          overview: [
            "Зелёный тур по Каппадокии включает прогулку с гидом по долине Ихлара, где можно познакомиться с природой и историей региона. Долина находится примерно в полутора часах езды от населённых пунктов в окрестностях Невшехира.",
            "Чтобы самостоятельно добраться из Ургюпа, Гёреме, Учхисара или Аваноса, понадобится автомобиль или такси. В рамках тура вас утром заберут из отеля, а вечером отвезут обратно. Поездка на такси может обойтись дорого. В туре организованы переезды между остановками, а на местах вас сопровождает гид.",
          ],
          stops: [
            {
              title: "Подземный город Каймаклы",
              description:
                "После завтрака мы заберём вас из отеля в 09:00 и отправимся в сторону Аксарая. Первая остановка — Каймаклы. Гид расскажет, как люди жили под землёй и как использовали город во времена хеттов и Римской империи. Вы также узнаете, как в подземных помещениях жили тысячи людей.",
              mapQuery: "Kaymaklı Underground City, Nevşehir",
            },
            {
              title: "Прогулка и обед в долине Ихлара",
              description:
                "После Каймаклы водитель отвезёт нас ко входу в долину Ихлара. Спустимся в долину примерно по 350 ступеням. Примерно через час ходьбы дойдём до деревни Белысырма и пообедаем в ресторане на берегу реки Мелендиз. Деревня находится в средней части долины.",
              mapQuery: "Ihlara Valley, Aksaray",
            },
            {
              title: "Монастырь Селиме",
              description:
                "После обеда посетим монастырь Селиме. Гид расскажет об основании монастыря, о том, чему здесь учили и как жили монахи.",
              mapQuery: "Selime Monastery, Aksaray",
            },
            {
              title: "Долина голубей",
              description:
                "Вернёмся в Учхисар, где посетим Долину голубей. Здесь можно увидеть голубятни, вырубленные в скалах, и сделать фотографии. Гид расскажет о местных традициях разведения голубей, восходящих к римской эпохе.",
              mapQuery: "Pigeon Valley, Uçhisar",
            },
            {
              title: "Центр ремёсел Каппадокии: вулканический камень",
              description:
                "На последней остановке узнаем, как сформировался вулканический ландшафт Каппадокии и как местные мастера добывают и обрабатывают камень. После знакомства с ремеслом и времени на покупки мы отвезём вас в отель.",
            },
          ],
          coverage: {
            included: [
              "Трансфер из отеля",
              "Профессиональный англоговорящий гид",
              "Поездка на микроавтобусе с кондиционером",
              "Входные билеты",
              "Обед",
              "Трансфер обратно в отель",
            ],
            excluded: ["Личные расходы"],
          },
        },
      },
      fr: {
        slug: "circuit-vert-cappadoce",
        title: "Circuit vert de Cappadoce",
        summary:
          "Visitez la cité souterraine de Kaymaklı et randonnez avec votre guide dans la vallée d’Ihlara avant de déjeuner au bord du Melendiz.",
        itinerary:
          "Le circuit vert de Cappadoce vous emmène dans la vallée d’Ihlara, où votre guide vous fait découvrir la nature et l’histoire de la région au fil de la marche. Il faut environ une heure et demie de route pour rejoindre la vallée depuis les localités autour de Nevşehir.",
        details: {
          overview: [
            "Le circuit vert de Cappadoce vous emmène dans la vallée d’Ihlara, où votre guide vous fait découvrir la nature et l’histoire de la région au fil de la marche. Il faut environ une heure et demie de route pour rejoindre la vallée depuis les localités autour de Nevşehir.",
            "Depuis Ürgüp, Göreme, Uçhisar ou Avanos, il vous faut une voiture ou un taxi pour vous y rendre par vos propres moyens. Le circuit comprend la prise en charge à votre hôtel le matin et le retour en soirée. Un trajet en taxi peut revenir cher. Pendant le circuit, les déplacements entre les sites sont organisés et votre guide vous accompagne lors des visites.",
          ],
          stops: [
            {
              title: "Cité souterraine de Kaymaklı",
              description:
                "Après le petit-déjeuner, nous viendrons vous chercher à votre hôtel à 09 h 00. En direction d’Aksaray, nous ferons un premier arrêt à Kaymaklı. Votre guide vous racontera la vie sous terre et l’histoire du site à l’époque des Hittites et de l’Empire romain. Vous apprendrez aussi comment des milliers de personnes ont vécu dans ces espaces souterrains.",
              mapQuery: "Kaymaklı Underground City, Nevşehir",
            },
            {
              title: "Randonnée et déjeuner dans la vallée d’Ihlara",
              description:
                "Après Kaymaklı, notre chauffeur nous déposera à l’entrée de la vallée d’Ihlara. Nous descendrons dans la vallée par environ 350 marches. Au bout d’une heure de marche environ, nous atteindrons le village de Belisırma pour déjeuner dans un restaurant au bord du Melendiz. Le village se trouve au milieu de la vallée.",
              mapQuery: "Ihlara Valley, Aksaray",
            },
            {
              title: "Monastère de Selime",
              description:
                "Après le déjeuner, nous visiterons le monastère de Selime. Votre guide vous racontera sa fondation et vous expliquera ce qu’on y enseignait et comment vivaient les moines.",
              mapQuery: "Selime Monastery, Aksaray",
            },
            {
              title: "Vallée des Pigeons",
              description:
                "De retour à Uçhisar, nous visiterons la vallée des Pigeons. Vous pourrez observer les pigeonniers creusés dans la roche et prendre des photos. Votre guide évoquera la tradition d’élevage des pigeons dans la région depuis l’époque romaine.",
              mapQuery: "Pigeon Valley, Uçhisar",
            },
            {
              title: "Centre d’artisanat de Cappadoce et pierres volcaniques",
              description:
                "Pour la dernière étape, nous visiterons un centre d’artisanat. Vous y découvrirez les origines volcaniques de la Cappadoce et le travail des pierres locales, de leur extraction à leur transformation. Après un temps libre pour les achats, nous vous ramènerons à votre hôtel.",
            },
          ],
          coverage: {
            included: [
              "Prise en charge à l’hôtel",
              "Guide professionnel anglophone",
              "Transport en minibus climatisé",
              "Frais d’entrée",
              "Déjeuner",
              "Retour à l’hôtel",
            ],
            excluded: ["Dépenses personnelles"],
          },
        },
      },
      es: {
        slug: "excursion-verde-capadocia",
        title: "Excursión Verde de Capadocia",
        summary:
          "Visita la ciudad subterránea de Kaymaklı y recorre con un guía el valle de Ihlara hasta llegar al almuerzo junto al río Melendiz.",
        itinerary:
          "La Excursión Verde de Capadocia te lleva al valle de Ihlara, donde descubrirás la naturaleza y la historia de la zona durante una caminata guiada. El valle está a aproximadamente una hora y media por carretera de las localidades cercanas a Nevşehir.",
        details: {
          overview: [
            "La Excursión Verde de Capadocia te lleva al valle de Ihlara, donde descubrirás la naturaleza y la historia de la zona durante una caminata guiada. El valle está a aproximadamente una hora y media por carretera de las localidades cercanas a Nevşehir.",
            "Si te alojas en Ürgüp, Göreme, Uçhisar o Avanos y vas por tu cuenta, necesitarás un coche o un taxi. La excursión incluye la recogida en tu hotel por la mañana y el regreso al final del día. El taxi puede salir caro. En la excursión, los traslados entre paradas están organizados y el guía te acompaña en las visitas.",
          ],
          stops: [
            {
              title: "Ciudad subterránea de Kaymaklı",
              description:
                "Después del desayuno, te recogeremos en tu hotel a las 09:00. De camino hacia Aksaray, haremos la primera parada en Kaymaklı. El guía te explicará cómo se vivía bajo tierra y cómo se utilizó la ciudad en tiempos de los hititas y del Imperio romano. También conocerás cómo vivían miles de personas en estos espacios subterráneos.",
              mapQuery: "Kaymaklı Underground City, Nevşehir",
            },
            {
              title: "Caminata y almuerzo en el valle de Ihlara",
              description:
                "Tras visitar Kaymaklı, el conductor nos dejará en la entrada del valle de Ihlara. Bajaremos al valle por unos 350 escalones. Tras aproximadamente una hora de caminata llegaremos al pueblo de Belisırma, donde almorzaremos en un restaurante junto al río Melendiz. Belisırma se encuentra en mitad del valle.",
              mapQuery: "Ihlara Valley, Aksaray",
            },
            {
              title: "Monasterio de Selime",
              description:
                "Después de almorzar visitaremos el monasterio de Selime. El guía explicará cómo se fundó, qué se enseñaba allí y cómo vivían los monjes.",
              mapQuery: "Selime Monastery, Aksaray",
            },
            {
              title: "Valle de las Palomas",
              description:
                "Volveremos a Uçhisar para visitar el Valle de las Palomas. Podrás ver los palomares excavados en la roca y detenerte a tomar fotos. El guía te contará cómo se criaban palomas en la región desde la época romana.",
              mapQuery: "Pigeon Valley, Uçhisar",
            },
            {
              title: "Centro de artesanía de Capadocia: piedras volcánicas",
              description:
                "Cerraremos el recorrido en un centro de artesanía, donde conocerás el paisaje volcánico de Capadocia y verás cómo se extraen y trabajan sus piedras. Tras un rato para curiosear y hacer compras, te llevaremos de vuelta al hotel.",
            },
          ],
          coverage: {
            included: [
              "Recogida en el hotel",
              "Guía profesional de habla inglesa",
              "Transporte en minibús con aire acondicionado",
              "Entradas",
              "Almuerzo",
              "Regreso al hotel",
            ],
            excluded: ["Gastos personales"],
          },
        },
      },
      en: {
        slug: "cappadocia-green-tour",
        title: "Cappadocia Green Tour",
        summary:
          "Visit Kaymaklı Underground City and hike through the Ihlara Valley with a guide before lunch beside the Melendiz River.",
        itinerary:
          "The Cappadocia Green Tour takes you into the Ihlara Valley, where your guide shares stories about the region as you walk. The valley is around a 90-minute drive from the towns around Nevşehir.",
        details: {
          overview: [
            "The Cappadocia Green Tour takes you into the Ihlara Valley, where your guide shares stories about the region as you walk. The valley is around a 90-minute drive from the towns around Nevşehir.",
            "If you’re staying in Ürgüp, Göreme, Uçhisar or Avanos, you’ll need a car or taxi to get to the valley on your own. On this tour, you’ll be picked up at your hotel in the morning and dropped off there at the end of the day. A taxi can be costly. With the tour, transport between stops is arranged and your guide takes you through each visit.",
          ],
          stops: [
            {
              title: "Kaymaklı Underground City",
              description:
                "After breakfast, we’ll pick you up from your hotel at 09:00 and head towards Aksaray. At our first stop, your guide will explain how people lived in Kaymaklı Underground City and how it was used in the Hittite and Roman periods. You’ll also hear how thousands of people lived in these underground spaces.",
              mapQuery: "Kaymaklı Underground City, Nevşehir",
            },
            {
              title: "Hiking and Lunch in Ihlara Valley",
              description:
                "After visiting Kaymaklı, our driver will drop us at the entrance to the Ihlara Valley. We’ll take around 350 steps down into the valley. After about an hour’s walk, we’ll reach Belisırma village and have lunch at a restaurant beside the Melendiz River. The village sits midway through the valley.",
              mapQuery: "Ihlara Valley, Aksaray",
            },
            {
              title: "Selime Monastery",
              description:
                "After lunch, we’ll visit Selime Monastery. Your guide will explain how the monastery was founded, what was taught there and what daily life was like for the monks.",
              mapQuery: "Selime Monastery, Aksaray",
            },
            {
              title: "Pigeon Valley",
              description:
                "We’ll return to Uçhisar to visit Pigeon Valley, where you can see the pigeon houses carved into the rock and stop to take photos. Your guide will tell you about the region’s tradition of keeping pigeons, which dates back to Roman times.",
              mapQuery: "Pigeon Valley, Uçhisar",
            },
            {
              title: "Cappadocia Handicraft Centre: Volcanic Stones",
              description:
                "At our final stop, you’ll learn about Cappadocia’s volcanic landscape and see examples of locally quarried and worked stone. After time to browse and shop, we’ll take you back to your hotel.",
            },
          ],
          coverage: {
            included: [
              "Hotel pickup",
              "Professional English-speaking tour guide",
              "Air-conditioned passenger van",
              "Entrance fees",
              "Lunch",
              "Hotel drop-off",
            ],
            excluded: ["Personal expenses"],
          },
        },
      },
      tr: {
        slug: "kapadokya-yesil-tur",
        title: "Kapadokya Yeşil Tur",
        summary:
          "Kaymaklı Yeraltı Şehri’ni keşfedin, Ihlara Vadisi’nde rehber eşliğinde yürüyün ve Melendiz Çayı kıyısında öğle yemeği yiyin.",
        itinerary:
          "Kapadokya Yeşil Tur’da Ihlara Vadisi’ni rehberinizin anlatımı eşliğinde yürüyerek keşfedeceksiniz. Vadi, Nevşehir çevresindeki yerleşimlerden araçla yaklaşık bir buçuk saat uzaklıkta.",
        details: {
          overview: [
            "Kapadokya Yeşil Tur’da Ihlara Vadisi’ni rehberinizin anlatımı eşliğinde yürüyerek keşfedeceksiniz. Vadi, Nevşehir çevresindeki yerleşimlerden araçla yaklaşık bir buçuk saat uzaklıkta.",
            "Ürgüp, Göreme, Uçhisar veya Avanos’ta konaklıyorsanız vadiye kendi başınıza ulaşmak için araç ya da taksi gerekir. Tur boyunca ulaşım organize edilir. Sabah otelinizden alınır, günün sonunda yine otelinize bırakılırsınız. Taksiyle gitmek masraflı olabilir. Tura katıldığınızda duraklar arasındaki ulaşım da organize edilir ve gezdiğiniz yerleri rehberinizin anlatımıyla tanırsınız.",
          ],
          stops: [
            {
              title: "Kaymaklı Yeraltı Şehri",
              description:
                "Kahvaltının ardından saat 09.00’da otelinizden alınıp Aksaray yönüne doğru yola çıkacaksınız. İlk durağımız Kaymaklı Yeraltı Şehri’nde rehberiniz, insanların yer altında nasıl yaşadığını ve şehrin Hitit ve Roma dönemlerinde nasıl kullanıldığını anlatacak. Rehberiniz, bu yer altı mekânlarında binlerce insanın nasıl yaşadığını da anlatacak.",
              mapQuery: "Kaymaklı Underground City, Nevşehir",
            },
            {
              title: "Ihlara Vadisi’nde Yürüyüş ve Öğle Yemeği",
              description:
                "Kaymaklı ziyaretinin ardından şoförümüz bizi Ihlara Vadisi’nin girişinde bırakacak. Yaklaşık 350 basamakla vadiye ineceğiz. Yaklaşık bir saatlik yürüyüşle Belisırma köyüne ulaşacak ve öğle yemeğimizi Melendiz Çayı kıyısındaki bir restoranda yiyeceğiz. Belisırma, vadinin orta kesiminde yer alıyor.",
              mapQuery: "Ihlara Valley, Aksaray",
            },
            {
              title: "Selime Manastırı",
              description:
                "Öğle yemeğinden sonra Selime Manastırı’nı ziyaret edeceğiz. Rehberiniz manastırın nasıl kurulduğunu, burada neler öğretildiğini ve keşişlerin nasıl yaşadığını anlatacak.",
              mapQuery: "Selime Monastery, Aksaray",
            },
            {
              title: "Güvercinlik Vadisi",
              description:
                "Uçhisar’a dönüp Güvercinlik Vadisi’ne uğrayacağız. Kayalara oyulmuş güvercinlikleri yakından görebilir ve vadi manzarasını fotoğraflayabilirsiniz. Rehberiniz, bölgede Roma döneminden beri sürdürülen güvercin yetiştiriciliğinden söz edecek.",
              mapQuery: "Pigeon Valley, Uçhisar",
            },
            {
              title: "Kapadokya El Sanatları Merkezi: Volkanik Taşlar",
              description:
                "Son durakta Kapadokya’nın volkanik yapısını tanıyacak, bölgeden çıkarılan ve işlenen taş örneklerini göreceksiniz. Merkezdeki anlatım ve alışveriş için ayrılan sürenin ardından sizi otelinize bırakacağız.",
            },
          ],
          coverage: {
            included: [
              "Otelden alma",
              "İngilizce konuşan profesyonel tur rehberi",
              "Klimalı minibüsle ulaşım",
              "Giriş ücretleri",
              "Öğle yemeği",
              "Otele dönüş transferi",
            ],
            excluded: ["Kişisel harcamalar"],
          },
        },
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
        summary:
          "Entdecken Sie Plätze, Innenhöfe und Märkte im historischen Zentrum Istanbuls.",
        itinerary:
          "Beginnen Sie in Sultanahmet, durchqueren Sie den Gülhane-Park und beschließen Sie den Ausflug am Gewürzbasar.",
      },
      ru: {
        slug: "staryy-stambul",
        title: "Старый Стамбул",
        summary:
          "Посмотрите площади, дворы и рынки исторического центра Стамбула.",
        itinerary:
          "Начните в Султанахмете, пройдите через парк Гюльхане и завершите прогулку на Египетском базаре.",
      },
      fr: {
        slug: "vieille-ville-istanbul",
        title: "Vieille ville d’Istanbul",
        summary:
          "Explorez les places, les cours et les marchés du centre historique d’Istanbul.",
        itinerary:
          "Commencez à Sultanahmet, traversez le parc de Gülhane et terminez au Bazar aux épices.",
      },
      es: {
        slug: "casco-historico-de-estambul",
        title: "Casco histórico de Estambul",
        summary: "Pasea por las plazas y calles de la península histórica.",
        itinerary:
          "Empieza en Sultanahmet, atraviesa el parque de Gülhane y termina en el Bazar de las Especias.",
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
        summary:
          "Entdecken Sie den alten Hafen und die Hügel oberhalb der Nordküste.",
        itinerary:
          "Spazieren Sie um den Hafen von Kyrenia und besuchen Sie anschließend das Dorf Bellapais.",
      },
      ru: {
        slug: "poberezhe-kirenii",
        title: "Кипр: побережье Кирении",
        summary: "Исследуйте старую гавань и холмы над северным побережьем.",
        itinerary:
          "Прогуляйтесь по гавани Кирении и продолжите поездку в деревню Беллапаис.",
      },
      fr: {
        slug: "cote-de-kyrenia",
        title: "Chypre : côte de Kyrenia",
        summary: "Découvrez le vieux port et les collines du nord de l’île.",
        itinerary:
          "Promenez-vous autour du port de Kyrenia, puis continuez jusqu’au village de Bellapais.",
      },
      es: {
        slug: "costa-de-kirenia",
        title: "Costa de Kirenia",
        summary: "Descubre el puerto de Kirenia y la costa de Chipre.",
        itinerary:
          "Pasea por el puerto de Kirenia y continúa hacia el pueblo de Bellapais.",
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
        summary:
          "Verbringen Sie einen Tag zwischen der Uferpromenade von Fethiye und der türkisblauen Lagune von Ölüdeniz.",
        itinerary:
          "Starten Sie an der Marina von Fethiye und fahren Sie weiter zum Strand von Ölüdeniz.",
      },
      ru: {
        slug: "fethie-i-olyudeniz",
        title: "Фетхие и Олюдениз",
        summary:
          "Проведите день между набережной Фетхие и бирюзовой лагуной Олюдениза.",
        itinerary:
          "Начните у пристани Фетхие, а затем отправляйтесь на пляж Олюдениза.",
      },
      fr: {
        slug: "fethiye-et-oludeniz",
        title: "Fethiye et Ölüdeniz",
        summary:
          "Passez une journée entre le front de mer de Fethiye et le lagon turquoise d’Ölüdeniz.",
        itinerary:
          "Partez de la marina de Fethiye, puis rejoignez la plage d’Ölüdeniz.",
      },
      es: {
        slug: "fethiye-y-oludeniz",
        title: "Fethiye y Ölüdeniz",
        summary:
          "Combina un paseo por Fethiye con tiempo junto al mar en Ölüdeniz.",
        itinerary:
          "Empieza junto al puerto deportivo de Fethiye y continúa hasta la playa de Ölüdeniz.",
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
        summary:
          "Entdecken Sie die historischen Gassen Antalyas und die Mittelmeerküste.",
        itinerary:
          "Betreten Sie Kaleiçi durch das Hadrianstor und gehen Sie zum alten Hafen hinunter.",
      },
      ru: {
        slug: "staryy-gorod-antalii",
        title: "Старый город Антальи",
        summary:
          "Откройте исторические улочки Антальи и средиземноморское побережье.",
        itinerary:
          "Войдите в Калеичи через ворота Адриана и спуститесь пешком к старому порту.",
      },
      fr: {
        slug: "vieille-ville-antalya",
        title: "Vieille ville d’Antalya",
        summary:
          "Parcourez les ruelles historiques d’Antalya et le littoral méditerranéen.",
        itinerary:
          "Entrez dans Kaleiçi par la porte d’Hadrien et descendez à pied jusqu’au vieux port.",
      },
      es: {
        slug: "casco-antiguo-de-antalya",
        title: "Casco antiguo de Antalya",
        summary:
          "Explora las calles históricas de Antalya y su litoral mediterráneo.",
        itinerary:
          "Entra en Kaleiçi por la Puerta de Adriano y baja a pie hasta el puerto antiguo.",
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
        summary:
          "Sehen Sie die weißen Kalksinterterrassen und die Ruinen oberhalb der Hänge.",
        itinerary:
          "Erkunden Sie Hierapolis und gehen Sie anschließend zu den Aussichtspunkten über den Terrassen.",
      },
      ru: {
        slug: "pamukkale-i-ierapolis",
        title: "Памуккале и Иераполис",
        summary: "Посмотрите белые травертиновые террасы и руины над ними.",
        itinerary:
          "Осмотрите Иераполис, затем пройдите к смотровым площадкам над травертинами.",
      },
      fr: {
        slug: "pamukkale-et-hierapolis",
        title: "Pamukkale et Hiérapolis",
        summary:
          "Découvrez les terrasses blanches de travertin et les ruines qui les surplombent.",
        itinerary:
          "Explorez Hiérapolis, puis rejoignez les belvédères qui donnent sur les terrasses.",
      },
      es: {
        slug: "pamukkale-e-hierapolis",
        title: "Pamukkale e Hierápolis",
        summary:
          "Descubre las terrazas blancas de Pamukkale y la antigua ciudad de Hierápolis.",
        itinerary:
          "Explora Hierápolis y continúa hacia los miradores que dominan las terrazas de travertino.",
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
        summary:
          "Entdecken Sie das antike Ephesos auf einem Ausflug in der Region Izmir.",
        itinerary:
          "Beginnen Sie in Selçuk und folgen Sie den antiken Straßen von Ephesos bis zur Celsus-Bibliothek.",
      },
      ru: {
        slug: "izmir-i-efes",
        title: "Измир и Эфес",
        summary:
          "Познакомьтесь с древним Эфесом на маршруте по региону Измира.",
        itinerary:
          "Начните в Сельчуке и пройдите по древним улицам Эфеса до библиотеки Цельса.",
      },
      fr: {
        slug: "izmir-et-ephese",
        title: "Izmir et Éphèse",
        summary:
          "Découvrez l’ancienne Éphèse lors d’une excursion dans la région d’Izmir.",
        itinerary:
          "Partez de Selçuk et suivez les rues antiques d’Éphèse jusqu’à la bibliothèque de Celsus.",
      },
      es: {
        slug: "esmirna-y-efeso",
        title: "Esmirna y Éfeso",
        summary:
          "Explora el patrimonio de Esmirna y la antigua ciudad de Éfeso.",
        itinerary:
          "Empieza en Selçuk y sigue las calles antiguas de Éfeso hasta la Biblioteca de Celso.",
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
        itinerary:
          "Starten Sie nahe der Marina, folgen Sie der Uferpromenade und beenden Sie den Spaziergang nahe der Altstadt.",
      },
      ru: {
        slug: "progulka-po-naberezhnoy-fethie",
        title: "Прогулка по набережной Фетхие",
        summary: "Пройдите пешком вдоль побережья Фетхие.",
        itinerary:
          "Начните у пристани, пройдите вдоль воды и закончите прогулку рядом со старым городом.",
      },
      fr: {
        slug: "promenade-front-de-mer-fethiye",
        title: "Promenade sur le front de mer de Fethiye",
        summary: "Découvrez le littoral de Fethiye à pied.",
        itinerary:
          "Commencez près de la marina, suivez la promenade au bord de l’eau et terminez près de la vieille ville.",
      },
      es: {
        slug: "paseo-maritimo-de-fethiye",
        title: "Paseo marítimo de Fethiye",
        summary: "Explora la costa urbana de Fethiye a pie.",
        itinerary:
          "Empieza cerca del puerto deportivo, recorre el paseo marítimo y termina cerca del casco antiguo.",
      },
      en: {
        slug: "fethiye-waterfront-walk",
        title: "Fethiye Waterfront Walk",
        summary: "A gentle walk along Fethiye’s harbour and seafront.",
        itinerary:
          "Start near the marina, follow the waterfront promenade and finish near the old town.",
      },
      tr: {
        slug: "fethiye-sahil-yuruyusu",
        title: "Fethiye Sahil Yürüyüşü",
        summary: "Fethiye Limanı ve sahilinde keyifli bir yürüyüş.",
        itinerary:
          "Marina çevresinden başlayıp sahil yolunu izleyin, yürüyüşü eski şehir yakınında tamamlayın.",
      },
    },
    kind: "activity",
  },
];

export const tours: Tour[] = [
  cappadociaBalloon,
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
        summary:
          "Entdecken Sie Istanbuls historische Halbinsel und das Viertel Sultanahmet.",
        itinerary:
          "Beginnen Sie in Sultanahmet und erkunden Sie die historischen Plätze und Sehenswürdigkeiten der Halbinsel.",
      },
      ru: {
        slug: "ekskursiya-po-istoricheskomu-poluostrovu",
        title: "Экскурсия по историческому полуострову",
        summary:
          "Откройте исторический полуостров Стамбула и район Султанахмет.",
        itinerary:
          "Начните в Султанахмете и пройдите по историческим площадям и достопримечательностям полуострова.",
      },
      fr: {
        slug: "excursion-peninsule-historique-istanbul",
        title: "Excursion dans la péninsule historique",
        summary:
          "Explorez la péninsule historique d’Istanbul et le quartier de Sultanahmet.",
        itinerary:
          "Partez de Sultanahmet et découvrez les places et les monuments de la péninsule.",
      },
      es: {
        slug: "excursion-peninsula-historica",
        title: "Excursión por la península histórica",
        summary:
          "Explora la península histórica de Estambul y el barrio de Sultanahmet.",
        itinerary:
          "Empieza en Sultanahmet y recorre las plazas históricas y los monumentos de la península.",
      },
      en: {
        slug: "historic-peninsula-tour",
        title: "Historic Peninsula Tour",
        summary: "Explore İstanbul’s historic peninsula and Sultanahmet.",
        itinerary:
          "Begin in Sultanahmet and explore the historic squares and landmarks of the peninsula.",
      },
      tr: {
        slug: "tarihi-yarimada-turu",
        title: "Yarımada Turu",
        summary: "İstanbul’un tarihi yarımadasını ve Sultanahmet’i keşfedin.",
        itinerary:
          "Sultanahmet’ten başlayıp yarımadanın tarihi meydanlarını ve önemli yapılarını keşfedin.",
      },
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
        itinerary:
          "Fahren Sie über den Bosporus und betrachten Sie die Gebäude und Sehenswürdigkeiten an den Ufern.",
      },
      ru: {
        slug: "kruiz-po-bosforu",
        title: "Круиз по Босфору",
        summary: "Посмотрите на Стамбул с воды во время прогулки на лодке.",
        itinerary:
          "Проплывите по Босфору и посмотрите на достопримечательности вдоль его берегов.",
      },
      fr: {
        slug: "croisiere-sur-le-bosphore",
        title: "Croisière sur le Bosphore",
        summary: "Découvrez Istanbul depuis l’eau lors d’une sortie en bateau.",
        itinerary:
          "Naviguez sur le Bosphore et admirez les monuments qui bordent ses rives.",
      },
      es: {
        slug: "crucero-por-el-bosforo",
        title: "Crucero por el Bósforo",
        summary: "Contempla Estambul desde el agua en un paseo en barco.",
        itinerary:
          "Navega por el Bósforo y observa los edificios y monumentos que bordean sus orillas.",
      },
      en: {
        slug: "bosphorus-cruise",
        title: "Bosphorus Cruise",
        summary: "See the city from the water on a Bosphorus boat trip.",
        itinerary:
          "Cruise along the Bosphorus and take in İstanbul’s waterfront landmarks.",
      },
      tr: {
        slug: "bogaz-turu",
        title: "Boğaz Turu",
        summary: "Bir tekne gezisiyle İstanbul’u Boğaz’dan görün.",
        itinerary:
          "Boğaz boyunca ilerleyip İstanbul’un kıyıdaki tarihi yapılarını seyredin.",
      },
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
        itinerary:
          "Entdecken Sie Museumssammlungen und historische Orte in der Altstadt.",
      },
      ru: {
        slug: "muzei-stambula",
        title: "Экскурсия по музеям Стамбула",
        summary: "Познакомьтесь с историей Стамбула через его музеи.",
        itinerary:
          "Посмотрите музейные коллекции и исторические места старого города.",
      },
      fr: {
        slug: "visite-musees-istanbul",
        title: "Visite des musées d’Istanbul",
        summary: "Découvrez l’histoire d’Istanbul à travers ses musées.",
        itinerary:
          "Découvrez les collections des musées et les sites historiques de la vieille ville.",
      },
      es: {
        slug: "excursion-museos-de-estambul",
        title: "Excursión por los museos de Estambul",
        summary: "Conoce la historia de Estambul a través de sus museos.",
        itinerary:
          "Explora colecciones de museos y lugares históricos en el casco antiguo.",
      },
      en: {
        slug: "istanbul-museum-tour",
        title: "İstanbul Museum Tour",
        summary: "Discover İstanbul’s history through its museums.",
        itinerary:
          "Explore museum collections and historic sites in the old city.",
      },
      tr: {
        slug: "istanbul-muze-turu",
        title: "Müze Turu",
        summary: "İstanbul’un geçmişini müzeleri üzerinden keşfedin.",
        itinerary:
          "Eski şehrin müze koleksiyonlarını ve tarihi duraklarını keşfedin.",
      },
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
        itinerary:
          "Setzen Sie auf die Inseln über und erkunden Sie ihre Straßen und das Ufer zu Fuß.",
      },
      ru: {
        slug: "ekskursiya-na-printsevy-ostrova",
        title: "Экскурсия на Принцевы острова",
        summary: "Выделите день на знакомство с Принцевыми островами.",
        itinerary:
          "Переправьтесь на острова и пройдитесь по их улицам и набережным.",
      },
      fr: {
        slug: "excursion-iles-des-princes",
        title: "Excursion aux îles des Princes",
        summary: "Partez à la journée découvrir les îles des Princes.",
        itinerary:
          "Traversez jusqu’aux îles et parcourez leurs rues et le littoral à pied.",
      },
      es: {
        slug: "excursion-islas-de-los-principes",
        title: "Excursión a las Islas de los Príncipes",
        summary: "Dedica un día a descubrir las Islas de los Príncipes.",
        itinerary:
          "Cruza a las islas y recorre a pie sus calles y paseos junto al mar.",
      },
      en: {
        slug: "princes-islands-tour",
        title: "Princes’ Islands Tour",
        summary: "Take a day trip to the Princes’ Islands.",
        itinerary:
          "Cross to the islands and explore their streets and waterfront on foot.",
      },
      tr: {
        slug: "adalar-turu",
        title: "Adalar Turu",
        summary: "Adalar’a günübirlik bir geziye katılın.",
        itinerary: "Adalar’a geçip sokakları ve sahili yürüyerek keşfedin.",
      },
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
        summary:
          "Verbringen Sie Zeit im Freien abseits des belebten Istanbuler Zentrums.",
        itinerary:
          "Besuchen Sie natürliche Schauplätze und machen Sie unterwegs Pausen.",
      },
      ru: {
        slug: "priroda-v-okrestnostyah-stambula",
        title: "Поездка на природу в окрестностях Стамбула",
        summary:
          "Проведите время на свежем воздухе вдали от оживлённого центра.",
        itinerary:
          "Посетите природные места и делайте остановки для отдыха по пути.",
      },
      fr: {
        slug: "excursion-nature-istanbul",
        title: "Excursion nature à Istanbul",
        summary:
          "Passez du temps en plein air, loin de l’animation du centre d’Istanbul.",
        itinerary:
          "Découvrez des espaces naturels et prévoyez des pauses le long du parcours.",
      },
      es: {
        slug: "excursion-naturaleza-estambul",
        title: "Excursión de naturaleza en Estambul",
        summary:
          "Pasa tiempo al aire libre lejos del bullicio del centro de Estambul.",
        itinerary:
          "Visita espacios naturales y haz pausas a lo largo de la ruta.",
      },
      en: {
        slug: "istanbul-nature-tour",
        title: "İstanbul Nature Tour",
        summary: "Spend time outdoors away from İstanbul’s busy centre.",
        itinerary: "Explore outdoor stops and take breaks along the route.",
      },
      tr: {
        slug: "istanbul-doga-turu",
        title: "Doğa Turu",
        summary:
          "İstanbul’un hareketli merkezinden uzaklaşıp doğada vakit geçirin.",
        itinerary: "Rota boyunca doğa duraklarını keşfedip molalar verin.",
      },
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
        summary:
          "Ein Fotoshooting in Istanbul in einem Kleid mit langer, fließender Schleppe.",
        itinerary:
          "Treffen Sie sich zur Aufnahme, wählen Sie die Kulisse und posieren Sie für die Fotos.",
      },
      ru: {
        slug: "fotosessiya-v-letyashchem-plate",
        title: "Фотосессия в летящем платье в Стамбуле",
        summary: "Фотосессия в Стамбуле в платье с длинным шлейфом.",
        itinerary:
          "Встретьтесь с командой, выберите место и примите участие в съёмке.",
      },
      fr: {
        slug: "seance-photo-robe-volante-istanbul",
        title: "Séance photo en robe volante à Istanbul",
        summary: "Une séance photo à Istanbul dans une robe à longue traîne.",
        itinerary:
          "Présentez-vous au rendez-vous, choisissez le cadre et prenez la pose.",
      },
      es: {
        slug: "sesion-fotografica-vestido-volador-estambul",
        title: "Sesión fotográfica con vestido volador en Estambul",
        summary:
          "Una sesión de fotos en Estambul con un vestido de larga cola.",
        itinerary:
          "Acude al encuentro, elige el escenario y posa para las fotografías.",
      },
      en: {
        slug: "istanbul-flying-dress",
        title: "İstanbul Flying Dress Experience",
        summary: "A flying-dress photography experience in İstanbul.",
        itinerary:
          "Meet for the shoot, choose the setting and pose for photographs.",
      },
      tr: {
        slug: "istanbul-ucan-elbise",
        title: "Uçan Elbise Turu",
        summary: "İstanbul’da uçan elbiseyle fotoğraf çekimi deneyimi.",
        itinerary:
          "Çekim için buluşun, mekânı belirleyip fotoğraf çekimine katılın.",
      },
    },
  },
  {
    id: "perge-aspendos",
    kind: "tour",
    destination: "antalya",
    gallery: [
      {
        photo: 1,
        alt: {
          en: "Rocky Antalya shore beside turquoise water",
          tr: "Turkuaz denizin kıyısındaki Antalya kayalıkları",
          es: "Costa rocosa de Antalya junto al mar turquesa",
          fr: "Côte rocheuse d’Antalya au bord d’une mer turquoise",
          ru: "Каменистый берег Антальи у бирюзового моря",
          de: "Felsküste von Antalya am türkisblauen Meer",
        },
      },
      {
        photo: 3,
        alt: {
          en: "A boat off the Antalya cliffs",
          tr: "Antalya falezlerinin açığında bir tekne",
          es: "Una embarcación frente a los acantilados de Antalya",
          fr: "Un bateau au large des falaises d’Antalya",
          ru: "Лодка у прибрежных скал Антальи",
          de: "Ein Boot vor den Klippen von Antalya",
        },
      },
      {
        photo: 4,
        alt: {
          en: "A small bay below a wooded hillside",
          tr: "Ağaçlık yamacın eteğindeki küçük bir koy",
          es: "Una pequeña cala al pie de una ladera arbolada",
          fr: "Une petite crique au pied d’une colline boisée",
          ru: "Небольшая бухта у подножия лесистого холма",
          de: "Eine kleine Bucht am Fuß eines bewaldeten Hangs",
        },
      },
      {
        photo: 6,
        alt: {
          en: "A beach between the sea and a steep mountain",
          tr: "Denizle sarp dağın arasındaki kumsal",
          es: "Una playa entre el mar y una montaña escarpada",
          fr: "Une plage entre la mer et une montagne escarpée",
          ru: "Пляж между морем и крутой горой",
          de: "Ein Strand zwischen dem Meer und einem steilen Berg",
        },
      },
    ],
    translations: {
      de: {
        slug: "tour-perge-und-aspendos",
        title: "Tour nach Perge und Aspendos",
        summary:
          "Erkunden Sie zwei antike Städte und das römische Theater von Aspendos.",
        itinerary:
          "Beginnen Sie in Perge und gehen Sie durch die antiken Säulenstraßen. Besuchen Sie anschließend in Aspendos das römische Theater und die Überreste der Stadt.",
        details: {
          overview: [
            "Perge und Aspendos zeigen zwei Seiten des Lebens im antiken Pamphylien. Die Route beginnt an den öffentlichen Plätzen von Perge und führt zum römischen Theater von Aspendos. Bühne und Zuschauerränge lassen erahnen, wie sich das Publikum hier versammelte.",
            "In Perge führt die Hauptstraße an den Überresten von Läden, Thermen und der Agora vorbei. Achten Sie auf den alten Wasserkanal in der Mitte der Straße. In Aspendos fallen die Höhe des Bühnengebäudes und die geschwungenen steinernen Sitzreihen ins Auge.",
            "Diese Tour eignet sich für alle, die archäologische Stätten gern zu Fuß erkunden. An beiden Stationen können Sie die Bauwerke aus der Nähe betrachten und nachvollziehen, welche Rolle sie im Leben der Stadt spielten.",
          ],
          stops: [
            {
              title: "Antike Stadt Perge",
              mapQuery: "Perge Antik Kenti, Antalya",
              description:
                "Beginnen Sie in der Säulenstraße und suchen Sie den Kanal, der einst in ihrer Mitte Wasser führte. Die Überreste der Agora und der römischen Thermen vermitteln einen Eindruck vom Alltag der Stadt. Achten Sie darauf, wie die breite Hauptstraße diese öffentlichen Orte miteinander verbindet.",
            },
            {
              title: "Römisches Theater von Aspendos",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description:
                "Weiter geht es zum römischen Theater von Aspendos. Betrachten Sie das Bühnengebäude von unten und richten Sie den Blick zu den geschwungenen steinernen Sitzreihen. Nach den Straßen von Perge sehen Sie hier ein Bauwerk, das Menschen zusammenbrachte.",
            },
          ],
          questions: [
            {
              icon: "route",
              title: "Welche Orte liegen auf der Route?",
              description:
                "Die Route umfasst die antike Stadt Perge und das römische Theater von Aspendos. Erkundigen Sie sich vor der Planung, ob Eintritt, Transport und eine Führung im Angebot enthalten sind.",
            },
            {
              icon: "meeting",
              title: "Wo ist der Treffpunkt?",
              description:
                "Lassen Sie sich den Treffpunkt und eine eventuelle Abholung für Ihren Termin vor der Abfahrt bestätigen.",
            },
            {
              icon: "essentials",
              title: "Was sollte ich mitbringen?",
              description:
                "An beiden Orten gehen Sie im Freien und teilweise auf unebenem Steinboden. Tragen Sie bequeme Schuhe und nehmen Sie Wasser und Sonnenschutz mit.",
            },
          ],
        },
      },
      ru: {
        slug: "ekskursiya-perge-i-aspendos",
        title: "Экскурсия в Перге и Аспендос",
        summary: "Посмотрите два античных города и римский театр Аспендоса.",
        itinerary:
          "Начните в Перге с прогулки по улицам с колоннадами. Затем отправляйтесь в Аспендос, чтобы увидеть римский театр и руины города.",
        details: {
          overview: [
            "Перге и Аспендос показывают разные стороны жизни античной Памфилии. Маршрут начинается среди общественных пространств Перге и продолжается в римском театре Аспендоса. Сцена и зрительские ряды позволяют представить, как здесь собиралась публика.",
            "В Перге пройдите по главной улице мимо остатков лавок, терм и агоры. Присмотритесь к каналу, по которому вода когда-то шла посередине улицы. В Аспендосе обратите внимание на высоту здания сцены и изгиб каменных рядов вокруг неё.",
            "Экскурсия подойдёт тем, кто любит осматривать археологические памятники пешком. На каждой остановке можно рассмотреть архитектуру и понять, какую роль эти места играли в жизни города.",
          ],
          stops: [
            {
              title: "Античный город Перге",
              mapQuery: "Perge Antik Kenti, Antalya",
              description:
                "Начните прогулку по улице с колоннадами и обратите внимание на старый водный канал посередине. Руины агоры и римских терм дают представление о повседневной жизни города. Посмотрите, как широкая улица связывает эти общественные места.",
            },
            {
              title: "Римский театр Аспендоса",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description:
                "Затем отправляйтесь к римскому театру Аспендоса. Посмотрите на здание сцены снизу и поднимите взгляд на каменные ряды, расположенные полукругом. После улиц Перге здесь можно увидеть здание, где жители города собирались вместе.",
            },
          ],
          questions: [
            {
              icon: "route",
              title: "Какие места входят в маршрут?",
              description:
                "Маршрут включает античный город Перге и римский театр Аспендоса. Перед поездкой уточните, входят ли в программу входные билеты, транспорт и услуги гида.",
            },
            {
              icon: "meeting",
              title: "Где мы встречаемся?",
              description:
                "Перед выездом уточните место встречи и возможность трансфера на выбранную дату.",
            },
            {
              icon: "essentials",
              title: "Что взять с собой?",
              description:
                "На обеих остановках предстоит ходить на открытом воздухе, местами по неровным камням. Наденьте удобную обувь, возьмите воду и средства защиты от солнца.",
            },
          ],
        },
      },
      fr: {
        slug: "excursion-perge-aspendos",
        title: "Excursion à Pergé et Aspendos",
        summary:
          "Explorez deux cités antiques et le théâtre romain d’Aspendos.",
        itinerary:
          "Commencez dans les rues à colonnades de Pergé. Poursuivez à Aspendos pour découvrir son théâtre romain et les vestiges de la ville.",
        details: {
          overview: [
            "Pergé et Aspendos racontent deux aspects de la vie dans l’ancienne Pamphylie. Le parcours commence dans les espaces publics de Pergé, puis se poursuit au théâtre romain d’Aspendos. L’ampleur de la scène et des gradins aide à imaginer le public qui s’y rassemblait.",
            "À Pergé, suivez la rue principale entre les vestiges des boutiques, des thermes et de l’agora. Prenez le temps de repérer le canal qui passe au milieu de la rue. À Aspendos, observez la hauteur du bâtiment de scène et la manière dont les gradins en pierre se déploient autour de lui.",
            "Cette excursion conviendra aux personnes qui aiment visiter des sites archéologiques à pied. Les deux étapes laissent du temps pour observer les bâtiments et comprendre leur rôle dans la vie de la cité.",
          ],
          stops: [
            {
              title: "Cité antique de Pergé",
              mapQuery: "Perge Antik Kenti, Antalya",
              description:
                "Commencez dans la rue à colonnades et repérez le canal qui passait en son milieu. Les vestiges de l’agora et des thermes romains donnent une idée de la vie quotidienne. En marchant, observez comment l’axe principal relie ces espaces publics.",
            },
            {
              title: "Théâtre romain d’Aspendos",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description:
                "Poursuivez au théâtre romain d’Aspendos. Observez le bâtiment de scène depuis le bas, puis levez les yeux vers les rangées de sièges en pierre. Après les rues de Pergé, vous découvrez un édifice conçu pour rassembler les habitants.",
            },
          ],
          questions: [
            {
              icon: "route",
              title: "Quels sites sont au programme ?",
              description:
                "L’itinéraire comprend la cité antique de Pergé et le théâtre romain d’Aspendos. Renseignez-vous sur les entrées, le transport et les éventuelles prestations de guidage avant votre départ.",
            },
            {
              icon: "meeting",
              title: "Où se trouve le point de rendez-vous ?",
              description:
                "Avant de partir, confirmez le point de rendez-vous et les modalités de prise en charge pour la date choisie.",
            },
            {
              icon: "essentials",
              title: "Que faut-il emporter ?",
              description:
                "Les deux sites se visitent à pied, en plein air et parfois sur des pierres irrégulières. Prévoyez des chaussures confortables, de l’eau et de quoi vous protéger du soleil.",
            },
          ],
        },
      },
      es: {
        slug: "excursion-perge-y-aspendos",
        title: "Excursión a Perge y Aspendos",
        summary:
          "Explora dos ciudades antiguas y el teatro romano de Aspendos.",
        itinerary:
          "Empieza en Perge y recorre sus calles porticadas. Continúa a Aspendos para visitar el teatro romano y las ruinas de la ciudad.",
        details: {
          overview: [
            "Perge y Aspendos muestran dos aspectos de la vida en la antigua Panfilia. La ruta comienza en los espacios públicos de Perge y continúa en el teatro romano de Aspendos. El escenario y las gradas ayudan a imaginar al público que se reunía allí.",
            "En Perge, recorre la calle principal entre los restos de tiendas, termas y el ágora. Fíjate en el antiguo canal que discurre por el centro de la calle. En Aspendos, detente a observar la altura del edificio escénico y las gradas de piedra que lo rodean.",
            "Esta excursión es adecuada si te gusta recorrer yacimientos arqueológicos a pie. Las dos paradas permiten observar la arquitectura y entender qué papel desempeñaba cada lugar en la vida de la ciudad.",
          ],
          stops: [
            {
              title: "Ciudad antigua de Perge",
              mapQuery: "Perge Antik Kenti, Antalya",
              description:
                "Empieza por la calle porticada y busca el canal que llevaba el agua por el centro. Los restos del ágora y las termas romanas dan una idea de cómo se organizaba la vida cotidiana. Observa cómo la avenida principal conecta esos espacios públicos.",
            },
            {
              title: "Teatro romano de Aspendos",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description:
                "Continúa hacia el teatro romano de Aspendos. Observa desde abajo el edificio del escenario y las filas curvas de asientos de piedra. Tras recorrer las calles de Perge, aquí puedes ver cómo una ciudad diseñaba un espacio para reunir a sus habitantes.",
            },
          ],
          questions: [
            {
              icon: "route",
              title: "¿Qué lugares se visitan?",
              description:
                "La ruta incluye la ciudad antigua de Perge y el teatro romano de Aspendos. Antes de hacer planes, consulta si el programa incluye las entradas, el transporte y el servicio de guía.",
            },
            {
              icon: "meeting",
              title: "¿Dónde nos encontramos?",
              description:
                "Antes de salir, confirma el punto de encuentro y las opciones de recogida para la fecha elegida.",
            },
            {
              icon: "essentials",
              title: "¿Qué debo llevar?",
              description:
                "En ambas paradas se camina al aire libre y hay tramos de piedra irregular. Lleva calzado cómodo, agua y protección solar.",
            },
          ],
        },
      },
      en: {
        slug: "perge-aspendos-tour",
        title: "Perge and Aspendos Tour",
        summary:
          "Explore two ancient cities and the Roman theatre at Aspendos.",
        itinerary:
          "Start in Perge and walk through the ancient city’s colonnaded streets. Continue to Aspendos to explore its Roman theatre and the remains of the surrounding city.",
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
              description:
                "Begin on the colonnaded street and look for the channel that once carried water through its centre. The remains of the agora and Roman baths give you a sense of how daily life was organised. As you walk, notice how the broad main street connects these public spaces.",
            },
            {
              title: "Aspendos Roman Theatre",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description:
                "Continue to the Roman theatre at Aspendos. Take in the stage building from below, then look up at the curved tiers of stone seating. The contrast with Perge is part of the route’s appeal: you move from the streets of a city to a building designed to bring its residents together.",
            },
          ],
          questions: [
            {
              icon: "route",
              title: "Which sites are on the route?",
              description:
                "The route takes in Perge Ancient City and the Roman theatre at Aspendos. Check the package details for admission fees, transport and any guided services before making plans.",
            },
            {
              icon: "meeting",
              title: "Where do we meet?",
              description:
                "Confirm the meeting point and any pickup arrangements for your chosen date before setting off.",
            },
            {
              icon: "essentials",
              title: "What should I bring?",
              description:
                "Both stops involve outdoor walking, including uneven stone surfaces. Wear comfortable walking shoes and bring water and sun protection.",
            },
          ],
        },
      },
      tr: {
        slug: "perge-aspendos-turu",
        title: "Perge ve Aspendos Turu",
        summary: "İki antik kenti ve Aspendos’un Roma tiyatrosunu keşfedin.",
        itinerary:
          "Perge’den başlayıp antik kentin sütunlu caddelerinde yürüyün. Ardından Aspendos’a geçerek Roma tiyatrosunu ve çevresindeki kent kalıntılarını görün.",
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
              description:
                "Sütunlu caddede yürümeye başlayın ve ortasından geçen eski su kanalına dikkat edin. Agora ve Roma hamamı kalıntıları, kentin günlük yaşamı hakkında fikir verir. Yürürken geniş ana caddenin bu kamusal alanları nasıl birbirine bağladığına bakın.",
            },
            {
              title: "Aspendos Roma Tiyatrosu",
              mapQuery: "Aspendos Antik Tiyatrosu, Serik",
              description:
                "Gezinin ikinci durağında Aspendos’un Roma tiyatrosuna geçin. Sahne binasını aşağıdan inceleyin ve kavis boyunca yükselen taş oturma sıralarına bakın. Perge’de gündelik hayatın geçtiği sokakları gördükten sonra burada bir kentin bir araya gelmek için nasıl bir yapı tasarladığını keşfedin.",
            },
          ],
          questions: [
            {
              icon: "route",
              title: "Rotada hangi duraklar var?",
              description:
                "Rota Perge Antik Kenti’ni ve Aspendos Roma Tiyatrosu’nu kapsıyor. Gezinizi planlamadan önce giriş ücretleri, ulaşım ve rehberlik için paket kapsamını kontrol edin.",
            },
            {
              icon: "meeting",
              title: "Buluşma noktası nerede?",
              description:
                "Yola çıkmadan önce seçtiğiniz tarih için buluşma noktasını ve varsa transfer ayrıntılarını teyit edin.",
            },
            {
              icon: "essentials",
              title: "Yanıma ne almalıyım?",
              description:
                "İki durakta da açık havada ve yer yer engebeli taş zeminde yürünüyor. Rahat yürüyüş ayakkabısı giyin, yanınıza su ve güneşten korunmak için gerekenleri alın.",
            },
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
        summary:
          "Verbinden Sie einen Spaziergang durch das antike Side mit einem Halt am Manavgat-Wasserfall.",
        itinerary:
          "Gehen Sie durch die antiken Straßen von Side zum Hafen. Am Manavgat-Wasserfall bleibt Zeit für einen Spaziergang und eine Pause am Fluss.",
      },
      ru: {
        slug: "ekskursiya-side-i-vodopad-manavgat",
        title: "Экскурсия в Сиде и к водопаду Манавгат",
        summary:
          "Совместите прогулку по древнему Сиде с остановкой у водопада Манавгат.",
        itinerary:
          "Пройдите по улицам древнего Сиде в сторону гавани. Затем отправляйтесь к водопаду Манавгат на прогулку и отдых у реки.",
      },
      fr: {
        slug: "excursion-side-cascade-manavgat",
        title: "Excursion à Sidé et à la cascade de Manavgat",
        summary:
          "Associez une promenade dans l’antique Sidé à une halte à la cascade de Manavgat.",
        itinerary:
          "Parcourez les rues antiques de Sidé jusqu’au port. Rejoignez ensuite la cascade de Manavgat pour une promenade et une pause au bord de la rivière.",
      },
      es: {
        slug: "excursion-side-y-cascada-de-manavgat",
        title: "Excursión a Side y la cascada de Manavgat",
        summary:
          "Combina un paseo por la antigua Side con una parada en la cascada de Manavgat.",
        itinerary:
          "Pasea por las calles antiguas de Side hacia el puerto. Continúa a la cascada de Manavgat para caminar y descansar junto al río.",
      },
      en: {
        slug: "side-manavgat-waterfall-tour",
        title: "Side and Manavgat Waterfall Tour",
        summary:
          "Pair a walk through ancient Side with a stop at Manavgat Waterfall.",
        itinerary:
          "Explore the ancient streets of Side and head towards the harbour. Continue to Manavgat Waterfall for a walk and a break beside the river.",
      },
      tr: {
        slug: "side-manavgat-selalesi-turu",
        title: "Side ve Manavgat Şelalesi Turu",
        summary:
          "Side Antik Kenti’ndeki yürüyüşü Manavgat Şelalesi’nde bir molayla tamamlayın.",
        itinerary:
          "Side’nin antik sokaklarında yürüyüp limana doğru ilerleyin. Ardından Manavgat Şelalesi’ne geçerek nehir kenarında yürüyüş yapın ve manzaraya karşı mola verin.",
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
        summary:
          "Erleben Sie den Köprüçay bei einer Raftingtour durch den Köprülü-Canyon.",
        itinerary:
          "Fahren Sie in den Köprülü-Canyon zum Rafting auf dem Köprüçay. Erkundigen Sie sich vor der Terminwahl nach den aktuellen Flussbedingungen und Teilnahmevoraussetzungen.",
      },
      ru: {
        slug: "rafting-v-kanone-kepryulyu",
        title: "Рафтинг в каньоне Кёпрюлю",
        summary: "Откройте реку Кёпрючай во время сплава по каньону Кёпрюлю.",
        itinerary:
          "Отправляйтесь в каньон Кёпрюлю для сплава по Кёпрючаю. Перед выбором даты уточните состояние реки и требования к участникам.",
      },
      fr: {
        slug: "rafting-canyon-koprulu",
        title: "Rafting dans le canyon de Köprülü",
        summary:
          "Découvrez la rivière Köprüçay lors d’une sortie de rafting dans le canyon de Köprülü.",
        itinerary:
          "Rejoignez le canyon de Köprülü pour une descente sur le Köprüçay. Avant de choisir une date, renseignez-vous sur l’état de la rivière et les conditions de participation.",
      },
      es: {
        slug: "rafting-en-el-canon-koprulu",
        title: "Rafting en el cañón de Köprülü",
        summary:
          "Descubre el río Köprüçay en una salida de rafting por el cañón de Köprülü.",
        itinerary:
          "Dirígete al cañón de Köprülü para hacer rafting en el Köprüçay. Consulta las condiciones del río y los requisitos de participación antes de elegir una fecha.",
      },
      en: {
        slug: "koprulu-canyon-rafting",
        title: "Köprülü Canyon Rafting",
        summary:
          "Experience the Köprüçay River from the water on a rafting outing in Köprülü Canyon.",
        itinerary:
          "Head to Köprülü Canyon for a rafting outing on the Köprüçay. Ask about current river conditions and participation requirements before choosing a date.",
      },
      tr: {
        slug: "koprulu-kanyon-rafting",
        title: "Köprülü Kanyon Rafting",
        summary:
          "Köprülü Kanyon’da rafting yaparak Köprüçay’ı su üzerinden keşfedin.",
        itinerary:
          "Köprüçay’da rafting yapmak için Köprülü Kanyon’a gidin. Tarih seçmeden önce nehrin güncel koşullarını ve etkinliğe katılım şartlarını öğrenin.",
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
        summary:
          "Verbinden Sie die antiken Straßen von Laodikeia mit den Travertinbecken der Kaklık-Höhle.",
        itinerary:
          "Spazieren Sie durch die Säulenstraßen von Laodikeia und besichtigen Sie die Ruinen. Folgen Sie anschließend dem Besucherweg der Kaklık-Höhle zu den Travertinformationen und Becken.",
      },
      ru: {
        slug: "ekskursiya-laodikiya-i-peshchera-kaklyk",
        title: "Экскурсия в Лаодикию и пещеру Каклык",
        summary:
          "Посмотрите античные улицы Лаодикии и травертиновые бассейны пещеры Каклык.",
        itinerary:
          "Пройдитесь по улицам Лаодикии с колоннадами и осмотрите руины. В пещере Каклык следуйте по дорожке, чтобы увидеть травертиновые образования и бассейны.",
      },
      fr: {
        slug: "excursion-laodicee-grotte-kaklik",
        title: "Excursion à Laodicée et à la grotte de Kaklık",
        summary:
          "Associez les rues antiques de Laodicée aux bassins de travertin de la grotte de Kaklık.",
        itinerary:
          "Promenez-vous dans les rues à colonnades de Laodicée et découvrez les vestiges. À Kaklık, suivez le parcours de visite pour observer les bassins et les formations de travertin.",
      },
      es: {
        slug: "excursion-laodicea-y-cueva-de-kaklik",
        title: "Excursión a Laodicea y la cueva de Kaklık",
        summary:
          "Combina las calles antiguas de Laodicea con las pozas de travertino de la cueva de Kaklık.",
        itinerary:
          "Pasea por las calles porticadas de Laodicea y explora las ruinas. Después, sigue el sendero de la cueva de Kaklık para observar las formaciones de travertino y sus pozas.",
      },
      en: {
        slug: "laodikeia-kaklik-cave-tour",
        title: "Laodikeia and Kaklık Cave Tour",
        summary:
          "Pair the ancient streets of Laodikeia with the travertine pools inside Kaklık Cave.",
        itinerary:
          "Walk along Laodikeia’s colonnaded streets and explore the remains of the ancient city. Continue to Kaklık Cave to see the travertine formations and pools along the visitor walkway.",
      },
      tr: {
        slug: "laodikeia-kaklik-magarasi-turu",
        title: "Laodikeia ve Kaklık Mağarası Turu",
        summary:
          "Laodikeia’nın antik sokaklarını ve Kaklık Mağarası’nın traverten havuzlarını aynı rotada keşfedin.",
        itinerary:
          "Laodikeia’nın sütunlu caddelerinde yürüyüp antik kentin kalıntılarını inceleyin. Ardından Kaklık Mağarası’na geçerek ziyaretçi yolundan traverten oluşumlarını ve havuzları görün.",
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
        summary:
          "Entdecken Sie das antike Tripolis und die Straßen und Webereigeschäfte von Buldan.",
        itinerary:
          "Beginnen Sie mit den Ruinen von Tripolis. Fahren Sie dann nach Buldan, spazieren Sie durch den historischen Ortskern und sehen Sie sich die Textilien in den Läden an.",
      },
      ru: {
        slug: "tripolis-i-tkachestvo-buldana",
        title: "Триполис и ткацкие традиции Булдана",
        summary:
          "Посетите античный Триполис, исторические улицы и ткацкие лавки Булдана.",
        itinerary:
          "Начните с руин Триполиса, затем отправляйтесь в Булдан. Прогуляйтесь по историческому центру и познакомьтесь с местными тканями в торговых рядах.",
      },
      fr: {
        slug: "circuit-tripolis-tissage-buldan",
        title: "Circuit de Tripolis et des tissages de Buldan",
        summary:
          "Explorez la cité antique de Tripolis et les boutiques de tissage de Buldan.",
        itinerary:
          "Commencez dans les ruines de Tripolis, puis rejoignez Buldan. Parcourez le centre historique et découvrez les textiles locaux dans les boutiques du quartier des tisserands.",
      },
      es: {
        slug: "ruta-tripolis-y-tejidos-de-buldan",
        title: "Ruta de Trípolis y los tejidos de Buldan",
        summary:
          "Explora la antigua ciudad de Trípolis y las calles y tiendas de tejidos de Buldan.",
        itinerary:
          "Empieza entre las ruinas de Trípolis y continúa a Buldan. Recorre el centro histórico y descubre los tejidos locales en las tiendas del bazar.",
      },
      en: {
        slug: "tripolis-buldan-weaving-tour",
        title: "Tripolis and Buldan Weaving Route",
        summary:
          "Explore the ancient city of Tripolis and Buldan’s streets and weaving shops.",
        itinerary:
          "Begin among the ruins of Tripolis, then continue to Buldan. Walk through the historic centre and browse local textiles in the weaving quarter.",
      },
      tr: {
        slug: "tripolis-buldan-dokuma-rotasi",
        title: "Tripolis ve Buldan Dokuma Rotası",
        summary:
          "Tripolis Antik Kenti’ni ve Buldan’ın dokuma çarşısını keşfedin.",
        itinerary:
          "Tripolis’in antik kalıntılarından başlayıp Buldan’a geçin. Tarihi merkezde yürüyün ve çarşıdaki dükkânlarda yöresel dokumaları inceleyin.",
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
        summary:
          "Entdecken Sie die roten Mineralquellen von Karahayıt in Ruhe.",
        itinerary:
          "Spazieren Sie an der Quelle Kırmızı Su entlang und achten Sie auf die Farbe der Mineralablagerungen. Wenn Sie in einem Thermalbecken baden möchten, prüfen Sie vorher die Möglichkeiten und Zugangsbedingungen.",
      },
      ru: {
        slug: "termalnyy-otdyh-v-karahayyte",
        title: "Термальная прогулка в Карахайыте",
        summary:
          "Познакомьтесь с красными минеральными источниками Карахайыта без спешки.",
        itinerary:
          "Пройдитесь возле источника Кырмызы Су и обратите внимание на цвет минеральных отложений. Если хотите посетить термальный бассейн, заранее уточните варианты и правила посещения.",
      },
      fr: {
        slug: "pause-thermale-karahayit",
        title: "Pause thermale à Karahayıt",
        summary:
          "Prenez le temps de découvrir les sources minérales rouges de Karahayıt.",
        itinerary:
          "Promenez-vous près de la source de Kırmızı Su et observez la couleur des dépôts minéraux. Si vous souhaitez profiter d’un bassin thermal, vérifiez les conditions d’accès et les installations avant votre visite.",
      },
      es: {
        slug: "pausa-termal-en-karahayit",
        title: "Pausa termal en Karahayıt",
        summary:
          "Descubre con calma los manantiales minerales rojizos de Karahayıt.",
        itinerary:
          "Pasea por el manantial Kırmızı Su y observa el color de los depósitos minerales. Si quieres usar una piscina termal, consulta antes las instalaciones y condiciones de acceso.",
      },
      en: {
        slug: "karahayit-thermal-break",
        title: "Karahayıt Thermal Break",
        summary:
          "Spend time around Karahayıt’s red mineral springs at an unhurried pace.",
        itinerary:
          "Walk around the Kırmızı Su spring and look at the colour of the mineral deposits. If you’d like to use a thermal pool, check access and facility options before your visit.",
      },
      tr: {
        slug: "karahayit-termal-molasi",
        title: "Karahayıt Termal Molası",
        summary:
          "Karahayıt’ın Kırmızı Su çevresini sakin bir tempoda keşfedin.",
        itinerary:
          "Kırmızı Su kaynağı çevresinde yürüyüp mineral birikimlerinin renklerine bakın. Termal havuza girmek isterseniz ziyaret öncesinde tesis seçeneklerini ve giriş koşullarını öğrenin.",
      },
    },
  },
  ...activities,
  {
    id: "blue-tour",
    kind: "tour",
    destination: "cappadocia",
    photo: 4,
    durationHours: 8,
    translations: {
      de: {
        slug: "blaue-tour-kappadokien",
        title: "Blaue Tour durch Kappadokien",
        summary:
          "Entdecken Sie den Süden Kappadokiens mit den Gassen von Mustafapaşa, den Mosaiken von Sobessos und einer Wanderung im Soğanlı-Tal.",
        itinerary:
          "Die Blaue Tour führt zu weniger besuchten Orten im Süden Kappadokiens. Im Soğanlı-Tal wandern Sie etwa eine Stunde auf rund drei Kilometern an historischen Kirchen und alten Gebäuden vorbei. Ihr Guide erklärt Ihnen die Geschichte der Orte entlang des Weges.",
        details: {
          overview: [
            "Die Blaue Tour führt zu weniger besuchten Orten im Süden Kappadokiens. Im Soğanlı-Tal wandern Sie etwa eine Stunde auf rund drei Kilometern an historischen Kirchen und alten Gebäuden vorbei. Ihr Guide erklärt Ihnen die Geschichte der Orte entlang des Weges.",
            "Nach der Wanderung essen Sie in einem Restaurant vor Ort zu Mittag. Anschließend besuchen Sie das Kloster Keşlik. Die Fahrt zwischen den Stationen und der Transfer von und zum Hotel sind organisiert.",
          ],
          stops: [
            {
              title: "Mustafapaşa (Sinassos)",
              description:
                "Um 09:30 Uhr werden Sie am Hotel abgeholt. In Mustafapaşa sehen Sie Beispiele der griechischen und türkischen Architektur aus der Zeit, als beide Gemeinschaften dort bis 1924 zusammenlebten.",
              mapQuery: "Mustafapaşa, Ürgüp, Nevşehir",
            },
            {
              title: "Sobessos",
              description:
                "Der nächste Halt ist die rund 1.700 Jahre alte antike Stadt Sobessos. Die 2002 entdeckten Ruinen zeigen Spuren des Oströmischen Reiches. Bei der Besichtigung sehen Sie die erhaltenen Mosaike.",
              mapQuery: "Sobessos Ancient City, Ürgüp",
            },
            {
              title: "Soğanlı-Tal und Mittagessen",
              description:
                "Im Soğanlı-Tal, einem der ältesten Siedlungsgebiete Kappadokiens, wandern Sie rund drei Kilometer in etwa einer Stunde. Ihr Guide erzählt von den historischen Kirchen und alten Gebäuden entlang des Weges. Danach essen Sie in einem Restaurant vor Ort zu Mittag.",
              mapQuery: "Soğanlı Valley, Yeşilhisar",
            },
            {
              title: "Kloster Keşlik",
              description:
                "Nach dem Mittagessen besuchen Sie das Kloster Keşlik im Dorf Cemil. Anschließend geht es zurück zum Hotel, das Sie gegen 17:30 Uhr erreichen.",
              mapQuery: "Keşlik Monastery, Cemil, Ürgüp",
            },
          ],
          coverage: {
            included: [
              "Abholung am Hotel",
              "Professionelle englischsprachige Reiseleitung",
              "Fahrt im klimatisierten Kleinbus",
              "Eintrittsgelder",
              "Mittagessen",
              "Rückfahrt zum Hotel",
            ],
            excluded: ["Persönliche Ausgaben"],
          },
        },
      },
      ru: {
        slug: "siniy-tur-kappadokii",
        title: "Синий тур по Каппадокии",
        summary:
          "Откройте для себя юг Каппадокии: архитектуру Мустафапаши, мозаики Собессоса и тропы долины Соанлы.",
        itinerary:
          "Синий тур знакомит с менее посещаемыми местами южной Каппадокии. В долине Соанлы вы пройдёте около трёх километров примерно за час. По пути гид расскажет об исторических церквях и старинных постройках.",
        details: {
          overview: [
            "Синий тур знакомит с менее посещаемыми местами южной Каппадокии. В долине Соанлы вы пройдёте около трёх километров примерно за час. По пути гид расскажет об исторических церквях и старинных постройках.",
            "После прогулки вас ждёт обед в местном ресторане, а затем посещение монастыря Кешлик. В тур входит транспорт между остановками и трансфер из отеля и обратно.",
          ],
          stops: [
            {
              title: "Мустафапаша (Синасос)",
              description:
                "В 09:30 вас заберут из отеля. Первая остановка — Мустафапаша, где можно увидеть образцы архитектуры греческой и турецкой общин, которые жили здесь вместе до 1924 года.",
              mapQuery: "Mustafapaşa, Ürgüp, Nevşehir",
            },
            {
              title: "Собессос",
              description:
                "Затем вы посетите Собессос, древний город возрастом около 1700 лет. Его обнаружили в 2002 году. Среди сохранившихся следов Восточной Римской империи вы увидите мозаики.",
              mapQuery: "Sobessos Ancient City, Ürgüp",
            },
            {
              title: "Долина Соанлы и обед",
              description:
                "В долине Соанлы, одном из старейших районов расселения в Каппадокии, вы пройдёте около трёх километров примерно за час. Гид расскажет об исторических церквях и старых зданиях вдоль маршрута. После прогулки вы пообедаете в местном ресторане.",
              mapQuery: "Soğanlı Valley, Yeşilhisar",
            },
            {
              title: "Монастырь Кешлик",
              description:
                "После обеда вы посетите монастырь Кешлик в деревне Джемиль. После последней остановки вы вернётесь в отель примерно к 17:30.",
              mapQuery: "Keşlik Monastery, Cemil, Ürgüp",
            },
          ],
          coverage: {
            included: [
              "Трансфер из отеля",
              "Профессиональный англоговорящий гид",
              "Поездка на микроавтобусе с кондиционером",
              "Входные билеты",
              "Обед",
              "Трансфер обратно в отель",
            ],
            excluded: ["Личные расходы"],
          },
        },
      },
      fr: {
        slug: "circuit-bleu-cappadoce",
        title: "Circuit bleu de Cappadoce",
        summary:
          "Découvrez le sud de la Cappadoce, de l’architecture de Mustafapaşa et des mosaïques de Sobessos aux sentiers de la vallée de Soğanlı.",
        itinerary:
          "Le circuit bleu vous emmène dans des lieux moins fréquentés du sud de la Cappadoce. Vous parcourez environ trois kilomètres en une heure dans la vallée de Soğanlı, où votre guide vous présente les églises historiques et les anciennes constructions.",
        details: {
          overview: [
            "Le circuit bleu vous emmène dans des lieux moins fréquentés du sud de la Cappadoce. Vous parcourez environ trois kilomètres en une heure dans la vallée de Soğanlı, où votre guide vous présente les églises historiques et les anciennes constructions.",
            "Après la marche, vous déjeunez dans un restaurant local, puis visitez le monastère de Keşlik. Les déplacements entre les étapes et les transferts depuis et vers votre hôtel sont compris.",
          ],
          stops: [
            {
              title: "Mustafapaşa (Sinassos)",
              description:
                "Nous viendrons vous chercher à votre hôtel à 09 h 30. À Mustafapaşa, vous découvrirez l’architecture laissée par les communautés grecque et turque qui ont vécu ensemble dans le village jusqu’en 1924.",
              mapQuery: "Mustafapaşa, Ürgüp, Nevşehir",
            },
            {
              title: "Sobessos",
              description:
                "Nous visiterons ensuite Sobessos, une cité antique vieille d’environ 1 700 ans, découverte en 2002. Parmi les vestiges de l’Empire romain d’Orient, vous pourrez observer les mosaïques qui ont été conservées.",
              mapQuery: "Sobessos Ancient City, Ürgüp",
            },
            {
              title: "Vallée de Soğanlı et déjeuner",
              description:
                "Dans la vallée de Soğanlı, l’un des plus anciens lieux de peuplement de Cappadoce, nous marcherons environ trois kilomètres en une heure. Votre guide vous présentera les églises historiques et les anciens bâtiments sur le chemin. Nous déjeunerons ensuite dans un restaurant local.",
              mapQuery: "Soğanlı Valley, Yeşilhisar",
            },
            {
              title: "Monastère de Keşlik",
              description:
                "Après le déjeuner, nous visiterons le monastère de Keşlik, dans le village de Cemil. Après cette dernière étape, vous serez de retour à votre hôtel vers 17 h 30.",
              mapQuery: "Keşlik Monastery, Cemil, Ürgüp",
            },
          ],
          coverage: {
            included: [
              "Prise en charge à l’hôtel",
              "Guide professionnel anglophone",
              "Transport en minibus climatisé",
              "Frais d’entrée",
              "Déjeuner",
              "Retour à l’hôtel",
            ],
            excluded: ["Dépenses personnelles"],
          },
        },
      },
      es: {
        slug: "excursion-azul-capadocia",
        title: "Excursión Azul de Capadocia",
        summary:
          "Descubre el sur de Capadocia entre la arquitectura de Mustafapaşa, los mosaicos de Sobessos y los senderos del valle de Soğanlı.",
        itinerary:
          "La Excursión Azul recorre lugares menos visitados del sur de Capadocia. Caminarás unos tres kilómetros en cerca de una hora por el valle de Soğanlı, donde tu guía te hablará de las iglesias históricas y los edificios antiguos del recorrido.",
        details: {
          overview: [
            "La Excursión Azul recorre lugares menos visitados del sur de Capadocia. Caminarás unos tres kilómetros en cerca de una hora por el valle de Soğanlı, donde tu guía te hablará de las iglesias históricas y los edificios antiguos del recorrido.",
            "Después de la caminata, almorzarás en un restaurante local y visitarás el monasterio de Keşlik. La excursión incluye los traslados entre las paradas y el transporte de ida y vuelta desde el hotel.",
          ],
          stops: [
            {
              title: "Mustafapaşa (Sinassos)",
              description:
                "Te recogeremos en tu hotel a las 09:30. En Mustafapaşa verás ejemplos de la arquitectura que dejaron las comunidades griega y turca, que convivieron allí hasta 1924.",
              mapQuery: "Mustafapaşa, Ürgüp, Nevşehir",
            },
            {
              title: "Sobessos",
              description:
                "La siguiente parada es Sobessos, una ciudad antigua de unos 1.700 años de antigüedad que fue descubierta en 2002. Entre los vestigios del Imperio romano de Oriente, podrás ver los mosaicos que se han conservado.",
              mapQuery: "Sobessos Ancient City, Ürgüp",
            },
            {
              title: "Valle de Soğanlı y almuerzo",
              description:
                "En el valle de Soğanlı, una de las zonas habitadas más antiguas de Capadocia, caminarás unos tres kilómetros en aproximadamente una hora. El guía te hablará de las iglesias históricas y los edificios antiguos que encontrarás en el camino. Al terminar, almorzarás en un restaurante local.",
              mapQuery: "Soğanlı Valley, Yeşilhisar",
            },
            {
              title: "Monasterio de Keşlik",
              description:
                "Después del almuerzo, visitarás el monasterio de Keşlik en el pueblo de Cemil. Tras esta última parada, regresarás a tu hotel hacia las 17:30.",
              mapQuery: "Keşlik Monastery, Cemil, Ürgüp",
            },
          ],
          coverage: {
            included: [
              "Recogida en el hotel",
              "Guía profesional de habla inglesa",
              "Transporte en minibús con aire acondicionado",
              "Entradas",
              "Almuerzo",
              "Regreso al hotel",
            ],
            excluded: ["Gastos personales"],
          },
        },
      },
      en: {
        slug: "cappadocia-blue-tour",
        title: "Cappadocia Blue Tour",
        summary:
          "Explore southern Cappadocia through the architecture of Mustafapaşa, the mosaics of Sobessos and the walking trails of the Soğanlı Valley.",
        itinerary:
          "The Blue Tour takes you to quieter places in southern Cappadocia. Spend about an hour walking three kilometres through the Soğanlı Valley while your guide tells you about its historic churches and old buildings.",
        details: {
          overview: [
            "The Blue Tour takes you to quieter places in southern Cappadocia. Spend about an hour walking three kilometres through the Soğanlı Valley while your guide tells you about its historic churches and old buildings.",
            "After the walk, stop for lunch at a local restaurant before visiting Keşlik Monastery. Transport between stops and pickup and drop-off at your hotel are included.",
          ],
          stops: [
            {
              title: "Mustafapaşa (Sinassos)",
              description:
                "We’ll pick you up from your hotel at 09:30 and head to Mustafapaşa, also known as Sinassos. Here you’ll see architecture left by the Greek and Turkish communities that lived side by side until 1924.",
              mapQuery: "Mustafapaşa, Ürgüp, Nevşehir",
            },
            {
              title: "Sobessos",
              description:
                "Next, we’ll visit Sobessos, an ancient city about 1,700 years old that was discovered in 2002. You’ll see the surviving mosaics among the remains of the Eastern Roman settlement.",
              mapQuery: "Sobessos Ancient City, Ürgüp",
            },
            {
              title: "Soğanlı Valley and Lunch",
              description:
                "We’ll walk around three kilometres in about an hour through the Soğanlı Valley, one of the oldest areas of settlement in Cappadocia. Your guide will explain the history of the churches and old buildings along the way. After the walk, we’ll stop for lunch at a local restaurant.",
              mapQuery: "Soğanlı Valley, Yeşilhisar",
            },
            {
              title: "Keşlik Monastery",
              description:
                "After lunch, we’ll visit Keşlik Monastery in Cemil village. This is our last stop, and we’ll take you back to your hotel at around 17:30.",
              mapQuery: "Keşlik Monastery, Cemil, Ürgüp",
            },
          ],
          coverage: {
            included: [
              "Hotel pickup",
              "Professional English-speaking tour guide",
              "Air-conditioned passenger van",
              "Entrance fees",
              "Lunch",
              "Hotel drop-off",
            ],
            excluded: ["Personal expenses"],
          },
        },
      },
      tr: {
        slug: "kapadokya-mavi-tur",
        title: "Kapadokya Mavi Tur",
        summary:
          "Mustafapaşa’nın tarihi mimarisini ve Sobessos’un mozaiklerini görün, Soğanlı Vadisi’nde rehber eşliğinde yürüyün.",
        itinerary:
          "Kapadokya Mavi Tur, bölgenin güneyinde daha az ziyaret edilen durakları bir araya getiriyor. Soğanlı Vadisi’nde yaklaşık bir saat süren üç kilometrelik yürüyüşte rehberiniz, yol üzerindeki tarihi kiliseleri ve eski yapıları anlatacak.",
        details: {
          overview: [
            "Kapadokya Mavi Tur, bölgenin güneyinde daha az ziyaret edilen durakları bir araya getiriyor. Soğanlı Vadisi’nde yaklaşık bir saat süren üç kilometrelik yürüyüşte rehberiniz, yol üzerindeki tarihi kiliseleri ve eski yapıları anlatacak.",
            "Yürüyüşün ardından yerel bir restoranda öğle yemeği yiyecek, sonrasında Keşlik Manastırı’nı ziyaret edeceksiniz. Otel transferleri ve duraklar arasındaki ulaşım tur kapsamında.",
          ],
          stops: [
            {
              title: "Mustafapaşa (Sinassos)",
              description:
                "Saat 09.30’da otelinizden alındıktan sonra ilk durak olan Mustafapaşa’ya (Sinassos) gideceksiniz. Burada 1924’e kadar bir arada yaşayan Rum ve Türk topluluklarının bıraktığı mimari örnekleri göreceksiniz.",
              mapQuery: "Mustafapaşa, Ürgüp, Nevşehir",
            },
            {
              title: "Sobessos",
              description:
                "Bir sonraki durağınız 2002’de keşfedilen yaklaşık 1.700 yıllık Sobessos Antik Kenti. Doğu Roma İmparatorluğu’nun izlerini taşıyan kalıntılar arasında günümüze ulaşan mozaikleri göreceksiniz.",
              mapQuery: "Sobessos Ancient City, Ürgüp",
            },
            {
              title: "Soğanlı Vadisi ve Öğle Yemeği",
              description:
                "Kapadokya’nın en eski yerleşim alanlarından biri olan Soğanlı Vadisi’nde yaklaşık bir saatte üç kilometre yürüyeceksiniz. Rehberiniz vadi boyunca karşınıza çıkan tarihi kiliseleri ve eski yapıları anlatacak. Yürüyüşün sonunda yerel bir restoranda öğle yemeği yiyeceksiniz.",
              mapQuery: "Soğanlı Valley, Yeşilhisar",
            },
            {
              title: "Keşlik Manastırı",
              description:
                "Öğle yemeğinden sonra Cemil Köyü’ndeki Keşlik Manastırı’nı ziyaret edeceksiniz. Bu son durağın ardından yaklaşık 17.30’da otelinize döneceksiniz.",
              mapQuery: "Keşlik Monastery, Cemil, Ürgüp",
            },
          ],
          coverage: {
            included: [
              "Otelden alma",
              "İngilizce konuşan profesyonel tur rehberi",
              "Klimalı minibüsle ulaşım",
              "Giriş ücretleri",
              "Öğle yemeği",
              "Otele dönüş transferi",
            ],
            excluded: ["Kişisel harcamalar"],
          },
        },
      },
    },
  },
  {
    id: "red-tour",
    kind: "tour",
    destination: "cappadocia",
    photo: 5,
    translations: {
      de: {
        slug: "rote-tour-kappadokien",
        title: "Rote Tagestour durch Kappadokien",
        summary:
          "Entdecken Sie Kappadokien an einem Tag mit den Feenkaminen von Paşabağları, dem Freilichtmuseum Zelve und einer Töpferwerkstatt in Avanos.",
        itinerary:
          "Die Rote Tour führt an einem Tag zu fünf Stationen in Kappadokien. Ihr Guide begleitet Sie zu Felsformationen und ehemaligen Rückzugsorten frühchristlicher Mönche. In Avanos sehen Sie zu, wie Keramik entsteht, und können sich selbst an der Töpferscheibe versuchen.",
        details: {
          overview: [
            "Die Rote Tour führt an einem Tag zu fünf Stationen in Kappadokien. Ihr Guide begleitet Sie zu Felsformationen und ehemaligen Rückzugsorten frühchristlicher Mönche. In Avanos sehen Sie zu, wie Keramik entsteht, und können sich selbst an der Töpferscheibe versuchen.",
            "Zum Mittagessen gibt es ein Menü in einem Restaurant vor Ort. Nach der Aussichtspause in Esentepe werden Sie zu Ihrem Hotel zurückgebracht.",
          ],
          stops: [
            {
              title: "Tal der Mönche (Paşabağları)",
              description:
                "In Paşabağları sehen Sie hohe Feenkamine, von denen einige mehrere steinerne Kappen tragen. In den Felsen sind Höhlen verborgen, die frühchristliche Mönche nutzten.",
              mapQuery: "Paşabağları, Kapadokya",
            },
            {
              title: "Tal der Fantasie",
              description:
                "Schauen Sie sich die ungewöhnlichen Felsformationen an. Je nach Blickwinkel können Sie darin unterschiedliche, manchmal überraschende Formen erkennen.",
              mapQuery: "Imagination Valley, Cappadocia",
            },
            {
              title: "Freilichtmuseum Zelve",
              description:
                "Das heutige Freilichtmuseum war einst ein Rückzugsort frühchristlicher Mönche. Zwischen den hohen Feenkaminen haben Sie etwa eine Stunde Zeit für den Besuch.",
              mapQuery: "Zelve Open Air Museum, Nevşehir",
            },
            {
              title: "Töpferwerkstatt und Mittagessen in Avanos",
              description:
                "In einer Werkstatt sehen Sie, wie Töpferwaren und Keramik hergestellt werden, und können das Töpfern selbst ausprobieren. Anschließend gibt es in einem Restaurant vor Ort ein Menü, bei dem Sie den Hauptgang nach Ihren Vorlieben auswählen können.",
              mapQuery: "Avanos pottery workshops, Nevşehir",
            },
            {
              title: "Panorama-Aussichtspunkt Esentepe",
              description:
                "Ihr Guide erklärt, was Sie vom Aussichtspunkt aus sehen. Der etwa 30-minütige Halt gibt Ihnen Zeit für Panoramafotos. Danach bringen wir Sie zurück zum Hotel.",
              mapQuery: "Esentepe Panoramic Viewpoint, Göreme",
            },
          ],
          coverage: {
            included: [
              "Abholung am Hotel",
              "Professionelle englischsprachige Reiseleitung",
              "Fahrt im klimatisierten Kleinbus",
              "Eintrittsgelder",
              "Mittagessen im Restaurant",
              "Rückfahrt zum Hotel",
            ],
            excluded: ["Persönliche Ausgaben", "Trinkgeld für Guide und Fahrer"],
          },
        },
      },
      ru: {
        slug: "krasnyy-tur-kappadokii",
        title: "Красный тур по Каппадокии на один день",
        summary:
          "Откройте Каппадокию за один день: скальные столбы Пашабаглары, музей под открытым небом Зельве и гончарная мастерская в Аваносе.",
        itinerary:
          "Красный тур знакомит с пятью местами Каппадокии за один день. Гид покажет необычные скальные образования и места, где уединялись раннехристианские монахи. В Аваносе вы увидите работу гончара и сможете сами попробовать слепить изделие.",
        details: {
          overview: [
            "Красный тур знакомит с пятью местами Каппадокии за один день. Гид покажет необычные скальные образования и места, где уединялись раннехристианские монахи. В Аваносе вы увидите работу гончара и сможете сами попробовать слепить изделие.",
            "В местном ресторане вас ждёт обед с меню. После остановки на смотровой площадке Эсентепе вас отвезут обратно в отель.",
          ],
          stops: [
            {
              title: "Долина монахов (Пашабаглары)",
              description:
                "В Пашабаглары вы увидите высокие скальные столбы, у некоторых из которых несколько каменных шапок. В скалах скрыты пещеры, которыми пользовались раннехристианские монахи.",
              mapQuery: "Paşabağları, Kapadokya",
            },
            {
              title: "Долина воображения",
              description:
                "Рассмотрите необычные скальные образования. Попробуйте найти среди них знакомые или забавные силуэты.",
              mapQuery: "Imagination Valley, Cappadocia",
            },
            {
              title: "Музей под открытым небом Зельве",
              description:
                "Когда-то раннехристианские монахи уединялись здесь среди скал. Сегодня это музей под открытым небом, где можно увидеть высокие скальные столбы. На посещение отводится около часа.",
              mapQuery: "Zelve Open Air Museum, Nevşehir",
            },
            {
              title: "Гончарная мастерская и обед в Аваносе",
              description:
                "В мастерской вам покажут, как делают глиняные и керамические изделия, и предложат самим попробовать гончарное ремесло. Затем вы пообедаете в местном ресторане. Обед подают по комплексному меню с возможностью выбрать основное блюдо.",
              mapQuery: "Avanos pottery workshops, Nevşehir",
            },
            {
              title: "Панорамная площадка Эсентепе",
              description:
                "На смотровой площадке гид расскажет, какие места видны с высоты. Остановка займёт около 30 минут, включая время на панорамные фотографии. Затем вас отвезут в отель.",
              mapQuery: "Esentepe Panoramic Viewpoint, Göreme",
            },
          ],
          coverage: {
            included: [
              "Трансфер из отеля",
              "Профессиональный англоговорящий гид",
              "Поездка на микроавтобусе с кондиционером",
              "Входные билеты",
              "Обед в ресторане",
              "Трансфер обратно в отель",
            ],
            excluded: ["Личные расходы", "Чаевые гиду и водителю"],
          },
        },
      },
      fr: {
        slug: "circuit-rouge-cappadoce",
        title: "Circuit rouge d’une journée en Cappadoce",
        summary:
          "Découvrez la Cappadoce en une journée, des cheminées de fées de Paşabağları au musée de Zelve et aux ateliers de poterie d’Avanos.",
        itinerary:
          "Le circuit rouge réunit cinq étapes en une journée. Votre guide vous fait découvrir des formations rocheuses et d’anciens lieux de retraite de moines des débuts du christianisme. À Avanos, vous assistez à une démonstration de poterie et pouvez vous essayer au tournage.",
        details: {
          overview: [
            "Le circuit rouge réunit cinq étapes en une journée. Votre guide vous fait découvrir des formations rocheuses et d’anciens lieux de retraite de moines des débuts du christianisme. À Avanos, vous assistez à une démonstration de poterie et pouvez vous essayer au tournage.",
            "Un déjeuner avec menu est prévu dans un restaurant local. Après le dernier arrêt au belvédère d’Esentepe, nous vous ramenons à votre hôtel.",
          ],
          stops: [
            {
              title: "Vallée des Moines (Paşabağları)",
              description:
                "À Paşabağları, vous verrez de hautes cheminées de fées, dont certaines portent plusieurs chapeaux de pierre. Des grottes utilisées par les moines des débuts du christianisme se cachent dans la roche.",
              mapQuery: "Paşabağları, Kapadokya",
            },
            {
              title: "Vallée de l’Imagination",
              description:
                "Observez les formations rocheuses de la vallée. Laissez libre cours à votre imagination pour y retrouver des silhouettes familières ou amusantes.",
              mapQuery: "Imagination Valley, Cappadocia",
            },
            {
              title: "Musée en plein air de Zelve",
              description:
                "Des moines des débuts du christianisme se retiraient autrefois dans ce site, aujourd’hui ouvert comme musée en plein air. Prévoyez environ une heure pour découvrir ses hautes cheminées de fées.",
              mapQuery: "Zelve Open Air Museum, Nevşehir",
            },
            {
              title: "Atelier de poterie et déjeuner à Avanos",
              description:
                "Dans un atelier, vous verrez comment sont fabriquées les poteries et les céramiques et pourrez essayer de façonner l’argile. Le déjeuner est servi sous forme de menu dans un restaurant local. Vous pourrez choisir votre plat principal selon vos préférences.",
              mapQuery: "Avanos pottery workshops, Nevşehir",
            },
            {
              title: "Belvédère panoramique d’Esentepe",
              description:
                "Votre guide vous présente les lieux visibles depuis le belvédère et vous disposez de temps pour des photos panoramiques. La visite dure environ 30 minutes. Vous regagnez ensuite votre hôtel.",
              mapQuery: "Esentepe Panoramic Viewpoint, Göreme",
            },
          ],
          coverage: {
            included: [
              "Prise en charge à l’hôtel",
              "Guide professionnel anglophone",
              "Transport en minibus climatisé",
              "Frais d’entrée",
              "Déjeuner au restaurant",
              "Retour à l’hôtel",
            ],
            excluded: ["Dépenses personnelles", "Pourboires pour le guide et le chauffeur"],
          },
        },
      },
      es: {
        slug: "excursion-roja-capadocia",
        title: "Excursión Roja de un día por Capadocia",
        summary:
          "Descubre Capadocia en un día, desde las chimeneas de hadas de Paşabağları hasta el museo de Zelve y los talleres de cerámica de Avanos.",
        itinerary:
          "La Excursión Roja reúne cinco paradas en un día. Tu guía te mostrará formaciones rocosas y antiguos lugares de retiro de los primeros monjes cristianos. En Avanos verás una demostración de alfarería y podrás probar a trabajar la arcilla.",
        details: {
          overview: [
            "La Excursión Roja reúne cinco paradas en un día. Tu guía te mostrará formaciones rocosas y antiguos lugares de retiro de los primeros monjes cristianos. En Avanos verás una demostración de alfarería y podrás probar a trabajar la arcilla.",
            "Almorzarás en un restaurante local con un menú establecido. Después de la última parada, en el mirador de Esentepe, volverás al hotel.",
          ],
          stops: [
            {
              title: "Valle de los Monjes (Paşabağları)",
              description:
                "En Paşabağları verás altas chimeneas de hadas, algunas con varios sombreros de piedra. Entre las rocas se esconden cuevas utilizadas por los primeros monjes cristianos.",
              mapQuery: "Paşabağları, Kapadokya",
            },
            {
              title: "Valle de la Imaginación",
              description:
                "Observa las formaciones rocosas del valle y deja que tu imaginación encuentre siluetas conocidas o divertidas entre las piedras.",
              mapQuery: "Imagination Valley, Cappadocia",
            },
            {
              title: "Museo al Aire Libre de Zelve",
              description:
                "Los primeros monjes cristianos utilizaban este lugar como retiro. Hoy es un museo al aire libre con altas chimeneas de hadas. La visita dura aproximadamente una hora.",
              mapQuery: "Zelve Open Air Museum, Nevşehir",
            },
            {
              title: "Taller de alfarería y almuerzo en Avanos",
              description:
                "En el taller verás cómo se elaboran piezas de alfarería y cerámica y podrás probar a moldear la arcilla. Después almorzarás en un restaurante local. Se sirve un menú establecido con opción de elegir el plato principal según tus preferencias.",
              mapQuery: "Avanos pottery workshops, Nevşehir",
            },
            {
              title: "Mirador panorámico de Esentepe",
              description:
                "Tu guía te contará qué lugares se distinguen desde el mirador. Tendrás tiempo para hacer fotos panorámicas durante la parada de unos 30 minutos. Después te llevaremos de vuelta al hotel.",
              mapQuery: "Esentepe Panoramic Viewpoint, Göreme",
            },
          ],
          coverage: {
            included: [
              "Recogida en el hotel",
              "Guía profesional de habla inglesa",
              "Transporte en minibús con aire acondicionado",
              "Entradas",
              "Almuerzo en un restaurante",
              "Regreso al hotel",
            ],
            excluded: ["Gastos personales", "Propinas para el guía y el conductor"],
          },
        },
      },
      en: {
        slug: "cappadocia-red-tour",
        title: "Daily Red Tour in Cappadocia",
        summary:
          "See Cappadocia in a day, from the fairy chimneys of Paşabağları and Zelve to a pottery workshop in Avanos and panoramic views at Esentepe.",
        itinerary:
          "The Red Tour brings together five stops in one day. Your guide introduces Cappadocia’s rock formations and the sites once used as retreats by early Christian monks. In Avanos, watch a pottery demonstration and try shaping the clay yourself.",
        details: {
          overview: [
            "The Red Tour brings together five stops in one day. Your guide introduces Cappadocia’s rock formations and the sites once used as retreats by early Christian monks. In Avanos, watch a pottery demonstration and try shaping the clay yourself.",
            "Lunch is served as a set menu in a local restaurant. After the final stop at Esentepe, you’ll be dropped off at your hotel.",
          ],
          stops: [
            {
              title: "Monks’ Valley (Paşabağları)",
              description:
                "At Paşabağları, look for tall fairy chimneys with more than one stone cap. You can also spot caves in the rock that were used by early Christian monks.",
              mapQuery: "Paşabağları, Kapadokya",
            },
            {
              title: "Imagination Valley",
              description:
                "Look closely at the valley’s unusual rock formations and see what familiar or amusing shapes you can pick out.",
              mapQuery: "Imagination Valley, Cappadocia",
            },
            {
              title: "Zelve Open-Air Museum",
              description:
                "Early Christian monks once used this area as a retreat. Now an open-air museum, Zelve has tall fairy chimneys to see during a visit of about one hour.",
              mapQuery: "Zelve Open Air Museum, Nevşehir",
            },
            {
              title: "Avanos Pottery Workshop and Lunch",
              description:
                "Watch how pottery and ceramics are made in an Avanos workshop, then try your hand at shaping clay. Afterwards, lunch is served as a set menu at a local restaurant. Choose the main course to suit your preferences.",
              mapQuery: "Avanos pottery workshops, Nevşehir",
            },
            {
              title: "Esentepe Panoramic Viewpoint",
              description:
                "Your guide will point out the places you can see from the viewpoint. You’ll have time to take panoramic photos during the roughly 30-minute stop before returning to your hotel.",
              mapQuery: "Esentepe Panoramic Viewpoint, Göreme",
            },
          ],
          coverage: {
            included: [
              "Hotel pickup",
              "Professional English-speaking tour guide",
              "Air-conditioned tour van",
              "Entrance fees",
              "Lunch at a restaurant",
              "Hotel drop-off",
            ],
            excluded: ["Personal expenses", "Tips for the guide and driver"],
          },
        },
      },
      tr: {
        slug: "kapadokya-kirmizi-tur",
        title: "Kapadokya Kırmızı Tur",
        summary:
          "Paşabağları ve Zelve’nin peribacalarından Avanos’un çömlek atölyesine ve Esentepe manzarasına uzanan günübirlik Kapadokya turu.",
        itinerary:
          "Kırmızı Tur, Kapadokya’da beş durağı bir güne sığdırıyor. Rehberinizle bölgenin kaya oluşumlarını ve erken Hristiyanlık döneminde keşişlerin inzivaya çekildiği yerleri keşfedeceksiniz. Avanos’ta çömlek yapımını izleyip kil şekillendirmeyi deneyebilirsiniz.",
        details: {
          overview: [
            "Kırmızı Tur, Kapadokya’da beş durağı bir güne sığdırıyor. Rehberinizle bölgenin kaya oluşumlarını ve erken Hristiyanlık döneminde keşişlerin inzivaya çekildiği yerleri keşfedeceksiniz. Avanos’ta çömlek yapımını izleyip kil şekillendirmeyi deneyebilirsiniz.",
            "Yerel bir restoranda set menü öğle yemeği yiyeceksiniz. Esentepe’deki son manzara molasının ardından otelinize bırakılacaksınız.",
          ],
          stops: [
            {
              title: "Keşişler Vadisi (Paşabağları)",
              description:
                "İlk durak Paşabağları. Burada birden fazla taş şapkaya sahip yüksek peribacalarını ve erken Hristiyanlık döneminde keşişlerin kullandığı kaya içindeki mağaraları görebilirsiniz.",
              mapQuery: "Paşabağları, Kapadokya",
            },
            {
              title: "Hayal Vadisi",
              description:
                "Vadideki sıra dışı kaya oluşumlarına yakından bakın. Kayaları farklı açılardan izlerken tanıdık ya da eğlenceli şekiller bulmaya çalışın.",
              mapQuery: "Imagination Valley, Cappadocia",
            },
            {
              title: "Zelve Açık Hava Müzesi",
              description:
                "Erken Hristiyanlık döneminde keşişlerin yaşadığı ve inzivaya çekildiği Zelve bugün açık hava müzesi olarak ziyarete açık. Yüksek peribacalarını görebileceğiniz bu durak yaklaşık bir saat sürüyor.",
              mapQuery: "Zelve Open Air Museum, Nevşehir",
            },
            {
              title: "Avanos Çömlek Atölyesi ve Öğle Yemeği",
              description:
                "Avanos’ta bir atölyede çömlek ve seramik yapımını izleyecek, dilerseniz çömlek yapmayı kendiniz de deneyeceksiniz. Ardından yerel bir restoranda set menü öğle yemeği var. Ana yemeği tercihlerinize göre seçebilirsiniz.",
              mapQuery: "Avanos pottery workshops, Nevşehir",
            },
            {
              title: "Esentepe Panoramik Seyir Noktası",
              description:
                "Rehberiniz seyir noktasından görülen yerleri anlatırken panoramik fotoğraflar çekebilirsiniz. Yaklaşık 30 dakikalık bu son durağın ardından otelinize bırakılacaksınız.",
              mapQuery: "Esentepe Panoramic Viewpoint, Göreme",
            },
          ],
          coverage: {
            included: [
              "Otelden alma",
              "İngilizce konuşan profesyonel tur rehberi",
              "Klimalı minibüsle ulaşım",
              "Giriş ücretleri",
              "Restoranda öğle yemeği",
              "Otele dönüş transferi",
            ],
            excluded: ["Kişisel harcamalar", "Rehber ve sürücü bahşişleri"],
          },
        },
      },
    },
  },
  ...cappadociaActivities,
];

export function tourPath(tour: Tour, lang: Locale) {
  return sitePath(lang, "tours", tour.translations[lang].slug);
}
