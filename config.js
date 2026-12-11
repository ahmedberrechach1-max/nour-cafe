/* ============================================================
   ملف المحتوى — كل ما يتغيّر من محل إلى آخر موجود هنا.
   غيّر القيم التالية فقط، واترك index.html كما هو.
   كل نص يُكتب على الشكل: ["بالعربية", "en français"]
   ============================================================ */

window.SITE = {

  /* ---------- 1. الهوية ---------- */
  brand: {
    latin: "Nour Café",
    full: "Nour Café",
    sub: ["مقهى · بني ملال", "Café · Béni Mellal"]
  },
  badge: ["موقع تجريبي", "Site démo"],

  /* ---------- 2. الاتصال ---------- */
  phone: {
    display: "06 94 13 63 13",
    tel: "+212694136313",
    wa: "212694136313"
  },

  /* ---------- 3. العنوان والخريطة ---------- */
  address: {
    line: ["شارع محمد الخامس، بني ملال", "Avenue Mohammed V, Béni Mellal"],
    note: ["في وسط المدينة · قريب من الساحة الرئيسية", "Au centre-ville · près de la place principale"],
    mapQuery: "Avenue Mohammed V, Beni Mellal"
  },

  /* ---------- 4. أوقات العمل ---------- */
  hours: [
    { days: ["من الاثنين إلى الجمعة", "Lundi – Vendredi"], time: "07:00 – 23:00" },
    { days: ["السبت والأحد", "Samedi – Dimanche"],         time: "08:00 – 00:00" }
  ],

  /* ---------- 5. أعلى الصفحة (Hero) ---------- */
  hero: {
    image: "hero.jpg",
    eyebrow: ["بني ملال · شارع محمد الخامس", "Béni Mellal · Avenue Mohammed V"],
    title: ["قهوة طازجة،<br><em>وحلويات كل صباح</em>", "Café frais,<br><em>et pâtisseries chaque matin</em>"],
    lede: [
      "قهوة، وشاي، وعصائر طبيعية، وحلويات طازجة، وفطور خفيف — كل شيء يُحضَّر عند الطلب.",
      "Café, thé, jus frais, pâtisseries et petits déjeuners. Tout est préparé à la commande."
    ],
    note: ["مفتوح كل يوم · 07:00 – 23:00", "Ouvert tous les jours · 07:00 – 23:00"],
    ctaPrimary: ["اطلب أو احجز طاولة عبر واتساب", "Commander ou réserver sur WhatsApp"],
    ctaSecondary: ["تصفح قائمة الطعام", "Voir le menu"]
  },

  /* ---------- 6. ثلاث نقاط تحت الصورة ---------- */
  features: [
    {
      icon: "fish",
      h: ["قهوة محضّرة طازجة", "Café préparé minute"],
      p: ["حبوب مختارة، وتُحضَّر كل كوب عند الطلب.", "Grains sélectionnés, chaque tasse préparée à la commande."]
    },
    {
      icon: "flame",
      h: ["حلويات كل صباح", "Pâtisseries du matin"],
      p: ["تُخبز في الصباح الباكر، طازجة كل يوم.", "Cuites tôt le matin, fraîches chaque jour."]
    },
    {
      icon: "people",
      h: ["مكان للعمل واللقاء", "Pour travailler ou se retrouver"],
      p: ["طاولات هادئة، ومقاعد مريحة، وشبكة واي فاي.", "Tables calmes, sièges confortables et Wi-Fi."]
    }
  ],

  /* ---------- 7. قائمة الطعام (بالصور) ---------- */
  menu: {
    kicker: ["قائمة الطعام", "La carte"],
    title: ["ما يقدمه المقهى اليوم", "Ce qu'il y a sur la table"],
    sub: [
      "قهوة وشاي، وعصائر طبيعية، وحلويات ومعجنات، وأطباق فطور خفيفة.",
      "Cafés et thés, jus frais, pâtisseries et petits déjeuners."
    ],
    note: [
      "الأطباق والأسعار المعروضة نماذج للعرض — تُستبدل بقائمة المقهى الفعلية.",
      "Prix et produits donnés à titre d'exemple : la carte définitive se remplace par celle du café."
    ],
    currency: "د.ه",
    categories: [
      {
        title: ["القهوة والمشروبات الساخنة", "Cafés & boissons chaudes"],
        items: [
          { n: ["إسبريسو", "Espresso"], p: "12", img: "hero.jpg", d: ["قهوة مركزة من حبوب مختارة.", "Café serré, grains sélectionnés."] },
          { n: ["كابتشينو", "Cappuccino"], p: "20", d: ["إسبريسو مع حليب مبخّر ورغوة ناعمة.", "Espresso, lait vapeur et mousse onctueuse."] },
          { n: ["شاي بالنعناع", "Thé à la menthe"], p: "15", d: ["شاي أخضر طازج مع النعناع البلدي.", "Thé vert frais à la menthe."] },
          { n: ["قهوة بالحليب", "Café au lait"], p: "18", d: ["قهوة مع حليب ساخن، خفيفة الحلاوة.", "Café et lait chaud, légèrement sucré."] }
        ]
      },
      {
        title: ["العصائر والمشروبات الباردة", "Jus & boissons fraîches"],
        items: [
          { n: ["عصير برتقال طازج", "Jus d'orange frais"], p: "20", img: "juice.jpg", d: ["يُعصر عند الطلب، بدون سكر مضاف.", "Pressé à la commande, sans sucre ajouté."] },
          { n: ["شاي مثلج بالنعناع", "Thé glacé à la menthe"], p: "22", d: ["شاي مثلج مع الليمون والنعناع.", "Thé glacé, citron et menthe."] },
          { n: ["عصير الليمون", "Citronnade"], p: "18", d: ["ليمون طازج مع قليل من النعناع.", "Citron frais et une touche de menthe."] }
        ]
      },
      {
        title: ["الحلويات والمعجنات", "Pâtisseries & viennoiseries"],
        items: [
          { n: ["تشكيلة معجنات", "Assortiment de pâtisseries"], p: "30", img: "pastry.jpg", d: ["تشكيلة من الحلويات المغربية والكرواسون.", "Pâtisseries marocaines et croissants."] },
          { n: ["كرواسون بالزبدة", "Croissant au beurre"], p: "10", d: ["مخبوز في الصباح، مقرمش من الخارج.", "Cuit le matin, croustillant."] },
          { n: ["كعكة الشوكولاتة", "Gâteau au chocolat"], p: "25", d: ["قطعة كعكة شوكولاتة مع صوص الشوكولاتة.", "Part de gâteau au chocolat, sauce chocolat."] }
        ]
      },
      {
        title: ["فطور خفيف", "Petits déjeuners"],
        items: [
          { n: ["فطور مغربي", "Petit déjeuner marocain"], p: "45", img: "breakfast.jpg", d: ["مسمن، وعسل، وجبن، وزيتون، وشاي.", "Msemen, miel, fromage, olives et thé."] },
          { n: ["توست بالجبن", "Toast au fromage"], p: "25", d: ["خبز محمص مع الجبن والزعتر.", "Pain grillé, fromage et thym."] }
        ]
      }
    ]
  },

  /* ---------- 8. صور المقهى ---------- */
  gallery: {
    kicker: ["صور المقهى", "Le lieu"],
    title: ["كيف يبدو المكان", "À quoi ça ressemble"],
    sub: ["صور توضيحية — تُستبدل بصور المقهى الحقيقية.", "Photos d'illustration, remplaçables par celles du café."],
    photos: [
      { src: "interior.jpg", wide: true, cap: ["القاعة", "La salle"] },
      { src: "pastry.jpg",   wide: false, cap: ["الحلويات", "Les pâtisseries"] },
      { src: "juice.jpg",    wide: false, cap: ["العصائر الطازجة", "Les jus frais"] }
    ]
  },

  /* ---------- 9. الموقع ---------- */
  visit: {
    kicker: ["أين نحن", "Nous trouver"],
    title: ["أوقات العمل والعنوان", "Horaires et adresse"],
    hoursLabel: ["أوقات العمل", "Horaires"],
    addressLabel: ["العنوان", "Adresse"]
  },

  /* ---------- 10. آراء العملاء (نماذج) ---------- */
  reviews: {
    kicker: ["آراء العملاء", "Avis clients"],
    title: ["ماذا يقول العملاء", "Ce que disent les clients"],
    note: [
      "هذه الآراء نماذج للعرض — تُستبدل بآراء عملاء المقهى الحقيقيين.",
      "Avis d'exemple — à remplacer par les vrais avis des clients du café."
    ],
    items: [
      { stars: 5, name: ["سارة · بني ملال", "Sara · Béni Mellal"], text: ["القهوة ممتازة والمكان هادئ، مناسب للعمل.", "Excellent café, endroit calme, parfait pour travailler."] },
      { stars: 5, name: ["أمين · بني ملال", "Amine · Béni Mellal"], text: ["الحلويات طازجة والفطور المغربي لذيذ.", "Pâtisseries fraîches et le petit déjeuner marocain est délicieux."] },
      { stars: 4, name: ["هدى · الفقيه بن صالح", "Houda · Fkih Ben Salah"], text: ["الخدمة سريعة والعصير طبيعي بالفعل.", "Service rapide et les jus sont vraiment frais."] }
    ]
  },

  /* ---------- 11. الشبكات الاجتماعية ---------- */
  social: {
    label: ["تابعونا", "Suivez-nous"],
    pending: ["يُضاف", "à ajouter"],
    instagram: "",
    facebook: ""
  },

  /* ---------- 12. التثبيت على الهاتف ---------- */
  install: {
    title: ["أضف الموقع إلى هاتفك", "Ajouter à l'écran d'accueil"],
    ios: [
      "من Safari: اضغط زر المشاركة ⤴ ثم «إضافة إلى الشاشة الرئيسية».",
      "Sur Safari : bouton Partager ⤴ puis « Sur l'écran d'accueil »."
    ],
    android: [
      "من Chrome: اضغط ⋮ ثم «إضافة إلى الشاشة الرئيسية».",
      "Sur Chrome : menu ⋮ puis « Ajouter à l'écran d'accueil »."
    ],
    dismiss: ["ليس الآن", "Plus tard"]
  },

  /* ---------- 13. أسفل الصفحة ---------- */
  cta: {
    title: ["هل ترغب في حجز طاولة؟", "Vous voulez réserver une table ?"],
    sub: ["اكتب لنا على واتساب وسنجيبك فورًا.", "Écrivez-nous sur WhatsApp, on répond tout de suite."],
    button: ["واتساب 06 94 13 63 13", "WhatsApp 06 94 13 63 13"]
  },
  labels: {
    whatsapp: ["واتساب", "WhatsApp"],
    call: ["اتصل", "Appeler"],
    map: ["الخريطة", "Carte"],
    order: ["اطلب أو احجز", "Commander / réserver"]
  },
  footer: {
    note: [
      "<b>موقع تجريبي (ديمو).</b> الصور والأسعار والآراء نماذج — تُستبدل بمعطيات المقهى. تصميم: أحمد برشاش — مواقع للمحلات.",
      "<b>Site de démonstration (démo).</b> Photos, prix et avis d'exemple — à remplacer par ceux du café. Conçu par Ahmed Berrechach, création de sites pour commerces."
    ]
  },

  /* ---------- 14. معلومات الصفحة (SEO) ---------- */
  meta: {
    title: ["Nour Café — مقهى في بني ملال", "Nour Café — café à Béni Mellal"],
    description: [
      "Nour Café — مقهى في بني ملال، شارع محمد الخامس. قهوة طازجة، وشاي، وعصائر طبيعية، وحلويات وفطور خفيف. الحجز والتواصل عبر واتساب.",
      "Nour Café — café à Béni Mellal. Cafés, thés, jus frais, pâtisseries et petits déjeuners. Réservation par WhatsApp."
    ]
  }
};
