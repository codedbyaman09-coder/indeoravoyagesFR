'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  breadcrumbHome: "Accueil",
  breadcrumbDestinations: "Destinations",
  breadcrumbText: "Rajasthan & Inde du Nord",
  image: "/jaipur-opt-1600.webp",
  imageAlt: "Le Rajasthan, mémoire des royaumes.",
  eyebrow: "DESTINATION · Forteresses, villes peintes et routes du désert.",
  title: "Le Rajasthan, mémoire des royaumes.",
  desc: "Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien."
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
  title: "Qu’est-ce que le Rajasthan ?",
  image: "/guide-reference-opt-942.webp",
  imageAlt: "Une rencontre accompagnée au Rajasthan.",
  caption: "Une rencontre accompagnée au Rajasthan.",
  desc1: "Le Rajasthan se situe dans le nord-ouest de l’Inde. Son nom évoque le « pays des rois », mais ses palais ne racontent qu’une partie de son histoire : marchands, artisans, agriculteurs, musiciens et communautés rurales ont aussi façonné cette région. On vient pour ses forteresses et ses villes anciennes ; on y reste volontiers pour les ruelles, les marchés et les paysages entre deux étapes.",
  desc2: "C’est une bonne porte d’entrée pour une première découverte culturelle de l’Inde. L’architecture se lit facilement, les villes ont chacune leur caractère et les expériences peuvent varier : un musée le matin, un atelier de textile l’après-midi, puis une promenade au calme. Un parcours équilibré laisse le temps de comprendre les lieux plutôt que d’enchaîner les monuments."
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
  title: "Un grand État, entre désert et montagnes.",
  image: "",
  imageAlt: "Un grand État, entre désert et montagnes.",
  caption: "",
  desc1: "Avec environ 342 000 km², le Rajasthan est le plus grand État indien par sa superficie. Jaipur est sa capitale. Il partage ses frontières avec cinq États : le Punjab au nord, l’Haryana et l’Uttar Pradesh au nord-est, le Madhya Pradesh à l’est et au sud-est, et le Gujarat au sud-ouest. À l’ouest et au nord-ouest, il possède une frontière internationale avec le Pakistan.",
  desc2: "Le Thar occupe une grande partie de l’ouest : dunes, terrains pierreux, villages et cultures adaptées à un milieu sec. La chaîne des Aravalli traverse l’État et donne au sud des reliefs, des vallées et des paysages plus verts. Le Rajasthan n’est donc pas un désert uniforme. Les lacs d’Udaipur, les collines de Ranakpur et les forêts de Ranthambore proposent des ambiances très différentes.",
  desc3: "Delhi et Agra ne sont pas au Rajasthan. Delhi est un territoire de la capitale nationale ; Agra appartient à l’Uttar Pradesh. On les associe souvent au Rajasthan pour relier l’histoire moghole, le Taj Mahal et les anciennes cours rajputes. Cette combinaison constitue un voyage dans le Nord, et non une visite d’un seul État."
};

const DEFAULT_GEOGRAPHIE_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc3: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_HISTOIRE = {
  title: "Quelques repères pour lire son histoire.",
  image: "/taj-opt-1600.webp",
  imageAlt: "Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord.",
  caption: "Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord.",
  desc1: "Bien avant les palais actuels, la région accueillait des communautés agricoles et des échanges commerciaux. Kalibangan, dans le nord du Rajasthan, témoigne de la civilisation de l’Indus. Les routes caravanières ont ensuite relié le désert aux grands marchés du sous-continent, créant des richesses dont les demeures marchandes gardent la trace.",
  desc2: "Au Moyen Âge, plusieurs dynasties rajputes développent leurs royaumes. Le Mewar, autour de Chittorgarh puis d’Udaipur, et le Marwar, autour de Jodhpur, possèdent des histoires distinctes. Les forteresses protègent des territoires, mais abritent aussi des palais, des temples et une vie de cour. Les relations avec les souverains moghols mêlent selon les périodes alliances, mariages politiques et conflits.",
  desc3: "À partir du XIXe siècle, les États princiers conservent leurs souverains sous la prépondérance britannique. Après l’indépendance de l’Inde en 1947, leur intégration construit progressivement le Rajasthan moderne. Le 30 mars 1949 est une date majeure de cette union ; les ajustements territoriaux se poursuivent ensuite. Les palais devenus musées ou hôtels permettent aujourd’hui d’approcher ce passé, sans oublier la société contemporaine qui les entoure."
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
  title: "Les villes et les lieux à découvrir.",
  image: "/jaipur-opt-1600.webp",
  imageAlt: "Le Hawa Mahal, au cœur de Jaipur.",
  caption: "Le Hawa Mahal, au cœur de Jaipur.",
  city1_title: "Jaipur : urbanisme, palais et savoir-faire.",
  city1_desc: "Fondée en 1727 par Sawai Jai Singh II, Jaipur est une capitale planifiée. Le City Palace raconte la vie de cour ; le Jantar Mantar montre l’importance de l’astronomie ; le Hawa Mahal permet de comprendre une architecture pensée pour regarder la rue. À proximité, Amber relie fortifications et décors de palais. Les bazars et les ateliers de bijoux ou d’impression textile complètent les visites.",
  city2_title: "Jodhpur : le Marwar autour de Mehrangarh.",
  city2_desc: "Le fort Mehrangarh domine la vieille ville et présente armes, peintures et objets de cour. En contrebas, ruelles et maisons bleues conduisent aux marchés autour de la tour de l’horloge. Jaswant Thada offre une autre lecture de l’architecture funéraire royale. Dans les environs, une visite préparée avec des habitants permet de découvrir poterie, tissage et modes de vie ruraux.",
  city3_title: "Udaipur : les lacs et l’histoire du Mewar.",
  city3_desc: "Le City Palace surplombe le lac Pichola. Le temple Jagdish, les petites rues et les ateliers de peinture miniature invitent à marcher entre deux visites. Une sortie sur le lac dépend des conditions du jour. Udaipur convient aux voyageurs qui souhaitent mêler patrimoine, promenades et temps libre, avec au moins deux nuits pour éviter une découverte trop rapide.",
  city4_title: "Bikaner : une ville du désert qui se vit à pied.",
  city4_desc: "Le fort Junagarh se distingue par ses cours et ses décors, tandis que la vieille ville conserve havelis, temples jaïns et commerces. Bikaner est aussi connue pour ses spécialités salées et sa peinture miniature. Les environs ouvrent sur les villages et les paysages du Thar. C’est notre région d’ancrage : nous aimons y montrer le quotidien autant que les monuments.",
  city5_title: "Jaisalmer : une cité de grès dans le Thar.",
  city5_desc: "Le fort et les havelis témoignent des anciennes routes commerciales. Une partie de la cité fortifiée demeure habitée : on la visite en respectant ses résidents et la fragilité du patrimoine. Au-delà des excursions dans les dunes, les villages, les points d’eau et les musiques du désert donnent du sens à cette étape. L’éloignement demande de prévoir suffisamment de temps.",
  city6_title: "Shekhawati, Bundi et les étapes moins connues.",
  city6_desc: "Mandawa et Nawalgarh sont réputées pour leurs havelis peintes, héritage de familles marchandes. Bundi offre palais, peintures et puits à degrés. Chittorgarh éclaire l’histoire du Mewar ; Ranakpur permet de découvrir l’architecture jaïne. Pushkar et Ajmer rapprochent traditions hindoues et soufies. Ces étapes se choisissent selon vos intérêts, plutôt que comme une liste à compléter.",
  city7_title: "Delhi et Agra : comprendre le patrimoine du Nord.",
  city7_desc: "Delhi permet de relier le Qutb Minar, le tombeau de Humayun et les quartiers d’Old Delhi à la capitale contemporaine. À Agra, le Taj Mahal est un mausolée moghol ; le fort d’Agra éclaire la vie et le pouvoir de cette dynastie. Fatehpur Sikri peut compléter cette lecture selon le parcours. Ces étapes enrichissent un voyage au Rajasthan, mais demandent des nuits et du temps de transport supplémentaires : elles ne sont pas des excursions depuis Jaipur.",
  city8_title: "Nature : Ranthambore et Bharatpur.",
  city8_desc: "Ranthambore associe forêt, vestiges et observation de la faune, dont le tigre, sans garantie de rencontre. Le parc de Keoladeo, à Bharatpur, intéresse les amateurs d’oiseaux et de marche douce. Les saisons, les zones ouvertes et les disponibilités conditionnent les visites. Un safari ne remplace pas le temps nécessaire aux villes : il ajoute une autre dimension au parcours."
};

