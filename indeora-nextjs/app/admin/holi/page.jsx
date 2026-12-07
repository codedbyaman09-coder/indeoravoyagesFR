'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  "breadcrumbHome": "Accueil",
  "breadcrumbDestinations": "Inspirations",
  "breadcrumbText": "Holi, le printemps en couleurs",
  "image": "/holi-opt-1600.webp",
  "imageAlt": "Holi, le printemps en couleurs",
  "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
  "title": "Holi, le printemps\nen couleurs",
  "desc": "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations."
};


const DEFAULT_GUIDE_INTRO = {
  eyebrow: 'COMPRENDRE AVANT DE PARTIR',
  title: 'Holi : les repères essentiels',
  desc: 'Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.',
  fact1_label: 'Période habituelle',
  fact1_value: 'Février–mars',
  fact2_label: 'Régions à découvrir',
  fact2_value: 'Rajasthan, Braj et Inde du Nord',
  fact3_label: 'Avant de réserver',
  fact3_value: "Vérifier la date, les accès et le programme de votre année avec l'organisateur."
};

const DEFAULT_POSTAGE = {
  eyebrow: "VOYAGER AUTREMENT",
  title: "L’Inde commence là où les itinéraires s’arrêtent.",
  desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
};

const DEFAULT_NAV = [
  { label: "Origines", url: "#origines" },
  { label: "Quand", url: "#quand" },
  { label: "Traditions", url: "#traditions" },
  { label: "Importance", url: "#importance" },
  { label: "Saveurs", url: "#saveurs" },
  { label: "Le déroulement", url: "#le-deroulement" },
  { label: "Les lieux", url: "#les-lieux" },
  { label: "Repères pratiques", url: "#reperes-pratiques" },
  { label: "Votre visite", url: "#votre-visite" },
  { label: "Sources officielles", url: "#sources-officielles" }
];

const DEFAULT_NAV_THEME = {
  nav: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '20px 24px' },
  link: { color: '#555d55', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.5', margin: '0px', padding: '0px 0 2px' }
};

const DEFAULT_ARTICLES = {
  origines: {
    eyebrow: "HOLI",
    title: "Le nom, les origines et les récits.",
    desc1: "Holi est une fête hindoue du printemps, connue pour les poudres colorées échangées entre proches. Son nom est traditionnellement rapproché de Holika. Dans un récit largement transmis, le roi Hiranyakashipu exige que son fils Prahlad renonce à sa dévotion envers Vishnu. Holika tente de le détruire dans un feu : Prahlad survit, tandis qu'elle périt. Ce récit religieux exprime la victoire de la foi et du bien sur l'abus de pouvoir ; ce n'est pas un événement historique daté.",
    desc2: "Dans le Braj, autour de Mathura et de Vrindavan, les célébrations évoquent aussi Krishna et Radha. Les jeux de couleurs y prennent une dimension affective et dévotionnelle. Plusieurs traditions se rencontrent donc sous un même nom : raconter Holi uniquement comme une bataille de poudre ferait oublier ses récits, son caractère saisonnier et ses liens familiaux."
  },
  quand: {
    eyebrow: "HOLI",
    title: "Quand la fête a-t-elle lieu ?",
    desc: "Holi suit le calendrier lunaire, autour de la pleine lune du mois de Phalguna, généralement en février ou mars. Le feu de Holika Dahan précède le jour principal des couleurs. Dans le Braj, certains événements commencent bien avant celui-ci et possèdent leur propre calendrier. Il faut choisir la date d'une célébration précise, et pas seulement celle du jour férié national."
  },
  traditions: {
    eyebrow: "HOLI",
    title: "Ce que l'on peut voir et comprendre.",
    image: "/holi-opt-960.webp",
    imageAlt: "Holi : une célébration de couleurs et de rencontres",
    captionText: "Holi : une célébration de couleurs et de rencontres.",
    authorName: "Imghosh anjan",
    authorLink: "#",
    licenseName: "CC BY-SA 4.0",
    licenseLink: "#",
    captionNote: "WebP, sans recadrage.",
    desc: "La veille, les feux rassemblent les habitants autour de Holika Dahan. Le lendemain, le gulal, poudre colorée, les jeux d'eau et la musique donnent à la fête une autre énergie. Selon le lieu, on observe des chants de temple, des rencontres de voisinage ou des rassemblements publics. Les coutumes du Braj diffèrent d'une célébration dans une famille du Rajasthan : on ne retrouve pas tous les rites partout."
  },
  importance: {
    eyebrow: "HOLI",
    title: "Pourquoi cette fête compte.",
    desc: "Le renouveau du printemps rejoint l'idée de se retrouver et de laisser derrière soi les tensions du passé. Pour le visiteur, l'intérêt est de comprendre à qui les gestes s'adressent : une couleur sur le visage peut accompagner une salutation, un jeu entre amis ou un moment de dévotion. La fête permet de découvrir une sociabilité, au-delà des images spectaculaires."
  },
  saveurs: {
    eyebrow: "HOLI",
    title: "Les saveurs et les moments de partage.",
    desc: "Les gujiyas, petits chaussons sucrés, et le thandai, boisson aux fruits secs et aux épices, font partie des saveurs associées à Holi dans le Nord. Les recettes changent selon les familles. Demandez la composition du thandai : certaines versions contiennent du bhang, une préparation à base de cannabis. Un atelier de pâtisserie ou une dégustation sans bhang permet de découvrir la fête autrement."
  },
  deroulement: {
    eyebrow: "HOLI",
    title: "Les deux temps de Holi",
    sub1_title: "Avant les couleurs : Holika Dahan",
    sub1_desc: "Le feu de la veille donne un sens au lendemain. Il renvoie au récit de Prahlad, enfant fidèle à Vishnu malgré les menaces de son père, et de Holika, dont la protection contre le feu ne la sauve pas. Dans cette tradition, la dévotion triomphe de l'arrogance. Observer le rassemblement avec un guide permet de comprendre les offrandes et les gestes, sans se placer au milieu du rite.",
    sub2_title: "Le lendemain : se retrouver",
    sub2_desc: "Le jour des couleurs, l'espace ordinaire change : voisins, proches et amis se saluent autrement. Il est possible de partager la fête sans entrer dans un grand rassemblement. Une cour, un jardin ou une rencontre préparée conviennent mieux aux personnes qui souhaitent comprendre les coutumes et garder un moment calme. La participation reste un choix : on demande avant de toucher le visage ou de lancer de l'eau.",
    sub3_title: "Après la fête : retrouver la ville",
    sub3_desc: "Ne prévoyez pas une succession de visites de monuments immédiatement après les couleurs. Laissez un temps pour vous laver, vous reposer et changer de vêtements. Les circulations et les ouvertures peuvent être différentes ce jour-là. Le voyage gagne à inclure la préparation et le lendemain : les conversations sur la fête éclairent souvent ce que l'on vient de voir."
  },
  lieux: {
    eyebrow: "HOLI",
    title: "Une fête, plusieurs régions",
    sub1_title: "Mathura et Vrindavan",
    sub1_desc: "Le Braj est associé à l'enfance et aux récits de Krishna. Les temples et les villages ont leurs propres célébrations : chants, fleurs, couleurs et rassemblements peuvent se succéder sur plusieurs jours. Barsana est connue pour Lathmar Holi, une tradition de jeu rituel qui ne ressemble pas à une simple fête de rue. Les foules y sont importantes ; choisir le lieu exact compte autant que choisir la date.",
    sub2_title: "Rajasthan et Bengale",
    sub2_desc: "Au Rajasthan, une expérience avec des habitants permet de découvrir les préparatifs et les salutations sans réduire Holi à la photographie. Au Bengale, Dol et certaines fêtes du printemps donnent une place particulière aux chants et à la dévotion. Ces variantes ne sont pas interchangeables : demandez quel événement sera réellement accessible, à quel moment et avec quel accompagnement."
  },
  reperes: {
    eyebrow: "HOLI",
    title: "Les mots et les questions de la fête",
    sub1_title: "Gulal, gujiya, thandai",
    sub1_desc: "Gulal désigne la poudre colorée ; gujiya, un chausson sucré fréquent dans les célébrations du Nord ; thandai, une boisson à base de lait, de fruits à coque et d'épices. Demandez une version sans bhang, car certaines préparations en contiennent. Les recettes varient et les produits laitiers nécessitent les mêmes précautions alimentaires que durant le reste du voyage.",
    sub2_title: "Peut-on venir avec des enfants ?",
    sub2_desc: "Une rencontre privée ou un petit événement organisé est généralement plus facile à adapter qu'une foule dense. Avant de choisir, précisez les âges, la tolérance au bruit et le souhait de participer ou seulement regarder. Prévoyez un lieu où se retirer, protégez les yeux et les appareils, et évitez de tester des poudres dont la composition est inconnue."
  },
  visite: {
    eyebrow: "HOLI",
    title: "Vivre la fête à votre rythme.",
    desc1: "Choisissez entre un petit groupe, une rencontre préparée et un événement public selon votre aisance avec les couleurs, l'eau et la foule. Le Rajasthan permet d'associer la fête à Jaipur, aux villages et aux ateliers ; Mathura et Vrindavan conviennent surtout à un voyage centré sur les traditions du Braj. Une invitation dans une maison se prépare avec l'accord de ses habitants : elle ne constitue pas un accès automatique.",
    desc2: "Prévoyez une tenue que les pigments peuvent marquer, protégez votre téléphone et demandez avant de colorer ou de photographier quelqu'un. Gardez une possibilité de rester à l'écart. Le plus agréable est souvent d'observer les préparatifs, de comprendre le feu de la veille, puis de choisir une célébration accompagnée plutôt que de multiplier les lieux dans la même journée."
  },
  sources: {
    eyebrow: "POUR ALLER PLUS LOIN",
    title: "Sources officielles et informations utiles.",
    desc: "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
    link1_label: "Incredible India · traditions de Holi",
    link1_url: "#",
    link2_label: "Rajasthan Tourism · fêtes et festivals",
    link2_url: "#"
  }
};

