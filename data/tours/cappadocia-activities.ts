import type { Tour } from "./catalog";

export const cappadociaBalloon: Tour = {
  id: "balloon",
  kind: "activity",
  destination: "cappadocia",
  photo: 4,
  durationHours: 1,
  translations: {
    de: {
      slug: "ballonfahrt-kappadokien",
      title: "Ballonfahrt in Kappadokien",
      summary: "Sehen Sie Täler und Feenkamine bei einer etwa einstündigen Ballonfahrt über Kappadokien.",
      itinerary: "Die Standardfahrt dauert etwa eine Stunde. Vor dem Start können Sie die Vorbereitungen beobachten und fotografieren. Nach der Landung erhalten Sie ein persönliches Flugzertifikat.",
      details: {
        overview: ["Die Standardfahrt dauert etwa eine Stunde. Vor dem Start können Sie die Vorbereitungen beobachten und fotografieren. Nach der Landung erhalten Sie ein persönliches Flugzertifikat."],
        stops: [
          {
            title: "Abholung vom Hotel",
            description:
              "Die Abholzeit teilen wir Ihnen am Vortag per Nachricht oder Anruf mit. Buchungsformalitäten und Zahlung werden am Vortag abgeschlossen.",
            mapQuery: null,
          },
          {
            title: "Vorbereitung vor dem Start",
            description:
              "Je nach Wetter fahren wir zum Startplatz oder warten zunächst im Büro. Während der Wartezeit gibt es Snacks, Tee und Kaffee. Vor dem Start können Sie zusehen, wie die Ballons im frühen Morgenlicht befüllt werden.",
            mapQuery: null,
          },
          {
            title: "Einstündige Standardfahrt",
            description:
              "Sobald die Startfreigabe vorliegt, hebt der Ballon mit dem Piloten ab. Aus wechselnder Höhe sehen Sie Täler und Feenkamine und können fotografieren. Nach der Landung gibt es eine kleine Feier und ein Flugzertifikat auf Ihren Namen.",
            mapQuery: null,
          },
          {
            title: "Rückfahrt zum Hotel",
            description:
              "Die Fahrzeuge erwarten Sie am Landeplatz und bringen Sie zu Ihrem Hotel zurück.",
            mapQuery: null,
          },
        ],
        coverage: {
          included: [
            "Abholung am Hotel",
            "Snacks vor dem Start",
            "Einstündige Standardfahrt",
            "Persönliches Flugzertifikat",
            "Rückfahrt zum Hotel",
          ],
          excluded: [
            "Persönliche Ausgaben",
          ],
        },
      },
    },
    ru: {
      slug: "polet-na-share-v-kappadokii",
      title: "Полёт на воздушном шаре в Каппадокии",
      summary: "Посмотрите на долины и скальные столбы Каппадокии с воздушного шара во время часового полёта.",
      itinerary: "Стандартный полёт длится около часа. Перед взлётом можно понаблюдать за подготовкой шаров и сделать фотографии. После посадки вы получите именной сертификат.",
      details: {
        overview: ["Стандартный полёт длится около часа. Перед взлётом можно понаблюдать за подготовкой шаров и сделать фотографии. После посадки вы получите именной сертификат."],
        stops: [
          {
            title: "Трансфер из отеля",
            description:
              "Время выезда сообщат накануне по телефону или в сообщении. Оформление бронирования и оплата также завершаются за день до полёта.",
            mapQuery: null,
          },
          {
            title: "Подготовка к полёту",
            description:
              "В зависимости от погоды вас отвезут на площадку взлёта или сначала в офис. Пока вы ждёте, вам предложат закуски, чай или кофе. Перед взлётом можно посмотреть, как наполняют шары, и сделать фотографии.",
            mapQuery: null,
          },
          {
            title: "Стандартный часовой полёт",
            description:
              "Получив разрешение на взлёт, пилот поднимет шар в воздух. Вы увидите долины и скальные столбы с разной высоты. После посадки вас ждёт небольшое празднование и вручение именного сертификата.",
            mapQuery: null,
          },
          {
            title: "Возвращение в отель",
            description:
              "На месте посадки вас будет ждать автомобиль для обратного трансфера в отель.",
            mapQuery: null,
          },
        ],
        coverage: {
          included: [
            "Трансфер из отеля",
            "Закуски перед полётом",
            "Стандартный часовой полёт",
            "Именной сертификат",
            "Трансфер обратно в отель",
          ],
          excluded: [
            "Личные расходы",
          ],
        },
      },
    },
    fr: {
      slug: "vol-montgolfiere-cappadoce",
      title: "Vol en montgolfière en Cappadoce",
      summary: "Survolez les vallées et les cheminées de fées de Cappadoce lors d’un vol d’environ une heure.",
      itinerary: "Le vol standard dure environ une heure. Avant le décollage, vous pouvez observer les préparatifs et prendre des photos. Après l’atterrissage, vous recevez un certificat de vol à votre nom.",
      details: {
        overview: ["Le vol standard dure environ une heure. Avant le décollage, vous pouvez observer les préparatifs et prendre des photos. Après l’atterrissage, vous recevez un certificat de vol à votre nom."],
        stops: [
          {
            title: "Prise en charge à l’hôtel",
            description:
              "Votre heure de prise en charge vous sera communiquée la veille, par message ou par téléphone. Les formalités de réservation et le paiement sont réglés la veille du vol.",
            mapQuery: null,
          },
          {
            title: "Préparatifs avant le vol",
            description:
              "Selon la météo, vous serez conduit sur le site de décollage ou attendrez d’abord au bureau. Des collations, du thé et du café sont servis pendant l’attente. Vous pourrez observer et photographier le gonflage des ballons avant le départ.",
            mapQuery: null,
          },
          {
            title: "Vol standard d’une heure",
            description:
              "Une fois l’autorisation de décollage obtenue, la montgolfière prend son envol. Vous pouvez observer et photographier les vallées et les cheminées de fées à différentes altitudes. Une courte célébration et la remise de votre certificat de vol suivent l’atterrissage.",
            mapQuery: null,
          },
          {
            title: "Retour à l’hôtel",
            description:
              "Un véhicule vous attend au point d’atterrissage pour vous ramener à votre hôtel.",
            mapQuery: null,
          },
        ],
        coverage: {
          included: [
            "Prise en charge à l’hôtel",
            "Collations avant le vol",
            "Vol standard d’une heure",
            "Certificat de vol nominatif",
            "Retour à l’hôtel",
          ],
          excluded: [
            "Dépenses personnelles",
          ],
        },
      },
    },
    es: {
      slug: "vuelo-en-globo-en-capadocia",
      title: "Vuelo en globo en Capadocia",
      summary: "Contempla los valles y las chimeneas de hadas de Capadocia en un vuelo en globo de alrededor de una hora.",
      itinerary: "El vuelo estándar dura alrededor de una hora. Antes del despegue puedes observar los preparativos y sacar fotos. Al aterrizar recibirás un certificado de vuelo a tu nombre.",
      details: {
        overview: ["El vuelo estándar dura alrededor de una hora. Antes del despegue puedes observar los preparativos y sacar fotos. Al aterrizar recibirás un certificado de vuelo a tu nombre."],
        stops: [
          {
            title: "Recogida en el hotel",
            description:
              "Te confirmaremos la hora de recogida por mensaje o teléfono el día anterior. Los trámites de la reserva y el pago se completan el día antes del vuelo.",
            mapQuery: null,
          },
          {
            title: "Preparación del vuelo",
            description:
              "Según el tiempo, irás a la zona de despegue o esperarás primero en la oficina. Durante la espera se ofrecen aperitivos, té o café. Antes de despegar, podrás observar y fotografiar cómo se inflan los globos.",
            mapQuery: null,
          },
          {
            title: "Vuelo estándar de una hora",
            description:
              "Cuando se autorice el despegue, el piloto elevará el globo. Podrás ver y fotografiar los valles y las chimeneas de hadas desde distintas alturas. Tras aterrizar habrá una breve celebración y recibirás tu certificado.",
            mapQuery: null,
          },
          {
            title: "Regreso al hotel",
            description:
              "Un vehículo te espera en la zona de aterrizaje para llevarte de vuelta al hotel.",
            mapQuery: null,
          },
        ],
        coverage: {
          included: [
            "Recogida en el hotel",
            "Aperitivos antes del vuelo",
            "Vuelo estándar de una hora",
            "Certificado de vuelo a tu nombre",
            "Regreso al hotel",
          ],
          excluded: [
            "Gastos personales",
          ],
        },
      },
    },
    en: {
      slug: "cappadocia-balloon-flight",
      title: "Cappadocia Hot Air Balloon Tour",
      summary: "See Cappadocia’s valleys and fairy chimneys from above on a standard hot air balloon flight of around one hour.",
      itinerary: "The standard balloon flight lasts around one hour. You can watch and photograph the balloons being prepared before takeoff. After landing, you’ll receive a flight certificate in your name.",
      details: {
        overview: ["The standard balloon flight lasts around one hour. You can watch and photograph the balloons being prepared before takeoff. After landing, you’ll receive a flight certificate in your name."],
        stops: [
          {
            title: "Hotel Pickup",
            description:
              "We’ll confirm your pickup time the day before by message or phone. Booking arrangements and payment are completed the day before the flight.",
            mapQuery: null,
          },
          {
            title: "Before Takeoff",
            description:
              "Depending on the weather, we’ll take you to the launch site or to the office to wait. Have a snack and tea or coffee while you wait, then watch and photograph the balloons being inflated in the early morning.",
            mapQuery: null,
          },
          {
            title: "One-Hour Standard Flight",
            description:
              "Once the flight is cleared for departure, your pilot will take off. Look out for valleys and fairy chimneys at different heights during the flight. After landing, there’s a short celebration and you’ll receive a flight certificate in your name.",
            mapQuery: null,
          },
          {
            title: "Hotel Drop-Off",
            description:
              "Your transfer vehicle will meet you at the landing site and take you back to your hotel.",
            mapQuery: null,
          },
        ],
        coverage: {
          included: [
            "Hotel pickup",
            "Pre-flight snacks",
            "One-hour standard flight",
            "Personal flight certificate",
            "Hotel drop-off",
          ],
          excluded: [
            "Personal expenses",
          ],
        },
      },
    },
    tr: {
      slug: "kapadokya-balon-turu",
      title: "Kapadokya Sıcak Hava Balon Turu",
      summary: "Kapadokya’nın vadilerini ve peribacalarını yaklaşık bir saatlik sıcak hava balonu uçuşunda gökyüzünden görün.",
      itinerary: "Standart balon uçuşu yaklaşık bir saat sürer. Kalkış öncesinde balonların hazırlanışını izleyip fotoğraflayabilir, inişten sonra adınıza düzenlenen uçuş sertifikasını alabilirsiniz.",
      details: {
        overview: ["Standart balon uçuşu yaklaşık bir saat sürer. Kalkış öncesinde balonların hazırlanışını izleyip fotoğraflayabilir, inişten sonra adınıza düzenlenen uçuş sertifikasını alabilirsiniz."],
        stops: [
          {
            title: "Otelden Alış",
            description:
              "Alış saati bir gün önce mesajla veya telefonla bildirilir. Rezervasyon işlemleri ve ödeme uçuşun bir gün öncesinde tamamlanır.",
            mapQuery: null,
          },
          {
            title: "Uçuş Hazırlığı",
            description:
              "Hava durumuna göre kalkış alanına geçilir ya da önce ofiste beklenir. Beklerken atıştırmalık, çay ve kahve ikram edilir. Gün doğumundan önce balonların şişirilmesini izleyip fotoğraf çekebilirsiniz.",
            mapQuery: null,
          },
          {
            title: "Bir Saatlik Standart Uçuş",
            description:
              "Kalkış onayı alındığında pilotunuz balonu havalandırır. Uçuş boyunca vadileri ve peribacalarını farklı yüksekliklerden izleyebilir, fotoğraf ve video çekebilirsiniz. İnişin ardından kısa bir kutlama yapılır ve adınıza düzenlenen uçuş sertifikası verilir.",
            mapQuery: null,
          },
          {
            title: "Otele Dönüş",
            description:
              "Transfer aracınız iniş noktasında sizi karşılar ve otelinize bırakır.",
            mapQuery: null,
          },
        ],
        coverage: {
          included: [
            "Otelden alma",
            "Uçuş öncesi atıştırmalık ikramı",
            "Bir saatlik standart uçuş",
            "Adınıza düzenlenen uçuş sertifikası",
            "Otele dönüş transferi",
          ],
          excluded: [
            "Kişisel harcamalar",
          ],
        },
      },
    },
  },
};

