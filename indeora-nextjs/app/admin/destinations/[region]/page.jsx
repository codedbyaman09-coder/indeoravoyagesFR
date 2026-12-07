'use client';

const MIZORAM_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Mizoram devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const MIZORAM_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Meghalaya',
  nav1_url: '/destination-meghalaya',
  nav2_text: 'Nagaland',
  nav2_url: '/destination-nagaland',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Mizoram · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/mizoram',
  source2_text: 'Aizawl, la ville sur les crêtes',
  source2_url: 'https://www.incredibleindia.gov.in/en/mizoram/aizawl',
  source3_text: 'Champhai, les paysages agricoles',
  source3_url: 'https://www.incredibleindia.gov.in/en/mizoram/champhai',
  source4_text: 'Serchhip, collines et promenades',
  source4_url: 'https://www.incredibleindia.gov.in/en/mizoram/serchhip',
  source5_text: 'Lunglei, une autre perspective sur les collines',
  source5_url: 'https://www.incredibleindia.gov.in/en/mizoram/lunglei'
};

const MIZORAM_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Aizawl et Serchhip proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const MIZORAM_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'La saison fraîche et les périodes moins pluvieuses sont une base à préciser selon les routes.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Confirmer les autorisations et les accès avant le départ. Garder les journées de route réalistes et prévoir des temps de rencontre avec des interlocuteurs locaux.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const MIZORAM_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Le tissage des châles et des vêtements permet d’aborder les motifs et les identités. Une rencontre attentive porte sur la technique et l’usage des pièces, en laissant à la personne qui les réalise le temps de les présenter.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le riz, les pousses de bambou, les champignons et les herbes locales donnent des repères pour les repas. Les préparations diffèrent selon les foyers : précisez vos préférences et demandez une explication des ingrédients avant la dégustation.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Chapchar Kut marque un temps important des célébrations mizo ; Mim Kut est lié aux récoltes. Pour découvrir ces moments, il faut confirmer la localité, le calendrier et les possibilités d’accueil, puis organiser les étapes autour de cette rencontre.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const MIZORAM_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Aizawl, la ville sur les crêtes',
    description1: 'Aizawl occupe un paysage de collines où la ville se lit par ses perspectives et ses quartiers. Le musée de l’État donne des repères sur les objets et les traditions du Mizoram. Les marchés et les promenades permettent ensuite de relier cette première présentation à la vie contemporaine.',
    description2: 'Commencer par des collections et des explications facilite les échanges suivants. Prévoyez une découverte progressive, avec un accompagnateur qui peut présenter les usages et les contextes sans parler à la place des habitants.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/mizoram/aizawl'
  },
  {
    place_number: '02',
    place_name: 'Champhai, les paysages agricoles',
    description1: 'Champhai associe une vallée de rizières à des collines et à des villages. Les monolithes et les récits locaux offrent des repères sur la mémoire des communautés. Cette étape permet de comprendre les paysages comme des espaces de vie et de travail, plutôt que comme de simples panoramas.',
    description2: 'Une promenade commentée donne du sens à la découverte des champs et des villages. Les échanges se préparent avec un accueil confirmé, en respectant les activités et le temps des personnes rencontrées.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/mizoram/champhai'
  },
  {
    place_number: '03',
    place_name: 'Serchhip, collines et promenades',
    description1: 'Serchhip propose des paysages de collines, de forêts et de cours d’eau. Cette étape convient à un voyage qui laisse une place à la nature et à des promenades choisies. Les points de découverte doivent être précisés selon les conditions de terrain, plutôt que réunis dans un programme uniforme.',
    description2: 'Privilégiez une sortie bien expliquée et adaptée à votre aisance à marcher. Le temps passé sur place et les échanges autour du paysage peuvent être plus enrichissants qu’une succession de déplacements.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/mizoram/serchhip'
  },
  {
    place_number: '04',
    place_name: 'Lunglei, une autre perspective sur les collines',
    description1: 'Lunglei permet de prolonger la découverte du Mizoram vers des paysages de collines, de forêts et de villages. Le nom de la ville est associé à un pont de roche dans les récits locaux. Les promenades et les échanges ouvrent une perspective complémentaire à celle d’Aizawl et de Champhai.',
    description2: 'Prévoyez une étape construite autour de lieux et de rencontres identifiés. Les trajets comptent dans le rythme du voyage ; nous évitons d’ajouter cette région comme un simple aller-retour.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/mizoram/lunglei'
  }
];


const MANIPUR_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Manipur devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const MANIPUR_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Maharashtra',
  nav1_url: '/destination-maharashtra',
  nav2_text: 'Meghalaya',
  nav2_url: '/destination-meghalaya',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Manipur · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/manipur',
  source2_text: 'Imphal, la vallée et la vie urbaine',
  source2_url: 'https://www.incredibleindia.gov.in/en/manipur/imphal',
  source3_text: 'Kangla, mémoire des souverains meitei',
  source3_url: 'https://www.incredibleindia.gov.in/en/manipur/imphal/kangla-fort',
  source4_text: 'Le temple de Shree Shree Govindajee',
  source4_url: 'https://www.incredibleindia.gov.in/en/manipur/imphal/shree-govindajee-temple',
  source5_text: 'Keibul Lamjao et les paysages de Loktak',
  source5_url: 'https://www.incredibleindia.gov.in/en/manipur/imphal/keibul-lamjao-national-park'
};

const MANIPUR_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Imphal et Le temple de Shree Shree Govindajee proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const MANIPUR_DEFAULT_PREPARATION = {
  "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
  "title": "Les repères pour préparer.",
  "art1_title": "Choisir la période",
  "art1_desc1": "Le calendrier doit d’abord tenir compte des conditions locales et des possibilités d’accès confirmées.",
  "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
  "art1_link_text": "Comprendre les saisons",
  "art1_link_url": "/quand-partir-inde",
  "art2_title": "Dessiner le parcours",
  "art2_desc1": "Ne pas réserver un parcours sur la seule base de cette présentation. Faire vérifier les conseils officiels, les liaisons et la possibilité d’un accompagnement avant de décider.",
  "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
  "art2_link_text": "Parlons de votre voyage",
  "art2_link_url": "/creer-mon-voyage"
};

const MANIPUR_DEFAULT_THEMES = [
  {
    "theme_id": "culture",
    "eyebrow": "LES GESTES ET LES RÉCITS",
    "title": "Arts, métiers et rencontres.",
    "desc1": "La danse classique Manipuri associe mouvement, musique et récit. Le tissage, la poterie et le bambou constituent d’autres pistes de rencontre, à organiser avec des personnes qui peuvent expliquer leur pratique et son contexte.",
    "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
    "link_text": "Découvrir les rencontres d’artisans",
    "link_url": "/rencontres-artisans"
  },
  {
    "theme_id": "saveurs",
    "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
    "title": "À table, un autre récit du lieu.",
    "desc1": "Le singju, salade relevée, et le chamthong, préparation de légumes, illustrent certaines saveurs locales. Le chak-hao kheer utilise du riz noir ; le ngari, poisson fermenté, apporte une autre note à plusieurs préparations.",
    "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
    "link_text": "",
    "link_url": ""
  },
  {
    "theme_id": "fetes",
    "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
    "title": "Fêtes et traditions vivantes.",
    "desc1": "Lai Haraoba et le festival Sangai offrent des regards différents sur la culture locale. Toute proposition reste soumise à la vérification des conditions du moment : un événement annoncé ne suffit pas à confirmer la faisabilité d’un voyage.",
    "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
    "link_text": "Explorer les inspirations culturelles",
    "link_url": "/inspirations-culturelles"
  }
];

const MANIPUR_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Imphal, la vallée et la vie urbaine',
    description1: 'Imphal donne une première lecture du Manipur à travers ses marchés, ses lieux de mémoire et sa situation dans la vallée. Les paysages des environs permettent des prolongements, sous réserve de conditions adaptées. Le voyage doit distinguer les expériences urbaines, les visites culturelles et les excursions vers la nature.',
    description2: 'Nous confirmons d’abord les conditions locales et les possibilités de déplacement. Le programme est ensuite construit autour de lieux accessibles et d’un accueil identifié, plutôt que d’un itinéraire supposé réalisable.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/manipur/imphal'
  },
  {
    place_number: '02',
    place_name: 'Kangla, mémoire des souverains meitei',
    description1: 'Kangla conserve la mémoire d’un ancien centre politique et religieux au cœur d’Imphal. Ce lieu est lié aux souverains meitei et à l’histoire du Manipur. La découverte des vestiges et des espaces permet de parler de pouvoir, de traditions et de transmission, avec une présentation qui distingue les différentes périodes.',
    description2: 'Une lecture accompagnée donne les repères nécessaires pour comprendre le site. Le temps de visite se précise selon les accès confirmés et les conditions du moment.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/manipur/imphal/kangla-fort'
  },
  {
    place_number: '03',
    place_name: 'Le temple de Shree Shree Govindajee',
    description1: 'À Imphal, le temple de Shree Shree Govindajee est un important lieu de tradition vishnouite. Les figures de Krishna et de Radha constituent des repères pour comprendre les pratiques et les récits associés au sanctuaire. La visite demande de considérer le bâtiment comme un lieu de culte actif.',
    description2: 'Prévoyez des explications sur les usages et suivez les indications locales. Nous adaptons le passage aux conditions d’accueil plutôt que de promettre l’accès à chaque espace ou à chaque cérémonie.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/manipur/imphal/shree-govindajee-temple'
  },
  {
    place_number: '04',
    place_name: 'Keibul Lamjao et les paysages de Loktak',
    description1: 'Le parc de Keibul Lamjao est lié au lac Loktak et à ses phumdis, masses flottantes formées de végétation et de matière organique. Il abrite notamment le sangai, un cerf associé à la région. Ce milieu naturel propose une découverte très différente des visites urbaines d’Imphal.',
    description2: 'Toute excursion dépend des conditions locales et des accès confirmés. Nous préparons une sortie adaptée à l’observation, avec un accompagnement identifié et sans garantie de rencontre avec un animal.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/manipur/imphal/keibul-lamjao-national-park'
  }
];

const NAGALAND_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Nagaland devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const NAGALAND_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Mizoram',
  nav1_url: '/destination-mizoram',
  nav2_text: 'Odisha',
  nav2_url: '/destination-odisha',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Nagaland · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/nagaland',
  source2_text: 'Kohima, mémoire et cultures naga',
  source2_url: 'https://www.incredibleindia.gov.in/en/nagaland/kohima',
  source3_text: 'Dimapur et les vestiges kachari',
  source3_url: 'https://www.incredibleindia.gov.in/en/nagaland/dimapur',
  source4_text: 'La vallée de Dzükou, une découverte à pied',
  source4_url: 'https://www.incredibleindia.gov.in/en/nagaland/kohima/dzukou-valley',
  source5_text: 'Khonoma, paysage et initiative communautaire',
  source5_url: 'https://www.incredibleindia.gov.in/en/nagaland/kohima/khonoma-village'
};

const NAGALAND_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Kohima et La vallée de Dzükou proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const NAGALAND_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'La saison fraîche est une piste ; vérifier les dates et réservations si le voyage vise le festival Hornbill.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Choisir quelques villages avec un accompagnateur qui y possède de vrais contacts. Confirmer les formalités d’accès et demander l’accord avant toute photographie.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const NAGALAND_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'La musique contemporaine et les traditions chantées se côtoient au Nagaland. Les lieux culturels et les rencontres avec des créateurs permettent de comprendre une région qui continue de faire évoluer ses expressions artistiques.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le riz accompagne des légumes, des feuilles et des herbes locales. Les recettes changent selon les communautés et les foyers ; une découverte culinaire gagne à être commentée plutôt qu’à être présentée comme une seule cuisine uniforme.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Le festival Hornbill réunit plusieurs expressions culturelles. Il offre une porte d’entrée, qui mérite d’être complétée par des échanges plus calmes. Les traditions propres à chaque communauté ne se résument pas à une représentation collective.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const NAGALAND_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Kohima, mémoire et cultures naga',
    description1: 'Kohima porte la mémoire d’une importante bataille de la Seconde Guerre mondiale. Le cimetière de guerre offre un lieu de lecture et de recueillement, tandis que les quartiers et les espaces culturels donnent un autre regard sur la ville. Cette étape peut ouvrir un parcours consacré aux communautés et aux paysages du Nagaland.',
    description2: 'Distinguez le temps de mémoire du temps de rencontre. Un accompagnement aide à replacer les événements historiques et à comprendre la diversité des cultures, sans les réunir dans un récit unique.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/nagaland/kohima'
  },
  {
    place_number: '02',
    place_name: 'Dimapur et les vestiges kachari',
    description1: 'Dimapur constitue une importante porte d’entrée urbaine du Nagaland. Les vestiges de l’ancien centre kachari, notamment ses structures de pierre, donnent un repère historique au milieu de la ville actuelle. Les marchés et les quartiers permettent de compléter cette visite par une lecture des activités contemporaines.',
    description2: 'Choisissez les lieux selon le thème du voyage et le temps disponible. L’étape peut être culturelle autant que pratique, à condition de lui donner un sujet précis et une durée suffisante.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/nagaland/dimapur'
  },
  {
    place_number: '03',
    place_name: 'La vallée de Dzükou, une découverte à pied',
    description1: 'La vallée de Dzükou offre un paysage de reliefs ondulés et de floraisons saisonnières. La marche constitue une part essentielle de cette découverte ; elle ne se résume pas à l’arrivée sur un point de vue. Les conditions de terrain et l’effort demandé doivent être évalués avant de choisir cette excursion.',
    description2: 'Nous précisons le parcours avec un accompagnement adapté. Prévoir du temps, des pauses et un programme compatible avec vos capacités compte davantage que d’ajouter cette étape à une liste de lieux à voir.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/nagaland/kohima/dzukou-valley'
  },
  {
    place_number: '04',
    place_name: 'Khonoma, paysage et initiative communautaire',
    description1: 'Khonoma permet d’aborder la vie d’un village angami et les initiatives locales de protection de l’environnement. L’habitat, les cultures et les récits donnent une lecture du paysage qui complète Kohima. La découverte repose sur les personnes qui accueillent et expliquent le lieu, plutôt que sur une simple promenade extérieure.',
    description2: 'Un accueil préparé rend les échanges plus riches et plus clairs. Nous choisissons les visites selon les possibilités réelles, en respectant les activités et les espaces de la communauté.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/nagaland/kohima/khonoma-village'
  }
];

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';


const REGION_THEME_GROUPS = {"hero": ["Background Image", "Hero Content", "Eyebrow", "Title", "Description", "Button"], "state": ["Breadcrumb", "Eyebrow", "State Title", "Tagline", "Description", "Explore Link", "Map Image"], "navigation": ["Nav Item 1", "Nav Item 2", "Nav Item 3", "Nav Item 4", "Nav Item 5", "Nav Item 6"], "story": ["Eyebrow", "Title", "Paragraph 1", "Paragraph 2", "Image", "Image Caption"], "places": ["Section Eyebrow", "Section Title", "Place 1 Card", "Place 1 Number", "Place 1 Title", "Place 1 Paragraph 1", "Place 1 Paragraph 2", "Place 1 Link", "Place 2 Card", "Place 2 Number", "Place 2 Title", "Place 2 Paragraph 1", "Place 2 Paragraph 2", "Place 2 Link", "Place 3 Card", "Place 3 Number", "Place 3 Title", "Place 3 Paragraph 1", "Place 3 Paragraph 2", "Place 3 Link", "Place 4 Card", "Place 4 Number", "Place 4 Title", "Place 4 Paragraph 1", "Place 4 Paragraph 2", "Place 4 Link"], "themes": ["Culture Section", "Culture Eyebrow", "Culture Title", "Culture Paragraph 1", "Culture Paragraph 2", "Culture Link", "Saveurs Section", "Saveurs Eyebrow", "Saveurs Title", "Saveurs Paragraph 1", "Saveurs Paragraph 2", "Saveurs Link", "Fêtes Section", "Fêtes Eyebrow", "Fêtes Title", "Fêtes Paragraph 1", "Fêtes Paragraph 2", "Fêtes Link"], "preparation": ["Section Eyebrow", "Section Title", "Article 1 Card", "Article 1 Title", "Article 1 Desc 1", "Article 1 Desc 2", "Article 1 Link", "Article 2 Card", "Article 2 Title", "Article 2 Desc 1", "Article 2 Desc 2", "Article 2 Link"], "questions": ["Section Eyebrow", "Section Title", "Question 1 Card", "Question 1 Title", "Question 1 Description", "Question 2 Card", "Question 2 Title", "Question 2 Description"], "more": ["Section Eyebrow", "Section Title", "Top Links", "Link 1", "Link 2", "Link 3", "Description (References)", "Sources Links", "Source 1", "Source 2", "Source 3", "Source 4", "Source 5"], "cta": ["Section Eyebrow", "Section Title", "Description", "Button"], "why": ["Section Eyebrow", "Title Start", "Title Italic", "Top Link", "Box 1 Card", "Box 1 Icon/Image", "Box 1 Title", "Box 1 Description", "Box 2 Card", "Box 2 Icon/Image", "Box 2 Title", "Box 2 Description", "Box 3 Card", "Box 3 Icon/Image", "Box 3 Title", "Box 3 Description", "Box 4 Card", "Box 4 Icon/Image", "Box 4 Title", "Box 4 Description"]};
const REGION_THEME_DEFAULTS = {
  "hero": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "100%",
      "maxWidth": "none",
      "padding": "0",
      "mobilePadding": "0",
      "margin": "-102px 0 0",
      "height": "72vh",
      "minHeight": "460px",
      "maxHeight": "760px",
      "mobileHeight": "62svh",
      "mobileMinHeight": "340px",
      "mobileMaxHeight": "540px",
      "mobileMargin": "-72px 0 0",
      "mobileBreakpoint": "800",
      "overlayBackground": "linear-gradient(0deg,rgba(25,31,31,.68),transparent 45%)"
    },
    "Background Image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover"
    },
    "Hero Content": {
      "maxWidth": "750px",
      "position": "absolute",
      "bottom": "30px",
      "left": "max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "right": "clamp(24px,7vw,100px)",
      "color": "#ffffff"
    },
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "14px",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#c7ac78",
      "mobileFontSize": "12px",
      "margin": "0 0 6px"
    },
    "Title": {},
    "Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "16px",
      "mobileFontSize": "14px",
      "lineHeight": "1.6",
      "textAlign": "left",
      "margin": "0"
    },
    "Button": {}
  },
  "state": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "42px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "mobileBreakpoint": "800",
      "gridTemplateColumns": "minmax(0,1.35fr) minmax(0,.65fr)",
      "gap": "clamp(40px,7vw,110px)",
      "mobileGap": "34px"
    },
    "Breadcrumb": {},
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e",
      "margin": "28px 0 25px"
    },
    "State Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(38px,4.8vw,64px)",
      "mobileFontSize": "clamp(34px,7vw,48px)",
      "lineHeight": "1.15",
      "color": "#202222",
      "margin": "0 0 22px",
      "letterSpacing": "-.025em"
    },
    "Tagline": {
      "fontFamily": "'Playfair Display', serif",
      "fontSize": "clamp(1.5rem,2.4vw,2rem)",
      "lineHeight": "1.4",
      "color": "#92784e"
    },
    "Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "18px",
      "mobileFontSize": "17px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "maxWidth": "65ch"
    },
    "Explore Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Map Image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "fill",
      "margin": "0 0 1rem"
    }
  },
  "navigation": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "38px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "28px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto",
      "display": "flex",
      "flexWrap": "wrap",
      "gap": "20px 38px",
      "mobileGap": "14px 24px",
      "justifyContent": "center",
      "mobileBreakpoint": "800",
      "overlayBackground": "rgba(28,35,36,.62)"
    },
    "Nav Item 1": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 2": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 3": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 4": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 5": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 6": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    }
  },
  "story": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "mobileBreakpoint": "800",
      "gridTemplateColumns": "minmax(0,1fr) minmax(0,1fr)",
      "gap": "clamp(32px,5vw,70px)",
      "mobileGap": "26px"
    },
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "aspectRatio": "4/3",
      "mobileAspectRatio": "16/10"
    },
    "Image Caption": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "fontSize": "14px",
      "lineHeight": "1.65",
      "color": "#4b4e4d",
      "margin": "12px 0 0"
    }
  },
  "places": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "600",
      "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
      "gap": "20px clamp(36px,5vw,75px)",
      "mobileGap": "12px"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Place 1 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 1 Number": {
      "color": "#92784e"
    },
    "Place 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 1 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 1 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 1 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 2 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 2 Number": {
      "color": "#92784e"
    },
    "Place 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 2 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 2 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 2 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 3 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 3 Number": {
      "color": "#92784e"
    },
    "Place 3 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 3 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 3 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 3 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 4 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 4 Number": {
      "color": "#92784e"
    },
    "Place 4 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 4 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 4 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 4 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "themes": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Culture Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Culture Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Culture Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Culture Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Culture Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Culture Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Saveurs Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Saveurs Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Saveurs Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Saveurs Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Saveurs Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Saveurs Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Fêtes Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Fêtes Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Fêtes Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Fêtes Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Fêtes Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Fêtes Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "preparation": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "700",
      "gridTemplateColumns": "1fr 1fr",
      "gap": "clamp(30px,5vw,74px)"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Article 1 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "12px 0 0"
    },
    "Article 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "25px",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "16px 0"
    },
    "Article 1 Desc 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 1 Desc 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 1 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Article 2 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "12px 0 0"
    },
    "Article 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "25px",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "16px 0"
    },
    "Article 2 Desc 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 2 Desc 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 2 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "questions": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Question 1 Card": {},
    "Question 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "30px",
      "mobileFontSize": "30px",
      "lineHeight": "1.4",
      "color": "#202222",
      "margin": "0"
    },
    "Question 1 Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Question 2 Card": {},
    "Question 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "30px",
      "mobileFontSize": "30px",
      "lineHeight": "1.4",
      "color": "#202222",
      "margin": "0"
    },
    "Question 2 Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    }
  },
  "more": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "50px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "40px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#c7ac78"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(1.85rem,3vw,2.8rem)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#ffffff",
      "margin": "0 0 30px"
    },
    "Top Links": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none",
      "display": "flex",
      "flexWrap": "wrap",
      "gap": "20px 40px",
      "mobileGap": "18px 25px"
    },
    "Link 1": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Link 2": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Link 3": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Description (References)": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "14px",
      "mobileFontSize": "16px",
      "lineHeight": "1.8",
      "textAlign": "left",
      "maxWidth": "850px",
      "margin": "32px 0 14px"
    },
    "Sources Links": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "18px 0 0",
      "color": "#202222",
      "textTransform": "none",
      "display": "grid",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "700",
      "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
      "gap": "12px 36px",
      "margin": "0",
      "maxWidth": "900px"
    },
    "Source 1": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 2": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 3": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 4": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 5": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    }
  },
  "cta": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "45px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "32px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "43px",
      "mobileFontSize": "35px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "16px",
      "mobileFontSize": "16px",
      "lineHeight": "1.8",
      "textAlign": "left",
      "margin": "18px 0 25px"
    },
    "Button": {
      "backgroundColor": "#202222",
      "color": "#ffffff",
      "fontSize": "14px",
      "padding": "15px 27px",
      "hoverBoxShadow": "0 7px 20px #7a582c24"
    }
  },
  "why": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "38px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "28px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto",
      "columns": "4",
      "tabletColumns": "2",
      "mobileColumns": "2",
      "mobileBreakpoint": "700",
      "gap": "22px",
      "mobileGap": "0",
      "tabletBreakpoint": "1000",
      "compactColumns": "2",
      "compactBreakpoint": "430",
      "gridTemplateColumns": "repeat(4,minmax(0,1fr))"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "11px",
      "lineHeight": "1.7",
      "letterSpacing": "2px",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#817153",
      "margin": "0 0 12px"
    },
    "Title Start": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(2rem,3vw,2.8rem)",
      "mobileFontSize": "28px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0"
    },
    "Title Italic": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(2rem,3vw,2.8rem)",
      "mobileFontSize": "28px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0",
      "fontStyle": "italic"
    },
    "Top Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Box 1 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 1 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 1 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 2 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 2 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 2 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 3 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 3 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 3 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 3 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 4 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 4 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 4 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 4 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    }
  }
};

const HARYANA_THEME_DEFAULTS = {
  "hero": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "100%",
      "maxWidth": "none",
      "padding": "0",
      "mobilePadding": "0",
      "margin": "-102px 0 0",
      "height": "72vh",
      "minHeight": "460px",
      "maxHeight": "760px",
      "mobileHeight": "62svh",
      "mobileMinHeight": "340px",
      "mobileMaxHeight": "540px",
      "mobileMargin": "-72px 0 0",
      "mobileBreakpoint": "800",
      "overlayBackground": "linear-gradient(0deg,rgba(25,31,31,.68),transparent 45%)"
    },
    "Background Image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover"
    },
    "Hero Content": {
      "maxWidth": "750px",
      "position": "absolute",
      "bottom": "30px",
      "left": "max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "right": "clamp(24px,7vw,100px)",
      "color": "#ffffff"
    },
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "14px",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#c7ac78",
      "mobileFontSize": "12px",
      "margin": "0 0 6px"
    },
    "Title": {},
    "Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "16px",
      "mobileFontSize": "14px",
      "lineHeight": "1.6",
      "textAlign": "left",
      "margin": "0"
    },
    "Button": {}
  },
  "state": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "42px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "mobileBreakpoint": "800",
      "gridTemplateColumns": "minmax(0,1.35fr) minmax(0,.65fr)",
      "gap": "clamp(40px,7vw,110px)",
      "mobileGap": "34px"
    },
    "Breadcrumb": {},
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e",
      "margin": "28px 0 25px"
    },
    "State Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(38px,4.8vw,64px)",
      "mobileFontSize": "clamp(34px,7vw,48px)",
      "lineHeight": "1.15",
      "color": "#202222",
      "margin": "0 0 22px",
      "letterSpacing": "-.025em"
    },
    "Tagline": {
      "fontFamily": "'Playfair Display', serif",
      "fontSize": "clamp(1.5rem,2.4vw,2rem)",
      "lineHeight": "1.4",
      "color": "#92784e"
    },
    "Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "18px",
      "mobileFontSize": "17px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "maxWidth": "65ch"
    },
    "Explore Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Map Image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "fill",
      "margin": "0 0 1rem"
    }
  },
  "navigation": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "38px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "28px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto",
      "display": "flex",
      "flexWrap": "wrap",
      "gap": "20px 38px",
      "mobileGap": "14px 24px",
      "justifyContent": "center",
      "mobileBreakpoint": "800",
      "overlayBackground": "rgba(28,35,36,.62)"
    },
    "Nav Item 1": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 2": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 3": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 4": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 5": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 6": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    }
  },
  "story": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "mobileBreakpoint": "800",
      "gridTemplateColumns": "minmax(0,1fr) minmax(0,1fr)",
      "gap": "clamp(32px,5vw,70px)",
      "mobileGap": "26px"
    },
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "aspectRatio": "4/3",
      "mobileAspectRatio": "16/10"
    },
    "Image Caption": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "fontSize": "14px",
      "lineHeight": "1.65",
      "color": "#4b4e4d",
      "margin": "12px 0 0"
    }
  },
  "places": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "600",
      "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
      "gap": "20px clamp(36px,5vw,75px)",
      "mobileGap": "12px"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Place 1 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 1 Number": {
      "color": "#92784e"
    },
    "Place 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 1 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 1 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 1 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 2 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 2 Number": {
      "color": "#92784e"
    },
    "Place 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 2 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 2 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 2 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 3 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 3 Number": {
      "color": "#92784e"
    },
    "Place 3 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 3 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 3 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 3 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 4 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 4 Number": {
      "color": "#92784e"
    },
    "Place 4 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 4 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 4 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 4 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "themes": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Culture Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Culture Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Culture Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Culture Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Culture Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Culture Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Saveurs Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Saveurs Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Saveurs Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Saveurs Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Saveurs Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Saveurs Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Fêtes Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Fêtes Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Fêtes Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Fêtes Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Fêtes Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Fêtes Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "preparation": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "700",
      "gridTemplateColumns": "1fr 1fr",
      "gap": "clamp(30px,5vw,74px)"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Article 1 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "12px 0 0"
    },
    "Article 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "25px",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "16px 0"
    },
    "Article 1 Desc 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 1 Desc 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 1 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Article 2 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "12px 0 0"
    },
    "Article 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "25px",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "16px 0"
    },
    "Article 2 Desc 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 2 Desc 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 2 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "questions": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Question 1 Card": {},
    "Question 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "30px",
      "mobileFontSize": "30px",
      "lineHeight": "1.4",
      "color": "#202222",
      "margin": "0"
    },
    "Question 1 Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Question 2 Card": {},
    "Question 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "30px",
      "mobileFontSize": "30px",
      "lineHeight": "1.4",
      "color": "#202222",
      "margin": "0"
    },
    "Question 2 Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    }
  },
  "more": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "50px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "40px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#c7ac78"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(1.85rem,3vw,2.8rem)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#ffffff",
      "margin": "0 0 30px"
    },
    "Top Links": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none",
      "display": "flex",
      "flexWrap": "wrap",
      "gap": "20px 40px",
      "mobileGap": "18px 25px"
    },
    "Link 1": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Link 2": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Link 3": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Description (References)": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "14px",
      "mobileFontSize": "16px",
      "lineHeight": "1.8",
      "textAlign": "left",
      "maxWidth": "850px",
      "margin": "32px 0 14px"
    },
    "Sources Links": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "18px 0 0",
      "color": "#202222",
      "textTransform": "none",
      "display": "grid",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "700",
      "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
      "gap": "12px 36px",
      "margin": "0",
      "maxWidth": "900px"
    },
    "Source 1": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 2": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 3": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 4": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 5": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    }
  },
  "cta": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "45px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "32px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "43px",
      "mobileFontSize": "35px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "16px",
      "mobileFontSize": "16px",
      "lineHeight": "1.8",
      "textAlign": "left",
      "margin": "18px 0 25px"
    },
    "Button": {
      "backgroundColor": "#202222",
      "color": "#ffffff",
      "fontSize": "14px",
      "padding": "15px 27px",
      "hoverBoxShadow": "0 7px 20px #7a582c24"
    }
  },
  "why": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "38px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "28px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto",
      "columns": "4",
      "tabletColumns": "2",
      "mobileColumns": "2",
      "mobileBreakpoint": "700",
      "gap": "22px",
      "mobileGap": "0",
      "tabletBreakpoint": "1000",
      "compactColumns": "2",
      "compactBreakpoint": "430",
      "gridTemplateColumns": "repeat(4,minmax(0,1fr))"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "11px",
      "lineHeight": "1.7",
      "letterSpacing": "2px",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#817153",
      "margin": "0 0 12px"
    },
    "Title Start": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(2rem,3vw,2.8rem)",
      "mobileFontSize": "28px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0"
    },
    "Title Italic": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(2rem,3vw,2.8rem)",
      "mobileFontSize": "28px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0",
      "fontStyle": "italic"
    },
    "Top Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Box 1 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 1 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 1 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 2 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 2 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 2 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 3 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 3 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 3 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 3 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 4 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 4 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 4 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 4 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    }
  }
};