const DEFAULT_ARTICLES_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '20px 5vw 0', border: '0px', borderRadius: '0px', width: '100%' },
  container: { maxWidth: '900px', margin: '0 auto' },
  article: { padding: '40px 0', border: '0px', margin: '0px' },
  eyebrow: { color: '#c6a86d', fontSize: '11px', fontWeight: '600', fontFamily: '', letterSpacing: '1.5px', textTransform: 'uppercase', margin: '0 0 24px' },
  title: { color: '#242727', fontSize: '42px', fontWeight: '400', fontFamily: '"Playfair Display", serif', letterSpacing: 'normal', lineHeight: 'normal', margin: '0 0 32px' },
  subtitle: { color: '#242727', fontSize: '16px', fontWeight: '600', fontFamily: '', margin: '32px 0 8px' },
  desc: { color: '#555d55', fontSize: '16px', lineHeight: '1.9', fontFamily: '', margin: '0 0 24px' },
  divider: { border: 'none', borderColor: '#e3e3da', margin: '0px' },
  figure: { margin: '0 0 32px 0' },
  image: { width: '100%', height: 'auto', borderRadius: '0px' },
  caption: { color: '#767676', fontSize: '13px', lineHeight: '1.5' },
  linksList: { margin: '32px 0 0 0', borderTop: '1px solid #e3e3da' },
  link: { color: '#80612f', fontSize: '15px', fontFamily: '', padding: '16px 0' }
};

const DEFAULT_VOYAGE = {
  title: "Un voyage,\npas seulement\nun événement.",
  desc1: "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
  desc2: "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
};

const DEFAULT_VOYAGE_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '90px 5vw', border: '1px solid #e3e3da', borderRadius: '0px', width: '100%' },
  container: { maxWidth: '1050px', margin: '0 auto', gap: '80px' },
  title: { color: '#242727', fontSize: '50px', fontWeight: '400', fontFamily: '"Playfair Display", serif', letterSpacing: '-0.5px', lineHeight: '1.18', margin: '0px' },
  content: { maxWidth: '520px', padding: '10px 0 0' },
  desc: { color: '#555d55', fontSize: '15px', lineHeight: '1.85', fontFamily: '', margin: '0 0 24px' }
};

const DEFAULT_REGION = {
  "title": "Holi, le printemps en couleurs.",
  "image": "/holi-opt-1600.webp",
  "imageAlt": "Holi, le printemps en couleurs",
  "caption": "",
  "desc1": "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.",
  "desc2": "Les dates de l’année, les lieux de célébration et les disponibilités sont vérifiés avant de construire le parcours."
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
  "title": "Choisir les étapes de votre voyage.",
  "image": "",
  "imageAlt": "",
  "caption": "",
  "creditText": "",
  "creditLink": "",
  "desc1": "Votre itinéraire se construit à partir de vos dates, de la durée du séjour et des distances entre les étapes.",
  "desc2": "Nous vous aidons à choisir une région ou à en associer plusieurs lorsque le rythme le permet.",
  "desc3": "Les conditions locales sont vérifiées avant de confirmer votre voyage."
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
  "title": "Une fête, des traditions vivantes.",
  "image": "",
  "imageAlt": "",
  "caption": "",
  "creditText": "",
  "creditLink": "",
  "desc1": "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.",
  "desc2": "Observer les traditions vivantes avec respect et sensibilité.",
  "desc3": "Les fêtes se vivent différemment selon les lieux et les communautés."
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
  "title": "Les moments du voyage.",
  "image": "",
  "imageAlt": "",
  "caption": "",
  "city1_title": "Choisir votre célébration.",
  "city1_desc": "La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.",
  "city2_title": "Observer et rencontrer.",
  "city2_desc": "Une découverte attentive des traditions vivantes.",
  "city3_title": "Prendre le temps.",
  "city3_desc": "Un parcours adapté à vos dates et à votre rythme.",
  "city4_title": "",
  "city4_desc": "",
  "city5_title": "",
  "city5_desc": "",
  "city6_title": "",
  "city6_desc": "",
  "city7_title": "",
  "city7_desc": "",
  "city8_title": "",
  "city8_desc": ""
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
  "eyebrow": "POUR PROLONGER LA DÉCOUVERTE",
  "title": "Votre voyage autour de Holi."
};

