import type { Tour } from "./catalog";

export const activities: Tour[] = [
  {
    id: "atv",
    kind: "activity",
    destination: "cappadocia",
    photo: 5,
    durationHours: 2,
    priceTry: 1000,
    translations: {
      de: {
        slug: "quad-tour-kappadokien",
        title: "Quad-Tour bei Sonnenuntergang in Kappadokien",
        summary: "Erkunden Sie Kappadokiens Täler auf einer zweistündigen Quad-Tour mit Guide und Fotopausen im Abendlicht.",
        itinerary:
          "Die Quad-Tour eignet sich für Paare und Gruppen von Freunden. Fahrten sind zu verschiedenen Tageszeiten möglich. Wer die Täler im Morgen- oder Abendlicht erleben möchte, kann eine Fahrt zum Sonnenaufgang oder Sonnenuntergang anfragen.",
        details: {
          overview: [
            "Die Quad-Tour eignet sich für Paare und Gruppen von Freunden. Fahrten sind zu verschiedenen Tageszeiten möglich. Wer die Täler im Morgen- oder Abendlicht erleben möchte, kann eine Fahrt zum Sonnenaufgang oder Sonnenuntergang anfragen.",
            "Der Preis gilt pro Quad. Pro Fahrzeug können höchstens zwei Personen mitfahren. Geben Sie bei Ihrer Anfrage an, wie viele Personen mitfahren und wie viele Quads Sie möchten.",
          ],
          stops: [
            {
              title: "Abholung und Einweisung",
              description:
                "Nach der Terminabsprache werden Sie etwa 60 bis 90 Minuten vor Beginn an Ihrem Hotel abgeholt und zur Strecke gebracht. Vor der Abfahrt erklärt Ihr Guide den Ablauf und die Sicherheitsregeln.",
              mapQuery: null,
            },
            {
              title: "Zwei Stunden durch die Täler",
              description:
                "Die Route kann durch das Kılıç-Tal, das Rote Tal, das Liebestal und das Zemi-Tal führen. Es gibt kurze Fotopausen. Bei Sonnenaufgang oder Sonnenuntergang richtet der Guide die Stopps nach dem Sonnenstand aus.",
              mapQuery: null,
            },
            {
              title: "Rückfahrt zum Hotel",
              description:
                "Nach der Fahrt kehren Sie mit dem Guide zum Ausgangspunkt zurück. Dort können Sie sich frisch machen, bevor Sie zurück zum Hotel gebracht werden.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Abholung am Hotel und Rücktransfer",
              "Ausrüstung wie Helme",
              "Masken und Hauben",
              "Professionelle Reiseleitung",
            ],
            excluded: ["Persönliche Ausgaben während der Tour"],
          },
          questions: [
            {
              icon: "essentials",
              title: "Was sollte ich vor der Buchung klären?",
              description:
                "Fragen Sie nach Alter, Wartung und Versicherung der Quads sowie nach dem Versicherungsschutz für alle Teilnehmenden. Klären Sie, ob der Veranstalter eine TÜRSAB-Zulassung hat, welche Sicherheitsvorkehrungen vor der Fahrt getroffen werden und ob ein ortskundiger professioneller Guide die Gruppe begleitet.",
            },
          ],
        },
      },
      ru: {
        slug: "kvadrotsikly-v-kappadokii",
        title: "Поездка на квадроцикле на закате в Каппадокии",
        summary: "Двухчасовая поездка с гидом по долинам Каппадокии с остановками для фотографий в вечернем свете.",
        itinerary:
          "Поездка подходит для пар и компаний друзей. Время можно согласовать при бронировании. Если вы хотите увидеть долины в утреннем или вечернем свете, запросите поездку на рассвете или закате.",
        details: {
          overview: [
            "Поездка подходит для пар и компаний друзей. Время можно согласовать при бронировании. Если вы хотите увидеть долины в утреннем или вечернем свете, запросите поездку на рассвете или закате.",
            "Цена указана за квадроцикл. На одном квадроцикле могут ехать не более двух человек. В запросе укажите число участников и необходимое количество квадроциклов.",
          ],
          stops: [
            {
              title: "Трансфер и инструктаж",
              description:
                "После согласования времени вас заберут из отеля примерно за 60–90 минут до начала и отвезут к месту старта. Перед выездом гид проведёт инструктаж и объяснит правила безопасности.",
              mapQuery: null,
            },
            {
              title: "Два часа по долинам",
              description:
                "Маршрут может проходить через долины Кылыч, Красную, Любви и Земи. По пути предусмотрены короткие остановки для фотографий. На рассвете или закате гид подбирает долины и время остановок с учётом положения солнца.",
              mapQuery: null,
            },
            {
              title: "Возвращение в отель",
              description:
                "После поездки вы вернётесь с гидом к месту старта. Там можно будет привести себя в порядок, после чего вас отвезут в отель.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Трансфер из отеля и обратно",
              "Снаряжение, включая шлемы",
              "Маски и подшлемники",
              "Профессиональный гид",
            ],
            excluded: ["Личные расходы во время поездки"],
          },
          questions: [
            {
              icon: "essentials",
              title: "Что уточнить перед бронированием?",
              description:
                "Уточните возраст квадроциклов, порядок их обслуживания, страховку техники и страховое покрытие для каждого участника. Спросите, есть ли у организатора разрешение TÜRSAB, какие меры безопасности предусмотрены перед выездом и будет ли группу сопровождать профессиональный гид, знающий местность.",
            },
          ],
        },
      },
      fr: {
        slug: "excursion-quad-cappadoce",
        title: "Excursion en quad au coucher du soleil en Cappadoce",
        summary: "Parcourez les vallées de Cappadoce lors d’une sortie guidée de deux heures en quad avec des pauses photo à la lumière du soir.",
        itinerary:
          "La sortie convient aux couples et aux groupes d’amis. Plusieurs horaires sont possibles. Demandez un départ au lever ou au coucher du soleil pour découvrir les vallées dans la lumière du matin ou du soir.",
        details: {
          overview: [
            "La sortie convient aux couples et aux groupes d’amis. Plusieurs horaires sont possibles. Demandez un départ au lever ou au coucher du soleil pour découvrir les vallées dans la lumière du matin ou du soir.",
            "Le prix est indiqué par quad, avec un maximum de deux personnes par véhicule. Dans votre demande, précisez le nombre de participants et le nombre de quads souhaité.",
          ],
          stops: [
            {
              title: "Transfert et consignes",
              description:
                "Une fois l’horaire convenu, nous venons vous chercher à votre hôtel environ 60 à 90 minutes avant le départ et vous conduisons jusqu’au circuit. Sur place, le guide présente le déroulement de la sortie et les consignes de sécurité.",
              mapQuery: null,
            },
            {
              title: "Deux heures dans les vallées",
              description:
                "L’itinéraire peut traverser les vallées de Kılıç, Rouge, de l’Amour et de Zemi. De courtes pauses sont prévues pour prendre des photos. Au lever ou au coucher du soleil, le guide choisit les vallées et les horaires des arrêts en fonction de la lumière.",
              mapQuery: null,
            },
            {
              title: "Retour à l’hôtel",
              description:
                "Après la sortie, vous revenez avec votre guide au point de départ. Vous pouvez vous nettoyer sur place avant le transfert vers votre hôtel.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Transfert depuis et vers l’hôtel",
              "Équipement dont casque",
              "Masques et charlottes",
              "Guide professionnel",
            ],
            excluded: ["Dépenses personnelles pendant la sortie"],
          },
          questions: [
            {
              icon: "essentials",
              title: "Que vérifier avant de réserver ?",
              description:
                "Renseignez-vous sur l’âge des quads, leur entretien et leur assurance, ainsi que sur la couverture de chaque participant. Vérifiez l’agrément TÜRSAB de l’organisateur, les mesures de sécurité prévues avant le départ et la présence d’un guide professionnel qui connaît le terrain.",
            },
          ],
        },
      },
      es: {
        slug: "ruta-en-quad-en-capadocia",
        title: "Ruta en quad al atardecer en Capadocia",
        summary: "Recorre los valles de Capadocia en una ruta guiada en quad de dos horas con paradas para fotografiar la luz del atardecer.",
        itinerary:
          "La ruta es una opción para parejas y grupos de amigos. Hay distintos horarios. Puedes solicitar una salida al amanecer o al atardecer para ver los valles con la luz de la mañana o de la tarde.",
        details: {
          overview: [
            "La ruta es una opción para parejas y grupos de amigos. Hay distintos horarios. Puedes solicitar una salida al amanecer o al atardecer para ver los valles con la luz de la mañana o de la tarde.",
            "El precio es por quad, con un máximo de dos personas por vehículo. Indica cuántas personas viajarán y cuántos quads quieres en tu solicitud.",
          ],
          stops: [
            {
              title: "Recogida e instrucciones",
              description:
                "Una vez acordada la hora, te recogeremos en el hotel entre 60 y 90 minutos antes de la salida para llevarte a la pista. Allí el guía explicará cómo se desarrolla la ruta y las normas de seguridad.",
              mapQuery: null,
            },
            {
              title: "Dos horas por los valles",
              description:
                "Según el recorrido, la ruta puede pasar por los valles de Kılıç, Rojo, del Amor y de Zemi. Harás paradas breves para sacar fotos. Al amanecer o al atardecer, el guía elige los valles y ajusta las paradas según la posición del sol.",
              mapQuery: null,
            },
            {
              title: "Regreso al hotel",
              description:
                "Al terminar la ruta, volverás al punto de salida con tu guía. Allí podrás asearte antes del traslado de vuelta al hotel.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Recogida en el hotel y traslado de vuelta",
              "Equipo como cascos",
              "Mascarillas y gorros",
              "Guía profesional",
            ],
            excluded: ["Gastos personales durante la ruta"],
          },
          questions: [
            {
              icon: "essentials",
              title: "¿Qué conviene comprobar antes de reservar?",
              description:
                "Pregunta por la antigüedad, el mantenimiento y el seguro de los quads, así como por la cobertura de cada participante. Comprueba si el organizador cuenta con autorización de TÜRSAB, qué medidas de seguridad se toman antes de salir y si os acompaña un guía profesional que conoce la zona.",
            },
          ],
        },
      },
      en: {
        slug: "cappadocia-atv",
        title: "Cappadocia ATV Tour at Sunset",
        summary: "Ride through Cappadocia’s valleys on a two-hour guided ATV tour with photo stops in the evening light.",
        itinerary:
          "The ATV tour is an option for couples and groups of friends. Rides are available at different times of day. Ask for sunrise or sunset if you’d like to see the valleys in the morning or evening light.",
        details: {
          overview: [
            "The ATV tour is an option for couples and groups of friends. Rides are available at different times of day. Ask for sunrise or sunset if you’d like to see the valleys in the morning or evening light.",
            "Pricing is per ATV, with up to two people on each vehicle. When you enquire, specify the number of guests and how many ATVs you’d like.",
          ],
          stops: [
            {
              title: "Hotel Pickup and Safety Briefing",
              description:
                "Once the time is agreed, we’ll pick you up from your hotel about 60 to 90 minutes before the ride and take you to the track. Your guide will explain the tour and go over the safety precautions before you set off.",
              mapQuery: null,
            },
            {
              title: "Two Hours in Cappadocia’s Valleys",
              description:
                "The guided ride can take you through Kılıç Valley, Red Valley, Love Valley and Zemi Valley, with short breaks for photos. For sunrise and sunset departures, your guide chooses valleys and times the stops according to the position of the sun.",
              mapQuery: null,
            },
            {
              title: "Return to Your Hotel",
              description:
                "At the end of the ride, you’ll return to the starting point with your guide. After a chance to clean up, you’ll be taken back to your hotel.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Hotel pickup and drop-off",
              "Tour equipment such as helmets",
              "Masks and caps",
              "Professional tour guide",
            ],
            excluded: ["Personal expenses during the tour"],
          },
          questions: [
            {
              icon: "essentials",
              title: "What should I check before booking?",
              description:
                "Ask about the age, maintenance and insurance of the ATVs, and check the insurance coverage for each participant. Also confirm that the operator is a TÜRSAB-approved travel agency, that safety measures are taken before departure and that a professional guide who knows the area will lead the ride.",
            },
          ],
        },
      },
      tr: {
        slug: "kapadokya-atv-turu",
        title: "Kapadokya Gün Batımı ATV Turu",
        summary: "Kapadokya’nın vadilerini iki saatlik rehberli ATV turunda keşfedin ve gün batımında fotoğraf molaları verin.",
        itinerary:
          "ATV turuna arkadaş grubunuzla veya çift olarak katılabilirsiniz. Günün farklı saatlerinde tur düzenlenebilir. Vadileri sabah ya da akşam ışığında görmek için gün doğumu veya gün batımı saatini talep edebilirsiniz.",
        details: {
          overview: [
            "ATV turuna arkadaş grubunuzla veya çift olarak katılabilirsiniz. Günün farklı saatlerinde tur düzenlenebilir. Vadileri sabah ya da akşam ışığında görmek için gün doğumu veya gün batımı saatini talep edebilirsiniz.",
            "Fiyat ATV başınadır ve bir araca en fazla iki kişi binebilir. Bilgi talebinizde katılımcı sayısıyla birlikte kaç ATV istediğinizi de belirtin.",
          ],
          stops: [
            {
              title: "Otelden Alış ve Güvenlik Bilgilendirmesi",
              description:
                "Tur saati belirlendikten sonra, sürüşten yaklaşık bir ila bir buçuk saat önce otelinizden alınıp parkura götürülürsünüz. Sürüş başlamadan önce rehberiniz programı ve güvenlik kurallarını açıklar.",
              mapQuery: null,
            },
            {
              title: "Kapadokya Vadilerinde İki Saatlik Sürüş",
              description:
                "Rehberli sürüşün rotası Kılıç Vadisi, Kızıl Vadi, Aşk Vadisi ve Zemi Vadisi’nden geçebilir. Yol boyunca fotoğraf çekmek için kısa molalar verilir. Gün doğumu ve gün batımı turlarında vadi ve mola saatleri güneşin konumuna göre belirlenir.",
              mapQuery: null,
            },
            {
              title: "Otele Dönüş",
              description:
                "Sürüşün sonunda rehberinizle birlikte başlangıç noktasına dönersiniz. Temizlenmek için verilen sürenin ardından otelinize bırakılırsınız.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Otelden alma ve otele bırakma",
              "Kask gibi tur ekipmanları",
              "Maske ve bone",
              "Profesyonel tur rehberi",
            ],
            excluded: ["Tur sırasındaki kişisel harcamalar"],
          },
          questions: [
            {
              icon: "essentials",
              title: "Rezervasyondan önce nelere dikkat etmeli?",
              description:
                "ATV’lerin yaşını, bakım durumunu ve araç sigortasını, ayrıca her katılımcının sigorta kapsamını sorun. Acentenin TÜRSAB onayını, tur öncesi hangi güvenlik önlemlerinin alındığını ve bölgeyi bilen profesyonel bir rehberin gruba eşlik edeceğini teyit edin.",
            },
          ],
        },
      },
    },
  },
  {
    id: "jeep",
    kind: "activity",
    destination: "cappadocia",
    photo: 3,
    durationHours: 2,
    priceTry: 3500,
    translations: {
      de: {
        slug: "jeep-safari-kappadokien",
        title: "Jeep-Safari in Kappadokien",
        summary: "Entdecken Sie auf einer zweistündigen Jeep-Safari fünf Fotostopps in Kappadokien, vom Görçeli-Tal bei Göreme bis zum Aussichtspunkt über dem Güllüdere-Tal.",
        itinerary:
          "Zur vereinbarten Zeit werden Sie am Hotel abgeholt. Ein professioneller Fahrer bringt Sie im Jeep zu Tälern, historischen Orten und Aussichtspunkten in Kappadokien. An jeder der fünf Stationen haben Sie rund 10 Minuten Zeit für Fotos.",
        details: {
          overview: [
            "Zur vereinbarten Zeit werden Sie am Hotel abgeholt. Ein professioneller Fahrer bringt Sie im Jeep zu Tälern, historischen Orten und Aussichtspunkten in Kappadokien. An jeder der fünf Stationen haben Sie rund 10 Minuten Zeit für Fotos.",
            "Zum Abschluss servieren wir Ihnen ein Glas Champagner für einen gemeinsamen Anstoß. Danach werden Sie zu Ihrem Hotel zurückgebracht.",
          ],
          stops: [
            {
              title: "Görçeli-Tal bei Göreme",
              description: "Der erste Fotostopp führt Sie ins Görçeli-Tal bei Göreme.",
              mapQuery: "Görçeli Vadisi, Göreme",
            },
            {
              title: "Baum mit Nazar-Amuletten",
              description: "Halten Sie für Fotos am Baum mit den Nazar-Amuletten.",
              mapQuery: "Nazar Boncuğu Ağacı, Göreme",
            },
            {
              title: "Hospital-Kloster",
              description: "Besuchen Sie das historische Hospital-Kloster und nehmen Sie sich Zeit für Fotos.",
              mapQuery: "Hospital Monastery, Cappadocia",
            },
            {
              title: "Aussichtspunkt Ortahisar",
              description: "Fotografieren Sie Ortahisar vom Aussichtspunkt aus.",
              mapQuery: "Ortahisar Panorama, Cappadocia",
            },
            {
              title: "Aussichtspunkt Güllüdere-Tal",
              description: "Zum letzten Fotostopp genießen Sie den Blick über das Güllüdere-Tal.",
              mapQuery: "Güllüdere Vadisi, Göreme",
            },
          ],
          coverage: {
            included: [
              "Abholung am Hotel und Rücktransfer",
              "Zweistündige Jeep-Safari",
              "Professioneller Jeep-Fahrer",
              "Champagner zum Abschluss",
            ],
            excluded: ["Persönliche Ausgaben"],
          },
        },
      },
      ru: {
        slug: "dzhip-safari-v-kappadokii",
        title: "Джип-сафари в Каппадокии",
        summary: "Двухчасовое джип-сафари с пятью остановками для фотографий, от долины Гёрчели у Гёреме до панорамы долины Гюллюдере.",
        itinerary:
          "В согласованное время вас заберут из отеля. Профессиональный водитель отвезёт вас на джипе в долины, к историческим местам и на смотровые площадки Каппадокии. На каждой из пяти остановок будет около 10 минут для фотографий.",
        details: {
          overview: [
            "В согласованное время вас заберут из отеля. Профессиональный водитель отвезёт вас на джипе в долины, к историческим местам и на смотровые площадки Каппадокии. На каждой из пяти остановок будет около 10 минут для фотографий.",
            "В конце поездки мы предложим шампанское для символического тоста, а затем отвезём вас обратно в отель.",
          ],
          stops: [
            {
              title: "Долина Гёрчели у Гёреме",
              description: "Первая остановка для фотографий — долина Гёрчели у Гёреме.",
              mapQuery: "Görçeli Vadisi, Göreme",
            },
            {
              title: "Дерево с амулетами от сглаза",
              description: "Остановитесь у дерева с амулетами назар, чтобы сделать фотографии.",
              mapQuery: "Nazar Boncuğu Ağacı, Göreme",
            },
            {
              title: "Госпитальный монастырь",
              description: "Сделайте фотографии у исторического Госпитального монастыря.",
              mapQuery: "Hospital Monastery, Cappadocia",
            },
            {
              title: "Панорама Ортахисара",
              description: "Сфотографируйте Ортахисар со смотровой площадки.",
              mapQuery: "Ortahisar Panorama, Cappadocia",
            },
            {
              title: "Панорама долины Гюллюдере",
              description: "Последняя остановка открывает вид на долину Гюллюдере.",
              mapQuery: "Güllüdere Vadisi, Göreme",
            },
          ],
          coverage: {
            included: [
              "Трансфер из отеля и обратно",
              "Двухчасовое джип-сафари",
              "Услуги профессионального водителя джипа",
              "Шампанское в конце поездки",
            ],
            excluded: ["Личные расходы"],
          },
        },
      },
      fr: {
        slug: "safari-jeep-cappadoce",
        title: "Safari en jeep en Cappadoce",
        summary: "Partez pour deux heures de safari en jeep avec cinq pauses photo, de la vallée de Görçeli à Göreme au panorama de la vallée de Güllüdere.",
        itinerary:
          "À l’heure convenue, nous venons vous chercher à votre hôtel. Un chauffeur professionnel vous conduit en jeep dans les vallées de Cappadoce et vous emmène vers des sites historiques et des belvédères. À chacune des cinq étapes, vous disposez d’environ 10 minutes pour prendre des photos.",
        details: {
          overview: [
            "À l’heure convenue, nous venons vous chercher à votre hôtel. Un chauffeur professionnel vous conduit en jeep dans les vallées de Cappadoce et vous emmène vers des sites historiques et des belvédères. À chacune des cinq étapes, vous disposez d’environ 10 minutes pour prendre des photos.",
            "En fin de parcours, nous vous offrons du champagne pour trinquer avant de vous ramener à votre hôtel.",
          ],
          stops: [
            {
              title: "Vallée de Görçeli à Göreme",
              description: "La première pause photo a lieu dans la vallée de Görçeli, près de Göreme.",
              mapQuery: "Görçeli Vadisi, Göreme",
            },
            {
              title: "Arbre aux amulettes nazar",
              description: "Faites une pause photo devant l’arbre aux amulettes contre le mauvais œil.",
              mapQuery: "Nazar Boncuğu Ağacı, Göreme",
            },
            {
              title: "Monastère de l’Hôpital",
              description: "Prenez le temps de photographier le monastère historique de l’Hôpital.",
              mapQuery: "Hospital Monastery, Cappadocia",
            },
            {
              title: "Panorama d’Ortahisar",
              description: "Photographiez Ortahisar depuis son belvédère.",
              mapQuery: "Ortahisar Panorama, Cappadocia",
            },
            {
              title: "Panorama de la vallée de Güllüdere",
              description: "La dernière pause photo offre une vue sur la vallée de Güllüdere.",
              mapQuery: "Güllüdere Vadisi, Göreme",
            },
          ],
          coverage: {
            included: [
              "Transfert depuis et vers l’hôtel",
              "Safari de deux heures en jeep",
              "Chauffeur de jeep professionnel",
              "Champagne en fin de parcours",
            ],
            excluded: ["Dépenses personnelles"],
          },
        },
      },
      es: {
        slug: "safari-en-jeep-en-capadocia",
        title: "Safari en jeep en Capadocia",
        summary: "Disfruta de un safari de dos horas en jeep con cinco paradas para sacar fotos, desde el valle de Görçeli en Göreme hasta el mirador del valle de Güllüdere.",
        itinerary:
          "Te recogeremos en el hotel a la hora acordada. Un conductor profesional te llevará en jeep por valles, lugares históricos y miradores de Capadocia. En cada una de las cinco paradas tendrás unos 10 minutos para hacer fotos.",
        details: {
          overview: [
            "Te recogeremos en el hotel a la hora acordada. Un conductor profesional te llevará en jeep por valles, lugares históricos y miradores de Capadocia. En cada una de las cinco paradas tendrás unos 10 minutos para hacer fotos.",
            "Al terminar el recorrido, te invitaremos a un brindis con champán antes de llevarte de vuelta al hotel.",
          ],
          stops: [
            {
              title: "Valle de Görçeli en Göreme",
              description: "La primera parada para fotos es en el valle de Görçeli, en la zona de Göreme.",
              mapQuery: "Görçeli Vadisi, Göreme",
            },
            {
              title: "Árbol de los amuletos nazar",
              description: "Haz una pausa para fotografiar el árbol de los amuletos contra el mal de ojo.",
              mapQuery: "Nazar Boncuğu Ağacı, Göreme",
            },
            {
              title: "Monasterio del Hospital",
              description: "Haz fotos en la parada junto al histórico Monasterio del Hospital.",
              mapQuery: "Hospital Monastery, Cappadocia",
            },
            {
              title: "Panorámica de Ortahisar",
              description: "Contempla y fotografía Ortahisar desde el mirador.",
              mapQuery: "Ortahisar Panorama, Cappadocia",
            },
            {
              title: "Panorámica del valle de Güllüdere",
              description: "La última parada ofrece vistas al valle de Güllüdere.",
              mapQuery: "Güllüdere Vadisi, Göreme",
            },
          ],
          coverage: {
            included: [
              "Recogida en el hotel y traslado de vuelta",
              "Safari de dos horas en jeep",
              "Servicio de conductor profesional de jeep",
              "Champán al final del recorrido",
            ],
            excluded: ["Gastos personales"],
          },
        },
      },
      en: {
        slug: "cappadocia-jeep-safari",
        title: "Cappadocia Jeep Safari",
        summary: "Explore Cappadocia on a two-hour jeep safari with five photo stops, from Görçeli Valley in Göreme to the Güllüdere Valley viewpoint.",
        itinerary:
          "We’ll pick you up from your hotel at the arranged time. A professional jeep driver will take you through Cappadocia’s valleys, historic sites and viewpoints. You’ll have around 10 minutes at each of the five stops for photos.",
        details: {
          overview: [
            "We’ll pick you up from your hotel at the arranged time. A professional jeep driver will take you through Cappadocia’s valleys, historic sites and viewpoints. You’ll have around 10 minutes at each of the five stops for photos.",
            "We’ll finish the safari with a complimentary champagne toast before taking you back to your hotel.",
          ],
          stops: [
            {
              title: "Göreme Görçeli Valley",
              description: "The first photo break is in Görçeli Valley near Göreme.",
              mapQuery: "Görçeli Vadisi, Göreme",
            },
            {
              title: "Evil Eye Tree",
              description: "Stop for photos at the tree hung with nazar, or evil eye, charms.",
              mapQuery: "Nazar Boncuğu Ağacı, Göreme",
            },
            {
              title: "Hospital Monastery",
              description: "Pause for photos at the historic Hospital Monastery.",
              mapQuery: "Hospital Monastery, Cappadocia",
            },
            {
              title: "Ortahisar Panorama",
              description: "Take in the view and photograph Ortahisar from the panoramic viewpoint.",
              mapQuery: "Ortahisar Panorama, Cappadocia",
            },
            {
              title: "Güllüdere Valley Panorama",
              description: "The final photo break overlooks Güllüdere Valley.",
              mapQuery: "Güllüdere Vadisi, Göreme",
            },
          ],
          coverage: {
            included: [
              "Hotel pickup and drop-off",
              "Two-hour jeep safari",
              "Professional jeep driver",
              "Champagne at the end of the tour",
            ],
            excluded: ["Personal expenses"],
          },
        },
      },
      tr: {
        slug: "kapadokya-jeep-safari",
        title: "Kapadokya Jeep Safari",
        summary: "Göreme Görçeli Vadisi’nden Güllüdere seyir noktasına uzanan iki saatlik Jeep Safari’de beş fotoğraf molası verin.",
        itinerary:
          "Belirlenen saatte otelinizden alınacaksınız. Profesyonel sürücünüz arazi aracıyla sizi Kapadokya’nın vadilerine, tarihi noktalarına ve seyir teraslarına götürecek. Beş durağın her birinde fotoğraf çekmek için yaklaşık 10 dakika ayrılacak.",
        details: {
          overview: [
            "Belirlenen saatte otelinizden alınacaksınız. Profesyonel sürücünüz arazi aracıyla sizi Kapadokya’nın vadilerine, tarihi noktalarına ve seyir teraslarına götürecek. Beş durağın her birinde fotoğraf çekmek için yaklaşık 10 dakika ayrılacak.",
            "Safari sonunda kısa bir kutlama için şampanya ikram edilecek. Ardından otelinize bırakılacaksınız.",
          ],
          stops: [
            {
              title: "Göreme Görçeli Vadisi",
              description: "İlk fotoğraf molası Göreme’deki Görçeli Vadisi’nde.",
              mapQuery: "Görçeli Vadisi, Göreme",
            },
            {
              title: "Nazar Boncuğu Ağacı",
              description: "Nazar boncuklarıyla süslü ağacın yanında fotoğraf molası verilecek.",
              mapQuery: "Nazar Boncuğu Ağacı, Göreme",
            },
            {
              title: "Hastane Manastırı",
              description: "Tarihi Hastane Manastırı’nda fotoğraf çekmek için durulacak.",
              mapQuery: "Hospital Monastery, Cappadocia",
            },
            {
              title: "Ortahisar Panorama",
              description: "Seyir noktasında Ortahisar manzarasını fotoğraflayabilirsiniz.",
              mapQuery: "Ortahisar Panorama, Cappadocia",
            },
            {
              title: "Güllüdere Vadisi Panorama",
              description: "Son fotoğraf molasında Güllüdere Vadisi’nin manzarasını göreceksiniz.",
              mapQuery: "Güllüdere Vadisi, Göreme",
            },
          ],
          coverage: {
            included: [
              "Otelden alma ve otele bırakma",
              "İki saatlik Jeep Safari",
              "Profesyonel Jeep sürücüsü",
              "Tur sonunda şampanya ikramı",
            ],
            excluded: ["Kişisel harcamalar"],
          },
        },
      },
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
