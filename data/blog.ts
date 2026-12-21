import type { Locale } from "@/i18n/locales";
import { destinations } from "./tours/catalog";

export const blogAuthor = "Touchstone Travel";

type PostTranslation = {
  slug: string;
  title: string;
  summary: string;
  paragraphs: string[];
};

export const posts: {
  image: string;
  destination: keyof typeof destinations;
  addedOn: string;
  translations: Record<Locale, PostTranslation>;
}[] = [
  {
    image: destinations.cappadocia.image,
    destination: "cappadocia",
    addedOn: "2026-12-05",
    translations: {
      de: {
        slug: "erster-besuch-in-kappadokien",
        title: "Zum ersten Mal in Kappadokien",
        summary: "Planen Sie einen entspannten Aufenthalt rund um Göreme, die Täler und einige gut gewählte Pausen.",
        paragraphs: [
          "Beginnen Sie in Göreme und machen Sie einen Spaziergang durch den Ort, bevor Sie in die Täler aufbrechen. Eine kurze Route mit Zeit für Pausen kann mehr Freude machen als der Versuch, alle Aussichtspunkte an einem Tag zu besuchen.",
          "Wer die Heißluftballons sehen möchte, sollte einen frühen Morgen einplanen und vorher die Bedingungen prüfen. Halten Sie sich einen zweiten Morgen offen, wenn Ihnen der Anblick besonders wichtig ist."
        ]
      },
      ru: {
        slug: "pervaya-poezdka-v-kappadokiyu",
        title: "Первая поездка в Каппадокию",
        summary: "Составьте спокойный маршрут по Гёреме, долинам и нескольким смотровым площадкам.",
        paragraphs: [
          "Начните в Гёреме и успейте погулять по посёлку, прежде чем идти в долины. Короткий маршрут с паузами может оставить больше впечатлений, чем попытка объехать все площадки за день.",
          "Если хотите увидеть шары, запланируйте раннее утро и проверьте условия перед выходом. Оставьте ещё одно утро про запас, если для вас это важно."
        ]
      },
      fr: {
        slug: "premiere-visite-en-cappadoce",
        title: "Une première visite en Cappadoce",
        summary: "Préparez un itinéraire tranquille entre Göreme, les vallées et quelques pauses choisies.",
        paragraphs: [
          "Commencez par Göreme et prenez le temps de vous promener dans le village avant de gagner les vallées. Une courte boucle avec des pauses est souvent plus agréable qu’une journée passée à enchaîner tous les belvédères.",
          "Si vous voulez voir les montgolfières, prévoyez un départ tôt le matin et vérifiez les conditions. Gardez une seconde matinée libre si ce spectacle est une priorité."
        ]
      },
      es: {
        slug: "primera-visita-a-capadocia",
        title: "Una primera visita a Capadocia",
        summary: "Organiza un viaje tranquilo entre Göreme, los valles y algunas pausas bien escogidas.",
        paragraphs: [
          "Empieza en Göreme y reserva tiempo para pasear por el pueblo antes de dirigirte a los valles. Una ruta corta con espacio para descansar puede ser más gratificante que intentar visitar todos los miradores en un día.",
          "Para ver los globos, reserva una mañana para madrugar y consulta las condiciones antes de salir. Deja una segunda mañana libre si el amanecer con globos es una prioridad."
        ]
      },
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
    destination: "istanbul",
    addedOn: "2026-12-05",
    translations: {
      de: {
        slug: "istanbul-zu-fuss",
        title: "Istanbul zu Fuß",
        summary: "Nehmen Sie sich Zeit für Innenhöfe, Wege am Wasser und die Märkte der Altstadt.",
        paragraphs: [
          "Beginnen Sie in Sultanahmet. Gehen Sie durch den Gülhane-Park und setzen Sie den Weg Richtung Eminönü fort, wenn Sie das Tempo wechseln möchten.",
          "Lassen Sie Zeit für eine Teepause oder einen Marktbesuch. Falls Sie in ein Museum gehen möchten, prüfen Sie vorher die Öffnungszeiten."
        ]
      },
      ru: {
        slug: "stambul-peshkom",
        title: "Стамбул пешком",
        summary: "Выделите время на дворы, набережные и рынки старого города.",
        paragraphs: [
          "Начните в Султанахмете, пройдите через парк Гюльхане и продолжите в сторону Эминёню, когда захочется сменить обстановку.",
          "Оставьте время на чай или посещение рынка. Если собираетесь в музей, заранее уточните часы работы."
        ]
      },
      fr: {
        slug: "istanbul-a-pied",
        title: "Istanbul à pied",
        summary: "Prenez le temps de découvrir les cours, le front de mer et les marchés de la vieille ville.",
        paragraphs: [
          "Partez de Sultanahmet, traversez Gülhane, puis continuez vers Eminönü lorsque vous avez envie de changer de rythme.",
          "Gardez du temps pour un thé ou une halte au marché. Si vous prévoyez de visiter un musée, consultez ses horaires avant de partir."
        ]
      },
      es: {
        slug: "estambul-a-pie",
        title: "Estambul a pie",
        summary: "Dedica tiempo a los patios, los paseos junto al agua y los mercados del casco antiguo.",
        paragraphs: [
          "Empieza en Sultanahmet. Atraviesa Gülhane y sigue hacia Eminönü cuando quieras cambiar de ritmo.",
          "Deja tiempo para un té o una parada en el mercado. Si piensas entrar en un museo, consulta los horarios antes de ir."
        ]
      },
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
    destination: "fethiye",
    addedOn: "2026-12-05",
    translations: {
      de: {
        slug: "ein-ruhiger-tag-in-fethiye",
        title: "Ein ruhiger Tag in Fethiye",
        summary: "Ein einfacher Plan für einen Spaziergang an der Küste und Zeit am Meer.",
        paragraphs: [
          "Beginnen Sie mit einem Spaziergang an der Uferpromenade von Fethiye und lassen Sie den Vormittag offen. Frühstücken Sie in der Nähe des Hafens oder verbringen Sie etwas Zeit in der Altstadt.",
          "Planen Sie den Nachmittag für Ölüdeniz ein, wenn Sie am Wasser bleiben möchten. Nehmen Sie Wasser und Sonnenschutz mit und sorgen Sie dafür, dass der Tag nicht aus zu vielen Fahrten besteht."
        ]
      },
      ru: {
        slug: "spokoynyy-den-v-fethie",
        title: "Спокойный день в Фетхие",
        summary: "Простой маршрут для прогулки по набережной и отдыха у моря.",
        paragraphs: [
          "Начните день на набережной Фетхие и оставьте утро свободным. Позавтракайте рядом с гаванью или пройдитесь по старому городу.",
          "Если хочется побыть у воды, выделите вторую половину дня на Олюдениз. Возьмите воду и защиту от солнца и не планируйте слишком много переездов."
        ]
      },
      fr: {
        slug: "une-journee-tranquille-a-fethiye",
        title: "Une journée tranquille à Fethiye",
        summary: "Un programme simple pour profiter du front de mer et passer du temps au bord de l’eau.",
        paragraphs: [
          "Commencez par une promenade au bord de l’eau à Fethiye et gardez la matinée flexible. Prenez un petit-déjeuner près du port ou faites un tour dans la vieille ville.",
          "Réservez l’après-midi à Ölüdeniz si vous souhaitez rester près de la mer. Emportez de l’eau et une protection solaire, et évitez de multiplier les trajets."
        ]
      },
      es: {
        slug: "un-dia-tranquilo-en-fethiye",
        title: "Un día tranquilo en Fethiye",
        summary: "Un plan sencillo para pasear por el litoral y pasar tiempo junto al mar.",
        paragraphs: [
          "Empieza con un paseo por la costa de Fethiye y deja la mañana abierta. Puedes desayunar junto al puerto o dedicar un rato al casco antiguo.",
          "Reserva la tarde para Ölüdeniz si quieres estar junto al agua. Lleva agua y protección solar y evita llenar el día con demasiados traslados."
        ]
      },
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
    destination: "pamukkale",
    addedOn: "2026-12-05",
    translations: {
      de: {
        slug: "reisefuehrer-pamukkale-und-hierapolis",
        title: "Pamukkale und Hierapolis",
        summary: "Planen Sie sowohl für die weißen Terrassen als auch für die antike Stadt Zeit ein.",
        paragraphs: [
          "Besuchen Sie die Travertinterrassen und Hierapolis. Nehmen Sie sich genügend Zeit für die Ruinen und für Pausen an den Aussichtspunkten oberhalb der Terrassen.",
          "Tragen Sie bequeme Schuhe und prüfen Sie vor dem Besuch die aktuellen Zugangsregeln, besonders wenn Sie den Terrassenbereich betreten möchten."
        ]
      },
      ru: {
        slug: "putevoditel-pamukkale-i-ierapolis",
        title: "Памуккале и Иераполис",
        summary: "Выделите время и на белые террасы, и на античный город.",
        paragraphs: [
          "Постарайтесь увидеть и травертины, и Иераполис. Выделите время, чтобы осмотреть руины и остановиться на смотровых площадках над террасами.",
          "Возьмите удобную обувь и проверьте актуальные правила посещения, особенно если собираетесь выйти на территорию террас."
        ]
      },
      fr: {
        slug: "guide-pamukkale-et-hierapolis",
        title: "Pamukkale et Hiérapolis",
        summary: "Prévoyez du temps pour les terrasses blanches et pour la cité antique.",
        paragraphs: [
          "Prévoyez de visiter à la fois les travertins et Hiérapolis. Accordez-vous assez de temps pour explorer les ruines et vous arrêter aux points de vue au-dessus des terrasses.",
          "Portez des chaussures confortables et vérifiez les règles de visite en vigueur, notamment si vous prévoyez d’accéder à la zone des terrasses."
        ]
      },
      es: {
        slug: "guia-de-pamukkale-e-hierapolis",
        title: "Pamukkale e Hierápolis",
        summary: "Planifica tiempo para las terrazas blancas y para la ciudad antigua.",
        paragraphs: [
          "Incluye tanto los travertinos como Hierápolis. Reserva tiempo suficiente para recorrer las ruinas y detenerte en los miradores por encima de las terrazas.",
          "Lleva calzado cómodo para caminar y consulta las normas de visita antes de ir, especialmente si quieres entrar en la zona de las terrazas."
        ]
      },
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

export const blogTopics = Array.from(new Set(posts.map((post) => post.destination)));
