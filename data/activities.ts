import type { Tour } from "./tours";

export const activities: Tour[] = [
  {
    id: "balloon",
    kind: "activity",
    destination: "cappadocia",
    durationHours: 1,
    priceTry: 4500,
    translations: {
      de: {
        slug: "ballonfahrt-kappadokien",
        title: "Ballonfahrt in Kappadokien",
        summary: "Sehen Sie Kappadokiens Täler aus einem Heißluftballon.",
        itinerary: "Treffen Sie sich am Startgelände zur Einweisung. Der Flug ist vom Wetter abhängig."
      },
      ru: {
        slug: "polet-na-share-v-kappadokii",
        title: "Полёт на воздушном шаре в Каппадокии",
        summary: "Посмотрите на долины Каппадокии из корзины воздушного шара.",
        itinerary: "Приезжайте на площадку взлёта на инструктаж. Полёт зависит от погоды."
      },
      fr: {
        slug: "vol-montgolfiere-cappadoce",
        title: "Vol en montgolfière en Cappadoce",
        summary: "Contemplez les vallées de Cappadoce depuis une montgolfière.",
        itinerary: "Rendez-vous sur le site de décollage pour les consignes. Le vol dépend des conditions météorologiques."
      },
      es: {
        slug: "vuelo-en-globo-en-capadocia",
        title: "Vuelo en globo en Capadocia",
        summary: "Contempla los valles de Capadocia desde un globo aerostático.",
        itinerary: "Acude a la zona de despegue para la charla informativa. El vuelo depende de las condiciones meteorológicas.",
      },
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
      de: {
        slug: "quad-tour-kappadokien",
        title: "Quad-Tour in Kappadokien",
        summary: "Fahren Sie mit dem Quad auf den Talwegen Kappadokiens.",
        itinerary: "Beginnen Sie mit einer Einweisung und folgen Sie anschließend der Route durch die Täler."
      },
      ru: {
        slug: "kvadrotsikly-v-kappadokii",
        title: "Поездка на квадроцикле в Каппадокии",
        summary: "Прокатитесь на квадроцикле по тропам долин Каппадокии.",
        itinerary: "Начните с инструктажа, затем следуйте по маршруту через долины."
      },
      fr: {
        slug: "excursion-quad-cappadoce",
        title: "Excursion en quad en Cappadoce",
        summary: "Parcourez en quad les sentiers des vallées de Cappadoce.",
        itinerary: "Après les consignes, suivez le parcours à travers les vallées."
      },
      es: {
        slug: "ruta-en-quad-en-capadocia",
        title: "Ruta en quad en Capadocia",
        summary: "Recorre en quad los senderos de los valles de Capadocia.",
        itinerary: "Tras la charla inicial, sigue el recorrido por los valles.",
      },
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
      de: {
        slug: "tuerkischer-abend-kappadokien",
        title: "Türkischer Abend in Kappadokien",
        summary: "Verbringen Sie einen Abend mit traditioneller Musik und Tanz.",
        itinerary: "Begeben Sie sich zum Veranstaltungsort und sehen Sie sich das Abendprogramm an."
      },
      ru: {
        slug: "turetskaya-noch-v-kappadokii",
        title: "Турецкая ночь в Каппадокии",
        summary: "Проведите вечер с традиционной музыкой и танцами.",
        itinerary: "Приезжайте на площадку и посмотрите вечерние выступления."
      },
      fr: {
        slug: "soiree-turque-cappadoce",
        title: "Soirée turque en Cappadoce",
        summary: "Passez une soirée au rythme de la musique et des danses traditionnelles.",
        itinerary: "Rejoignez le lieu de la soirée pour assister aux spectacles."
      },
      es: {
        slug: "noche-turca-en-capadocia",
        title: "Noche turca en Capadocia",
        summary: "Disfruta de una velada con música y baile tradicionales.",
        itinerary: "Dirígete al recinto para ver los espectáculos de la noche.",
      },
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
      de: {
        slug: "regionaltour-kappadokien-1",
        title: "Regionaltour durch Kappadokien 1",
        summary: "Ein erster Einblick in die Landschaft rund um Kappadokien.",
        itinerary: "Besuchen Sie die Aussichtspunkte und Stationen der ersten Regionalroute."
      },
      ru: {
        slug: "regionalnyy-tur-kappadokii-1",
        title: "Региональный тур по Каппадокии 1",
        summary: "Короткое знакомство с пейзажами Каппадокии.",
        itinerary: "Посетите смотровые площадки и остановки первого маршрута по региону."
      },
      fr: {
        slug: "circuit-regional-cappadoce-1",
        title: "Circuit régional de Cappadoce 1",
        summary: "Découvrez les paysages des environs de Cappadoce.",
        itinerary: "Visitez les belvédères et les étapes du premier circuit régional."
      },
      es: {
        slug: "ruta-regional-capadocia-1",
        title: "Ruta regional de Capadocia 1",
        summary: "Una primera aproximación a los paisajes de Capadocia.",
        itinerary: "Visita los miradores y las paradas de la primera ruta regional.",
      },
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
      de: {
        slug: "regionaltour-kappadokien-2",
        title: "Regionaltour durch Kappadokien 2",
        summary: "Entdecken Sie eine zweite Route durch Kappadokien.",
        itinerary: "Folgen Sie der zweiten Route durch die Täler und zu Aussichtspunkten der Region."
      },
      ru: {
        slug: "regionalnyy-tur-kappadokii-2",
        title: "Региональный тур по Каппадокии 2",
        summary: "Познакомьтесь со вторым маршрутом по Каппадокии.",
        itinerary: "Пройдите по второму маршруту через долины и смотровые площадки региона."
      },
      fr: {
        slug: "circuit-regional-cappadoce-2",
        title: "Circuit régional de Cappadoce 2",
        summary: "Découvrez un second itinéraire à travers la Cappadoce.",
        itinerary: "Suivez le deuxième parcours à travers les vallées et les points de vue de la région."
      },
      es: {
        slug: "ruta-regional-capadocia-2",
        title: "Ruta regional de Capadocia 2",
        summary: "Descubre un segundo recorrido por Capadocia.",
        itinerary: "Sigue la segunda ruta por los valles y sus miradores.",
      },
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
      de: {
        slug: "jeep-safari-kappadokien",
        title: "Jeep-Safari in Kappadokien",
        summary: "Erkunden Sie Kappadokiens Landschaften mit dem Geländewagen.",
        itinerary: "Fahren Sie von Aussichtspunkt zu Aussichtspunkt und machen Sie Pausen für den Ausblick."
      },
      ru: {
        slug: "dzhip-safari-v-kappadokii",
        title: "Джип-сафари в Каппадокии",
        summary: "Откройте пейзажи Каппадокии на внедорожнике.",
        itinerary: "Переезжайте между смотровыми площадками и останавливайтесь, чтобы полюбоваться видами."
      },
      fr: {
        slug: "safari-jeep-cappadoce",
        title: "Safari en jeep en Cappadoce",
        summary: "Explorez les paysages de Cappadoce en jeep.",
        itinerary: "Reliez les belvédères et faites des pauses pour profiter des paysages."
      },
      es: {
        slug: "safari-en-jeep-en-capadocia",
        title: "Safari en jeep en Capadocia",
        summary: "Explora los paisajes de Capadocia en todoterreno.",
        itinerary: "Desplázate entre miradores y haz pausas para contemplar el paisaje.",
      },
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
      de: {
        slug: "gleitschirmfliegen-fethiye",
        title: "Gleitschirmfliegen in Fethiye",
        summary: "Sehen Sie die Küste von Fethiye aus der Luft.",
        itinerary: "Treffen Sie das Team zur Einweisung. Ob der Flug stattfinden kann, hängt von den Bedingungen ab."
      },
      ru: {
        slug: "paraplan-v-fethie",
        title: "Полёт на параплане в Фетхие",
        summary: "Посмотрите на побережье Фетхие с высоты.",
        itinerary: "Встретьтесь с командой для инструктажа. Полёт зависит от условий."
      },
      fr: {
        slug: "parapente-fethiye",
        title: "Parapente à Fethiye",
        summary: "Contemplez la côte de Fethiye depuis les airs.",
        itinerary: "Retrouvez l’équipe pour les consignes. Le vol dépend des conditions."
      },
      es: {
        slug: "parapente-en-fethiye",
        title: "Parapente en Fethiye",
        summary: "Contempla la costa de Fethiye desde el aire.",
        itinerary: "Reúnete con el equipo para la charla informativa. El vuelo depende de las condiciones.",
      },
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
      de: {
        slug: "tauchen-in-fethiye",
        title: "Tauchen in Fethiye",
        summary: "Entdecken Sie die Unterwasserlandschaft vor der Küste von Fethiye.",
        itinerary: "Treffen Sie das Tauchteam zur Einweisung vor dem begleiteten Tauchgang."
      },
      ru: {
        slug: "dayving-v-fethie",
        title: "Дайвинг в Фетхие",
        summary: "Познакомьтесь с подводным миром у берегов Фетхие.",
        itinerary: "Перед погружением с инструктором встретьтесь с командой для инструктажа."
      },
      fr: {
        slug: "plongee-fethiye",
        title: "Plongée à Fethiye",
        summary: "Explorez les paysages sous-marins au large de Fethiye.",
        itinerary: "Retrouvez l’équipe de plongée pour les consignes avant l’activité encadrée."
      },
      es: {
        slug: "buceo-en-fethiye",
        title: "Buceo en Fethiye",
        summary: "Descubre el paisaje submarino de la costa de Fethiye.",
        itinerary: "Reúnete con el equipo de buceo para informarte antes de la actividad guiada.",
      },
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
      de: {
        slug: "wanderung-lykischer-weg-fethiye",
        title: "Wanderung auf dem Lykischen Weg bei Fethiye",
        summary: "Wandern Sie auf einem Abschnitt des Lykischen Wegs bei Fethiye.",
        itinerary: "Folgen Sie dem Küstenpfad und machen Sie an den Aussichtspunkten unterwegs Halt."
      },
      ru: {
        slug: "progulka-po-likiyskoy-trope",
        title: "Прогулка по Ликийской тропе в Фетхие",
        summary: "Пройдите участок Ликийской тропы рядом с Фетхие.",
        itinerary: "Следуйте по прибрежной тропе и остановитесь на смотровых площадках по пути."
      },
      fr: {
        slug: "randonnee-voie-lycienne-fethiye",
        title: "Randonnée sur la voie Lycienne à Fethiye",
        summary: "Parcourez un tronçon de la voie Lycienne près de Fethiye.",
        itinerary: "Suivez le sentier côtier et arrêtez-vous aux belvédères en chemin."
      },
      es: {
        slug: "senderismo-via-licia-fethiye",
        title: "Senderismo por la Vía Licia en Fethiye",
        summary: "Recorre un tramo de la Vía Licia cerca de Fethiye.",
        itinerary: "Sigue el sendero costero y haz pausas en los miradores del camino.",
      },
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
      de: {
        slug: "bootsausflug-fethiye",
        title: "Bootsausflug in Fethiye",
        summary: "Erkunden Sie die Küste von Fethiye vom Wasser aus.",
        itinerary: "Gehen Sie in Fethiye an Bord und folgen Sie der Küstenroute des Tages."
      },
      ru: {
        slug: "morskaya-progulka-v-fethie",
        title: "Морская прогулка в Фетхие",
        summary: "Посмотрите на побережье Фетхие с воды.",
        itinerary: "Сядьте на лодку в Фетхие и следуйте по прибрежному маршруту дня."
      },
      fr: {
        slug: "excursion-bateau-fethiye",
        title: "Excursion en bateau à Fethiye",
        summary: "Découvrez la côte de Fethiye depuis l’eau.",
        itinerary: "Embarquez à Fethiye et suivez le parcours côtier de la journée."
      },
      es: {
        slug: "excursion-en-barco-por-fethiye",
        title: "Excursión en barco por Fethiye",
        summary: "Explora la costa de Fethiye desde el agua.",
        itinerary: "Embarca en Fethiye y sigue el itinerario costero del día.",
      },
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
      de: {
        slug: "besuch-dolmabahce-palast",
        title: "Besuch des Dolmabahçe-Palasts",
        summary: "Besuchen Sie den Dolmabahçe-Palast am Bosporus.",
        itinerary: "Besichtigen Sie den Palast und seine Umgebung am Wasser."
      },
      ru: {
        slug: "poseshchenie-dvortsa-dolmabahche",
        title: "Посещение дворца Долмабахче",
        summary: "Посетите дворец Долмабахче на берегу Босфора.",
        itinerary: "Осмотрите дворец и его окрестности у воды."
      },
      fr: {
        slug: "visite-palais-dolmabahce",
        title: "Visite du palais de Dolmabahçe",
        summary: "Visitez le palais de Dolmabahçe, au bord du Bosphore.",
        itinerary: "Explorez le palais et ses abords au bord de l’eau."
      },
      es: {
        slug: "visita-palacio-de-dolmabahce",
        title: "Visita al Palacio de Dolmabahçe",
        summary: "Visita el Palacio de Dolmabahçe a orillas del Bósforo.",
        itinerary: "Explora el palacio y el entorno que lo rodea junto al agua.",
      },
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
      de: {
        slug: "tuerkisches-bad-istanbul",
        title: "Türkisches Bad in Istanbul",
        summary: "Erleben Sie ein traditionelles türkisches Bad in Istanbul.",
        itinerary: "Kommen Sie zum vereinbarten Termin in den Hamam."
      },
      ru: {
        slug: "turetskiy-hammam-v-stambule",
        title: "Турецкий хаммам в Стамбуле",
        summary: "Познакомьтесь с традиционным турецким хаммамом в Стамбуле.",
        itinerary: "Приходите в хаммам к назначенному времени."
      },
      fr: {
        slug: "hammam-istanbul",
        title: "Hammam à Istanbul",
        summary: "Découvrez le bain turc traditionnel à Istanbul.",
        itinerary: "Présentez-vous au hammam à l’heure prévue."
      },
      es: {
        slug: "bano-turco-en-estambul",
        title: "Baño turco en Estambul",
        summary: "Prueba un baño turco tradicional en Estambul.",
        itinerary: "Acude al hammam a la hora prevista para tu visita.",
      },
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
      de: {
        slug: "gleitschirmfliegen-zypern",
        title: "Gleitschirmfliegen auf Zypern",
        summary: "Betrachten Sie die Küste Zyperns aus der Luft.",
        itinerary: "Treffen Sie das Team vor Ort. Der Flug ist von den Bedingungen abhängig."
      },
      ru: {
        slug: "paraplan-na-kipre",
        title: "Полёт на параплане на Кипре",
        summary: "Посмотрите на побережье Кипра с высоты.",
        itinerary: "Встретьтесь с командой. Возможность полёта зависит от условий."
      },
      fr: {
        slug: "parapente-chypre",
        title: "Parapente à Chypre",
        summary: "Admirez la côte chypriote depuis les airs.",
        itinerary: "Retrouvez l’équipe de l’activité. Le vol dépend des conditions."
      },
      es: {
        slug: "parapente-en-chipre",
        title: "Parapente en Chipre",
        summary: "Contempla la costa de Chipre desde el aire.",
        itinerary: "Reúnete con el equipo de la actividad. El vuelo depende de las condiciones.",
      },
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
      de: {
        slug: "bootsausflug-zypern",
        title: "Bootsausflug auf Zypern",
        summary: "Sehen Sie die Küste Zyperns bei einer Bootsfahrt.",
        itinerary: "Gehen Sie an Bord und folgen Sie der Küstenroute des Tages."
      },
      ru: {
        slug: "morskaya-progulka-na-kipre",
        title: "Морская прогулка на Кипре",
        summary: "Посмотрите на побережье Кипра во время прогулки на лодке.",
        itinerary: "Поднимитесь на борт и следуйте по прибрежному маршруту дня."
      },
      fr: {
        slug: "sortie-bateau-chypre",
        title: "Sortie en bateau à Chypre",
        summary: "Découvrez la côte de Chypre lors d’une sortie en bateau.",
        itinerary: "Embarquez et suivez l’itinéraire côtier de la journée."
      },
      es: {
        slug: "paseo-en-barco-por-chipre",
        title: "Paseo en barco por Chipre",
        summary: "Descubre la costa de Chipre en una salida en barco.",
        itinerary: "Embarca y sigue el itinerario costero del día.",
      },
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
      de: {
        slug: "tauchen-auf-zypern",
        title: "Tauchen auf Zypern",
        summary: "Entdecken Sie die Gewässer vor Zypern bei einem Tauchgang.",
        itinerary: "Treffen Sie das Tauchteam zur Einweisung, bevor Sie ins Wasser gehen."
      },
      ru: {
        slug: "dayving-na-kipre",
        title: "Дайвинг на Кипре",
        summary: "Исследуйте воды у берегов Кипра во время погружения.",
        itinerary: "Перед входом в воду встретьтесь с командой для инструктажа."
      },
      fr: {
        slug: "plongee-chypre",
        title: "Plongée à Chypre",
        summary: "Explorez les eaux de Chypre lors d’une sortie de plongée.",
        itinerary: "Retrouvez l’équipe pour les consignes avant d’entrer dans l’eau."
      },
      es: {
        slug: "buceo-en-chipre",
        title: "Buceo en Chipre",
        summary: "Explora las aguas de Chipre en una salida de buceo.",
        itinerary: "Reúnete con el equipo de buceo para la charla informativa antes de entrar en el agua.",
      },
      en: { slug: "cyprus-scuba-diving", title: "Cyprus Scuba Diving", summary: "Explore the waters off Cyprus on a diving outing.", itinerary: "Meet the diving team for a briefing before entering the water." },
      tr: { slug: "kibris-sualti-dalisi", title: "Kıbrıs Sualtı Dalışı", summary: "Kıbrıs açıklarını bir dalış deneyimiyle keşfedin.", itinerary: "Suya girmeden önce dalış ekibinden bilgi alın." },
    },
  },
];