export const cappadociaActivities: Tour[] = [
  {
    id: "turkish-night",
    kind: "activity",
    destination: "cappadocia",
    photo: 6,
    translations: {
      de: {
        slug: "tuerkischer-abend-kappadokien",
        title: "Türkischer Abend in Kappadokien",
        summary: "Erleben Sie Volkstänze und Live-Musik in einem Felsenrestaurant mit Abendessen auf Wunsch.",
        itinerary: "Der Türkische Abend verbindet Tänze aus verschiedenen Regionen der Türkei, Live-Musik und die szenische Darstellung einer traditionellen Hochzeit. Eine frühzeitige Reservierung empfiehlt sich, da die Vorstellung oft gut besucht ist.",
        details: {
          overview: ["Der Türkische Abend verbindet Tänze aus verschiedenen Regionen der Türkei, Live-Musik und die szenische Darstellung einer traditionellen Hochzeit. Eine frühzeitige Reservierung empfiehlt sich, da die Vorstellung oft gut besucht ist."],
          stops: [
            {
              title: "Reservierung und Menüwahl",
              description:
                "Sie können die Vorstellung mit oder ohne Abendessen buchen. Für das Abendessen stehen Fleisch-, Geflügel- und vegetarische Menüs zur Wahl. Wählen Sie bei der Buchung auch die gewünschte Getränkeregelung.",
              mapQuery: null,
            },
            {
              title: "Vorstellung im Felsenrestaurant",
              description:
                "Das Programm beginnt in der Regel zwischen 20:30 und 21:00 Uhr. Sehen Sie Volkstänze und eine traditionelle Hochzeitsszene und hören Sie Live-Musik. Der Abend endet gegen 23:30 Uhr.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Abendessen bei Buchung der Option mit Menü",
              "Live-Musik aus der Region",
              "Unbegrenzt alkoholische oder alkoholfreie Getränke gemäß gebuchter Option",
            ],
            excluded: [
              "Leistungen außerhalb der gebuchten Option",
            ],
          },
        },
      },
      ru: {
        slug: "turetskaya-noch-v-kappadokii",
        title: "Шоу «Турецкая ночь» в Каппадокии",
        summary: "Посмотрите народные танцы и послушайте живую музыку в ресторане, вырубленном в скале. Ужин можно добавить при бронировании.",
        itinerary: "Программа включает танцы разных регионов Турции, живую музыку и инсценировку местной свадебной традиции. Рекомендуем бронировать заранее: на представление часто приходит много гостей.",
        details: {
          overview: ["Программа включает танцы разных регионов Турции, живую музыку и инсценировку местной свадебной традиции. Рекомендуем бронировать заранее: на представление часто приходит много гостей."],
          stops: [
            {
              title: "Бронирование и выбор меню",
              description:
                "Шоу можно забронировать с ужином или без него. Для ужина доступны мясное меню, меню с курицей и вегетарианский вариант. При бронировании можно выбрать вариант напитков.",
              mapQuery: null,
            },
            {
              title: "Шоу в скальном ресторане",
              description:
                "Программа обычно начинается между 20:30 и 21:00. Посмотрите народные танцы и свадебную сцену, послушайте живую музыку. Шоу заканчивается примерно в 23:30.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Ужин при выборе соответствующего варианта",
              "Живая местная музыка",
              "Неограниченные алкогольные или безалкогольные напитки согласно выбранному варианту",
            ],
            excluded: [
              "Услуги за пределами выбранного варианта",
            ],
          },
        },
      },
      fr: {
        slug: "soiree-turque-cappadoce",
        title: "Soirée turque en Cappadoce",
        summary: "Assistez à des danses folkloriques et à un concert dans un restaurant troglodyte, avec dîner en option.",
        itinerary: "La soirée associe des danses de différentes régions de Turquie, de la musique en direct et une scène inspirée d’un mariage traditionnel. Le spectacle reçoit souvent beaucoup de visiteurs, pensez donc à réserver à l’avance.",
        details: {
          overview: ["La soirée associe des danses de différentes régions de Turquie, de la musique en direct et une scène inspirée d’un mariage traditionnel. Le spectacle reçoit souvent beaucoup de visiteurs, pensez donc à réserver à l’avance."],
          stops: [
            {
              title: "Réservation et choix du menu",
              description:
                "Le spectacle se réserve avec ou sans dîner. Le dîner propose des menus à base de viande ou de poulet ainsi qu’une option végétarienne. Vous pouvez également choisir votre formule de boissons à la réservation.",
              mapQuery: null,
            },
            {
              title: "Spectacle au restaurant troglodyte",
              description:
                "Le programme commence généralement entre 20 h 30 et 21 h 00. Vous pourrez assister aux danses folkloriques, à la scène de mariage et au concert. La soirée se termine vers 23 h 30.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Dîner avec la formule qui le comprend",
              "Musique locale en direct",
              "Boissons alcoolisées ou sans alcool à volonté selon la formule choisie",
            ],
            excluded: [
              "Prestations hors de la formule réservée",
            ],
          },
        },
      },
      es: {
        slug: "noche-turca-en-capadocia",
        title: "Espectáculo de la Noche Turca en Capadocia",
        summary: "Disfruta de bailes folclóricos y música en directo en un restaurante excavado en la roca, con cena opcional.",
        itinerary: "La Noche Turca reúne bailes de distintas regiones de Turquía, música en directo y una representación de una boda tradicional. Conviene reservar con antelación, ya que el espectáculo suele tener mucha asistencia.",
        details: {
          overview: ["La Noche Turca reúne bailes de distintas regiones de Turquía, música en directo y una representación de una boda tradicional. Conviene reservar con antelación, ya que el espectáculo suele tener mucha asistencia."],
          stops: [
            {
              title: "Reserva y elección del menú",
              description:
                "Puedes reservar el espectáculo con o sin cena. Para cenar, hay menús de carne, pollo y una opción vegetariana. Al reservar también puedes elegir la modalidad de bebidas.",
              mapQuery: null,
            },
            {
              title: "Espectáculo en el restaurante excavado en la roca",
              description:
                "La función suele comenzar entre las 20:30 y las 21:00. Verás bailes folclóricos, una escena de boda tradicional y música en directo. El espectáculo finaliza alrededor de las 23:30.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Cena con la opción que la incluye",
              "Música local en directo",
              "Bebidas alcohólicas o sin alcohol ilimitadas según la opción reservada",
            ],
            excluded: [
              "Servicios fuera de la opción reservada",
            ],
          },
        },
      },
      en: {
        slug: "cappadocia-turkish-night",
        title: "Turkish Night Show in Cappadocia",
        summary: "See folk dances and hear live music in a rock-cut restaurant, with dinner available as an option.",
        itinerary: "Turkish Night brings together dances from different regions of Türkiye, live music and a traditional wedding scene. The show is often busy, so booking ahead is recommended.",
        details: {
          overview: ["Turkish Night brings together dances from different regions of Türkiye, live music and a traditional wedding scene. The show is often busy, so booking ahead is recommended."],
          stops: [
            {
              title: "Booking and Menu Options",
              description:
                "Choose the show with or without dinner. Dinner options include meat, chicken and a vegetarian menu. You can also choose your drinks option when booking.",
              mapQuery: null,
            },
            {
              title: "Show at the Rock-Cut Restaurant",
              description:
                "The show usually starts between 20:30 and 21:00. Watch regional folk dances and a traditional wedding scene, and listen to live music. The evening usually ends around 23:30.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Dinner with the dinner option",
              "Live local music",
              "Unlimited alcoholic or soft drinks with the selected drinks option",
            ],
            excluded: [
              "Services outside the option booked",
            ],
          },
        },
      },
      tr: {
        slug: "kapadokya-turk-gecesi",
        title: "Kapadokya Türk Gecesi Gösterisi",
        summary: "Kaya oyma restoranda yöresel halk oyunları, canlı müzik ve isteğe bağlı akşam yemeğiyle Türk Gecesi’ni izleyin.",
        itinerary: "Türk Gecesi, Türkiye’nin farklı yörelerinden halk oyunlarını, canlı müziği ve geleneksel düğün canlandırmasını bir araya getirir. Gösteri yoğun ilgi gördüğü için önceden rezervasyon önerilir.",
        details: {
          overview: ["Türk Gecesi, Türkiye’nin farklı yörelerinden halk oyunlarını, canlı müziği ve geleneksel düğün canlandırmasını bir araya getirir. Gösteri yoğun ilgi gördüğü için önceden rezervasyon önerilir."],
          stops: [
            {
              title: "Rezervasyon ve Menü Seçimi",
              description:
                "Gösteriyi yemekli veya yemeksiz seçebilirsiniz. Akşam yemeği için et, tavuk ve vejetaryen menüler sunulur. İçecek tercihinizi rezervasyon sırasında belirtebilirsiniz.",
              mapQuery: null,
            },
            {
              title: "Kaya Oyma Restoranda Gösteri",
              description:
                "Program genellikle 20.30 ile 21.00 arasında başlar. Yöresel halk oyunları, geleneksel düğün canlandırması ve canlı müzik izleyebilirsiniz. Gösteri yaklaşık 23.30’da sona erer.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Yemekli seçenekte akşam yemeği",
              "Canlı yöresel müzik",
              "Seçilen içecek paketine göre sınırsız alkollü veya alkolsüz içecek",
            ],
            excluded: [
              "Rezervasyonda belirtilen seçeneğin dışındaki hizmetler",
            ],
          },
        },
      },
    },
  },
  {
    id: "horseback-riding",
    kind: "activity",
    destination: "cappadocia",
    photo: 2,
    durationHours: 1,
    translations: {
      de: {
        slug: "reiten-in-kappadokien",
        title: "Reitausflug in Kappadokien",
        summary: "Erkunden Sie die Täler Kappadokiens bei einem geführten Ausritt, auf Wunsch zum Sonnenaufgang oder Sonnenuntergang.",
        itinerary: "Kappadokien ist für seine Pferdezucht bekannt und wird auch als „Land der schönen Pferde“ bezeichnet. Ein Ausritt führt Sie auf die Talwege der Region. Der Standardritt dauert eine Stunde. Je nach gebuchter Option kann der Ausritt bis zu zwei Stunden dauern.",
        details: {
          overview: ["Kappadokien ist für seine Pferdezucht bekannt und wird auch als „Land der schönen Pferde“ bezeichnet. Ein Ausritt führt Sie auf die Talwege der Region. Der Standardritt dauert eine Stunde. Je nach gebuchter Option kann der Ausritt bis zu zwei Stunden dauern."],
          stops: [
            {
              title: "Abholung und Einweisung",
              description:
                "Sie werden etwa 60 bis 90 Minuten vor dem vereinbarten Termin vom Hotel abgeholt und zum Startpunkt gebracht. Vor dem Ausritt erhalten Sie eine Einweisung und die benötigte Sicherheitsausrüstung.",
              mapQuery: null,
            },
            {
              title: "Geführter Ausritt durch die Täler",
              description:
                "Je nach Strecke führt der Ausritt durch das Kılıçlar-Tal, das Zemi-Tal, das Rote Tal oder das Liebestal. Es gibt kurze Fotopausen. Zum Sonnenaufgang oder Sonnenuntergang passt der Guide die Stopps an das Licht an.",
              mapQuery: null,
            },
            {
              title: "Rückkehr und Hoteltransfer",
              description:
                "Nach dem Ausritt kehren Sie mit Ihrem Guide zum Ausgangspunkt zurück. Dort können Sie sich frisch machen, bevor es zurück zum Hotel geht.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Abholung am Hotel und Rücktransfer",
              "Einstündiger Ausritt",
              "Professionelle Reiseleitung",
              "Erforderliche Sicherheitsausrüstung",
            ],
            excluded: [
              "Persönliche Ausgaben",
            ],
          },
        },
      },
      ru: {
        slug: "verhovaya-ezda-v-kappadokii",
        title: "Конная прогулка по Каппадокии",
        summary: "Прокатитесь с гидом по долинам Каппадокии. Можно выбрать прогулку на рассвете или закате.",
        itinerary: "Каппадокию издавна связывают с коневодством и называют «землёй прекрасных коней». На конной прогулке вы увидите долины с их троп. Стандартная прогулка длится час, а при выборе более длительного варианта — до двух часов.",
        details: {
          overview: ["Каппадокию издавна связывают с коневодством и называют «землёй прекрасных коней». На конной прогулке вы увидите долины с их троп. Стандартная прогулка длится час, а при выборе более длительного варианта — до двух часов."],
          stops: [
            {
              title: "Трансфер и инструктаж",
              description:
                "Примерно за 60–90 минут до согласованного времени вас заберут из отеля и отвезут к месту старта. Перед выездом вы получите необходимое снаряжение и пройдёте инструктаж.",
              mapQuery: null,
            },
            {
              title: "Прогулка с гидом по долинам",
              description:
                "Маршрут может проходить через долины Кылычлар, Земи, Красную и Любви. По пути будут короткие остановки для фотографий. На рассвете и закате гид выбирает места и время остановок с учётом освещения.",
              mapQuery: null,
            },
            {
              title: "Возвращение в отель",
              description:
                "Вы вернётесь к месту старта с гидом. Там можно будет привести себя в порядок перед трансфером обратно в отель.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Трансфер из отеля и обратно",
              "Часовая конная прогулка",
              "Профессиональный гид",
              "Необходимое снаряжение для безопасности",
            ],
            excluded: [
              "Личные расходы",
            ],
          },
        },
      },
      fr: {
        slug: "balade-a-cheval-en-cappadoce",
        title: "Balade à cheval en Cappadoce",
        summary: "Parcourez les vallées de Cappadoce à cheval avec un guide, au lever ou au coucher du soleil si vous le souhaitez.",
        itinerary: "Connue pour l’élevage de chevaux, la Cappadoce est aussi surnommée le « pays des beaux chevaux ». La balade à cheval vous emmène sur les sentiers des vallées. La formule standard dure une heure et une formule plus longue peut durer jusqu’à deux heures.",
        details: {
          overview: ["Connue pour l’élevage de chevaux, la Cappadoce est aussi surnommée le « pays des beaux chevaux ». La balade à cheval vous emmène sur les sentiers des vallées. La formule standard dure une heure et une formule plus longue peut durer jusqu’à deux heures."],
          stops: [
            {
              title: "Transfert et consignes",
              description:
                "Nous venons vous chercher à l’hôtel environ 60 à 90 minutes avant la balade et vous conduisons au point de départ. Vous recevez votre équipement de sécurité et les consignes avant de partir.",
              mapQuery: null,
            },
            {
              title: "Balade guidée dans les vallées",
              description:
                "Selon l’itinéraire, vous traversez les vallées de Kılıçlar, de Zemi, Rouge ou de l’Amour. De courtes pauses photo sont prévues. Au lever et au coucher du soleil, le guide adapte les arrêts à la lumière.",
              mapQuery: null,
            },
            {
              title: "Retour à l’hôtel",
              description:
                "Vous revenez avec votre guide au point de départ. Vous pouvez vous nettoyer sur place avant le transfert vers votre hôtel.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Transfert depuis et vers l’hôtel",
              "Balade à cheval d’une heure",
              "Guide professionnel",
              "Équipement de sécurité nécessaire",
            ],
            excluded: [
              "Dépenses personnelles",
            ],
          },
        },
      },
      es: {
        slug: "paseo-a-caballo-en-capadocia",
        title: "Paseo a caballo en Capadocia",
        summary: "Explora los valles de Capadocia a caballo con un guía, con la opción de salir al amanecer o al atardecer.",
        itinerary: "Capadocia tiene una larga tradición de cría de caballos y también se conoce como la «tierra de los caballos hermosos». El paseo recorre los senderos de sus valles. La ruta estándar dura una hora y se puede solicitar una opción más larga de hasta dos horas.",
        details: {
          overview: ["Capadocia tiene una larga tradición de cría de caballos y también se conoce como la «tierra de los caballos hermosos». El paseo recorre los senderos de sus valles. La ruta estándar dura una hora y se puede solicitar una opción más larga de hasta dos horas."],
          stops: [
            {
              title: "Recogida e instrucciones",
              description:
                "Te recogeremos en el hotel entre 60 y 90 minutos antes de la hora acordada y te llevaremos al punto de partida. Antes de montar, recibirás el equipo necesario y las instrucciones de seguridad.",
              mapQuery: null,
            },
            {
              title: "Paseo a caballo con guía",
              description:
                "Según la ruta, puedes pasar por los valles de Kılıçlar, Zemi, Rojo y del Amor. Se hacen breves paradas para fotos. Al amanecer y al atardecer, el guía adapta las paradas a la luz.",
              mapQuery: null,
            },
            {
              title: "Regreso al hotel",
              description:
                "Volverás al punto de partida con el guía. Podrás asearte antes del traslado de regreso al hotel.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Recogida en el hotel y traslado de vuelta",
              "Paseo a caballo de una hora",
              "Guía profesional",
              "Equipo de seguridad necesario",
            ],
            excluded: [
              "Gastos personales",
            ],
          },
        },
      },
      en: {
        slug: "cappadocia-horseback-riding",
        title: "Horseback Riding in Cappadocia",
        summary: "Ride through Cappadocia’s valleys with a guide, with sunrise and sunset departures available on request.",
        itinerary: "Cappadocia has a long horse-breeding tradition and is often called the “land of beautiful horses”. This ride takes you onto the valley trails to see the landscape up close. The standard ride is one hour, and a longer ride of up to two hours can be requested.",
        details: {
          overview: ["Cappadocia has a long horse-breeding tradition and is often called the “land of beautiful horses”. This ride takes you onto the valley trails to see the landscape up close. The standard ride is one hour, and a longer ride of up to two hours can be requested."],
          stops: [
            {
              title: "Hotel Pickup and Safety Briefing",
              description:
                "We’ll pick you up roughly 60 to 90 minutes before your agreed ride time and take you to the starting point. You’ll receive the necessary safety equipment and a briefing before setting out.",
              mapQuery: null,
            },
            {
              title: "Guided Ride Through the Valleys",
              description:
                "Depending on the route, you may ride through Kılıçlar Valley, also called the Valley of the Swords, Zemi Valley, Red Valley or Love Valley. There are short photo breaks. On sunrise or sunset rides, the guide times the stops for the light.",
              mapQuery: null,
            },
            {
              title: "Return to Your Hotel",
              description:
                "Ride back to the starting point with your guide. You’ll have a chance to clean up before being taken back to your hotel.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Hotel pickup and drop-off",
              "One-hour horseback ride",
              "Professional guide",
              "Required riding safety equipment",
            ],
            excluded: [
              "Personal expenses",
            ],
          },
        },
      },
      tr: {
        slug: "kapadokya-at-turu",
        title: "Kapadokya At Turu",
        summary: "Kapadokya’nın vadi patikalarını rehber eşliğinde at sırtında keşfedin. Gün doğumu veya gün batımı saatini de seçebilirsiniz.",
        itinerary: "At yetiştiriciliği Kapadokya’nın geçmişinde önemli bir yer tutar. Bölge, “güzel atlar ülkesi” olarak da anılır. Bu turda bölgenin vadilerini at sırtında yakından görebilirsiniz. Standart tur bir saat sürer. Rezervasyonda iki saate kadar süren daha uzun bir tur da talep edebilirsiniz.",
        details: {
          overview: ["At yetiştiriciliği Kapadokya’nın geçmişinde önemli bir yer tutar. Bölge, “güzel atlar ülkesi” olarak da anılır. Bu turda bölgenin vadilerini at sırtında yakından görebilirsiniz. Standart tur bir saat sürer. Rezervasyonda iki saate kadar süren daha uzun bir tur da talep edebilirsiniz."],
          stops: [
            {
              title: "Otelden Alış ve Güvenlik Bilgilendirmesi",
              description:
                "Belirlenen saatten yaklaşık bir ila bir buçuk saat önce otelinizden alınıp başlangıç noktasına götürülürsünüz. Sürüşe başlamadan önce güvenlik ekipmanı verilir ve rehberiniz gerekli bilgileri paylaşır.",
              mapQuery: null,
            },
            {
              title: "Vadilerde Rehberli At Turu",
              description:
                "Rotaya göre Kılıçlar Vadisi, Zemi Vadisi, Kızıl Vadi ve Aşk Vadisi’nden geçebilirsiniz. Kısa fotoğraf molaları verilir. Gün doğumu ve gün batımı çıkışlarında molalar güneşin konumuna göre planlanır.",
              mapQuery: null,
            },
            {
              title: "Otele Dönüş",
              description:
                "Rehberinizle birlikte başlangıç noktasına dönersiniz. Temizlenmek için verilen sürenin ardından otelinize bırakılırsınız.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Otelden alma ve otele bırakma",
              "Bir saatlik at turu",
              "Profesyonel rehber",
              "Tur için gerekli güvenlik ekipmanı",
            ],
            excluded: [
              "Kişisel harcamalar",
            ],
          },
        },
      },
    },
  },
  {
    id: "private-airport-transfer",
    kind: "activity",
    destination: "cappadocia",
    photo: 1,
    translations: {
      de: {
        slug: "privater-flughafentransfer-kappadokien",
        title: "Privater Flughafentransfer in Kappadokien",
        summary: "Fahren Sie vom Flughafen Nevşehir oder Kayseri mit einem privaten Mercedes Vito direkt zu Ihrem Hotel.",
        itinerary: "Der private Transfer verbindet Ihr Hotel mit dem Flughafen Nevşehir-Kapadokya in Tuzköy oder dem Flughafen Kayseri-Erkilet. Sie buchen den Mercedes Vito ausschließlich für Ihre Gruppe. Der Preis gilt pro Fahrzeug und einfacher Fahrt, für höchstens sechs Personen pro Fahrzeug.",
        details: {
          overview: ["Der private Transfer verbindet Ihr Hotel mit dem Flughafen Nevşehir-Kapadokya in Tuzköy oder dem Flughafen Kayseri-Erkilet. Sie buchen den Mercedes Vito ausschließlich für Ihre Gruppe. Der Preis gilt pro Fahrzeug und einfacher Fahrt, für höchstens sechs Personen pro Fahrzeug."],
          stops: [
            {
              title: "Flughafen und Abholzeit vereinbaren",
              description:
                "Geben Sie bei Ihrer Anfrage Flughafen, Ankunftszeit und Personenzahl an. Die Abholung wird auf Ihre Flugzeit abgestimmt. Vergleichen Sie Flugzeiten und Ticketpreise für Ihr Reisedatum, bevor Sie sich für einen Flughafen entscheiden.",
              mapQuery: null,
            },
            {
              title: "Private Fahrt zum Hotel",
              description:
                "Der Fahrer holt Sie am vereinbarten Flughafen ab und bringt Ihre Gruppe direkt bis zur Tür des Hotels. Andere Reisegäste fahren nicht mit.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Einfacher Flughafentransfer",
              "Fahrzeug und Fahrer",
              "Kraftstoff",
              "Trinkwasser",
            ],
            excluded: [
              "Weitere Getränke und Alkohol",
              "Zwischenstopps außerhalb der Transferstrecke",
            ],
          },
        },
      },
      ru: {
        slug: "chastnyy-transfer-iz-aeroporta-kappadokii",
        title: "Частный трансфер из аэропорта в Каппадокии",
        summary: "Доезжайте из аэропорта Невшехира или Кайсери прямо до отеля на частном Mercedes Vito.",
        itinerary: "Трансфер выполняется из аэропорта Невшехир-Каппадокия в Тузкёе или аэропорта Кайсери-Эркилет. Mercedes Vito предоставляется только вашей группе. Цена указана за одну поездку в одну сторону и за машину, в которой помещается до шести пассажиров.",
        details: {
          overview: ["Трансфер выполняется из аэропорта Невшехир-Каппадокия в Тузкёе или аэропорта Кайсери-Эркилет. Mercedes Vito предоставляется только вашей группе. Цена указана за одну поездку в одну сторону и за машину, в которой помещается до шести пассажиров."],
          stops: [
            {
              title: "Выбор аэропорта и времени встречи",
              description:
                "В запросе укажите аэропорт, время прибытия и количество пассажиров. Время встречи согласуют с расписанием вашего рейса. Перед выбором аэропорта сравните расписание и стоимость билетов на нужную дату.",
              mapQuery: null,
            },
            {
              title: "Поездка до отеля",
              description:
                "Водитель встретит вашу группу в выбранном аэропорту и отвезёт прямо к отелю. Машина предоставляется только вам.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Трансфер из аэропорта в одну сторону",
              "Автомобиль и водитель",
              "Топливо",
              "Питьевая вода",
            ],
            excluded: [
              "Другие напитки и алкоголь",
              "Заезды за пределами маршрута трансфера",
            ],
          },
        },
      },
      fr: {
        slug: "transfert-prive-aeroport-cappadoce",
        title: "Transfert privé depuis l’aéroport en Cappadoce",
        summary: "Rejoignez votre hôtel depuis l’aéroport de Nevşehir ou de Kayseri à bord d’un Mercedes Vito privatisé.",
        itinerary: "Le transfert dessert l’aéroport de Nevşehir-Cappadoce à Tuzköy et celui de Kayseri-Erkilet. Le Mercedes Vito est réservé à votre groupe et accueille jusqu’à six passagers. Le tarif s’applique par véhicule et par trajet simple.",
        details: {
          overview: ["Le transfert dessert l’aéroport de Nevşehir-Cappadoce à Tuzköy et celui de Kayseri-Erkilet. Le Mercedes Vito est réservé à votre groupe et accueille jusqu’à six passagers. Le tarif s’applique par véhicule et par trajet simple."],
          stops: [
            {
              title: "Choix de l’aéroport et de l’heure",
              description:
                "Indiquez votre aéroport, l’heure d’arrivée de votre vol et le nombre de voyageurs dans votre demande. La prise en charge est organisée en fonction du vol. Comparez les horaires et les tarifs des vols à vos dates avant de choisir l’aéroport.",
              mapQuery: null,
            },
            {
              title: "Trajet privé jusqu’à l’hôtel",
              description:
                "Votre chauffeur vous accueille à l’aéroport convenu et conduit votre groupe jusqu’à la porte de votre hôtel. Vous disposez du véhicule pour votre groupe seul.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Transfert aéroport aller simple",
              "Véhicule et chauffeur",
              "Carburant",
              "Eau potable",
            ],
            excluded: [
              "Autres boissons et alcool",
              "Visites en dehors de l’itinéraire du transfert",
            ],
          },
        },
      },
      es: {
        slug: "traslado-privado-aeropuerto-capadocia",
        title: "Traslado privado desde el aeropuerto en Capadocia",
        summary: "Viaja desde el aeropuerto de Nevşehir o Kayseri hasta tu hotel en un Mercedes Vito privado.",
        itinerary: "El servicio sale del aeropuerto de Nevşehir-Capadocia, en Tuzköy, o del aeropuerto de Kayseri-Erkilet. El Mercedes Vito se reserva para tu grupo y admite hasta seis pasajeros. El precio es por vehículo y trayecto de ida.",
        details: {
          overview: ["El servicio sale del aeropuerto de Nevşehir-Capadocia, en Tuzköy, o del aeropuerto de Kayseri-Erkilet. El Mercedes Vito se reserva para tu grupo y admite hasta seis pasajeros. El precio es por vehículo y trayecto de ida."],
          stops: [
            {
              title: "Elección del aeropuerto y hora de recogida",
              description:
                "Indica el aeropuerto, la hora de llegada y el número de pasajeros al solicitar el traslado. La recogida se coordina con el horario del vuelo. Antes de elegir aeropuerto, compara los horarios y precios de los vuelos para tu fecha.",
              mapQuery: null,
            },
            {
              title: "Traslado privado hasta el hotel",
              description:
                "El conductor te recoge en el aeropuerto acordado y lleva a tu grupo directamente a la puerta del hotel. El vehículo se reserva para vuestro grupo.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Traslado de ida desde el aeropuerto",
              "Vehículo y conductor",
              "Combustible",
              "Agua potable",
            ],
            excluded: [
              "Otras bebidas y alcohol",
              "Visitas fuera de la ruta del traslado",
            ],
          },
        },
      },
      en: {
        slug: "cappadocia-private-airport-transfer",
        title: "Private Airport Transfer in Cappadocia",
        summary: "Travel from Nevşehir or Kayseri airport straight to your hotel in a private Mercedes Vito.",
        itinerary: "Choose Nevşehir Kapadokya Airport in Tuzköy or Kayseri Erkilet Airport. The Mercedes Vito is reserved for your group and seats up to six passengers. The price is per vehicle for a one-way transfer.",
        details: {
          overview: ["Choose Nevşehir Kapadokya Airport in Tuzköy or Kayseri Erkilet Airport. The Mercedes Vito is reserved for your group and seats up to six passengers. The price is per vehicle for a one-way transfer."],
          stops: [
            {
              title: "Choose Your Airport and Pickup Time",
              description:
                "When you enquire, share your airport, flight arrival time and passenger count. Pickup is arranged around your flight. Compare flight schedules and fares for your travel date before choosing an airport.",
              mapQuery: null,
            },
            {
              title: "Private Transfer to Your Hotel",
              description:
                "Your driver picks up your group at the agreed airport and takes you directly to the door of your hotel. The vehicle is reserved for your party.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "One-way airport transfer",
              "Vehicle and driver",
              "Fuel",
              "Drinking water",
            ],
            excluded: [
              "Other drinks and alcohol",
              "Visits outside the airport transfer route",
            ],
          },
        },
      },
      tr: {
        slug: "kapadokya-ozel-havalimani-transferi",
        title: "Kapadokya Özel Havalimanı Transferi",
        summary: "Nevşehir veya Kayseri havalimanından otelinize grubunuza özel Mercedes Vito ile ulaşın.",
        itinerary: "Transfer için Tuzköy’deki Nevşehir Kapadokya Havalimanı’nı veya Kayseri Erkilet Havalimanı’nı seçebilirsiniz. Mercedes Vito yalnızca grubunuza ayrılır ve araç başına en fazla altı yolcu taşınır. Fiyat araç başına ve tek yön içindir.",
        details: {
          overview: ["Transfer için Tuzköy’deki Nevşehir Kapadokya Havalimanı’nı veya Kayseri Erkilet Havalimanı’nı seçebilirsiniz. Mercedes Vito yalnızca grubunuza ayrılır ve araç başına en fazla altı yolcu taşınır. Fiyat araç başına ve tek yön içindir."],
          stops: [
            {
              title: "Havalimanı ve Alış Saati",
              description:
                "Bilgi talebinde havalimanını, uçuşunuzun varış saatini ve yolcu sayısını belirtin. Alış saati uçuşunuza göre planlanır. Havalimanı seçerken seyahat tarihinizdeki uçuş saatlerini ve bilet fiyatlarını karşılaştırabilirsiniz.",
              mapQuery: null,
            },
            {
              title: "Otele Özel Transfer",
              description:
                "Şoförünüz grubunuzu belirlenen havalimanından alır ve doğrudan otelinizin kapısına bırakır. Araç yolculuk boyunca grubunuza ayrılır.",
              mapQuery: null,
            },
          ],
          coverage: {
            included: [
              "Tek yön havalimanı transferi",
              "Araç ve şoför hizmeti",
              "Yakıt",
              "İçme suyu",
            ],
            excluded: [
              "Su dışındaki içecekler ve alkol",
              "Transfer güzergâhı dışındaki ziyaretler",
            ],
          },
        },
      },
    },
  },
];
