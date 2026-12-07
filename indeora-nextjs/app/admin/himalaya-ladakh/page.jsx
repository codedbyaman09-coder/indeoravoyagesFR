'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  breadcrumbHome: "Accueil",
  breadcrumbDestinations: "Destinations",
  breadcrumbText: "Himalaya & Ladakh",
  image: "/ladakh-opt-1600.webp",
  imageAlt: "L’horizon prend de la hauteur.",
  eyebrow: "DESTINATION · Ladakh · Himalaya",
  title: "L’horizon\nprend de la hauteur.",
  desc: "Grands espaces et monastères invitent à ralentir. Un voyage d’altitude demande du temps, une préparation individuelle et un programme adapté aux conditions."
};

const DEFAULT_POSTAGE = {
  eyebrow: "VOYAGER AUTREMENT",
  title: "L’Inde commence là où les itinéraires s’arrêtent.",
  desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
};

const DEFAULT_NAV = [
  { label: "La région", url: "#comprendre" },
  { label: "Géographie", url: "#geographie" },
  { label: "Histoire", url: "#histoire" },
  { label: "Lieux à visiter", url: "#lieux" },
  { label: "Saveurs", url: "#saveurs" },
  { label: "Vie locale", url: "#vie-locale" },
  { label: "Préparer le voyage", url: "#preparer" },
  { label: "Idées de voyage", url: "#idees-voyage" }
];

const DEFAULT_NAV_THEME = {
  nav: { backgroundColor: '#ffffff', margin: '0px', padding: '16px 7%', border: '1px solid #ddd8ce', borderRadius: '0px', width: '100%', height: '', gap: '4px 28px' },
  link: { color: '#393e3a', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.5', margin: '0px', padding: '10px 0' }
};

const DEFAULT_REGION = {
  title: "Le Ladakh, une autre manière d’habiter la montagne.",
  image: "/ladakh-opt-1600.webp",
  imageAlt: "Le monastère de Thiksey et les montagnes du Ladakh.",
  caption: "Le monastère de Thiksey et les montagnes du Ladakh.",
  desc1: "Le Ladakh est un territoire de haute altitude du nord de l’Inde. Des vallées cultivées, des montagnes minérales et des monastères composent un paysage qui surprend souvent après les villes du pays. L’eau, les saisons et les distances y déterminent fortement la vie quotidienne. Ce voyage convient aux amateurs de grands espaces, d’histoire et de rencontres, prêts à avancer lentement.",
  desc2: "L’Himalaya est une vaste chaîne qui traverse plusieurs pays ; le Ladakh n’en représente qu’une partie. Dans nos propositions, une arrivée par la route peut aussi faire découvrir le Punjab et l’Himachal Pradesh avant Leh. Amritsar n’est pas au Ladakh, et Manali se trouve dans l’Himachal Pradesh. Comprendre ces différences aide à choisir entre une traversée et un séjour centré sur les vallées ladakhies."
};

const DEFAULT_REGION_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  photo: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: 'none' },
  image: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_GEOGRAPHIE = {
  title: "Situer les vallées, l’Indus et les hauts plateaux.",
  image: "/destination-nubra-1200.webp",
  imageAlt: "La vallée de Nubra : reliefs minéraux et terres habitées.",
  caption: "La vallée de Nubra : reliefs minéraux et terres habitées.",
  creditText: "Photo : Shri 4545 · CC BY-SA 4.0 · recadrage à l’affichage",
  creditLink: "https://commons.wikimedia.org/wiki/File:Nubra_Valley_Landscape.jpg",
  desc1: "L’administration du Ladakh indique une superficie d’environ 59 146 km² pour le territoire qu’elle administre. Le Ladakh est un territoire de l’Union depuis le 31 octobre 2019, séparé de l’ancien État du Jammu-et-Cachemire. Il est voisin de l’Himachal Pradesh au sud et du Jammu-et-Cachemire à l’ouest ; ses zones frontalières au nord et à l’est sont sensibles et certaines limites sont disputées.",
  desc2: "Les reliefs associent Himalaya, chaîne du Ladakh et Karakoram. L’Indus traverse le territoire et nourrit des vallées où se concentrent villages et cultures. La faible pluviométrie explique l’aspect de désert d’altitude. Les torrents issus de la fonte des neiges et les systèmes d’irrigation rendent possibles champs, vergers et jardins dans les endroits habités.",
  desc3: "Leh se situe autour de 3 500 mètres d’altitude. La vallée de Nubra, les hauts plateaux du Changthang et le Zanskar ont chacun leurs caractéristiques. Un col élevé n’est pas une attraction à collectionner : son franchissement doit être cohérent avec l’acclimatation, les conditions et le programme. Les kilomètres donnent une idée incomplète des temps de déplacement."
};

const DEFAULT_GEOGRAPHIE_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  photo: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: 'none' },
  image: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc3: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_HISTOIRE = {
  title: "Un carrefour entre vallées et routes caravanières.",
  image: "",
  imageAlt: "",
  caption: "",
  creditText: "",
  creditLink: "",
  desc1: "L’histoire du Ladakh s’est construite dans les échanges entre le Tibet, le Cachemire, l’Asie centrale et les régions du nord de l’Inde. Marchands, voyageurs et populations des vallées ont fait circuler marchandises, langues et pratiques religieuses. Les influences tibétaines ont profondément marqué les arts et les traditions bouddhiques, sans effacer les autres héritages locaux.",
  desc2: "Les dynasties royales, notamment les Namgyal, ont développé palais et monastères. Le palais de Leh rappelle le rôle politique de la ville ; les grands ensembles monastiques montrent l’importance des communautés religieuses. Au XIXe siècle, la région est intégrée au royaume dogra du Jammu-et-Cachemire. L’ouverture au tourisme international en 1974 constitue ensuite une étape importante des transformations contemporaines.",
  desc3: "Le Ladakh n’est pas exclusivement bouddhiste. Il accueille aussi d’importantes communautés musulmanes et d’autres traditions, particulièrement dans l’ouest. Leh, Kargil et les villages n’ont pas tous la même histoire ni la même vie culturelle. Une découverte attentive laisse une place à cette diversité et aux enjeux actuels : eau, agriculture, travail saisonnier et évolution du tourisme."
};

const DEFAULT_HISTOIRE_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  photo: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: 'none' },
  image: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc3: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_LIEUX = {
  title: "Les lieux qui donnent du sens au parcours.",
  image: "",
  imageAlt: "",
  caption: "",
  city1_title: "Leh : commencer doucement, puis comprendre la ville.",
  city1_desc: "Le bazar, les ruelles anciennes et le palais permettent de prendre ses repères. On peut découvrir le patrimoine local avec un guide plutôt que multiplier les excursions dès l’arrivée. Le Shanti Stupa offre un panorama, mais les marches et l’effort s’adaptent à votre état et à votre acclimatation. Quelques jours dans la vallée de Leh donnent une meilleure entrée dans le voyage.",
  city2_title: "Shey, Thiksey et Hemis : trois lectures du patrimoine bouddhique.",
  city2_desc: "Shey évoque l’histoire royale ; Thiksey permet d’approcher architecture, images et organisation monastique ; Hemis est associé à une importante tradition religieuse et à un festival connu. Ces lieux abritent des communautés : les prières, les accès et la photographie obéissent à des règles. Une explication des peintures et des symboles enrichit davantage la visite qu’un passage rapide.",
  city3_title: "Alchi, Basgo et Lamayuru : regarder les détails.",
  city3_desc: "Alchi est particulièrement apprécié pour ses peintures anciennes et son art religieux. Basgo mêle vestiges fortifiés et patrimoine ; Lamayuru associe monastère et reliefs érodés. La vallée de l’Indus offre aussi des villages et des cultures qui permettent de comprendre l’environnement. Ces étapes peuvent constituer une découverte plus progressive avant des déplacements vers des secteurs plus élevés.",
  city4_title: "Nubra : villages, dunes et vie agricole.",
  city4_desc: "La vallée associe oasis, rivières, reliefs et, près de Hunder, des dunes et des chameaux de Bactriane. Diskit est un repère monastique majeur. Turtuk offre une autre approche des cultures de la vallée, lorsque l’accès est autorisé. Un séjour prend son sens dans les promenades et les échanges, avec l’accord des habitants ; il ne se résume pas à une photographie dans les dunes.",
  city5_title: "Pangong et Tso Moriri : des lacs dans des milieux fragiles.",
  city5_desc: "Pangong est un lac de haute altitude qui s’étend au-delà de la partie accessible côté indien. Tso Moriri se situe dans le Changthang. Lumière et couleurs changent avec la météo, mais ces étapes restent exigeantes en altitude et en distance. Hébergements, eau et gestion des déchets demandent de l’attention. L’accès dépend des autorisations et des conditions ; les deux lacs ne sont pas à ajouter systématiquement.",
  city6_title: "Kargil et Zanskar : une autre profondeur de voyage.",
  city6_desc: "Kargil ouvre une lecture différente du Ladakh, de ses communautés et de ses échanges. Le Zanskar propose vallées, villages et monastères, mais nécessite un programme spécifique. Les routes, les saisons et les distances peuvent rendre un court séjour trop serré. Ces régions se découvrent mieux comme un choix central que comme une extension improvisée.",
  city7_title: "Manali et Jispa : la route est déjà un voyage.",
  city7_desc: "Une approche depuis Manali traverse l’Himachal Pradesh et des paysages de haute montagne avant de rejoindre le Ladakh. Les nuits et les étapes doivent être étudiées avec soin. Cette liaison est saisonnière et peut subir fermetures ou retards. Une arrivée par avion à Leh constitue une autre formule ; aucune des deux ne dispense d’un temps d’acclimatation adapté.",
  city8_title: "",
  city8_desc: ""
};

const DEFAULT_LIEUX_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: 'none' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  photo: { margin: '0px', padding: '0px', width: '100%', maxWidth: 'none' },
  image: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  article: { backgroundColor: 'transparent', margin: '0px', padding: '24px 0', border: '0px', borderRadius: '0px', width: '100%' },
  articleTitle: { color: '#303637', backgroundColor: '', fontSize: '25px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.2px', lineHeight: '1.35', margin: '0 0 14px', padding: '0px' },
  articleDesc: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_TRIPS_HEADER = {
  eyebrow: "POUR IMAGINER VOTRE PARCOURS",
  title: "Deux idées de voyage dans cette région."
};

const DEFAULT_TRIPS_HEADER_THEME = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', width: '100%', maxWidth: '' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.16', margin: '0px', padding: '0px' }
};

const DEFAULT_SAVEURS = {
  title: "Les saveurs des vallées.",
  image: "/meal-himalaya-ladakh-1200.webp",
  imageAlt: "Thukpa photographié à Leh, au Ladakh : une soupe de nouilles tibétaine partagée par les cuisines de l’Himalaya.",
  caption: "Thukpa photographié à Leh, au Ladakh : une soupe de nouilles tibétaine partagée par les cuisines de l’Himalaya.",
  creditText: "Photo : Ashwin Kumar · CC BY-SA 2.0 · format WebP",
  creditLink: "https://commons.wikimedia.org/wiki/File:Thukpa_(27989841733).jpg",
  desc1: "La thukpa, soupe de nouilles, et les momos font partie des plats que les voyageurs rencontrent souvent. Les skyu, à base de pâte et de légumes, donnent une autre approche de la cuisine ladakhie. L’orge et la tsampa rappellent les cultures adaptées au milieu ; abricots et produits des vergers sont présents dans plusieurs vallées. Les recettes et les pratiques varient entre familles et communautés.",
  desc2: "Un thé, un repas préparé dans une maison ou une visite de ferme, lorsqu’ils sont organisés avec les habitants, permettent de comprendre le lien entre cuisine et saisons. Demandez ce qui est cultivé sur place plutôt que de chercher seulement un plat « typique ». La disponibilité de certains ingrédients et le confort des adresses changent selon les secteurs et la période."
};