const PUNJAB_THEME_DEFAULTS = {
  "hero": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "100%",
      "maxWidth": "none",
      "padding": "0",
      "mobilePadding": "0",
      "margin": "-102px 0 0",
      "height": "72vh",
      "minHeight": "460px",
      "maxHeight": "760px",
      "mobileHeight": "62svh",
      "mobileMinHeight": "340px",
      "mobileMaxHeight": "540px",
      "mobileMargin": "-72px 0 0",
      "mobileBreakpoint": "800",
      "overlayBackground": "linear-gradient(0deg,rgba(25,31,31,.68),transparent 45%)"
    },
    "Background Image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover"
    },
    "Hero Content": {
      "maxWidth": "750px",
      "position": "absolute",
      "bottom": "30px",
      "left": "max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "right": "clamp(24px,7vw,100px)",
      "color": "#ffffff"
    },
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "14px",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#c7ac78",
      "mobileFontSize": "12px",
      "margin": "0 0 6px"
    },
    "Title": {},
    "Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "16px",
      "mobileFontSize": "14px",
      "lineHeight": "1.6",
      "textAlign": "left",
      "margin": "0"
    },
    "Button": {}
  },
  "state": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "42px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "mobileBreakpoint": "800",
      "gridTemplateColumns": "minmax(0,1.35fr) minmax(0,.65fr)",
      "gap": "clamp(40px,7vw,110px)",
      "mobileGap": "34px"
    },
    "Breadcrumb": {},
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e",
      "margin": "28px 0 25px"
    },
    "State Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(38px,4.8vw,64px)",
      "mobileFontSize": "clamp(34px,7vw,48px)",
      "lineHeight": "1.15",
      "color": "#202222",
      "margin": "0 0 22px",
      "letterSpacing": "-.025em"
    },
    "Tagline": {
      "fontFamily": "'Playfair Display', serif",
      "fontSize": "clamp(1.5rem,2.4vw,2rem)",
      "lineHeight": "1.4",
      "color": "#92784e"
    },
    "Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "18px",
      "mobileFontSize": "17px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "maxWidth": "65ch"
    },
    "Explore Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Map Image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "fill",
      "margin": "0 0 1rem"
    }
  },
  "navigation": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "38px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "28px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto",
      "display": "flex",
      "flexWrap": "wrap",
      "gap": "20px 38px",
      "mobileGap": "14px 24px",
      "justifyContent": "center",
      "mobileBreakpoint": "800",
      "overlayBackground": "rgba(28,35,36,.62)"
    },
    "Nav Item 1": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 2": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 3": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 4": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 5": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 6": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    }
  },
  "story": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "mobileBreakpoint": "800",
      "gridTemplateColumns": "minmax(0,1fr) minmax(0,1fr)",
      "gap": "clamp(32px,5vw,70px)",
      "mobileGap": "26px"
    },
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "aspectRatio": "4/3",
      "mobileAspectRatio": "16/10"
    },
    "Image Caption": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "fontSize": "14px",
      "lineHeight": "1.65",
      "color": "#4b4e4d",
      "margin": "12px 0 0"
    }
  },
  "places": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "600",
      "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
      "gap": "20px clamp(36px,5vw,75px)",
      "mobileGap": "12px"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Place 1 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 1 Number": {
      "color": "#92784e"
    },
    "Place 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 1 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 1 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 1 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 2 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 2 Number": {
      "color": "#92784e"
    },
    "Place 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 2 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 2 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 2 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 3 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 3 Number": {
      "color": "#92784e"
    },
    "Place 3 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 3 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 3 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 3 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 4 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 4 Number": {
      "color": "#92784e"
    },
    "Place 4 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 4 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 4 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 4 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "themes": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Culture Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Culture Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Culture Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Culture Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Culture Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Culture Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Saveurs Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Saveurs Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Saveurs Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Saveurs Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Saveurs Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Saveurs Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Fêtes Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Fêtes Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Fêtes Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Fêtes Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Fêtes Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Fêtes Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "preparation": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "700",
      "gridTemplateColumns": "1fr 1fr",
      "gap": "clamp(30px,5vw,74px)"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Article 1 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "12px 0 0"
    },
    "Article 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "25px",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "16px 0"
    },
    "Article 1 Desc 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 1 Desc 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 1 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Article 2 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "12px 0 0"
    },
    "Article 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "25px",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "16px 0"
    },
    "Article 2 Desc 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 2 Desc 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 2 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "questions": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Question 1 Card": {},
    "Question 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "30px",
      "mobileFontSize": "30px",
      "lineHeight": "1.4",
      "color": "#202222",
      "margin": "0"
    },
    "Question 1 Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Question 2 Card": {},
    "Question 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "30px",
      "mobileFontSize": "30px",
      "lineHeight": "1.4",
      "color": "#202222",
      "margin": "0"
    },
    "Question 2 Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    }
  },
  "more": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "50px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "40px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#c7ac78"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(1.85rem,3vw,2.8rem)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#ffffff",
      "margin": "0 0 30px"
    },
    "Top Links": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none",
      "display": "flex",
      "flexWrap": "wrap",
      "gap": "20px 40px",
      "mobileGap": "18px 25px"
    },
    "Link 1": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Link 2": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Link 3": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Description (References)": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "14px",
      "mobileFontSize": "16px",
      "lineHeight": "1.8",
      "textAlign": "left",
      "maxWidth": "850px",
      "margin": "32px 0 14px"
    },
    "Sources Links": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "18px 0 0",
      "color": "#202222",
      "textTransform": "none",
      "display": "grid",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "700",
      "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
      "gap": "12px 36px",
      "margin": "0",
      "maxWidth": "900px"
    },
    "Source 1": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 2": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 3": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 4": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 5": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    }
  },
  "cta": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "45px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "32px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "43px",
      "mobileFontSize": "35px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "16px",
      "mobileFontSize": "16px",
      "lineHeight": "1.8",
      "textAlign": "left",
      "margin": "18px 0 25px"
    },
    "Button": {
      "backgroundColor": "#202222",
      "color": "#ffffff",
      "fontSize": "14px",
      "padding": "15px 27px",
      "hoverBoxShadow": "0 7px 20px #7a582c24"
    }
  },
  "why": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "38px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "28px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto",
      "columns": "4",
      "tabletColumns": "2",
      "mobileColumns": "2",
      "mobileBreakpoint": "700",
      "gap": "22px",
      "mobileGap": "0",
      "tabletBreakpoint": "1000",
      "compactColumns": "2",
      "compactBreakpoint": "430",
      "gridTemplateColumns": "repeat(4,minmax(0,1fr))"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "11px",
      "lineHeight": "1.7",
      "letterSpacing": "2px",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#817153",
      "margin": "0 0 12px"
    },
    "Title Start": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(2rem,3vw,2.8rem)",
      "mobileFontSize": "28px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0"
    },
    "Title Italic": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(2rem,3vw,2.8rem)",
      "mobileFontSize": "28px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0",
      "fontStyle": "italic"
    },
    "Top Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Box 1 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 1 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 1 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 2 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 2 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 2 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 3 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 3 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 3 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 3 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 4 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 4 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 4 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 4 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    }
  }
};

const RAJASTHAN_THEME_DEFAULTS = REGION_THEME_DEFAULTS;
const HIMACHAL_PRADESH_THEME_DEFAULTS = REGION_THEME_DEFAULTS;
const UTTARAKHAND_THEME_DEFAULTS = {
  "hero": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "100%",
      "maxWidth": "none",
      "padding": "0",
      "mobilePadding": "0",
      "margin": "-102px 0 0",
      "height": "72vh",
      "minHeight": "460px",
      "maxHeight": "760px",
      "mobileHeight": "62svh",
      "mobileMinHeight": "340px",
      "mobileMaxHeight": "540px",
      "mobileMargin": "-72px 0 0",
      "mobileBreakpoint": "800",
      "overlayBackground": "linear-gradient(0deg,rgba(25,31,31,.68),transparent 45%)"
    },
    "Background Image": {
      "width": "100%",
      "height": "100%",
      "objectFit": "cover"
    },
    "Hero Content": {
      "maxWidth": "750px",
      "position": "absolute",
      "bottom": "30px",
      "left": "max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "right": "clamp(24px,7vw,100px)",
      "color": "#ffffff"
    },
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "14px",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#c7ac78",
      "mobileFontSize": "12px",
      "margin": "0 0 6px"
    },
    "Title": {},
    "Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "16px",
      "mobileFontSize": "14px",
      "lineHeight": "1.6",
      "textAlign": "left",
      "margin": "0"
    },
    "Button": {}
  },
  "state": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "42px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "mobileBreakpoint": "800",
      "gridTemplateColumns": "minmax(0,1.35fr) minmax(0,.65fr)",
      "gap": "clamp(40px,7vw,110px)",
      "mobileGap": "34px"
    },
    "Breadcrumb": {},
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e",
      "margin": "28px 0 25px"
    },
    "State Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(38px,4.8vw,64px)",
      "mobileFontSize": "clamp(34px,7vw,48px)",
      "lineHeight": "1.15",
      "color": "#202222",
      "margin": "0 0 22px",
      "letterSpacing": "-.025em"
    },
    "Tagline": {
      "fontFamily": "'Playfair Display', serif",
      "fontSize": "clamp(1.5rem,2.4vw,2rem)",
      "lineHeight": "1.4",
      "color": "#92784e"
    },
    "Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "18px",
      "mobileFontSize": "17px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "maxWidth": "65ch"
    },
    "Explore Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Map Image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "fill",
      "margin": "0 0 1rem"
    }
  },
  "navigation": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "38px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "28px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto",
      "display": "flex",
      "flexWrap": "wrap",
      "gap": "20px 38px",
      "mobileGap": "14px 24px",
      "justifyContent": "center",
      "mobileBreakpoint": "800",
      "overlayBackground": "rgba(28,35,36,.62)"
    },
    "Nav Item 1": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 2": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 3": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 4": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 5": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    },
    "Nav Item 6": {
      "color": "#c7ac78",
      "fontSize": "16px",
      "mobileFontSize": "15px",
      "lineHeight": "1.6",
      "minHeight": "28px"
    }
  },
  "story": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "mobileBreakpoint": "800",
      "gridTemplateColumns": "minmax(0,1fr) minmax(0,1fr)",
      "gap": "clamp(32px,5vw,70px)",
      "mobileGap": "26px"
    },
    "Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Image": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "aspectRatio": "4/3",
      "mobileAspectRatio": "16/10"
    },
    "Image Caption": {
      "width": "100%",
      "height": "auto",
      "objectFit": "cover",
      "fontSize": "14px",
      "lineHeight": "1.65",
      "color": "#4b4e4d",
      "margin": "12px 0 0"
    }
  },
  "places": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "600",
      "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
      "gap": "20px clamp(36px,5vw,75px)",
      "mobileGap": "12px"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Place 1 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 1 Number": {
      "color": "#92784e"
    },
    "Place 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 1 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 1 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 1 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 2 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 2 Number": {
      "color": "#92784e"
    },
    "Place 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 2 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 2 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 2 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 3 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 3 Number": {
      "color": "#92784e"
    },
    "Place 3 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 3 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 3 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 3 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Place 4 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "25px 0 30px",
      "gap": "16px",
      "mobileGap": "14px"
    },
    "Place 4 Number": {
      "color": "#92784e"
    },
    "Place 4 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(24px,2.2vw,29px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "0",
      "maxWidth": "30ch"
    },
    "Place 4 Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 4 Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Place 4 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "13px",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "themes": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Culture Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Culture Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Culture Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Culture Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Culture Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Culture Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Saveurs Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Saveurs Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Saveurs Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Saveurs Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Saveurs Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Saveurs Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Fêtes Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "1",
      "mobileColumns": "1",
      "gridTemplateColumns": "minmax(0,.8fr) minmax(0,1.2fr)",
      "gap": "clamp(30px,6vw,90px)",
      "mobileGap": "26px",
      "mobileBreakpoint": "800"
    },
    "Fêtes Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Fêtes Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Fêtes Paragraph 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Fêtes Paragraph 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Fêtes Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "preparation": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "700",
      "gridTemplateColumns": "1fr 1fr",
      "gap": "clamp(30px,5vw,74px)"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Article 1 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "12px 0 0"
    },
    "Article 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "25px",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "16px 0"
    },
    "Article 1 Desc 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 1 Desc 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 1 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Article 2 Card": {
      "borderTop": "1px solid #c7ac7877",
      "padding": "12px 0 0"
    },
    "Article 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "25px",
      "mobileFontSize": "30px",
      "lineHeight": "1.35",
      "color": "#202222",
      "margin": "16px 0"
    },
    "Article 2 Desc 1": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 2 Desc 2": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Article 2 Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    }
  },
  "questions": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "calc(100% - clamp(24px,7vw,100px)*2)",
      "maxWidth": "1240px",
      "padding": "64px 0",
      "mobilePadding": "44px 0",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(30px,3.4vw,46px)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Question 1 Card": {},
    "Question 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "30px",
      "mobileFontSize": "30px",
      "lineHeight": "1.4",
      "color": "#202222",
      "margin": "0"
    },
    "Question 1 Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    },
    "Question 2 Card": {},
    "Question 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "30px",
      "mobileFontSize": "30px",
      "lineHeight": "1.4",
      "color": "#202222",
      "margin": "0"
    },
    "Question 2 Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left"
    }
  },
  "more": {
    "Section": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "50px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "40px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#c7ac78"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(1.85rem,3vw,2.8rem)",
      "mobileFontSize": "30px",
      "lineHeight": "1.25",
      "color": "#ffffff",
      "margin": "0 0 30px"
    },
    "Top Links": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none",
      "display": "flex",
      "flexWrap": "wrap",
      "gap": "20px 40px",
      "mobileGap": "18px 25px"
    },
    "Link 1": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Link 2": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Link 3": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Description (References)": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "14px",
      "mobileFontSize": "16px",
      "lineHeight": "1.8",
      "textAlign": "left",
      "maxWidth": "850px",
      "margin": "32px 0 14px"
    },
    "Sources Links": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "18px 0 0",
      "color": "#202222",
      "textTransform": "none",
      "display": "grid",
      "columns": "2",
      "tabletColumns": "2",
      "mobileColumns": "1",
      "mobileBreakpoint": "700",
      "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
      "gap": "12px 36px",
      "margin": "0",
      "maxWidth": "900px"
    },
    "Source 1": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 2": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 3": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 4": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    },
    "Source 5": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "12px",
      "letterSpacing": ".04em",
      "lineHeight": "1.7",
      "padding": "0 0 9px",
      "color": "#c7ac78",
      "textTransform": "none"
    }
  },
  "cta": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "45px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "32px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".75rem",
      "lineHeight": "1.7",
      "letterSpacing": ".13em",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#92784e"
    },
    "Section Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "43px",
      "mobileFontSize": "35px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0 0 30px"
    },
    "Description": {
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "16px",
      "mobileFontSize": "16px",
      "lineHeight": "1.8",
      "textAlign": "left",
      "margin": "18px 0 25px"
    },
    "Button": {
      "backgroundColor": "#202222",
      "color": "#ffffff",
      "fontSize": "14px",
      "padding": "15px 27px",
      "hoverBoxShadow": "0 7px 20px #7a582c24"
    }
  },
  "why": {
    "Section": {
      "backgroundColor": "#ffffff",
      "color": "#4b4e4d",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "17px",
      "mobileFontSize": "16px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "width": "auto",
      "maxWidth": "none",
      "padding": "38px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "mobilePadding": "28px max(clamp(24px,7vw,100px),calc((100vw - 1240px)/2))",
      "margin": "0 auto",
      "columns": "4",
      "tabletColumns": "2",
      "mobileColumns": "2",
      "mobileBreakpoint": "700",
      "gap": "22px",
      "mobileGap": "0",
      "tabletBreakpoint": "1000",
      "compactColumns": "2",
      "compactBreakpoint": "430",
      "gridTemplateColumns": "repeat(4,minmax(0,1fr))"
    },
    "Section Eyebrow": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": "11px",
      "lineHeight": "1.7",
      "letterSpacing": "2px",
      "textTransform": "uppercase",
      "fontWeight": "500",
      "color": "#817153",
      "margin": "0 0 12px"
    },
    "Title Start": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(2rem,3vw,2.8rem)",
      "mobileFontSize": "28px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0"
    },
    "Title Italic": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "clamp(2rem,3vw,2.8rem)",
      "mobileFontSize": "28px",
      "lineHeight": "1.16",
      "color": "#202222",
      "margin": "0",
      "fontStyle": "italic"
    },
    "Top Link": {
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".8125rem",
      "letterSpacing": ".04em",
      "lineHeight": "1.6",
      "padding": "0 0 9px",
      "color": "#202222",
      "textTransform": "none"
    },
    "Box 1 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 1 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 1 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 1 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 2 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 2 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 2 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 2 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 3 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 3 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 3 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 3 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    },
    "Box 4 Card": {
      "backgroundColor": "#303637",
      "color": "#ffffff",
      "borderColor": "#dedede",
      "borderWidth": "1px",
      "borderStyle": "solid",
      "padding": "25px 22px 28px",
      "mobilePadding": "20px 10px",
      "borderRadius": "18px",
      "textAlign": "center"
    },
    "Box 4 Icon/Image": {
      "width": "120px",
      "height": "110px",
      "objectFit": "cover",
      "mobileWidth": "48px",
      "mobileHeight": "44px",
      "backgroundSize": "contain",
      "backgroundPosition": "center",
      "borderRadius": "0",
      "margin": "0 auto"
    },
    "Box 4 Title": {
      "fontFamily": "'Playfair Display', serif",
      "fontWeight": "400",
      "fontSize": "1.3rem",
      "mobileFontSize": "18px",
      "lineHeight": "1.35",
      "color": "#ffffff",
      "margin": "17px 0 18px"
    },
    "Box 4 Description": {
      "color": "#ffffff",
      "fontFamily": "'DM Sans', sans-serif",
      "fontSize": ".9375rem",
      "mobileFontSize": "13px",
      "lineHeight": "1.85",
      "textAlign": "left",
      "margin": "0"
    }
  }
};

const UTTAR_PRADESH_THEME_DEFAULTS = UTTARAKHAND_THEME_DEFAULTS;
const BIHAR_THEME_DEFAULTS = UTTARAKHAND_THEME_DEFAULTS;

function getRegionThemeDefaults(region) {
  if (region === 'haryana') {
    return HARYANA_THEME_DEFAULTS;
  }
  if (region === 'punjab') {
    return PUNJAB_THEME_DEFAULTS;
  }
  if (region === 'himachal-pradesh') {
    return HIMACHAL_PRADESH_THEME_DEFAULTS;
  }
  if (region === 'uttarakhand') {
    return UTTARAKHAND_THEME_DEFAULTS;
  }
  if (region === 'uttar-pradesh') {
    return UTTAR_PRADESH_THEME_DEFAULTS;
  }
  if (region === 'bihar') {
    return BIHAR_THEME_DEFAULTS;
  }
  return RAJASTHAN_THEME_DEFAULTS;
}

const THEME_FIELDS = [
  ['display', 'Display', 'text'],
  ['gridTemplateColumns', 'Grid template columns', 'text'],
  ['mobileBreakpoint', 'Mobile breakpoint', 'number'],
  ['tabletBreakpoint', 'Tablet breakpoint', 'number'],
  ['compactBreakpoint', 'Compact breakpoint', 'number'],
  ['compactColumns', 'Compact columns', 'number'],
  ['mobileGap', 'Mobile gap', 'text'],
  ['mobileHeight', 'Mobile height', 'text'],
  ['mobileMinHeight', 'Mobile min height', 'text'],
  ['mobileMaxHeight', 'Mobile max height', 'text'],
  ['maxHeight', 'Max height', 'text'],
  ['mobileMargin', 'Mobile margin', 'text'],
  ['mobileWidth', 'Mobile width', 'text'],
  ['aspectRatio', 'Aspect ratio', 'text'],
  ['mobileAspectRatio', 'Mobile aspect ratio', 'text'],
  ['borderTop', 'Border top', 'text'],
  ['overlayBackground', 'Overlay background', 'text'],
  ['position', 'Position', 'text'],
  ['bottom', 'Bottom', 'text'],
  ['left', 'Left', 'text'],
  ['right', 'Right', 'text'],
  ['flexWrap', 'Flex wrap', 'text'],
  ['justifyContent', 'Justify content', 'text'],
  ['hoverBoxShadow', 'Hover box shadow', 'text'],
  ['backgroundColor', 'Background colour', 'color'],
  ['color', 'Text colour', 'color'],
  ['borderColor', 'Border colour', 'color'],
  ['hoverColor', 'Hover text colour', 'color'],
  ['hoverBackgroundColor', 'Hover background colour', 'color'],
  ['overlayColor', 'Overlay colour', 'color'],
  ['overlayOpacity', 'Overlay opacity (0–1)', 'number'],
  ['fontFamily', 'Font family', 'text'],
  ['fontSize', 'Font size', 'text'],
  ['mobileFontSize', 'Mobile font size', 'text'],
  ['fontWeight', 'Font weight', 'text'],
  ['fontStyle', 'Font style', ['inherit', 'normal', 'italic']],
  ['lineHeight', 'Line height', 'text'],
  ['letterSpacing', 'Letter spacing', 'text'],
  ['textTransform', 'Text transform', ['inherit', 'none', 'uppercase', 'lowercase', 'capitalize']],
  ['textAlign', 'Text alignment', ['inherit', 'left', 'center', 'right']],
  ['columns', 'Desktop columns', 'number'],
  ['tabletColumns', 'Tablet columns', 'number'],
  ['mobileColumns', 'Mobile columns', 'number'],
  ['gap', 'Column / row gap', 'text'],
  ['padding', 'Padding', 'text'],
  ['mobilePadding', 'Mobile padding', 'text'],
  ['margin', 'Margin', 'text'],
  ['width', 'Width', 'text'],
  ['maxWidth', 'Maximum width', 'text'],
  ['height', 'Height', 'text'],
  ['minHeight', 'Minimum height', 'text'],
  ['borderWidth', 'Border width', 'text'],
  ['borderStyle', 'Border style', ['inherit', 'none', 'solid', 'dashed', 'dotted']],
  ['borderRadius', 'Corner radius', 'text'],
  ['boxShadow', 'Shadow', 'text'],
  ['objectFit', 'Image fit', ['inherit', 'cover', 'contain', 'fill']],
  ['objectPosition', 'Image position', 'text'],
  ['backgroundSize', 'Background size', 'text'],
  ['backgroundPosition', 'Background position', 'text'],
  ['backgroundImage', 'Background image URL', 'text'],
  ['opacity', 'Opacity (0–1)', 'number']
];

function RegionThemePanel({ section, title, value, onChange, onSave, busy, region }) {
  const [selected, setSelected] = useState('Section');
  const groups = ['Section', ...REGION_THEME_GROUPS[section]];
  const overrides = value[selected] || {};
  const currentDefaults = getRegionThemeDefaults(region);
  const current = { ...(currentDefaults[section]?.[selected] || REGION_THEME_DEFAULTS[section]?.[selected] || {}), ...overrides };
  return (
    <div className="border-t pt-6 mt-6 space-y-4">
      <h4 className="text-lg font-semibold text-gray-800">{title} Theme & Styling</h4>
      <p className="text-sm text-gray-500">Frontend defaults from style.css and signature.css are shown below. Saved settings override these defaults. Clear a value to inherit. Sizes accept CSS values such as 24px, 2rem or 100%. Column counts describe the content grid; navigation and Top Links use flex wrapping.</p>
      <label className="block text-sm font-medium text-gray-700">
        Element
        <select value={selected} onChange={e => setSelected(e.target.value)} className="mt-1 w-full px-4 py-2 border rounded-lg">
          {groups.map(group => <option key={group} value={group}>{group}</option>)}
        </select>
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {THEME_FIELDS.map(([key, label, type]) => (
          <label key={key} className="block text-sm font-medium text-gray-700">
            {label}
            {Array.isArray(type) ? (
              <select value={current[key] || 'inherit'} onChange={e => onChange({ ...value, [selected]: { ...overrides, [key]: e.target.value === 'inherit' ? '' : e.target.value } })} className="mt-1 w-full px-4 py-2 border rounded-lg">
                {type.map(option => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : type === 'color' ? (
              <div className="flex gap-2 mt-1">
                <input type="color" aria-label={`${label} picker`} value={/^#[0-9a-f]{6}$/i.test(current[key] || '') ? current[key] : '#000000'} onChange={e => onChange({ ...value, [selected]: { ...overrides, [key]: e.target.value } })} className="h-10 w-12 border rounded" />
                <input type="text" value={current[key] || ''} placeholder="inherit / #hex / transparent" onChange={e => onChange({ ...value, [selected]: { ...overrides, [key]: e.target.value } })} className="min-w-0 flex-1 px-3 py-2 border rounded-lg" />
              </div>
            ) : (
              <input type={type} step={key.includes('Opacity') || key === 'opacity' ? '0.05' : '1'} min={type === 'number' ? '0' : undefined} max={key.includes('Opacity') || key === 'opacity' ? '1' : undefined} value={current[key] ?? ''} placeholder="Use existing style" onChange={e => onChange({ ...value, [selected]: { ...overrides, [key]: e.target.value } })} className="mt-1 w-full px-4 py-2 border rounded-lg" />
            )}
          </label>
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        <button type="button" disabled={busy} onClick={onSave} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg disabled:opacity-50">{busy ? 'Saving...' : `Save ${title} Theme`}</button>
        <button type="button" disabled={busy} onClick={() => onChange({})} className="px-6 py-3 border rounded-lg font-semibold disabled:opacity-50">Reset {title} Theme</button>
      </div>
      <p className="text-xs text-gray-500">Reset removes custom overrides and displays the original frontend defaults. Save the theme to persist the reset. Theme changes apply to the website only if the frontend reads these settings.</p>
    </div>
  );
}

const HARYANA_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Kurukshetra, les récits de la Bhagavad-Gita',
    description1: 'Kurukshetra est associé aux traditions du Mahabharata et de la Bhagavad-Gita. Les bassins sacrés, les lieux de culte et les espaces d’interprétation offrent plusieurs entrées vers ces récits. La découverte permet de comprendre un paysage de pèlerinage et la place qu’il occupe dans la culture de la région.',
    description2: 'Une visite accompagnée est utile pour distinguer les récits traditionnels, les lieux actuels et leur histoire. Choisissez cette étape pour son intérêt culturel, en lui laissant un temps d’explication suffisant.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/haryana/kurukshetra'
  },
  {
    place_number: '02',
    place_name: 'Gurugram, un autre visage de l’Haryana',
    description1: 'Gurugram, anciennement Gurgaon, présente un paysage urbain marqué par les entreprises et les transformations contemporaines. Ses alentours conservent aussi des traces plus anciennes, notamment vers Sohna et Farrukhnagar. Cette étape offre un contraste avec les lieux de pèlerinage et les paysages ruraux de l’Haryana.',
    description2: 'Elle convient davantage à un intérêt pour la ville contemporaine qu’à une recherche de grands monuments. Nous précisons le sujet de la visite afin qu’elle apporte quelque chose de concret au parcours.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/haryana/gurugram'
  },
  {
    place_number: '03',
    place_name: 'Brahma Sarovar, un paysage de pèlerinage',
    description1: 'Brahma Sarovar est un grand bassin sacré de Kurukshetra, lié aux récits religieux et aux pratiques des pèlerins. Ses rives et les lieux qui l’entourent permettent d’observer les relations entre l’eau, le culte et l’espace urbain. La découverte complète une présentation de la Bhagavad-Gita et du Mahabharata.',
    description2: 'Prenez le temps de comprendre les usages avant de photographier les pratiques. Une promenade accompagnée permet de regarder le lieu avec attention et de poser des questions sans interrompre les fidèles.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/haryana/kurukshetra/brahma-sarovar'
  },
  {
    place_number: '04',
    place_name: 'Le Heritage Transport Museum',
    description1: 'Le Heritage Transport Museum présente l’évolution des moyens de transport en Inde, à travers véhicules, objets et représentations. Les collections donnent un sujet de visite différent des lieux de pèlerinage et de la ville contemporaine. Elles permettent de parler des déplacements, de la technique et des changements dans la vie quotidienne.',
    description2: 'Cette étape convient aux voyageurs curieux d’histoire matérielle. Choisissez quelques ensembles à approfondir et prévoyez le trajet depuis votre lieu de séjour, plutôt qu’une visite ajoutée à la dernière minute.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/haryana/gurugram/heritage-transport-museum'
  }
];

const RAJASTHAN_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Jaipur, une capitale organisée',
    description1: 'Jaipur fut fondée par Jai Singh II au XVIIIe siècle. Le plan de la ville, les marchés et les monuments donnent une lecture de l’organisation d’une capitale rajpute. Le City Palace, le Hawa Mahal et les ensembles voisins constituent des portes d’entrée différentes vers son histoire et ses usages.',
    description2: 'Répartissez le programme entre architecture et vie urbaine. Une promenade dans un secteur choisi apporte des détails qui échappent à une journée consacrée uniquement aux grands monuments.',
    link_text: 'Repères sur Incredible India',
    link_url: '#'
  },
  {
    place_number: '02',
    place_name: 'Jodhpur, autour de Mehrangarh',
    description1: 'Jodhpur s’est développée autour de l’histoire des Rathore et du Marwar. Mehrangarh domine la ville et donne un repère majeur pour comprendre les collections, l’architecture et les paysages. Les quartiers anciens et les marchés offrent ensuite une approche plus proche des activités et des usages quotidiens.',
    description2: 'Associez la lecture du fort à une promenade dans la ville. Prévoyez des pauses et un temps suffisant pour les collections, afin de ne pas réduire cette étape à un simple panorama.',
    link_text: 'Repères sur Incredible India',
    link_url: '#'
  },
  {
    place_number: '03',
    place_name: 'Udaipur, les lacs et la mémoire du Mewar',
    description1: "Udaipur associe l'histoire du Mewar aux paysages des Aravalli et de ses lacs. Le City Palace et le lac Pichola offrent deux lectures complémentaires : patrimoine architectural et géographie urbaine. Les rues, les lieux de culte et les espaces de création permettent d'élargir la découverte au-delà des vues les plus connues.",
    description2: 'Une étape plus lente laisse la possibilité de marcher et de revenir vers les lieux appréciés. Nous choisissons les visites et les pauses selon votre curiosité, sans imposer une activité à chaque heure.',
    link_text: 'Repères sur Incredible India',
    link_url: '#'
  },
  {
    place_number: '04',
    place_name: 'Jaisalmer, la ville et les paysages du Thar',
    description1: "Jaisalmer associe un fort habité, des demeures sculptées et des lieux religieux à son histoire dans les échanges du désert. Le grès donne une unité visuelle aux monuments et aux quartiers. Les excursions vers le Thar offrent une autre expérience, qui ne se confond pas avec la découverte de la ville.",
    description2: "Prévoyez des temps distincts pour l'architecture et les paysages. Nous choisissons les sorties selon vos envies, avec un accueil et un programme précis plutôt qu'une activité de désert ajoutée sans contexte.",
    link_text: 'Repères sur Incredible India',
    link_url: '#'
  }
];

const PUNJAB_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Amritsar et le Temple d’Or',
    description1: 'Amritsar constitue une grande porte d’entrée vers la tradition sikh. Le Temple d’Or et le repas communautaire du langar permettent de comprendre des pratiques d’accueil et de partage. Jallianwala Bagh apporte une autre lecture, liée à la période coloniale et à la mémoire de l’indépendance.',
    description2: 'Gardez des temps distincts pour ces lieux. Les indications sur la tenue, les gestes et la circulation permettent une visite attentive, tandis que le lieu de mémoire appelle un rythme de découverte plus recueilli.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/punjab/amritsar'
  },
  {
    place_number: '02',
    place_name: 'Patiala, l’héritage d’une cour princière',
    description1: 'Patiala conserve un patrimoine lié à son histoire de cité princière. Palais, fort et espaces urbains permettent d’observer des influences rajputes, mogholes et punjabies. La découverte apporte un contraste intéressant avec Amritsar, en donnant davantage de place à l’architecture et à l’histoire d’une ancienne cour.',
    description2: 'Choisissez les ensembles accessibles et laissez du temps aux explications. Une promenade dans la ville complète les visites monumentales et permet de relier le patrimoine à ses usages actuels.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/punjab/patiala'
  },
  {
    place_number: '03',
    place_name: 'Kapurthala, des influences architecturales croisées',
    description1: 'Kapurthala permet d’aborder une autre histoire princière du Punjab. Le palais Jagatjit et les autres monuments de la ville montrent des influences architecturales variées. Les bâtiments offrent une lecture des goûts, des échanges et des représentations du pouvoir, à compléter par le contexte de leur construction.',
    description2: 'Cette étape intéresse particulièrement les voyageurs curieux d’architecture. Nous vérifions les conditions de visite et privilégions une lecture cohérente, plutôt qu’une succession de façades regardées sans explication.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/punjab/kapurthala'
  },
  {
    place_number: '04',
    place_name: 'Pathankot, une porte vers les piémonts',
    description1: 'Pathankot se situe dans un paysage de transition vers les reliefs voisins. Les forts, les lieux religieux et les espaces de vallée offrent plusieurs pistes de visite. Cette étape permet de compléter un parcours au Punjab ou de préparer une suite vers les régions de montagne, avec des liaisons à étudier précisément.',
    description2: 'Définissez le rôle de l’étape avant d’ajouter les visites. Une nuit de transition peut rester agréable et culturelle, à condition de conserver du temps pour le lieu plutôt que pour les routes seulement.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/punjab/pathankot'
  }
];

const HIMACHAL_PRADESH_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Shimla, la mémoire d’une capitale d’été',
    description1: 'Shimla conserve des bâtiments de son rôle de capitale d’été sous la domination britannique. Les promenades autour du Ridge et du Mall permettent d’observer l’architecture et le relief de la ville. Les théâtres, les lieux de mémoire et les sanctuaires ouvrent plusieurs lectures de cette étape de montagne.',
    description2: 'Prévoyez une découverte à pied adaptée aux pentes et à votre rythme. Une sélection de lieux accompagnée d’explications apporte davantage qu’une journée passée à multiplier les transferts entre points de vue.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla'
  },
  {
    place_number: '02',
    place_name: 'Dharamshala et McLeod Ganj',
    description1: 'Dharamshala comprend une ville basse et un secteur plus élevé autour de McLeod Ganj. La présence de la communauté tibétaine et les lieux bouddhiques donnent un fil culturel important. Les paysages du Dhauladhar complètent l’étape, avec des promenades dont la durée dépend du terrain.',
    description2: 'Séparez le temps consacré aux traditions tibétaines de celui des excursions. Une journée culturelle peut rester calme ; une marche dans les environs demande sa propre préparation et un choix de difficulté adapté.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/dharamshala'
  },
  {
    place_number: '03',
    place_name: 'Manali, dans la vallée de Kullu',
    description1: 'Manali associe paysages de vallée, forêts et montagnes. Le temple de Hadimba Devi offre un repère culturel au milieu des arbres, tandis que les quartiers et les promenades donnent d’autres ambiances. La région permet de choisir entre une étape de séjour et un programme plus orienté vers la marche.',
    description2: 'Évitez de traiter toutes les excursions comme de courts déplacements. Nous adaptons la durée aux routes et aux activités choisies, en conservant des plages libres pour profiter de la vallée.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/manali'
  },
  {
    place_number: '04',
    place_name: 'Chamba, temples et mémoire d’une vallée',
    description1: 'Chamba conserve un patrimoine de temples et de traditions lié à l’histoire de sa vallée. Les ensembles religieux, les inscriptions et les créations artistiques permettent d’aborder une autre facette de l’Himachal. Cette étape complète Shimla, Dharamshala et Manali avec un regard davantage tourné vers les héritages locaux.',
    description2: 'Une visite commentée donne des repères sur les monuments et leur contexte. Prévoyez aussi un temps de promenade dans la ville, afin de relier le patrimoine à la vie actuelle.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/chamba'
  }
];