const DEFAULT_LIEUX_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  heading: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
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
  title: "Ce que l’on peut goûter.",
  image: "/meal-inde-du-nord-1200.webp",
  imageAlt: "Dal baati churma du Rajasthan, servi avec chaach et sauce à l’ail.",
  caption: "Dal baati churma du Rajasthan, servi avec chaach et sauce à l’ail.",
  creditText: "Photo : Rishabhbenganijain · CC BY-SA 4.0 · format WebP",
  creditLink: "https://commons.wikimedia.org/wiki/File:Dal-Batti-Churma.jpg",
  desc1: "La cuisine reflète notamment la disponibilité limitée de l’eau dans l’ouest et les traditions des différentes communautés. Le dal baati churma associe lentilles, pains cuits et préparation sucrée. Les gatte sont faits de farine de pois chiche ; le ker sangri utilise des produits du désert. Les pains de millet, les kachoris et les préparations à base de lait offrent d’autres découvertes.",
  desc2: "Le laal maas est un plat de viande relevé, mais toute la cuisine du Rajasthan n’est pas très pimentée. Les tables végétariennes sont nombreuses. À Bikaner, les bhujias font partie des spécialités locales ; le ghevar accompagne certaines fêtes. Nous pouvons prévoir une découverte culinaire ou un repas chez l’habitant lorsqu’un accueil est organisé. Indiquez vos allergies et demandez une préparation adaptée à votre tolérance au piment."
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
  title: "Rencontrer le Rajasthan vivant.",
  image1: "/artisan-reference-opt-946.webp",
  image1Alt: "L’impression au tampon : comprendre un savoir-faire par le geste.",
  caption1: "L’impression au tampon : comprendre un savoir-faire par le geste.",
  image2: "/holi-opt-1600.webp",
  image2Alt: "Holi : un moment de fête, de couleurs et de rencontres.",
  caption2: "Holi : un moment de fête, de couleurs et de rencontres.",
  desc1: "Une démonstration d’impression au tampon, un atelier de poterie ou une conversation autour du thé permettent de relier un objet à celles et ceux qui le fabriquent. Les traditions musicales des Manganiyars et des Langas, les textiles et la peinture miniature sont des portes d’entrée vers la culture régionale. Les fêtes changent l’ambiance des villes, mais leurs dates et leur accès se vérifient pour chaque voyage.",
  desc2: "Les villages ne sont pas des décors. Une rencontre se prépare avec l’accord des personnes qui accueillent, dans un format qui respecte leur travail et leur intimité. Demandez avant de photographier, acceptez de ne pas entrer dans certains lieux et prenez le temps d’écouter. Un accompagnement local aide à comprendre les différences entre communautés sans les réduire à des clichés."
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
  title: "Choisir la saison et le bon rythme.",
  desc1: "Pour un voyage culturel classique, octobre à mars offre généralement des températures plus agréables. Décembre et janvier peuvent être frais le matin et le soir. Avril à juin est souvent très chaud ; la mousson, principalement de juillet à septembre, transforme certains paysages et modifie les conditions de visite. Les parcs suivent leurs propres calendriers.",
  desc2: "Une dizaine de jours permet une sélection ; deux semaines ou davantage laissent mieux respirer un parcours avec Delhi, Agra et plusieurs villes du Rajasthan. Ajouter Jaisalmer allonge nettement les distances. Nous conseillons de choisir des priorités, d’alterner visites et temps libre, et de garder des haltes entre les grands sites. Consultez aussi notre guide pratique et notre page sur les saisons."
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
    { label: "Rajasthan : géographie", url: "https://foundation.rajasthan.gov.in/Geography.aspx", external: true },
    { label: "Rajasthan : intégration historique", url: "https://foundation.rajasthan.gov.in/Post-Independence.aspx", external: true },
    { label: "Villes et patrimoine", url: "https://www.tourism.rajasthan.gov.in/tourist-destinations.html", external: true },
    { label: "Cuisine régionale", url: "https://foundation.rajasthan.gov.in/CuisineofRajasthan.aspx", external: true },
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