const DEFAULT_SAVEURS_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  photo: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: '' },
  image: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  creditLink: { color: '#69716b', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '5px 0' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_VIE_LOCALE = {
  title: "Une culture vivante, au-delà des monastères.",
  image: "/culture-himalaya-ladakh-1200.webp",
  imageAlt: "Danses masquées au festival de Hemis, au Ladakh.",
  caption: "Danses masquées au festival de Hemis, au Ladakh.",
  creditText: "Photo : Sdesh (Sarang Deshpande) · CC BY-SA 4.0 · format WebP",
  creditLink: "https://commons.wikimedia.org/wiki/File:Reverie_-_Sarang_Deshpande.jpg",
  desc1: "Les moulins à prières, les stupas et les murs de mani font partie du paysage religieux. Leurs usages s’expliquent avec respect ; on suit les consignes locales plutôt que de les traiter comme des accessoires. Les festivals peuvent inclure danses et cérémonies, mais ils sont d’abord des événements pour les communautés. Les dates se vérifient chaque année.",
  desc2: "L’agriculture irriguée, l’élevage, le travail de la laine et les échanges entre villages racontent une autre dimension du Ladakh. Une promenade accompagnée dans un village peut permettre de voir l’organisation des champs et de l’eau. Demandez avant toute photographie et choisissez des rencontres consenties. Limiter les déchets et utiliser l’eau avec mesure a ici un effet concret."
};

const DEFAULT_VIE_LOCALE_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  photo1: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: '' },
  image1: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption1: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  photo2: { margin: '22px 0 0', padding: '0px', width: '100%', maxWidth: '' },
  image2: { width: '100%', height: 'auto', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  caption2: { color: '#69716b', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.65', margin: '0px', padding: '10px 0 0' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_PREPARER = {
  title: "Préparer l’altitude et choisir la saison.",
  desc1: "L’été, souvent de juin à septembre, est la période la plus simple pour de nombreux circuits, mais la route depuis Manali et chaque secteur suivent leurs propres conditions. Mai et octobre peuvent convenir à certaines découvertes avec davantage de froid et de contraintes. L’hiver nécessite une proposition spécifique : hébergements, routes et activités ne fonctionnent pas comme en été.",
  desc2: "Un séjour d’environ dix à quatorze jours laisse plus de place à la vallée de Leh et à une sélection d’autres secteurs. À l’arrivée à Leh, prévoyez au moins 48 heures de repos complet avant de partir vers des secteurs plus élevés, conformément à l’avis du tourisme local. Demandez aussi un avis médical individualisé avant un voyage d’altitude. Notre programme tient compte de l’acclimatation, sans promettre qu’elle supprime tous les risques. Autorisations, accès, météo et liaisons sont vérifiés avant confirmation ; des étapes peuvent être adaptées sur place."
};

const DEFAULT_PREPARER_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_REPERES = {
  title: "Pour approfondir votre découverte.",
  desc: "Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours.",
  links: [
    { label: "Ladakh · vue d’ensemble", url: "https://www.incredibleindia.gov.in/en/ladakh", external: true },
    { label: "Leh, histoire et premiers repères", url: "https://www.incredibleindia.gov.in/en/ladakh/leh", external: true },
    { label: "Diskit et la vallée de Nubra", url: "https://www.incredibleindia.gov.in/en/ladakh/leh/diskit-monastery", external: true },
    { label: "Shanti Stupa, au-dessus de Leh", url: "https://www.incredibleindia.gov.in/en/ladakh/leh/shanti-stupa", external: true },
    { label: "Kargil, une autre vallée du Ladakh", url: "https://www.incredibleindia.gov.in/en/ladakh/kargil", external: true },
    { label: "Quand partir en Inde ?", url: "/quand-partir-inde", external: false },
    { label: "Conseils pratiques pour votre voyage", url: "/conseils-pratiques", external: false }
  ]
};

const DEFAULT_REPERES_THEME = {
  section: { backgroundColor: '#f5f6f3', margin: '0px', padding: '30px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  title: { color: '#303637', backgroundColor: '', fontSize: '28px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  nav: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px', width: '100%', gap: '8px 20px' },
  link: { color: '#4d5754', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '10px 0' }
};

const DEFAULT_CARDS = [
  {
    link: "/ladakh-route",
    image: "/ladakh-opt-960.webp",
    alt: "Vers le Ladakh, par la route",
    eyebrow: "Route de montagne",
    title: "Vers le Ladakh, par la route",
    desc: "Amritsar, Manali et Jispa jusqu’à Leh.",
    linkText: "Découvrir ce voyage"
  },
  {
    link: "/ladakh-essentiel",
    image: "/ladakh-opt-960.webp",
    alt: "Le Ladakh, l’essentiel",
    eyebrow: "Vallées & monastères",
    title: "Le Ladakh, l’essentiel",
    desc: "Leh, Nubra et Pangong, selon les conditions.",
    linkText: "Découvrir ce voyage"
  }
];

const DEFAULT_CTA = {
  eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
  title: "Et si nous en parlions ?",
  desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  buttonText: "Créons votre voyage",
  buttonLink: "/creer-mon-voyage?envie=Himalaya%20%26%20Ladakh"
};

const DEFAULT_WHY = {
  eyebrow: "L’ATTENTION INDEORA",
  title_start: "Pourquoi voyager ",
  title_em: "avec Indeora ?",
  linkText: "Rencontrer notre équipe →",
  linkUrl: "/a-propos",
  box1_title: "Experts locaux",
  box1_desc: "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
  box1_img: "",
  box2_title: "Voyages sur mesure",
  box2_desc: "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
  box2_img: "",
  box3_title: "Guides privés",
  box3_desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
  box3_img: "",
  box4_title: "Assistance voyage 24h/24 et 7j/7",
  box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
  box4_img: ""
};

const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', margin: '-102px 0 0 0', padding: '0px', border: '', borderRadius: '', width: '100%', height: '620px' },
  image: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', margin: '0px', padding: '0px' },
  breadcrumbs: { color: '#f5f0e5', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '0px' },
  content: { backgroundColor: '', margin: '0px', padding: '0px', width: '', maxWidth: '900px' },
  eyebrow: { color: '#ead2a3', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0 0 16px', padding: '0px' },
  title: { color: '#fff8e9', backgroundColor: '', fontSize: '68px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1px', lineHeight: '1.12', margin: '0 0 24px', padding: '0px' },
  desc: { color: '#f4f1e9', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_POSTAGE_THEME = {
  section: { backgroundColor: '#f6eedb', margin: '-47px auto 28px', padding: '18px 26px 18px 90px', border: '1px solid #ded1b1', borderRadius: '0px', width: '72.6%', height: '', gap: '25px' },
  copy: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: 'auto', maxWidth: '760px' },
  eyebrow: { color: '#946d3e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2px', lineHeight: '1.6', margin: '0 0 8px', padding: '0px' },
  title: { color: '#244330', backgroundColor: '', fontSize: '25px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.22', margin: '0 0 9px', padding: '0px' },
  desc: { color: '#5a604c', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.55', margin: '0px', padding: '0px' },
  seal: { backgroundColor: '', margin: '0px', padding: '0px', border: '0px', borderRadius: '50%', width: '138px', height: '138px' }
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '70px 7% 80px', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px', padding: '0px' },
  title: { color: '#193e35', backgroundColor: '', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', textTransform: 'none', letterSpacing: '-0.5px', lineHeight: '1.2', margin: '0 0 20px', padding: '0px' },
  desc: { color: '#424a46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.75', margin: '18px 0 25px', padding: '0px' },
  button: { color: '#193e35', backgroundColor: '#c5a059', fontSize: '13px', fontWeight: '500', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '14px 28px', border: '0px', borderRadius: '0px', width: 'auto', height: 'auto' }
};

const DEFAULT_WHY_THEME = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', width: '100%', maxWidth: '' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.16', margin: '0px', padding: '0px' },
  titleEm: { color: '#123f35', fontStyle: 'italic', fontWeight: '400' },
  link: { color: '#99533f', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0px', padding: '0 0 8px' },
  grid: { backgroundColor: 'transparent', margin: '0px', padding: '0px', gap: '22px' },
  article: { backgroundColor: '#303637', margin: '0px', padding: '28px 24px 32px', border: '1px solid #4a5051', borderRadius: '16px' },
  illustration: { width: '80px', height: '74px', margin: '0 auto 16px', padding: '0px', borderRadius: '0px' },
  boxTitle: { color: '#ffffff', backgroundColor: '', fontSize: '22px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.3', margin: '0 0 12px', padding: '0px' },
  boxDesc: { color: '#e2ded6', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.75', margin: '0px', padding: '0px' }
};

const DEFAULT_CARD_THEME_ITEM = {
  card: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px', width: '100%', maxWidth: 'none', height: 'auto' },
  image: { width: '100%', height: '300px', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '19px 0 23px', borderBottom: '1px solid #d8d5c9' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: 'normal', lineHeight: '1.6', margin: '0 0 11px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '29px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 14px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.75', margin: '14px 0 18px', padding: '0px' },
  link: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0px', padding: '0 0 8px' }
};

const DEFAULT_CARDS_THEME = [
  { ...DEFAULT_CARD_THEME_ITEM },
  { ...DEFAULT_CARD_THEME_ITEM }
];

function HeroThemeControls({ title, value, onChange }) {
  const labels = {
    color: 'Text Color', backgroundColor: 'Background Color', fontSize: 'Font Size',
    fontWeight: 'Font Weight', fontFamily: 'Font Family', textAlign: 'Text Align',
    textTransform: 'Text Transform', letterSpacing: 'Letter Spacing', lineHeight: 'Line Height',
    margin: 'Margin', padding: 'Padding', border: 'Border', borderRadius: 'Border Radius',
    width: 'Width', maxWidth: 'Max Width', height: 'Height', gap: 'Gap', objectFit: 'Object Fit', objectPosition: 'Object Position'
  };
  const choices = {
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-medium text-gray-700 mb-4">{title}</h5>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs text-gray-500 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm">
                <option value="">Default</option>
                {choices[field].map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : (
              <input type="text" value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} placeholder="Default" className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm" />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function AdminIndeDuNordPage() {
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [savingHeroTheme, setSavingHeroTheme] = useState(false);
  const [postageData, setPostageData] = useState(DEFAULT_POSTAGE);
  const [postageTheme, setPostageTheme] = useState(DEFAULT_POSTAGE_THEME);
  const [savingPostageTheme, setSavingPostageTheme] = useState(false);
  const [navData, setNavData] = useState(DEFAULT_NAV);
  const [savingNav, setSavingNav] = useState(false);
  const [navTheme, setNavTheme] = useState(DEFAULT_NAV_THEME);
  const [savingNavTheme, setSavingNavTheme] = useState(false);
  const [regionData, setRegionData] = useState(DEFAULT_REGION);
  const [savingRegion, setSavingRegion] = useState(false);
  const [regionTheme, setRegionTheme] = useState(DEFAULT_REGION_THEME);
  const [savingRegionTheme, setSavingRegionTheme] = useState(false);
  const [geographieData, setGeographieData] = useState(DEFAULT_GEOGRAPHIE);
  const [savingGeographie, setSavingGeographie] = useState(false);
  const [geographieTheme, setGeographieTheme] = useState(DEFAULT_GEOGRAPHIE_THEME);
  const [savingGeographieTheme, setSavingGeographieTheme] = useState(false);
  const [histoireData, setHistoireData] = useState(DEFAULT_HISTOIRE);
  const [savingHistoire, setSavingHistoire] = useState(false);
  const [histoireTheme, setHistoireTheme] = useState(DEFAULT_HISTOIRE_THEME);
  const [savingHistoireTheme, setSavingHistoireTheme] = useState(false);
  const [lieuxData, setLieuxData] = useState(DEFAULT_LIEUX);
  const [savingLieux, setSavingLieux] = useState(false);
  const [lieuxTheme, setLieuxTheme] = useState(DEFAULT_LIEUX_THEME);
  const [savingLieuxTheme, setSavingLieuxTheme] = useState(false);
  const [tripsHeaderData, setTripsHeaderData] = useState(DEFAULT_TRIPS_HEADER);
  const [savingTripsHeader, setSavingTripsHeader] = useState(false);
  const [tripsHeaderTheme, setTripsHeaderTheme] = useState(DEFAULT_TRIPS_HEADER_THEME);
  const [savingTripsHeaderTheme, setSavingTripsHeaderTheme] = useState(false);
  const [saveursData, setSaveursData] = useState(DEFAULT_SAVEURS);
  const [savingSaveurs, setSavingSaveurs] = useState(false);
  const [saveursTheme, setSaveursTheme] = useState(DEFAULT_SAVEURS_THEME);
  const [savingSaveursTheme, setSavingSaveursTheme] = useState(false);
  const [vieLocaleData, setVieLocaleData] = useState(DEFAULT_VIE_LOCALE);
  const [savingVieLocale, setSavingVieLocale] = useState(false);
  const [vieLocaleTheme, setVieLocaleTheme] = useState(DEFAULT_VIE_LOCALE_THEME);
  const [savingVieLocaleTheme, setSavingVieLocaleTheme] = useState(false);
  const [preparerData, setPreparerData] = useState(DEFAULT_PREPARER);
  const [savingPreparer, setSavingPreparer] = useState(false);
  const [preparerTheme, setPreparerTheme] = useState(DEFAULT_PREPARER_THEME);
  const [savingPreparerTheme, setSavingPreparerTheme] = useState(false);
  const [reperesData, setReperesData] = useState(DEFAULT_REPERES);
  const [savingReperes, setSavingReperes] = useState(false);
  const [reperesTheme, setReperesTheme] = useState(DEFAULT_REPERES_THEME);
  const [savingReperesTheme, setSavingReperesTheme] = useState(false);
  const [cardsData, setCardsData] = useState(DEFAULT_CARDS);
  const [cardsTheme, setCardsTheme] = useState(DEFAULT_CARDS_THEME);
  const [savingCardsTheme, setSavingCardsTheme] = useState(false);
  const [ctaData, setCtaData] = useState(DEFAULT_CTA);
  const [ctaTheme, setCtaTheme] = useState(DEFAULT_CTA_THEME);
  const [savingCtaTheme, setSavingCtaTheme] = useState(false);
  const [whyData, setWhyData] = useState(DEFAULT_WHY);
  const [whyTheme, setWhyTheme] = useState(DEFAULT_WHY_THEME);
  const [savingWhyTheme, setSavingWhyTheme] = useState(false);

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [activePickerCallback, setActivePickerCallback] = useState(null);

  const fetchGalleryImages = async () => {
    try {
      setLoadingGallery(true);
      const res = await fetch('/api/admin/gallery');
      const data = await res.json();
      if (data.success) {
        setGalleryImages(data.data || data.images || []);
      }
    } catch (e) {
      console.error('Error fetching gallery:', e);
    } finally {
      setLoadingGallery(false);
    }
  };

  const openGalleryModal = (callback) => {
    setActivePickerCallback(() => callback);
    setGalleryOpen(true);
    fetchGalleryImages();
  };

  const selectGalleryImage = (imgUrl) => {
    if (activePickerCallback) {
      activePickerCallback(imgUrl);
    }
    setGalleryOpen(false);
  };


  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [savingHero, setSavingHero] = useState(false);
  const [savingPostage, setSavingPostage] = useState(false);
  const [savingCards, setSavingCards] = useState(false);
  const [savingCta, setSavingCta] = useState(false);
  const [savingWhy, setSavingWhy] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const results = await Promise.all([
        fetch('/api/admin/himalaya-ladakh/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/nav').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/nav-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/region').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/region-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/geographie').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/geographie-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/histoire').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/histoire-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/lieux').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/lieux-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/trips-header').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/trips-header-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/cards').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/cards-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/saveurs').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/saveurs-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/vie-locale').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/vie-locale-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/preparer').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/preparer-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/reperes').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/reperes-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/cta-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/himalaya-ladakh/why-theme').then(r => r.json()).catch(() => null),
      ]);

      const [
        heroRes, heroThemeRes,
        postageRes, postageThemeRes,
        navRes, navThemeRes,
        regionRes, regionThemeRes,
        geoRes, geoThemeRes,
        histRes, histThemeRes,
        lieuxRes, lieuxThemeRes,
        tripsRes, tripsThemeRes,
        cardsRes, cardsThemeRes,
        saveursRes, saveursThemeRes,
        vieRes, vieThemeRes,
        prepRes, prepThemeRes,
        repRes, repThemeRes,
        ctaRes, ctaThemeRes,
        whyRes, whyThemeRes
      ] = results;

      if (heroRes?.success && heroRes.data) setHeroData({ ...DEFAULT_HERO, ...heroRes.data });
      if (heroThemeRes?.success && heroThemeRes.data) setHeroTheme({ ...DEFAULT_HERO_THEME, ...heroThemeRes.data });
      if (postageRes?.success && postageRes.data) setPostageData({ ...DEFAULT_POSTAGE, ...postageRes.data });
      if (postageThemeRes?.success && postageThemeRes.data) setPostageTheme({ ...DEFAULT_POSTAGE_THEME, ...postageThemeRes.data });
      if (navRes?.success && navRes.data) setNavData(navRes.data);
      if (navThemeRes?.success && navThemeRes.data) setNavTheme({ ...DEFAULT_NAV_THEME, ...navThemeRes.data });
      if (regionRes?.success && regionRes.data) setRegionData({ ...DEFAULT_REGION, ...regionRes.data });
      if (regionThemeRes?.success && regionThemeRes.data) setRegionTheme({ ...DEFAULT_REGION_THEME, ...regionThemeRes.data });
      if (geoRes?.success && geoRes.data) setGeographieData({ ...DEFAULT_GEOGRAPHIE, ...geoRes.data });
      if (geoThemeRes?.success && geoThemeRes.data) setGeographieTheme({ ...DEFAULT_GEOGRAPHIE_THEME, ...geoThemeRes.data });
      if (histRes?.success && histRes.data) setHistoireData({ ...DEFAULT_HISTOIRE, ...histRes.data });
      if (histThemeRes?.success && histThemeRes.data) setHistoireTheme({ ...DEFAULT_HISTOIRE_THEME, ...histThemeRes.data });
      if (lieuxRes?.success && lieuxRes.data) setLieuxData({ ...DEFAULT_LIEUX, ...lieuxRes.data });
      if (lieuxThemeRes?.success && lieuxThemeRes.data) setLieuxTheme({ ...DEFAULT_LIEUX_THEME, ...lieuxThemeRes.data });
      if (tripsRes?.success && tripsRes.data) setTripsHeaderData({ ...DEFAULT_TRIPS_HEADER, ...tripsRes.data });
      if (tripsThemeRes?.success && tripsThemeRes.data) setTripsHeaderTheme({ ...DEFAULT_TRIPS_HEADER_THEME, ...tripsThemeRes.data });
      if (cardsRes?.success && cardsRes.data) setCardsData(cardsRes.data);
      if (cardsThemeRes?.success && cardsThemeRes.data && Array.isArray(cardsThemeRes.data)) {
        setCardsTheme(cardsThemeRes.data.map(item => ({ ...DEFAULT_CARD_THEME_ITEM, ...item })));
      }
      if (saveursRes?.success && saveursRes.data) setSaveursData({ ...DEFAULT_SAVEURS, ...saveursRes.data });
      if (saveursThemeRes?.success && saveursThemeRes.data) setSaveursTheme({ ...DEFAULT_SAVEURS_THEME, ...saveursThemeRes.data });
      if (vieRes?.success && vieRes.data) setVieLocaleData({ ...DEFAULT_VIE_LOCALE, ...vieRes.data });
      if (vieThemeRes?.success && vieThemeRes.data) setVieLocaleTheme({ ...DEFAULT_VIE_LOCALE_THEME, ...vieThemeRes.data });
      if (prepRes?.success && prepRes.data) setPreparerData({ ...DEFAULT_PREPARER, ...prepRes.data });
      if (prepThemeRes?.success && prepThemeRes.data) setPreparerTheme({ ...DEFAULT_PREPARER_THEME, ...prepThemeRes.data });
      if (repRes?.success && repRes.data) setReperesData({ ...DEFAULT_REPERES, ...repRes.data });
      if (repThemeRes?.success && repThemeRes.data) setReperesTheme({ ...DEFAULT_REPERES_THEME, ...repThemeRes.data });
      if (ctaRes?.success && ctaRes.data) setCtaData({ ...DEFAULT_CTA, ...ctaRes.data });
      if (ctaThemeRes?.success && ctaThemeRes.data) setCtaTheme({ ...DEFAULT_CTA_THEME, ...ctaThemeRes.data });
      if (whyRes?.success && whyRes.data) setWhyData({ ...DEFAULT_WHY, ...whyRes.data });
      if (whyThemeRes?.success && whyThemeRes.data) setWhyTheme({ ...DEFAULT_WHY_THEME, ...whyThemeRes.data });
    } catch (error) {
      console.error('Error fetching himalaya-ladakh settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleHeroThemeChange = (element, field, value) => {
    setHeroTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleHeroThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingHeroTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/himalaya-ladakh/hero-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(heroTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Hero Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingHeroTheme(false);
    }
  };

  const handleHeroThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles du Hero ?')) return;
    setHeroTheme(DEFAULT_HERO_THEME);
    setSavingHeroTheme(true);
    try {
      const res = await fetch('/api/admin/himalaya-ladakh/hero-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_HERO_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Hero Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingHeroTheme(false);
    }
  };

  const handlePostageThemeChange = (element, field, value) => {
    setPostageTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handlePostageThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingPostageTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/himalaya-ladakh/postage-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postageTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Signature / Postage Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingPostageTheme(false);
    }
  };

  const handlePostageThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la section Signature ?')) return;
    setPostageTheme(DEFAULT_POSTAGE_THEME);
    setSavingPostageTheme(true);
    try {
      const res = await fetch('/api/admin/himalaya-ladakh/postage-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_POSTAGE_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Signature / Postage Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingPostageTheme(false);
    }
  };

  const handleNavThemeChange = (element, field, value) => {
    setNavTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleNavThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingNavTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/himalaya-ladakh/nav-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(navTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Sommaire Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingNavTheme(false);
    }
  };

  const handleNavThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles du Sommaire ?')) return;
    setNavTheme(DEFAULT_NAV_THEME);
    setSavingNavTheme(true);
    try {
      const res = await fetch('/api/admin/himalaya-ladakh/nav-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_NAV_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Sommaire Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingNavTheme(false);
    }
  };

  const handleRegionThemeChange = (element, field, value) => {
    setRegionTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleRegionThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingRegionTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/himalaya-ladakh/region-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regionTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Section La région Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingRegionTheme(false);
    }
  };

  const handleRegionThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la section La région ?')) return;
    setRegionTheme(DEFAULT_REGION_THEME);
    setSavingRegionTheme(true);
    try {
      const res = await fetch('/api/admin/himalaya-ladakh/region-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_REGION_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Section La région Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingRegionTheme(false);
    }
  };

  const handleGeographieThemeChange = (element, field, value) => {
    setGeographieTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleGeographieThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingGeographieTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/himalaya-ladakh/geographie-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(geographieTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Section Géographie Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingGeographieTheme(false);
    }
  };

  const handleGeographieThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la section Géographie ?')) return;
    setGeographieTheme(DEFAULT_GEOGRAPHIE_THEME);
    setSavingGeographieTheme(true);
    try {
      const res = await fetch('/api/admin/himalaya-ladakh/geographie-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_GEOGRAPHIE_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Section Géographie Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingGeographieTheme(false);
    }
  };

  const handleHistoireThemeChange = (element, field, value) => {
    setHistoireTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleHistoireThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingHistoireTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/himalaya-ladakh/histoire-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(histoireTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Section Histoire Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingHistoireTheme(false);
    }
  };

  const handleHistoireThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la section Histoire ?')) return;
    setHistoireTheme(DEFAULT_HISTOIRE_THEME);
    setSavingHistoireTheme(true);
    try {
      const res = await fetch('/api/admin/himalaya-ladakh/histoire-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_HISTOIRE_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Section Histoire Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingHistoireTheme(false);
    }
  };

  const handleLieuxThemeChange = (element, field, value) => {
    setLieuxTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleLieuxThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingLieuxTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/himalaya-ladakh/lieux-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lieuxTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Section Lieux Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingLieuxTheme(false);
    }
  };

  const handleLieuxThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la section Lieux à visiter ?')) return;
    setLieuxTheme(DEFAULT_LIEUX_THEME);
    setSavingLieuxTheme(true);
    try {
      const res = await fetch('/api/admin/himalaya-ladakh/lieux-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_LIEUX_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Section Lieux Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingLieuxTheme(false);
    }
  };

  const handleTripsHeaderThemeChange = (element, field, value) => {
    setTripsHeaderTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleTripsHeaderThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingTripsHeaderTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/himalaya-ladakh/trips-header-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tripsHeaderTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('En-tête Idées de voyage Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingTripsHeaderTheme(false);
    }
  };

  const handleTripsHeaderThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de l’en-tête Idées de voyage ?')) return;
    setTripsHeaderTheme(DEFAULT_TRIPS_HEADER_THEME);
    setSavingTripsHeaderTheme(true);
    try {
      const res = await fetch('/api/admin/himalaya-ladakh/trips-header-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_TRIPS_HEADER_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('En-tête Idées de voyage Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingTripsHeaderTheme(false);
    }
  };

  const handleSaveursThemeChange = (element, field, value) => {
    setSaveursTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleVieLocaleThemeChange = (element, field, value) => {
    setVieLocaleTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handlePreparerThemeChange = (element, field, value) => {
    setPreparerTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleReperesThemeChange = (element, field, value) => {
    setReperesTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };


  const handleCtaThemeChange = (element, field, value) => {
    setCtaTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleWhyThemeChange = (element, field, value) => {
    setWhyTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleCardThemeChange = (cardIndex, element, field, value) => {
    setCardsTheme((prev) => {
      const next = [...prev];
      while (next.length <= cardIndex) {
        next.push({ ...DEFAULT_CARD_THEME_ITEM });
      }
      const targetCard = { ...DEFAULT_CARD_THEME_ITEM, ...(next[cardIndex] || {}) };
      targetCard[element] = {
        ...(targetCard[element] || {}),
        [field]: value
      };
      next[cardIndex] = targetCard;
      return next;
    });
  };

  const KEY_TO_ENDPOINT = {
    'page_himalaya_ladakh_hero': '/api/admin/himalaya-ladakh/hero',
    'page_himalaya_ladakh_theme_hero': '/api/admin/himalaya-ladakh/hero-theme',
    'page_himalaya_ladakh_postage': '/api/admin/himalaya-ladakh/postage',
    'page_himalaya_ladakh_theme_postage': '/api/admin/himalaya-ladakh/postage-theme',
    'page_himalaya_ladakh_nav': '/api/admin/himalaya-ladakh/nav',
    'page_himalaya_ladakh_theme_nav': '/api/admin/himalaya-ladakh/nav-theme',
    'page_himalaya_ladakh_region': '/api/admin/himalaya-ladakh/region',
    'page_himalaya_ladakh_theme_region': '/api/admin/himalaya-ladakh/region-theme',
    'page_himalaya_ladakh_geographie': '/api/admin/himalaya-ladakh/geographie',
    'page_himalaya_ladakh_theme_geographie': '/api/admin/himalaya-ladakh/geographie-theme',
    'page_himalaya_ladakh_histoire': '/api/admin/himalaya-ladakh/histoire',
    'page_himalaya_ladakh_theme_histoire': '/api/admin/himalaya-ladakh/histoire-theme',
    'page_himalaya_ladakh_lieux': '/api/admin/himalaya-ladakh/lieux',
    'page_himalaya_ladakh_theme_lieux': '/api/admin/himalaya-ladakh/lieux-theme',
    'page_himalaya_ladakh_trips_header': '/api/admin/himalaya-ladakh/trips-header',
    'page_himalaya_ladakh_theme_trips_header': '/api/admin/himalaya-ladakh/trips-header-theme',
    'page_himalaya_ladakh_cards': '/api/admin/himalaya-ladakh/cards',
    'page_himalaya_ladakh_theme_cards': '/api/admin/himalaya-ladakh/cards-theme',
    'page_himalaya_ladakh_saveurs': '/api/admin/himalaya-ladakh/saveurs',
    'page_himalaya_ladakh_theme_saveurs': '/api/admin/himalaya-ladakh/saveurs-theme',
    'page_himalaya_ladakh_vie_locale': '/api/admin/himalaya-ladakh/vie-locale',
    'page_himalaya_ladakh_theme_vie_locale': '/api/admin/himalaya-ladakh/vie-locale-theme',
    'page_himalaya_ladakh_preparer': '/api/admin/himalaya-ladakh/preparer',
    'page_himalaya_ladakh_theme_preparer': '/api/admin/himalaya-ladakh/preparer-theme',
    'page_himalaya_ladakh_reperes': '/api/admin/himalaya-ladakh/reperes',
    'page_himalaya_ladakh_theme_reperes': '/api/admin/himalaya-ladakh/reperes-theme',
    'page_himalaya_ladakh_cta': '/api/admin/himalaya-ladakh/cta',
    'page_himalaya_ladakh_theme_cta': '/api/admin/himalaya-ladakh/cta-theme',
    'page_himalaya_ladakh_why': '/api/admin/himalaya-ladakh/why',
    'page_himalaya_ladakh_theme_why': '/api/admin/himalaya-ladakh/why-theme',
  };

  const saveSection = async (key, value, setSaving) => {
    setSaving(true);
    try {
      const endpoint = KEY_TO_ENDPOINT[key] || '/api/admin/settings';
      const isDedicated = Boolean(KEY_TO_ENDPOINT[key]);

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: isDedicated ? JSON.stringify(value) : JSON.stringify({ key, value: JSON.stringify(value) })
      });
      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Enregistré avec succès !');
      } else {
        alert('Erreur lors de l’enregistrement.');
      }
    } catch (e) {
      alert('Erreur réseau.');
    } finally {
      setSaving(false);
    }
  };

  const resetSection = async (key, defaultValue, stateSetter, setSaving) => {
    stateSetter(defaultValue);
    if (setSaving) setSaving(true);
    try {
      const endpoint = KEY_TO_ENDPOINT[key] || '/api/admin/settings';
      const isDedicated = Boolean(KEY_TO_ENDPOINT[key]);

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: isDedicated ? JSON.stringify(defaultValue) : JSON.stringify({ key, value: JSON.stringify(defaultValue) })
      });
      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Réinitialisé avec succès !');
      } else {
        alert('Erreur lors de la réinitialisation.');
      }
    } catch (e) {
      alert('Erreur réseau.');
    } finally {
      if (setSaving) setSaving(false);
    }
  };

  const handleImageUpload = async (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const data = await res.json();
        callback(data.url);
      } else {
        alert('Échec de téléchargement de l’image.');
      }
    } catch (err) {
      alert('Erreur de téléchargement.');
    }
  };

  if (loading) return <div className="p-8">Chargement en cours...</div>;

  return (
    <div className="p-8 h-full overflow-y-auto w-full">
      {/* Header Breadcrumb & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-gray-200 gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link href="/admin/destinations" className="hover:text-blue-600 transition">Destinations</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Himalaya & Ladakh</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Himalaya & Ladakh — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les voyages présentés et les textes de la page /himalaya-ladakh.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/himalaya-ladakh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 border rounded-lg bg-white text-gray-700 hover:bg-gray-50 text-sm font-semibold transition shadow-sm"
          >
            <span>Voir le site</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
          <Link
            href="/admin/destinations"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-lg transition shadow-sm"
          >
            ← Retour à Destinations
          </Link>
        </div>
      </div>

      {saveSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm flex items-center gap-2">
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/himalaya-ladakh</code> !
        </div>
      )}

      {/* 1. Hero Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">1. Hero Section (Haut de page)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_hero', heroData, setSavingHero); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Eyebrow</label>
              <input
                type="text"
                value={heroData.eyebrow}
                onChange={(e) => setHeroData({ ...heroData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={heroData.title}
                onChange={(e) => setHeroData({ ...heroData, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">Description</label>
              <textarea
                value={heroData.desc}
                onChange={(e) => setHeroData({ ...heroData, desc: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                rows="2"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Breadcrumb Middle Link (Destinations)</label>
              <input
                type="text"
                value={heroData.breadcrumbDestinations || ''}
                onChange={(e) => setHeroData({ ...heroData, breadcrumbDestinations: e.target.value })}
                placeholder="Destinations"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Breadcrumb Sub-text (Page Actuelle)</label>
              <input
                type="text"
                value={heroData.breadcrumbText}
                onChange={(e) => setHeroData({ ...heroData, breadcrumbText: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Image Alt Text</label>
              <input
                type="text"
                value={heroData.imageAlt}
                onChange={(e) => setHeroData({ ...heroData, imageAlt: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">Hero Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setHeroData({ ...heroData, image: url }))}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setHeroData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {heroData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={heroData.image} alt="Hero" className="h-24 w-auto object-cover rounded shadow-sm border" />
                  <span className="text-xs text-gray-500 truncate max-w-xs">{heroData.image}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingHero} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingHero ? 'Enregistrement...' : 'Enregistrer le Hero'}
            </button>
            <button
              type="button"
              disabled={savingHero}
              onClick={() => resetSection('page_himalaya_ladakh_hero', DEFAULT_HERO, setHeroData, setSavingHero)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Hero Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Hero Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles du Hero (couleurs, polices, dimensions, espacements). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleHeroThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_HERO_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Hero Complete Section (Conteneur principal)',
                  image: 'Hero Background Image (Image de fond)',
                  breadcrumbs: 'Hero Fil d’Ariane (Breadcrumbs)',
                  content: 'Hero Content Wrapper (Bloc textes)',
                  eyebrow: 'Hero Eyebrow (Surtitre)',
                  title: 'Hero Title (Titre)',
                  desc: 'Hero Description (Sous-titre)'
                }[element] || element}
                value={{ ...DEFAULT_HERO_THEME[element], ...(heroTheme[element] || {}) }}
                onChange={(field, value) => handleHeroThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingHeroTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingHeroTheme ? 'Enregistrement...' : 'Enregistrer Hero Theme'}
              </button>
              <button
                type="button"
                disabled={savingHeroTheme}
                onClick={handleHeroThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Hero Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 2. Notre Signature (Postage) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">2. Notre Signature (Voyager Autrement)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_postage', postageData, setSavingPostage); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Eyebrow</label>
              <input
                type="text"
                value={postageData.eyebrow}
                onChange={(e) => setPostageData({ ...postageData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={postageData.title}
                onChange={(e) => setPostageData({ ...postageData, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">Description</label>
              <textarea
                value={postageData.desc}
                onChange={(e) => setPostageData({ ...postageData, desc: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                rows="2"
              ></textarea>
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingPostage} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingPostage ? 'Enregistrement...' : 'Enregistrer la Signature'}
            </button>
            <button
              type="button"
              disabled={savingPostage}
              onClick={() => resetSection('page_himalaya_ladakh_postage', DEFAULT_POSTAGE, setPostageData, setSavingPostage)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Signature Strip (Postage) Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Notre Signature Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section Signature (fond beige/doré, typographie, espacements, tampon sceau). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handlePostageThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_POSTAGE_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Signature Section Wrapper (Bloc conteneur complet)',
                  copy: 'Signature Content Copy (Bloc des textes)',
                  eyebrow: 'Signature Eyebrow (Surtitre)',
                  title: 'Signature Title (Titre)',
                  desc: 'Signature Description (Texte descriptif)',
                  seal: 'Signature Seal / Stamp (Sceau / Tampon Indeora)'
                }[element] || element}
                value={{ ...DEFAULT_POSTAGE_THEME[element], ...(postageTheme[element] || {}) }}
                onChange={(field, value) => handlePostageThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingPostageTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingPostageTheme ? 'Enregistrement...' : 'Enregistrer Signature Theme'}
              </button>
              <button
                type="button"
                disabled={savingPostageTheme}
                onClick={handlePostageThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Signature Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 3. Sommaire du Voyage (Navigation) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">3. Sommaire de la destination (Navigation / Onglets)</h3>
            <p className="text-sm text-gray-500">Gérez les liens de navigation (La région, Géographie, Histoire, Lieux à visiter, Saveurs, Vie locale, etc.).</p>
          </div>
          <button
            type="button"
            onClick={() => setNavData([...navData, { label: 'Nouveau lien', url: '#' }])}
            className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition"
          >
            + Ajouter un lien
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_nav', navData, setSavingNav); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {navData.map((item, idx) => (
              <div key={idx} className="p-4 border rounded-lg bg-gray-50 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-600 uppercase">Lien #{idx + 1}</span>
                  {navData.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setNavData(navData.filter((_, i) => i !== idx))}
                      className="text-xs text-red-600 hover:text-red-700 font-semibold"
                    >
                      Supprimer
                    </button>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Texte du lien</label>
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => {
                      const updated = [...navData];
                      updated[idx].label = e.target.value;
                      setNavData(updated);
                    }}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Cible / URL (ex: #comprendre, #geographie)</label>
                  <input
                    type="text"
                    value={item.url}
                    onChange={(e) => {
                      const updated = [...navData];
                      updated[idx].url = e.target.value;
                      setNavData(updated);
                    }}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none text-sm bg-white"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingNav}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingNav ? 'Enregistrement...' : 'Enregistrer le Sommaire'}
            </button>
            <button
              type="button"
              disabled={savingNav}
              onClick={() => resetSection('page_himalaya_ladakh_nav', DEFAULT_NAV, setNavData, setSavingNav)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Sommaire Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Sommaire Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez l’apparence de la barre du sommaire et des liens (couleurs, espacements, typographie). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleNavThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_NAV_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  nav: 'Sommaire Bar Container (Conteneur barre nav)',
                  link: 'Sommaire Links (Liens texte du sommaire)'
                }[element] || element}
                value={{ ...DEFAULT_NAV_THEME[element], ...(navTheme[element] || {}) }}
                onChange={(field, value) => handleNavThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingNavTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingNavTheme ? 'Enregistrement...' : 'Enregistrer Sommaire Theme'}
              </button>
              <button
                type="button"
                disabled={savingNavTheme}
                onClick={handleNavThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Sommaire Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 4. Section La Région */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-comprendre">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">4. Section La région : Le Ladakh, une autre manière d’habiter la montagne</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_region', regionData, setSavingRegion); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre (ex: Le Ladakh, une autre manière d’habiter la montagne.)</label>
            <input
              type="text"
              value={regionData.title}
              onChange={(e) => setRegionData({ ...regionData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Photo / Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setRegionData({ ...regionData, image: url }))}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setRegionData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {regionData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={regionData.image} alt={regionData.imageAlt || regionData.title} className="h-24 w-auto object-cover rounded shadow-sm border" />
                  <span className="text-xs text-gray-500 truncate max-w-xs">{regionData.image}</span>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Légende de la photo (Figcaption)</label>
              <input
                type="text"
                value={regionData.caption}
                onChange={(e) => setRegionData({ ...regionData, caption: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
              <label className="block text-sm text-gray-700 mb-1 mt-3">Texte alternatif (Alt)</label>
              <input
                type="text"
                value={regionData.imageAlt}
                onChange={(e) => setRegionData({ ...regionData, imageAlt: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 1</label>
            <textarea
              value={regionData.desc1}
              onChange={(e) => setRegionData({ ...regionData, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 2</label>
            <textarea
              value={regionData.desc2}
              onChange={(e) => setRegionData({ ...regionData, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingRegion}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingRegion ? 'Enregistrement...' : 'Enregistrer la Section La région'}
            </button>
            <button
              type="button"
              disabled={savingRegion}
              onClick={() => resetSection('page_himalaya_ladakh_region', DEFAULT_REGION, setRegionData, setSavingRegion)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section La région Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Section La région Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section « Qu’est-ce que le Rajasthan ? » (colonnes, typographie, espacements, image et légende). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleRegionThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_REGION_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Section Complete Container (Conteneur principal section)',
                  heading: 'Left Heading Column (Titre + Photo Wrapper)',
                  title: 'Title h2 (Titre principal)',
                  photo: 'Photo Figure Container (Bloc figure photo)',
                  image: 'Photo Image (Balise img)',
                  caption: 'Photo Caption (Légende figcaption)',
                  content: 'Right Content Column (Colonne textes)',
                  desc1: 'Paragraphe 1 (Texte premier paragraphe)',
                  desc2: 'Paragraphe 2 (Texte deuxième paragraphe)'
                }[element] || element}
                value={{ ...DEFAULT_REGION_THEME[element], ...(regionTheme[element] || {}) }}
                onChange={(field, value) => handleRegionThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingRegionTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingRegionTheme ? 'Enregistrement...' : 'Enregistrer La région Theme'}
              </button>
              <button
                type="button"
                disabled={savingRegionTheme}
                onClick={handleRegionThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser La région Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 5. Section Géographie */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-geographie">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">5. Section Géographie : Situer les vallées, l’Indus et les hauts plateaux</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_geographie', geographieData, setSavingGeographie); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre de la section</label>
            <input
              type="text"
              value={geographieData.title}
              onChange={(e) => setGeographieData({ ...geographieData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Photo / Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setGeographieData({ ...geographieData, image: url }))}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setGeographieData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {geographieData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={geographieData.image} alt="Preview" className="h-20 w-auto object-cover rounded border" />
                  <span className="text-xs text-gray-500 truncate max-w-xs">{geographieData.image}</span>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Texte alternatif de l’image (alt)</label>
              <input
                type="text"
                value={geographieData.imageAlt || ''}
                onChange={(e) => setGeographieData({ ...geographieData, imageAlt: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Légende de la photo (caption)</label>
            <input
              type="text"
              value={geographieData.caption || ''}
              onChange={(e) => setGeographieData({ ...geographieData, caption: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 1</label>
            <textarea
              value={geographieData.desc1}
              onChange={(e) => setGeographieData({ ...geographieData, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 2</label>
            <textarea
              value={geographieData.desc2}
              onChange={(e) => setGeographieData({ ...geographieData, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 3</label>
            <textarea
              value={geographieData.desc3}
              onChange={(e) => setGeographieData({ ...geographieData, desc3: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingGeographie}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingGeographie ? 'Enregistrement...' : 'Enregistrer la Section Géographie'}
            </button>
            <button
              type="button"
              disabled={savingGeographie}
              onClick={() => resetSection('page_himalaya_ladakh_geographie', DEFAULT_GEOGRAPHIE, setGeographieData, setSavingGeographie)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Géographie Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Section Géographie Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section « Un grand État, entre désert et montagnes. » (typographie, espacements, couleurs, largeur). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleGeographieThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_GEOGRAPHIE_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Section Complete Container (<section id="geographie">)',
                  title: 'Title h2 (Titre principal)',
                  content: 'Paragraphs Content Container (Colonne textes)',
                  desc1: 'Paragraphe 1 (Texte premier paragraphe)',
                  desc2: 'Paragraphe 2 (Texte deuxième paragraphe)',
                  desc3: 'Paragraphe 3 (Texte troisième paragraphe)'
                }[element] || element}
                value={{ ...DEFAULT_GEOGRAPHIE_THEME[element], ...(geographieTheme[element] || {}) }}
                onChange={(field, value) => handleGeographieThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingGeographieTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingGeographieTheme ? 'Enregistrement...' : 'Enregistrer Géographie Theme'}
              </button>
              <button
                type="button"
                disabled={savingGeographieTheme}
                onClick={handleGeographieThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Géographie Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 6. Section Histoire */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-histoire">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">6. Section Histoire : Un carrefour entre vallées et routes caravanières</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_histoire', histoireData, setSavingHistoire); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre de la section</label>
            <input
              type="text"
              value={histoireData.title}
              onChange={(e) => setHistoireData({ ...histoireData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Photo / Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setHistoireData({ ...histoireData, image: url }))}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setHistoireData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {histoireData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={histoireData.image} alt="Preview" className="h-20 w-auto object-cover rounded border" />
                  <span className="text-xs text-gray-500 truncate max-w-xs">{histoireData.image}</span>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Texte alternatif de l’image (alt)</label>
              <input
                type="text"
                value={histoireData.imageAlt}
                onChange={(e) => setHistoireData({ ...histoireData, imageAlt: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Légende de la photo (caption)</label>
            <input
              type="text"
              value={histoireData.caption}
              onChange={(e) => setHistoireData({ ...histoireData, caption: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 1</label>
            <textarea
              value={histoireData.desc1}
              onChange={(e) => setHistoireData({ ...histoireData, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 2</label>
            <textarea
              value={histoireData.desc2}
              onChange={(e) => setHistoireData({ ...histoireData, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 3</label>
            <textarea
              value={histoireData.desc3}
              onChange={(e) => setHistoireData({ ...histoireData, desc3: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingHistoire}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingHistoire ? 'Enregistrement...' : 'Enregistrer la Section Histoire'}
            </button>
            <button
              type="button"
              disabled={savingHistoire}
              onClick={() => resetSection('page_himalaya_ladakh_histoire', DEFAULT_HISTOIRE, setHistoireData, setSavingHistoire)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Histoire Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Section Histoire Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section « Quelques repères pour lire son histoire. » (colonnes, typographie, espacements, photo, légende et paragraphes). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleHistoireThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_HISTOIRE_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Section Complete Container (<section id="histoire">)',
                  heading: 'Left Heading Column (Titre + Photo Wrapper)',
                  title: 'Title h2 (Titre principal)',
                  photo: 'Photo Figure Container (Bloc figure photo)',
                  image: 'Photo Image (Balise img)',
                  caption: 'Photo Caption (Légende figcaption)',
                  content: 'Right Content Column (Colonne textes)',
                  desc1: 'Paragraphe 1 (Texte premier paragraphe)',
                  desc2: 'Paragraphe 2 (Texte deuxième paragraphe)',
                  desc3: 'Paragraphe 3 (Texte troisième paragraphe)'
                }[element] || element}
                value={{ ...DEFAULT_HISTOIRE_THEME[element], ...(histoireTheme[element] || {}) }}
                onChange={(field, value) => handleHistoireThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingHistoireTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingHistoireTheme ? 'Enregistrement...' : 'Enregistrer Histoire Theme'}
              </button>
              <button
                type="button"
                disabled={savingHistoireTheme}
                onClick={handleHistoireThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Histoire Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 7. Section Lieux à visiter */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-lieux">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">7. Section Lieux : Les villes et les lieux à découvrir</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_lieux', lieuxData, setSavingLieux); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre de la section</label>
            <input
              type="text"
              value={lieuxData.title}
              onChange={(e) => setLieuxData({ ...lieuxData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Photo / Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setLieuxData({ ...lieuxData, image: url }))}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setLieuxData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {lieuxData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={lieuxData.image} alt="Preview" className="h-20 w-auto object-cover rounded border" />
                  <span className="text-xs text-gray-500 truncate max-w-xs">{lieuxData.image}</span>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Texte alternatif de l’image (alt)</label>
              <input
                type="text"
                value={lieuxData.imageAlt}
                onChange={(e) => setLieuxData({ ...lieuxData, imageAlt: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Légende de la photo (caption)</label>
            <input
              type="text"
              value={lieuxData.caption}
              onChange={(e) => setLieuxData({ ...lieuxData, caption: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          {/* 8 Articles/Cities */}
          <div className="space-y-4 pt-4 border-t">
            <h4 className="font-semibold text-gray-700">Villes & Étapes (Articles)</h4>
            
            {[
              { id: 1, defaultTitle: "Leh" },
              { id: 2, defaultTitle: "Shey, Thiksey et Hemis" },
              { id: 3, defaultTitle: "Alchi, Basgo et Lamayuru" },
              { id: 4, defaultTitle: "Nubra" },
              { id: 5, defaultTitle: "Pangong et Tso Moriri" },
              { id: 6, defaultTitle: "Kargil et Zanskar" },
              { id: 7, defaultTitle: "Manali et Jispa" },
              { id: 8, defaultTitle: "Étape optionnelle" }
            ].map((city) => (
              <div key={city.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
                <span className="text-xs font-semibold uppercase text-gray-500">Ville / Étape {city.id} ({city.defaultTitle})</span>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Titre de l’article (h3)</label>
                  <input
                    type="text"
                    value={lieuxData[`city${city.id}_title`]}
                    onChange={(e) => setLieuxData({ ...lieuxData, [`city${city.id}_title`]: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Description / Paragraphe</label>
                  <textarea
                    value={lieuxData[`city${city.id}_desc`]}
                    onChange={(e) => setLieuxData({ ...lieuxData, [`city${city.id}_desc`]: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none text-sm bg-white"
                    rows="2"
                  ></textarea>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingLieux}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingLieux ? 'Enregistrement...' : 'Enregistrer la Section Lieux'}
            </button>
            <button
              type="button"
              disabled={savingLieux}
              onClick={() => resetSection('page_himalaya_ladakh_lieux', DEFAULT_LIEUX, setLieuxData, setSavingLieux)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Lieux Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Section Lieux Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section « Les villes et les lieux à découvrir. » (typographie, colonnes, carte articles, photo, légende). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleLieuxThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_LIEUX_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Section Complete Container (<section id="lieux">)',
                  heading: 'Left Heading Column (Titre + Photo Wrapper)',
                  title: 'Title h2 (Titre principal)',
                  photo: 'Photo Figure Container (Bloc figure photo)',
                  image: 'Photo Image (Balise img)',
                  caption: 'Photo Caption (Légende figcaption)',
                  content: 'Right Content Column (Colonne des articles)',
                  article: 'Article Container (Bloc article ville)',
                  articleTitle: 'Article Title h3 (Titre de la ville)',
                  articleDesc: 'Article Description p (Description de la ville)'
                }[element] || element}
                value={{ ...DEFAULT_LIEUX_THEME[element], ...(lieuxTheme[element] || {}) }}
                onChange={(field, value) => handleLieuxThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingLieuxTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingLieuxTheme ? 'Enregistrement...' : 'Enregistrer Lieux Theme'}
              </button>
              <button
                type="button"
                disabled={savingLieuxTheme}
                onClick={handleLieuxThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Lieux Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 8. Idées de voyage : En-tête */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-idees-voyage">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">8. Section Idées de voyage : En-tête</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_trips_header', tripsHeaderData, setSavingTripsHeader); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Eyebrow (ex: POUR IMAGINER VOTRE PARCOURS)</label>
              <input
                type="text"
                value={tripsHeaderData.eyebrow}
                onChange={(e) => setTripsHeaderData({ ...tripsHeaderData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Titre (ex: Deux idées de voyage dans cette région.)</label>
              <input
                type="text"
                value={tripsHeaderData.title}
                onChange={(e) => setTripsHeaderData({ ...tripsHeaderData, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingTripsHeader}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingTripsHeader ? 'Enregistrement...' : 'Enregistrer l’En-tête Idées de voyage'}
            </button>
            <button
              type="button"
              disabled={savingTripsHeader}
              onClick={() => resetSection('page_himalaya_ladakh_trips_header', DEFAULT_TRIPS_HEADER, setTripsHeaderData, setSavingTripsHeader)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* En-tête Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">En-tête Idées de voyage Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles du titre et surtitre de la section Idées de voyage (typographie, espacements, couleurs). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleTripsHeaderThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_TRIPS_HEADER_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Section Container (<section id="idees-voyage">)',
                  heading: 'Heading Container (Bloc div.section-heading)',
                  eyebrow: 'Eyebrow Text (Surtitre p.eyebrow)',
                  title: 'Title h2 (Titre principal h2)'
                }[element] || element}
                value={{ ...DEFAULT_TRIPS_HEADER_THEME[element], ...(tripsHeaderTheme[element] || {}) }}
                onChange={(field, value) => handleTripsHeaderThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingTripsHeaderTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingTripsHeaderTheme ? 'Enregistrement...' : 'Enregistrer En-tête Theme'}
              </button>
              <button
                type="button"
                disabled={savingTripsHeaderTheme}
                onClick={handleTripsHeaderThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser En-tête Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 9. Cartes des voyages suggérés */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">9. Cartes des voyages suggérés (Deux idées de voyage)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_cards', cardsData, setSavingCards); }} className="space-y-6">
          <div className="space-y-6">
            {cardsData.map((card, idx) => (
              <div key={idx} className="p-4 border rounded-lg bg-gray-50 flex flex-col gap-4">
                <h4 className="font-medium text-gray-700">Carte #{idx + 1}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Eyebrow</label>
                    <input
                      type="text"
                      value={card.eyebrow}
                      onChange={(e) => {
                        const newCards = [...cardsData];
                        newCards[idx].eyebrow = e.target.value;
                        setCardsData(newCards);
                      }}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => {
                        const newCards = [...cardsData];
                        newCards[idx].title = e.target.value;
                        setCardsData(newCards);
                      }}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-700 mb-1">Description</label>
                    <textarea
                      value={card.desc}
                      onChange={(e) => {
                        const newCards = [...cardsData];
                        newCards[idx].desc = e.target.value;
                        setCardsData(newCards);
                      }}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                      rows="2"
                    ></textarea>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-sm text-gray-700">Lien de la page</label>
                      {card.link && (
                        <Link
                          href={card.link.startsWith('/admin') ? card.link : (card.link.startsWith('/') ? `/admin${card.link}` : `/admin/${card.link}`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-0.5 rounded border border-emerald-200 transition"
                        >
                          <span>Ouvrir la page</span>
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </Link>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={card.link}
                        onChange={(e) => {
                          const newCards = [...cardsData];
                          newCards[idx].link = e.target.value;
                          setCardsData(newCards);
                        }}
                        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none"
                      />
                      {card.link && (
                        <Link
                          href={card.link.startsWith('/admin') ? card.link : (card.link.startsWith('/') ? `/admin${card.link}` : `/admin/${card.link}`)}
                          className="px-3 py-2 bg-gray-900 text-white rounded-lg text-xs font-semibold hover:bg-gray-800 transition whitespace-nowrap shadow-sm"
                        >
                          Page admin →
                        </Link>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Texte du bouton / lien</label>
                    <input
                      type="text"
                      value={card.linkText}
                      onChange={(e) => {
                        const newCards = [...cardsData];
                        newCards[idx].linkText = e.target.value;
                        setCardsData(newCards);
                      }}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-700 mb-1">Image</label>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, (url) => {
                            const newCards = [...cardsData];
                            newCards[idx].image = url;
                            setCardsData(newCards);
                          })}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => {
                          const newCards = [...cardsData];
                          newCards[idx].image = url;
                          setCardsData(newCards);
                        })}
                        className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                      >
                        <span>🖼️</span> Choose Gallery
                      </button>
                    </div>
                    {card.image && (
                      <div className="mt-2 flex items-center gap-2">
                        <img src={card.image} alt={card.title} className="h-20 w-auto object-cover rounded shadow-sm border" />
                        <span className="text-xs text-gray-500 truncate max-w-xs">{card.image}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-4 pt-3 border-t">
                  <button
                    type="button"
                    disabled={savingCards}
                    onClick={() => saveSection('page_himalaya_ladakh_cards', cardsData, setSavingCards)}
                    className="px-5 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
                  >
                    {savingCards ? 'Enregistrement...' : `Enregistrer Carte #${idx + 1}`}
                  </button>
                  <button
                    type="button"
                    disabled={savingCards}
                    onClick={() => {
                      const newCards = [...cardsData];
                      newCards[idx] = { ...DEFAULT_CARDS[idx] };
                      setCardsData(newCards);
                      saveSection('page_himalaya_ladakh_cards', newCards, setSavingCards);
                    }}
                    className="px-5 py-2 border rounded-lg hover:bg-gray-100 text-gray-700 font-semibold text-sm disabled:opacity-50"
                  >
                    Réinitialiser Carte #{idx + 1}
                  </button>
                </div>

                {/* Carte #{idx + 1} Theme & Styling */}
                <div className="border-t pt-4 mt-2 space-y-4 bg-gray-50/70 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h5 className="font-semibold text-gray-800 text-sm">Carte #{idx + 1} Theme & Styling</h5>
                    <button
                      type="button"
                      disabled={savingCardsTheme}
                      onClick={() => saveSection('page_himalaya_ladakh_theme_cards', cardsTheme, setSavingCardsTheme)}
                      className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition disabled:opacity-50"
                    >
                      {savingCardsTheme ? 'Enregistrement...' : `Enregistrer Carte #${idx + 1} Theme`}
                    </button>
                  </div>
                  {Object.keys(DEFAULT_CARD_THEME_ITEM).map((element) => (
                    <HeroThemeControls
                      key={element}
                      title={{
                        card: `Carte #${idx + 1} Card Box / Container`,
                        image: `Carte #${idx + 1} Image`,
                        content: `Carte #${idx + 1} Content Box`,
                        eyebrow: `Carte #${idx + 1} Eyebrow`,
                        title: `Carte #${idx + 1} Title (h3)`,
                        desc: `Carte #${idx + 1} Description`,
                        link: `Carte #${idx + 1} Link / Button Text`
                      }[element] || element}
                      value={{ ...DEFAULT_CARD_THEME_ITEM[element], ...(cardsTheme[idx]?.[element] || {}) }}
                      onChange={(field, value) => handleCardThemeChange(idx, element, field, value)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingCards} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingCards ? 'Enregistrement...' : 'Enregistrer les Cartes'}
            </button>
            <button
              type="button"
              disabled={savingCards}
              onClick={() => resetSection('page_himalaya_ladakh_cards', DEFAULT_CARDS, setCardsData, setSavingCards)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Cartes Theme Save / Reset */}
        <div className="border-t pt-6 mt-6 flex gap-4">
          <button
            type="button"
            disabled={savingCardsTheme}
            onClick={() => saveSection('page_himalaya_ladakh_theme_cards', cardsTheme, setSavingCardsTheme)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
          >
            {savingCardsTheme ? 'Enregistrement...' : 'Enregistrer Cartes Theme'}
          </button>
          <button
            type="button"
            disabled={savingCardsTheme}
            onClick={() => resetSection('page_himalaya_ladakh_theme_cards', DEFAULT_CARDS_THEME, setCardsTheme, setSavingCardsTheme)}
            className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
          >
            Réinitialiser Cartes Theme
          </button>
        </div>
      </div>

      {/* 10. Section Saveurs */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-saveurs">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">10. Section Saveurs : Ce que l’on peut goûter</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_saveurs', saveursData, setSavingSaveurs); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre de la section</label>
            <input
              type="text"
              value={saveursData.title}
              onChange={(e) => setSaveursData({ ...saveursData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Photo / Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setSaveursData({ ...saveursData, image: url }))}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setSaveursData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {saveursData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={saveursData.image} alt="Preview" className="h-20 w-auto object-cover rounded border" />
                  <span className="text-xs text-gray-500 truncate max-w-xs">{saveursData.image}</span>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Texte alternatif de l’image (alt)</label>
              <input
                type="text"
                value={saveursData.imageAlt}
                onChange={(e) => setSaveursData({ ...saveursData, imageAlt: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Légende de la photo (caption)</label>
            <input
              type="text"
              value={saveursData.caption}
              onChange={(e) => setSaveursData({ ...saveursData, caption: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Crédit photo (texte)</label>
              <input
                type="text"
                value={saveursData.creditText}
                onChange={(e) => setSaveursData({ ...saveursData, creditText: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Lien du crédit photo (URL)</label>
              <input
                type="text"
                value={saveursData.creditLink}
                onChange={(e) => setSaveursData({ ...saveursData, creditLink: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 1</label>
            <textarea
              value={saveursData.desc1}
              onChange={(e) => setSaveursData({ ...saveursData, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 2</label>
            <textarea
              value={saveursData.desc2}
              onChange={(e) => setSaveursData({ ...saveursData, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingSaveurs}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingSaveurs ? 'Enregistrement...' : 'Enregistrer la Section Saveurs'}
            </button>
            <button
              type="button"
              disabled={savingSaveurs}
              onClick={() => resetSection('page_himalaya_ladakh_saveurs', DEFAULT_SAVEURS, setSaveursData, setSavingSaveurs)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Saveurs Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Section Saveurs Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section « Ce que l’on peut goûter. ».</p>
          </div>
          {Object.keys(DEFAULT_SAVEURS_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Complete Container (<section id="saveurs">)',
                heading: 'Left Heading Column (Title + Photo Wrapper)',
                title: 'Title (h2)',
                photo: 'Photo Figure Container',
                image: 'Photo Image',
                caption: 'Photo Caption (Figcaption)',
                creditLink: 'Photo Credit Link (a)',
                content: 'Right Content Column (Paragraphs Wrapper)',
                desc1: 'Paragraphe 1',
                desc2: 'Paragraphe 2'
              }[element] || element}
              value={{ ...DEFAULT_SAVEURS_THEME[element], ...(saveursTheme[element] || {}) }}
              onChange={(field, value) => handleSaveursThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingSaveursTheme}
              onClick={() => saveSection('page_himalaya_ladakh_theme_saveurs', saveursTheme, setSavingSaveursTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingSaveursTheme ? 'Enregistrement...' : 'Enregistrer Saveurs Theme'}
            </button>
            <button
              type="button"
              disabled={savingSaveursTheme}
              onClick={() => resetSection('page_himalaya_ladakh_theme_saveurs', DEFAULT_SAVEURS_THEME, setSaveursTheme, setSavingSaveursTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Saveurs Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section Vie Locale */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-vie-locale">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">11. Section Vie locale : Une culture vivante, au-delà des monastères</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_vie_locale', vieLocaleData, setSavingVieLocale); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre de la section</label>
            <input
              type="text"
              value={vieLocaleData.title}
              onChange={(e) => setVieLocaleData({ ...vieLocaleData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          {/* Photo 1 (Tampon) */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
            <h5 className="font-medium text-gray-700 text-sm">Photo 1 (Artisanat / Tampon)</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Image 1</label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                    <span>Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setVieLocaleData({ ...vieLocaleData, image1: url }))}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, image1: url })))}
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                  >
                    <span>🖼️</span> Choose Gallery
                  </button>
                </div>
                {vieLocaleData.image1 && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={vieLocaleData.image1} alt="Preview" className="h-16 w-24 object-cover rounded border" />
                    <span className="text-xs text-gray-500 truncate">{vieLocaleData.image1}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Texte alternatif (alt 1)</label>
                <input
                  type="text"
                  value={vieLocaleData.image1Alt}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, image1Alt: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none bg-white text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-600 mb-1">Légende Photo 1 (caption 1)</label>
              <input
                type="text"
                value={vieLocaleData.caption1}
                onChange={(e) => setVieLocaleData({ ...vieLocaleData, caption1: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none bg-white text-sm"
              />
            </div>
          </div>

          {/* Photo 2 (Holi) */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
            <h5 className="font-medium text-gray-700 text-sm">Photo 2 (Culture / Holi)</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Image 2</label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                    <span>Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setVieLocaleData({ ...vieLocaleData, image2: url }))}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, image2: url })))}
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                  >
                    <span>🖼️</span> Choose Gallery
                  </button>
                </div>
                {vieLocaleData.image2 && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={vieLocaleData.image2} alt="Preview" className="h-16 w-24 object-cover rounded border" />
                    <span className="text-xs text-gray-500 truncate">{vieLocaleData.image2}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Texte alternatif (alt 2)</label>
                <input
                  type="text"
                  value={vieLocaleData.image2Alt}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, image2Alt: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none bg-white text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-600 mb-1">Légende Photo 2 (caption 2)</label>
              <input
                type="text"
                value={vieLocaleData.caption2}
                onChange={(e) => setVieLocaleData({ ...vieLocaleData, caption2: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none bg-white text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 1</label>
            <textarea
              value={vieLocaleData.desc1}
              onChange={(e) => setVieLocaleData({ ...vieLocaleData, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 2</label>
            <textarea
              value={vieLocaleData.desc2}
              onChange={(e) => setVieLocaleData({ ...vieLocaleData, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingVieLocale}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingVieLocale ? 'Enregistrement...' : 'Enregistrer la Section Vie locale'}
            </button>
            <button
              type="button"
              disabled={savingVieLocale}
              onClick={() => resetSection('page_himalaya_ladakh_vie_locale', DEFAULT_VIE_LOCALE, setVieLocaleData, setSavingVieLocale)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Vie Locale Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Section Vie locale Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section « Rencontrer le Rajasthan vivant. ».</p>
          </div>
          {Object.keys(DEFAULT_VIE_LOCALE_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Complete Container (<section id="vie-locale">)',
                heading: 'Left Heading Column (Title + Photos Wrapper)',
                title: 'Title (h2)',
                photo1: 'Photo 1 Figure Container',
                image1: 'Photo 1 Image',
                caption1: 'Photo 1 Caption',
                photo2: 'Photo 2 Figure Container',
                image2: 'Photo 2 Image',
                caption2: 'Photo 2 Caption',
                content: 'Right Content Column (Paragraphs Wrapper)',
                desc1: 'Paragraphe 1',
                desc2: 'Paragraphe 2'
              }[element] || element}
              value={{ ...DEFAULT_VIE_LOCALE_THEME[element], ...(vieLocaleTheme[element] || {}) }}
              onChange={(field, value) => handleVieLocaleThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingVieLocaleTheme}
              onClick={() => saveSection('page_himalaya_ladakh_theme_vie_locale', vieLocaleTheme, setSavingVieLocaleTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingVieLocaleTheme ? 'Enregistrement...' : 'Enregistrer Vie locale Theme'}
            </button>
            <button
              type="button"
              disabled={savingVieLocaleTheme}
              onClick={() => resetSection('page_himalaya_ladakh_theme_vie_locale', DEFAULT_VIE_LOCALE_THEME, setVieLocaleTheme, setSavingVieLocaleTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Vie locale Theme
            </button>
          </div>
        </div>
      </div>

      {/* 12. Section Préparer */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-preparer">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">12. Section Préparer : Préparer l’altitude et choisir la saison</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_preparer', preparerData, setSavingPreparer); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre de la section</label>
            <input
              type="text"
              value={preparerData.title}
              onChange={(e) => setPreparerData({ ...preparerData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 1</label>
            <textarea
              value={preparerData.desc1}
              onChange={(e) => setPreparerData({ ...preparerData, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 2</label>
            <textarea
              value={preparerData.desc2}
              onChange={(e) => setPreparerData({ ...preparerData, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingPreparer}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingPreparer ? 'Enregistrement...' : 'Enregistrer la Section Préparer'}
            </button>
            <button
              type="button"
              disabled={savingPreparer}
              onClick={() => resetSection('page_himalaya_ladakh_preparer', DEFAULT_PREPARER, setPreparerData, setSavingPreparer)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Préparer Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Section Préparer Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section « Choisir la saison et le bon rythme. ».</p>
          </div>
          {Object.keys(DEFAULT_PREPARER_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Complete Container (<section id="preparer">)',
                title: 'Title (h2)',
                content: 'Content Column (Paragraphs Wrapper)',
                desc1: 'Paragraphe 1',
                desc2: 'Paragraphe 2'
              }[element] || element}
              value={{ ...DEFAULT_PREPARER_THEME[element], ...(preparerTheme[element] || {}) }}
              onChange={(field, value) => handlePreparerThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingPreparerTheme}
              onClick={() => saveSection('page_himalaya_ladakh_theme_preparer', preparerTheme, setSavingPreparerTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingPreparerTheme ? 'Enregistrement...' : 'Enregistrer Préparer Theme'}
            </button>
            <button
              type="button"
              disabled={savingPreparerTheme}
              onClick={() => resetSection('page_himalaya_ladakh_theme_preparer', DEFAULT_PREPARER_THEME, setPreparerTheme, setSavingPreparerTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Préparer Theme
            </button>
          </div>
        </div>
      </div>

      {/* 13. Section Repères & Sources */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-reperes">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">13. Section Repères : Pour approfondir votre découverte</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_reperes', reperesData, setSavingReperes); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre de la section</label>
            <input
              type="text"
              value={reperesData.title}
              onChange={(e) => setReperesData({ ...reperesData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Description / Paragraphe</label>
            <textarea
              value={reperesData.desc}
              onChange={(e) => setReperesData({ ...reperesData, desc: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            ></textarea>
          </div>

          {/* Links Management */}
          <div className="pt-2">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-semibold text-gray-700">Liens utiles et sources ({reperesData.links?.length || 0})</label>
              <button
                type="button"
                onClick={() => setReperesData({
                  ...reperesData,
                  links: [...(reperesData.links || []), { label: "Nouveau lien", url: "/", external: false }]
                })}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded font-medium"
              >
                + Ajouter un lien
              </button>
            </div>
            <div className="space-y-3">
              {(reperesData.links || []).map((link, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded border border-gray-200 flex flex-col md:flex-row gap-3 items-center">
                  <div className="flex-1 w-full">
                    <label className="block text-xs text-gray-500 mb-0.5">Libellé (Label)</label>
                    <input
                      type="text"
                      value={link.label}
                      onChange={(e) => {
                        const updated = [...reperesData.links];
                        updated[idx].label = e.target.value;
                        setReperesData({ ...reperesData, links: updated });
                      }}
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    />
                  </div>
                  <div className="flex-1 w-full">
                    <label className="block text-xs text-gray-500 mb-0.5">URL / Lien</label>
                    <input
                      type="text"
                      value={link.url}
                      onChange={(e) => {
                        const updated = [...reperesData.links];
                        updated[idx].url = e.target.value;
                        setReperesData({ ...reperesData, links: updated });
                      }}
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-4">
                    <label className="text-xs text-gray-600 flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!link.external}
                        onChange={(e) => {
                          const updated = [...reperesData.links];
                          updated[idx].external = e.target.checked;
                          setReperesData({ ...reperesData, links: updated });
                        }}
                      />
                      Externe
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = reperesData.links.filter((_, i) => i !== idx);
                        setReperesData({ ...reperesData, links: updated });
                      }}
                      className="text-red-500 hover:text-red-700 text-xs px-2 py-1 ml-2 border border-red-200 rounded hover:bg-red-50"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingReperes}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingReperes ? 'Enregistrement...' : 'Enregistrer la Section Repères'}
            </button>
            <button
              type="button"
              disabled={savingReperes}
              onClick={() => resetSection('page_himalaya_ladakh_reperes', DEFAULT_REPERES, setReperesData, setSavingReperes)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Repères Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Section Repères Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section « Pour approfondir votre découverte. ».</p>
          </div>
          {Object.keys(DEFAULT_REPERES_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Complete Container (<section id="reperes">)',
                title: 'Title (h2)',
                content: 'Content Wrapper',
                desc: 'Description Paragraphe',
                nav: 'Nav Container Links (<nav>)',
                link: 'Liens de navigation (<a>)'
              }[element] || element}
              value={{ ...DEFAULT_REPERES_THEME[element], ...(reperesTheme[element] || {}) }}
              onChange={(field, value) => handleReperesThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingReperesTheme}
              onClick={() => saveSection('page_himalaya_ladakh_theme_reperes', reperesTheme, setSavingReperesTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingReperesTheme ? 'Enregistrement...' : 'Enregistrer Repères Theme'}
            </button>
            <button
              type="button"
              disabled={savingReperesTheme}
              onClick={() => resetSection('page_himalaya_ladakh_theme_reperes', DEFAULT_REPERES_THEME, setReperesTheme, setSavingReperesTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Repères Theme
            </button>
          </div>
        </div>
      </div>

      {/* 14. Section Appel à l’Action (CTA) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">14. Section Appel à l’Action (CTA)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_cta', ctaData, setSavingCta); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Eyebrow</label>
              <input
                type="text"
                value={ctaData.eyebrow}
                onChange={(e) => setCtaData({ ...ctaData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={ctaData.title}
                onChange={(e) => setCtaData({ ...ctaData, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">Description</label>
              <textarea
                value={ctaData.desc}
                onChange={(e) => setCtaData({ ...ctaData, desc: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                rows="2"
              ></textarea>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Texte du Bouton</label>
              <input
                type="text"
                value={ctaData.buttonText}
                onChange={(e) => setCtaData({ ...ctaData, buttonText: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Lien du Bouton</label>
              <input
                type="text"
                value={ctaData.buttonLink}
                onChange={(e) => setCtaData({ ...ctaData, buttonLink: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingCta} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingCta ? 'Enregistrement...' : 'Enregistrer le CTA'}
            </button>
            <button
              type="button"
              disabled={savingCta}
              onClick={() => resetSection('page_himalaya_ladakh_cta', DEFAULT_CTA, setCtaData, setSavingCta)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* CTA Section Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">CTA Section Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section CTA (« Et si nous en parlions ? »). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>
          {Object.keys(DEFAULT_CTA_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'CTA Complete Section Container',
                eyebrow: 'CTA Eyebrow',
                title: 'CTA Title (h2)',
                desc: 'CTA Description',
                button: 'CTA Button (Créons votre voyage)'
              }[element] || element}
              value={{ ...DEFAULT_CTA_THEME[element], ...(ctaTheme[element] || {}) }}
              onChange={(field, value) => handleCtaThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingCtaTheme}
              onClick={() => saveSection('page_himalaya_ladakh_theme_cta', ctaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingCtaTheme ? 'Enregistrement...' : 'Enregistrer CTA Theme'}
            </button>
            <button
              type="button"
              disabled={savingCtaTheme}
              onClick={() => resetSection('page_himalaya_ladakh_theme_cta', DEFAULT_CTA_THEME, setCtaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser CTA Theme
            </button>
          </div>
        </div>
      </div>

      {/* 15. Section Pourquoi voyager avec Indeora */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">15. Section Pourquoi voyager avec Indeora (L’attention Indeora)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_himalaya_ladakh_why', whyData, setSavingWhy); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Eyebrow</label>
              <input
                type="text"
                value={whyData.eyebrow}
                onChange={(e) => setWhyData({ ...whyData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Title (Normal)</label>
              <input
                type="text"
                value={whyData.title_start}
                onChange={(e) => setWhyData({ ...whyData, title_start: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Title (Italique)</label>
              <input
                type="text"
                value={whyData.title_em}
                onChange={(e) => setWhyData({ ...whyData, title_em: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Texte du Lien</label>
              <input
                type="text"
                value={whyData.linkText}
                onChange={(e) => setWhyData({ ...whyData, linkText: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">URL du Lien</label>
              <input
                type="text"
                value={whyData.linkUrl}
                onChange={(e) => setWhyData({ ...whyData, linkUrl: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
            {/* Box 1 */}
            <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="font-semibold text-sm text-gray-800">Box 1 : {whyData.box1_title || 'Experts locaux'}</span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 1 Image / Icon</label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                    <span>Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setWhyData(prev => ({ ...prev, box1_img: url })))}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, box1_img: url })))}
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                  >
                    <span>🖼️</span> Choose Gallery
                  </button>
                </div>
                {whyData.box1_img && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={whyData.box1_img} alt="Box 1 Preview" className="h-16 w-16 object-contain rounded border bg-white p-1" />
                    <span className="text-xs text-gray-500 truncate max-w-xs">{whyData.box1_img}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 1 Titre</label>
                <input
                  type="text"
                  value={whyData.box1_title}
                  onChange={(e) => setWhyData({ ...whyData, box1_title: e.target.value })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 1 Description</label>
                <textarea
                  value={whyData.box1_desc}
                  onChange={(e) => setWhyData({ ...whyData, box1_desc: e.target.value })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                  rows="2"
                ></textarea>
              </div>
            </div>

            {/* Box 2 */}
            <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="font-semibold text-sm text-gray-800">Box 2 : {whyData.box2_title || 'Voyages sur mesure'}</span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 2 Image / Icon</label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                    <span>Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setWhyData(prev => ({ ...prev, box2_img: url })))}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, box2_img: url })))}
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                  >
                    <span>🖼️</span> Choose Gallery
                  </button>
                </div>
                {whyData.box2_img && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={whyData.box2_img} alt="Box 2 Preview" className="h-16 w-16 object-contain rounded border bg-white p-1" />
                    <span className="text-xs text-gray-500 truncate max-w-xs">{whyData.box2_img}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 2 Titre</label>
                <input
                  type="text"
                  value={whyData.box2_title}
                  onChange={(e) => setWhyData({ ...whyData, box2_title: e.target.value })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 2 Description</label>
                <textarea
                  value={whyData.box2_desc}
                  onChange={(e) => setWhyData({ ...whyData, box2_desc: e.target.value })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                  rows="2"
                ></textarea>
              </div>
            </div>

            {/* Box 3 */}
            <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="font-semibold text-sm text-gray-800">Box 3 : {whyData.box3_title || 'Guides privés'}</span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 3 Image / Icon</label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                    <span>Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setWhyData(prev => ({ ...prev, box3_img: url })))}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, box3_img: url })))}
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                  >
                    <span>🖼️</span> Choose Gallery
                  </button>
                </div>
                {whyData.box3_img && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={whyData.box3_img} alt="Box 3 Preview" className="h-16 w-16 object-contain rounded border bg-white p-1" />
                    <span className="text-xs text-gray-500 truncate max-w-xs">{whyData.box3_img}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 3 Titre</label>
                <input
                  type="text"
                  value={whyData.box3_title}
                  onChange={(e) => setWhyData({ ...whyData, box3_title: e.target.value })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 3 Description</label>
                <textarea
                  value={whyData.box3_desc}
                  onChange={(e) => setWhyData({ ...whyData, box3_desc: e.target.value })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                  rows="2"
                ></textarea>
              </div>
            </div>

            {/* Box 4 */}
            <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="font-semibold text-sm text-gray-800">Box 4 : {whyData.box4_title || 'Assistance voyage 24h/24 et 7j/7'}</span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 4 Image / Icon</label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                    <span>Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setWhyData(prev => ({ ...prev, box4_img: url })))}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, box4_img: url })))}
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                  >
                    <span>🖼️</span> Choose Gallery
                  </button>
                </div>
                {whyData.box4_img && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={whyData.box4_img} alt="Box 4 Preview" className="h-16 w-16 object-contain rounded border bg-white p-1" />
                    <span className="text-xs text-gray-500 truncate max-w-xs">{whyData.box4_img}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 4 Titre</label>
                <input
                  type="text"
                  value={whyData.box4_title}
                  onChange={(e) => setWhyData({ ...whyData, box4_title: e.target.value })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Box 4 Description</label>
                <textarea
                  value={whyData.box4_desc}
                  onChange={(e) => setWhyData({ ...whyData, box4_desc: e.target.value })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                  rows="2"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingWhy} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingWhy ? 'Enregistrement...' : 'Enregistrer la Section Why'}
            </button>
            <button
              type="button"
              disabled={savingWhy}
              onClick={() => resetSection('page_himalaya_ladakh_why', DEFAULT_WHY, setWhyData, setSavingWhy)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>
      </div>

      {/* Gallery Picker Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-gray-100 overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div>
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <span>🖼️</span> Choose from Gallery
                </h3>
                <p className="text-xs text-gray-500 mt-1">Select an image from uploaded gallery photos</p>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition"
              >
                ✕
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-gray-50/30">
              {loadingGallery ? (
                <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                  <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                  <span className="text-sm font-medium">Loading gallery images...</span>
                </div>
              ) : galleryImages.length === 0 ? (
                <div className="text-center py-16 text-gray-400 text-sm">
                  No images found in gallery (/public/uploads/gallery)
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {galleryImages.map((img, index) => {
                    const imgUrl = typeof img === 'string' ? img : (img.url || img.path);
                    return (
                      <div
                        key={index}
                        onClick={() => selectGalleryImage(imgUrl)}
                        className="group relative aspect-video bg-gray-100 rounded-xl overflow-hidden border-2 border-transparent hover:border-emerald-500 cursor-pointer shadow-sm hover:shadow-md transition-all duration-200"
                      >
                        <img
                          src={imgUrl}
                          alt="Gallery item"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-semibold rounded-lg shadow-sm">
                            Select Image
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-100 bg-white flex justify-end">
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition"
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

