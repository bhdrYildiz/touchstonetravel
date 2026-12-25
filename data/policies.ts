import type { Locale } from "@/i18n/locales";

export const policySlugs = ["privacy-policy", "cancellations-and-refunds", "terms-of-use"] as const;

export type PolicySlug = (typeof policySlugs)[number];

type Policy = { title: string; paragraphs: readonly string[] };

export const policies = {
  en: {
    "privacy-policy": {
      title: "Privacy Policy",
      paragraphs: [
        "When you contact Touchstone Travel, we use the information you share to respond to your enquiry and help plan your trip.",
        "The trip planner uses the destinations, dates, group size and other preferences you enter to prepare a message. You can review the draft in your email or WhatsApp app before sending it. Those services apply their own privacy policies.",
        "For privacy questions or requests about your personal data, contact us at the email address below. Please avoid including card details or identity documents in an initial enquiry.",
      ],
    },
    "cancellations-and-refunds": {
      title: "Cancellations and Refunds",
      paragraphs: [
        "If you need to change or cancel a confirmed booking, contact us as soon as possible by email. Include the booking reference, travel date and lead traveller’s name.",
        "Any refund, cancellation charge or deadline depends on the service booked, the terms provided for that booking and applicable consumer law. Keep your confirmation and payment records so we can locate the booking.",
        "If you booked through another agency or platform, follow the instructions in your confirmation and contact the seller shown there.",
      ],
    },
    "terms-of-use": {
      title: "Terms of Use",
      paragraphs: [
        "Use this website to explore destinations, tours and travel packages and to prepare an enquiry for Touchstone Travel.",
        "Dates, group size and itinerary choices entered on the website are planning preferences. We confirm availability, final prices and what is included separately. Sending an enquiry does not create a confirmed booking.",
        "For a confirmed booking, refer to the service details and terms provided with your confirmation. The website may open external services such as WhatsApp, which have their own terms of use.",
      ],
    },
  },
  tr: {
    "privacy-policy": {
      title: "Gizlilik Politikası",
      paragraphs: [
        "Touchstone Travel ile iletişime geçtiğinizde paylaştığınız bilgileri talebinizi yanıtlamak ve seyahatinizi planlamanıza yardımcı olmak için kullanırız.",
        "Seyahat planlayıcı, girdiğiniz destinasyon, tarih, kişi sayısı ve diğer tercihleri kullanarak bir mesaj taslağı hazırlar. Taslağı göndermeden önce e-posta veya WhatsApp uygulamanızda inceleyebilirsiniz. Bu hizmetlerin kendi gizlilik politikaları geçerlidir.",
        "Gizlilikle ilgili sorularınızı ve kişisel verilerinize ilişkin taleplerinizi aşağıdaki e-posta adresine iletebilirsiniz. İlk mesajınızda kart bilgisi veya kimlik belgesi paylaşmamanızı rica ederiz.",
      ],
    },
    "cancellations-and-refunds": {
      title: "İptal ve İade",
      paragraphs: [
        "Onaylanmış rezervasyonunuzu değiştirmek veya iptal etmek için mümkün olan en kısa sürede bize e-posta yazın. Rezervasyon numarasını, seyahat tarihini ve rezervasyon sahibinin adını belirtin.",
        "İade tutarı, olası kesintiler ve bildirim süreleri, satın alınan hizmete, rezervasyon sırasında bildirilen koşullara ve geçerli tüketici mevzuatına göre belirlenir. Rezervasyon onayınızı ve ödeme kayıtlarınızı saklayın.",
        "Rezervasyonu başka bir acente veya platform üzerinden yaptıysanız onay belgenizdeki talimatları izleyip belgede belirtilen satıcıyla iletişime geçin.",
      ],
    },
    "terms-of-use": {
      title: "Kullanım Koşulları",
      paragraphs: [
        "Bu site üzerinden destinasyonları, turları ve seyahat paketlerini inceleyebilir, Touchstone Travel’a iletmek üzere bir bilgi talebi hazırlayabilirsiniz.",
        "Sitede girdiğiniz tarihler, kişi sayısı ve rota seçimleri planlama tercihleridir. Müsaitlik, nihai fiyat ve hizmet kapsamı ayrıca teyit edilir. Bilgi talebi göndermek rezervasyonu kesinleştirmez.",
        "Onaylanmış rezervasyonunuz için onayla birlikte iletilen hizmet ayrıntıları ve koşulları geçerlidir. Site üzerinden açılan WhatsApp gibi harici hizmetlerin kendi kullanım koşulları vardır.",
      ],
    },
  },
  de: {
    "privacy-policy": {
      title: "Datenschutzerklärung",
      paragraphs: [
        "Wenn Sie Touchstone Travel kontaktieren, nutzen wir Ihre Angaben zur Bearbeitung Ihrer Anfrage und zur Unterstützung bei Ihrer Reiseplanung.",
        "Der Reiseplaner erstellt aus Ihren Reisezielen, Terminen und weiteren Angaben einen Nachrichtenentwurf. Sie können ihn vor dem Versand in Ihrer E-Mail- oder WhatsApp-App prüfen. Für diese Dienste gelten eigene Datenschutzbestimmungen.",
        "Bei Datenschutzfragen oder Anfragen zu Ihren personenbezogenen Daten wenden Sie sich an die unten angegebene E-Mail-Adresse. Bitte senden Sie bei der ersten Anfrage keine Kartendaten oder Ausweisdokumente.",
      ],
    },
    "cancellations-and-refunds": {
      title: "Stornierung und Erstattung",
      paragraphs: [
        "Wenn Sie eine bestätigte Buchung ändern oder stornieren möchten, schreiben Sie uns möglichst frühzeitig. Geben Sie die Buchungsnummer, das Reisedatum und den Namen der buchenden Person an.",
        "Erstattungen, mögliche Gebühren und Fristen richten sich nach der gebuchten Leistung, den mitgeteilten Buchungsbedingungen und dem geltenden Verbraucherrecht. Bewahren Sie Ihre Buchungsbestätigung und Zahlungsbelege auf.",
        "Bei einer Buchung über eine andere Agentur oder Plattform folgen Sie den Hinweisen auf Ihrer Bestätigung und wenden Sie sich an den dort genannten Anbieter.",
      ],
    },
    "terms-of-use": {
      title: "Nutzungsbedingungen",
      paragraphs: [
        "Auf dieser Website können Sie Reiseziele, Touren und Reisepakete entdecken und eine Anfrage an Touchstone Travel vorbereiten.",
        "Reisedatum, Gruppengröße und Route sind Planungswünsche. Verfügbarkeit, Endpreis und Leistungsumfang werden separat bestätigt. Durch das Senden einer Anfrage entsteht keine bestätigte Buchung.",
        "Für bestätigte Buchungen gelten die mit der Bestätigung übermittelten Leistungsdetails und Bedingungen. Externe Dienste wie WhatsApp haben eigene Nutzungsbedingungen.",
      ],
    },
  },
  es: {
    "privacy-policy": {
      title: "Política de privacidad",
      paragraphs: [
        "Cuando contactas con Touchstone Travel, utilizamos la información que compartes para responder a tu consulta y ayudarte a planificar el viaje.",
        "El planificador utiliza los destinos, las fechas y las demás preferencias que indicas para preparar un borrador. Puedes revisarlo en tu aplicación de correo o de WhatsApp antes de enviarlo. Estos servicios aplican sus propias políticas de privacidad.",
        "Para consultas sobre privacidad o solicitudes relativas a tus datos personales, escríbenos a la dirección que figura abajo. Evita incluir datos de tarjetas o documentos de identidad en la primera consulta.",
      ],
    },
    "cancellations-and-refunds": {
      title: "Cancelaciones y reembolsos",
      paragraphs: [
        "Para modificar o cancelar una reserva confirmada, escríbenos cuanto antes e indica la referencia de la reserva, la fecha del viaje y el nombre de la persona titular.",
        "Los reembolsos, los posibles cargos y los plazos dependen del servicio reservado, de las condiciones comunicadas para la reserva y de la legislación de consumo aplicable. Conserva la confirmación y los justificantes de pago.",
        "Si reservaste a través de otra agencia o plataforma, sigue las instrucciones de tu confirmación y contacta con el vendedor indicado.",
      ],
    },
    "terms-of-use": {
      title: "Condiciones de uso",
      paragraphs: [
        "En este sitio puedes consultar destinos, excursiones y paquetes de viaje y preparar una consulta para Touchstone Travel.",
        "Las fechas, el tamaño del grupo y el itinerario son preferencias de planificación. La disponibilidad, el precio final y los servicios incluidos se confirman por separado. Enviar una consulta no confirma una reserva.",
        "Para una reserva confirmada, consulta los detalles y las condiciones enviados con la confirmación. Los servicios externos, como WhatsApp, tienen sus propias condiciones de uso.",
      ],
    },
  },
  fr: {
    "privacy-policy": {
      title: "Politique de confidentialité",
      paragraphs: [
        "Lorsque vous contactez Touchstone Travel, nous utilisons les informations que vous partagez pour répondre à votre demande et vous aider à préparer votre voyage.",
        "Le planificateur utilise les destinations, les dates et les autres préférences saisies pour préparer un brouillon. Vous pouvez le relire dans votre messagerie ou dans WhatsApp avant de l’envoyer. Ces services appliquent leurs propres politiques de confidentialité.",
        "Pour toute question sur la confidentialité ou demande concernant vos données personnelles, écrivez-nous à l’adresse ci-dessous. Évitez de joindre des coordonnées bancaires ou des pièces d’identité à votre premier message.",
      ],
    },
    "cancellations-and-refunds": {
      title: "Annulations et remboursements",
      paragraphs: [
        "Pour modifier ou annuler une réservation confirmée, écrivez-nous dès que possible en précisant sa référence, la date du voyage et le nom du titulaire.",
        "Les remboursements, frais éventuels et délais dépendent de la prestation réservée, des conditions communiquées pour la réservation et du droit de la consommation applicable. Conservez votre confirmation et vos justificatifs de paiement.",
        "Si vous avez réservé auprès d’une autre agence ou plateforme, suivez les indications de votre confirmation et contactez le vendeur qui y figure.",
      ],
    },
    "terms-of-use": {
      title: "Conditions d’utilisation",
      paragraphs: [
        "Sur ce site, vous pouvez découvrir des destinations, des excursions et des circuits, et préparer une demande pour Touchstone Travel.",
        "Les dates, la taille du groupe et l’itinéraire saisis servent à la planification. La disponibilité, le prix final et les prestations incluses sont confirmés séparément. L’envoi d’une demande ne confirme pas une réservation.",
        "Pour une réservation confirmée, reportez-vous aux détails et aux conditions transmis avec la confirmation. Les services externes comme WhatsApp ont leurs propres conditions d’utilisation.",
      ],
    },
  },
  ru: {
    "privacy-policy": {
      title: "Политика конфиденциальности",
      paragraphs: [
        "Когда вы обращаетесь в Touchstone Travel, мы используем предоставленную вами информацию, чтобы ответить на запрос и помочь с планированием поездки.",
        "Планировщик использует указанные вами направления, даты и другие пожелания, чтобы подготовить черновик. Вы можете проверить его в почтовом приложении или WhatsApp перед отправкой. У этих сервисов действуют собственные политики конфиденциальности.",
        "По вопросам конфиденциальности и персональных данных пишите на адрес ниже. Пожалуйста, не присылайте данные банковской карты или документы, удостоверяющие личность, в первом обращении.",
      ],
    },
    "cancellations-and-refunds": {
      title: "Отмена и возврат",
      paragraphs: [
        "Чтобы изменить или отменить подтверждённое бронирование, как можно скорее напишите нам. Укажите номер бронирования, дату поездки и имя того, кто оформил бронь.",
        "Возврат, возможные сборы и сроки зависят от забронированной услуги, сообщённых условий бронирования и применимого законодательства о защите потребителей. Сохраните подтверждение бронирования и платёжные документы.",
        "Если вы бронировали через другое агентство или платформу, следуйте указаниям в подтверждении и обратитесь к указанному там продавцу.",
      ],
    },
    "terms-of-use": {
      title: "Условия использования",
      paragraphs: [
        "На сайте можно изучить направления, экскурсии и турпакеты, а также подготовить запрос в Touchstone Travel.",
        "Даты, размер группы и маршрут на сайте отражают ваши пожелания. Наличие мест, окончательная цена и состав услуг подтверждаются отдельно. Отправка запроса не подтверждает бронирование.",
        "Для подтверждённого бронирования действуют сведения об услуге и условия, предоставленные вместе с подтверждением. У внешних сервисов, таких как WhatsApp, есть собственные условия использования.",
      ],
    },
  },
} satisfies Record<Locale, Record<PolicySlug, Policy>>;