const DEFAULT_LECTURE1 = {
  title: "Prendre le temps de découvrir.",
  desc1: "Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien.",
  desc2: "Votre itinéraire se construit à partir de vos dates, de la durée du séjour et des distances entre les étapes. Nous vous aidons à choisir une région ou à en associer plusieurs lorsque le rythme le permet."
};

const DEFAULT_CARDS = [
  {
    link: "/rajasthan",
    image: "/jaipur-opt-960.webp",
    alt: "De palais en villages",
    eyebrow: "15 jours suggérés",
    title: "De palais en villages",
    desc: "Le Rajasthan emblématique, à votre rythme.",
    linkText: "Découvrir ce voyage"
  },
  {
    link: "/rajasthan-rural",
    image: "/guide-reference-opt-942.webp",
    alt: "Le Rajasthan rural",
    eyebrow: "Voyage à personnaliser",
    title: "Le Rajasthan rural",
    desc: "Désert, villages et paysages sauvages.",
    linkText: "Découvrir ce voyage"
  }
];

const DEFAULT_LECTURE2 = {
  title: "Une organisation à votre mesure.",
  desc1: "Les hébergements, les visites et les transports sont précisés dans une proposition écrite. Nous pouvons prévoir un chauffeur privé et des guides francophones selon le parcours et les disponibilités.",
  desc2: "Le meilleur moment dépend des étapes choisies et de ce que vous souhaitez vivre. Nous vérifions les conditions locales avant de confirmer votre voyage."
};

const DEFAULT_CTA = {
  eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
  title: "Et si nous en parlions ?",
  desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  buttonText: "Créons votre voyage",
  buttonLink: "/creer-mon-voyage?envie=Forteresses,%20villes%20peintes%20et%20routes%20du%20d%C3%A9sert."
};

