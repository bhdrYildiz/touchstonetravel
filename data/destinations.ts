import type { Locale } from "@/i18n/locales";
import { type destinations, tours, type Tour } from "./tours";

type DestinationStory = {
  bannerIntro: string;
  headline: string;
  paragraphs: string[];
  highlights: { title: string; description: string }[];
};

export const destinationStories = {
  cappadocia: {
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
  const index = tours.filter(({ destination }) => destination === tour.destination).findIndex(({ id }) => id === tour.id);
  return destinationPhotoPath(tour.destination, Math.max(index, 0) % 6 + 1);
}
