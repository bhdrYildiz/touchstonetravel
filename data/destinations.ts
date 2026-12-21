import type { Locale } from "@/i18n/locales";
import { type destinations, tours, type Tour } from "./tours/catalog";

type DestinationStory = {
  bannerIntro: string;
  headline: string;
  paragraphs: string[];
  highlights: { title: string; description: string }[];
};

export const destinationStories = {
  cappadocia: {
    de: {
      bannerIntro: "In Kappadokien gehen Dorfstraßen in Pfade zwischen Feenkaminen und Weinbergen über. Rund um Göreme können Sie ihnen zu Räumen folgen, die in den Fels gehauen wurden. Von Uçhisar blicken Sie zurück auf die Täler, die Sie durchwandert haben. Nehmen Sie sich Zeit für einen zweiten Blick, wenn das späte Licht über die Felsrücken wandert.",
      headline: "Wo sich die Täler zum Himmel öffnen",
      paragraphs: [
        "Göreme ist ein guter Ausgangspunkt, weil die Landschaft schon zum Dorf gehört. Folgen Sie einem Weg aus dem Ort, und die Häuser weichen Felsrücken, Weinbergen und von Wind und Wasser geformten Feenkaminen. Am späten Nachmittag kann das wechselnde Licht einen vertrauten Talabschnitt ganz anders aussehen lassen.",
        "Planen Sie Zeit für die Talsohlen und die Aussichtspunkte ein. Auf den unteren Wegen sehen Sie das Gestein und die darin erhaltenen Spuren früheren Lebens aus der Nähe. Von Uçhisar aus erkennen Sie, wie die Täler und die bereits besuchten Orte zusammenhängen."
      ],
      highlights: [
        {
          title: "Ürgüp",
          description: "Spazieren Sie durch die alten Straßen und achten Sie darauf, wie die Steinhäuser dem Hang folgen."
        },
        {
          title: "Göreme",
          description: "Beginnen Sie im Dorf und erkunden Sie die in den Fels gehauenen Räume und die Pfade der Umgebung. Legen Sie vor einer längeren Wanderung eine Pause im Ort ein."
        },
        {
          title: "Uçhisar",
          description: "Steigen Sie hinauf, um die Täler im Überblick zu sehen. Gegen Abend lohnt sich ein zweiter Besuch, wenn sich das Licht über den Felsrücken verändert."
        },
        {
          title: "Ortahisar",
          description: "Beginnen Sie am Fuß der Felsenburg und folgen Sie den Gassen, die sich um sie winden."
        },
        {
          title: "Avanos",
          description: "Spazieren Sie am Kızılırmak und besuchen Sie eine Töpferwerkstatt, um zu sehen, wie Ton auf der Scheibe geformt wird."
        }
      ]
    },
    ru: {
      bannerIntro: "В Каппадокии улицы деревень переходят в тропы между скальными столбами и виноградниками. В Гёреме по ним можно дойти до помещений, вырубленных в скале. Из Учхисара открывается вид на долины, по которым вы уже гуляли. Оставьте время, чтобы снова посмотреть на скалы, когда изменится вечерний свет.",
      headline: "Там, где долины открываются небу",
      paragraphs: [
        "Гёреме удобно выбрать отправной точкой: пейзаж здесь начинается прямо в посёлке. Стоит выйти на тропу, и дома уступают место гребням, виноградникам и каменным столбам, сформированным ветром и водой. К вечеру знакомый участок долины меняется вместе со светом.",
        "Выделите время и на тропы внизу, и на смотровые площадки. На дне долин можно рассмотреть скалы и следы жизни в вырубленных помещениях. С высоты Учхисара легче увидеть, как связаны места, по которым вы прошли."
      ],
      highlights: [
        {
          title: "Ургюп",
          description: "Пройдитесь по старым улицам и посмотрите, как каменные дома выстроились вдоль склона."
        },
        {
          title: "Гёреме",
          description: "Начните в посёлке, а затем осмотрите вырубленные в скале помещения и окрестные тропы. Перед длинной прогулкой можно сделать паузу в центре."
        },
        {
          title: "Учхисар",
          description: "Поднимитесь повыше, чтобы увидеть долины целиком. Хорошо вернуться к вечеру, когда свет на скальных гребнях меняется."
        },
        {
          title: "Ортахисар",
          description: "Начните у подножия скальной крепости и следуйте по извилистым улицам вокруг неё."
        },
        {
          title: "Аванос",
          description: "Прогуляйтесь по берегу Кызылырмака и загляните в гончарную мастерскую, чтобы увидеть, как глину формуют на круге."
        }
      ]
    },
    fr: {
      bannerIntro: "En Cappadoce, les rues des villages cèdent la place à des sentiers entre cheminées de fées et vignes. À Göreme, suivez-les pour découvrir des pièces creusées dans la roche. Depuis Uçhisar, retrouvez du regard les vallées parcourues. En fin de journée, prenez le temps de voir la lumière se déplacer sur les crêtes.",
      headline: "Quand les vallées s’ouvrent sur le ciel",
      paragraphs: [
        "Göreme est un bon point de départ, tant le paysage se mêle au village. Dès que l’on suit un sentier vers l’extérieur, les maisons cèdent la place aux crêtes, aux vignes et aux cheminées façonnées par le vent et l’eau. Plus tard, la lumière peut changer complètement l’aspect d’un même vallon.",
        "Prenez le temps de marcher au fond des vallées et de les admirer depuis leurs belvédères. Depuis les sentiers les plus bas, examinez la roche et les traces de vie qu’elle abrite. À Uçhisar, la vue d’ensemble vous aide à situer les lieux déjà parcourus."
      ],
      highlights: [
        {
          title: "Ürgüp",
          description: "Parcourez les vieilles rues et observez comment les maisons de pierre épousent la pente."
        },
        {
          title: "Göreme",
          description: "Commencez dans le village, puis explorez les espaces creusés et les sentiers alentour. Gardez le temps d’une pause avant une marche plus longue."
        },
        {
          title: "Uçhisar",
          description: "Montez pour découvrir les vallées d’un seul regard. Revenez en fin de journée, lorsque la lumière change sur les crêtes."
        },
        {
          title: "Ortahisar",
          description: "Partez du pied de la forteresse creusée dans la roche et suivez les ruelles autour d’elle."
        },
        {
          title: "Avanos",
          description: "Promenez-vous le long du Kızılırmak et arrêtez-vous dans un atelier de poterie pour voir l’argile prendre forme sur le tour."
        }
      ]
    },
    es: {
      bannerIntro: "En Capadocia, las calles de los pueblos dan paso a senderos entre chimeneas de hadas y viñedos. En Göreme puedes seguirlos para ver estancias excavadas en la roca. Desde Uçhisar puedes contemplar desde arriba los valles que has recorrido. Deja tiempo para volver a mirar cuando la luz de la tarde cambie sobre las crestas.",
      headline: "Donde los valles se abren al cielo",
      paragraphs: [
        "Göreme es un buen punto de partida porque el paisaje forma parte del pueblo. Al salir por un sendero, las casas dan paso a crestas, viñedos y chimeneas modeladas por el viento y el agua. A última hora de la tarde, el cambio de luz puede transformar por completo un tramo de valle.",
        "Dedica tiempo tanto al fondo de los valles como a sus miradores. En los senderos bajos puedes ver de cerca la roca y las huellas de la vida excavadas en ella. Desde Uçhisar, el paisaje ayuda a situar los lugares por los que has caminado."
      ],
      highlights: [
        {
          title: "Ürgüp",
          description: "Pasea por las calles antiguas y observa cómo las casas de piedra siguen la forma de la ladera."
        },
        {
          title: "Göreme",
          description: "Empieza en el pueblo y dedica tiempo a las estancias excavadas y a los senderos de los alrededores. Haz una pausa antes de emprender un paseo más largo."
        },
        {
          title: "Uçhisar",
          description: "Sube para contemplar los valles desde arriba. A última hora, fíjate en cómo cambia la luz sobre las crestas."
        },
        {
          title: "Ortahisar",
          description: "Empieza al pie del castillo excavado en la roca y sigue las calles que lo rodean."
        },
        {
          title: "Avanos",
          description: "Pasea a orillas del Kızılırmak y visita un taller de cerámica para ver cómo se moldea la arcilla en el torno."
        }
      ]
    },
    en: {
      bannerIntro: "In Cappadocia, village streets give way to trails between rock spires and vineyards. In Göreme, you can follow those paths to see rooms carved into the rock. From Uçhisar, you can look back across the valleys you’ve walked through. Leave time for a second look as the late-afternoon light moves across the ridges.",
      headline: "Where the valleys open to the sky",
      paragraphs: [
        "Göreme is a good place to begin because the landscape is already part of the village. Follow a path out of town and houses give way to ridges, vineyards and chimneys carved by wind and water. By late afternoon, the changing light can make a familiar stretch of valley look entirely different.",
        "Allow time for both the valley floors and the viewpoints. The low paths bring you close to the rock and the traces of life carved into it. From Uçhisar, you can read the shape of the landscape and put the places you have walked into perspective.",
      ],
      highlights: [
        { title: "Ürgüp", description: "Walk through the old streets and take time to notice how the stone houses follow the shape of the hillside." },
        { title: "Göreme", description: "Begin in the village and spend time looking at the carved spaces and paths around it. Leave room for a stop before choosing a longer walk." },
        { title: "Uçhisar", description: "Head uphill for a broad view across the valleys. It is a good place to return towards the end of the day, when the light changes across the ridges." },
        { title: "Ortahisar", description: "Start at the foot of the rock castle and follow the streets that wind around it." },
        { title: "Avanos", description: "Walk along the Kızılırmak and stop by a pottery workshop to see how clay is shaped on the wheel." },
      ],
    },
    tr: {
      bannerIntro: "Kapadokya’da köy sokakları, peri bacalarının ve bağların arasından geçen patikalara açılır. Göreme’de bu patikaları takip edip kayaya oyulmuş odaları yakından görebilirsiniz. Uçhisar’a çıktığınızda yürüdüğünüz vadilere bu kez yukarıdan bakın. Öğleden sonra ışık kayalık sırtlarda yer değiştirirken manzarayı yeniden görmek için zaman ayırın.",
      headline: "Vadi yollarından açık gökyüzüne",
      paragraphs: [
        "Göreme’de köyün bittiği yerle vadinin başladığı yeri ayırmak zor. Yerleşimden çıkan patikalar sizi bağların, kayalık sırtların ve rüzgârla suyun biçimlendirdiği peri bacalarının arasına götürür. Öğleden sonra ışık değiştikçe sabah gördüğünüz bir vadi bambaşka görünebilir.",
        "Gezinizi hem vadilerin içinden geçecek hem de onları yukarıdan görecek şekilde planlayın. Aşağıdaki patikalarda kayalara oyulmuş yaşam izlerini yakından görürsünüz. Uçhisar’a çıktığınızda ise yürüdüğünüz yolların vadilerle nasıl birleştiğini fark edersiniz.",
      ],
      highlights: [
        { title: "Ürgüp", description: "Eski sokaklarda yürüyün ve taş evlerin yamaç boyunca nasıl sıralandığına dikkat edin." },
        { title: "Göreme", description: "Köyden başlayıp çevresindeki kaya mekânlarına ve patikalara zaman ayırın. Daha uzun bir yürüyüş seçmeden önce merkezde kısa bir mola verebilirsiniz." },
        { title: "Uçhisar", description: "Vadileri bir arada görmek için yukarı çıkın. Kayalık sırtlara vuran ışığın değiştiği gün sonu, manzaraya yeniden bakmak için güzel bir zaman." },
        { title: "Ortahisar", description: "Kaya kalesinin eteğinden başlayıp çevresinde kıvrılan sokaklarda yürüyün." },
        { title: "Avanos", description: "Kızılırmak kıyısında yürüyün. Bir çömlek atölyesine uğrayıp kilin çarkta nasıl şekillendiğini izleyin." },
      ],
    },
  },
  istanbul: {
    de: {
      bannerIntro: "Beginnen Sie in Sultanahmet, wo ein kurzer Spaziergang von weiten Plätzen in ruhige Innenhöfe führt. Die Straßen nach Eminönü bringen Sie ans Wasser. Nehmen Sie eine Fähre und beobachten Sie, wie sich die Stadtsilhouette während der Überfahrt verändert. Auf der anderen Seite bleibt Zeit für Tee und einen Spaziergang durchs Viertel.",
      headline: "Eine Stadt für Spaziergänge und Fährfahrten",
      paragraphs: [
        "Nehmen Sie sich einen Vormittag für die historische Halbinsel. Die Innenhöfe von Sultanahmet, die Wege durch Gülhane und die belebten Straßen Richtung Eminönü zeigen, wie schnell sich das Stadtbild verändert. Planen Sie Zeit für einen Marktstand oder eine Teepause ein.",
        "Steigen Sie später in eine Fähre und sehen Sie Istanbul aus einer anderen Perspektive. Vom Wasser aus treten die Hügel und die Viertel am Ufer deutlicher hervor. Zwischen den bekannten Sehenswürdigkeiten bleibt so Raum für kleine Entdeckungen."
      ],
      highlights: [
        {
          title: "Sultanahmet",
          description: "Gehen Sie in Ihrem Tempo zwischen Plätzen und Innenhöfen. Auf dem Weg zum Wasser bietet der Gülhane-Park einen ruhigeren Abschnitt."
        },
        {
          title: "Gewürzbasar",
          description: "Nehmen Sie sich sowohl Zeit für die Markthalle als auch für die umliegenden Straßen. Von dort können Sie weiter nach Eminönü gehen."
        },
        {
          title: "Bosporus",
          description: "Nehmen Sie die Fähre und blicken Sie vom Wasser zurück auf Istanbul. Sehen Sie, wie sich die Silhouette öffnet, wenn das Boot vom Anleger ablegt."
        }
      ]
    },
    ru: {
      bannerIntro: "Начните в Султанахмете, где широкие площади сменяются тихими дворами. По улицам к Эминёню вы выйдете к воде. Садитесь на паром и смотрите, как меняются очертания города во время переправы. Оставьте время на чай и прогулку по кварталу на другом берегу.",
      headline: "Город для прогулок и поездок на пароме",
      paragraphs: [
        "Выделите утро на исторический полуостров. Дворы Султанахмета, аллеи Гюльхане и оживлённые улицы в сторону Эминёню показывают, как сильно город меняется за короткую прогулку. По пути можно остановиться у торгового ряда или выпить чаю.",
        "Позже прокатитесь на пароме, чтобы посмотреть на город иначе. С воды видны холмы и прибрежные кварталы. Когда в программе есть и прогулки, и переправы, становится проще замечать детали между известными достопримечательностями."
      ],
      highlights: [
        {
          title: "Султанахмет",
          description: "Гуляйте между площадями и дворами в своём темпе. Парк Гюльхане станет тихой частью пути к набережной."
        },
        {
          title: "Египетский базар",
          description: "Выделите время и на крытый рынок, и на соседние улицы. Отсюда удобно продолжить путь к набережной Эминёню."
        },
        {
          title: "Босфор",
          description: "Сядьте на паром и посмотрите на город с воды. Обратите внимание, как открывается городской силуэт, когда паром отходит от причала."
        }
      ]
    },
    fr: {
      bannerIntro: "Commencez à Sultanahmet, entre places ouvertes et cours paisibles. Les rues qui mènent à Eminönü vous rapprochent du bord de l’eau. Montez à bord d’un ferry et observez la ligne des toits changer au fil de la traversée. Gardez du temps pour un thé et une promenade dans un quartier de l’autre rive.",
      headline: "Une ville à découvrir à pied et en ferry",
      paragraphs: [
        "Consacrez une matinée à la péninsule historique. Les cours de Sultanahmet, les allées de Gülhane et les rues animées vers Eminönü montrent combien la ville change en quelques pas. Au passage, arrêtez-vous devant un étal ou prenez le temps d’un thé.",
        "Plus tard, prenez un ferry pour voir la ville autrement. Depuis l’eau, les collines et les quartiers du Bosphore prennent forme. En alternant la marche et les traversées, laissez-vous surprendre entre les principaux sites."
      ],
      highlights: [
        {
          title: "Sultanahmet",
          description: "Parcourez à votre rythme les places et les cours. Le parc de Gülhane offre un passage plus tranquille en direction du bord de l’eau."
        },
        {
          title: "Bazar aux épices",
          description: "Prévoyez du temps pour les rues autour du marché autant que pour sa halle couverte. Poursuivez à pied vers Eminönü."
        },
        {
          title: "Bosphore",
          description: "Prenez un ferry et regardez la ville depuis l’eau. Observez la silhouette d’Istanbul s’ouvrir à mesure que le bateau s’éloigne du quai."
        }
      ]
    },
    es: {
      bannerIntro: "Empieza en Sultanahmet, donde un corto paseo conecta grandes plazas y patios tranquilos. Las calles hacia Eminönü te acercan al agua. Sube a un ferri y observa cómo cambia la silueta de la ciudad al cruzar el Bósforo. Dedica tiempo a un té y a un paseo por un barrio de la otra orilla.",
      headline: "Una ciudad para explorar a pie y en ferri",
      paragraphs: [
        "Dedica una mañana a la península histórica. Los patios de Sultanahmet, los senderos de Gülhane y las calles hacia Eminönü muestran cuánto puede cambiar la ciudad en un paseo corto. Deja tiempo para un puesto del mercado o para tomar un té.",
        "Más tarde, sube a un ferri para ver Estambul desde otra perspectiva. Desde el agua cobran forma las colinas y los barrios junto al Bósforo. Repartir el tiempo entre tierra y agua deja margen para pequeñas sorpresas entre los monumentos."
      ],
      highlights: [
        {
          title: "Sultanahmet",
          description: "Pasea a tu ritmo entre plazas y patios. Gülhane ofrece un tramo más tranquilo al bajar hacia el agua."
        },
        {
          title: "Bazar de las Especias",
          description: "Dedica tiempo tanto al mercado cubierto como a las calles de los alrededores. Puedes seguir a pie hacia Eminönü."
        },
        {
          title: "Bósforo",
          description: "Sube a un ferri y contempla la ciudad desde el agua. Observa cómo se abre la silueta urbana al alejarte del muelle."
        }
      ]
    },
    en: {
      bannerIntro: "Start in Sultanahmet, where a short walk takes you from broad squares to quiet courtyards. The streets towards Eminönü bring you closer to the waterfront. Board a ferry and watch the skyline change as you cross the water. Leave time for tea and a neighbourhood walk on the other side.",
      headline: "A city best explored on foot and by ferry",
      paragraphs: [
        "Set aside a morning for the historic peninsula. The courtyards around Sultanahmet, the paths through Gülhane and the busy lanes towards Eminönü show how much the city changes within a short walk. Leave time for a market stall or a tea stop along the way.",
        "Later, board a ferry for a different perspective on the city. From the water, the hills and waterfront neighbourhoods come into focus. Planning time on both land and water gives the city room to surprise you between its best-known sights.",
      ],
      highlights: [
        { title: "Sultanahmet", description: "Walk between the squares and courtyards at your own pace. Gülhane offers a quieter stretch as you head towards the waterfront." },
        { title: "Spice Bazaar", description: "Give yourself time to explore the streets around the market as well as the covered hall. The route naturally brings you down towards Eminönü." },
        { title: "Bosphorus", description: "Take a ferry and look back at the city from the water. Watch how the skyline opens up as the boat pulls away from the quay." },
      ],
    },
    tr: {
      bannerIntro: "Sultanahmet’te geniş meydanlardan sakin avlulara uzanan kısa bir yürüyüşle başlayın. Eminönü’ne doğru ilerledikçe sokaklar sizi su kıyısına götürür. Vapura binip karşıya geçerken şehrin siluetinin nasıl değiştiğini izleyin. Diğer yakada bir çay molasına ve mahalle yürüyüşüne zaman ayırın.",
      headline: "Yürüyerek ve vapurla keşfedilen şehir",
      paragraphs: [
        "Tarihî yarımadaya bir sabah ayırın. Sultanahmet’in avluları, Gülhane’nin yolları ve Eminönü’ne inen hareketli sokaklar, şehrin kısa bir yürüyüşte ne kadar değiştiğini gösterir. Arada bir tezgâhın başında durmak ya da çay içmek için de vakit bırakın.",
        "Günün ilerleyen saatlerinde vapura binip İstanbul’a sudan bakın. Kıyı mahalleleri ve tepeler, iskeleden uzaklaştıkça başka bir açıdan görünür. Karada ve denizde geçirilen zaman, şehri en bilinen duraklarının ötesinde tanımanızı sağlar.",
      ],
      highlights: [
        { title: "Sultanahmet", description: "Meydanları ve avluları kendi temponuzda gezin. Kıyıya doğru inerken Gülhane daha sakin bir yürüyüş sunar." },
        { title: "Mısır Çarşısı", description: "Kapalı çarşı kadar çevresindeki sokaklara da zaman ayırın. Yürüyüşünüzü Eminönü kıyısına doğru sürdürebilirsiniz." },
        { title: "İstanbul Boğazı", description: "Vapura binip İstanbul’a sudan bakın. Tekne iskeleden açıldıkça kıyının ve tepelerin nasıl değiştiğini izleyin." },
      ],
    },
  },
  cyprus: {
    de: {
      bannerIntro: "Beginnen Sie am Hafen und beobachten Sie die Boote vom Kai aus. Gehen Sie ein paar Gassen ins Landesinnere, um die Stadt in Ruhe zu Fuß kennenzulernen. Nehmen Sie sich einen weiteren Nachmittag für den Aufenthalt am Meer. Lassen Sie Raum für ein langes Mittagessen oder einen zweiten Spaziergang.",
      headline: "Hafenspaziergänge und Zeit an der Küste",
      paragraphs: [
        "Der alte Hafen von Kyrenia ist ein guter Ausgangspunkt. Folgen Sie der Uferlinie und halten Sie bei den Booten, um die alten Gebäude und die Burg gemeinsam zu sehen. Schon ein paar Straßen hinter dem Kai geht es ruhiger zu.",
        "Kombinieren Sie einen Besuch am Hafen mit weiteren Stationen an der Küste und in den Dörfern. In Bellapais erwarten Sie ruhigere Wege und eine andere Aussicht aufs Meer. Geben Sie jeder Station ihren eigenen Platz in der Tagesplanung."
      ],
      highlights: [
        {
          title: "Hafen von Kyrenia",
          description: "Gehen Sie zu Fuß am geschwungenen Kai entlang. Bei den Booten sehen Sie die alten Gebäude und die Burg aus einer guten Perspektive."
        },
        {
          title: "Burg von Kyrenia",
          description: "Beenden Sie den Hafenspaziergang an der Burg. Von ihren höheren Punkten sehen Sie, wie die Altstadt und das Wasser zusammengehören."
        },
        {
          title: "Bellapais",
          description: "Nehmen Sie sich Zeit für die Dorfgassen und den Blick zur Küste. Nach dem Hafen ist das ein ruhigerer Halt."
        }
      ]
    },
    ru: {
      bannerIntro: "Начните у гавани и посмотрите на лодки с причала. Сверните с набережной и неспешно пройдитесь по городу. Если хочется побыть у моря, выделите на побережье отдельную половину дня. Оставьте время на неспешный обед или ещё одну прогулку.",
      headline: "Прогулки у гавани и время у моря",
      paragraphs: [
        "Старая гавань Кирении — удобная отправная точка. Пройдитесь по изгибу набережной и остановитесь у лодок, чтобы увидеть старые дома и крепость одновременно. На улицах чуть дальше от воды прогулка становится спокойнее.",
        "Совместите время в гавани с прогулкой по побережью или посещением одной из соседних деревень. Беллапаис предлагает тихие улочки и другой вид на берег. Каждой остановке можно посвятить свою часть дня."
      ],
      highlights: [
        {
          title: "Гавань Кирении",
          description: "Пройдитесь по изгибу гавани. С причала открывается вид на лодки, старые каменные дома и крепость."
        },
        {
          title: "Киренийская крепость",
          description: "Завершите прогулку по гавани у крепости. С верхних площадок лучше видно, как старый город связан с водой."
        },
        {
          title: "Беллапаис",
          description: "Оставьте время на деревенские улицы и виды в сторону побережья. После оживлённой гавани здесь можно замедлиться."
        }
      ]
    },
    fr: {
      bannerIntro: "Commencez au port en observant les bateaux depuis le quai. Éloignez-vous de quelques rues pour découvrir la ville à pied et prendre votre temps. Réservez un autre après-midi pour le littoral si vous souhaitez profiter de la mer. Laissez de la place pour un long déjeuner ou une seconde promenade.",
      headline: "Promenades au port et après-midi sur la côte",
      paragraphs: [
        "Le port de Kyrenia est un bon point de départ. Suivez la courbe du quai et arrêtez-vous près des bateaux pour observer les bâtiments anciens et le château. Les rues derrière le port invitent ensuite à ralentir.",
        "Prévoyez du temps pour le littoral et les villages voisins. Bellapais se prête à une promenade plus calme et change le point de vue sur la côte. Accordez à chaque étape son propre moment dans la journée."
      ],
      highlights: [
        {
          title: "Port de Kyrenia",
          description: "Suivez la courbe du front de mer à pied. Depuis le quai, les bateaux offrent un premier plan sur les bâtiments anciens et le château."
        },
        {
          title: "Château de Kyrenia",
          description: "Terminez votre promenade au château. Depuis ses points hauts, vous verrez comment la vieille ville s’organise autour de l’eau."
        },
        {
          title: "Bellapais",
          description: "Profitez des ruelles du village et de la vue vers la côte. C’est une étape plus calme après le port."
        }
      ]
    },
    es: {
      bannerIntro: "Empieza en el puerto y observa los barcos desde el muelle. Adéntrate unas calles para recorrer la ciudad a pie y con calma. Reserva otra tarde para la costa si te apetece pasar tiempo junto al mar. Deja hueco para un almuerzo tranquilo o un segundo paseo.",
      headline: "Paseos por el puerto y tardes en la costa",
      paragraphs: [
        "Empieza en el puerto de Kirenia. Sigue a pie la curva del paseo marítimo y detente junto a los barcos para ver el castillo y los edificios antiguos. A poca distancia del muelle, las calles del interior invitan a pasear más despacio.",
        "Combina el puerto con tiempo en la costa y en los pueblos cercanos. Bellapais ofrece calles más tranquilas y una perspectiva distinta del litoral. Da a cada lugar su propio momento del día."
      ],
      highlights: [
        {
          title: "Puerto de Kirenia",
          description: "Sigue a pie la curva del paseo marítimo. Desde los barcos puedes ver los edificios antiguos y el castillo."
        },
        {
          title: "Castillo de Kirenia",
          description: "Termina el paseo por el puerto en el castillo. Desde arriba se aprecia mejor cómo se relaciona el casco antiguo con el agua."
        },
        {
          title: "Bellapais",
          description: "Dedica tiempo a las calles del pueblo y a las vistas hacia la costa. Es una parada más tranquila después del puerto."
        }
      ]
    },
    en: {
      bannerIntro: "Start at the harbour and watch the boats from the quay. A few streets inland, slow down and explore the town on foot. Set aside a separate afternoon for the coast if you’d like time by the water. Leave room in the day for a long lunch or another walk.",
      headline: "Harbour walks and coastal afternoons",
      paragraphs: [
        "Begin in Kyrenia where the harbour curves around a row of stone buildings. Walking the waterline gives you a sense of the town’s scale before you head to the castle. Keep time for a meal by the harbour or a second stroll when the waterfront is quieter.",
        "Then head inland towards Bellapais. The higher ground changes the perspective, with the coast visible below and quieter lanes around the village. The harbour and the hillside make a natural pair for visitors who like to alternate busy places with slower stops.",
      ],
      highlights: [
        { title: "Kyrenia Harbour", description: "Follow the curve of the waterfront on foot. Pausing by the boats gives you a good angle on the old buildings and the castle." },
        { title: "Kyrenia Castle", description: "End the harbour walk at the castle. From its higher points, the relationship between the old town and the water becomes clearer." },
        { title: "Bellapais", description: "Leave time for the village lanes and the view towards the coast. It makes a quieter stop after the harbour." },
      ],
    },
    tr: {
      bannerIntro: "Limandan başlayıp rıhtımdan tekneleri izleyin. Ardından içeriye doğru birkaç sokak yürüyüp şehri yaya olarak keşfedin. Deniz kenarında vakit geçirmek isterseniz kıyıya ayrı bir öğleden sonra ayırın. Uzun bir öğle yemeği ya da ikinci bir yürüyüş için programınızı biraz açık bırakın.",
      headline: "Liman yürüyüşleri ve kıyıda molalar",
      paragraphs: [
        "Girne’de tarihî liman, taş yapıların önünden kıvrılarak uzanır. Kaleye geçmeden önce su kenarında yürümek, eski şehrin kıyıyla ilişkisini anlamanın güzel bir yolu. Limanda bir öğle yemeğine ya da kıyı sakinleşince ikinci bir yürüyüşe vakit ayırın.",
        "Ardından kıyıdan uzaklaşıp Beylerbeyi’ne yönelin. Yükseğe çıktıkça aşağıda deniz görünürken köyün sokakları daha sakin bir tempo sunar. Limanı ve yamaçtaki köyü aynı rotada görmek, Girne çevresini iki farklı açıdan tanımanızı sağlar.",
      ],
      highlights: [
        { title: "Girne Limanı", description: "Kıyının kıvrımını yürüyerek takip edin. Teknelerin yanında durduğunuzda eski taş yapıları ve kaleyi bir arada görebilirsiniz." },
        { title: "Girne Kalesi", description: "Liman yürüyüşünü kalede tamamlayın. Yukarıdan eski şehrin suyla ilişkisi daha net görünür." },
        { title: "Beylerbeyi", description: "Köy sokaklarına ve kıyıya açılan manzaraya vakit ayırın. Limandaki hareketliliğin ardından daha sakin bir durak." },
      ],
    },
  },
  fethiye: {
    de: {
      bannerIntro: "Beginnen Sie am Hafen von Fethiye und spazieren Sie gemütlich am Wasser entlang. Planen Sie einige Stunden für Ölüdeniz ein, um am Ufer zu bleiben und auf die Bucht zu blicken. Für einen Wechsel der Umgebung gehen Sie durch die Steingassen von Kayaköy. Verteilen Sie die Stationen auf mehrere Tage, wenn Sie Zeit zum Baden und Wandern möchten.",
      headline: "Zwischen Hügeln und türkisblauer Küste",
      paragraphs: [
        "Die Uferpromenade von Fethiye ist ein guter Ausgangspunkt. Sehen Sie sich den Hafen an und beobachten Sie, wie sich die Bucht öffnet, ehe Sie nach Ölüdeniz weiterfahren. Von den Aussichtspunkten oberhalb der Küste ist die Form der Lagune deutlicher zu erkennen.",
        "Kayaköy und die Wege an den Hängen bieten einen anderen Rhythmus. Gehen Sie ohne Eile durch die Steingassen und wählen Sie einen Abschnitt des Lykischen Wegs, der zum Tempo und zur Zeit Ihrer Gruppe passt."
      ],
      highlights: [
        {
          title: "Ölüdeniz",
          description: "Verbringen Sie Zeit am Ufer und suchen Sie einen Aussichtspunkt weiter oben. Aus der Höhe lässt sich die Form der Lagune gut erkennen."
        },
        {
          title: "Kayaköy",
          description: "Wählen Sie eine ruhige Tageszeit, um die Steingassen und Gebäude am Hang ohne Eile zu erkunden."
        },
        {
          title: "Lykischer Weg",
          description: "Wählen Sie eine Etappe passend zu Ihrer Zeit und Ihrem Tempo. Die Wege am Hang zeigen die Küste aus einer anderen Perspektive."
        }
      ]
    },
    ru: {
      bannerIntro: "Начните у гавани Фетхие и неспешно прогуляйтесь вдоль воды. Выделите несколько часов на берег Олюдениза и взгляд на бухту. Для смены обстановки пройдитесь среди каменных домов Каякёя. Разделите эти остановки по дням, если хочется и купаться, и гулять.",
      headline: "Между холмами и бирюзовым побережьем",
      paragraphs: [
        "Начните с прогулки по набережной Фетхие. Задержитесь у гавани и посмотрите, как открывается бухта, прежде чем отправиться в Олюдениз. С высоких точек над берегом лучше виден изгиб лагуны.",
        "В Каякёе и на тропах вдоль склонов можно сменить темп. Неспешно пройдитесь по каменным улицам и выберите участок Ликийской тропы с учётом времени и темпа вашей компании."
      ],
      highlights: [
        {
          title: "Олюдениз",
          description: "Проведите время на берегу, затем поднимитесь на смотровую площадку, чтобы увидеть изгиб лагуны."
        },
        {
          title: "Каякёй",
          description: "Выделите спокойную часть дня для каменных улиц и домов на склоне."
        },
        {
          title: "Ликийская тропа",
          description: "Выберите участок, подходящий по времени и темпу вашей группы. Со склонов побережье видно под другим углом."
        }
      ]
    },
    fr: {
      bannerIntro: "Commencez par le port de Fethiye et longez l’eau sans vous presser. Prévoyez quelques heures pour la plage d’Ölüdeniz et la vue sur la baie. Changez de rythme en parcourant les ruelles de pierre de Kayaköy. Répartissez les étapes sur plusieurs jours si vous voulez à la fois vous baigner et marcher.",
      headline: "Entre les collines et la côte turquoise",
      paragraphs: [
        "Le front de mer de Fethiye est un bon point de départ. Prenez le temps d’observer le port et l’ouverture de la baie avant de gagner Ölüdeniz. Depuis les hauteurs, la courbe du lagon devient plus nette.",
        "Kayaköy et les sentiers en hauteur offrent un autre rythme. Parcourez sans hâte les ruelles de pierre et choisissez un tronçon de la voie Lycienne adapté au temps dont vous disposez et à votre groupe."
      ],
      highlights: [
        {
          title: "Ölüdeniz",
          description: "Passez du temps au bord de l’eau, puis gagnez un belvédère pour mieux voir la courbe du lagon."
        },
        {
          title: "Kayaköy",
          description: "Réservez un moment tranquille pour découvrir les ruelles de pierre et les bâtiments installés sur la pente."
        },
        {
          title: "Voie Lycienne",
          description: "Choisissez un tronçon adapté au rythme et au temps de votre groupe. Les sentiers en hauteur offrent un autre regard sur le littoral."
        }
      ]
    },
    es: {
      bannerIntro: "Empieza en el puerto de Fethiye y pasea sin prisa junto al agua. Dedica unas horas a la playa de Ölüdeniz y a las vistas de la bahía. Para cambiar de ritmo, recorre las casas de piedra de Kayaköy. Reparte las paradas entre varios días si quieres tiempo para nadar y caminar.",
      headline: "Entre las montañas y una costa turquesa",
      paragraphs: [
        "El paseo marítimo de Fethiye es un buen punto de partida. Dedica tiempo al puerto y observa cómo se abre la bahía antes de dirigirte a Ölüdeniz. Desde los puntos altos de la costa, la forma de la laguna se distingue mejor.",
        "Kayaköy y los senderos de la ladera ofrecen otro ritmo. Recorre las calles de piedra con calma y elige un tramo de la Vía Licia que encaje con el tiempo y el ritmo de tu grupo."
      ],
      highlights: [
        {
          title: "Ölüdeniz",
          description: "Pasa tiempo en la orilla y busca un mirador elevado para apreciar la curva de la laguna."
        },
        {
          title: "Kayaköy",
          description: "Reserva un rato tranquilo para recorrer sus calles de piedra y observar las construcciones de la ladera."
        },
        {
          title: "Vía Licia",
          description: "Elige un tramo que encaje con el ritmo y el tiempo de tu grupo. Los senderos ofrecen otra perspectiva de la costa."
        }
      ]
    },
    en: {
      bannerIntro: "Begin by the water in Fethiye and take your time along the harbour. Give Ölüdeniz a few hours for the shoreline and the view across the bay. For a change of pace, walk among the stone houses of Kayaköy. Spread those stops across the trip if you want time for both swimming and walking.",
      headline: "Between the hills and the turquoise coast",
      paragraphs: [
        "Build a Fethiye visit around the contrast between the water and the hills. Ölüdeniz gives you a place to slow down by the lagoon, while paths higher up put the shape of the coastline into view. The two perspectives make sense together, even on a short trip.",
        "Keep a separate stretch of time for Kayaköy. Walking through the stone lanes has a different rhythm from a day by the sea. If you prefer to spend more time outdoors, plan a manageable section of the Lycian Way and leave time afterwards to return to the coast.",
      ],
      highlights: [
        { title: "Ölüdeniz", description: "Spend time on the shore and look for a viewpoint above it. The higher perspective helps you see the curve of the lagoon." },
        { title: "Kayaköy", description: "Give the village a quiet stretch of the day. Its stone lanes and hillside buildings reward an unhurried walk." },
        { title: "Lycian Way", description: "Choose a stretch that fits your group’s walking pace and the time you have available. The hillside paths offer a different view of the coast." },
      ],
    },
    tr: {
      bannerIntro: "Fethiye’de geziye limandan başlayıp kıyıda acele etmeden yürüyün. Ölüdeniz’e deniz kenarında vakit geçirmek ve koyu seyretmek için birkaç saat ayırın. Temponuzu değiştirmek istediğinizde Kayaköy’ün taş evleri arasında dolaşın. Hem denize girmek hem de yürümek istiyorsanız bu durakları birkaç güne yayabilirsiniz.",
      headline: "Dağlarla turkuaz kıyı arasında",
      paragraphs: [
        "Fethiye’yi keşfetmek için deniz kenarıyla yamaçlara ayrı ayrı zaman ayırın. Ölüdeniz’de lagünün kıyısında gün yavaşlar. Yukarıdaki patikalardan baktığınızda ise suyun ve kıyının biçimini daha iyi görürsünüz. Kısa bir gezide bile iki manzarayı bir araya getirebilirsiniz.",
        "Kayaköy için de programda ayrı bir yer açın. Taş sokaklarda yürümek, deniz kenarında geçen bir günden farklı bir tempo sunar. Açık havada daha fazla kalmak isterseniz Likya Yolu’nda grubunuza uygun bir etap seçip sonrasında yeniden kıyıya dönebilirsiniz.",
      ],
      highlights: [
        { title: "Ölüdeniz", description: "Kıyıda vakit geçirdikten sonra yukarıdan bakan bir seyir noktası seçin. Lagünün kıvrımı yüksekten daha belirgin görünür." },
        { title: "Kayaköy", description: "Taş sokakları ve yamaçtaki yapıları acele etmeden gezin. Köye günün sakin bir bölümünü ayırmak yürüyüşü daha keyifli kılar." },
        { title: "Likya Yolu", description: "Grubunuzun temposuna ve ayırabileceğiniz süreye uygun bir etap seçin. Yamaç patikaları kıyıyı farklı bir açıdan görmenizi sağlar." },
      ],
    },
  },
  antalya: {
    de: {
      bannerIntro: "Folgen Sie den Gassen von Kaleiçi zum alten Hafen hinunter. Halten Sie unterwegs an einem Aussichtspunkt über dem Wasser. Nehmen Sie sich nach der Altstadt Zeit für den Strand. Für einen Ausflug außerhalb der Stadt lohnt sich ein eigener Tag.",
      headline: "Altstadtgassen und Blick aufs Mittelmeer",
      paragraphs: [
        "Beginnen Sie in Kaleiçi und gehen Sie hinunter zum alten Hafen. Zwischen den bekannten Stationen gibt es schmale Gassen und kleine Innenhöfe zu entdecken. Schauen Sie am Hafen hinauf, um die Altstadt oberhalb des Wassers zu sehen.",
        "Nehmen Sie sich einen weiteren Teil der Reise für die Küste oder die Düden-Wasserfälle. Nach den engen Gassen bietet ein Spaziergang am Wasser einen anderen Rhythmus."
      ],
      highlights: [
        {
          title: "Kaleiçi",
          description: "Gehen Sie zu Fuß durch die Altstadt hinunter und nehmen Sie sich Zeit für kleine Gassen und Innenhöfe abseits der Hauptwege."
        },
        {
          title: "Alter Hafen",
          description: "Machen Sie am Wasser eine Pause und blicken Sie zur Altstadt hinauf. Von hier wird sichtbar, wie die Gassen mit der Küste verbunden sind."
        },
        {
          title: "Düden-Wasserfälle",
          description: "Planen Sie für die Wasserfälle einen eigenen Halt ein. Die Umgebung ist ein schöner Wechsel nach dem Spaziergang durch die Altstadt."
        }
      ]
    },
    ru: {
      bannerIntro: "Следуйте по улочкам Калеичи к старому порту. По пути остановитесь там, где море видно сверху. После прогулки по старому городу выделите время на пляж. Если хотите выехать за пределы Антальи, посвятите этому отдельный день.",
      headline: "Старые улицы и виды на Средиземное море",
      paragraphs: [
        "Начните в Калеичи и спускайтесь к старому порту. Между главными улицами скрываются небольшие проходы и дворы, где стоит задержаться. С набережной поднимите взгляд на старый город над водой.",
        "Отведите другое время на побережье или водопады Дюден. После тесных улиц старого города прогулка рядом с водой помогает сменить темп."
      ],
      highlights: [
        {
          title: "Калеичи",
          description: "Спускайтесь пешком через старый город. Между основными остановками оставьте время на маленькие улицы и дворы."
        },
        {
          title: "Старый порт",
          description: "Остановитесь у воды и оглянитесь на город над портом. Снизу легче увидеть, как пройденные улицы связаны с побережьем."
        },
        {
          title: "Водопады Дюден",
          description: "Выделите отдельную остановку для водопадов. После старого города прогулка здесь воспринимается совсем иначе."
        }
      ]
    },
    fr: {
      bannerIntro: "Suivez les ruelles de Kaleiçi jusqu’au vieux port. Arrêtez-vous en chemin pour contempler la mer depuis les hauteurs. Une fois la vieille ville explorée, gardez du temps pour la plage. Si vous prévoyez de sortir d’Antalya, consacrez une journée à cette escapade.",
      headline: "Ruelles historiques et vues sur la Méditerranée",
      paragraphs: [
        "Commencez à Kaleiçi et descendez à pied vers le vieux port. Les petites ruelles et les cours offrent de bonnes occasions de s’arrêter entre deux visites. Depuis le quai, levez les yeux pour voir comment la vieille ville domine le littoral.",
        "Réservez un autre moment pour la côte ou les cascades de Düden. Après les ruelles du centre historique, une promenade au bord de l’eau change le rythme de la visite."
      ],
      highlights: [
        {
          title: "Kaleiçi",
          description: "Descendez à pied dans la vieille ville. Prenez aussi le temps d’explorer les petites ruelles et les cours."
        },
        {
          title: "Vieux port",
          description: "Arrêtez-vous au bord de l’eau et regardez la vieille ville en hauteur pour situer les rues que vous venez de parcourir."
        },
        {
          title: "Cascades de Düden",
          description: "Faites des cascades une étape à part. Leur cadre offre un autre rythme après la visite de la vieille ville."
        }
      ]
    },
    es: {
      bannerIntro: "Sigue las calles de Kaleiçi hacia el puerto antiguo. Detente en el camino para ver el mar desde arriba. Cuando hayas explorado el casco antiguo, dedica tiempo a la playa. Si quieres salir de la ciudad, reserva otro día para esa excursión.",
      headline: "Calles del casco antiguo y vistas al Mediterráneo",
      paragraphs: [
        "Empieza en Kaleiçi y baja hacia el puerto antiguo. Entre las vías principales encontrarás calles pequeñas y patios que merecen una pausa. Una vez en el puerto, mira hacia arriba para ver cómo se asienta el casco antiguo sobre la costa.",
        "Reserva otro momento del viaje para la costa o para las cascadas de Düden. Después de las calles del casco antiguo, un paseo junto al agua le da al día otro ritmo."
      ],
      highlights: [
        {
          title: "Kaleiçi",
          description: "Baja a pie por el casco antiguo y deja tiempo para explorar las calles pequeñas y los patios."
        },
        {
          title: "Puerto antiguo",
          description: "Haz una pausa junto al agua y mira hacia el casco antiguo para situar las calles que acabas de recorrer."
        },
        {
          title: "Cascadas de Düden",
          description: "Dedica una parada aparte a las cascadas. El entorno cambia el ritmo después de un paseo por el casco antiguo."
        }
      ]
    },
    en: {
      bannerIntro: "Follow the lanes of Kaleiçi down towards the old harbour. Pause along the way for a view of the water from above. Set aside time for the beach after you’ve explored the old town. If you’re heading beyond the city, give that outing a day of its own.",
      headline: "Old town lanes and Mediterranean views",
      paragraphs: [
        "Begin above Antalya’s old harbour and walk down through Kaleiçi. A short distance takes you from narrow shaded lanes to open views of the sea. The old town is worth exploring slowly, with a pause in a courtyard or a detour when a side street catches your eye.",
        "Once you reach the waterfront, you can stay near the harbour or use the rest of the day to see another part of the city. Düden introduces a different landscape to a visit that begins among stone houses and finishes with water.",
      ],
      highlights: [
        { title: "Kaleiçi", description: "Walk down through the old town on foot. The smaller lanes and courtyards give you room to explore between the main stops." },
        { title: "Old Harbour", description: "Pause by the water and look back at the old town above the harbour. The view helps connect the lanes you have walked with the coast." },
        { title: "Düden Waterfalls", description: "Set aside a separate stop for the waterfalls. Their surroundings give the day a different pace after the old town." },
      ],
    },
    tr: {
      bannerIntro: "Kaleiçi’nin sokaklarını izleyerek eski limana doğru inin. Yol boyunca denizi yukarıdan görebileceğiniz bir noktada durun. Eski şehri gezdikten sonra sahilde vakit geçirin. Şehrin dışına da çıkacaksanız bu geziye ayrı bir gün ayırın.",
      headline: "Kaleiçi sokakları ve Akdeniz manzaraları",
      paragraphs: [
        "Antalya’da tarihî limanın yukarısından başlayıp Kaleiçi sokaklarından aşağı inin. Kısa bir yürüyüşte gölgeli geçitlerden açık deniz manzarasına ulaşırsınız. Bir avluda durup soluklanmak veya dikkatinizi çeken bir ara sokağa sapmak için acele etmeyin.",
        "Kıyıya indiğinizde liman çevresinde vakit geçirebilir ya da günün kalanını şehrin başka bir yüzüne ayırabilirsiniz. Düden, taş evlerle başlayan geziye suyun şekillendirdiği başka bir manzara ekler.",
      ],
      highlights: [
        { title: "Kaleiçi", description: "Eski şehri yürüyerek gezin. Ana güzergâhın arasındaki küçük sokaklara ve avlulara da zaman ayırın." },
        { title: "Yat Limanı", description: "Su kenarında mola verip Kaleiçi’ne aşağıdan bakın. Biraz önce yürüdüğünüz sokakların kıyıyla bağlantısı burada daha belirgin." },
        { title: "Düden Şelaleleri", description: "Şelaleler için ayrı bir durak planlayın. Çevresindeki manzara, eski şehir yürüyüşünden sonra günün temposunu değiştirir." },
      ],
    },
  },
  pamukkale: {
    de: {
      bannerIntro: "Nehmen Sie sich Zeit für die weißen Terrassen von Pamukkale und beobachten Sie, wie sich das Licht in den Becken spiegelt. Gehen Sie anschließend durch Hierapolis, um denselben Hang von der antiken Stadt aus zu sehen. Planen Sie Zeit für das Theater und eine Pause zwischen den Stationen ein. So lassen sich die Landschaft und die Ruinen in Ruhe betrachten.",
      headline: "Weiße Terrassen und eine antike Stadt",
      paragraphs: [
        "Gehen Sie ohne Eile zu den Aussichtspunkten an den Travertinterrassen. Wenn Sie die Perspektive wechseln, werden die unterschiedlichen Höhen und Rundungen am weißen Hang deutlicher. Machen Sie Pausen an den Stellen mit weitem Blick.",
        "Gehen Sie oberhalb der Terrassen weiter nach Hierapolis. Lassen Sie Zeit für die Wege zwischen den Ruinen und für das antike Theater. Von den Sitzreihen aus sehen Sie den Hang und die umliegende Landschaft."
      ],
      highlights: [
        {
          title: "Travertinterrassen",
          description: "Achten Sie auf die verschiedenen Ebenen und Formen der Terrassen. Halten Sie dort, wo sich der Blick über die weißen Hänge öffnet."
        },
        {
          title: "Hierapolis",
          description: "Gehen Sie oberhalb der Terrassen weiter zur antiken Stadt. Nehmen Sie sich auch Zeit für die Wege zwischen den größeren Ruinen."
        },
        {
          title: "Antikes Theater",
          description: "Planen Sie einen Halt am Theater ein und betrachten Sie den Hang einen Moment von den Sitzreihen aus."
        }
      ]
    },
    ru: {
      bannerIntro: "Выделите время на белые террасы Памуккале и посмотрите, как свет отражается в бассейнах. Затем пройдитесь по Иераполису, чтобы увидеть тот же склон со стороны древнего города. Оставьте время на театр и паузу между остановками. В спокойном темпе можно рассмотреть и пейзаж, и руины.",
      headline: "Белые террасы и античный город",
      paragraphs: [
        "Не спеша пройдите по смотровым площадкам у травертиновых террас. Когда меняется точка обзора, лучше видны разные уровни и изгибы белого склона. Остановитесь в нескольких местах, откуда открывается общий вид.",
        "Затем продолжите прогулку по Иераполису. Оставьте время и на дорожки между руинами, и на античный театр. С каменных рядов виден склон и окружающий пейзаж."
      ],
      highlights: [
        {
          title: "Травертиновые террасы",
          description: "Рассмотрите разные уровни и очертания террас. Сделайте паузу там, где открывается панорама белого склона."
        },
        {
          title: "Иераполис",
          description: "Поднимитесь выше террас к античному городу. Неспешно пройдитесь между основными руинами."
        },
        {
          title: "Античный театр",
          description: "Включите театр в маршрут и остановитесь, чтобы посмотреть на склон с его зрительских рядов."
        }
      ]
    },
    fr: {
      bannerIntro: "Prenez le temps d’observer les terrasses blanches de Pamukkale et la lumière qui se reflète dans les bassins. Traversez ensuite l’ancienne Hiérapolis pour voir la même pente sous un autre angle. Gardez du temps pour le théâtre et pour une pause entre les étapes. Une visite sans hâte permet de profiter à la fois du paysage et des vestiges.",
      headline: "Terrasses blanches et cité antique",
      paragraphs: [
        "Parcourez sans vous presser les points de vue sur les terrasses de travertin. Les différents niveaux et les courbes du paysage se révèlent à mesure que vous changez de perspective. Arrêtez-vous aux endroits où la vue s’ouvre sur les versants blancs.",
        "Continuez jusqu’à Hiérapolis et prenez le temps de parcourir les chemins entre les vestiges. Au théâtre, observez depuis les gradins la pente et le paysage alentour."
      ],
      highlights: [
        {
          title: "Terrasses de travertin",
          description: "Observez les niveaux et les contours des terrasses. Faites une pause quand la vue s’ouvre sur l’ensemble du versant blanc."
        },
        {
          title: "Hiérapolis",
          description: "Remontez au-dessus des terrasses vers la cité antique. Prenez le temps de marcher entre les principaux vestiges."
        },
        {
          title: "Théâtre antique",
          description: "Prévoyez une halte au théâtre pour observer le versant et le paysage depuis les gradins."
        }
      ]
    },
    es: {
      bannerIntro: "Dedica tiempo a las terrazas blancas de Pamukkale y observa cómo se refleja la luz en las pozas. Recorre después la antigua Hierápolis para ver la misma ladera desde otra perspectiva. Deja tiempo para visitar el teatro y hacer una pausa entre paradas. Un paseo sin prisa permite disfrutar tanto del paisaje como de las ruinas.",
      headline: "Terrazas blancas y una ciudad antigua",
      paragraphs: [
        "Recorre los miradores de las terrazas de travertino sin prisa. Los cambios de altura y las curvas se aprecian mejor si te detienes en los puntos abiertos de la ladera. Deja margen para contemplar el conjunto desde más de un ángulo.",
        "Continúa hacia Hierápolis y dedica tiempo a los caminos entre las ruinas. En el teatro, detente a observar la ladera y el paisaje desde las gradas."
      ],
      highlights: [
        {
          title: "Terrazas de travertino",
          description: "Fíjate en los distintos niveles y contornos de las terrazas. Detente donde se abre la vista sobre las laderas blancas."
        },
        {
          title: "Hierápolis",
          description: "Continúa hacia la ciudad antigua, por encima de las terrazas. Recorre con calma los caminos que conectan las ruinas."
        },
        {
          title: "Teatro antiguo",
          description: "Incluye el teatro en el recorrido y detente a contemplar la ladera desde las gradas."
        }
      ]
    },
    en: {
      bannerIntro: "Give yourself time to take in Pamukkale’s white terraces and see how the pools catch the light. Then walk through the ancient city of Hierapolis for a different view of the same hillside. Leave time for the theatre and a pause between stops. A slower visit gives you space to enjoy both the landscape and the ruins.",
      headline: "White terraces and an ancient city",
      paragraphs: [
        "The travertines are the first view many visitors come for. Give yourself time to see their shape from more than one angle. The white ridges and small pools are easiest to appreciate when the visit has room for a slower walk.",
        "Above the terraces lies Hierapolis. Allow part of the visit for the ancient city and the theatre, where the views help explain how the ruins sit in the landscape. Taken together, the terraces and the archaeological site make a fuller day than either stop on its own.",
      ],
      highlights: [
        { title: "Travertine terraces", description: "Spend time with the varying levels and edges of the terraces. Pause where the view opens across the white slopes." },
        { title: "Hierapolis", description: "Continue above the terraces to the ancient city. Leave time for the spaces between the larger ruins as you walk." },
        { title: "Ancient theatre", description: "Make room for the theatre in your itinerary. Sit for a moment and look across the slope from the seating area." },
      ],
    },
    tr: {
      bannerIntro: "Pamukkale’nin beyaz travertenlerini ve ışığın havuzlara nasıl yansıdığını görmek için zaman ayırın. Ardından Hierapolis’te yürüyerek aynı yamaca antik kentten bakın. Tiyatroya ve duraklar arasında kısa molalara vakit bırakın. Geziyi aceleye getirmediğinizde hem manzaraya hem kalıntılara daha yakından bakabilirsiniz.",
      headline: "Beyaz travertenler ve antik bir kent",
      paragraphs: [
        "Çoğu gezgin Pamukkale’ye ilk olarak travertenleri görmek için gelir. Beyaz sırtların ve küçük havuzların biçimini farklı açılardan görmek için zaman ayırın. Acele etmeden yürüdüğünüzde terasların birbirine nasıl bağlandığı daha iyi görünür.",
        "Terasların yukarısında Hierapolis uzanır. Antik kente ve tiyatroya zaman ayırdığınızda, kalıntıların yamaca nasıl yerleştiğini de görebilirsiniz. Travertenleri ve antik kenti aynı gezide dolaşmak, Pamukkale’nin doğal ve tarihî yönlerini bir araya getirir.",
      ],
      highlights: [
        { title: "Travertenler", description: "Terasların farklı yüksekliklerini ve kıvrımlarını izleyin. Beyaz yamaçların bir arada göründüğü noktalarda kısa molalar verin." },
        { title: "Hierapolis", description: "Terasların üzerinden antik kente devam edin. Büyük kalıntıların arasındaki yolları da acele etmeden yürüyün." },
        { title: "Antik tiyatro", description: "Tiyatroyu programınıza dahil edin. Oturma sıralarından yamaca ve çevredeki manzaraya bakmak için biraz durun." },
      ],
    },
  },
  izmir: {
    de: {
      bannerIntro: "Beginnen Sie in Konak, wo sich die Stadt zur Bucht hin öffnet. In Kemeraltı lohnt sich ein Abstecher in kleinere Gassen, wenn ein Laden oder Hof Ihre Aufmerksamkeit weckt. Später können Sie am Kordon am Wasser entlang spazieren. Suchen Sie sich einen Platz mit Blick auf die Fähren in der Bucht.",
      headline: "Basargassen und Leben an der Bucht",
      paragraphs: [
        "Starten Sie in Konak, wo die Stadt auf die Bucht trifft. Gehen Sie anschließend nach Kemeraltı und schlendern Sie zwischen Läden, kleinen Passagen und Plätzen für eine Essenspause. Lassen Sie Ihren Weg beim Gehen entstehen.",
        "Verbringen Sie einen Teil des Nachmittags am Kordon. Nach den engen Marktstraßen ist die offene Uferpromenade eine willkommene Abwechslung. Wenn Sie den Fähren über die Bucht nachschauen, lernen Sie die Stadt auch ohne weitere Station kennen."
      ],
      highlights: [
        {
          title: "Konak",
          description: "Beginnen Sie in der Nähe des Platzes und orientieren Sie sich an der Bucht. Die Wege zum Markt liegen nur einen kurzen Spaziergang entfernt."
        },
        {
          title: "Kemeraltı",
          description: "Entdecken Sie die kleinen Gassen zwischen den Hauptwegen. Nehmen Sie sich Zeit für einen Kaffee, einen Snack oder einen Blick in eine der Passagen."
        },
        {
          title: "Kordon",
          description: "Beschließen Sie den Tag mit einem Spaziergang am Wasser und schauen Sie den Fähren in der Bucht zu. Nach einem vollen Tag lohnt sich eine Pause im Sitzen."
        }
      ]
    },
    ru: {
      bannerIntro: "Начните в Конаке, где город выходит к заливу. В Кемералты сверните на небольшую улицу, если заметите интересный двор или лавку. Позже отправляйтесь на Кордон для прогулки у воды. Выберите место, откуда видно паромы, пересекающие залив.",
      headline: "От торговых улиц к берегу залива",
      paragraphs: [
        "Начните знакомство с Измиром в Конаке, у залива. Затем зайдите в Кемералты и пройдитесь среди лавок, небольших проходов и мест, где можно перекусить. Пусть маршрут складывается по дороге.",
        "Оставьте часть второй половины дня на Кордон. После узких улиц базара приятно пройтись по открытой набережной. Здесь можно посмотреть, как паромы пересекают залив, и отдохнуть без спешки."
      ],
      highlights: [
        {
          title: "Конак",
          description: "Начните рядом с площадью и сориентируйтесь у залива. Входы на рыночные улицы находятся неподалёку."
        },
        {
          title: "Кемералты",
          description: "Следуйте по небольшим улицам между главными рядами. Оставьте время на кофе, перекус или осмотр интересного прохода."
        },
        {
          title: "Кордон",
          description: "Завершите день прогулкой у воды и посмотрите на паромы в заливе. Если день был насыщенным, присядьте ненадолго."
        }
      ]
    },
    fr: {
      bannerIntro: "Commencez à Konak, là où la ville s’ouvre sur le golfe. Dans Kemeraltı, empruntez les petites rues si une boutique ou une cour attire votre regard. Rejoignez ensuite le Kordon pour une promenade au bord de l’eau. Choisissez une place d’où regarder passer les ferries.",
      headline: "Des ruelles du bazar aux rives du golfe",
      paragraphs: [
        "Commencez à Konak, là où la ville rejoint le golfe. Entrez ensuite dans Kemeraltı pour explorer les boutiques, les petits passages et les lieux où faire une pause. Laissez l’itinéraire se dessiner au fil de la marche.",
        "Consacrez une partie de l’après-midi au Kordon. Après les ruelles du bazar, la promenade ouverte sur l’eau change le rythme. Regarder les ferries traverser le golfe est une autre manière de découvrir la ville sans ajouter d’étapes."
      ],
      highlights: [
        {
          title: "Konak",
          description: "Commencez près de la place et prenez vos repères au bord du golfe. Les rues qui mènent au marché sont à quelques pas."
        },
        {
          title: "Kemeraltı",
          description: "Suivez les passages entre les rues principales. Gardez du temps pour un café, un en-cas ou un détour dans une galerie."
        },
        {
          title: "Kordon",
          description: "Terminez par le front de mer et regardez les ferries traverser le golfe. Si la journée a été bien remplie, prenez le temps de vous asseoir."
        }
      ]
    },
    es: {
      bannerIntro: "Empieza en Konak, donde la ciudad se abre a la bahía. En Kemeraltı, sigue un callejón cuando te llame la atención una tienda o un patio. Más tarde, baja al Kordon para dar un paseo junto al agua. Elige un lugar desde el que ver cruzar los ferris.",
      headline: "Callejones de mercado y vida junto a la bahía",
      paragraphs: [
        "Empieza en Konak, donde la ciudad se abre a la bahía. Después entra en Kemeraltı y pasea entre tiendas, pasajes y lugares donde hacer una pausa para comer. Deja que la ruta vaya tomando forma mientras caminas.",
        "Dedica parte de la tarde al Kordon. Después de las calles estrechas del bazar, el paseo abierto junto al agua cambia el ritmo. Ver los ferris cruzar la bahía es otra manera de conocer la ciudad sin añadir más paradas."
      ],
      highlights: [
        {
          title: "Konak",
          description: "Empieza cerca de la plaza y oriéntate junto a la bahía. Las calles que llevan al mercado quedan a poca distancia a pie."
        },
        {
          title: "Kemeraltı",
          description: "Sigue los callejones entre las calles principales. Deja tiempo para un café, un tentempié o para curiosear en algún pasaje."
        },
        {
          title: "Kordon",
          description: "Termina el día con un paseo junto al agua y mira los ferris cruzar la bahía. Si el día ha sido intenso, haz una pausa junto al mar."
        }
      ]
    },
    en: {
      bannerIntro: "Start at Konak, where the city opens onto the bay. In Kemeraltı, follow the smaller lanes when a shop or courtyard catches your eye. Later, head to the Kordon for a walk with more room to breathe. Pick a spot by the water to watch the ferries cross.",
      headline: "Market lanes and life along the bay",
      paragraphs: [
        "Start in Konak, where the city opens towards the bay, then head into Kemeraltı. The market lanes bring the pace closer, with shops, small passages and chances to stop for something to eat. Let the route take shape as you walk and leave time for a detour.",
        "Later, spend part of the afternoon on the Kordon. The open waterfront feels different after the covered lanes, and the ferries give the bay a steady rhythm. It is an easy way to take in a different side of İzmir without filling the day with stops.",
      ],
      highlights: [
        { title: "Konak", description: "Begin near the square and take a moment to get your bearings by the bay. The routes into the market are close by." },
        { title: "Kemeraltı", description: "Follow the smaller lanes between the main routes. Allow time for coffee, a snack or a look inside one of the passages." },
        { title: "Kordon", description: "Finish with a waterfront walk and watch the ferries crossing the bay. Leave time to sit if the day has been busy." },
      ],
    },
    tr: {
      bannerIntro: "Şehrin körfeze açıldığı Konak’tan başlayın. Kemeraltı’nda ilginizi çeken bir dükkân ya da avlu gördüğünüzde ara sokaklara sapın. Günün ilerleyen saatlerinde daha açık bir yürüyüş için Kordon’a çıkın. Kıyıda bir yer seçip körfezden geçen vapurları izleyin.",
      headline: "Çarşı sokakları ve körfez kıyısı",
      paragraphs: [
        "İzmir’e Konak’tan, şehrin körfeze açıldığı yerden başlayın. Sonra Kemeraltı’na girip dükkânların, küçük geçitlerin ve yemek molası verebileceğiniz durakların arasından yürüyün. Rotanın biraz da yürürken şekillenmesine izin verin.",
        "Öğleden sonranın bir bölümünü Kordon’a ayırın. Çarşının dar sokaklarından sonra açık kıyıda yürümek günün ritmini değiştirir. Körfezden geçen vapurları izlemek de yeni duraklar eklemeden şehrin başka bir yüzünü görmenin kolay bir yolu.",
      ],
      highlights: [
        { title: "Konak", description: "Meydanın yakınından başlayıp körfez kıyısında yönünüzü belirleyin. Çarşıya çıkan yollar buradan kısa bir yürüyüş mesafesinde." },
        { title: "Kemeraltı", description: "Ana güzergâhların arasındaki küçük sokakları takip edin. Kahveye, bir atıştırmalığa veya ilginizi çeken bir geçide zaman ayırın." },
        { title: "Kordon", description: "Günü kıyıda yürüyüp körfezi geçen vapurları izleyerek tamamlayın. Yürüyüşün arasına denize karşı kısa bir mola ekleyin." },
      ],
    },
  },
} satisfies Record<keyof typeof destinations, Record<Locale, DestinationStory>>;

export const destinationPhotos: Record<keyof typeof destinations, { folder: string; banner: number; highlights: number }> = {
  cappadocia: { folder: "kapadokya", banner: 3, highlights: 5 },
  istanbul: { folder: "istanbul", banner: 3, highlights: 5 },
  cyprus: { folder: "kibris", banner: 6, highlights: 2 },
  fethiye: { folder: "fethiye", banner: 5, highlights: 6 },
  antalya: { folder: "antalya", banner: 2, highlights: 1 },
  pamukkale: { folder: "denizli", banner: 2, highlights: 3 },
  izmir: { folder: "izmir", banner: 1, highlights: 3 },
};

export function destinationPhotoPath(destination: keyof typeof destinations, number: number) {
  const { folder } = destinationPhotos[destination];
  return `/images/${folder}/${folder}${number}.jpg`;
}

export function tourPhoto(tour: Tour) {
  if (tour.photo !== undefined) return destinationPhotoPath(tour.destination, tour.photo);

  const index = tours.filter(({ destination }) => destination === tour.destination).findIndex(({ id }) => id === tour.id);
  return destinationPhotoPath(tour.destination, Math.max(index, 0) % 6 + 1);
}