const DEFAULT_TRIPS_HEADER_THEME = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', width: '100%', maxWidth: '' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.16', margin: '0px', padding: '0px' }
};

const DEFAULT_SAVEURS = {
  "title": "Les saveurs au fil du voyage.",
  "image": "",
  "imageAlt": "",
  "caption": "",
  "creditText": "",
  "creditLink": "",
  "desc1": "Un marché, une recette et le temps de parler de ce qui se partage à table.",
  "desc2": "Nous tenons compte de vos préférences et transmettons les restrictions indiquées."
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
  "title": "Rencontres et célébrations.",
  "image": "",
  "imageAlt": "",
  "caption": "",
  "creditText": "",
  "creditLink": "",
  "desc1": "Dites-nous ce qui vous attire : une célébration intime, un événement public, la photographie ou une rencontre culturelle.",
  "desc2": "Nous gardons de la souplesse pour que la fête trouve sa juste place dans votre voyage."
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
  "title": "Choisir le bon moment.",
  "desc1": "Vous souhaitez voyager pendant Holi ou une fête régionale ? Dites-nous ce qui vous attire.",
  "desc2": "La période, les dates officielles et le niveau d’affluence guideront notre proposition."
};

const DEFAULT_PREPARER_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '36px 7%', border: '1px solid #e0e2de', borderRadius: '0px', width: '100%', height: '', gap: '48px' },
  title: { color: '#303637', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.3px', lineHeight: '1.28', margin: '0 0 20px', padding: '0px' },
  content: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%', maxWidth: '' },
  desc1: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 20px', padding: '0px' },
  desc2: { color: '#424a46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_REPERES = {
  "title": "Préparer votre découverte.",
  "desc": "Consultez nos conseils et échangez avec notre équipe pour préparer votre voyage.",
  "links": [
    {
      "label": "Conseils pratiques",
      "url": "/conseils-pratiques",
      "external": false
    },
    {
      "label": "Quand partir en Inde ?",
      "url": "/quand-partir-inde",
      "external": false
    },
    {
      "label": "Festivals en Inde",
      "url": "/inspirations",
      "external": false
    }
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
    "link": "/rajasthan",
    "image": "/jaipur-opt-960.webp",
    "alt": "De palais en villages",
    "eyebrow": "Rajasthan",
    "title": "De palais en villages",
    "desc": "Le Rajasthan emblématique, à votre rythme.",
    "linkText": "Découvrir ce voyage"
  },
  {
    "link": "/sources-gange",
    "image": "/varanasi-opt-960.webp",
    "alt": "Aux sources du Gange",
    "eyebrow": "Culture & spiritualité",
    "title": "Aux sources du Gange",
    "desc": "Rishikesh, Haridwar et Varanasi.",
    "linkText": "Découvrir ce voyage"
  }
];

const DEFAULT_REGARD = {
  topLinkText: "Retrouver les inspirations de la saison",
  topLinkUrl: "/inspirations#janvier",
  eyebrow: "LE REGARD INDEORA",
  title: "Choisir sa façon de célébrer.",
  desc: "Dans une ville, en petit comité ou avec une rencontre préparée : la même fête peut se vivre de plusieurs façons. Nous discutons de votre aisance avec les couleurs, l’eau et l’affluence avant de choisir le cadre.",
  asideEyebrow: "POUR BIEN LE VIVRE",
  asideDesc: "Prévoir une tenue que les couleurs peuvent marquer, protéger le matériel photographique et conserver la possibilité de rester à l’écart. Le programme privilégie un accompagnement et des temps de pause.",
  asideLinkText: "Imaginer mon voyage autour de cette fête",
  asideLinkUrl: "/creer-mon-voyage?envie=holi"
};

const DEFAULT_REGARD_THEME = {
  topSection: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '' },
  topLink: { color: '', fontSize: '', fontFamily: '', textDecoration: '' },
  section: { backgroundColor: '#ffffff', margin: '', padding: '', border: '', borderRadius: '', width: '' },
  mainDiv: { maxWidth: '', padding: '', margin: '' },
  eyebrow: { color: '', fontSize: '', letterSpacing: '', fontFamily: '', margin: '' },
  title: { color: '', fontSize: '', fontWeight: '', fontFamily: '', lineHeight: '', margin: '' },
  desc: { color: '', fontSize: '', lineHeight: '', fontFamily: '', margin: '' },
  aside: { backgroundColor: '#2d3334', color: '', padding: '', margin: '', borderRadius: '0px', border: '' },
  asideEyebrow: { color: '', fontSize: '', letterSpacing: '', fontFamily: '', margin: '' },
  asideDesc: { color: '', fontSize: '', lineHeight: '', fontFamily: '', margin: '' },
  asideLink: { color: '', fontSize: '', fontFamily: '', textDecoration: '' }
};