const UTTARAKHAND_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Rishikesh, le Gange et les ashrams',
    description1: 'Rishikesh se situe au pied de l’Himalaya, sur les rives du Gange. Les ashrams et les pratiques de yoga constituent un fil important de découverte, à distinguer des activités de plein air. Le séjour peut privilégier la vie spirituelle, les promenades ou une activité précise, selon les conditions et vos attentes.',
    description2: 'Choisissez le sens de l’étape avant les activités. Une séance, une visite expliquée et une marche calme peuvent former une journée cohérente sans devoir ajouter une excursion sportive.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh'
  },
  {
    place_number: '02',
    place_name: 'Haridwar et les traditions du fleuve',
    description1: 'Haridwar est un grand lieu de pèlerinage au bord du Gange. Har ki Pauri donne un repère central pour comprendre les pratiques et les récits liés au fleuve. La ville possède un rythme qui varie selon les cérémonies et les rassemblements, avec des moments d’affluence à intégrer au programme.',
    description2: 'Une découverte accompagnée permet de trouver sa place sans interrompre les pratiques. Prévoyez des explications et du temps, en suivant les indications locales pour l’observation et la photographie.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/haridwar'
  },
  {
    place_number: '03',
    place_name: 'Almora, une entrée vers le Kumaon',
    description1: 'Almora offre une autre ambiance, autour de ses rues, de ses maisons et des paysages de collines du Kumaon. La ville se prête à une découverte plus lente, où les promenades et les vues alternent avec des échanges. Cette étape complète les grandes villes de pèlerinage sans chercher à reproduire leur expérience.',
    description2: 'Laissez une place aux quartiers et aux environs choisis. Le rythme de séjour peut rester simple, avec une promenade accompagnée et du temps libre pour revenir vers les lieux appréciés.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/almora'
  },
  {
    place_number: '04',
    place_name: 'Mussoorie, les reliefs et la mémoire d’une station',
    description1: 'Mussoorie conserve des traces de son histoire de station de montagne, avec des quartiers, des promenades et des points de vue. Les paysages des environs donnent un rythme différent de celui des grandes villes de pèlerinage. L’étape peut privilégier la marche tranquille, le patrimoine ou un séjour plus libre.',
    description2: 'Un programme ciblé permet de profiter de l’ambiance sans multiplier les excursions. Nous adaptons les sorties aux pentes, à la circulation et à votre envie de garder du temps sur place.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/mussoorie'
  }
];

const UTTAR_PRADESH_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Agra et le Taj Mahal',
    description1: 'Le Taj Mahal est un mausolée de marbre commandé par Shah Jahan en mémoire de Mumtaz Mahal. Inscrit au patrimoine mondial de l’UNESCO, il permet de lire les jardins, la composition architecturale et le travail décoratif. Cette visite prend davantage de sens lorsqu’elle est replacée dans l’histoire de la cour moghole.',
    description2: 'Prévoyez une étape qui laisse du temps aux explications et aux détails. Les conditions d’entrée et les horaires sont vérifiés lors de la préparation ; une visite calme vaut mieux qu’un arrêt précipité.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/agra/taj-mahal'
  },
  {
    place_number: '02',
    place_name: 'Varanasi, le Gange et la vie des quartiers',
    description1: 'Varanasi, aussi appelée Kashi ou Banaras, réunit traditions religieuses, musique, artisanat et vie quotidienne. Les ghats du Gange et les ruelles donnent des lectures complémentaires de la ville. Les pratiques observées doivent être expliquées avec attention : le fleuve accueille des moments personnels et religieux qui demandent de la discrétion.',
    description2: 'Une promenade au rythme lent permet de mieux regarder et de poser des questions. Nous distinguons les temps de découverte et les espaces où il convient de rester en retrait.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi'
  },
  {
    place_number: '03',
    place_name: 'Lucknow, la culture d’Awadh',
    description1: 'Lucknow conserve un patrimoine lié aux nawabs d’Awadh. Le Bara Imambara, le Rumi Darwaza et d’autres lieux de mémoire donnent des repères architecturaux et historiques. La broderie, les quartiers et la cuisine offrent d’autres entrées vers cette culture urbaine, qui mérite plus qu’un passage entre deux grandes étapes.',
    description2: 'Associez une visite patrimoniale à une rencontre ou à une dégustation. Ce rythme permet de relier les bâtiments à des pratiques encore vivantes et de donner au séjour une dimension personnelle.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/lucknow'
  },
  {
    place_number: '04',
    place_name: 'Mathura et Vrindavan, les traditions de Krishna',
    description1: 'Mathura, sur la Yamuna, et Vrindavan sont étroitement associées aux récits et aux traditions de Krishna. Les temples et les rues permettent d’observer une vie de pèlerinage active. Les fêtes peuvent modifier fortement l’ambiance et l’affluence ; elles doivent être choisies comme une expérience à préparer.',
    description2: 'Une explication des récits aide à comprendre les lieux visités. Nous adaptons le parcours aux règles d’accès et à la fréquentation, en gardant du temps pour les déplacements entre les deux villes.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/mathura'
  }
];

const BIHAR_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Patna, de Pataliputra à la ville actuelle',
    description1: 'Patna occupe un territoire associé à l’ancienne Pataliputra, capitale importante de l’Inde ancienne. La ville actuelle juxtapose quartiers, bâtiments de l’époque coloniale et lieux de mémoire. Les musées et les promenades permettent de relier les grandes périodes historiques à des objets et à des espaces concrets.',
    description2: 'Cette étape est particulièrement utile en début de parcours culturel. Choisissez quelques collections et un quartier à explorer, afin de conserver du temps pour les explications et les échanges.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/bihar/patna'
  },
  {
    place_number: '02',
    place_name: 'Bodh Gaya et le temple de la Mahabodhi',
    description1: 'Le complexe de la Mahabodhi est lié au lieu où la tradition bouddhique situe l’Éveil du Bouddha. Son temple et les espaces qui l’entourent constituent un patrimoine inscrit à l’UNESCO et un lieu de pèlerinage actif. Les visiteurs peuvent y observer des pratiques issues de plusieurs traditions bouddhiques.',
    description2: 'Le sens de l’étape réside autant dans le contexte que dans l’architecture. Prévoyez une découverte calme, avec des explications sur les lieux et une attention aux personnes venues pratiquer.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/bihar/gaya/mahabodhi-temple'
  },
  {
    place_number: '03',
    place_name: 'Gaya, les traditions de la Phalgu',
    description1: 'Gaya se découvre autour de la Phalgu et de lieux de pèlerinage hindous. Le temple de Vishnupad constitue un repère important, tandis que les quartiers et les pratiques donnent une autre lecture de la ville. Cette étape complète Bodh Gaya, sans confondre les traditions et les fonctions de ces deux lieux.',
    description2: 'Une présentation des usages aide à comprendre les gestes observés. Nous précisons les espaces accessibles et gardons une approche attentive aux personnes venues accomplir des pratiques religieuses.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/bihar/gaya'
  },
  {
    place_number: '04',
    place_name: 'Arrah, patrimoine et mémoire',
    description1: 'Arrah offre une autre entrée vers l’histoire du Bihar, entre monuments, temples et mémoire de la résistance à la domination britannique. La ville permet d’aborder des récits différents de ceux de Patna et des grands lieux bouddhiques. Les sites se choisissent selon le thème souhaité et les possibilités de visite.',
    description2: 'Consacrez du temps au contexte et à quelques lieux identifiés. Une étape bien expliquée apporte davantage qu’une succession de monuments dont les liens avec l’histoire restent obscurs.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/bihar/arrah'
  }
];

const JHARKHAND_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Ranchi et ses paysages de cascades',
    description1: 'Ranchi constitue un point de départ vers les reliefs et les cascades du plateau. Hundru fait partie des sites évoqués autour de la ville ; les autres sorties doivent être choisies selon les conditions et le parcours. La capitale donne aussi une lecture urbaine qui complète les paysages naturels.',
    description2: 'Choisissez quelques sites plutôt qu’une liste de chutes à enchaîner. Les accès, les marches et les conditions près de l’eau demandent une préparation spécifique pour chaque excursion.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/jharkhand/ranchi'
  },
  {
    place_number: '02',
    place_name: 'Deoghar et le sanctuaire de Baidyanath',
    description1: 'Deoghar est un lieu majeur de pèlerinage autour de Baba Baidyanath Dham, consacré à Shiva. La découverte permet de comprendre les pratiques et les récits associés au sanctuaire. La présence des fidèles fait partie de l’expérience et demande une visite attentive aux règles et au fonctionnement des lieux.',
    description2: 'Prévoyez une explication avant d’entrer dans le rythme du pèlerinage. Nous vérifions les possibilités de visite et l’affluence, afin de définir un programme réaliste plutôt qu’un arrêt chronométré.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/jharkhand/deoghar'
  },
  {
    place_number: '03',
    place_name: 'Jamshedpur, histoire industrielle et espaces verts',
    description1: 'Jamshedpur est étroitement liée à l’histoire de Tata et au développement de la sidérurgie. Son organisation urbaine et ses espaces verts offrent une autre perspective sur le Jharkhand. Cette ville permet d’aborder les transformations économiques et sociales, en complément des patrimoines religieux et des paysages forestiers.',
    description2: 'Un parcours sur ce thème doit identifier les lieux réellement accessibles. La présence d’un site industriel ne signifie pas que son intérieur se visite ; nous organisons la découverte autour des possibilités confirmées.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/jharkhand/jamshedpur'
  },
  {
    place_number: '04',
    place_name: 'Dassam, les cascades de la Kanchi',
    description1: 'Près de Ranchi, les chutes de Dassam se forment sur la rivière Kanchi, dans un paysage de roche et de végétation. L’étape permet de comprendre un autre milieu naturel du plateau. Les vues et les accès varient avec les conditions ; il faut préparer la découverte selon les possibilités du moment.',
    description2: 'Une sortie de paysage demande du temps et un parcours adapté. Nous privilégions les points d’observation accessibles et suivons les indications locales, sans présenter l’approche de l’eau comme une activité systématique.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/jharkhand/ranchi/dassam-falls'
  }
];

const WEST_BENGAL_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Kolkata, patrimoine et création',
    description1: 'Kolkata associe bâtiments historiques, quartiers habités, marchés et vie culturelle sur les rives de la Hooghly. La découverte peut s’attacher à l’architecture, aux livres, à la création ou aux habitudes culinaires. La ville demande un choix de secteurs et de thèmes, plutôt qu’une liste exhaustive de monuments à traverser.',
    description2: 'Une promenade accompagnée rend les détails plus lisibles. Nous organisons les journées autour des distances et de vos intérêts, en conservant des pauses qui permettent de profiter de l’atmosphère.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/west-bengal/kolkata'
  },
  {
    place_number: '02',
    place_name: 'Darjeeling, le thé et le chemin de fer',
    description1: 'Darjeeling associe paysages de plantations, patrimoine ferroviaire et traditions des collines. Le chemin de fer himalayen donne un fil historique, tandis que les domaines de thé permettent d’aborder un travail et des saveurs. Les vues sur le Kangchenjunga dépendent des conditions de visibilité et ne peuvent pas être promises.',
    description2: 'Prévoyez plusieurs temps de découverte et confirmez les activités souhaitées. Une visite de plantation, une promenade et un trajet ferroviaire demandent chacun une organisation précise et un rythme adapté.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/west-bengal/darjeeling'
  },
  {
    place_number: '03',
    place_name: 'Kalimpong, les cultures des collines',
    description1: 'Kalimpong offre une étape de collines où les traditions et les échanges donnent plusieurs pistes culturelles. Les lieux religieux, les quartiers et les jardins permettent une découverte qui complète Darjeeling. Les paysages de la Teesta et les routes de montagne font aussi partie de l’expérience du voyage.',
    description2: 'Une étape calme laisse du temps aux promenades et aux explications. Nous choisissons les visites selon votre curiosité, sans multiplier les excursions si vous souhaitez surtout profiter du lieu.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/west-bengal/kalimpong'
  },
  {
    place_number: '04',
    place_name: 'Le Victoria Memorial, architecture et collections',
    description1: 'Le Victoria Memorial, à Kolkata, permet d’aborder un monument de la période coloniale et ses collections. Les galeries et les jardins donnent des temps de visite différents, au sein d’un ensemble lié à l’histoire de la ville. Une lecture du contexte aide à comprendre ce que le bâtiment représente.',
    description2: 'Choisissez des collections à approfondir plutôt qu’un passage rapide dans toutes les salles. Cette visite se combine avec une promenade urbaine, en gardant une pause entre deux expériences culturelles.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/west-bengal/kolkata/victoria-memorial'
  }
];

const ODISHA_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Bhubaneswar, architecture et vie religieuse',
    description1: 'Bhubaneswar offre une première lecture de l’architecture religieuse de l’Odisha. Ses temples permettent d’observer les formes, les sculptures et les relations entre monuments et quartiers. La ville contemporaine donne un contexte à ces patrimoines, dont certains restent des lieux de culte avec des règles de visite particulières.',
    description2: 'Une sélection de monuments et une promenade accompagnée permettent de comprendre les différences. Les possibilités d’accès doivent être précisées pour chaque lieu, sans supposer que tous les espaces sont ouverts aux visiteurs.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/odisha/bhubaneswar'
  },
  {
    place_number: '02',
    place_name: 'Puri, pèlerinage et littoral',
    description1: 'Puri est un grand centre de pèlerinage autour de Jagannath. La vie religieuse, les rues et le littoral composent plusieurs ambiances qui se complètent. Le voyage permet d’observer les relations entre traditions et ville actuelle, tout en tenant compte des conditions d’accès spécifiques aux sanctuaires.',
    description2: 'Nous préparons une découverte adaptée aux espaces accessibles. Une promenade et des explications peuvent être riches même lorsque certaines parties d’un lieu de culte ne sont pas ouvertes à tous.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/odisha/puri'
  },
  {
    place_number: '03',
    place_name: 'Udayagiri et Khandagiri, les grottes jaïnes',
    description1: 'Près de Bhubaneswar, les grottes d’Udayagiri et de Khandagiri permettent d’aborder un patrimoine lié à la tradition jaïne. Les espaces creusés et les sculptures donnent des sujets de lecture sur les usages anciens et les représentations. Cette étape complète utilement les visites de temples de la ville.',
    description2: 'Prévoyez du temps pour observer les scènes et comprendre les fonctions des espaces. Le parcours se choisit aussi selon les escaliers et votre confort de marche, sans chercher à parcourir chaque passage.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/odisha/bhubaneswar/khandagiri-and-udayagiri-caves'
  },
  {
    place_number: '04',
    place_name: 'Cuttack, patrimoine et filigrane d’argent',
    description1: 'Cuttack offre un autre regard sur l’histoire urbaine de l’Odisha. Les vestiges de Barabati et les quartiers permettent de parler d’un ancien centre de pouvoir. Le travail du filigrane d’argent donne un fil artisanal à la découverte, en complément des architectures religieuses de Bhubaneswar et de Puri.',
    description2: 'Une visite patrimoniale et une rencontre autour du métal peuvent former une journée cohérente. Nous confirmons les possibilités d’accueil pour que l’explication du savoir-faire garde toute sa place.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/odisha/cuttack'
  }
];

const CHHATTISGARH_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Jagdalpur, une entrée vers le Bastar',
    description1: 'Jagdalpur permet de découvrir le Bastar à travers ses lieux de mémoire, ses paysages et ses traditions. Les cascades et les forêts des environs constituent des prolongements possibles. La ville donne surtout un point de départ pour un parcours qui doit préciser les lieux de visite et les conditions d’accueil.',
    description2: 'Nous distinguons les sorties de paysage des rencontres culturelles. Pour ces dernières, un rendez-vous organisé et une présentation du contexte rendent la découverte plus riche et plus respectueuse.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur'
  },
  {
    place_number: '02',
    place_name: 'Raipur, entre patrimoine et ville contemporaine',
    description1: 'Raipur associe son rôle de capitale et de centre industriel à des quartiers anciens et à des lieux culturels. Une visite des collections historiques permet d’aborder la région avant de poursuivre vers le Bastar. La ville offre une autre lecture du Chhattisgarh, qui ne se réduit pas à ses forêts.',
    description2: 'Une étape urbaine peut donner les repères nécessaires pour les rencontres suivantes. Choisissez un programme ciblé et gardez du temps pour le trajet vers la suite du voyage.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/raipur'
  },
  {
    place_number: '03',
    place_name: 'La vallée de Kanger, un milieu forestier',
    description1: 'Le parc national de la vallée de Kanger tient son nom de la rivière qui le traverse. Il rassemble des paysages forestiers, des grottes et une biodiversité qui donnent une autre dimension au séjour dans le Bastar. Sa découverte se prépare avec des accès et des activités confirmés.',
    description2: 'Choisissez la sortie en fonction de vos intérêts et de votre aisance à marcher. Les conditions de terrain comptent autant que la distance ; l’observation de la nature demande aussi du temps et de la patience.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur/kanger-valley-national-park'
  },
  {
    place_number: '04',
    place_name: 'Bilaspur, temples et paysages de l’intérieur',
    description1: 'Bilaspur donne accès à un patrimoine de temples et à des paysages naturels, notamment autour de Ratanpur et d’Achanakmar. Cette région apporte une autre perspective sur le Chhattisgarh, en complément du Bastar. Les visites culturelles et les excursions de nature demandent des préparations différentes.',
    description2: 'Choisissez le fil qui vous intéresse avant de fixer les étapes. Nous vérifions les accès et les temps de route, pour garder une journée qui laisse de la place aux explications et aux pauses.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/bilaspur'
  }
];

const ANDHRA_PRADESH_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Amaravati, mémoire bouddhique',
    description1: 'Sur les rives de la Krishna, Amaravati conserve un patrimoine lié au bouddhisme ancien. Le grand stupa et les œuvres qui lui sont associées permettent de parler des récits représentés dans la pierre, des échanges et des traditions religieuses. Cette étape intéresse particulièrement les voyageurs qui souhaitent donner un contexte historique à leurs visites.',
    description2: 'Prévoyez une découverte commentée plutôt qu’un simple arrêt photographique. Le site prend davantage de sens lorsque les fragments, les images et l’organisation ancienne du monument sont mis en relation.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/amaravati'
  },
  {
    place_number: '02',
    place_name: 'Tirupati et les collines de Tirumala',
    description1: 'Tirupati constitue la porte d’entrée vers le sanctuaire de Venkateswara à Tirumala. Le voyage permet d’aborder un grand lieu de pèlerinage hindou et les pratiques des fidèles. La fréquentation fait partie de l’expérience : il faut comprendre le fonctionnement des visites, les attentes et les usages avant d’envisager une étape.',
    description2: 'Choisissez cette découverte si la vie religieuse vous intéresse. Nous précisons les possibilités de visite et leur durée avant de l’intégrer au parcours, sans promettre une entrée immédiate.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/tirupati'
  },
  {
    place_number: '03',
    place_name: 'Visakhapatnam, le littoral et les reliefs',
    description1: 'Visakhapatnam, également appelée Vizag, associe un paysage côtier à des lieux de mémoire et à des excursions vers les reliefs de l’intérieur. Le front de mer permet une première approche de la ville. Les visites urbaines et les paysages voisins donnent des rythmes différents, à distinguer dans le programme.',
    description2: 'Gardez une vraie pause sur le littoral. Si vous souhaitez poursuivre vers les collines, prévoyez une étape dédiée plutôt qu’un aller-retour ajouté à une journée déjà remplie.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/visakhapatnam'
  },
  {
    place_number: '04',
    place_name: 'Anantapur, une autre histoire de l’Andhra',
    description1: 'Anantapur, dans l’ouest de l’État, propose une lecture du patrimoine liée notamment à Vijayanagara. Ses monuments et les sites des environs complètent les étapes de la côte et des grandes villes de pèlerinage. Le parcours peut privilégier l’architecture, les récits religieux ou une découverte plus quotidienne de la région.',
    description2: 'Prévoyez un programme ciblé et des trajets réalistes. Cette étape prend davantage de sens lorsqu’elle s’inscrit dans un fil historique, plutôt que comme un détour ajouté entre deux longues liaisons.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/anantapur'
  }
];

const TELANGANA_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Hyderabad, les quartiers et les héritages du Deccan',
    description1: 'Hyderabad associe un patrimoine historique à une grande métropole contemporaine. Le Charminar et les quartiers anciens donnent une entrée vers l’histoire, les marchés et les traditions culinaires. Les autres ensembles doivent être choisis selon le thème du séjour, plutôt que réunis dans une journée de déplacements continus.',
    description2: 'Une promenade accompagnée peut associer architecture, objets et dégustation. Nous définissons un secteur et un rythme pour que les échanges gardent leur place dans la découverte.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/telangana/hyderabad'
  },
  {
    place_number: '02',
    place_name: 'Golconda, comprendre une forteresse',
    description1: 'Le fort de Golconda permet de lire l’histoire des pouvoirs du Deccan, notamment celle des Qutb Shahi. Ses murs, ses espaces et sa position montrent l’organisation d’une grande forteresse. L’intérêt de la visite tient autant aux fonctions des ensembles qu’aux points de vue sur les environs.',
    description2: 'Prévoyez une découverte adaptée aux pentes et aux escaliers. Un accompagnement aide à comprendre les différentes parties et à choisir un parcours cohérent avec votre énergie.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/telangana/hyderabad/golconda-fort'
  },
  {
    place_number: '03',
    place_name: 'Ramappa, un temple de l’époque kakatiya',
    description1: 'Le temple de Rudreshwara, couramment appelé Ramappa, se situe à Palampet et date de l’époque kakatiya. Ses piliers et ses sculptures donnent un accès particulièrement riche aux techniques et aux représentations de cette architecture. Le monument UNESCO constitue une excursion patrimoniale à organiser avec un trajet dédié.',
    description2: 'Une lecture du détail demande du temps sur place. Nous précisons les liaisons et les visites complémentaires, afin de ne pas transformer la journée en simple aller-retour pour une photographie.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/telangana/warangal/ramappa-temple'
  },
  {
    place_number: '04',
    place_name: 'Warangal, les vestiges des Kakatiya',
    description1: 'Le fort de Warangal permet de lire un patrimoine lié aux souverains Kakatiya. Les portes sculptées et les vestiges donnent des repères sur l’architecture et l’organisation d’un ancien centre de pouvoir. Cette étape complète le temple de Ramappa avec un regard différent sur l’histoire de la région.',
    description2: 'Une lecture accompagnée aide à replacer les fragments dans leur contexte. Nous prévoyons le temps de visite et les liaisons, afin de distinguer les découvertes plutôt que de les parcourir rapidement.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/telangana/warangal/warangal-fort'
  }
];

const TAMIL_NADU_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Mamallapuram, les sculptures pallava',
    description1: 'Mamallapuram, aussi appelée Mahabalipuram, conserve un ensemble de monuments pallava inscrit à l’UNESCO. Temples rupestres, rathas monolithiques et sculptures permettent de comparer plusieurs manières de travailler la pierre. Le cadre côtier complète cette lecture, qui mérite du temps pour les détails et les récits représentés.',
    description2: 'Une visite accompagnée aide à relier les ensembles plutôt qu’à les regarder isolément. Gardez une pause sur le littoral pour donner à la journée un rythme équilibré.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/mamallapuram'
  },
  {
    place_number: '02',
    place_name: 'Thanjavur, architecture et traditions artistiques',
    description1: 'Thanjavur, dans le delta de la Cauvery, constitue un grand repère de l’histoire chola. Le temple de Brihadisvara permet de comprendre l’ampleur de cette architecture et sa place dans la ville. Les traditions artistiques offrent d’autres pistes pour prolonger l’étape, selon les lieux et les rencontres accessibles.',
    description2: 'Choisissez un fil entre architecture, peinture et autres savoir-faire. Prévoyez du temps pour les explications, en gardant à l’esprit que les lieux religieux possèdent leurs propres usages.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/thanjavur'
  },
  {
    place_number: '03',
    place_name: 'Madurai et le temple de Meenakshi',
    description1: 'Le temple de Meenakshi constitue un repère central de Madurai et de l’architecture religieuse tamoule. Ses sculptures, ses espaces et ses traditions permettent d’aborder les récits associés aux divinités. La visite demande de distinguer le patrimoine visible des pratiques qui rythment un lieu de culte actif.',
    description2: 'Nous précisons les possibilités d’accès et les règles applicables. Les explications et une promenade autour du temple complètent utilement la visite, même lorsque certains espaces ne sont pas accessibles à tous.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai/meenakshi-amman-temple'
  },
  {
    place_number: '04',
    place_name: 'Ooty et les paysages des Nilgiri',
    description1: 'Ooty, aussi appelée Udhagamandalam, propose une autre ambiance du Tamil Nadu, autour des reliefs des Nilgiri et des plantations de thé. Les jardins, les quartiers et le patrimoine ferroviaire offrent des pistes complémentaires. Les cultures et les paysages des collines donnent un contraste avec les grands temples de la plaine.',
    description2: 'Choisissez une étape suffisamment longue pour profiter du lieu. Les routes et les activités demandent une organisation distincte ; une promenade ou une visite de plantation mérite du temps et un accueil confirmé.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/ooty'
  }
];

const KERALA_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Kochi, un port ouvert aux échanges',
    description1: 'Kochi permet de lire plusieurs histoires de commerce et de circulation culturelle. Fort Kochi et Mattancherry donnent des portes d’entrée vers les quartiers anciens, les lieux religieux et l’architecture. Les promenades montrent comment ce patrimoine côtoie la vie d’une ville contemporaine et les activités du littoral.',
    description2: 'Un parcours à pied et quelques visites choisies suffisent à composer une belle journée. Gardez du temps pour les explications et les rencontres, plutôt que de chercher à entrer partout.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/kerala/kochi'
  },
  {
    place_number: '02',
    place_name: 'Kumarakom et le lac Vembanad',
    description1: 'Kumarakom s’inscrit dans les paysages du lac Vembanad et des backwaters. Les voies d’eau, les villages et l’observation des oiseaux donnent plusieurs pistes de découverte. Une sortie sur l’eau et un séjour sur les rives ne produisent pas la même expérience ; il faut choisir selon le rythme recherché.',
    description2: 'Nous précisons le type de navigation et le temps souhaité à terre. Une étape calme peut privilégier les promenades et les paysages, sans devoir ajouter une nuit en bateau.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/kerala/kumarakom'
  },
  {
    place_number: '03',
    place_name: 'Munnar, collines et plantations de thé',
    description1: 'Munnar offre un paysage de reliefs et de plantations de thé, dont l’histoire s’est développée notamment à l’époque britannique. La région permet de relier le travail agricole, les vues sur les collines et les milieux naturels. Les excursions se choisissent selon les routes, la météo et l’intérêt pour les activités proposées.',
    description2: 'Une visite de plantation ou une marche mérite un accueil et un itinéraire précis. Prévoyez du temps pour comprendre le travail du thé, au-delà de la seule photographie des rangées de plants.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/kerala/munnar'
  },
  {
    place_number: '04',
    place_name: 'Wayanad, collines et paysages agricoles',
    description1: 'Wayanad se situe dans les reliefs du nord-est du Kerala. Les forêts, les cultures et les plantations de café ou d’épices donnent plusieurs pistes de découverte. Les sites et les promenades des environs doivent être choisis selon le terrain, avec un programme qui distingue les sorties nature des rencontres.',
    description2: 'Cette étape mérite du temps de séjour plutôt qu’un bref détour. Nous précisons l’accès aux lieux et la difficulté des marches, puis adaptons le programme à votre curiosité et à votre rythme.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/kerala/wayanad'
  }
];

const KARNATAKA_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Hampi, la mémoire de Vijayanagara',
    description1: 'Hampi conserve les monuments de l’ancienne capitale de Vijayanagara dans un paysage de rochers, au bord de la Tungabhadra. Le temple de Virupaksha et les ensembles royaux constituent des lectures complémentaires. Le site UNESCO se comprend par sa géographie autant que par ses sculptures et ses bâtiments.',
    description2: 'Répartissez les visites sur des temps distincts pour éviter la fatigue. Une lecture accompagnée aide à relier les monuments entre eux et à comprendre leurs fonctions dans l’ancienne ville.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/karnataka/hampi'
  },
  {
    place_number: '02',
    place_name: 'Mysuru, palais et traditions urbaines',
    description1: 'Mysuru conserve un patrimoine lié aux traditions royales du Karnataka. Son palais et les collines de Chamundi donnent deux repères importants, tandis que les marchés et les quartiers permettent une découverte plus quotidienne. La ville offre un contraste avec les grands sites archéologiques du nord de l’État.',
    description2: 'Associez un monument à une promenade et à une pause de dégustation. Cette combinaison permet de garder un rythme agréable et de comprendre la ville comme un espace habité, au-delà de ses façades.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/karnataka/mysuru'
  },
  {
    place_number: '03',
    place_name: 'Badami, temples rupestres et grès rouge',
    description1: 'Badami se distingue par ses falaises de grès rouge et ses temples creusés dans la roche. L’histoire des Chalukya donne un contexte aux sculptures et à l’organisation des ensembles. Les vues sur le bassin et les reliefs environnants complètent la lecture architecturale et rendent cette étape particulièrement visuelle.',
    description2: 'Prenez le temps de regarder les scènes sculptées et d’en comprendre les récits. Le parcours se prépare aussi selon les escaliers et votre aisance à marcher, sans précipiter la visite.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/karnataka/badami'
  },
  {
    place_number: '04',
    place_name: 'Bengaluru, jardins et ville contemporaine',
    description1: 'Bengaluru associe son rôle de métropole technologique à des jardins, des marchés et des monuments. Cubbon Park et le Bangalore Palace constituent deux pistes différentes de découverte. La ville permet d’aborder les transformations contemporaines du Karnataka, en complément des patrimoines de Hampi, Mysuru et Badami.',
    description2: 'Un programme par quartier limite les déplacements et rend la journée plus agréable. Nous choisissons un fil entre patrimoine, jardins et vie quotidienne, en gardant de vraies pauses.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/karnataka/bengaluru'
  }
];