const DEFAULT_WHY = {
  eyebrow: "L’ATTENTION INDEORA",
  title_start: "Pourquoi voyager ",
  title_em: "avec Indeora ?",
  linkText: "Rencontrer notre équipe →",
  linkUrl: "/a-propos",
  box1_title: "Experts locaux",
  box1_desc: "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
  box2_title: "Voyages sur mesure",
  box2_desc: "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
  box3_title: "Guides privés",
  box3_desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
  box4_title: "Assistance voyage 24h/24 et 7j/7",
  box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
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

const DEFAULT_LECTURE1_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_LECTURE2_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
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
  image: { width: '100%', height: '350px', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px', margin: '0px', padding: '0px' },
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
  const [lecture1Data, setLecture1Data] = useState(DEFAULT_LECTURE1);
  const [lecture1Theme, setLecture1Theme] = useState(DEFAULT_LECTURE1_THEME);
  const [savingLecture1Theme, setSavingLecture1Theme] = useState(false);
  const [cardsData, setCardsData] = useState(DEFAULT_CARDS);
  const [cardsTheme, setCardsTheme] = useState(DEFAULT_CARDS_THEME);
  const [savingCardsTheme, setSavingCardsTheme] = useState(false);
  const [lecture2Data, setLecture2Data] = useState(DEFAULT_LECTURE2);
  const [lecture2Theme, setLecture2Theme] = useState(DEFAULT_LECTURE2_THEME);
  const [savingLecture2Theme, setSavingLecture2Theme] = useState(false);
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
  const [savingHero, setSavingHero] = useState(false);
  const [savingPostage, setSavingPostage] = useState(false);
  const [savingLecture1, setSavingLecture1] = useState(false);
  const [savingCards, setSavingCards] = useState(false);
  const [savingLecture2, setSavingLecture2] = useState(false);
  const [savingCta, setSavingCta] = useState(false);
  const [savingWhy, setSavingWhy] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.page_inde_du_nord_hero) setHeroData({ ...DEFAULT_HERO, ...JSON.parse(data.page_inde_du_nord_hero) });
        if (data.page_inde_du_nord_theme_hero) setHeroTheme({ ...DEFAULT_HERO_THEME, ...JSON.parse(data.page_inde_du_nord_theme_hero) });
        if (data.page_inde_du_nord_postage) setPostageData({ ...DEFAULT_POSTAGE, ...JSON.parse(data.page_inde_du_nord_postage) });
        if (data.page_inde_du_nord_theme_postage) setPostageTheme({ ...DEFAULT_POSTAGE_THEME, ...JSON.parse(data.page_inde_du_nord_theme_postage) });
        if (data.page_inde_du_nord_nav) setNavData(JSON.parse(data.page_inde_du_nord_nav));
        if (data.page_inde_du_nord_theme_nav) setNavTheme({ ...DEFAULT_NAV_THEME, ...JSON.parse(data.page_inde_du_nord_theme_nav) });
        if (data.page_inde_du_nord_region) setRegionData({ ...DEFAULT_REGION, ...JSON.parse(data.page_inde_du_nord_region) });
        if (data.page_inde_du_nord_theme_region) setRegionTheme({ ...DEFAULT_REGION_THEME, ...JSON.parse(data.page_inde_du_nord_theme_region) });
        if (data.page_inde_du_nord_geographie) setGeographieData({ ...DEFAULT_GEOGRAPHIE, ...JSON.parse(data.page_inde_du_nord_geographie) });
        if (data.page_inde_du_nord_theme_geographie) setGeographieTheme({ ...DEFAULT_GEOGRAPHIE_THEME, ...JSON.parse(data.page_inde_du_nord_theme_geographie) });
        if (data.page_inde_du_nord_histoire) setHistoireData({ ...DEFAULT_HISTOIRE, ...JSON.parse(data.page_inde_du_nord_histoire) });
        if (data.page_inde_du_nord_theme_histoire) setHistoireTheme({ ...DEFAULT_HISTOIRE_THEME, ...JSON.parse(data.page_inde_du_nord_theme_histoire) });
        if (data.page_inde_du_nord_lieux) setLieuxData({ ...DEFAULT_LIEUX, ...JSON.parse(data.page_inde_du_nord_lieux) });
        if (data.page_inde_du_nord_theme_lieux) setLieuxTheme({ ...DEFAULT_LIEUX_THEME, ...JSON.parse(data.page_inde_du_nord_theme_lieux) });
        if (data.page_inde_du_nord_trips_header) setTripsHeaderData({ ...DEFAULT_TRIPS_HEADER, ...JSON.parse(data.page_inde_du_nord_trips_header) });
        if (data.page_inde_du_nord_theme_trips_header) setTripsHeaderTheme({ ...DEFAULT_TRIPS_HEADER_THEME, ...JSON.parse(data.page_inde_du_nord_theme_trips_header) });
        if (data.page_inde_du_nord_saveurs) setSaveursData({ ...DEFAULT_SAVEURS, ...JSON.parse(data.page_inde_du_nord_saveurs) });
        if (data.page_inde_du_nord_theme_saveurs) setSaveursTheme({ ...DEFAULT_SAVEURS_THEME, ...JSON.parse(data.page_inde_du_nord_theme_saveurs) });
        if (data.page_inde_du_nord_vie_locale) setVieLocaleData({ ...DEFAULT_VIE_LOCALE, ...JSON.parse(data.page_inde_du_nord_vie_locale) });
        if (data.page_inde_du_nord_theme_vie_locale) setVieLocaleTheme({ ...DEFAULT_VIE_LOCALE_THEME, ...JSON.parse(data.page_inde_du_nord_theme_vie_locale) });
        if (data.page_inde_du_nord_preparer) setPreparerData({ ...DEFAULT_PREPARER, ...JSON.parse(data.page_inde_du_nord_preparer) });
        if (data.page_inde_du_nord_theme_preparer) setPreparerTheme({ ...DEFAULT_PREPARER_THEME, ...JSON.parse(data.page_inde_du_nord_theme_preparer) });
        if (data.page_inde_du_nord_reperes) setReperesData({ ...DEFAULT_REPERES, ...JSON.parse(data.page_inde_du_nord_reperes) });
        if (data.page_inde_du_nord_theme_reperes) setReperesTheme({ ...DEFAULT_REPERES_THEME, ...JSON.parse(data.page_inde_du_nord_theme_reperes) });
        if (data.page_inde_du_nord_lecture1) setLecture1Data({ ...DEFAULT_LECTURE1, ...JSON.parse(data.page_inde_du_nord_lecture1) });
        if (data.page_inde_du_nord_theme_lecture1) setLecture1Theme({ ...DEFAULT_LECTURE1_THEME, ...JSON.parse(data.page_inde_du_nord_theme_lecture1) });
        if (data.page_inde_du_nord_cards) setCardsData(JSON.parse(data.page_inde_du_nord_cards));
        if (data.page_inde_du_nord_theme_cards) {
          const parsedCardsTheme = JSON.parse(data.page_inde_du_nord_theme_cards);
          if (Array.isArray(parsedCardsTheme)) {
            setCardsTheme(parsedCardsTheme.map(item => ({ ...DEFAULT_CARD_THEME_ITEM, ...item })));
          }
        }
        if (data.page_inde_du_nord_lecture2) setLecture2Data({ ...DEFAULT_LECTURE2, ...JSON.parse(data.page_inde_du_nord_lecture2) });
        if (data.page_inde_du_nord_theme_lecture2) setLecture2Theme({ ...DEFAULT_LECTURE2_THEME, ...JSON.parse(data.page_inde_du_nord_theme_lecture2) });
        if (data.page_inde_du_nord_cta) setCtaData({ ...DEFAULT_CTA, ...JSON.parse(data.page_inde_du_nord_cta) });
        if (data.page_inde_du_nord_theme_cta) setCtaTheme({ ...DEFAULT_CTA_THEME, ...JSON.parse(data.page_inde_du_nord_theme_cta) });
        if (data.page_inde_du_nord_why) setWhyData({ ...DEFAULT_WHY, ...JSON.parse(data.page_inde_du_nord_why) });
        if (data.page_inde_du_nord_theme_why) setWhyTheme({ ...DEFAULT_WHY_THEME, ...JSON.parse(data.page_inde_du_nord_theme_why) });
      }
    } catch (error) {
      console.error('Error fetching inde-du-nord settings:', error);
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

  const handlePostageThemeChange = (element, field, value) => {
    setPostageTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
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

  const handleRegionThemeChange = (element, field, value) => {
    setRegionTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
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

  const handleHistoireThemeChange = (element, field, value) => {
    setHistoireTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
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

  const handleTripsHeaderThemeChange = (element, field, value) => {
    setTripsHeaderTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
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

  const handleLecture1ThemeChange = (element, field, value) => {
    setLecture1Theme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleLecture2ThemeChange = (element, field, value) => {
    setLecture2Theme((prev) => ({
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

  const saveSection = async (key, value, setSaving) => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value: JSON.stringify(value) })
      });
      if (res.ok) {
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
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value: JSON.stringify(defaultValue) })
      });
      if (res.ok) {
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
      const res = await fetch('/api/admin/upload-image', {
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
            <span className="text-gray-900 font-medium">Inde du Nord</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Inde du Nord — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les voyages présentés et les textes de la page /inde-du-nord.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/inde-du-nord"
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

      {/* 1. Hero Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">1. Hero Section</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_hero', heroData, setSavingHero); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_hero', DEFAULT_HERO, setHeroData, setSavingHero)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Hero Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <h4 className="font-semibold text-gray-800">Hero Theme & Styling</h4>
          <p className="text-sm text-gray-500">Personnalisez les styles du Hero. Laissez un champ vide pour utiliser le style par défaut.</p>
          {Object.keys(DEFAULT_HERO_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Hero Complete Section',
                image: 'Hero Background Image',
                breadcrumbs: 'Hero Fil d’Ariane (Breadcrumbs)',
                content: 'Hero Content Wrapper',
                eyebrow: 'Hero Eyebrow Text',
                title: 'Hero Title',
                desc: 'Hero Description'
              }[element] || element}
              value={{ ...DEFAULT_HERO_THEME[element], ...(heroTheme[element] || {}) }}
              onChange={(field, value) => handleHeroThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingHeroTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_hero', heroTheme, setSavingHeroTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingHeroTheme ? 'Enregistrement...' : 'Enregistrer Hero Theme'}
            </button>
            <button
              type="button"
              disabled={savingHeroTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_hero', DEFAULT_HERO_THEME, setHeroTheme, setSavingHeroTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Hero Theme
            </button>
          </div>
        </div>
      </div>

      {/* 2. Postage / Signature Strip */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">2. Signature Strip (Postage)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_postage', postageData, setSavingPostage); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_postage', DEFAULT_POSTAGE, setPostageData, setSavingPostage)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Signature Strip (Postage) Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <h4 className="font-semibold text-gray-800">Signature Strip (Postage) Theme & Styling</h4>
          <p className="text-sm text-gray-500">Personnalisez les styles de la bande Signature / Postage. Laissez un champ vide pour utiliser le style par défaut.</p>
          {Object.keys(DEFAULT_POSTAGE_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Postage Complete Section',
                copy: 'Postage Text Copy Wrapper',
                eyebrow: 'Postage Eyebrow Text',
                title: 'Postage Title',
                desc: 'Postage Description',
                seal: 'Postage Seal / Stamp'
              }[element] || element}
              value={{ ...DEFAULT_POSTAGE_THEME[element], ...(postageTheme[element] || {}) }}
              onChange={(field, value) => handlePostageThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingPostageTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_postage', postageTheme, setSavingPostageTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingPostageTheme ? 'Enregistrement...' : 'Enregistrer Postage Theme'}
            </button>
            <button
              type="button"
              disabled={savingPostageTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_postage', DEFAULT_POSTAGE_THEME, setPostageTheme, setSavingPostageTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Postage Theme
            </button>
          </div>
        </div>
      </div>

      {/* Sommaire / Navigation Bar (La région, Géographie, Histoire, Lieux à visiter...) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Sommaire de la destination (Navigation / Onglets)</h3>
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

        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_nav', navData, setSavingNav); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_nav', DEFAULT_NAV, setNavData, setSavingNav)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Sommaire Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Sommaire Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez l’apparence de la barre du sommaire et des liens.</p>
          </div>
          {Object.keys(DEFAULT_NAV_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                nav: 'Sommaire Bar Container (nav.reading-index)',
                link: 'Sommaire Links (a elements)'
              }[element] || element}
              value={{ ...DEFAULT_NAV_THEME[element], ...(navTheme[element] || {}) }}
              onChange={(field, value) => handleNavThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingNavTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_nav', navTheme, setSavingNavTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingNavTheme ? 'Enregistrement...' : 'Enregistrer Sommaire Theme'}
            </button>
            <button
              type="button"
              disabled={savingNavTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_nav', DEFAULT_NAV_THEME, setNavTheme, setSavingNavTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Sommaire Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section La région (Qu’est-ce que le Rajasthan ?) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-comprendre">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section La région : Qu’est-ce que le Rajasthan ?</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_region', regionData, setSavingRegion); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre (ex: Qu’est-ce que le Rajasthan ?)</label>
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
              onClick={() => resetSection('page_inde_du_nord_region', DEFAULT_REGION, setRegionData, setSavingRegion)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section La région Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Section La région Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section « Qu’est-ce que le Rajasthan ? ».</p>
          </div>
          {Object.keys(DEFAULT_REGION_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Complete Container',
                heading: 'Left Heading Column (Title + Photo Wrapper)',
                title: 'Title (h2)',
                photo: 'Photo Figure Container',
                image: 'Photo Image',
                caption: 'Photo Caption (Figcaption)',
                content: 'Right Content Column (Paragraphs Wrapper)',
                desc1: 'Paragraphe 1',
                desc2: 'Paragraphe 2'
              }[element] || element}
              value={{ ...DEFAULT_REGION_THEME[element], ...(regionTheme[element] || {}) }}
              onChange={(field, value) => handleRegionThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingRegionTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_region', regionTheme, setSavingRegionTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingRegionTheme ? 'Enregistrement...' : 'Enregistrer La région Theme'}
            </button>
            <button
              type="button"
              disabled={savingRegionTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_region', DEFAULT_REGION_THEME, setRegionTheme, setSavingRegionTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser La région Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section Géographie (Un grand État, entre désert et montagnes.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-geographie">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Géographie : Un grand État, entre désert et montagnes.</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_geographie', geographieData, setSavingGeographie); }} className="space-y-4">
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
                placeholder="Description de l'image"
                onChange={(e) => setGeographieData({ ...geographieData, imageAlt: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none mb-3"
              />
              <label className="block text-sm text-gray-700 mb-1">Légende de la photo (Figcaption)</label>
              <input
                type="text"
                value={geographieData.caption || ''}
                placeholder="Légende affichée sous la photo"
                onChange={(e) => setGeographieData({ ...geographieData, caption: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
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
              onClick={() => resetSection('page_inde_du_nord_geographie', DEFAULT_GEOGRAPHIE, setGeographieData, setSavingGeographie)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Géographie Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Section Géographie Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section « Un grand État, entre désert et montagnes. ».</p>
          </div>
          {Object.keys(DEFAULT_GEOGRAPHIE_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Complete Container (<section id="geographie">)',
                title: 'Title (h2)',
                content: 'Paragraphs Content Container (div)',
                desc1: 'Paragraphe 1',
                desc2: 'Paragraphe 2',
                desc3: 'Paragraphe 3'
              }[element] || element}
              value={{ ...DEFAULT_GEOGRAPHIE_THEME[element], ...(geographieTheme[element] || {}) }}
              onChange={(field, value) => handleGeographieThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingGeographieTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_geographie', geographieTheme, setSavingGeographieTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingGeographieTheme ? 'Enregistrement...' : 'Enregistrer Géographie Theme'}
            </button>
            <button
              type="button"
              disabled={savingGeographieTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_geographie', DEFAULT_GEOGRAPHIE_THEME, setGeographieTheme, setSavingGeographieTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Géographie Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section Histoire (Quelques repères pour lire son histoire.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-histoire">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Histoire : Quelques repères pour lire son histoire.</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_histoire', histoireData, setSavingHistoire); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_histoire', DEFAULT_HISTOIRE, setHistoireData, setSavingHistoire)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Histoire Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Section Histoire Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section « Quelques repères pour lire son histoire. ».</p>
          </div>
          {Object.keys(DEFAULT_HISTOIRE_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Complete Container (<section id="histoire">)',
                heading: 'Left Heading Column (Title + Photo Wrapper)',
                title: 'Title (h2)',
                photo: 'Photo Figure Container',
                image: 'Photo Image',
                caption: 'Photo Caption (Figcaption)',
                content: 'Right Content Column (Paragraphs Wrapper)',
                desc1: 'Paragraphe 1',
                desc2: 'Paragraphe 2',
                desc3: 'Paragraphe 3'
              }[element] || element}
              value={{ ...DEFAULT_HISTOIRE_THEME[element], ...(histoireTheme[element] || {}) }}
              onChange={(field, value) => handleHistoireThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingHistoireTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_histoire', histoireTheme, setSavingHistoireTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingHistoireTheme ? 'Enregistrement...' : 'Enregistrer Histoire Theme'}
            </button>
            <button
              type="button"
              disabled={savingHistoireTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_histoire', DEFAULT_HISTOIRE_THEME, setHistoireTheme, setSavingHistoireTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Histoire Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section Lieux (Les villes et les lieux à découvrir.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-lieux">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Lieux : Les villes et les lieux à découvrir.</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_lieux', lieuxData, setSavingLieux); }} className="space-y-4">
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
              { id: 1, defaultTitle: "Jaipur" },
              { id: 2, defaultTitle: "Jodhpur" },
              { id: 3, defaultTitle: "Udaipur" },
              { id: 4, defaultTitle: "Bikaner" },
              { id: 5, defaultTitle: "Jaisalmer" },
              { id: 6, defaultTitle: "Shekhawati, Bundi" },
              { id: 7, defaultTitle: "Delhi et Agra" },
              { id: 8, defaultTitle: "Nature (Ranthambore)" }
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
              onClick={() => resetSection('page_inde_du_nord_lieux', DEFAULT_LIEUX, setLieuxData, setSavingLieux)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Lieux Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Section Lieux Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section « Les villes et les lieux à découvrir. ».</p>
          </div>
          {Object.keys(DEFAULT_LIEUX_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Complete Container (<section id="lieux">)',
                heading: 'Left Heading Column (Title + Photo Wrapper)',
                title: 'Title (h2)',
                photo: 'Photo Figure Container',
                image: 'Photo Image',
                caption: 'Photo Caption (Figcaption)',
                content: 'Right Content Column (Articles Wrapper)',
                article: 'Article Container',
                articleTitle: 'Article Title (h3)',
                articleDesc: 'Article Description (p)'
              }[element] || element}
              value={{ ...DEFAULT_LIEUX_THEME[element], ...(lieuxTheme[element] || {}) }}
              onChange={(field, value) => handleLieuxThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingLieuxTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_lieux', lieuxTheme, setSavingLieuxTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingLieuxTheme ? 'Enregistrement...' : 'Enregistrer Lieux Theme'}
            </button>
            <button
              type="button"
              disabled={savingLieuxTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_lieux', DEFAULT_LIEUX_THEME, setLieuxTheme, setSavingLieuxTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Lieux Theme
            </button>
          </div>
        </div>
      </div>

      {/* 3. Section Lecture 1 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">3. Section Texte 1 (Prendre le temps de découvrir)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_lecture1', lecture1Data, setSavingLecture1); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={lecture1Data.title}
              onChange={(e) => setLecture1Data({ ...lecture1Data, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 1</label>
            <textarea
              value={lecture1Data.desc1}
              onChange={(e) => setLecture1Data({ ...lecture1Data, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="2"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 2</label>
            <textarea
              value={lecture1Data.desc2}
              onChange={(e) => setLecture1Data({ ...lecture1Data, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="2"
            ></textarea>
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingLecture1} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingLecture1 ? 'Enregistrement...' : 'Enregistrer le Texte 1'}
            </button>
            <button
              type="button"
              disabled={savingLecture1}
              onClick={() => resetSection('page_inde_du_nord_lecture1', DEFAULT_LECTURE1, setLecture1Data, setSavingLecture1)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Texte 1 Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">3. Section Texte 1 (Prendre le temps de découvrir) Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section Texte 1. Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>
          {Object.keys(DEFAULT_LECTURE1_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Texte 1 Complete Section',
                content: 'Section Texte 1 Content Wrapper',
                title: 'Section Texte 1 Title (h2)',
                desc1: 'Section Texte 1 Paragraphe 1',
                desc2: 'Section Texte 1 Paragraphe 2'
              }[element] || element}
              value={{ ...DEFAULT_LECTURE1_THEME[element], ...(lecture1Theme[element] || {}) }}
              onChange={(field, value) => handleLecture1ThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingLecture1Theme}
              onClick={() => saveSection('page_inde_du_nord_theme_lecture1', lecture1Theme, setSavingLecture1Theme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingLecture1Theme ? 'Enregistrement...' : 'Enregistrer Texte 1 Theme'}
            </button>
            <button
              type="button"
              disabled={savingLecture1Theme}
              onClick={() => resetSection('page_inde_du_nord_theme_lecture1', DEFAULT_LECTURE1_THEME, setLecture1Theme, setSavingLecture1Theme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Texte 1 Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section En-tête Idées de Voyage (POUR IMAGINER VOTRE PARCOURS) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-idees-voyage">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Idées de voyage : En-tête</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_trips_header', tripsHeaderData, setSavingTripsHeader); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_trips_header', DEFAULT_TRIPS_HEADER, setTripsHeaderData, setSavingTripsHeader)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* En-tête Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">En-tête Idées de voyage Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles du titre et surtitre de la section Idées de voyage.</p>
          </div>
          {Object.keys(DEFAULT_TRIPS_HEADER_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Container (<section id="idees-voyage">)',
                heading: 'Heading Container (div.section-heading)',
                eyebrow: 'Eyebrow Text (p.eyebrow)',
                title: 'Title (h2)'
              }[element] || element}
              value={{ ...DEFAULT_TRIPS_HEADER_THEME[element], ...(tripsHeaderTheme[element] || {}) }}
              onChange={(field, value) => handleTripsHeaderThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingTripsHeaderTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_trips_header', tripsHeaderTheme, setSavingTripsHeaderTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingTripsHeaderTheme ? 'Enregistrement...' : 'Enregistrer En-tête Theme'}
            </button>
            <button
              type="button"
              disabled={savingTripsHeaderTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_trips_header', DEFAULT_TRIPS_HEADER_THEME, setTripsHeaderTheme, setSavingTripsHeaderTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser En-tête Theme
            </button>
          </div>
        </div>
      </div>

      {/* 4. Suggested Trips / Cards */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Cartes des voyages suggérés (Deux idées de voyage)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_cards', cardsData, setSavingCards); }} className="space-y-6">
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
                    <label className="block text-sm text-gray-700 mb-1">Lien de la page</label>
                    <input
                      type="text"
                      value={card.link}
                      onChange={(e) => {
                        const newCards = [...cardsData];
                        newCards[idx].link = e.target.value;
                        setCardsData(newCards);
                      }}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                    />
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

                <div className="flex flex-wrap items-center gap-4 pt-3 border-t">
                  <button
                    type="button"
                    disabled={savingCards}
                    onClick={() => saveSection('page_inde_du_nord_cards', cardsData, setSavingCards)}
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
                      saveSection('page_inde_du_nord_cards', newCards, setSavingCards);
                    }}
                    className="px-5 py-2 border rounded-lg hover:bg-gray-100 text-gray-700 font-semibold text-sm disabled:opacity-50"
                  >
                    Réinitialiser Carte #{idx + 1}
                  </button>
                  {idx === 0 ? (
                    <Link
                      href="/admin/inde-du-nord/rajasthan"
                      className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition text-sm flex items-center gap-1.5 shadow-sm"
                    >
                      <span>Modifier la page Rajasthan</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  ) : (
                    <Link
                      href="/admin/rajasthan-rural"
                      className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition text-sm flex items-center gap-1.5 shadow-sm"
                    >
                      <span>Modifier la page Rajasthan Rural</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  )}
                </div>

                {/* Carte #{idx + 1} Theme & Styling */}
                <div className="border-t pt-4 mt-2 space-y-4">
                  <h5 className="font-semibold text-gray-800 text-sm">Carte #{idx + 1} Theme & Styling</h5>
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
              onClick={() => resetSection('page_inde_du_nord_cards', DEFAULT_CARDS, setCardsData, setSavingCards)}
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
            onClick={() => saveSection('page_inde_du_nord_theme_cards', cardsTheme, setSavingCardsTheme)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
          >
            {savingCardsTheme ? 'Enregistrement...' : 'Enregistrer Cartes Theme'}
          </button>
          <button
            type="button"
            disabled={savingCardsTheme}
            onClick={() => resetSection('page_inde_du_nord_theme_cards', DEFAULT_CARDS_THEME, setCardsTheme, setSavingCardsTheme)}
            className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
          >
            Réinitialiser Cartes Theme
          </button>
        </div>
      </div>

      {/* Section Saveurs (Ce que l’on peut goûter.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-saveurs">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Saveurs : Ce que l’on peut goûter.</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_saveurs', saveursData, setSavingSaveurs); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_saveurs', DEFAULT_SAVEURS, setSaveursData, setSavingSaveurs)}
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
              onClick={() => saveSection('page_inde_du_nord_theme_saveurs', saveursTheme, setSavingSaveursTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingSaveursTheme ? 'Enregistrement...' : 'Enregistrer Saveurs Theme'}
            </button>
            <button
              type="button"
              disabled={savingSaveursTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_saveurs', DEFAULT_SAVEURS_THEME, setSaveursTheme, setSavingSaveursTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Saveurs Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section Vie Locale (Rencontrer le Rajasthan vivant.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-vie-locale">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Vie locale : Rencontrer le Rajasthan vivant.</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_vie_locale', vieLocaleData, setSavingVieLocale); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_vie_locale', DEFAULT_VIE_LOCALE, setVieLocaleData, setSavingVieLocale)}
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
              onClick={() => saveSection('page_inde_du_nord_theme_vie_locale', vieLocaleTheme, setSavingVieLocaleTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingVieLocaleTheme ? 'Enregistrement...' : 'Enregistrer Vie locale Theme'}
            </button>
            <button
              type="button"
              disabled={savingVieLocaleTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_vie_locale', DEFAULT_VIE_LOCALE_THEME, setVieLocaleTheme, setSavingVieLocaleTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Vie locale Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section Préparer (Choisir la saison et le bon rythme.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-preparer">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Préparer : Choisir la saison et le bon rythme.</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_preparer', preparerData, setSavingPreparer); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_preparer', DEFAULT_PREPARER, setPreparerData, setSavingPreparer)}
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
              onClick={() => saveSection('page_inde_du_nord_theme_preparer', preparerTheme, setSavingPreparerTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingPreparerTheme ? 'Enregistrement...' : 'Enregistrer Préparer Theme'}
            </button>
            <button
              type="button"
              disabled={savingPreparerTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_preparer', DEFAULT_PREPARER_THEME, setPreparerTheme, setSavingPreparerTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Préparer Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section Repères & Sources (Pour approfondir votre découverte.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-reperes">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Repères : Pour approfondir votre découverte.</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_reperes', reperesData, setSavingReperes); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_reperes', DEFAULT_REPERES, setReperesData, setSavingReperes)}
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
              onClick={() => saveSection('page_inde_du_nord_theme_reperes', reperesTheme, setSavingReperesTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingReperesTheme ? 'Enregistrement...' : 'Enregistrer Repères Theme'}
            </button>
            <button
              type="button"
              disabled={savingReperesTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_reperes', DEFAULT_REPERES_THEME, setReperesTheme, setSavingReperesTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Repères Theme
            </button>
          </div>
        </div>
      </div>

      {/* 5. Section Lecture 2 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">5. Section Texte 2 (Une organisation à votre mesure)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_lecture2', lecture2Data, setSavingLecture2); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={lecture2Data.title}
              onChange={(e) => setLecture2Data({ ...lecture2Data, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 1</label>
            <textarea
              value={lecture2Data.desc1}
              onChange={(e) => setLecture2Data({ ...lecture2Data, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="2"
            ></textarea>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Paragraphe 2</label>
            <textarea
              value={lecture2Data.desc2}
              onChange={(e) => setLecture2Data({ ...lecture2Data, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="2"
            ></textarea>
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingLecture2} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingLecture2 ? 'Enregistrement...' : 'Enregistrer le Texte 2'}
            </button>
            <button
              type="button"
              disabled={savingLecture2}
              onClick={() => resetSection('page_inde_du_nord_lecture2', DEFAULT_LECTURE2, setLecture2Data, setSavingLecture2)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Section Texte 2 Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">5. Section Texte 2 (Une organisation à votre mesure) Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section Texte 2. Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>
          {Object.keys(DEFAULT_LECTURE2_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Section Texte 2 Complete Section',
                content: 'Section Texte 2 Content Wrapper',
                title: 'Section Texte 2 Title (h2)',
                desc1: 'Section Texte 2 Paragraphe 1',
                desc2: 'Section Texte 2 Paragraphe 2'
              }[element] || element}
              value={{ ...DEFAULT_LECTURE2_THEME[element], ...(lecture2Theme[element] || {}) }}
              onChange={(field, value) => handleLecture2ThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingLecture2Theme}
              onClick={() => saveSection('page_inde_du_nord_theme_lecture2', lecture2Theme, setSavingLecture2Theme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingLecture2Theme ? 'Enregistrement...' : 'Enregistrer Texte 2 Theme'}
            </button>
            <button
              type="button"
              disabled={savingLecture2Theme}
              onClick={() => resetSection('page_inde_du_nord_theme_lecture2', DEFAULT_LECTURE2_THEME, setLecture2Theme, setSavingLecture2Theme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Texte 2 Theme
            </button>
          </div>
        </div>
      </div>

      {/* 6. CTA Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">6. CTA Section</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_cta', ctaData, setSavingCta); }} className="space-y-4">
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
              onClick={() => resetSection('page_inde_du_nord_cta', DEFAULT_CTA, setCtaData, setSavingCta)}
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
              onClick={() => saveSection('page_inde_du_nord_theme_cta', ctaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingCtaTheme ? 'Enregistrement...' : 'Enregistrer CTA Theme'}
            </button>
            <button
              type="button"
              disabled={savingCtaTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_cta', DEFAULT_CTA_THEME, setCtaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser CTA Theme
            </button>
          </div>
        </div>
      </div>

      {/* 7. Why Indeora Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">7. Why Indeora Section</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_inde_du_nord_why', whyData, setSavingWhy); }} className="space-y-4">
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
            <div className="p-3 border rounded bg-gray-50">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Box 1 Titre</label>
              <input
                type="text"
                value={whyData.box1_title}
                onChange={(e) => setWhyData({ ...whyData, box1_title: e.target.value })}
                className="w-full px-3 py-1.5 border rounded mb-2 text-sm"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1">Box 1 Description</label>
              <textarea
                value={whyData.box1_desc}
                onChange={(e) => setWhyData({ ...whyData, box1_desc: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm"
                rows="2"
              ></textarea>
            </div>
            <div className="p-3 border rounded bg-gray-50">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Box 2 Titre</label>
              <input
                type="text"
                value={whyData.box2_title}
                onChange={(e) => setWhyData({ ...whyData, box2_title: e.target.value })}
                className="w-full px-3 py-1.5 border rounded mb-2 text-sm"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1">Box 2 Description</label>
              <textarea
                value={whyData.box2_desc}
                onChange={(e) => setWhyData({ ...whyData, box2_desc: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm"
                rows="2"
              ></textarea>
            </div>
            <div className="p-3 border rounded bg-gray-50">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Box 3 Titre</label>
              <input
                type="text"
                value={whyData.box3_title}
                onChange={(e) => setWhyData({ ...whyData, box3_title: e.target.value })}
                className="w-full px-3 py-1.5 border rounded mb-2 text-sm"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1">Box 3 Description</label>
              <textarea
                value={whyData.box3_desc}
                onChange={(e) => setWhyData({ ...whyData, box3_desc: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm"
                rows="2"
              ></textarea>
            </div>
            <div className="p-3 border rounded bg-gray-50">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Box 4 Titre</label>
              <input
                type="text"
                value={whyData.box4_title}
                onChange={(e) => setWhyData({ ...whyData, box4_title: e.target.value })}
                className="w-full px-3 py-1.5 border rounded mb-2 text-sm"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1">Box 4 Description</label>
              <textarea
                value={whyData.box4_desc}
                onChange={(e) => setWhyData({ ...whyData, box4_desc: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm"
                rows="2"
              ></textarea>
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingWhy} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingWhy ? 'Enregistrement...' : 'Enregistrer la Section Why'}
            </button>
            <button
              type="button"
              disabled={savingWhy}
              onClick={() => resetSection('page_inde_du_nord_why', DEFAULT_WHY, setWhyData, setSavingWhy)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Why Theme & Styling */}
        <div className="mt-8 pt-6 border-t border-gray-200 space-y-6">
          <h4 className="font-semibold text-gray-800 text-md">Why Section Theme & Styling</h4>
          {Object.keys(DEFAULT_WHY_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'Why Section Container (.why-indeora)',
                heading: 'Why Heading Wrapper (.why-heading)',
                eyebrow: 'Why Eyebrow Text (.eyebrow)',
                title: 'Why Title Text (h2)',
                titleEm: 'Why Title Emphasized Text (em)',
                link: 'Why Link (.text-link)',
                grid: 'Why Grid Container (.why-grid)',
                article: 'Why Card Box (<article>)',
                illustration: 'Why Card Illustration Icon (.why-illustration)',
                boxTitle: 'Why Card Box Title (h3)',
                boxDesc: 'Why Card Box Description (<p>)'
              }[element] || element}
              value={{ ...DEFAULT_WHY_THEME[element], ...(whyTheme[element] || {}) }}
              onChange={(field, value) => handleWhyThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingWhyTheme}
              onClick={() => saveSection('page_inde_du_nord_theme_why', whyTheme, setSavingWhyTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingWhyTheme ? 'Enregistrement...' : 'Enregistrer Why Theme'}
            </button>
            <button
              type="button"
              disabled={savingWhyTheme}
              onClick={() => resetSection('page_inde_du_nord_theme_why', DEFAULT_WHY_THEME, setWhyTheme, setSavingWhyTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Why Theme
            </button>
          </div>
        </div>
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