const DEFAULT_CTA = {
  eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
  title: "Et si nous en parlions ?",
  desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  buttonText: "Créons votre voyage",
  buttonLink: "/creer-mon-voyage?envie=Holi"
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

const DEFAULT_GUIDE_INTRO_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '80px 5vw 40px', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  container: { backgroundColor: 'transparent', margin: '0 auto', padding: '0px', width: '100%', maxWidth: '1200px' },
  eyebrow: { color: '#767676', backgroundColor: '', fontSize: '13px', fontWeight: '600', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: '1.6', margin: '0 0 24px', padding: '0px' },
  title: { color: '#242727', backgroundColor: '', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 24px', padding: '0px' },
  desc: { color: '#555d55', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.8', margin: '0 0 48px', padding: '0px' },
  factsContainer: { backgroundColor: 'transparent', margin: '0 0 48px', padding: '0px', border: '0px', borderRadius: '0px', width: '100%', gap: '40px' },
  factItem: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px' },
  factLabel: { color: '#767676', backgroundColor: '', fontSize: '13px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '0px' },
  factValue: { color: '#555d55', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '0px' }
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

function HoliAdminPage() {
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
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [savingHeroTheme, setSavingHeroTheme] = useState(false);
  const [postageData, setPostageData] = useState(DEFAULT_POSTAGE);
  const [postageTheme, setPostageTheme] = useState(DEFAULT_POSTAGE_THEME);
  const [savingPostageTheme, setSavingPostageTheme] = useState(false);
  const [guideIntroData, setGuideIntroData] = useState(DEFAULT_GUIDE_INTRO);
  const [savingGuideIntro, setSavingGuideIntro] = useState(false);
  const [guideIntroTheme, setGuideIntroTheme] = useState(DEFAULT_GUIDE_INTRO_THEME);
  const [savingGuideIntroTheme, setSavingGuideIntroTheme] = useState(false);
  const [navData, setNavData] = useState(DEFAULT_NAV);
  const [savingNav, setSavingNav] = useState(false);
  const [navTheme, setNavTheme] = useState(DEFAULT_NAV_THEME);
  const [savingNavTheme, setSavingNavTheme] = useState(false);
  const [articlesData, setArticlesData] = useState(DEFAULT_ARTICLES);
  const [savingArticles, setSavingArticles] = useState(false);
  const [articlesTheme, setArticlesTheme] = useState(DEFAULT_ARTICLES_THEME);
  const [savingArticlesTheme, setSavingArticlesTheme] = useState(false);
  const [voyageData, setVoyageData] = useState(DEFAULT_VOYAGE);
  const [savingVoyage, setSavingVoyage] = useState(false);
  const [voyageTheme, setVoyageTheme] = useState(DEFAULT_VOYAGE_THEME);
  const [savingVoyageTheme, setSavingVoyageTheme] = useState(false);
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
  const [regardData, setRegardData] = useState(DEFAULT_REGARD);
  const [savingRegard, setSavingRegard] = useState(false);
  const [regardTheme, setRegardTheme] = useState(DEFAULT_REGARD_THEME);
  const [savingRegardTheme, setSavingRegardTheme] = useState(false);
  const [ctaData, setCtaData] = useState(DEFAULT_CTA);
  const [ctaTheme, setCtaTheme] = useState(DEFAULT_CTA_THEME);
  const [savingCtaTheme, setSavingCtaTheme] = useState(false);
  const [whyData, setWhyData] = useState(DEFAULT_WHY);
  const [whyTheme, setWhyTheme] = useState(DEFAULT_WHY_THEME);
  const [savingWhyTheme, setSavingWhyTheme] = useState(false);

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
        fetch('/api/admin/holi/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/guide-intro').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/guide-intro-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/nav').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/nav-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/articles').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/articles-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/voyage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/voyage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/region').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/region-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/geographie').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/geographie-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/histoire').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/histoire-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/lieux').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/lieux-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/trips-header').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/trips-header-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/cards').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/cards-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/saveurs').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/saveurs-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/vie-locale').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/vie-locale-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/preparer').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/preparer-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/reperes').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/reperes-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/regard').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/regard-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/cta-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/holi/why-theme').then(r => r.json()).catch(() => null),
      ]);

      const [
        heroRes, heroThemeRes,
        postageRes, postageThemeRes,
        guideIntroRes, guideIntroThemeRes, navRes, navThemeRes,
        articlesRes, articlesThemeRes,
        voyageRes, voyageThemeRes,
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
        regardRes, regardThemeRes,
        ctaRes, ctaThemeRes,
        whyRes, whyThemeRes
      ] = results;

      if (heroRes?.success && heroRes.data) setHeroData({ ...DEFAULT_HERO, ...heroRes.data });
      if (heroThemeRes?.success && heroThemeRes.data) setHeroTheme({ ...DEFAULT_HERO_THEME, ...heroThemeRes.data });
      if (postageRes?.success && postageRes.data) setPostageData({ ...DEFAULT_POSTAGE, ...postageRes.data });
      if (postageThemeRes?.success && postageThemeRes.data) setPostageTheme({ ...DEFAULT_POSTAGE_THEME, ...postageThemeRes.data });
      if (guideIntroRes?.success && guideIntroRes.data) setGuideIntroData({ ...DEFAULT_GUIDE_INTRO, ...guideIntroRes.data });
      if (guideIntroThemeRes?.success && guideIntroThemeRes.data) setGuideIntroTheme({ ...DEFAULT_GUIDE_INTRO_THEME, ...guideIntroThemeRes.data });
      if (navRes?.success && navRes.data) setNavData(navRes.data);
      if (navThemeRes?.success && navThemeRes.data) setNavTheme({ ...DEFAULT_NAV_THEME, ...navThemeRes.data });
      if (articlesRes?.success && articlesRes.data) setArticlesData({ ...DEFAULT_ARTICLES, ...articlesRes.data });
      if (articlesThemeRes?.success && articlesThemeRes.data) setArticlesTheme({ ...DEFAULT_ARTICLES_THEME, ...articlesThemeRes.data });
      if (voyageRes?.success && voyageRes.data) setVoyageData({ ...DEFAULT_VOYAGE, ...voyageRes.data });
      if (voyageThemeRes?.success && voyageThemeRes.data) setVoyageTheme({ ...DEFAULT_VOYAGE_THEME, ...voyageThemeRes.data });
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
      if (regardRes?.success && regardRes.data) setRegardData({ ...DEFAULT_REGARD, ...regardRes.data });
      if (regardThemeRes?.success && regardThemeRes.data) setRegardTheme({ ...DEFAULT_REGARD_THEME, ...regardThemeRes.data });
      if (ctaRes?.success && ctaRes.data) setCtaData({ ...DEFAULT_CTA, ...ctaRes.data });
      if (ctaThemeRes?.success && ctaThemeRes.data) setCtaTheme({ ...DEFAULT_CTA_THEME, ...ctaThemeRes.data });
      if (whyRes?.success && whyRes.data) setWhyData({ ...DEFAULT_WHY, ...whyRes.data });
      if (whyThemeRes?.success && whyThemeRes.data) setWhyTheme({ ...DEFAULT_WHY_THEME, ...whyThemeRes.data });
    } catch (error) {
      console.error('Error fetching holi settings:', error);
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
      const res = await fetch('/api/admin/holi/hero-theme', {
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
      const res = await fetch('/api/admin/holi/hero-theme', {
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
      const res = await fetch('/api/admin/holi/postage-theme', {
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
      const res = await fetch('/api/admin/holi/postage-theme', {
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

  const handleGuideIntroThemeChange = (element, field, value) => {
    setGuideIntroTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleGuideIntroThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingGuideIntroTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/holi/guide-intro-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guideIntroTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Guide Intro Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingGuideIntroTheme(false);
    }
  };

  const handleGuideIntroThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la section Guide Intro ?')) return;
    setGuideIntroTheme(DEFAULT_GUIDE_INTRO_THEME);
    setSavingGuideIntroTheme(true);
    try {
      const res = await fetch('/api/admin/holi/guide-intro-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_GUIDE_INTRO_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Guide Intro Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingGuideIntroTheme(false);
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
      const res = await fetch('/api/admin/holi/nav-theme', {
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
      const res = await fetch('/api/admin/holi/nav-theme', {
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

  const handleArticlesThemeChange = (element, field, value) => {
    setArticlesTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleArticlesThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingArticlesTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/holi/articles-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(articlesTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Articles Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingArticlesTheme(false);
    }
  };

  const handleArticlesThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles des Articles ?')) return;
    setArticlesTheme(DEFAULT_ARTICLES_THEME);
    setSavingArticlesTheme(true);
    try {
      const res = await fetch('/api/admin/holi/articles-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_ARTICLES_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Articles Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingArticlesTheme(false);
    }
  };

  const handleVoyageThemeChange = (element, field, value) => {
    setVoyageTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleVoyageThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingVoyageTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/holi/voyage-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(voyageTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Voyage Theme enregistré avec succès !');
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingVoyageTheme(false);
    }
  };

  const handleVoyageThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la section Voyage ?')) return;
    setVoyageTheme(DEFAULT_VOYAGE_THEME);
    setSavingVoyageTheme(true);
    try {
      const res = await fetch('/api/admin/holi/voyage-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_VOYAGE_THEME)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Voyage Theme réinitialisé avec succès !');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingVoyageTheme(false);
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
      const res = await fetch('/api/admin/holi/region-theme', {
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
      const res = await fetch('/api/admin/holi/region-theme', {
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
      const res = await fetch('/api/admin/holi/geographie-theme', {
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
      const res = await fetch('/api/admin/holi/geographie-theme', {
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
      const res = await fetch('/api/admin/holi/histoire-theme', {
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
      const res = await fetch('/api/admin/holi/histoire-theme', {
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
      const res = await fetch('/api/admin/holi/lieux-theme', {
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
      const res = await fetch('/api/admin/holi/lieux-theme', {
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
      const res = await fetch('/api/admin/holi/trips-header-theme', {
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
      const res = await fetch('/api/admin/holi/trips-header-theme', {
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

  const handleRegardThemeChange = (element, field, value) => {
    setRegardTheme((prev) => ({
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
    'page_holi_hero': '/api/admin/holi/hero',
    'page_holi_theme_hero': '/api/admin/holi/hero-theme',
    'page_holi_postage': '/api/admin/holi/postage',
    'page_holi_theme_postage': '/api/admin/holi/postage-theme',
    'page_holi_guide_intro': '/api/admin/holi/guide-intro',
    'page_holi_nav': '/api/admin/holi/nav',
    'page_holi_theme_nav': '/api/admin/holi/nav-theme',
    'page_holi_articles': '/api/admin/holi/articles',
    'page_holi_theme_articles': '/api/admin/holi/articles-theme',
    'page_holi_voyage': '/api/admin/holi/voyage',
    'page_holi_theme_voyage': '/api/admin/holi/voyage-theme',
    'page_holi_region': '/api/admin/holi/region',
    'page_holi_theme_region': '/api/admin/holi/region-theme',
    'page_holi_geographie': '/api/admin/holi/geographie',
    'page_holi_theme_geographie': '/api/admin/holi/geographie-theme',
    'page_holi_histoire': '/api/admin/holi/histoire',
    'page_holi_theme_histoire': '/api/admin/holi/histoire-theme',
    'page_holi_lieux': '/api/admin/holi/lieux',
    'page_holi_theme_lieux': '/api/admin/holi/lieux-theme',
    'page_holi_trips_header': '/api/admin/holi/trips-header',
    'page_holi_theme_trips_header': '/api/admin/holi/trips-header-theme',
    'page_holi_cards': '/api/admin/holi/cards',
    'page_holi_theme_cards': '/api/admin/holi/cards-theme',
    'page_holi_saveurs': '/api/admin/holi/saveurs',
    'page_holi_theme_saveurs': '/api/admin/holi/saveurs-theme',
    'page_holi_vie_locale': '/api/admin/holi/vie-locale',
    'page_holi_theme_vie_locale': '/api/admin/holi/vie-locale-theme',
    'page_holi_preparer': '/api/admin/holi/preparer',
    'page_holi_theme_preparer': '/api/admin/holi/preparer-theme',
    'page_holi_reperes': '/api/admin/holi/reperes',
    'page_holi_theme_reperes': '/api/admin/holi/reperes-theme',
    'page_holi_regard': '/api/admin/holi/regard',
    'page_holi_theme_regard': '/api/admin/holi/regard-theme',
    'page_holi_cta': '/api/admin/holi/cta',
    'page_holi_theme_cta': '/api/admin/holi/cta-theme',
    'page_holi_why': '/api/admin/holi/why',
    'page_holi_theme_why': '/api/admin/holi/why-theme',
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
            <Link href="/admin/inspirations" className="hover:text-blue-600 transition">Inspirations</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Holi</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Holi — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les voyages présentés et les textes de la page /holi.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/holi"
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
            href="/admin/inspirations"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-lg transition shadow-sm"
          >
            ← Retour à Inspirations
          </Link>
        </div>
      </div>

      {saveSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm flex items-center gap-2">
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/holi</code> !
        </div>
      )}

      {/* 1. Hero Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">1. Hero Section (Haut de page)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_hero', heroData, setSavingHero); }} className="space-y-4">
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
              <div className="flex flex-wrap items-center gap-4 p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Choose PC</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setHeroData({ ...heroData, image: url }))}
                    className="w-full px-3 py-1.5 border rounded-lg focus:outline-none bg-white text-sm"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setHeroData(prev => ({ ...prev, image: url })))}
                    className="px-4 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-lg font-medium text-xs transition flex items-center gap-1.5 shadow-sm"
                  >
                    <span>🖼️</span> Choose Gallery
                  </button>
                </div>
              </div>
              {heroData.image && (
                <div className="mt-2">
                  <input
                    type="text"
                    value={heroData.image}
                    onChange={(e) => setHeroData({ ...heroData, image: e.target.value })}
                    className="w-full px-3 py-1.5 border rounded-lg text-xs bg-gray-50 mb-2"
                  />
                  <img src={heroData.image} alt="Hero" className="h-28 object-cover rounded shadow-sm" />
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
              onClick={() => resetSection('page_holi_hero', DEFAULT_HERO, setHeroData, setSavingHero)}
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
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_postage', postageData, setSavingPostage); }} className="space-y-4">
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
              onClick={() => resetSection('page_holi_postage', DEFAULT_POSTAGE, setPostageData, setSavingPostage)}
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

      
      {/* Guide Intro Section (Comprendre avant de partir) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-guide-intro">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Comprendre avant de partir (Guide Intro & Repères)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_guide_intro', guideIntroData, setSavingGuideIntro); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Surtitre (Eyebrow)</label>
              <input
                type="text"
                value={guideIntroData.eyebrow}
                onChange={(e) => setGuideIntroData({ ...guideIntroData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Titre (Title)</label>
              <input
                type="text"
                value={guideIntroData.title}
                onChange={(e) => setGuideIntroData({ ...guideIntroData, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Description</label>
            <textarea
              value={guideIntroData.desc}
              onChange={(e) => setGuideIntroData({ ...guideIntroData, desc: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              rows="3"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-3 bg-gray-50 rounded-lg border">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Point 1 : Titre / Label</label>
              <input
                type="text"
                value={guideIntroData.fact1_label}
                onChange={(e) => setGuideIntroData({ ...guideIntroData, fact1_label: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm mb-2"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1">Point 1 : Valeur</label>
              <input
                type="text"
                value={guideIntroData.fact1_value}
                onChange={(e) => setGuideIntroData({ ...guideIntroData, fact1_value: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm"
              />
            </div>

            <div className="p-3 bg-gray-50 rounded-lg border">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Point 2 : Titre / Label</label>
              <input
                type="text"
                value={guideIntroData.fact2_label}
                onChange={(e) => setGuideIntroData({ ...guideIntroData, fact2_label: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm mb-2"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1">Point 2 : Valeur</label>
              <input
                type="text"
                value={guideIntroData.fact2_value}
                onChange={(e) => setGuideIntroData({ ...guideIntroData, fact2_value: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm"
              />
            </div>

            <div className="p-3 bg-gray-50 rounded-lg border">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Point 3 : Titre / Label</label>
              <input
                type="text"
                value={guideIntroData.fact3_label}
                onChange={(e) => setGuideIntroData({ ...guideIntroData, fact3_label: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm mb-2"
              />
              <label className="block text-xs font-semibold text-gray-600 mb-1">Point 3 : Valeur</label>
              <input
                type="text"
                value={guideIntroData.fact3_value}
                onChange={(e) => setGuideIntroData({ ...guideIntroData, fact3_value: e.target.value })}
                className="w-full px-3 py-1.5 border rounded text-sm"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingGuideIntro}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingGuideIntro ? 'Enregistrement...' : 'Enregistrer Guide Intro'}
            </button>
            <button
              type="button"
              disabled={savingGuideIntro}
              onClick={() => resetSection('page_holi_guide_intro', DEFAULT_GUIDE_INTRO, setGuideIntroData, setSavingGuideIntro)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Guide Intro Theme & Styling */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="mb-4">
            <h4 className="font-semibold text-gray-800">Comprendre avant de partir Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles (couleurs, polices, espacements) de la section Comprendre avant de partir.</p>
          </div>

          <form onSubmit={handleGuideIntroThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_GUIDE_INTRO_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Guide Intro Section Wrapper (Bloc conteneur complet)',
                  container: 'Guide Intro Container (Largeur maximale et centrage)',
                  eyebrow: 'Guide Intro Eyebrow (Surtitre)',
                  title: 'Guide Intro Title (Titre)',
                  desc: 'Guide Intro Description (Texte descriptif)',
                  factsContainer: 'Facts Container (Grille des 3 repères)',
                  factItem: 'Fact Item (Bloc d’un repère)',
                  factLabel: 'Fact Label (Titre du repère)',
                  factValue: 'Fact Value (Valeur du repère)'
                }[element] || element}
                value={{ ...DEFAULT_GUIDE_INTRO_THEME[element], ...(guideIntroTheme[element] || {}) }}
                onChange={(field, value) => handleGuideIntroThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingGuideIntroTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingGuideIntroTheme ? 'Enregistrement...' : 'Enregistrer Guide Intro Theme'}
              </button>
              <button
                type="button"
                disabled={savingGuideIntroTheme}
                onClick={handleGuideIntroThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Guide Intro Theme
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
            <p className="text-sm text-gray-500">Gérez les liens de navigation du sommaire DANS CETTE PAGE (Origines, Quand, Traditions, Importance, Saveurs, etc.).</p>
          </div>
          <button
            type="button"
            onClick={() => setNavData([...navData, { label: 'Nouveau lien', url: '#' }])}
            className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition"
          >
            + Ajouter un lien
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_nav', navData, setSavingNav); }} className="space-y-4">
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
              onClick={() => resetSection('page_holi_nav', DEFAULT_NAV, setNavData, setSavingNav)}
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

      {/* 3b. Articles de destination (Origines, Quand, Traditions, etc.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-articles">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">4. Articles & Récits de Holi (Contenu éditorial principal)</h3>
            <p className="text-sm text-gray-500">Modifiez le contenu textuel de chaque article (Origines, Quand la fête a-t-elle lieu ?, Ce que l&apos;on peut voir, Pourquoi cette fête compte, etc.).</p>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_articles', articlesData, setSavingArticles); }} className="space-y-6">
          {/* Article 1: Origines */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #1 — Origines (#origines)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.origines?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, origines: { ...articlesData.origines, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                <input
                  type="text"
                  value={articlesData.origines?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, origines: { ...articlesData.origines, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Paragraphe 1</label>
                <textarea
                  value={articlesData.origines?.desc1 || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, origines: { ...articlesData.origines, desc1: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Paragraphe 2</label>
                <textarea
                  value={articlesData.origines?.desc2 || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, origines: { ...articlesData.origines, desc2: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 2: Quand */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #2 — Quand la fête a-t-elle lieu ? (#quand)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.quand?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, quand: { ...articlesData.quand, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                <input
                  type="text"
                  value={articlesData.quand?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, quand: { ...articlesData.quand, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea
                  value={articlesData.quand?.desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, quand: { ...articlesData.quand, desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 3: Traditions */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #3 — Ce que l&apos;on peut voir et comprendre (#traditions)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.traditions?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, traditions: { ...articlesData.traditions, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                <input
                  type="text"
                  value={articlesData.traditions?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, traditions: { ...articlesData.traditions, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Image URL / Upload</label>
                <div className="flex flex-wrap items-center gap-3 p-2 bg-blue-50/50 rounded-lg border border-blue-100 mb-2">
                  <div className="flex-1 min-w-[180px]">
                    <span className="block text-[11px] font-medium text-gray-600 mb-1">Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setArticlesData({ ...articlesData, traditions: { ...articlesData.traditions, image: url } }))}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                    />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setArticlesData(prev => ({ ...prev, traditions: { ...prev.traditions, image: url } })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded font-medium text-xs transition flex items-center gap-1 shadow-sm mt-3"
                    >
                      <span>🖼️</span> Choose Gallery
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={articlesData.traditions?.image || ''}
                  placeholder="/chemin/image.jpg ou https://..."
                  onChange={(e) => setArticlesData({ ...articlesData, traditions: { ...articlesData.traditions, image: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
                {articlesData.traditions?.image && (
                  <div className="mt-2">
                    <img
                      src={articlesData.traditions.image}
                      alt={articlesData.traditions?.imageAlt || 'Article #3 preview'}
                      className="h-20 w-32 object-cover rounded border border-gray-200 shadow-sm"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Image Alt</label>
                <input
                  type="text"
                  value={articlesData.traditions?.imageAlt || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, traditions: { ...articlesData.traditions, imageAlt: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Légende (Caption)</label>
                <input
                  type="text"
                  value={articlesData.traditions?.captionText || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, traditions: { ...articlesData.traditions, captionText: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Auteur</label>
                <input
                  type="text"
                  value={articlesData.traditions?.authorName || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, traditions: { ...articlesData.traditions, authorName: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea
                  value={articlesData.traditions?.desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, traditions: { ...articlesData.traditions, desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 4: Importance */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #4 — Pourquoi cette fête compte (#importance)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.importance?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, importance: { ...articlesData.importance, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                <input
                  type="text"
                  value={articlesData.importance?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, importance: { ...articlesData.importance, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea
                  value={articlesData.importance?.desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, importance: { ...articlesData.importance, desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 5: Saveurs */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #5 — Les saveurs et les moments de partage (#saveurs)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.saveurs?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, saveurs: { ...articlesData.saveurs, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                <input
                  type="text"
                  value={articlesData.saveurs?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, saveurs: { ...articlesData.saveurs, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea
                  value={articlesData.saveurs?.desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, saveurs: { ...articlesData.saveurs, desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 6: Déroulement */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #6 — Les deux temps de Holi (#le-deroulement)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.deroulement?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, deroulement: { ...articlesData.deroulement, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre principal</label>
                <input
                  type="text"
                  value={articlesData.deroulement?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, deroulement: { ...articlesData.deroulement, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 1 : Titre</label>
                <input
                  type="text"
                  value={articlesData.deroulement?.sub1_title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, deroulement: { ...articlesData.deroulement, sub1_title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 1 : Texte</label>
                <textarea
                  value={articlesData.deroulement?.sub1_desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, deroulement: { ...articlesData.deroulement, sub1_desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 2 : Titre</label>
                <input
                  type="text"
                  value={articlesData.deroulement?.sub2_title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, deroulement: { ...articlesData.deroulement, sub2_title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 2 : Texte</label>
                <textarea
                  value={articlesData.deroulement?.sub2_desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, deroulement: { ...articlesData.deroulement, sub2_desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 3 : Titre</label>
                <input
                  type="text"
                  value={articlesData.deroulement?.sub3_title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, deroulement: { ...articlesData.deroulement, sub3_title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 3 : Texte</label>
                <textarea
                  value={articlesData.deroulement?.sub3_desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, deroulement: { ...articlesData.deroulement, sub3_desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 7: Lieux */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #7 — Une fête, plusieurs régions (#les-lieux)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.lieux?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, lieux: { ...articlesData.lieux, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre principal</label>
                <input
                  type="text"
                  value={articlesData.lieux?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, lieux: { ...articlesData.lieux, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 1 : Titre</label>
                <input
                  type="text"
                  value={articlesData.lieux?.sub1_title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, lieux: { ...articlesData.lieux, sub1_title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 1 : Texte</label>
                <textarea
                  value={articlesData.lieux?.sub1_desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, lieux: { ...articlesData.lieux, sub1_desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 2 : Titre</label>
                <input
                  type="text"
                  value={articlesData.lieux?.sub2_title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, lieux: { ...articlesData.lieux, sub2_title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 2 : Texte</label>
                <textarea
                  value={articlesData.lieux?.sub2_desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, lieux: { ...articlesData.lieux, sub2_desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 8: Repères */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #8 — Les mots et les questions de la fête (#reperes-pratiques)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.reperes?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, reperes: { ...articlesData.reperes, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre principal</label>
                <input
                  type="text"
                  value={articlesData.reperes?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, reperes: { ...articlesData.reperes, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 1 : Titre</label>
                <input
                  type="text"
                  value={articlesData.reperes?.sub1_title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, reperes: { ...articlesData.reperes, sub1_title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 1 : Texte</label>
                <textarea
                  value={articlesData.reperes?.sub1_desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, reperes: { ...articlesData.reperes, sub1_desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 2 : Titre</label>
                <input
                  type="text"
                  value={articlesData.reperes?.sub2_title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, reperes: { ...articlesData.reperes, sub2_title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Sous-section 2 : Texte</label>
                <textarea
                  value={articlesData.reperes?.sub2_desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, reperes: { ...articlesData.reperes, sub2_desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 9: Visite */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #9 — Vivre la fête à votre rythme (#votre-visite)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.visite?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, visite: { ...articlesData.visite, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                <input
                  type="text"
                  value={articlesData.visite?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, visite: { ...articlesData.visite, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Paragraphe 1</label>
                <textarea
                  value={articlesData.visite?.desc1 || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, visite: { ...articlesData.visite, desc1: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Paragraphe 2</label>
                <textarea
                  value={articlesData.visite?.desc2 || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, visite: { ...articlesData.visite, desc2: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 10: Sources */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #10 — Sources officielles (#sources-officielles)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Eyebrow</label>
                <input
                  type="text"
                  value={articlesData.sources?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, sources: { ...articlesData.sources, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                <input
                  type="text"
                  value={articlesData.sources?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, sources: { ...articlesData.sources, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                <textarea
                  value={articlesData.sources?.desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, sources: { ...articlesData.sources, desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Lien 1 : Libellé</label>
                <input
                  type="text"
                  value={articlesData.sources?.link1_label || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, sources: { ...articlesData.sources, link1_label: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Lien 1 : URL</label>
                <input
                  type="text"
                  value={articlesData.sources?.link1_url || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, sources: { ...articlesData.sources, link1_url: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Lien 2 : Libellé</label>
                <input
                  type="text"
                  value={articlesData.sources?.link2_label || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, sources: { ...articlesData.sources, link2_label: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white mb-2"
                />
                <label className="block text-xs font-semibold text-gray-600 mb-1">Lien 2 : URL</label>
                <input
                  type="text"
                  value={articlesData.sources?.link2_url || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, sources: { ...articlesData.sources, link2_url: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingArticles}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingArticles ? 'Enregistrement...' : 'Enregistrer les Articles'}
            </button>
            <button
              type="button"
              disabled={savingArticles}
              onClick={() => resetSection('page_holi_articles', DEFAULT_ARTICLES, setArticlesData, setSavingArticles)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Articles Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Articles Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez le style de la section des articles (couleurs, polices, tailles, espacements). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleArticlesThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_ARTICLES_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Section Wrapper (Conteneur principal de la liste des articles)',
                  container: 'Container (Largeur maximale et centrage)',
                  article: 'Article Wrapper (Bloc d’un article individuel)',
                  eyebrow: 'Article Eyebrow (Surtitre)',
                  title: 'Article Title (Titre H2)',
                  subtitle: 'Article Subtitle (Sous-titre H3 / hc-subtitle)',
                  desc: 'Article Description / Paragraphe',
                  divider: 'Divider Line (Ligne de séparation entre articles)',
                  figure: 'Figure Wrapper (Conteneur image)',
                  image: 'Article Image (Image intégrée)',
                  caption: 'Image Caption (Légende sous image)',
                  linksList: 'Official Links List (Liste des liens utiles)',
                  link: 'Official Link Item (Lien individuel)'
                }[element] || element}
                value={{ ...DEFAULT_ARTICLES_THEME[element], ...(articlesTheme[element] || {}) }}
                onChange={(field, value) => handleArticlesThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingArticlesTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingArticlesTheme ? 'Enregistrement...' : 'Enregistrer Articles Theme'}
              </button>
              <button
                type="button"
                disabled={savingArticlesTheme}
                onClick={handleArticlesThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Articles Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Section Voyage : Un voyage, pas seulement un événement */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-voyage">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Voyage : Un voyage, pas seulement un événement</h3>
        <p className="text-sm text-gray-500 mb-6">Personnalisez le texte et le design du bloc introductif "Un voyage, pas seulement un événement".</p>
        
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_voyage', voyageData, setSavingVoyage); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Titre principal (Titre gauche)</label>
            <textarea
              rows={3}
              value={voyageData.title || ''}
              onChange={(e) => setVoyageData({ ...voyageData, title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-serif text-lg"
              placeholder="Un voyage,&#10;pas seulement&#10;un événement."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Paragraphe 1 (Contenu droite)</label>
            <textarea
              rows={3}
              value={voyageData.desc1 || ''}
              onChange={(e) => setVoyageData({ ...voyageData, desc1: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Une fête peut devenir le fil conducteur de votre circuit en Inde..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Paragraphe 2 (Contenu droite)</label>
            <textarea
              rows={3}
              value={voyageData.desc2 || ''}
              onChange={(e) => setVoyageData({ ...voyageData, desc2: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              placeholder="Les périodes indiquées sont des repères saisonniers..."
            />
          </div>

          <div className="flex gap-4 pt-2">
            <button
              type="submit"
              disabled={savingVoyage}
              className="px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingVoyage ? 'Enregistrement...' : 'Enregistrer la Section Voyage'}
            </button>
            <button
              type="button"
              disabled={savingVoyage}
              onClick={() => resetSection('page_holi_voyage', DEFAULT_VOYAGE, setVoyageData, setSavingVoyage)}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Voyage Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Voyage Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez le style de la section voyage (couleurs, polices, tailles, espacements). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleVoyageThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_VOYAGE_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Section Wrapper (Conteneur principal de la section voyage)',
                  container: 'Container (Grille 2 colonnes / disposition)',
                  title: 'Titre principal gauche (Un voyage, pas seulement...)',
                  content: 'Conteneur du texte droit',
                  desc: 'Paragraphes de description (desc1 & desc2)'
                }[element] || element}
                value={{ ...DEFAULT_VOYAGE_THEME[element], ...(voyageTheme[element] || {}) }}
                onChange={(field, value) => handleVoyageThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingVoyageTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingVoyageTheme ? 'Enregistrement...' : 'Enregistrer Voyage Theme'}
              </button>
              <button
                type="button"
                disabled={savingVoyageTheme}
                onClick={handleVoyageThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Voyage Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Section Le Regard Indeora : Choisir sa façon de célébrer */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-regard">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Section Le Regard Indeora : Choisir sa façon de célébrer</h3>
        <p className="text-sm text-gray-500 mb-6">Personnalisez le texte et le design du bloc « Retrouver les inspirations de la saison » et « Choisir sa façon de célébrer ».</p>

        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_regard', regardData, setSavingRegard); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Lien supérieur - Texte</label>
              <input
                type="text"
                value={regardData.topLinkText}
                onChange={(e) => setRegardData({ ...regardData, topLinkText: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Lien supérieur - URL</label>
              <input
                type="text"
                value={regardData.topLinkUrl}
                onChange={(e) => setRegardData({ ...regardData, topLinkUrl: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Eyebrow (Gauche)</label>
              <input
                type="text"
                value={regardData.eyebrow}
                onChange={(e) => setRegardData({ ...regardData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Titre (Gauche)</label>
              <input
                type="text"
                value={regardData.title}
                onChange={(e) => setRegardData({ ...regardData, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">Description (Gauche)</label>
              <textarea
                value={regardData.desc}
                onChange={(e) => setRegardData({ ...regardData, desc: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                rows="3"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Bloc Droit (Noir) - Eyebrow</label>
              <input
                type="text"
                value={regardData.asideEyebrow}
                onChange={(e) => setRegardData({ ...regardData, asideEyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Bloc Droit (Noir) - Lien Texte</label>
              <input
                type="text"
                value={regardData.asideLinkText}
                onChange={(e) => setRegardData({ ...regardData, asideLinkText: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">Bloc Droit (Noir) - Description</label>
              <textarea
                value={regardData.asideDesc}
                onChange={(e) => setRegardData({ ...regardData, asideDesc: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                rows="3"
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">Bloc Droit (Noir) - Lien URL</label>
              <input
                type="text"
                value={regardData.asideLinkUrl}
                onChange={(e) => setRegardData({ ...regardData, asideLinkUrl: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={savingRegard}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm"
            >
              {savingRegard ? 'Enregistrement...' : 'Enregistrer Le Regard'}
            </button>
            <button
              type="button"
              disabled={savingRegard}
              onClick={() => resetSection('page_holi_regard', DEFAULT_REGARD, setRegardData, setSavingRegard)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Le Regard Theme & Styling */}
        <div className="border-t pt-6 mt-6 space-y-6">
          <div>
            <h4 className="font-semibold text-gray-800">Le Regard Indeora Theme & Styling</h4>
            <p className="text-sm text-gray-500">Personnalisez les styles de la section (couleurs, polices, tailles, espacements). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>
          {Object.keys(DEFAULT_REGARD_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                topSection: 'Section Lien Supérieur (Conteneur)',
                topLink: 'Lien Supérieur (Retrouver les inspirations...)',
                section: 'Section Principale (Conteneur complet lecture-3)',
                mainDiv: 'Bloc Gauche Texte',
                eyebrow: 'Surtitre Gauche (LE REGARD INDEORA)',
                title: 'Titre Gauche (Choisir sa façon...)',
                desc: 'Description Gauche',
                aside: 'Bloc Droit Noir (Aside Box)',
                asideEyebrow: 'Surtitre Bloc Noir (POUR BIEN LE VIVRE)',
                asideDesc: 'Description Bloc Noir',
                asideLink: 'Lien Bloc Noir (Imaginer mon voyage...)'
              }[element] || element}
              value={{ ...DEFAULT_REGARD_THEME[element], ...(regardTheme[element] || {}) }}
              onChange={(field, value) => handleRegardThemeChange(element, field, value)}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingRegardTheme}
              onClick={() => saveSection('page_holi_theme_regard', regardTheme, setSavingRegardTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingRegardTheme ? 'Enregistrement...' : 'Enregistrer Le Regard Theme'}
            </button>
            <button
              type="button"
              disabled={savingRegardTheme}
              onClick={() => resetSection('page_holi_theme_regard', DEFAULT_REGARD_THEME, setRegardTheme, setSavingRegardTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Le Regard Theme
            </button>
          </div>
        </div>
      </div>

      {/* 14. Section Appel à l’Action (CTA) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-cta">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">14. Section Appel à l’Action (CTA)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_cta', ctaData, setSavingCta); }} className="space-y-4">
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
              onClick={() => resetSection('page_holi_cta', DEFAULT_CTA, setCtaData, setSavingCta)}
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
              onClick={() => saveSection('page_holi_theme_cta', ctaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingCtaTheme ? 'Enregistrement...' : 'Enregistrer CTA Theme'}
            </button>
            <button
              type="button"
              disabled={savingCtaTheme}
              onClick={() => resetSection('page_holi_theme_cta', DEFAULT_CTA_THEME, setCtaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser CTA Theme
            </button>
          </div>
        </div>
      </div>

      {/* 15. Section Pourquoi voyager avec Indeora */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-why">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">15. Section Pourquoi voyager avec Indeora (L’attention Indeora)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_holi_why', whyData, setSavingWhy); }} className="space-y-4">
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
              onClick={() => resetSection('page_holi_why', DEFAULT_WHY, setWhyData, setSavingWhy)}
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
              onClick={() => saveSection('page_holi_theme_why', whyTheme, setSavingWhyTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingWhyTheme ? 'Enregistrement...' : 'Enregistrer Why Theme'}
            </button>
            <button
              type="button"
              disabled={savingWhyTheme}
              onClick={() => resetSection('page_holi_theme_why', DEFAULT_WHY_THEME, setWhyTheme, setSavingWhyTheme)}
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

export default HoliAdminPage;