const MAHARASHTRA_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Ajanta, peintures et récits bouddhiques',
    description1: 'Les grottes d’Ajanta conservent des peintures et des sculptures qui donnent une lecture majeure de l’art bouddhique. Creusés dans la roche, les ensembles associent architecture et récits figurés. Le site UNESCO mérite une visite centrée sur quelques scènes et sur leurs fonctions, plutôt qu’un passage rapide dans chaque salle.',
    description2: 'Une explication aide à regarder les œuvres malgré les conditions d’éclairage et les espaces parfois fréquentés. Prévoyez une journée qui laisse aussi du temps aux trajets et aux pauses.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/maharashtra/jalgaon/ajanta-caves'
  },
  {
    place_number: '02',
    place_name: 'Ellora, plusieurs traditions dans la roche',
    description1: 'Ellora réunit des monuments bouddhiques, hindous et jaïns, creusés dans un même paysage rocheux. Le temple de Kailasa constitue un repère particulièrement important pour comprendre l’ampleur du travail architectural. Le site UNESCO permet de comparer des formes et des usages, sans les confondre dans une seule histoire.',
    description2: 'Sélectionnez les ensembles en fonction de votre curiosité et de votre énergie. Une lecture de qualité demande du temps ; toutes les grottes n’ont pas besoin d’être visitées pour saisir la richesse du lieu.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/maharashtra/chhatrapati-sambhaji-nagar/ellora-caves'
  },
  {
    place_number: '03',
    place_name: 'Mumbai, une métropole au bord de la mer',
    description1: 'Mumbai associe patrimoine urbain, grands bâtiments de l’époque coloniale et vie contemporaine. Les quartiers, les marchés et le littoral donnent des ambiances différentes. Une promenade peut s’attacher à l’architecture, aux activités portuaires ou à la création, plutôt qu’essayer de résumer toute la métropole en une journée.',
    description2: 'Définissez un thème et un secteur pour limiter les déplacements. Nous organisons les visites autour de la circulation et des distances, en conservant des pauses qui permettent de profiter de la ville.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/maharashtra/mumbai'
  },
  {
    place_number: '04',
    place_name: 'Pune, histoire marathe et vie urbaine',
    description1: 'Pune conserve un patrimoine lié notamment à l’histoire marathe, tout en étant une grande ville d’enseignement et d’activités contemporaines. Shaniwar Wada et les autres lieux de mémoire donnent des repères sur les pouvoirs et les événements. Les quartiers permettent de prolonger cette lecture au-delà des monuments.',
    description2: 'Choisissez quelques sites et un secteur de promenade. Nous tenons compte de la circulation pour garder du temps à pied et éviter une journée consacrée essentiellement aux transferts.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/maharashtra/pune'
  }
];

const MADHYA_PRADESH_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Bhopal, les lacs et les vieux quartiers',
    description1: 'Bhopal associe ses paysages de lacs à des quartiers anciens, des mosquées et des lieux culturels. Les marchés donnent une lecture quotidienne de la ville, tandis que les collections permettent de replacer la région dans son histoire. Cette étape peut aussi servir de point de départ à un parcours patrimonial plus large.',
    description2: 'Choisissez un musée ou un thème et une promenade complémentaire. Le temps passé à comprendre les objets et les quartiers apporte une profondeur que n’offre pas une simple liste de monuments.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/bhopal'
  },
  {
    place_number: '02',
    place_name: 'Khajuraho, regarder les récits sculptés',
    description1: 'Les temples de Khajuraho sont inscrits au patrimoine mondial de l’UNESCO. Leurs sculptures évoquent de nombreux sujets de la vie et des traditions religieuses, au-delà des images les plus souvent reproduites. Une lecture accompagnée permet de comprendre l’ensemble des compositions et la place des figures dans l’architecture.',
    description2: 'Prévoyez une visite qui donne du temps au détail. Observer les scènes, les mouvements et les différents ensembles transforme cette étape en découverte artistique, plutôt qu’en succession de photographies.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/khajuraho'
  },
  {
    place_number: '03',
    place_name: 'Orchha, les palais et la Betwa',
    description1: 'Orchha conserve un ensemble de palais et de monuments lié aux souverains bundela. Le Raj Mahal et les autres bâtiments du fort permettent de lire les influences architecturales et l’organisation de l’ancienne cour. La proximité de la Betwa donne une autre dimension au paysage de cette petite ville.',
    description2: 'Une étape avec du temps libre permet de revenir vers les monuments ou de prolonger la promenade. Nous choisissons les visites selon votre intérêt pour l’architecture, la peinture ou les lieux de culte.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/orchha'
  },
  {
    place_number: '04',
    place_name: 'Sanchi, les récits bouddhiques dans la pierre',
    description1: 'Le site de Sanchi, inscrit à l’UNESCO, conserve des stupas et des portes sculptées qui permettent de lire des récits bouddhiques. Les reliefs, l’organisation des ensembles et leur histoire donnent un fil de visite particulièrement riche. Cette excursion complète Bhopal et les autres grands patrimoines de l’Inde centrale.',
    description2: 'Une lecture accompagnée aide à reconnaître les scènes et les symboles. Prévoyez du temps devant les sculptures plutôt qu’une promenade qui se limite à faire le tour des monuments.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/bhopal/sanchi-stupa'
  }
];

const GUJARAT_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Ahmedabad, une ville historique habitée',
    description1: 'Le centre historique d’Ahmedabad est inscrit au patrimoine mondial de l’UNESCO. Ses quartiers, ses maisons et ses monuments donnent une lecture de la ville qui complète celle de la métropole actuelle. L’ashram de Sabarmati permet aussi d’aborder le parcours de Gandhi et l’histoire du mouvement pour l’indépendance.',
    description2: 'Une promenade à pied et une visite de lieu de mémoire forment deux expériences complémentaires. Choisissez un quartier et laissez du temps à l’observation des usages, des façades et des espaces partagés.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/gujarat/ahmedabad'
  },
  {
    place_number: '02',
    place_name: 'Le Kutch, paysages salins et villages',
    description1: 'Les paysages du Kutch associent plaines salines et espaces qui changent avec les saisons. Le Grand Rann et le Petit Rann ne doivent pas être confondus : les environnements et les sorties possibles diffèrent. Les villages et les pratiques artisanales donnent d’autres fils de découverte autour de ces paysages.',
    description2: 'Décidez si votre priorité est la nature, les textiles ou les rencontres. Nous construisons ensuite les étapes autour de lieux précis, avec une vérification des conditions saisonnières et des déplacements.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/gujarat/kutch'
  },
  {
    place_number: '03',
    place_name: 'Dwarka, une ville de pèlerinage sur la côte',
    description1: 'Dwarka occupe une place importante dans les traditions liées à Krishna et dans les parcours de pèlerinage hindous. Le temple de Dwarkadhish donne un repère central à la découverte. Le littoral apporte une autre ambiance, qui permet de relier l’histoire religieuse à la géographie de cette ville côtière.',
    description2: 'Prévoyez des explications sur les récits et les pratiques, puis une promenade distincte. Les usages d’un sanctuaire actif demandent de suivre les indications locales et d’adapter la visite à l’affluence.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/gujarat/dwarka'
  },
  {
    place_number: '04',
    place_name: 'Vadodara, collections et héritage princier',
    description1: 'Vadodara associe l’histoire des Gaekwad à des palais, des collections et une vie culturelle importante. Le palais Lakshmi Vilas constitue un repère pour comprendre cette ancienne cour. La ville apporte un autre regard sur le Gujarat, en complément des quartiers d’Ahmedabad et des paysages du Kutch.',
    description2: 'Une visite patrimoniale et un temps consacré aux collections forment un parcours cohérent. Nous précisons les accès et privilégions une découverte ciblée, plutôt qu’un programme chargé de déplacements.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/gujarat/vadodara'
  }
];


const ASSAM_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Guwahati, sur le Brahmapoutre',
    description1: 'Guwahati s’étend autour du Brahmapoutre et constitue une grande porte d’entrée vers le nord-est. Le temple de Kamakhya, sur les hauteurs de Nilachal, est l’un de ses repères religieux. Les promenades urbaines et les vues sur le fleuve offrent un autre éclairage sur la vie de la ville.',
    description2: 'Distinguez le temps d’une visite de sanctuaire de celui d’une promenade. Les usages et l’affluence ne sont pas les mêmes, et une journée souple permet de mieux comprendre ces deux ambiances.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/assam/guwahati'
  },
  {
    place_number: '02',
    place_name: 'Dibrugarh, au pays du thé',
    description1: 'Dibrugarh permet d’aborder l’histoire et le paysage des plantations de thé de l’Assam. La découverte ne se limite pas à une dégustation : les domaines, le travail des feuilles et leur transformation donnent des sujets d’échange. Le Brahmapoutre et les environs agricoles complètent cette lecture de la région.',
    description2: 'Une visite de plantation se prépare avec un lieu identifié et une possibilité d’accueil confirmée. Prévoyez du temps pour les explications, sans supposer que toutes les activités sont accessibles à tout moment.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/assam/dibrugarh'
  },
  {
    place_number: '03',
    place_name: 'Sivasagar et l’héritage ahom',
    description1: 'Ancienne capitale liée aux souverains Ahom, Sivasagar conserve des bassins, des temples et des monuments royaux. Le Rang Ghar et le Talatal Ghar permettent de parler d’architecture et de pouvoir. Ces ensembles donnent une profondeur historique à un voyage parfois d’abord imaginé autour du thé ou de la nature.',
    description2: 'Une lecture accompagnée aide à distinguer les fonctions des bâtiments et les périodes. Combinez les monuments avec une promenade, plutôt que de parcourir chaque site sans contexte.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/assam/sivasagar'
  },
  {
    place_number: '04',
    place_name: 'Tezpur, le fleuve et les récits anciens',
    description1: 'Tezpur se situe sur les rives du Brahmapoutre et conserve des lieux associés à l’histoire et aux traditions de l’Assam. Les récits d’Usha et d’Aniruddha donnent un fil culturel à certains sites. La promenade urbaine et les paysages du fleuve complètent cette approche d’une ville différente de Guwahati.',
    description2: 'Distinguez les récits traditionnels de l’histoire des monuments. Une visite accompagnée permet de les mettre en relation, avec du temps pour les quartiers et les espaces au bord de l’eau.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/assam/tezpur'
  }
];

const MEGHALAYA_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Shillong, une ville de collines',
    description1: 'Shillong associe reliefs, bâtiments hérités de l’époque coloniale et vie culturelle contemporaine. La promenade urbaine permet d’observer des quartiers, des marchés et des lieux qui donnent des repères sur le Meghalaya. Les espaces naturels des environs complètent l’étape, avec un programme distinct selon la sortie choisie.',
    description2: 'Une journée ciblée peut associer une promenade commentée et une découverte culturelle. Gardez du temps pour les échanges et évitez de transformer chaque pause en trajet vers un nouveau point de vue.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/meghalaya/shillong'
  },
  {
    place_number: '02',
    place_name: 'Sohra, les paysages façonnés par la pluie',
    description1: 'Cherrapunjee, également appelée Sohra, ouvre sur des paysages de falaises, de cascades et de végétation façonnés par de fortes pluies. Les ponts de racines vivantes proposent une autre découverte, liée au travail des communautés. Les accès et la difficulté des marches varient selon le lieu choisi.',
    description2: 'Un belvédère et une longue descente vers un pont ne demandent pas le même effort. Nous précisons les conditions de chaque sortie et adaptons le programme à votre rythme et à la météo.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee'
  },
  {
    place_number: '03',
    place_name: 'Les ponts de racines vivantes',
    description1: 'Les ponts de racines vivantes des collines khasi témoignent d’un savoir-faire qui accompagne la croissance et l’entrelacement des racines. Le pont à deux niveaux près de Sohra permet d’aborder cette relation entre travail humain et milieu naturel. La marche fait partie intégrante de la découverte.',
    description2: 'La descente et la remontée demandent un effort réel. Nous précisons le parcours avant de confirmer cette sortie, en respectant l’entretien des lieux et les usages des communautés qui les font vivre.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee/double-decker-living-root-bridge'
  },
  {
    place_number: '04',
    place_name: 'Le Don Bosco Museum, comprendre le nord-est',
    description1: 'À Shillong, le Don Bosco Museum présente des objets et des collections consacrés aux communautés du nord-est. Vêtements, instruments et outils donnent des points de départ pour comprendre des modes de vie et des traditions différents. La visite peut fournir des repères avant un parcours dans le Meghalaya.',
    description2: 'Choisissez quelques thèmes à approfondir et gardez une lecture nuancée. Un musée présente des collections ; les échanges sur le terrain permettent ensuite de comprendre comment les pratiques continuent d’évoluer.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/meghalaya/shillong/don-bosco-museum'
  }
];

const ARUNACHAL_PRADESH_DEFAULT_PLACES = [
  {
    place_number: '01',
    place_name: 'Tawang, un paysage de monastères',
    description1: 'Tawang ouvre une perspective sur le bouddhisme tibétain dans l’Himalaya oriental. Le monastère constitue un repère essentiel, entouré de paysages de montagne. Les routes qui conduisent à la ville participent aussi au voyage : les cols et les vallées demandent un programme qui tient compte du relief.',
    description2: 'Consacrez du temps à la lecture des lieux et à l’observation des usages. Une visite accompagnée permet de comprendre ce qui peut être photographié et les moments où il convient de rester en retrait.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/tawang'
  },
  {
    place_number: '02',
    place_name: 'Mechuka, la vallée du Siyom',
    description1: 'Mechuka, aussi orthographiée Menchuka, se situe dans une vallée parcourue par le Siyom. Les montagnes, les pins et les villages composent un paysage différent de celui de Tawang. La découverte peut associer des promenades et des échanges, en laissant les habitants présenter leurs propres histoires et pratiques.',
    description2: 'Cette étape mérite plusieurs temps de découverte plutôt qu’une arrivée tardive suivie d’un départ immédiat. Choisissez-la pour son atmosphère et ses paysages, en acceptant les contraintes des déplacements de montagne.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/mechuka'
  },
  {
    place_number: '03',
    place_name: 'Itanagar, une porte d’entrée culturelle',
    description1: 'La capitale de l’Arunachal offre une première lecture de la région. Le fort d’Ita et les collections culturelles de la ville permettent de relier des vestiges historiques à la diversité des communautés. Itanagar donne ainsi des repères utiles avant un parcours vers les vallées, sans représenter à elle seule tout l’État.',
    description2: 'Commencer par des explications et des collections aide à mieux regarder les étapes suivantes. Nous adaptons le temps sur place à vos intérêts et à l’itinéraire retenu.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/itanagar'
  },
  {
    place_number: '04',
    place_name: 'Ziro, les rizières et les villages apatani',
    description1: 'La vallée de Ziro associe rizières, villages apatani et collines boisées. Son paysage permet de comprendre les relations entre agriculture et vie locale. La découverte peut porter sur les formes d’habitat, les pratiques et les récits, avec une attention aux différences entre les communautés de l’Arunachal.',
    description2: 'Une promenade accompagnée et un accueil préparé permettent des échanges plus riches. Nous choisissons les rencontres selon les possibilités réelles, sans improviser sur place.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/ziro'
  }
];

function getRegionDefaultPlaces(region) {
  if (region === 'mizoram') {
    return MANIPUR_DEFAULT_PLACES;
  }
  if (region === 'manipur') {
    return MANIPUR_DEFAULT_PLACES;
  }
  if (region === 'nagaland') {
    return NAGALAND_DEFAULT_PLACES;
  }
  if (region === 'arunachal-pradesh') {
    return ARUNACHAL_PRADESH_DEFAULT_PLACES;
  }
  if (region === 'assam') {
    return ASSAM_DEFAULT_PLACES;
  }
  if (region === 'meghalaya') {
    return MEGHALAYA_DEFAULT_PLACES;
  }
  if (region === 'gujarat') {
    return GUJARAT_DEFAULT_PLACES;
  }
  if (region === 'madhya-pradesh') {
    return MADHYA_PRADESH_DEFAULT_PLACES;
  }
  if (region === 'maharashtra') {
    return MAHARASHTRA_DEFAULT_PLACES;
  }
  if (region === 'karnataka') {
    return KARNATAKA_DEFAULT_PLACES;
  }
  if (region === 'kerala') {
    return KERALA_DEFAULT_PLACES;
  }
  if (region === 'tamil-nadu') {
    return TAMIL_NADU_DEFAULT_PLACES;
  }
  if (region === 'telangana') {
    return TELANGANA_DEFAULT_PLACES;
  }
  if (region === 'andhra-pradesh') {
    return ANDHRA_PRADESH_DEFAULT_PLACES;
  }
  if (region === 'chhattisgarh') {
    return CHHATTISGARH_DEFAULT_PLACES;
  }
  if (region === 'haryana') {
    return HARYANA_DEFAULT_PLACES;
  }
  if (region === 'punjab') {
    return PUNJAB_DEFAULT_PLACES;
  }
  if (region === 'himachal-pradesh') {
    return HIMACHAL_PRADESH_DEFAULT_PLACES;
  }
  if (region === 'uttarakhand') {
    return UTTARAKHAND_DEFAULT_PLACES;
  }
  if (region === 'uttar-pradesh') {
    return UTTAR_PRADESH_DEFAULT_PLACES;
  }
  if (region === 'bihar') {
    return BIHAR_DEFAULT_PLACES;
  }
  if (region === 'jharkhand') {
    return JHARKHAND_DEFAULT_PLACES;
  }
  if (region === 'west-bengal') {
    return WEST_BENGAL_DEFAULT_PLACES;
  }
  if (region === 'odisha') {
    return ODISHA_DEFAULT_PLACES;
  }
  return RAJASTHAN_DEFAULT_PLACES;
}

const HARYANA_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'La foire de Surajkund rassemble des expressions artisanales et textiles. Elle peut devenir une porte d’entrée vers des savoir-faire variés, à condition de distinguer les créations locales de celles présentées par les autres régions invitées.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'La cuisine rurale fait une place aux céréales et aux produits laitiers. Un repas simple, choisi selon vos préférences, permet d’aborder les habitudes familiales ; la restauration urbaine propose un éventail différent autour de Gurugram.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Gita Jayanti et Teej font partie des célébrations évoquées pour l’Haryana. Un événement culturel et une visite de pèlerinage impliquent des rythmes distincts : précisez ce que vous souhaitez observer avant de fixer le parcours.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const RAJASTHAN_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les cours, les façades et les décors des palais constituent un premier langage visuel. Pour prolonger cette lecture, choisissez une rencontre autour d’une matière ou d’un objet, plutôt qu’une succession de boutiques sans explication des techniques.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Dal baati churma réunit lentilles, pains de blé et préparation sucrée. Le laal maas propose des saveurs plus relevées ; le ghevar accompagne certaines célébrations. Ces préparations permettent de parler du climat et des habitudes régionales.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Gangaur, Teej et la foire de Pushkar donnent des visages différents au calendrier. Une fête dans une ville et un grand rassemblement ne produisent pas la même expérience ; le choix dépend de votre curiosité et de votre aisance dans la foule.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const PUNJAB_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les musiques, les danses et les vêtements donnent accès à des traditions vivantes. Le partage du langar, repas communautaire dans un gurdwara, permet aussi de comprendre une pratique d’accueil, en suivant les indications données sur place.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Makki di roti et sarson da saag associent pain de maïs et préparation de feuilles. Dal makhani, plats tandoori et douceurs complètent la découverte ; un repas devient plus riche lorsqu’on vous explique les gestes et les ingrédients.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Baisakhi relie notamment les récoltes et les traditions sikhes. Lohri est associé aux feux et aux célébrations hivernales. Un séjour peut s’organiser autour de l’un de ces moments, avec du temps pour comprendre son contexte.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const HIMACHAL_PRADESH_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les peintures de Kangra et l’architecture de montagne invitent à observer le détail. Une visite accompagnée peut relier un musée, un temple et un atelier, tout en laissant une place aux promenades dans les villages.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Les repas se découvrent au rythme des vallées et des saisons. Plutôt qu’un menu uniforme, demandez une table qui explique ses préparations locales ; cela permet de comprendre les ingrédients et les occasions auxquelles certains plats sont servis.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Le Dussehra de Kullu et Losar renvoient à des histoires et des communautés différentes. Choisissez la célébration qui vous intéresse, puis prévoyez un séjour suffisamment souple pour respecter le déroulement des rassemblements.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const UTTARAKHAND_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les traditions des communautés de montagne se découvrent dans les récits, les pratiques musicales et les villages. Une promenade accompagnée permet de poser des questions sur le quotidien, plutôt que de limiter le voyage aux panoramas.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Les céréales, les lentilles et les légumes constituent des repères de la cuisine pahadi. Aloo ke gutke, kafuli et rus permettent d’aborder différentes préparations, dont les ingrédients et les usages gagnent à être expliqués autour du repas.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Nanda Devi Raj Jat et les rassemblements de Haridwar relèvent de contextes différents. Il faut confirmer le calendrier, la localité et les conditions de déplacement avant de faire d’une célébration le point central du voyage.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const UTTAR_PRADESH_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'La broderie chikankari de Lucknow et les soieries de Varanasi constituent deux pistes de rencontre. Le travail du métal à Moradabad et la poterie de Khurja montrent encore d’autres gestes et matières.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Biryani, dum gosht et nihari illustrent les traditions d’Awadh. Kachori et aloo apportent d’autres saveurs ; à Agra, le petha est une douceur connue. Une dégustation peut suivre les étapes du voyage.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Holi, Chhath et les rassemblements de Prayagraj donnent des rythmes différents au calendrier. Les dates et l’ampleur des événements doivent être confirmées : une fête peut justifier une étape entière plutôt qu’une visite ajoutée entre deux trains.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const BIHAR_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les peintures de Madhubani, la broderie sujini et les objets en fibres sikki montrent plusieurs manières de transmettre des récits. Une rencontre peut porter sur le choix d’un motif, la matière ou l’évolution d’une pratique familiale.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le litti chokha associe une préparation de farine fourrée et des légumes. Le sattu, à base de grains grillés, tient aussi une place dans l’alimentation. Ces saveurs donnent une entrée concrète dans le quotidien du Bihar.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Chhath est dédié au Soleil et se déroule notamment au bord de l’eau. Il faut en comprendre les gestes et laisser de l’espace aux pratiquants. Une visite accompagnée permet de poser les bonnes questions sans interrompre les cérémonies.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const JHARKHAND_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Sohrai et Khovar sont des traditions picturales liées à la vie des communautés. La découverte des formes et des matières peut se prolonger par les danses et les pratiques musicales, sans réduire la région à une seule identité.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Dhuska, pitha et arsa figurent parmi les spécialités évoquées pour le Jharkhand. Le repas est l’occasion de demander comment elles sont préparées, avec quels ingrédients et dans quels moments de la vie familiale.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Sarhul accompagne notamment la floraison du sal. Les célébrations agricoles et les pèlerinages de Deoghar n’ont pas le même contexte ; une approche attentive consiste à choisir un événement et à en comprendre le sens avec un accompagnateur local.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const WEST_BENGAL_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Le théâtre jatra, les chants baul et les traditions de peinture montrent la diversité des expressions bengalies. Librairies, ateliers et lieux de spectacle peuvent donner au séjour un fil culturel qui complète les visites architecturales.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Poisson, riz et préparations à base de lait occupent une place importante. Sandesh, rasogolla et pitha offrent des repères sucrés ; les habitudes culinaires des collines complètent celles de la plaine sans se confondre avec elles.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Durga Puja transforme les quartiers autour des pandals, installations temporaires consacrées à la déesse. La visite gagne à être accompagnée et préparée, pour comprendre les créations et les pratiques tout en tenant compte de l’affluence.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const ODISHA_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les expressions de danse et les objets artisanaux prolongent la visite des monuments. Un programme peut associer la lecture des sculptures à une représentation expliquée, pour comprendre comment les récits passent d’un support à l’autre.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le dalma et le chhena poda donnent deux repères de la cuisine odia. Une promenade de marché peut aussi introduire les préparations de rue, avec des dégustations choisies en fonction de vos goûts et de votre rythme.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Le Rath Yatra de Puri met à l’honneur Jagannath, Balabhadra et Subhadra sur leurs chars. Le festival de danse de Konark propose une autre expérience culturelle. Ces événements nécessitent des préparations différentes et un calendrier confirmé.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const CHHATTISGARH_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'La fonte à cire perdue, souvent désignée par le terme dhokra, transforme le métal en objets aux silhouettes expressives. Le bois, le bambou et les textiles complètent cette découverte des matières et des gestes.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le riz est un repère important de la cuisine régionale. Pour une expérience plus personnelle, choisissez un repas commenté : les ingrédients, leur disponibilité et les habitudes de préparation en disent davantage qu’une longue liste de spécialités.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Les fêtes du Bastar sont liées aux traditions locales et à leurs lieux de culte. Nous privilégions une célébration dont le contexte peut être expliqué, avec un accueil organisé et un programme adapté aux usages des participants.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const ANDHRA_PRADESH_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Le Kuchipudi associe danse et récit. Les textiles Kalamkari permettent d’aborder le dessin, les motifs et les teintures. Une rencontre autour de ces pratiques complète utilement la visite des monuments.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le riz occupe une place importante dans la cuisine de l’Andhra. Les préparations varient entre le littoral et l’intérieur : demandez quelles recettes sont locales et précisez votre préférence pour les plats peu ou très pimentés.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Les célébrations des temples donnent un autre rythme aux villes de pèlerinage. Pour les découvrir, construisez le voyage autour d’un lieu et d’une cérémonie identifiés, en laissant du temps pour les déplacements et l’attente.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const TELANGANA_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les tissages de Pochampalli, Gadwal et Narayanapet montrent la place des textiles dans la région. Une rencontre peut porter sur le dessin, la préparation des fils et les étapes du travail, en privilégiant une explication par les artisans.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le biryani d’Hyderabad, l’Irani chai et le qubani ka meetha donnent plusieurs repères gustatifs. Les préparations du reste du Telangana ouvrent d’autres pistes : une étape culinaire peut ainsi dépasser les spécialités les plus connues de la capitale.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Bathukamma met notamment les compositions florales au cœur de la célébration. Bonalu relève d’une autre tradition dévotionnelle. Le calendrier et le lieu doivent être précisés avant de réserver une étape consacrée à ces rassemblements.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const TAMIL_NADU_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Le Bharatanatyam et la musique carnatique constituent deux fils majeurs de découverte. Les kolam, dessins réalisés au sol, donnent accès à une autre expression du quotidien. Une présentation expliquée permet de dépasser la simple observation.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Riz, lentilles et légumes structurent de nombreux repas, parfois servis sur une feuille de bananier. Le sambar et les chutneys accompagnent différentes préparations ; les cuisines végétariennes et non végétariennes varient selon les régions.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Pongal est lié aux récoltes ; Puthandu marque le Nouvel An tamoul. Natyanjali met la danse à l’honneur. Choisir l’un de ces rendez-vous permet de donner un fil culturel précis au séjour et de préparer les visites en conséquence.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const KERALA_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Kathakali, Mohiniyattam et Kalaripayattu donnent accès à des formes d’expression très différentes. Une présentation expliquée aide à comprendre les gestes, les costumes et la préparation, au-delà de la seule beauté du spectacle.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'La noix de coco, le riz et les épices traversent les cuisines du Kerala. Le sadya réunit plusieurs préparations dans un repas ; l’appam permet une autre découverte. Les habitudes du littoral et de l’intérieur enrichissent le parcours.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Onam et Thrissur Pooram occupent des places distinctes dans le calendrier culturel. Les foules, les déplacements et le déroulement des manifestations doivent être intégrés au programme si vous souhaitez consacrer une étape à une célébration.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const KARNATAKA_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Le Yakshagana associe récit, musique, costumes et jeu scénique. Les sculptures des temples et les objets artisanaux ouvrent d’autres pistes : choisissez une représentation ou une rencontre en fonction de ce que vous voulez comprendre.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Bisi bele bath, ragi mudde et dosa montrent la variété des préparations de céréales. Les cuisines changent entre les villes, les plateaux et le littoral ; une découverte gustative peut donc accompagner le parcours géographique.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Mysuru Dasara transforme la ville autour de ses traditions royales et religieuses. Ugadi marque un autre temps du calendrier. Si une fête motive le voyage, commencez par elle et adaptez ensuite les autres étapes.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const MAHARASHTRA_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'L’art Warli représente notamment la vie et les rituels des communautés. Lavani et Tamasha associent musique, danse et narration. Une rencontre ou une représentation peut compléter les visites architecturales sans confondre ces expressions différentes.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Mumbai offre de nombreuses possibilités de découverte culinaire. Une promenade autour de quelques préparations, plutôt qu’une succession rapide d’adresses, permet d’échanger sur les ingrédients et de garder une expérience adaptée à vos goûts.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Les fêtes et les représentations culturelles peuvent orienter une étape urbaine ou rurale. Nous confirmons le calendrier lié au parcours choisi et prévoyons un programme qui laisse de la place aux temps d’attente et aux déplacements.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const MADHYA_PRADESH_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Le dhokra, travail du métal à cire perdue, fait partie des pratiques artisanales évoquées pour la région. Les objets permettent d’aborder les représentations et les usages des communautés, avec une lecture qui respecte leurs différences.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Pour découvrir la cuisine, gardez du temps dans les marchés et autour d’un repas local. À Bhopal, la promenade dans les vieux quartiers peut se prolonger par une dégustation choisie selon vos envies et vos préférences alimentaires.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Les temples, les villes et les villages n’ont pas tous le même calendrier. Nous précisons les manifestations correspondant à vos étapes avant de proposer une rencontre ou une soirée culturelle, afin de donner à l’expérience un contexte réel.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const GUJARAT_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les danses garba et dandiya occupent une place importante lors de Navratri. Dans le Kutch, la découverte des objets et des textiles mérite du temps : comprendre une technique apporte davantage qu’un simple passage dans une boutique.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Un thali gujarati permet de goûter plusieurs préparations végétariennes au même repas. Dhokla, khandvi et undhiyu donnent un aperçu de cette cuisine, dont les associations de goûts varient selon les lieux et les familles.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Navratri et le Rann Utsav constituent deux pistes très différentes : l’une met l’accent sur la danse et la dévotion, l’autre sur le paysage et les expressions culturelles du Kutch. Le choix dépend de votre curiosité.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];


const ASSAM_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Le japi, couvre-chef en bambou, et le xorai, objet cérémoniel en métal, racontent des usages autant que des savoir-faire. Les danses et les chants de Bihu donnent aussi accès à une culture vivante.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le masor tenga est une préparation de poisson à la saveur acidulée. Les pitha accompagnent les moments de partage ; le thé constitue un autre fil de découverte, particulièrement autour de Dibrugarh et de ses plantations.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Bihu marque des moments importants du calendrier agricole. Ambubachi, à Guwahati, relève d’une autre tradition religieuse. Ces événements demandent des programmes différents : rencontres, spectacles et visites de sanctuaires ne se préparent pas de la même manière.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const MEGHALAYA_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Les ponts de racines vivantes témoignent d’un savoir-faire transmis et entretenu. Ils se découvrent avec respect : comprendre leur fonction et le travail nécessaire à leur maintien donne un sens à la marche qui y conduit.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Les repas se comprennent à l’échelle des communautés et des localités. Demandez quels ingrédients sont utilisés, notamment pour les plats de riz et les préparations de viande ou de légumes, plutôt que de chercher un menu unique pour tout l’État.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Shad Suk Mynsiem appartient aux traditions khasi ; Behdienkhlam est associé aux Pnar. Une célébration devient plus intéressante lorsque son histoire, ses participants et son déroulement vous sont expliqués avant la visite.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

const ARUNACHAL_PRADESH_DEFAULT_THEMES = [
  {
    theme_id: 'culture',
    eyebrow: 'LES GESTES ET LES RÉCITS',
    title: 'Arts, métiers et rencontres.',
    desc1: 'Le tissage, le travail du bambou, la sculpture sur bois et les tapis font partie de ses expressions artisanales. Les motifs se comprennent mieux lorsque leur créateur explique les usages de l’objet et son ancrage dans une communauté.',
    desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
    link_text: 'Découvrir les rencontres d’artisans',
    link_url: '/rencontres-artisans'
  },
  {
    theme_id: 'saveurs',
    eyebrow: 'DÉCOUVRIR AUSSI PAR LE GOÛT',
    title: 'À table, un autre récit du lieu.',
    desc1: 'Le riz, les légumes, le poisson et les pousses de bambou reviennent dans les cuisines locales. Dans certains secteurs himalayens, les momos et la thukpa offrent d’autres saveurs : les habitudes changent sensiblement d’une vallée à l’autre.',
    desc2: 'Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.',
    link_text: '',
    link_url: ''
  },
  {
    theme_id: 'fetes',
    eyebrow: 'LES TEMPS FORTS DU CALENDRIER',
    title: 'Fêtes et traditions vivantes.',
    desc1: 'Losar, Dree, Mopin et Solung appartiennent à des traditions distinctes. Choisir une fête suppose donc de choisir aussi une vallée et une communauté. Les dates et les conditions d’accueil doivent être confirmées avant d’organiser une visite.',
    desc2: 'Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.',
    link_text: 'Explorer les inspirations culturelles',
    link_url: '/inspirations'
  }
];

function getRegionDefaultThemes(region) {
  if (region === 'mizoram') {
    return MANIPUR_DEFAULT_THEMES;
  }
  if (region === 'manipur') {
    return MANIPUR_DEFAULT_THEMES;
  }
  if (region === 'nagaland') {
    return NAGALAND_DEFAULT_THEMES;
  }
  if (region === 'arunachal-pradesh') {
    return ARUNACHAL_PRADESH_DEFAULT_THEMES;
  }
  if (region === 'assam') {
    return ASSAM_DEFAULT_THEMES;
  }
  if (region === 'meghalaya') {
    return MEGHALAYA_DEFAULT_THEMES;
  }
  if (region === 'gujarat') {
    return GUJARAT_DEFAULT_THEMES;
  }
  if (region === 'madhya-pradesh') {
    return MADHYA_PRADESH_DEFAULT_THEMES;
  }
  if (region === 'maharashtra') {
    return MAHARASHTRA_DEFAULT_THEMES;
  }
  if (region === 'karnataka') {
    return KARNATAKA_DEFAULT_THEMES;
  }
  if (region === 'kerala') {
    return KERALA_DEFAULT_THEMES;
  }
  if (region === 'tamil-nadu') {
    return TAMIL_NADU_DEFAULT_THEMES;
  }
  if (region === 'telangana') {
    return TELANGANA_DEFAULT_THEMES;
  }
  if (region === 'andhra-pradesh') {
    return ANDHRA_PRADESH_DEFAULT_THEMES;
  }
  if (region === 'chhattisgarh') {
    return CHHATTISGARH_DEFAULT_THEMES;
  }
  if (region === 'west-bengal') {
    return WEST_BENGAL_DEFAULT_THEMES;
  }
  if (region === 'odisha') {
    return ODISHA_DEFAULT_THEMES;
  }
  if (region === 'haryana') {
    return HARYANA_DEFAULT_THEMES;
  }
  if (region === 'punjab') {
    return PUNJAB_DEFAULT_THEMES;
  }
  if (region === 'himachal-pradesh') {
    return HIMACHAL_PRADESH_DEFAULT_THEMES;
  }
  if (region === 'uttarakhand') {
    return UTTARAKHAND_DEFAULT_THEMES;
  }
  if (region === 'uttar-pradesh') {
    return UTTAR_PRADESH_DEFAULT_THEMES;
  }
  if (region === 'bihar') {
    return BIHAR_DEFAULT_THEMES;
  }
  if (region === 'jharkhand') {
    return JHARKHAND_DEFAULT_THEMES;
  }
  return RAJASTHAN_DEFAULT_THEMES;
}

const HARYANA_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour des visites de plaine ; prévoir les brumes hivernales dans les trajets.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Intégrer une ou deux haltes cohérentes à un voyage vers le Punjab ou l’Himachal. Éviter les détours qui ajoutent une journée de route pour une seule visite.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const PUNJAB_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour la plaine ; tenir compte des brumes et de l’affluence des fêtes.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Construire le séjour autour d’Amritsar, avec une étape rurale choisie. Respecter les consignes du sanctuaire et aborder les lieux de mémoire avec leur contexte historique.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const RAJASTHAN_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour une première traversée ; les journées et les nuits n’ont pas toujours la même température.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Choisir trois ou quatre bases selon la durée. Ajouter des villages qui s’inscrivent réellement sur la route, plutôt que des détours dictés par une longue liste de sites.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const HIMACHAL_PRADESH_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'Printemps et automne pour plusieurs vallées basses ; la haute montagne exige un calendrier spécifique.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Choisir une vallée principale et limiter les changements de base. Faire confirmer l’état des routes avant d’inclure le Spiti ou des cols élevés.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const UTTARAKHAND_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'Printemps et automne pour plusieurs vallées ; les sites élevés demandent un calendrier spécifique.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Associer les rives du Gange à une vallée choisie. Pour les marches, préciser durée et dénivelé, et faire confirmer l’ouverture des routes avant de réserver.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const UTTAR_PRADESH_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour la plaine ; tenir compte des brumes, des fêtes et de l’affluence.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Choisir deux ou trois villes et utiliser des liaisons adaptées. À Varanasi, laisser des moments libres pour marcher et éviter les photographies intrusives lors des rites.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const BIHAR_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février, en tenant compte des brumes et du calendrier des lieux de pèlerinage.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Construire une boucle courte autour de Bodhgaya, Rajgir et Nalanda. Garder Patna comme une vraie étape si ses musées vous intéressent.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const JHARKHAND_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'La saison fraîche est un point de départ pour les sorties sur les plateaux ; ajuster les visites de cascades aux accès.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Construire un parcours court autour d’une base. Organiser les rencontres artistiques avec des ateliers identifiés et demander l’accord avant de photographier.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const WEST_BENGAL_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'La saison fraîche pour Kolkata et le delta ; vérifier séparément la période choisie pour les collines.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Explorer Kolkata par quartiers, puis choisir Darjeeling ou les Sundarbans. Pour le delta, privilégier une petite organisation attentive aux milieux et aux habitants.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const ODISHA_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour un parcours culturel et côtier ; confirmer les sorties sur la lagune selon la saison.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Vérifier les règles de visite des temples, certains espaces n’étant pas accessibles à tous. Prévoir un atelier et une sortie nature sans remplir chaque journée.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const CHHATTISGARH_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'La saison fraîche est une base pour les visites ; choisir la période des cascades selon l’effet recherché et les accès.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Vérifier les conditions locales et les itinéraires avec un interlocuteur sur place. Privilégier les ateliers qui accueillent des visiteurs, sans visite improvisée des communautés.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const ANDHRA_PRADESH_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour un premier parcours côtier ; les collines demandent une préparation distincte.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Relier une ville côtière à une étape patrimoniale plutôt que parcourir tout l’État. Prévoir les réservations et les conditions de visite des grands temples.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const TELANGANA_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour les visites de ville et les sites de l’intérieur.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Réserver des demi-journées distinctes à la vieille ville et à Golconda. Ajouter Warangal si le temps permet une étape complète, avec les visites réparties sans précipitation.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const TAMIL_NADU_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De janvier à mars comme première piste ; la côte reçoit aussi des pluies en fin d’année.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Choisir un axe côtier puis quelques villes de temple. Respecter les règles de chaque sanctuaire et prévoir du temps pour un atelier de bronze ou un marché.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const KERALA_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour une première combinaison côte–collines ; la mousson demande un programme différent.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Prévoir Kochi, une zone de backwaters et une seule base dans les collines. Discuter précisément du type de bateau et de la durée de navigation.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const KARNATAKA_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour un premier parcours patrimonial ; ajuster les collines et le littoral séparément.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Choisir une boucle autour de Mysuru et des temples, ou un axe vers Hampi. Ajouter le Coorg si vous souhaitez ralentir, plutôt que cumuler tous les sites.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const MAHARASHTRA_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour un parcours associant villes et patrimoine ; le littoral se prépare selon la météo.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Réserver plusieurs moments à Mumbai, puis choisir les grottes ou la côte. Pour Ajanta et Ellora, vérifier les jours d’ouverture et éviter une visite précipitée des deux sites.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const MADHYA_PRADESH_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février pour les visites culturelles ; confirmer les périodes et réservations des parcs séparément.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Associer deux pôles patrimoniaux et, si souhaité, un seul parc. Prévoir du temps sur place et ne jamais bâtir une étape sur la promesse de voir un tigre.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const GUJARAT_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à février est une première base pour un parcours culturel et le Kutch.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Choisir entre une boucle Ahmedabad–Kutch et un parcours dans la péninsule, ou prévoir davantage de temps pour combiner les deux. Confirmer les sorties en réserve.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};


const ASSAM_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'De novembre à mars comme première piste ; confirmer séparément l’ouverture des réserves et les traversées.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Choisir un parc et une zone culturelle. Prévoir les nuits près des lieux visités afin de limiter les allers-retours depuis Guwahati.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const MEGHALAYA_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'L’automne et la saison fraîche sont des pistes pour marcher ; la mousson transforme fortement les paysages et les accès.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Prévoir une base à Shillong et une autre près des marches choisies. Adapter les journées au dénivelé et éviter d’ajouter Dawki comme simple aller-retour pressé.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

const ARUNACHAL_PRADESH_DEFAULT_PREPARATION = {
  eyebrow: 'VOTRE VOYAGE, À VOTRE RYTHME',
  title: 'Les repères pour préparer.',
  art1_title: 'Choisir la période',
  art1_desc1: 'Le printemps et l’automne sont des points de départ à discuter selon la vallée et l’état des routes.',
  art1_desc2: 'La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.',
  art1_link_text: 'Comprendre les saisons',
  art1_link_url: '/quand-partir-inde',
  art2_title: 'Dessiner le parcours',
  art2_desc1: 'Faire vérifier les autorisations, les conditions d’accès et la faisabilité des étapes avant toute réservation. Garder une marge pour les trajets en montagne.',
  art2_desc2: 'Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.',
  art2_link_text: 'Parlons de votre voyage',
  art2_link_url: '/creer-mon-voyage'
};

function getRegionDefaultPreparation(region) {
  if (region === 'mizoram') {
    return MANIPUR_DEFAULT_PREPARATION;
  }
  if (region === 'manipur') {
    return MANIPUR_DEFAULT_PREPARATION;
  }
  if (region === 'nagaland') {
    return NAGALAND_DEFAULT_PREPARATION;
  }
  if (region === 'arunachal-pradesh') {
    return ARUNACHAL_PRADESH_DEFAULT_PREPARATION;
  }
  if (region === 'assam') {
    return ASSAM_DEFAULT_PREPARATION;
  }
  if (region === 'meghalaya') {
    return MEGHALAYA_DEFAULT_PREPARATION;
  }
  if (region === 'gujarat') {
    return GUJARAT_DEFAULT_PREPARATION;
  }
  if (region === 'madhya-pradesh') {
    return MADHYA_PRADESH_DEFAULT_PREPARATION;
  }
  if (region === 'maharashtra') {
    return MAHARASHTRA_DEFAULT_PREPARATION;
  }
  if (region === 'karnataka') {
    return KARNATAKA_DEFAULT_PREPARATION;
  }
  if (region === 'kerala') {
    return KERALA_DEFAULT_PREPARATION;
  }
  if (region === 'tamil-nadu') {
    return TAMIL_NADU_DEFAULT_PREPARATION;
  }
  if (region === 'telangana') {
    return TELANGANA_DEFAULT_PREPARATION;
  }
  if (region === 'andhra-pradesh') {
    return ANDHRA_PRADESH_DEFAULT_PREPARATION;
  }
  if (region === 'chhattisgarh') {
    return CHHATTISGARH_DEFAULT_PREPARATION;
  }
  if (region === 'odisha') {
    return ODISHA_DEFAULT_PREPARATION;
  }
  if (region === 'west-bengal') {
    return WEST_BENGAL_DEFAULT_PREPARATION;
  }
  if (region === 'haryana') {
    return HARYANA_DEFAULT_PREPARATION;
  }
  if (region === 'punjab') {
    return PUNJAB_DEFAULT_PREPARATION;
  }
  if (region === 'himachal-pradesh') {
    return HIMACHAL_PRADESH_DEFAULT_PREPARATION;
  }
  if (region === 'uttarakhand') {
    return UTTARAKHAND_DEFAULT_PREPARATION;
  }
  if (region === 'uttar-pradesh') {
    return UTTAR_PRADESH_DEFAULT_PREPARATION;
  }
  if (region === 'bihar') {
    return BIHAR_DEFAULT_PREPARATION;
  }
  if (region === 'jharkhand') {
    return JHARKHAND_DEFAULT_PREPARATION;
  }
  return RAJASTHAN_DEFAULT_PREPARATION;
}

const UTTARAKHAND_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Rishikesh et Almora proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const HIMACHAL_PRADESH_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Shimla et Manali proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const PUNJAB_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Amritsar et le Temple d’Or et Kapurthala proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const HARYANA_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Kurukshetra et Gurugram proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const RAJASTHAN_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',  
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Jaipur et Udaipur proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const UTTAR_PRADESH_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Agra et le Taj Mahal et Mathura et Vrindavan proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const BIHAR_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Patna et Bodh Gaya et le temple de la Mahabodhi proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const JHARKHAND_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Ranchi et ses paysages de cascades et Jamshedpur proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const WEST_BENGAL_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Kolkata et Kalimpong proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const ODISHA_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Bhubaneswar et Udayagiri et Khandagiri proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const CHHATTISGARH_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Jagdalpur et La vallée de Kanger proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const ANDHRA_PRADESH_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Amaravati et Visakhapatnam proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const TELANGANA_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Hyderabad et Ramappa proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const TAMIL_NADU_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Mamallapuram et Madurai et le temple de Meenakshi proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const KERALA_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Kochi et Munnar proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const KARNATAKA_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Hampi et Badami proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const MAHARASHTRA_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Ajanta et Mumbai proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const MADHYA_PRADESH_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Bhopal et Orchha proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const GUJARAT_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Ahmedabad et Dwarka proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};


const ASSAM_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Guwahati et Sivasagar et l’héritage ahom proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const MEGHALAYA_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Shillong et Sohra proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

const ARUNACHAL_PRADESH_DEFAULT_QUESTIONS = {
  eyebrow: 'POUR PRÉCISER VOS ENVIES',
  title: 'Deux questions avant de partir.',
  q1_title: 'Quelles étapes choisir pour une première découverte ?',
  q1_desc: 'Tawang et Itanagar proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.',
  q2_title: 'Faut-il suivre exactement les lieux de ce guide ?',
  q2_desc: 'Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.'
};

function getRegionDefaultQuestions(region) {
  if (region === 'mizoram') {
    return MANIPUR_DEFAULT_QUESTIONS;
  }
  if (region === 'manipur') {
    return MANIPUR_DEFAULT_QUESTIONS;
  }
  if (region === 'nagaland') {
    return NAGALAND_DEFAULT_QUESTIONS;
  }
  if (region === 'arunachal-pradesh') {
    return ARUNACHAL_PRADESH_DEFAULT_QUESTIONS;
  }
  if (region === 'assam') {
    return ASSAM_DEFAULT_QUESTIONS;
  }
  if (region === 'meghalaya') {
    return MEGHALAYA_DEFAULT_QUESTIONS;
  }
  if (region === 'gujarat') {
    return GUJARAT_DEFAULT_QUESTIONS;
  }
  if (region === 'madhya-pradesh') {
    return MADHYA_PRADESH_DEFAULT_QUESTIONS;
  }
  if (region === 'maharashtra') {
    return MAHARASHTRA_DEFAULT_QUESTIONS;
  }
  if (region === 'karnataka') {
    return KARNATAKA_DEFAULT_QUESTIONS;
  }
  if (region === 'kerala') {
    return KERALA_DEFAULT_QUESTIONS;
  }
  if (region === 'tamil-nadu') {
    return TAMIL_NADU_DEFAULT_QUESTIONS;
  }
  if (region === 'telangana') {
    return TELANGANA_DEFAULT_QUESTIONS;
  }
  if (region === 'andhra-pradesh') {
    return ANDHRA_PRADESH_DEFAULT_QUESTIONS;
  }
  if (region === 'chhattisgarh') {
    return CHHATTISGARH_DEFAULT_QUESTIONS;
  }
  if (region === 'odisha') {
    return ODISHA_DEFAULT_QUESTIONS;
  }
  if (region === 'west-bengal') {
    return WEST_BENGAL_DEFAULT_QUESTIONS;
  }
  if (region === 'haryana') {
    return HARYANA_DEFAULT_QUESTIONS;
  }
  if (region === 'punjab') {
    return PUNJAB_DEFAULT_QUESTIONS;
  }
  if (region === 'himachal-pradesh') {
    return HIMACHAL_PRADESH_DEFAULT_QUESTIONS;
  }
  if (region === 'uttarakhand') {
    return UTTARAKHAND_DEFAULT_QUESTIONS;
  }
  if (region === 'uttar-pradesh') {
    return UTTAR_PRADESH_DEFAULT_QUESTIONS;
  }
  if (region === 'bihar') {
    return BIHAR_DEFAULT_QUESTIONS;
  }
  if (region === 'jharkhand') {
    return JHARKHAND_DEFAULT_QUESTIONS;
  }
  return RAJASTHAN_DEFAULT_QUESTIONS;
}

const PUNJAB_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Odisha',
  nav1_url: '/destination-odisha',
  nav2_text: 'Rajasthan',
  nav2_url: '/destination-rajasthan',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Punjab · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/punjab',
  source2_text: 'Amritsar et le Temple d’Or',
  source2_url: 'https://www.incredibleindia.gov.in/en/punjab/amritsar',
  source3_text: 'Patiala, l’héritage d’une cour princière',
  source3_url: 'https://www.incredibleindia.gov.in/en/punjab/patiala',
  source4_text: 'Kapurthala, des influences architecturales croisées',
  source4_url: 'https://www.incredibleindia.gov.in/en/punjab/kapurthala',
  source5_text: 'Pathankot, une porte vers les piémonts',
  source5_url: 'https://www.incredibleindia.gov.in/en/punjab/pathankot'
};

const HARYANA_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Gujarat',
  nav1_url: '/destination-gujarat',
  nav2_text: 'Himachal Pradesh',
  nav2_url: '/destination-himachal-pradesh',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Haryana · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/haryana',
  source2_text: 'Kurukshetra, les récits de la Bhagavad-Gita',
  source2_url: 'https://www.incredibleindia.gov.in/en/haryana/kurukshetra',
  source3_text: 'Gurugram, un autre visage de l’Haryana',
  source3_url: 'https://www.incredibleindia.gov.in/en/haryana/gurugram',
  source4_text: 'Brahma Sarovar, un paysage de pèlerinage',
  source4_url: 'https://www.incredibleindia.gov.in/en/haryana/kurukshetra/brahma-sarovar',
  source5_text: 'Le Heritage Transport Museum',
  source5_url: 'https://www.incredibleindia.gov.in/en/haryana/gurugram/heritage-transport-museum'
};

const RAJASTHAN_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Punjab',
  nav1_url: '/destination-punjab',
  nav2_text: 'Sikkim',
  nav2_url: '/destination-sikkim',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Rajasthan · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/rajasthan',
  source2_text: 'Jaipur, une capitale organisée',
  source2_url: 'https://www.incredibleindia.gov.in/en/rajasthan/jaipur',
  source3_text: 'Jodhpur, autour de Mehrangarh',
  source3_url: 'https://www.incredibleindia.gov.in/en/rajasthan/jodhpur',
  source4_text: 'Udaipur, les lacs et la mémoire du Mewar',
  source4_url: 'https://www.incredibleindia.gov.in/en/rajasthan/udaipur',
  source5_text: 'Jaisalmer, la ville et les paysages du Thar',
  source5_url: 'https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer'
};

const HIMACHAL_PRADESH_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Haryana',
  nav1_url: '/destination-haryana',
  nav2_text: 'Jharkhand',
  nav2_url: '/destination-jharkhand',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Himachal Pradesh · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh',
  source2_text: 'Shimla, la mémoire d’une capitale d’été',
  source2_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla',
  source3_text: 'Dharamshala et McLeod Ganj',
  source3_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/dharamshala',
  source4_text: 'Manali, dans la vallée de Kullu',
  source4_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/manali',
  source5_text: 'Chamba, temples et mémoire d’une vallée',
  source5_url: 'https://www.incredibleindia.gov.in/en/himachal-pradesh/chamba'
};

const UTTARAKHAND_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Uttar Pradesh',
  nav1_url: '/destination-uttar-pradesh',
  nav2_text: 'Bengale occidental',
  nav2_url: '/destination-west-bengal',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Uttarakhand · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/uttarakhand',
  source2_text: 'Rishikesh, le Gange et les ashrams',
  source2_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh',
  source3_text: 'Haridwar et les traditions du fleuve',
  source3_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/haridwar',
  source4_text: 'Almora, une entrée vers le Kumaon',
  source4_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/almora',
  source5_text: 'Mussoorie, les reliefs et la mémoire d’une station',
  source5_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/mussoorie'
};

const UTTAR_PRADESH_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Tripura',
  nav1_url: '/destination-tripura',
  nav2_text: 'Uttarakhand',
  nav2_url: '/destination-uttarakhand',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Uttar Pradesh · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh',
  source2_text: 'Agra et le Taj Mahal',
  source2_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/agra/taj-mahal',
  source3_text: 'Varanasi, le Gange et la vie des quartiers',
  source3_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi',
  source4_text: 'Lucknow, la culture d’Awadh',
  source4_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/lucknow',
  source5_text: 'Mathura et Vrindavan, les traditions de Krishna',
  source5_url: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/mathura'
};

const BIHAR_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Assam',
  nav1_url: '/destination-assam',
  nav2_text: 'Chhattisgarh',
  nav2_url: '/destination-chhattisgarh',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Bihar · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/bihar',
  source2_text: 'Patna, de Pataliputra à la ville actuelle',
  source2_url: 'https://www.incredibleindia.gov.in/en/bihar/patna',
  source3_text: 'Bodh Gaya et le temple de la Mahabodhi',
  source3_url: 'https://www.incredibleindia.gov.in/en/bihar/gaya/mahabodhi-temple',
  source4_text: 'Gaya, les traditions de la Phalgu',
  source4_url: 'https://www.incredibleindia.gov.in/en/bihar/gaya',
  source5_text: 'Arrah, patrimoine et mémoire',
  source5_url: 'https://www.incredibleindia.gov.in/en/bihar/arrah'
};

const JHARKHAND_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Himachal Pradesh',
  nav1_url: '/destination-himachal-pradesh',
  nav2_text: 'Karnataka',
  nav2_url: '/destination-karnataka',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Jharkhand · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/jharkhand',
  source2_text: 'Ranchi et ses paysages de cascades',
  source2_url: 'https://www.incredibleindia.gov.in/en/jharkhand/ranchi',
  source3_text: 'Deoghar et le sanctuaire de Baidyanath',
  source3_url: 'https://www.incredibleindia.gov.in/en/jharkhand/deoghar',
  source4_text: 'Jamshedpur, histoire industrielle et espaces verts',
  source4_url: 'https://www.incredibleindia.gov.in/en/jharkhand/jamshedpur',
  source5_text: 'Dassam, les cascades de la Kanchi',
  source5_url: 'https://www.incredibleindia.gov.in/en/jharkhand/ranchi/dassam-falls'
};

const WEST_BENGAL_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Uttarakhand',
  nav1_url: '/destination-uttarakhand',
  nav2_text: 'Îles Andaman-et-Nicobar',
  nav2_url: '/destination-andaman-and-nicobar-islands',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Bengale occidental · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/west-bengal',
  source2_text: 'Kolkata, patrimoine et création',
  source2_url: 'https://www.incredibleindia.gov.in/en/west-bengal/kolkata',
  source3_text: 'Darjeeling, le thé et le chemin de fer',
  source3_url: 'https://www.incredibleindia.gov.in/en/west-bengal/darjeeling',
  source4_text: 'Kalimpong, les cultures des collines',
  source4_url: 'https://www.incredibleindia.gov.in/en/west-bengal/kalimpong',
  source5_text: 'Le Victoria Memorial, architecture et collections',
  source5_url: 'https://www.incredibleindia.gov.in/en/west-bengal/kolkata/victoria-memorial'
};

const ODISHA_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Nagaland',
  nav1_url: '/destination-nagaland',
  nav2_text: 'Punjab',
  nav2_url: '/destination-punjab',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Odisha · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/odisha',
  source2_text: 'Bhubaneswar, architecture et vie religieuse',
  source2_url: 'https://www.incredibleindia.gov.in/en/odisha/bhubaneswar',
  source3_text: 'Puri, pèlerinage et littoral',
  source3_url: 'https://www.incredibleindia.gov.in/en/odisha/puri',
  source4_text: 'Udayagiri et Khandagiri, les grottes jaïnes',
  source4_url: 'https://www.incredibleindia.gov.in/en/odisha/bhubaneswar/khandagiri-and-udayagiri-caves',
  source5_text: 'Cuttack, patrimoine et filigrane d’argent',
  source5_url: 'https://www.incredibleindia.gov.in/en/odisha/cuttack'
};

const CHHATTISGARH_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Bihar',
  nav1_url: '/destination-bihar',
  nav2_text: 'Goa',
  nav2_url: '/destination-goa',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Chhattisgarh · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh',
  source2_text: 'Jagdalpur, une entrée vers le Bastar',
  source2_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur',
  source3_text: 'Raipur, entre patrimoine et ville contemporaine',
  source3_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/raipur',
  source4_text: 'La vallée de Kanger, un milieu forestier',
  source4_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur/kanger-valley-national-park',
  source5_text: 'Bilaspur, temples et paysages de l’intérieur',
  source5_url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/bilaspur'
};

const ANDHRA_PRADESH_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Puducherry',
  nav1_url: '/destination-puducherry',
  nav2_text: 'Arunachal Pradesh',
  nav2_url: '/destination-arunachal-pradesh',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Andhra Pradesh · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh',
  source2_text: 'Amaravati, mémoire bouddhique',
  source2_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/amaravati',
  source3_text: 'Tirupati et les collines de Tirumala',
  source3_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/tirupati',
  source4_text: 'Visakhapatnam, le littoral et les reliefs',
  source4_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/visakhapatnam',
  source5_text: 'Anantapur, une autre histoire de l’Andhra',
  source5_url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/anantapur'
};

const TELANGANA_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Tamil Nadu',
  nav1_url: '/destination-tamil-nadu',
  nav2_text: 'Tripura',
  nav2_url: '/destination-tripura',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Telangana · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/telangana',
  source2_text: 'Hyderabad, les quartiers et les héritages du Deccan',
  source2_url: 'https://www.incredibleindia.gov.in/en/telangana/hyderabad',
  source3_text: 'Golconda, comprendre une forteresse',
  source3_url: 'https://www.incredibleindia.gov.in/en/telangana/hyderabad/golconda-fort',
  source4_text: 'Ramappa, un temple de l’époque kakatiya',
  source4_url: 'https://www.incredibleindia.gov.in/en/telangana/warangal/ramappa-temple',
  source5_text: 'Warangal, les vestiges des Kakatiya',
  source5_url: 'https://www.incredibleindia.gov.in/en/telangana/warangal/warangal-fort'
};

const TAMIL_NADU_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Sikkim',
  nav1_url: '/destination-sikkim',
  nav2_text: 'Telangana',
  nav2_url: '/destination-telangana',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Tamil Nadu · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu',
  source2_text: 'Mamallapuram, les sculptures pallava',
  source2_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/mamallapuram',
  source3_text: 'Thanjavur, architecture et traditions artistiques',
  source3_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/thanjavur',
  source4_text: 'Madurai et le temple de Meenakshi',
  source4_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai/meenakshi-amman-temple',
  source5_text: 'Ooty et les paysages des Nilgiri',
  source5_url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/ooty'
};

const KERALA_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Karnataka',
  nav1_url: '/destination-karnataka',
  nav2_text: 'Madhya Pradesh',
  nav2_url: '/destination-madhya-pradesh',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Kerala · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/kerala',
  source2_text: 'Kochi, un port ouvert aux échanges',
  source2_url: 'https://www.incredibleindia.gov.in/en/kerala/kochi',
  source3_text: 'Kumarakom et le lac Vembanad',
  source3_url: 'https://www.incredibleindia.gov.in/en/kerala/kumarakom',
  source4_text: 'Munnar, collines et plantations de thé',
  source4_url: 'https://www.incredibleindia.gov.in/en/kerala/munnar',
  source5_text: 'Wayanad, collines et paysages agricoles',
  source5_url: 'https://www.incredibleindia.gov.in/en/kerala/wayanad'
};

const KARNATAKA_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Jharkhand',
  nav1_url: '/destination-jharkhand',
  nav2_text: 'Kerala',
  nav2_url: '/destination-kerala',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Karnataka · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/karnataka',
  source2_text: 'Hampi, la mémoire de Vijayanagara',
  source2_url: 'https://www.incredibleindia.gov.in/en/karnataka/hampi',
  source3_text: 'Mysuru, palais et traditions urbaines',
  source3_url: 'https://www.incredibleindia.gov.in/en/karnataka/mysuru',
  source4_text: 'Badami, temples rupestres et grès rouge',
  source4_url: 'https://www.incredibleindia.gov.in/en/karnataka/badami',
  source5_text: 'Bengaluru, jardins et ville contemporaine',
  source5_url: 'https://www.incredibleindia.gov.in/en/karnataka/bengaluru'
};

const MAHARASHTRA_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Madhya Pradesh',
  nav1_url: '/destination-madhya-pradesh',
  nav2_text: 'Manipur',
  nav2_url: '/destination-manipur',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Maharashtra · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/maharashtra',
  source2_text: 'Ajanta, peintures et récits bouddhiques',
  source2_url: 'https://www.incredibleindia.gov.in/en/maharashtra/jalgaon/ajanta-caves',
  source3_text: 'Ellora, plusieurs traditions dans la roche',
  source3_url: 'https://www.incredibleindia.gov.in/en/maharashtra/chhatrapati-sambhaji-nagar/ellora-caves',
  source4_text: 'Mumbai, une métropole au bord de la mer',
  source4_url: 'https://www.incredibleindia.gov.in/en/maharashtra/mumbai',
  source5_text: 'Pune, histoire marathe et vie urbaine',
  source5_url: 'https://www.incredibleindia.gov.in/en/maharashtra/pune'
};

const MADHYA_PRADESH_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Kerala',
  nav1_url: '/destination-kerala',
  nav2_text: 'Maharashtra',
  nav2_url: '/destination-maharashtra',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Madhya Pradesh · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh',
  source2_text: 'Bhopal, les lacs et les vieux quartiers',
  source2_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/bhopal',
  source3_text: 'Khajuraho, regarder les récits sculptés',
  source3_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/khajuraho',
  source4_text: 'Orchha, les palais et la Betwa',
  source4_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/orchha',
  source5_text: 'Sanchi, les récits bouddhiques dans la pierre',
  source5_url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/bhopal/sanchi-stupa'
};

const GUJARAT_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Goa',
  nav1_url: '/destination-goa',
  nav2_text: 'Haryana',
  nav2_url: '/destination-haryana',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Gujarat · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/gujarat',
  source2_text: 'Ahmedabad, une ville historique habitée',
  source2_url: 'https://www.incredibleindia.gov.in/en/gujarat/ahmedabad',
  source3_text: 'Le Kutch, paysages salins et villages',
  source3_url: 'https://www.incredibleindia.gov.in/en/gujarat/kutch',
  source4_text: 'Dwarka, une ville de pèlerinage sur la côte',
  source4_url: 'https://www.incredibleindia.gov.in/en/gujarat/dwarka',
  source5_text: 'Vadodara, collections et héritage princier',
  source5_url: 'https://www.incredibleindia.gov.in/en/gujarat/vadodara'
};


const ASSAM_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Arunachal Pradesh',
  nav1_url: '/destination-arunachal-pradesh',
  nav2_text: 'Bihar',
  nav2_url: '/destination-bihar',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Assam · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/assam',
  source2_text: 'Guwahati, sur le Brahmapoutre',
  source2_url: 'https://www.incredibleindia.gov.in/en/assam/guwahati',
  source3_text: 'Dibrugarh, au pays du thé',
  source3_url: 'https://www.incredibleindia.gov.in/en/assam/dibrugarh',
  source4_text: 'Sivasagar et l’héritage ahom',
  source4_url: 'https://www.incredibleindia.gov.in/en/assam/sivasagar',
  source5_text: 'Tezpur, le fleuve et les récits anciens',
  source5_url: 'https://www.incredibleindia.gov.in/en/assam/tezpur'
};

const MEGHALAYA_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Manipur',
  nav1_url: '/destination-manipur',
  nav2_text: 'Mizoram',
  nav2_url: '/destination-mizoram',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Meghalaya · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/meghalaya',
  source2_text: 'Shillong, une ville de collines',
  source2_url: 'https://www.incredibleindia.gov.in/en/meghalaya/shillong',
  source3_text: 'Sohra, les paysages façonnés par la pluie',
  source3_url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee',
  source4_text: 'Les ponts de racines vivantes',
  source4_url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee/double-decker-living-root-bridge',
  source5_text: 'Le Don Bosco Museum, comprendre le nord-est',
  source5_url: 'https://www.incredibleindia.gov.in/en/meghalaya/shillong/don-bosco-museum'
};

const ARUNACHAL_PRADESH_DEFAULT_MORE = {
  eyebrow: 'POURSUIVRE LA DÉCOUVERTE',
  title: 'D’autres visages de l’Inde.',
  nav1_text: 'Andhra Pradesh',
  nav1_url: '/destination-andhra-pradesh',
  nav2_text: 'Assam',
  nav2_url: '/destination-assam',
  nav3_text: 'Revenir à la carte',
  nav3_url: '/destinations',
  description:
    'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.',
  source1_text: 'Arunachal Pradesh · vue d’ensemble',
  source1_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh',
  source2_text: 'Tawang, un paysage de monastères',
  source2_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/tawang',
  source3_text: 'Mechuka, la vallée du Siyom',
  source3_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/mechuka',
  source4_text: 'Itanagar, une porte d’entrée culturelle',
  source4_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/itanagar',
  source5_text: 'Ziro, les rizières et les villages apatani',
  source5_url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/ziro'
};

function getRegionDefaultMore(region) {
  if (region === 'mizoram') {
    return MIZORAM_DEFAULT_MORE;
  }
  if (region === 'manipur') {
    return MANIPUR_DEFAULT_MORE;
  }
  if (region === 'nagaland') {
    return NAGALAND_DEFAULT_MORE;
  }
  if (region === 'arunachal-pradesh') {
    return ARUNACHAL_PRADESH_DEFAULT_MORE;
  }
  if (region === 'assam') {
    return ASSAM_DEFAULT_MORE;
  }
  if (region === 'meghalaya') {
    return MEGHALAYA_DEFAULT_MORE;
  }
  if (region === 'gujarat') {
    return GUJARAT_DEFAULT_MORE;
  }
  if (region === 'madhya-pradesh') {
    return MADHYA_PRADESH_DEFAULT_MORE;
  }
  if (region === 'maharashtra') {
    return MAHARASHTRA_DEFAULT_MORE;
  }
  if (region === 'karnataka') {
    return KARNATAKA_DEFAULT_MORE;
  }
  if (region === 'kerala') {
    return KERALA_DEFAULT_MORE;
  }
  if (region === 'tamil-nadu') {
    return TAMIL_NADU_DEFAULT_MORE;
  }
  if (region === 'telangana') {
    return TELANGANA_DEFAULT_MORE;
  }
  if (region === 'andhra-pradesh') {
    return ANDHRA_PRADESH_DEFAULT_MORE;
  }
  if (region === 'chhattisgarh') {
    return CHHATTISGARH_DEFAULT_MORE;
  }
  if (region === 'odisha') {
    return ODISHA_DEFAULT_MORE;
  }
  if (region === 'west-bengal') {
    return WEST_BENGAL_DEFAULT_MORE;
  }
  if (region === 'haryana') {
    return HARYANA_DEFAULT_MORE;
  }
  if (region === 'punjab') {
    return PUNJAB_DEFAULT_MORE;
  }
  if (region === 'himachal-pradesh') {
    return HIMACHAL_PRADESH_DEFAULT_MORE;
  }
  if (region === 'uttarakhand') {
    return UTTARAKHAND_DEFAULT_MORE;
  }
  if (region === 'uttar-pradesh') {
    return UTTAR_PRADESH_DEFAULT_MORE;
  }
  if (region === 'bihar') {
    return BIHAR_DEFAULT_MORE;
  }
  if (region === 'jharkhand') {
    return JHARKHAND_DEFAULT_MORE;
  }
  return RAJASTHAN_DEFAULT_MORE;
}

const UTTARAKHAND_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si l’Uttarakhand devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const HIMACHAL_PRADESH_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si l’Himachal Pradesh devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const PUNJAB_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Punjab devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const HARYANA_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si l’Haryana devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const RAJASTHAN_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Rajasthan devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'Parlons de votre voyage',
  button_url: '/creer-mon-voyage'
};

const UTTAR_PRADESH_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si l’Uttar Pradesh devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const BIHAR_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Bihar devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'Parlons de votre voyage',
  button_url: '/creer-mon-voyage'
};

const JHARKHAND_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Jharkhand devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const WEST_BENGAL_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Bengale occidental devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const ODISHA_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si l’Odisha devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const CHHATTISGARH_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Chhattisgarh devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const ANDHRA_PRADESH_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si l’Andhra Pradesh devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const TELANGANA_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Telangana devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const TAMIL_NADU_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Tamil Nadu devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const KERALA_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Kerala devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const KARNATAKA_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Karnataka devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const MAHARASHTRA_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Maharashtra devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const MADHYA_PRADESH_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Madhya Pradesh devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const GUJARAT_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Gujarat devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};


const ASSAM_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si l’Assam devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const MEGHALAYA_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si le Meghalaya devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

const ARUNACHAL_PRADESH_DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Et si l’Arunachal Pradesh devenait votre prochain voyage ?',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  button_text: 'PARLONS DE VOTRE VOYAGE',
  button_url: '/creer-mon-voyage'
};

function getRegionDefaultCta(region) {
  if (region === 'mizoram') {
    return MIZORAM_DEFAULT_CTA;
  }
  if (region === 'manipur') {
    return MANIPUR_DEFAULT_CTA;
  }
  if (region === 'nagaland') {
    return NAGALAND_DEFAULT_CTA;
  }
  if (region === 'arunachal-pradesh') {
    return ARUNACHAL_PRADESH_DEFAULT_CTA;
  }
  if (region === 'assam') {
    return ASSAM_DEFAULT_CTA;
  }
  if (region === 'meghalaya') {
    return MEGHALAYA_DEFAULT_CTA;
  }
  if (region === 'gujarat') {
    return GUJARAT_DEFAULT_CTA;
  }
  if (region === 'madhya-pradesh') {
    return MADHYA_PRADESH_DEFAULT_CTA;
  }
  if (region === 'maharashtra') {
    return MAHARASHTRA_DEFAULT_CTA;
  }
  if (region === 'karnataka') {
    return KARNATAKA_DEFAULT_CTA;
  }
  if (region === 'kerala') {
    return KERALA_DEFAULT_CTA;
  }
  if (region === 'tamil-nadu') {
    return TAMIL_NADU_DEFAULT_CTA;
  }
  if (region === 'telangana') {
    return TELANGANA_DEFAULT_CTA;
  }
  if (region === 'andhra-pradesh') {
    return ANDHRA_PRADESH_DEFAULT_CTA;
  }
  if (region === 'chhattisgarh') {
    return CHHATTISGARH_DEFAULT_CTA;
  }
  if (region === 'odisha') {
    return ODISHA_DEFAULT_CTA;
  }
  if (region === 'west-bengal') {
    return WEST_BENGAL_DEFAULT_CTA;
  }
  if (region === 'bihar') {
    return BIHAR_DEFAULT_CTA;
  }
  if (region === 'jharkhand') {
    return JHARKHAND_DEFAULT_CTA;
  }
  if (region === 'haryana') {
    return HARYANA_DEFAULT_CTA;
  }
  if (region === 'punjab') {
    return PUNJAB_DEFAULT_CTA;
  }
  if (region === 'himachal-pradesh') {
    return HIMACHAL_PRADESH_DEFAULT_CTA;
  }
  if (region === 'uttarakhand') {
    return UTTARAKHAND_DEFAULT_CTA;
  }
  if (region === 'uttar-pradesh') {
    return UTTAR_PRADESH_DEFAULT_CTA;
  }
  return RAJASTHAN_DEFAULT_CTA;
}

const DEFAULT_WHY = {
  eyebrow: 'L’ATTENTION INDEORA',
  title_start: 'Pourquoi voyager ',
  title_em: 'avec Indeora ?',
  link_text: 'Rencontrer notre équipe →',
  link_url: '/a-propos',
  box1_title: 'Experts locaux',
  box1_desc: 'Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.',
  box1_img: '',
  box2_title: 'Voyages sur mesure',
  box2_desc: 'Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.',
  box2_img: '',
  box3_title: 'Guides privés',
  box3_desc: 'Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.',
  box3_img: '',
  box4_title: 'Assistance voyage 24h/24 et 7j/7',
  box4_desc: 'Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.',
  box4_img: ''
};

function getRegionDefaultWhy(region) {
  return { ...DEFAULT_WHY };
}

const REGION_HERO_DEFAULTS = {
  'mizoram': {
    eyebrow: 'MIZORAM',
    caption: 'Aizawl, une ville sur les collines',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-mizoram-1600.webp'
  },
  'manipur': {
    eyebrow: 'MANIPUR',
    caption: 'Le lac Loktak',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-manipur-1600.webp'
  },
  'nagaland': {
    eyebrow: 'Nagaland',
    caption: 'Les paysages de la vallée de Dzükou',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-nagaland-1600.webp'
  },
  'arunachal-pradesh': {
    eyebrow: 'Arunachal Pradesh',
    caption: 'Le monastère de Tawang',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-arunachal-pradesh-1600.webp'
  },

  rajasthan: {
    eyebrow: 'RAJASTHAN',
    caption: 'Le fort d’Amber, près de Jaipur',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-rajasthan-1600.webp'
  },
  haryana: {
    eyebrow: 'HARYANA',
    caption: 'Brahma Sarovar, à Kurukshetra',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-haryana-1600.webp'
  },
  punjab: {
    eyebrow: 'PUNJAB',
    caption: 'Le Temple d’Or d’Amritsar',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-punjab-1600.webp'
  },
  'himachal-pradesh': {
    eyebrow: 'HIMACHAL PRADESH',
    caption: 'Les paysages himalayens sur la route de Manali',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-himachal-pradesh-1600.webp'
  },
  uttarakhand: {
    eyebrow: 'UTTARAKHAND',
    caption: 'Le Gange à Rishikesh',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-uttarakhand-1600.webp'
  },
  'uttar-pradesh': {
    eyebrow: 'UTTAR PRADESH',
    caption: 'Le Taj Mahal à Agra',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-uttar-pradesh-1600.webp'
  },
  bihar: {
    eyebrow: 'BIHAR',
    caption: 'Le temple de la Mahabodhi à Bodh Gaya',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-bihar-1600.webp'
  },
  jharkhand: {
    eyebrow: 'JHARKHAND',
    caption: 'Les chutes de Hundru',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-jharkhand-1600.webp'
  },
  'west-bengal': {
    eyebrow: 'BENGALE OCCIDENTAL',
    caption: 'Le Kangchenjunga depuis Darjeeling',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-west-bengal-1600.webp'
  },
  odisha: {
    eyebrow: 'ODISHA',
    caption: 'Le temple du Soleil à Konark',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-odisha-1600.webp'
  },
  chhattisgarh: {
    eyebrow: 'CHHATTISGARH',
    caption: 'Les chutes de Chitrakote',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-chhattisgarh-1600.webp'
  },
  'andhra-pradesh': {
    eyebrow: 'ANDHRA PRADESH',
    caption: 'Le sanctuaire de Tirumala',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-andhra-pradesh-1600.webp'
  },
  telangana: {
    eyebrow: 'TELANGANA',
    caption: 'Le Charminar à Hyderabad',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-telangana-1600.webp'
  },
  'tamil-nadu': {
    eyebrow: 'TAMIL NADU',
    caption: 'Le temple de Brihadisvara à Thanjavur',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-tamil-nadu-1600.webp'
  },
  kerala: {
    eyebrow: 'KERALA',
    caption: 'Les canaux et les palmiers des backwaters',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-kerala-1600.webp'
  },
  karnataka: {
    eyebrow: 'KARNATAKA',
    caption: 'Le char de pierre de Hampi',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-karnataka-1024.webp'
  },
  maharashtra: {
    eyebrow: 'MAHARASHTRA',
    caption: 'Mumbai, la Porte de l’Inde et le front de mer',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-maharashtra-1600.webp'
  },
  'madhya-pradesh': {
    eyebrow: 'Madhya Pradesh',
    caption: 'Le temple Dulhadeo à Khajuraho',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-madhya-pradesh-1600.webp'
  },
  gujarat: {
    eyebrow: 'Gujarat',
    caption: 'Rani ki Vav, le puits à degrés de Patan',
    creditLabel: 'Crédit photo',
    bgImage: '/state-hero-gujarat-1600.webp'
  }
};

function getRegionDefaultHero(region) {
  return REGION_HERO_DEFAULTS[region] || {
    eyebrow: region ? region.toUpperCase() : '',
    caption: '',
    creditLabel: 'Crédit photo',
    bgImage: `/state-hero-${region}-1600.webp`
  };
}

const REGION_GUIDE_DEFAULTS = {
  'mizoram': {
    title: 'Mizoram',
    tagline: 'Des crêtes habitées et une culture de montagne.',
    description: 'Au Mizoram, les routes et les crêtes donnent le rythme du voyage. Une découverte courte gagne à rester autour d’une ou deux bases, avec des rencontres préparées plutôt qu’une traversée rapide de l’État.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-mizoram-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Mizoram se découvre entre villes de crête, vallées agricoles et villages. Aizawl, Champhai et Serchhip proposent trois regards sur ces paysages ; les récits des habitants aident à comprendre les liens entre relief, mémoire et vie quotidienne.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-mizoram-960.webp',
    storyImageCaption: 'Champhai et les collines du Mizoram',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'manipur': {
    title: 'Manipur',
    tagline: 'Lac, arts de scène et cultures de la vallée.',
    description: 'Le Manipur possède un patrimoine propre qui ne se réduit pas à une étape du Nord-Est. Toute idée de séjour doit cependant être évaluée à partir de la situation locale au moment du départ, avant de construire un programme.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-manipur-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'À Imphal, Kangla conserve la mémoire des souverains meitei. Les sanctuaires, les marchés et les paysages de la vallée permettent d’aborder d’autres aspects du Manipur, dont les traditions méritent une présentation nuancée.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-manipur-960.webp',
    storyImageCaption: 'Kangla, à Imphal',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'nagaland': {
    title: 'Nagaland',
    tagline: 'Tissages, villages et mémoires du Nord-Est.',
    description: 'Le Nagaland rassemble plusieurs communautés, langues et traditions. Un voyage attentif évite de les confondre et laisse le guide situer les objets, les vêtements et les récits dans leur contexte.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-nagaland-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Les communautés naga possèdent des traditions distinctes. Kohima porte aussi la mémoire de la Seconde Guerre mondiale, tandis que Dimapur conserve des vestiges kachari. Ces lectures du passé complètent la découverte des villages et des paysages.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-nagaland-960.webp',
    storyImageCaption: 'Le village de Khonoma',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'arunachal-pradesh': {
    title: 'Arunachal Pradesh',
    tagline: 'Monastères et vallées aux confins de l’Himalaya.',
    description: 'Les distances, les reliefs et la diversité des communautés empêchent de résumer l’Arunachal à une seule route. Tawang, Ziro et les forêts orientales correspondent à des voyages différents : mieux vaut choisir une zone et lui laisser du temps.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-arunachal-pradesh-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'L’Arunachal se découvre à travers plusieurs vallées et communautés, dont les histoires ne se confondent pas. Les monastères de Tawang, les vestiges de Malinithan et les paysages forestiers montrent différentes facettes de cette région himalayenne.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-arunachal-pradesh-960.webp',
    storyImageCaption: 'La vallée de Mechuka',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },

  rajasthan: {
    title: 'Rajasthan',
    tagline: 'Palais, villes peintes et routes du désert.',
    description: 'Le Rajasthan attire par ses palais, mais son intérêt se prolonge dans les marchés, les ateliers et les campagnes. Les grandes villes peuvent former l’ossature du voyage ; les étapes intermédiaires lui donnent une dimension plus personnelle.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: "État de l'Inde",
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-rajasthan-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Rajasthan relie les anciennes cours rajputes aux paysages du Thar et des Aravalli. Les forts et les palais racontent l’organisation du pouvoir, mais les villes habitées, les marchés et les villages donnent au patrimoine sa dimension quotidienne.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-rajasthan-960.webp',
    storyImageCaption: 'Le fort de Mehrangarh, à Jodhpur',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  haryana: {
    title: 'Haryana',
    tagline: 'Entre mémoire sacrée et campagne du Nord.',
    description: 'Souvent traversé depuis Delhi, l’Haryana peut aussi devenir une étape de voyage. Son intérêt se trouve dans les récits de Kurukshetra, ses jardins et les paysages agricoles plutôt que dans une succession de grandes villes touristiques.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: "État de l'Inde",
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-haryana-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'L’Haryana relie la plaine du Gange aux contreforts de l’Himalaya et aux marges du désert du Thar. Son histoire est indissociable des grands récits épiques de l’Inde, notamment le Mahabharata qui s’est déroulé à Kurukshetra.',
    storyDesc2: 'Prendre le temps de traverser l’Haryana permet de découvrir une Inde moins fréquentée des circuits classiques, riche en spiritualité et en traditions rurales.',
    storyImage: '/state-editorial-haryana-960.webp',
    storyImageCaption: 'Le temple de Bhadrakali, à Kurukshetra',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  punjab: {
    title: 'Punjab',
    tagline: 'L’hospitalité, les récoltes et la mémoire du Nord.',
    description: 'Le Punjab est une terre de grandes plaines où la vie religieuse, l’agriculture et l’histoire récente se croisent. Amritsar mérite du temps pour une découverte attentive, au-delà d’une seule visite du Temple d’Or.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-punjab-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Temple d’Or d’Amritsar permet d’aborder la tradition sikh ; Jallianwala Bagh rappelle un épisode douloureux de la période coloniale. Les palais de Patiala et de Kapurthala offrent d’autres perspectives sur l’histoire du Punjab.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-punjab-960.webp',
    storyImageCaption: 'Qila Mubarak, à Patiala',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'himachal-pradesh': {
    title: 'Himachal Pradesh',
    tagline: 'Vallées himalayennes et maisons de montagne.',
    description: 'L’Himachal change fortement d’une vallée à l’autre. Shimla, Dharamshala et le Spiti ne sont pas des étapes interchangeables : altitude, routes et saisons doivent guider le choix du parcours.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-himachal-pradesh-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Les vallées de l’Himachal possèdent des patrimoines différents. Shimla conserve des bâtiments de l’époque coloniale, Naggar associe le bois et la pierre, et Dharamshala ouvre une autre perspective sur les traditions bouddhiques tibétaines.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-himachal-pradesh-960.webp',
    storyImageCaption: 'Le Ridge, à Shimla',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  uttarakhand: {
    title: 'Uttarakhand',
    tagline: 'Des rives du Gange aux vallées himalayennes.',
    description: 'L’Uttarakhand comprend des basses vallées, des villes de pèlerinage et des reliefs de haute montagne. Un séjour doit choisir son altitude et son rythme avant de choisir une longue liste de lieux.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-uttarakhand-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Garhwal et le Kumaon proposent deux grandes portes d’entrée vers l’Uttarakhand. Sanctuaires, confluences et paysages de montagne relient les récits de pèlerinage aux modes de vie, avec des parcours qui ne se construisent pas tous de la même manière.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-uttarakhand-960.webp',
    storyImageCaption: 'Har ki Pauri, à Haridwar',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'uttar-pradesh': {
    title: 'Uttar Pradesh',
    tagline: 'Le Gange, les villes mogholes et les chemins sacrés.',
    description: 'L’Uttar Pradesh réunit des lieux célèbres dont les expériences sont très différentes. Agra n’a pas le rythme de Varanasi ; les distances et les liaisons doivent permettre de vivre chaque ville au-delà d’une visite rapide.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-uttar-pradesh-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le patrimoine moghol d’Agra, la culture d’Awadh à Lucknow et les traditions religieuses de la vallée du Gange donnent plusieurs fils de lecture. Ayodhya, Sarnath et les autres lieux de pèlerinage demandent aussi une présentation de leurs récits et de leurs pratiques.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-uttar-pradesh-960.webp',
    storyImageCaption: 'Les ghats de Varanasi',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  bihar: {
    title: 'Bihar',
    tagline: 'Sur les chemins du Bouddha et des savoirs anciens.',
    description: 'Le Bihar associe l’histoire du bouddhisme, les traces des royaumes anciens et la vie quotidienne de la plaine du Gange. Les sites gagnent à être accompagnés d’explications plutôt qu’enchaînés comme une liste de monuments.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-bihar-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le bouddhisme, le jaïnisme et les grands centres d’enseignement comme Nalanda donnent au Bihar une place singulière. Les étapes se comprennent mieux lorsqu’on prend le temps de relier chaque lieu aux textes, aux maîtres et aux communautés qui l’ont façonné.',
    storyDesc2: 'Prendre le temps d’écouter et d’observer permet de dépasser les premières impressions. Nous vous aidons à trouver le bon rythme entre les sites majeurs et les rencontres de village.',
    storyImage: '/state-editorial-bihar-960.webp',
    storyImageCaption: 'Golghar, à Patna',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  jharkhand: {
    title: 'Jharkhand',
    tagline: 'Plateaux, cascades et traditions des villages.',
    description: 'Le Jharkhand propose un voyage tourné vers les reliefs, la forêt et les cultures locales. Ses sites religieux et ses traditions artistiques ajoutent une profondeur qui mérite un accompagnement attentif.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-jharkhand-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Les reliefs, les forêts et les cascades du Jharkhand côtoient des villes de pèlerinage et des centres industriels. Les temples en terre cuite de Maluti apportent encore un autre regard sur le patrimoine régional.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-jharkhand-960.webp',
    storyImageCaption: 'Les chutes de Dassam',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'west-bengal': {
    title: 'Bengale occidental',
    tagline: 'Kolkata, les arts et les paysages du delta.',
    description: 'Le Bengale occidental relie une grande ville culturelle, les collines du nord et les paysages du delta. Ces trois mondes sont éloignés : mieux vaut en choisir deux ou disposer d’un temps suffisant pour les réunir.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-west-bengal-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Bengale-Occidental relie le patrimoine urbain de Kolkata, les temples en terre cuite de Bishnupur et les paysages de thé de Darjeeling. Les mangroves des Sundarbans ouvrent encore un autre univers, à envisager comme un parcours spécifique.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-west-bengal-960.webp',
    storyImageCaption: 'Le Victoria Memorial, à Kolkata',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  odisha: {
    title: 'Odisha',
    tagline: 'Temples, ateliers et lagunes de la côte orientale.',
    description: 'L’Odisha associe un patrimoine de temples exceptionnel, une côte vivante et des traditions artistiques fortes. Un parcours peut rester compact autour de Bhubaneswar, Puri et Konark, avec du temps pour les ateliers.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-odisha-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Les temples, les anciens sites jaïns et le littoral dessinent plusieurs facettes de l’Odisha. Bhubaneswar et Puri permettent d’aborder l’architecture et la vie religieuse, tandis que les paysages côtiers donnent au séjour un autre rythme.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-odisha-960.webp',
    storyImageCaption: 'Les grottes d’Udayagiri et de Khandagiri',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  chhattisgarh: {
    title: 'Chhattisgarh',
    tagline: 'Forêts, cascades et métiers de la matière.',
    description: 'Le Chhattisgarh propose un voyage de proximité, entre patrimoine, paysages forestiers et savoir-faire. Le Bastar possède sa propre profondeur culturelle ; les rencontres doivent être organisées avec des personnes qui connaissent réellement le terrain.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-chhattisgarh-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Les paysages forestiers et les traditions du Bastar donnent au Chhattisgarh une identité singulière. Le patrimoine ne se limite pas aux monuments : il se lit aussi dans les objets, les marchés et les relations des communautés à leur environnement.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-chhattisgarh-960.webp',
    storyImageCaption: 'Les chutes de Tirathgarh',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'andhra-pradesh': {
    title: 'Andhra Pradesh',
    tagline: 'Temples, rivages et vallées de l’Est.',
    description: 'Le littoral du golfe du Bengale et les collines de l’intérieur offrent deux lectures complémentaires de cet État de langue télougoue. Le patrimoine religieux y occupe une place forte, mais les paysages côtiers permettent aussi des étapes plus lentes.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-andhra-pradesh-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Les vallées de la Krishna et de la Godavari relient l’agriculture, les villes et les sanctuaires. Amaravati conserve une mémoire bouddhique, tandis que Lepakshi témoigne de l’architecture de Vijayanagara. Cette diversité invite à choisir un fil conducteur plutôt qu’à multiplier les étapes.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-andhra-pradesh-960.webp',
    storyImageCaption: 'Visakhapatnam et le golfe du Bengale',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  telangana: {
    title: 'Telangana',
    tagline: 'Hyderabad et les héritages du Deccan.',
    description: 'Le Telangana associe la vie urbaine de Hyderabad aux héritages du Deccan et des Kakatiya. Quelques jours dans la capitale peuvent être prolongés par un parcours culturel sans multiplier les déplacements.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-telangana-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Telangana réunit l’héritage des Kakatiya autour de Warangal et celui des souverains Qutb Shahi à Hyderabad. Forts, temples et quartiers anciens permettent de lire ces périodes sans oublier les usages contemporains des villes.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-telangana-960.webp',
    storyImageCaption: 'Le fort de Golconda',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'tamil-nadu': {
    title: 'Tamil Nadu',
    tagline: 'Temples vivants et mémoire de la côte tamoule.',
    description: 'Le Tamil Nadu se comprend à travers des temples qui restent des lieux de vie, une langue et des arts aux traditions fortes. Un parcours gagne à alterner monuments, ateliers et moments dans les rues plutôt que répéter les visites religieuses.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-tamil-nadu-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Les monuments pallava de Mamallapuram et les temples chola de Thanjavur ouvrent des chapitres différents de l’histoire tamoule. Les sanctuaires restent aussi des lieux de pratique, où l’architecture et les usages doivent se comprendre ensemble.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-tamil-nadu-960.webp',
    storyImageCaption: 'Le temple du Rivage, à Mamallapuram',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  kerala: {
    title: 'Kerala',
    tagline: 'Les eaux lentes et les collines des épices.',
    description: 'Le Kerala se prête à un voyage qui alterne eau, ville et montagne. Une traversée gagne en qualité quand elle garde du temps pour regarder le quotidien, plutôt que multiplier bateaux, plages et changements d’hôtel.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-kerala-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Kerala se découvre à travers ses ports, ses voies d’eau et ses reliefs. Les échanges anciens de Kochi, les paysages du lac Vembanad et les plantations de Munnar permettent de construire un séjour aux ambiances complémentaires.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-kerala-960.webp',
    storyImageCaption: 'Les plantations de thé de Munnar',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  karnataka: {
    title: 'Karnataka',
    tagline: 'Royaumes de pierre, café et villes vivantes.',
    description: 'Le Karnataka relie des patrimoines monumentaux très différents, des grandes villes et les paysages des Ghâts occidentaux. Hampi gagne à avoir sa propre étape plutôt qu’être un simple détour entre deux villes.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-karnataka-1024.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Karnataka permet de lire plusieurs périodes de l’histoire du sud de l’Inde : les Chalukya autour de Badami, Vijayanagara à Hampi et les traditions royales de Mysuru. Ces ensembles gagnent à être visités avec du temps entre les étapes.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-karnataka-960.webp',
    storyImageCaption: 'Le palais de Mysuru',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  maharashtra: {
    title: 'Maharashtra',
    tagline: 'La ville, les grottes et les reliefs du Deccan.',
    description: 'Le Maharashtra réunit l’énergie de Mumbai, les patrimoines rupestres de l’intérieur et la côte du Konkan. Un séjour convaincant choisit entre ces grandes directions, ou prévoit des liaisons adaptées pour les réunir.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-maharashtra-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Des empires anciens aux pouvoirs du Deccan et à l’histoire marathe, le Maharashtra réunit plusieurs strates historiques. Les grottes d’Ajanta et d’Ellora offrent une lecture monumentale ; les villes et les forteresses racontent d’autres trajectoires.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-maharashtra-960.webp',
    storyImageCaption: 'Le temple de Kailasa, à Ellora',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  'madhya-pradesh': {
    title: 'Madhya Pradesh',
    tagline: 'Au cœur de l’Inde, monuments et paysages sauvages.',
    description: 'Le Madhya Pradesh occupe le centre géographique du voyage autant que celui de l’Inde. Ses monuments, ses villes historiques et ses parcs sont éloignés les uns des autres : le parcours doit choisir un fil conducteur.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-madhya-pradesh-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Les temples de Khajuraho, les abris peints de Bhimbetka et les palais d’Orchha montrent la profondeur historique de l’Inde centrale. Gwalior ajoute un autre chapitre à cette découverte des pouvoirs, des architectures et des récits.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-madhya-pradesh-960.webp',
    storyImageCaption: 'Le grand stupa de Sanchi',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  gujarat: {
    title: 'Gujarat',
    tagline: 'Textiles, villes anciennes et horizons salés.',
    description: 'Le Gujarat relie une histoire marchande, des patrimoines religieux et des savoir-faire textiles très divers. Ahmedabad, le Kutch et la péninsule ne se visitent pas au même rythme : les réunir suppose de respecter les distances.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-gujarat-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Gujarat rassemble des villes historiques, des sanctuaires côtiers et de grands paysages salins. Rani ki Vav à Patan et le temple du Soleil de Modhera complètent les étapes d’Ahmedabad et rappellent la richesse du patrimoine architectural.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-gujarat-960.webp',
    storyImageCaption: 'Les paysages salins du Rann de Kutch',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  assam: {
    title: 'Assam',
    tagline: 'Le Brahmapoutre, le thé et les îles vivantes.',
    description: 'L’Assam s’organise autour du Brahmapoutre : ses villes, ses cultures de thé, ses îles et ses réserves naturelles. Un parcours peut réunir patrimoine vivant et nature sans multiplier les longues traversées.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-assam-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Brahmapoutre relie les villes, les terres agricoles et les paysages de l’Assam. À Sivasagar, les monuments des souverains Ahom rappellent une histoire propre à la région ; à Guwahati, les lieux de culte donnent un autre éclairage sur la vie du fleuve.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-assam-960.webp',
    storyImageCaption: 'Rang Ghar, à Sivasagar',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  mizoram: {
    title: 'Manipur',
    tagline: 'Lac, arts de scène et cultures de la vallée.',
    description: 'Le Manipur possède un patrimoine propre qui ne se réduit pas à une étape du Nord-Est. Toute idée de séjour doit cependant être évaluée à partir de la situation locale au moment du départ, avant de construire un programme.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-mizoram-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'À Imphal, Kangla conserve la mémoire des souverains meitei. Les sanctuaires, les marchés et les paysages de la vallée permettent d’aborder d’autres aspects du Manipur, dont les traditions méritent une présentation nuancée.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-manipur-960.webp',
    storyImageCaption: 'Kangla, à Imphal',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  },
  meghalaya: {
    title: 'Meghalaya',
    tagline: 'Collines, ponts vivants et villages du Nord-Est.',
    description: 'Le Meghalaya demande de choisir entre le plaisir de la route et le temps de la marche. Les communautés khasi, jaintia et garo possèdent des traditions distinctes ; les villages et ponts de racines se découvrent avec cette diversité en tête.',
    breadcrumb: 'Toutes les destinations',
    eyebrow: 'État de l’Inde',
    exploreLink: 'Explorer cette destination',
    mapImage: '',
    nav1: 'Histoire',
    nav2: 'Lieux à découvrir',
    nav3: 'Arts & métiers',
    nav4: 'À table',
    nav5: 'Fêtes',
    nav6: 'Votre voyage',
    navImage: '/state-hero-meghalaya-1600.webp',
    storyEyebrow: 'COMPRENDRE LE TERRITOIRE',
    storyTitle: 'Une histoire, plusieurs regards.',
    storyDesc1: 'Le Meghalaya rassemble notamment les cultures khasi, jaintia et garo. Ses collines, ses cascades et ses paysages façonnés par la pluie invitent à relier la découverte de la nature à celle des communautés qui y vivent.',
    storyDesc2: 'Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.',
    storyImage: '/state-editorial-meghalaya-960.webp',
    storyImageCaption: 'Un pont de racines vivantes du Meghalaya',
    placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
    placesTitle: 'Les lieux, leurs histoires et votre regard.'
  }
};

function getRegionDefaultGuide(region) {
  if (REGION_GUIDE_DEFAULTS[region]) return REGION_GUIDE_DEFAULTS[region];
  const capitalized = region ? region.charAt(0).toUpperCase() + region.slice(1) : '';
  return {
    ...REGION_GUIDE_DEFAULTS.rajasthan,
    title: capitalized
  };
}

export default function RegionAdminPage() {
  const params = useParams();
  const region = params?.region || '';

  const defaultHero = getRegionDefaultHero(region);
  const [heroImage, setHeroImage] = useState(defaultHero.bgImage || '');
  const heroTextDefaults = {
    eyebrow: defaultHero.eyebrow,
    caption: defaultHero.caption,
    creditLabel: defaultHero.creditLabel
  };
  const [heroText, setHeroText] = useState(heroTextDefaults);
  const [guideData, setGuideData] = useState(() => getRegionDefaultGuide(region));
  const [placesData, setPlacesData] = useState(() => getRegionDefaultPlaces(region));
  const [themesData, setThemesData] = useState(() => getRegionDefaultThemes(region));
  const [prepData, setPrepData] = useState(() => getRegionDefaultPreparation(region));
  const [questionData, setQuestionData] = useState(() => getRegionDefaultQuestions(region));
  const [moreData, setMoreData] = useState(() => getRegionDefaultMore(region));
  const [ctaData, setCtaData] = useState(() => getRegionDefaultCta(region));
  const [whyData, setWhyData] = useState(() => getRegionDefaultWhy(region));
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Gallery Picker Modal State
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [activePickerCallback, setActivePickerCallback] = useState(null);

  const openGalleryModal = (callback) => {
    setActivePickerCallback(() => callback);
    setGalleryOpen(true);
    fetchGalleryImages();
  };

  const fetchGalleryImages = async () => {
    setLoadingGallery(true);
    try {
      const res = await fetch('/api/admin/gallery');
      const data = await res.json();
      if (data.success) {
        setGalleryImages(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching gallery images', err);
    } finally {
      setLoadingGallery(false);
    }
  };

  const handleSelectFromGallery = (url) => {
    if (activePickerCallback) {
      activePickerCallback(url);
    }
    setGalleryOpen(false);
    setActivePickerCallback(null);
  };

  const [sectionThemes, setSectionThemes] = useState({});
  const [themeSaving, setThemeSaving] = useState('');
  const [themeLoaded, setThemeLoaded] = useState({});
  useEffect(() => {
    if (!region) return;
    let cancelled = false;
    setSectionThemes({});
    setThemeLoaded({});
    Object.keys(REGION_THEME_GROUPS).forEach(async section => {
      try {
        const res = await fetch(`/api/admin/settings?key=page_${region}_theme_${section}`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`Could not load ${section} theme.`);
        const data = await res.json();
        if (!data.success) throw new Error(`Could not load ${section} theme.`);
        const parsed = data.value ? (typeof data.value === 'string' ? JSON.parse(data.value) : data.value) : {};
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid theme data.');
        if (!cancelled) {
          setSectionThemes(prev => ({ ...prev, [section]: parsed }));
          setThemeLoaded(prev => ({ ...prev, [section]: true }));
        }
      } catch (error) {
        if (!cancelled) setMessage(error.message);
      }
    });
    return () => { cancelled = true; };
  }, [region]);

  const saveSectionTheme = async section => {
    if (!region || themeSaving || !themeLoaded[section]) return;
    setThemeSaving(section);
    setMessage('');
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: `page_${region}_theme_${section}`, value: sectionThemes[section] || {} })
      });
      if (!res.ok) throw new Error('Failed to save theme.');
      const result = await res.json();
      if (!result.success) throw new Error(result.message || 'Failed to save theme.');
      setMessage('Theme saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving theme.');
    } finally {
      setThemeSaving('');
    }
  };
  const renderThemePanel = (section, title) => (
    <RegionThemePanel section={section} title={title} value={sectionThemes[section] || {}}
      busy={Boolean(themeSaving) || !themeLoaded[section]}
      onChange={value => setSectionThemes(prev => ({ ...prev, [section]: value }))}
      onSave={() => saveSectionTheme(section)}
      region={region} />
  );


  useEffect(() => {
    if (!region) return;
    const def = getRegionDefaultHero(region);
    setHeroText({
      eyebrow: def.eyebrow,
      caption: def.caption,
      creditLabel: def.creditLabel
    });
    setHeroImage(def.bgImage);
    // Fetch existing hero image for this region
    fetch(`/api/admin/settings?key=page_${region}_hero`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.value) {
          const parsed = typeof data.value === 'string' ? JSON.parse(data.value) : data.value;
          if (parsed.bgImage) setHeroImage(parsed.bgImage);
          setHeroText({
            eyebrow: parsed.eyebrow || def.eyebrow,
            caption: (parsed.caption !== undefined && parsed.caption !== '') ? parsed.caption : def.caption,
            creditLabel: parsed.creditLabel || def.creditLabel
          });
        } else {
          setHeroImage(def.bgImage);
          setHeroText({
            eyebrow: def.eyebrow,
            caption: def.caption,
            creditLabel: def.creditLabel
          });
        }
      })
      .catch(console.error);

    // Fetch guide details
    fetch(`/api/admin/settings?key=page_${region}_guide`)
      .then(res => res.json())
      .then(data => {
        const def = getRegionDefaultGuide(region);
        if (data.success && data.value) {
          const parsed = typeof data.value === 'string' ? JSON.parse(data.value) : data.value;
          setGuideData({
            title: parsed.title || def.title,
            tagline: parsed.tagline || def.tagline,
            description: parsed.description || def.description,
            breadcrumb: parsed.breadcrumb || def.breadcrumb,
            eyebrow: parsed.eyebrow || def.eyebrow,
            exploreLink: parsed.exploreLink || def.exploreLink,
            mapImage: parsed.mapImage !== undefined ? parsed.mapImage : def.mapImage,
            nav1: parsed.nav1 || def.nav1,
            nav2: parsed.nav2 || def.nav2,
            nav3: parsed.nav3 || def.nav3,
            nav4: parsed.nav4 || def.nav4,
            nav5: parsed.nav5 || def.nav5,
            nav6: parsed.nav6 || def.nav6,
            navImage: parsed.navImage || def.navImage,
            storyEyebrow: parsed.storyEyebrow || def.storyEyebrow,
            storyTitle: parsed.storyTitle || def.storyTitle,
            storyDesc1: parsed.storyDesc1 || def.storyDesc1,
            storyDesc2: parsed.storyDesc2 || def.storyDesc2,
            storyImage: parsed.storyImage || def.storyImage,
            storyImageWidth: parsed.storyImageWidth || def.storyImageWidth || '',
            storyImageHeight: parsed.storyImageHeight || def.storyImageHeight || '',
            storyImageCaption: parsed.storyImageCaption || def.storyImageCaption,
            placesEyebrow: parsed.placesEyebrow || def.placesEyebrow,
            placesTitle: parsed.placesTitle || def.placesTitle
          });
        } else {
          setGuideData(def);
        }
      })
      .catch(console.error);

    // Fetch places
    fetch(`/api/admin/destinations/${region}/places`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data && data.data.length > 0) {
          setPlacesData(data.data);
        } else {
          setPlacesData(getRegionDefaultPlaces(region));
        }
      })
      .catch(console.error);

    // Fetch themes
    fetch(`/api/admin/destinations/${region}/themes`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data && data.data.length > 0) {
          setThemesData(data.data);
        } else {
          setThemesData(getRegionDefaultThemes(region));
        }
      })
      .catch(console.error);

    // Fetch preparation
    fetch(`/api/admin/destinations/${region}/preparations`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setPrepData(data.data);
        } else {
          setPrepData(getRegionDefaultPreparation(region));
        }
      })
      .catch(console.error);

    // Fetch questions
    fetch(`/api/admin/destinations/${region}/questions`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setQuestionData(data.data);
        } else {
          setQuestionData(getRegionDefaultQuestions(region));
        }
      })
      .catch(console.error);

    // Fetch more
    fetch(`/api/admin/destinations/${region}/more`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setMoreData(data.data);
        } else {
          setMoreData(getRegionDefaultMore(region));
        }
      })
      .catch(console.error);

    // Fetch CTA
    fetch(`/api/admin/destinations/${region}/cta`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setCtaData(data.data);
        } else {
          setCtaData(getRegionDefaultCta(region));
        }
      })
      .catch(console.error);

    // Fetch Why
    fetch(`/api/admin/destinations/${region}/why`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setWhyData(data.data);
        } else {
          setWhyData(getRegionDefaultWhy(region));
        }
      })
      .catch(console.error);

  }, [region]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('logo', file);
    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        setHeroImage(data.url);
        setMessage('Image uploaded successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading image.');
    }
  };

  const handleMapImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('logo', file);
    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        setGuideData(prev => ({ ...prev, mapImage: data.url }));
        setMessage('Map Image uploaded successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading map image.');
    }
  };

  const handleNavImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('logo', file);
    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        setGuideData(prev => ({ ...prev, navImage: data.url }));
        setMessage('Navigation Image uploaded successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading navigation image.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: `page_${region}_hero`,
          value: { ...heroText, bgImage: heroImage }
        })
      });
      if (res.ok) {
        setMessage('Hero settings saved!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Failed to save settings.');
      }
    } catch (err) {
      alert('Error saving settings.');
    }
    setIsSaving(false);
  };

  const handleSaveGuide = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/destinations/${region}/guide`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guideData })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to save destination guide.');
      }
      // Also ensure settings table key is synchronized
      await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: `page_${region}_guide`,
          value: guideData
        })
      });
      setMessage('Settings saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      alert(err.message || 'Error saving settings.');
    }
    setIsSaving(false);
  };

  const resetPlacesHeading = () => {
    setGuideData(prev => ({
      ...prev,
      placesEyebrow: 'DES ÉTAPES À CHOISIR SELON VOS ENVIES',
      placesTitle: 'Les lieux, leurs histoires et votre regard.'
    }));
    setMessage('');
  };

  const savePlacesHeading = async () => {
    if (!region || !guideData || isSaving) return;
    setIsSaving(true);
    setMessage('');
    try {
      const key = `page_${region}_guide`;
      const currentRes = await fetch(`/api/admin/settings?key=${key}`, { cache: 'no-store' });
      if (!currentRes.ok) throw new Error('Could not load saved State Details.');
      const current = await currentRes.json();
      if (!current.success || !current.data) throw new Error('Please save State Details once first.');
      const saved = typeof current.data === 'string' ? JSON.parse(current.data) : current.data;
      if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw new Error('Invalid saved State Details.');
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key,
          value: {
            ...saved,
            placesEyebrow: guideData.placesEyebrow,
            placesTitle: guideData.placesTitle
          }
        })
      });
      if (!res.ok) throw new Error('Failed to save Places heading.');
      const result = await res.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Places heading.');
      setMessage('Places heading saved successfully!');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Error saving Places heading.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSavePlaces = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // First save the places header texts inside guideData
      await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: `page_${region}_guide`,
          value: guideData
        })
      });

      // Then save the places array
      const res = await fetch(`/api/admin/destinations/${region}/places`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ places: placesData })
      });
      if (res.ok) {
        setMessage('Places & Headers saved successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Failed to save places.');
      }
    } catch (err) {
      alert('Error saving places.');
    }
    setIsSaving(false);
  };

    const updatePlace = (index, field, value) => {
    setPlacesData(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : { ...item }));
  };
const resetPlace1 = () => {
  const defaultPlaces = getRegionDefaultPlaces(region);
  const def = defaultPlaces?.[0];
  const fallbackUttarakhandPlace1 = {
    place_number: '01',
    place_name: 'Rishikesh, le Gange et les ashrams',
    description1: 'Rishikesh se situe au pied de l’Himalaya, sur les rives du Gange. Les ashrams et les pratiques de yoga constituent un fil important de découverte, à distinguer des activités de plein air. Le séjour peut privilégier la vie spirituelle, les promenades ou une activité précise, selon les conditions et vos attentes.',
    description2: 'Choisissez le sens de l’étape avant les activités. Une séance, une visite expliquée et une marche calme peuvent former une journée cohérente sans devoir ajouter une excursion sportive.',
    link_text: 'Repères sur Incredible India',
    link_url: 'https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh'
  };
  const targetDef = (region === 'uttarakhand' || !def) ? fallbackUttarakhandPlace1 : def;
  setPlacesData(prev =>
    prev.map((place, index) =>
      index === 0
        ? {
            ...place,
            place_number: targetDef.place_number,
            place_name: targetDef.place_name,
            description1: targetDef.description1,
            description2: targetDef.description2,
            link_text: targetDef.link_text,
            link_url: targetDef.link_url
          }
        : place
    )
  );
  setMessage('');
};

const savePlace1 = async () => {
  if (!placesData[0] || !region) return;

  setIsSaving(true);
  setMessage('');

  try {
    const url = `/api/admin/destinations/${region}/places`;

    const currentRes = await fetch(url, { cache: 'no-store' });
    if (!currentRes.ok) {
      throw new Error('Could not load saved places.');
    }

    const current = await currentRes.json();
    if (!current.success || !Array.isArray(current.data)) {
      throw new Error('Could not load saved places.');
    }

    const savedPlaces = current.data.length > 0 ? [...current.data] : [...getRegionDefaultPlaces(region)];
    savedPlaces[0] = {
      ...(savedPlaces[0] || {}),
      ...placesData[0]
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ places: savedPlaces })
    });

    if (!res.ok) throw new Error('Failed to save Place 1.');

    setMessage('Place 1 saved successfully!');
  } catch (error) {
    setMessage(error.message || 'Error saving Place 1.');
  } finally {
    setIsSaving(false);
  }
};
const resetPlace2 = () => {
  const def = getRegionDefaultPlaces(region)[1];
  setPlacesData(prev =>
    prev.map((place, index) =>
      index === 1
        ? {
            ...place,
            place_number: def.place_number,
            place_name: def.place_name,
            description1: def.description1,
            description2: def.description2,
            link_text: def.link_text,
            link_url: def.link_url
          }
        : place
    )
  );
  setMessage('');
};

const savePlace2 = async () => {
  if (!placesData[1] || !region) return;

  setIsSaving(true);
  setMessage('');

  try {
    const url = `/api/admin/destinations/${region}/places`;
    const currentRes = await fetch(url, { cache: 'no-store' });

    if (!currentRes.ok) {
      throw new Error('Could not load saved places.');
    }

    const current = await currentRes.json();

    if (!current.success || !Array.isArray(current.data)) {
      throw new Error('Could not load saved places.');
    }

    const savedPlaces = current.data.length > 0 ? [...current.data] : [...getRegionDefaultPlaces(region)];

    savedPlaces[1] = {
      ...(savedPlaces[1] || {}),
      ...placesData[1]
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ places: savedPlaces })
    });

    if (!res.ok) throw new Error('Failed to save Place 2.');

    setMessage('Place 2 saved successfully!');
  } catch (error) {
    setMessage(error.message || 'Error saving Place 2.');
  } finally {
    setIsSaving(false);
  }
};
const resetPlace3 = () => {
  const def = getRegionDefaultPlaces(region)[2];
  setPlacesData(prev =>
    prev.map((place, index) =>
      index === 2
        ? {
            ...place,
            place_number: def.place_number,
            place_name: def.place_name,
            description1: def.description1,
            description2: def.description2,
            link_text: def.link_text,
            link_url: def.link_url
          }
        : place
    )
  );
  setMessage('');
};

const savePlace3 = async () => {
  if (!placesData[2] || !region) return;

  setIsSaving(true);
  setMessage('');

  try {
    const url = `/api/admin/destinations/${region}/places`;
    const currentRes = await fetch(url, { cache: 'no-store' });

    if (!currentRes.ok) {
      throw new Error('Could not load saved places.');
    }

    const current = await currentRes.json();

    if (!current.success || !Array.isArray(current.data)) {
      throw new Error('Could not load saved places.');
    }

    const savedPlaces = current.data.length > 0 ? [...current.data] : [...getRegionDefaultPlaces(region)];

    savedPlaces[2] = {
      ...(savedPlaces[2] || {}),
      ...placesData[2]
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ places: savedPlaces })
    });

    if (!res.ok) throw new Error('Failed to save Place 3.');

    setMessage('Place 3 saved successfully!');
  } catch (error) {
    setMessage(error.message || 'Error saving Place 3.');
  } finally {
    setIsSaving(false);
  }
};
  const resetPlace4 = () => {
    const def = getRegionDefaultPlaces(region)[3];
    setPlacesData(prev =>
      prev.map((place, index) =>
        index === 3
          ? {
              ...place,
              place_number: def.place_number,
              place_name: def.place_name,
              description1: def.description1,
              description2: def.description2,
              link_text: def.link_text,
              link_url: def.link_url
            }
          : place
      )
    );

    setMessage('');
  };

  const savePlace4 = async () => {
    if (!placesData[3] || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/places`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved places.');
      }

      const current = await currentRes.json();

      if (!current.success || !Array.isArray(current.data)) {
        throw new Error('Could not load saved places.');
      }

      const savedPlaces = current.data.length > 0 ? [...current.data] : [...getRegionDefaultPlaces(region)];

      savedPlaces[3] = {
        ...(savedPlaces[3] || {}),
        ...placesData[3]
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ places: savedPlaces })
      });

      if (!res.ok) {
        throw new Error('Failed to save Place 4.');
      }
      setMessage('Place 4 saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Place 4.');
    } finally {
      setIsSaving(false);
    }
  };

  const resetAllPlaces = () => {
    setPlacesData(getRegionDefaultPlaces(region));
    setMessage('');
  };
  const resetCulture = () => {
    const defaultThemes = getRegionDefaultThemes(region);
    const def = defaultThemes.find(t => t.theme_id === 'culture') || defaultThemes[0];
    const fallbackRajasthanCulture = {
      eyebrow: 'LES GESTES ET LES RÉCITS',
      title: 'Arts, métiers et rencontres.',
      desc1: 'Les cours, les façades et les décors des palais constituent un premier langage visuel. Pour prolonger cette lecture, choisissez une rencontre autour d’une matière ou d’un objet, plutôt qu’une succession de boutiques sans explication des techniques.',
      desc2: 'Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.',
      link_text: 'Découvrir les rencontres d’artisans',
      link_url: '/rencontres-artisans'
    };
    const targetDef = (region === 'rajasthan' || !def) ? fallbackRajasthanCulture : def;
    setThemesData(prev =>
      prev.map(theme =>
        theme.theme_id === 'culture'
          ? {
              ...theme,
              eyebrow: targetDef.eyebrow,
              title: targetDef.title,
              desc1: targetDef.desc1,
              desc2: targetDef.desc2,
              link_text: targetDef.link_text,
              link_url: targetDef.link_url
            }
          : theme
      )
    );

    setMessage('');
  };

  const saveCulture = async () => {
    const culture = themesData.find(
      theme => theme.theme_id === 'culture'
    );

    if (!culture || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/themes`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved themes.');
      }

      const current = await currentRes.json();

      if (!current.success || !Array.isArray(current.data)) {
        throw new Error('Could not load saved themes.');
      }

      const savedThemes = current.data.length > 0 ? [...current.data] : [...getRegionDefaultThemes(region)];
      const cultureIndex = savedThemes.findIndex(
        theme => theme.theme_id === 'culture'
      );

      if (cultureIndex === -1) {
        savedThemes.push({ ...culture });
      } else {
        savedThemes[cultureIndex] = {
          ...savedThemes[cultureIndex],
          ...culture
        };
      }

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ themes: savedThemes })
      });

      if (!res.ok) {
        throw new Error('Failed to save Culture.');
      }

      setMessage('Culture saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Culture.');
    } finally {
      setIsSaving(false);
    }
  };
  const resetSaveurs = () => {
    const defaultThemes = getRegionDefaultThemes(region);
    const def = defaultThemes.find(t => t.theme_id === 'saveurs') || defaultThemes[1];
    setThemesData(prev =>
      prev.map(theme =>
        theme.theme_id === 'saveurs'
          ? {
              ...theme,
              eyebrow: def.eyebrow,
              title: def.title,
              desc1: def.desc1,
              desc2: def.desc2,
              link_text: def.link_text,
              link_url: def.link_url
            }
          : theme
      )
    );

    setMessage('');
  };

  const saveSaveurs = async () => {
    const saveurs = themesData.find(
      theme => theme.theme_id === 'saveurs'
    );

    if (!saveurs || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/themes`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved themes.');
      }

      const current = await currentRes.json();

      if (!current.success || !Array.isArray(current.data)) {
        throw new Error('Could not load saved themes.');
      }

      const savedThemes = current.data.length > 0 ? [...current.data] : [...getRegionDefaultThemes(region)];
      const saveursIndex = savedThemes.findIndex(
        theme => theme.theme_id === 'saveurs'
      );

      if (saveursIndex === -1) {
        savedThemes.push({ ...saveurs });
      } else {
        savedThemes[saveursIndex] = {
          ...savedThemes[saveursIndex],
          ...saveurs
        };
      }

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ themes: savedThemes })
      });

      if (!res.ok) {
        throw new Error('Failed to save Saveurs.');
      }

      setMessage('Saveurs saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Saveurs.');
    } finally {
      setIsSaving(false);
    }
  };
    const resetFetes = () => {
    const defaultThemes = getRegionDefaultThemes(region);
    const def = defaultThemes.find(t => t.theme_id === 'fetes') || defaultThemes[2];
    setThemesData(prev =>
      prev.map(theme =>
        theme.theme_id === 'fetes'
          ? {
              ...theme,
              eyebrow: def.eyebrow,
              title: def.title,
              desc1: def.desc1,
              desc2: def.desc2,
              link_text: def.link_text,
              link_url: def.link_url
            }
          : theme
      )
    );

    setMessage('');
  };

  const saveFetes = async () => {
    const fetes = themesData.find(
      theme => theme.theme_id === 'fetes'
    );

    if (!fetes || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/themes`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved themes.');
      }

      const current = await currentRes.json();

      if (!current.success || !Array.isArray(current.data)) {
        throw new Error('Could not load saved themes.');
      }

      const savedThemes = current.data.length > 0 ? [...current.data] : [...getRegionDefaultThemes(region)];
      const fetesIndex = savedThemes.findIndex(
        theme => theme.theme_id === 'fetes'
      );

      if (fetesIndex === -1) {
        savedThemes.push({ ...fetes });
      } else {
        savedThemes[fetesIndex] = {
          ...savedThemes[fetesIndex],
          ...fetes
        };
      }

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ themes: savedThemes })
      });

      if (!res.ok) {
        throw new Error('Failed to save Fêtes.');
      }

      setMessage('Fêtes saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Fêtes.');
    } finally {
      setIsSaving(false);
    }
  };
  const handleSaveThemes = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/destinations/${region}/themes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ themes: themesData })
      });
      if (res.ok) {
        setMessage('Themes saved successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Failed to save themes.');
      }
    } catch (err) {
      alert('Error saving themes.');
    }
    setIsSaving(false);
  };

  const updateTheme = (index, field, value) => {
    setThemesData(prev => prev.map((item, i) => i === index ? { ...item, [field]: value } : { ...item }));
  };
  const resetPrepArticle1 = () => {
    const def = getRegionDefaultPreparation(region);
    setPrepData(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        art1_title: def.art1_title,
        art1_desc1: def.art1_desc1,
        art1_desc2: def.art1_desc2,
        art1_link_text: def.art1_link_text,
        art1_link_url: def.art1_link_url
      };
    });

    setMessage('');
  };

  const savePrepArticle1 = async () => {
    if (!prepData || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/preparations`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved preparation.');
      }

      const current = await currentRes.json();

      const basePrep = (current.success && current.data && typeof current.data === 'object' && !Array.isArray(current.data))
        ? current.data
        : (prepData || getRegionDefaultPreparation(region));

      const preparation = {
        ...basePrep,
        art1_title: prepData.art1_title,
        art1_desc1: prepData.art1_desc1,
        art1_desc2: prepData.art1_desc2,
        art1_link_text: prepData.art1_link_text,
        art1_link_url: prepData.art1_link_url
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preparation })
      });

      if (!res.ok) {
        throw new Error('Failed to save Article 1.');
      }

      setMessage('Article 1 saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Article 1.');
    } finally {
      setIsSaving(false);
    }
  };
  const handleSavePrep = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/destinations/${region}/preparations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preparation: prepData })
      });
      if (res.ok) {
        setMessage('Preparation saved successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Failed to save preparation.');
      }
    } catch (err) {
      alert('Error saving preparation.');
    }
    setIsSaving(false);
  };
  const resetPreparation = () => {
    const def = getRegionDefaultPreparation(region);
    setPrepData(def);
    setMessage('');
  };
  const resetPrepArticle2 = () => {
    const def = getRegionDefaultPreparation(region);
    setPrepData(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        art2_title: def.art2_title,
        art2_desc1: def.art2_desc1,
        art2_desc2: def.art2_desc2,
        art2_link_text: def.art2_link_text,
        art2_link_url: def.art2_link_url
      };
    });

    setMessage('');
  };

  const savePrepArticle2 = async () => {
    if (!prepData || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/preparations`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved preparation.');
      }

      const current = await currentRes.json();

      const basePrep = (current.success && current.data && typeof current.data === 'object' && !Array.isArray(current.data))
        ? current.data
        : (prepData || getRegionDefaultPreparation(region));

      const preparation = {
        ...basePrep,
        art2_title: prepData.art2_title,
        art2_desc1: prepData.art2_desc1,
        art2_desc2: prepData.art2_desc2,
        art2_link_text: prepData.art2_link_text,
        art2_link_url: prepData.art2_link_url
      };
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preparation })
      });

      if (!res.ok) {
        throw new Error('Failed to save Article 2.');
      }

      setMessage('Article 2 saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Article 2.');
    } finally {
      setIsSaving(false);
    }
  };
    const resetQuestion1 = () => {
    const def = getRegionDefaultQuestions(region);
    setQuestionData(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        q1_title: def.q1_title,
        q1_desc: def.q1_desc
      };
    });

    setMessage('');
  };
  const resetMoreDescription = () => {
    setMoreData(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        description:
          'Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.'
      };
    });

    setMessage('');
  };

  const saveMoreDescription = async () => {
    if (!moreData || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/more`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved More section.');
      }

      const current = await currentRes.json();

      const baseMore = (current.success && current.data && typeof current.data === 'object' && !Array.isArray(current.data))
        ? current.data
        : (moreData || getRegionDefaultMore(region));

      const more = {
        ...baseMore,
        description: moreData.description
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ more })
      });

      if (!res.ok) {
        throw new Error('Failed to save Description.');
      }

      setMessage('Description saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Description.');
    } finally {
      setIsSaving(false);
    }
  };
  const saveQuestion1 = async () => {
    if (!questionData || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/questions`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved questions.');
      }

      const current = await currentRes.json();

      const baseQuestion = (current.success && current.data && typeof current.data === 'object' && !Array.isArray(current.data))
        ? current.data
        : (questionData || getRegionDefaultQuestions(region));

      const question = {
        ...baseQuestion,
        q1_title: questionData.q1_title,
        q1_desc: questionData.q1_desc
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });

      if (!res.ok) {
        throw new Error('Failed to save Question 1.');
      }

      setMessage('Question 1 saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Question 1.');
    } finally {
      setIsSaving(false);
    }
  };
  const resetQuestion2 = () => {
    const def = getRegionDefaultQuestions(region);
    setQuestionData(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        q2_title: def.q2_title,
        q2_desc: def.q2_desc
      };
    });
    setMessage('');
  };

  const saveQuestion2 = async () => {
    if (!questionData || !region) return;
    setIsSaving(true);
    setMessage('');
    try {
      const url = `/api/admin/destinations/${region}/questions`;
      const currentRes = await fetch(url, { cache: 'no-store' });
      if (!currentRes.ok) throw new Error('Could not load saved questions.');
      const current = await currentRes.json();
      const baseQuestion = (current.success && current.data && typeof current.data === 'object' && !Array.isArray(current.data))
        ? current.data
        : (questionData || getRegionDefaultQuestions(region));
      const question = {
        ...baseQuestion,
        q2_title: questionData.q2_title,
        q2_desc: questionData.q2_desc
      };
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });
      if (!res.ok) throw new Error('Failed to save Question 2.');
      setMessage('Question 2 saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Question 2.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveQuestion = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/destinations/${region}/questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: questionData })
      });
      if (res.ok) {
        setMessage('Questions saved successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Failed to save questions.');
      }
    } catch (err) {
      alert('Error saving questions.');
    }
    setIsSaving(false);
  };
  const resetQuestions = () => {
    const def = getRegionDefaultQuestions(region);
    setQuestionData(def);
    setMessage('');
  };
  const resetTopLinks = () => {
    const def = getRegionDefaultMore(region);
    setMoreData(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        nav1_text: def.nav1_text,
        nav1_url: def.nav1_url,
        nav2_text: def.nav2_text,
        nav2_url: def.nav2_url,
        nav3_text: def.nav3_text,
        nav3_url: def.nav3_url
      };
    });

    setMessage('');
  };

  const saveTopLinks = async () => {
    if (!moreData || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/more`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved More section.');
      }

      const current = await currentRes.json();

      const baseMore = (current.success && current.data && typeof current.data === 'object' && !Array.isArray(current.data))
        ? current.data
        : (moreData || getRegionDefaultMore(region));

      const more = {
        ...baseMore,
        nav1_text: moreData.nav1_text,
        nav1_url: moreData.nav1_url,
        nav2_text: moreData.nav2_text,
        nav2_url: moreData.nav2_url,
        nav3_text: moreData.nav3_text,
        nav3_url: moreData.nav3_url
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ more })
      });

      if (!res.ok) {
        throw new Error('Failed to save Top Links.');
      }

      setMessage('Top Links saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Top Links.');
    } finally {
      setIsSaving(false);
    }
  };
    const resetSourceLinks = () => {
    const def = getRegionDefaultMore(region);
    setMoreData(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        source1_text: def.source1_text,
        source1_url: def.source1_url,
        source2_text: def.source2_text,
        source2_url: def.source2_url,
        source3_text: def.source3_text,
        source3_url: def.source3_url,
        source4_text: def.source4_text,
        source4_url: def.source4_url,
        source5_text: def.source5_text,
        source5_url: def.source5_url
      };
    });

    setMessage('');
  };
  const resetMore = () => {
    const def = getRegionDefaultMore(region);
    setMoreData(def);
    setMessage('');
  };
  const resetCta = () => {
    const def = getRegionDefaultCta(region);
    setCtaData(def);
    setMessage('');
  };
  const saveSourceLinks = async () => {
    if (!moreData || !region) return;

    setIsSaving(true);
    setMessage('');

    try {
      const url = `/api/admin/destinations/${region}/more`;
      const currentRes = await fetch(url, { cache: 'no-store' });

      if (!currentRes.ok) {
        throw new Error('Could not load saved More section.');
      }

      const current = await currentRes.json();

      const baseMore = (current.success && current.data && typeof current.data === 'object' && !Array.isArray(current.data))
        ? current.data
        : (moreData || getRegionDefaultMore(region));

      const more = {
        ...baseMore,
        source1_text: moreData.source1_text,
        source1_url: moreData.source1_url,
        source2_text: moreData.source2_text,
        source2_url: moreData.source2_url,
        source3_text: moreData.source3_text,
        source3_url: moreData.source3_url,
        source4_text: moreData.source4_text,
        source4_url: moreData.source4_url,
        source5_text: moreData.source5_text,
        source5_url: moreData.source5_url
      };

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ more })
      });

      if (!res.ok) {
        throw new Error('Failed to save Sources Links.');
      }

      setMessage('Sources Links saved successfully!');
    } catch (error) {
      setMessage(error.message || 'Error saving Sources Links.');
    } finally {
      setIsSaving(false);
    }
  };
  const handleSaveMore = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/destinations/${region}/more`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ more: moreData })
      });
      if (res.ok) {
        setMessage('More section saved successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Failed to save more section.');
      }
    } catch (err) {
      alert('Error saving more section.');
    }
    setIsSaving(false);
  };

  const handleSaveCta = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/destinations/${region}/cta`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cta: ctaData })
      });
      if (res.ok) {
        setMessage('CTA section saved successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Failed to save CTA section.');
      }
    } catch (err) {
      alert('Error saving CTA section.');
    }
    setIsSaving(false);
  };
  const resetWhyIndeora = () => {
    setWhyData(prev => {
      const def = getRegionDefaultWhy(region);
      return {
        ...prev,
        ...def
      };
    });

    setMessage('Why Indeora reset to default!');
    setTimeout(() => setMessage(''), 3000);
  };
  const handleSaveWhy = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/admin/destinations/${region}/why`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ why: whyData })
      });
      if (res.ok) {
        setMessage('Why section saved successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Failed to save Why section.');
      }
    } catch (err) {
      alert('Error saving Why section.');
    }
    setIsSaving(false);
  };

  const handleWhyImageUpload = async (e, boxIndex) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        setWhyData(prev => ({ ...prev, [`box${boxIndex}_img`]: data.url }));
        setMessage(`Image uploaded for box ${boxIndex}!`);
        setTimeout(() => setMessage(''), 3000);
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading image.');
    }
  };

  return (
    <div className="flex-1 bg-gray-50 overflow-y-auto">
      <div className="p-8 w-full mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <a href="/admin/destinations" className="text-gray-500 hover:text-gray-900 transition flex items-center gap-2 font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Destinations
          </a>
          <h1 className="text-3xl font-bold text-gray-900 capitalize ml-4">
            Manage {region}
          </h1>
        </div>

        {message && (
          <div className="bg-green-50 text-green-700 p-4 rounded-lg border border-green-200">
            {message}
          </div>
        )}

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Hero Section</h3>
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Background Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setHeroImage(url))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  Choose Gallery
                </button>
              </div>
              {(heroImage || `/state-hero-${region}-1600.webp`) && (
                <div className="mt-4">
                  <p className="text-sm text-gray-500 mb-2">Current Image Preview:</p>
                  <img src={heroImage || `/state-hero-${region}-1600.webp`} alt="Hero Preview" className="h-40 w-auto object-cover rounded-lg shadow-sm border" />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['eyebrow', 'Eyebrow Text'],
                ['caption', 'Image Caption / Description'],
                ['creditLabel', 'Photo Credit Label']
              ].map(([key, label]) => (
                <label key={key} className="block text-sm font-medium text-gray-700">
                  {label}
                  <input
                    type="text"
                    value={heroText[key] ?? ''}
                    onChange={e => setHeroText(prev => ({ ...prev, [key]: e.target.value }))}
                    className="mt-2 w-full px-4 py-2 border rounded-lg focus:outline-none"
                  />
                </label>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save Hero Settings'}
              </button>
  

  <button
    type="button"
    disabled={isSaving}
    onClick={(e) => {
      const def = getRegionDefaultHero(region);
      setHeroImage(def.bgImage);
      setHeroText({
        eyebrow: def.eyebrow,
        caption: def.caption,
        creditLabel: def.creditLabel
      });
      setMessage('');
      e.currentTarget.form?.reset();
    }}
    className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
  >
    Reset Hero Settings
  </button>
</div>
          {renderThemePanel('hero', 'Hero')}
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">State Details</h3>
          <form onSubmit={handleSaveGuide} className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Breadcrumb (e.g. Toutes les destinations)</label>
                  <input type="text" value={guideData.breadcrumb || ''} onChange={e => setGuideData(prev => ({...prev, breadcrumb: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Toutes les destinations" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow (e.g. État de l'Inde)</label>
                  <input type="text" value={guideData.eyebrow || ''} onChange={e => setGuideData(prev => ({...prev, eyebrow: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="État de l'Inde" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State Title</label>
                <input type="text" value={guideData.title} onChange={e => setGuideData(prev => ({...prev, title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="e.g. Rajasthan" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
                <input type="text" value={guideData.tagline} onChange={e => setGuideData(prev => ({...prev, tagline: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="e.g. Palais, villes peintes..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea rows="4" value={guideData.description} onChange={e => setGuideData(prev => ({...prev, description: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Le Rajasthan attire..."></textarea>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Explore Link Text</label>
                <input type="text" value={guideData.exploreLink || ''} onChange={e => setGuideData(prev => ({...prev, exploreLink: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Explorer cette destination" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Map Image Upload</label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                    <span>Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleMapImageUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setGuideData(prev => ({ ...prev, mapImage: url })))}
                    className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                  >
                    Choose Gallery
                  </button>
                </div>
                {guideData.mapImage && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-500 mb-2">Current Map Image:</p>
                    <img src={guideData.mapImage} alt="Map Preview" className="h-32 w-auto object-contain border rounded-lg" />
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-1">Leave empty to keep the default SVG map.</p>
<div className="flex flex-wrap gap-4">
  <button
    type="submit"
    disabled={isSaving}
    className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
  >
    {isSaving ? 'Saving...' : 'Save State Details'}
  </button>

  <button
    type="button"
    disabled={isSaving}
    onClick={() => {
      const def = getRegionDefaultGuide(region);
      setGuideData(prev => ({
        ...prev,
        breadcrumb: def.breadcrumb,
        eyebrow: def.eyebrow,
        title: def.title,
        tagline: def.tagline,
        description: def.description,
        exploreLink: def.exploreLink,
        mapImage: def.mapImage
      }));
      setMessage('');
    }}
    className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
  >
    Reset State Details
  </button>
</div>                                  
              </div>

              {renderThemePanel('state', 'State Details')}
              <div className="border-t pt-6 mt-6">
                <h4 className="text-lg font-medium text-gray-800 mb-4">Navigation Menu</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nav Item 1</label>
                    <input type="text" value={guideData.nav1 || ''} onChange={e => setGuideData(prev => ({...prev, nav1: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Histoire" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nav Item 2</label>
                    <input type="text" value={guideData.nav2 || ''} onChange={e => setGuideData(prev => ({...prev, nav2: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Lieux à découvrir" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nav Item 3</label>
                    <input type="text" value={guideData.nav3 || ''} onChange={e => setGuideData(prev => ({...prev, nav3: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Arts & métiers" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nav Item 4</label>
                    <input type="text" value={guideData.nav4 || ''} onChange={e => setGuideData(prev => ({...prev, nav4: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="À table" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nav Item 5</label>
                    <input type="text" value={guideData.nav5 || ''} onChange={e => setGuideData(prev => ({...prev, nav5: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Fêtes" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nav Item 6</label>
                    <input type="text" value={guideData.nav6 || ''} onChange={e => setGuideData(prev => ({...prev, nav6: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Votre voyage" />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Navigation Background Image</label>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                      <span>Choose PC</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleNavImageUpload}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setGuideData(prev => ({ ...prev, navImage: url })))}
                      className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {guideData.navImage && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-500 mb-2">Current Navigation Image:</p>
                      <img src={guideData.navImage} alt="Navigation Preview" className="h-28 w-auto object-cover border rounded-lg" />
                    </div>
                  )}
                  <p className="text-xs text-gray-500 mt-1">Leave default or upload a custom background banner for navigation.</p>
                </div>
                <div className="flex flex-wrap gap-4 mt-6">
                  <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
                    {isSaving ? 'Saving...' : 'Save Navigation'}
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => {
                      const def = getRegionDefaultGuide(region);
                      setGuideData(prev => ({
                        ...prev,
                        nav1: def.nav1,
                        nav2: def.nav2,
                        nav3: def.nav3,
                        nav4: def.nav4,
                        nav5: def.nav5,
                        nav6: def.nav6,
                        navImage: def.navImage
                      }));
                      setMessage('');
                    }}
                    className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                  >
                    Reset Navigation
                  </button>
                </div>
              </div>

              {renderThemePanel('navigation', 'Navigation')}
              <div className="border-t pt-6 mt-6">
                <h4 className="text-lg font-medium text-gray-800 mb-4">Story Section (Histoire)</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label>
                    <input type="text" value={guideData.storyEyebrow || ''} onChange={e => setGuideData(prev => ({...prev, storyEyebrow: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="COMPRENDRE LE TERRITOIRE" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input type="text" value={guideData.storyTitle || ''} onChange={e => setGuideData(prev => ({...prev, storyTitle: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Une histoire, plusieurs regards." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 1</label>
                    <textarea rows="3" value={guideData.storyDesc1 || ''} onChange={e => setGuideData(prev => ({...prev, storyDesc1: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Le Rajasthan relie..."></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 2</label>
                    <textarea rows="3" value={guideData.storyDesc2 || ''} onChange={e => setGuideData(prev => ({...prev, storyDesc2: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Un monument devient plus lisible..."></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image Upload</label>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files[0];
                            if (!file) return;
                            const formData = new FormData();
                            formData.append('logo', file);
                            try {
                              const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
                              const data = await res.json();
                              if (data.success) {
                                setGuideData(prev => ({ ...prev, storyImage: data.url }));
                                setMessage('Story Image uploaded successfully!');
                                setTimeout(() => setMessage(''), 3000);
                              } else {
                                alert('Upload failed.');
                              }
                            } catch (error) {
                              alert('Error uploading story image.');
                            }
                          }}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => setGuideData(prev => ({ ...prev, storyImage: url })))}
                        className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                      >
                        Choose Gallery
                      </button>
                    </div>
                    {(guideData.storyImage || getRegionDefaultGuide(region).storyImage) && (
                      <div className="mt-4">
                        <p className="text-sm text-gray-500 mb-2">Current Image Preview:</p>
                        <img src={guideData.storyImage || getRegionDefaultGuide(region).storyImage} alt="Story Preview" className="h-40 w-auto object-cover rounded-lg shadow-sm border" />
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Image Width (Size)</label>
                        <input
                          type="text"
                          value={guideData.storyImageWidth || ''}
                          onChange={e => setGuideData(prev => ({...prev, storyImageWidth: e.target.value}))}
                          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"
                          placeholder="e.g. 100%, 450px, 350px (default: 100%)"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Image Height (Size)</label>
                        <input
                          type="text"
                          value={guideData.storyImageHeight || ''}
                          onChange={e => setGuideData(prev => ({...prev, storyImageHeight: e.target.value}))}
                          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"
                          placeholder="e.g. auto, 380px, 450px (default: auto)"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image Caption</label>
                    <input type="text" value={guideData.storyImageCaption || ''} onChange={e => setGuideData(prev => ({...prev, storyImageCaption: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder={getRegionDefaultGuide(region).storyImageCaption || 'Image caption'} />
                  </div>
         <div className="flex flex-wrap gap-4">
  <button
    type="submit"
    disabled={isSaving}
    className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
  >
    {isSaving ? 'Saving...' : 'Save Story Section'}
  </button>

  <button
    type="button"
    disabled={isSaving}
    onClick={() => {
      const def = getRegionDefaultGuide(region);
      setGuideData(prev => ({
        ...prev,
        storyEyebrow: def.storyEyebrow,
        storyTitle: def.storyTitle,
        storyDesc1: def.storyDesc1,
        storyDesc2: def.storyDesc2,
        storyImage: def.storyImage,
        storyImageWidth: def.storyImageWidth || '',
        storyImageHeight: def.storyImageHeight || '',
        storyImageCaption: def.storyImageCaption
      }));
      setMessage('');
    }}
    className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
  >
    Reset Story Section
  </button>
</div>
                </div>
              </div>
            </div>
          {renderThemePanel('story', 'Story Section')}
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Places to Visit</h3>
          <form onSubmit={handleSavePlaces} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Eyebrow</label>
                <input type="text" value={guideData.placesEyebrow || ''} onChange={e => setGuideData(prev => ({...prev, placesEyebrow: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="DES ÉTAPES À CHOISIR SELON VOS ENVIES" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
                <input type="text" value={guideData.placesTitle || ''} onChange={e => setGuideData(prev => ({...prev, placesTitle: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" placeholder="Les lieux, leurs histoires et votre regard." />
              </div>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={savePlacesHeading}
                  className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Section Heading'}
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={resetPlacesHeading}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                >
                  Reset Section Heading
                </button>
              </div>
            </div>
            
            {placesData.map((place, index) => (
              <div key={index} className="p-4 border rounded-lg bg-gray-50 space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-gray-700">Place {index + 1}</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Number (e.g. 01)</label>
                    <input type="text" value={place.place_number || ''} onChange={e => updatePlace(index, 'place_number', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name / Title</label>
                    <input type="text" value={place.place_name || ''} onChange={e => updatePlace(index, 'place_name', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 1</label>
                  <textarea rows="3" value={place.description1 || ''} onChange={e => updatePlace(index, 'description1', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 2</label>
                  <textarea rows="3" value={place.description2 || ''} onChange={e => updatePlace(index, 'description2', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Link Text</label>
                    <input type="text" value={place.link_text || ''} onChange={e => updatePlace(index, 'link_text', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Link URL</label>
                    <input type="text" value={place.link_url || ''} onChange={e => updatePlace(index, 'link_url', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                </div>

                {index === 0 && (
                  <div className="flex flex-wrap gap-4">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={savePlace1}
                      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : 'Save Place 1'}
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={resetPlace1}
                      className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                    >
                      Reset Place 1
                    </button>
                  </div>
                )}
              {index === 1 && (
  <div className="flex flex-wrap gap-4">
    <button
      type="button"
      disabled={isSaving}
      onClick={savePlace2}
      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
    >
      {isSaving ? 'Saving...' : 'Save Place 2'}
    </button>

    <button
      type="button"
      disabled={isSaving}
      onClick={resetPlace2}
      className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
    >
      Reset Place 2
    </button>
  </div>
)}
              {index === 2 && (
  <div className="flex flex-wrap gap-4">
    <button
      type="button"
      disabled={isSaving}
      onClick={savePlace3}
      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
    >
      {isSaving ? 'Saving...' : 'Save Place 3'}
    </button>

    <button
      type="button"
      disabled={isSaving}
      onClick={resetPlace3}
      className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
    >
      Reset Place 3
    </button>
  </div>
)}
              {index === 3 && (
                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={savePlace4}
                    className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                  >
                    {isSaving ? 'Saving...' : 'Save Place 4'}
                  </button>

                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={resetPlace4}
                    className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                  >
                    Reset Place 4
                  </button>
                </div>
              )}
              </div>
            ))}
            <div className="flex gap-4">
              <button type="button" onClick={() => setPlacesData([...placesData, { place_number: '', place_name: '', description1: '', description2: '', link_text: '', link_url: '' }])} className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition">Add Place</button>
              <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">Save Places</button>
              <button type="button" disabled={isSaving} onClick={resetAllPlaces} className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50">Reset All Places</button>
            </div>
          {renderThemePanel('places', 'Places to Visit')}
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Themes (Culture, Saveurs, Fêtes)</h3>
          <form onSubmit={handleSaveThemes} className="space-y-6">
            {themesData.map((theme, index) => (
              <div key={index} className="p-4 border rounded-lg bg-gray-50 space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-gray-700">Theme: {theme.theme_id}</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label>
                    <input type="text" value={theme.eyebrow || ''} onChange={e => updateTheme(index, 'eyebrow', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input type="text" value={theme.title || ''} onChange={e => updateTheme(index, 'title', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 1</label>
                  <textarea rows="3" value={theme.desc1 || ''} onChange={e => updateTheme(index, 'desc1', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 2</label>
                  <textarea rows="3" value={theme.desc2 || ''} onChange={e => updateTheme(index, 'desc2', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Link Text</label>
                    <input type="text" value={theme.link_text || ''} onChange={e => updateTheme(index, 'link_text', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Link URL</label>
                    <input type="text" value={theme.link_url || ''} onChange={e => updateTheme(index, 'link_url', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                </div>
                {theme.theme_id === 'culture' && (
                  <div className="flex flex-wrap gap-4">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={saveCulture}
                      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : 'Save Culture'}
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={resetCulture}
                      className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                    >
                      Reset Culture
                    </button>
                  </div>
                )}
                                {theme.theme_id === 'saveurs' && (
                  <div className="flex flex-wrap gap-4">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={saveSaveurs}
                      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : 'Save Saveurs'}
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={resetSaveurs}
                      className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                    >
                      Reset Saveurs
                    </button>
                  </div>
                )}
                {theme.theme_id === 'fetes' && (
                  <div className="flex flex-wrap gap-4">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={saveFetes}
                      className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : 'Save Fêtes'}
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={resetFetes}
                      className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                    >
                      Reset Fêtes
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div className="flex gap-4">
              <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">Save Themes</button>
            </div>
          {renderThemePanel('themes', 'Themes')}
          </form>
        </div>

        {prepData && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Préparer (VOTRE VOYAGE, À VOTRE RYTHME)</h3>
          <form onSubmit={handleSavePrep} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Eyebrow</label>
                <input type="text" value={prepData.eyebrow || ''} onChange={e => setPrepData(prev => ({...prev, eyebrow: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
                <input type="text" value={prepData.title || ''} onChange={e => setPrepData(prev => ({...prev, title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
              <h4 className="font-semibold text-gray-700">Article 1: Choisir la période</h4>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" value={prepData.art1_title || ''} onChange={e => setPrepData(prev => ({...prev, art1_title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Desc 1</label>
                <textarea rows="2" value={prepData.art1_desc1 || ''} onChange={e => setPrepData(prev => ({...prev, art1_desc1: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Desc 2</label>
                <textarea rows="2" value={prepData.art1_desc2 || ''} onChange={e => setPrepData(prev => ({...prev, art1_desc2: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link Text</label>
                  <input type="text" value={prepData.art1_link_text || ''} onChange={e => setPrepData(prev => ({...prev, art1_link_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link URL</label>
                  <input type="text" value={prepData.art1_link_url || ''} onChange={e => setPrepData(prev => ({...prev, art1_link_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={savePrepArticle1}
                  className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Article 1'}
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={resetPrepArticle1}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                >
                  Reset Article 1
                </button>
              </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
              <h4 className="font-semibold text-gray-700">Article 2: Dessiner le parcours</h4>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" value={prepData.art2_title || ''} onChange={e => setPrepData(prev => ({...prev, art2_title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Desc 1</label>
                <textarea rows="2" value={prepData.art2_desc1 || ''} onChange={e => setPrepData(prev => ({...prev, art2_desc1: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Desc 2</label>
                <textarea rows="2" value={prepData.art2_desc2 || ''} onChange={e => setPrepData(prev => ({...prev, art2_desc2: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link Text</label>
                  <input type="text" value={prepData.art2_link_text || ''} onChange={e => setPrepData(prev => ({...prev, art2_link_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link URL</label>
                  <input type="text" value={prepData.art2_link_url || ''} onChange={e => setPrepData(prev => ({...prev, art2_link_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={savePrepArticle2}
                  className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Article 2'}
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={resetPrepArticle2}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                >
                  Reset Article 2
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">Save Preparation</button>
              <button type="button" disabled={isSaving} onClick={resetPreparation} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50">Reset Preparation</button>
            </div>
          {renderThemePanel('preparation', 'Préparer')}
          </form>
        </div>
        )}

        {questionData && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8 mb-16">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Questions (POUR PRÉCISER VOS ENVIES)</h3>
          <form onSubmit={handleSaveQuestion} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Eyebrow</label>
                <input type="text" value={questionData.eyebrow || ''} onChange={e => setQuestionData(prev => ({...prev, eyebrow: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
                <input type="text" value={questionData.title || ''} onChange={e => setQuestionData(prev => ({...prev, title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
              <h4 className="font-semibold text-gray-700">Question 1</h4>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" value={questionData.q1_title || ''} onChange={e => setQuestionData(prev => ({...prev, q1_title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea rows="3" value={questionData.q1_desc || ''} onChange={e => setQuestionData(prev => ({...prev, q1_desc: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
              </div>
                            <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={saveQuestion1}
                  className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Question 1'}
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={resetQuestion1}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                >
                  Reset Question 1
                </button>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
              <h4 className="font-semibold text-gray-700">Question 2</h4>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" value={questionData.q2_title || ''} onChange={e => setQuestionData(prev => ({...prev, q2_title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea rows="3" value={questionData.q2_desc || ''} onChange={e => setQuestionData(prev => ({...prev, q2_desc: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
              </div>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={saveQuestion2}
                  className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Question 2'}
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={resetQuestion2}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                >
                  Reset Question 2
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">Save Questions</button>
              <button type="button" disabled={isSaving} onClick={resetQuestions} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50">Reset Questions</button>
            </div>
          {renderThemePanel('questions', 'Questions')}
          </form>
        </div>
        )}

        {moreData && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8 mb-16">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">More (POURSUIVRE LA DÉCOUVERTE)</h3>
          <form onSubmit={handleSaveMore} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Eyebrow</label>
                <input type="text" value={moreData.eyebrow || ''} onChange={e => setMoreData(prev => ({...prev, eyebrow: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
                <input type="text" value={moreData.title || ''} onChange={e => setMoreData(prev => ({...prev, title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
              <h4 className="font-semibold text-gray-700">Top Links</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link 1 Text</label>
                  <input type="text" value={moreData.nav1_text || ''} onChange={e => setMoreData(prev => ({...prev, nav1_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link 1 URL</label>
                  <input type="text" value={moreData.nav1_url || ''} onChange={e => setMoreData(prev => ({...prev, nav1_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link 2 Text</label>
                  <input type="text" value={moreData.nav2_text || ''} onChange={e => setMoreData(prev => ({...prev, nav2_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link 2 URL</label>
                  <input type="text" value={moreData.nav2_url || ''} onChange={e => setMoreData(prev => ({...prev, nav2_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link 3 Text</label>
                  <input type="text" value={moreData.nav3_text || ''} onChange={e => setMoreData(prev => ({...prev, nav3_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link 3 URL</label>
                  <input type="text" value={moreData.nav3_url || ''} onChange={e => setMoreData(prev => ({...prev, nav3_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
              </div>
                            <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={saveTopLinks}
                  className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Top Links'}
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={resetTopLinks}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                >
                  Reset Top Links
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description (References)</label>
              <textarea rows="3" value={moreData.description || ''} onChange={e => setMoreData(prev => ({...prev, description: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
            </div>

              <div className="flex flex-wrap gap-4">
              <button
                type="button"
                disabled={isSaving}
                onClick={saveMoreDescription}
                className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save Description'}
              </button>

              <button
                type="button"
                disabled={isSaving}
                onClick={resetMoreDescription}
                className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
              >
                Reset Description
              </button>
            </div>

            <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
              <h4 className="font-semibold text-gray-700">Sources Links (Footer)</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 1 Text</label>
                  <input type="text" value={moreData.source1_text || ''} onChange={e => setMoreData(prev => ({...prev, source1_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>            
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 1 URL</label>
                  <input type="text" value={moreData.source1_url || ''} onChange={e => setMoreData(prev => ({...prev, source1_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 2 Text</label>
                  <input type="text" value={moreData.source2_text || ''} onChange={e => setMoreData(prev => ({...prev, source2_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 2 URL</label>
                  <input type="text" value={moreData.source2_url || ''} onChange={e => setMoreData(prev => ({...prev, source2_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 3 Text</label>
                  <input type="text" value={moreData.source3_text || ''} onChange={e => setMoreData(prev => ({...prev, source3_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 3 URL</label>
                  <input type="text" value={moreData.source3_url || ''} onChange={e => setMoreData(prev => ({...prev, source3_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 4 Text</label>
                  <input type="text" value={moreData.source4_text || ''} onChange={e => setMoreData(prev => ({...prev, source4_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 4 URL</label>
                  <input type="text" value={moreData.source4_url || ''} onChange={e => setMoreData(prev => ({...prev, source4_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 5 Text</label>
                  <input type="text" value={moreData.source5_text || ''} onChange={e => setMoreData(prev => ({...prev, source5_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source 5 URL</label>
                  <input type="text" value={moreData.source5_url || ''} onChange={e => setMoreData(prev => ({...prev, source5_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
              </div>
                            <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={saveSourceLinks}
                  className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save Sources Links'}
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={resetSourceLinks}
                  className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
                >
                  Reset Sources Links
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">Save More</button>
              <button type="button" disabled={isSaving} onClick={resetMore} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50">Reset More</button>
            </div>
          {renderThemePanel('more', 'More')}
          </form>
        </div>
        )}

        {ctaData && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8 mb-16">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Call to Action (IMAGINONS LA SUITE ENSEMBLE)</h3>
          <form onSubmit={handleSaveCta} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Eyebrow</label>
                <input type="text" value={ctaData.eyebrow || ''} onChange={e => setCtaData(prev => ({...prev, eyebrow: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Title</label>
                <input type="text" value={ctaData.title || ''} onChange={e => setCtaData(prev => ({...prev, title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea rows="3" value={ctaData.description || ''} onChange={e => setCtaData(prev => ({...prev, description: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
                <input type="text" value={ctaData.button_text || ''} onChange={e => setCtaData(prev => ({...prev, button_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Button URL</label>
                <input type="text" value={ctaData.button_url || ''} onChange={e => setCtaData(prev => ({...prev, button_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
            </div>

            <div className="flex gap-4">
              <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">Save CTA</button>
              <button
                type="button"
                disabled={isSaving}
                onClick={resetCta}
                className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
              >
                Reset CTA
              </button>
            </div>
          {renderThemePanel('cta', 'CTA')}
          </form>
        </div>
        )}

        {whyData && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-8 mb-16">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Why Indeora (L’ATTENTION INDEORA)</h3>
          <form onSubmit={handleSaveWhy} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section Eyebrow</label>
                <input type="text" value={whyData.eyebrow || ''} onChange={e => setWhyData(prev => ({...prev, eyebrow: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title Start</label>
                  <input type="text" value={whyData.title_start || ''} onChange={e => setWhyData(prev => ({...prev, title_start: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title Italic (em)</label>
                  <input type="text" value={whyData.title_em || ''} onChange={e => setWhyData(prev => ({...prev, title_em: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Top Link Text</label>
                <input type="text" value={whyData.link_text || ''} onChange={e => setWhyData(prev => ({...prev, link_text: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Top Link URL</label>
                <input type="text" value={whyData.link_url || ''} onChange={e => setWhyData(prev => ({...prev, link_url: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
                <h4 className="font-semibold text-gray-700">Box 1</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image (Icon)</label>
                  <div className="flex items-center gap-4">
                    <img src={whyData.box1_img || '/why-icon-local.svg'} alt="Box 1 Icon" className="w-12 h-12 object-contain bg-gray-200 rounded" />
                    <div className="flex flex-wrap items-center gap-1.5">
                      <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleWhyImageUpload(e, 1)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, [`box1_img`]: url })))}
                        className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                      >
                        Choose Gallery
                      </button>
                    </div>
                    <input type="text" placeholder="Or Image URL" value={whyData.box1_img || ''} onChange={e => setWhyData(prev => ({...prev, box1_img: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input type="text" value={whyData.box1_title || ''} onChange={e => setWhyData(prev => ({...prev, box1_title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea rows="3" value={whyData.box1_desc || ''} onChange={e => setWhyData(prev => ({...prev, box1_desc: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
                </div>
              </div>

              <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
                <h4 className="font-semibold text-gray-700">Box 2</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image (Icon)</label>
                  <div className="flex items-center gap-4">
                    <img src={whyData.box2_img || '/why-icon-tailored.svg'} alt="Box 2 Icon" className="w-12 h-12 object-contain bg-gray-200 rounded" />
                    <div className="flex flex-wrap items-center gap-1.5">
                      <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleWhyImageUpload(e, 2)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, [`box2_img`]: url })))}
                        className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                      >
                        Choose Gallery
                      </button>
                    </div>
                    <input type="text" placeholder="Or Image URL" value={whyData.box2_img || ''} onChange={e => setWhyData(prev => ({...prev, box2_img: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input type="text" value={whyData.box2_title || ''} onChange={e => setWhyData(prev => ({...prev, box2_title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea rows="3" value={whyData.box2_desc || ''} onChange={e => setWhyData(prev => ({...prev, box2_desc: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
                </div>
              </div>

              <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
                <h4 className="font-semibold text-gray-700">Box 3</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image (Icon)</label>
                  <div className="flex items-center gap-4">
                    <img src={whyData.box3_img || '/why-icon-guides.svg'} alt="Box 3 Icon" className="w-12 h-12 object-contain bg-gray-200 rounded" />
                    <div className="flex flex-wrap items-center gap-1.5">
                      <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleWhyImageUpload(e, 3)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, [`box3_img`]: url })))}
                        className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                      >
                        Choose Gallery
                      </button>
                    </div>
                    <input type="text" placeholder="Or Image URL" value={whyData.box3_img || ''} onChange={e => setWhyData(prev => ({...prev, box3_img: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input type="text" value={whyData.box3_title || ''} onChange={e => setWhyData(prev => ({...prev, box3_title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea rows="3" value={whyData.box3_desc || ''} onChange={e => setWhyData(prev => ({...prev, box3_desc: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
                </div>
              </div>

              <div className="p-4 border rounded-lg bg-gray-50 space-y-4">
                <h4 className="font-semibold text-gray-700">Box 4</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image (Icon)</label>
                  <div className="flex items-center gap-4">
                    <img src={whyData.box4_img || '/why-icon-assistance.svg'} alt="Box 4 Icon" className="w-12 h-12 object-contain bg-gray-200 rounded" />
                    <div className="flex flex-wrap items-center gap-1.5">
                      <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleWhyImageUpload(e, 4)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, [`box4_img`]: url })))}
                        className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                      >
                        Choose Gallery
                      </button>
                    </div>
                    <input type="text" placeholder="Or Image URL" value={whyData.box4_img || ''} onChange={e => setWhyData(prev => ({...prev, box4_img: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input type="text" value={whyData.box4_title || ''} onChange={e => setWhyData(prev => ({...prev, box4_title: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea rows="3" value={whyData.box4_desc || ''} onChange={e => setWhyData(prev => ({...prev, box4_desc: e.target.value}))} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-gray-900"></textarea>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button type="submit" disabled={isSaving} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">Save Why Indeora</button>
                         <button
                type="button"
                disabled={isSaving}
                onClick={resetWhyIndeora}
                className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700 disabled:opacity-50"
              >
                Reset Why Indeora
              </button>
            </div>

          {renderThemePanel('why', 'Why Indeora')}
          </form>
        </div>
        )}

      </div>

      {/* Gallery Picker Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Select Image from Gallery</h3>
                <p className="text-xs text-gray-500 mt-0.5">Click any image to select it for this section</p>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 text-xl font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {loadingGallery ? (
                <div className="text-center py-16 text-gray-500">Loading gallery images...</div>
              ) : galleryImages.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <p className="font-semibold text-base mb-1">No images found in gallery</p>
                  <p className="text-xs">Upload images in the Media Gallery tab first.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleSelectFromGallery(img.url)}
                      className="group relative cursor-pointer border rounded-xl overflow-hidden aspect-video bg-gray-50 hover:ring-2 hover:ring-blue-600 transition shadow-sm hover:shadow-md"
                    >
                      <img
                        src={img.url}
                        alt={img.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <span className="px-3 py-1 bg-white text-gray-900 rounded-lg text-xs font-semibold shadow">
                          Choose
                        </span>
                      </div>
                      <span className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded truncate">
                        {img.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end px-6 py-4 border-t bg-gray-50">
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="px-5 py-2 border rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
