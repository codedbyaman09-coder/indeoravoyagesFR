'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  breadcrumbHome: "Accueil",
  breadcrumbDestinations: "Destinations",
  breadcrumbText: "Vallée du Gange & Bengale",
  image: "/varanasi-opt-1600.webp",
  imageAlt: "Suivre le courant. Écouter une ville.",
  eyebrow: "DESTINATION · Rishikesh · Varanasi · Bengale",
  title: "Suivre le courant.\nÉcouter une ville.",
  desc: "Le Gange traverse des paysages et des traditions vivantes. Nous proposons de les découvrir sans transformer les lieux de pratique en spectacles."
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
  title: "Le Gange, un fleuve et plusieurs mondes.",
  image: "/rishikesh-source-opt-1200.webp",
  imageAlt: "Le yoga au bord du Gange, à Rishikesh.",
  caption: "Le yoga au bord du Gange, à Rishikesh.",
  desc1: "Le Gange relie montagnes, plaines agricoles et grandes villes. Pour de nombreux hindous, il est aussi une présence sacrée, associée aux pèlerinages et aux rites. Mais sa vallée ne se réduit pas à la spiritualité : elle raconte les échanges commerciaux, les arts, la cuisine, l’agriculture et la vie de millions de personnes.",
  desc2: "Nos deux idées de voyage proposent des regards différents. Rishikesh et Haridwar permettent d’approcher les premières grandes villes du fleuve au pied de l’Himalaya. Varanasi offre une immersion dans une cité religieuse et artisanale ; Patna et Kolkata prolongent la découverte vers l’est. On peut apprécier ce voyage sans pratique religieuse, avec curiosité et respect pour les usages des lieux."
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
  title: "D’où vient le Gange et où va-t-il ?",
  image: "",
  imageAlt: "",
  caption: "",
  creditText: "",
  creditLink: "",
  desc1: "La Bhagirathi prend naissance dans le secteur du glacier de Gangotri. À Devprayag, elle rejoint l’Alaknanda : le fleuve porte alors le nom de Ganga. Son cours est généralement donné à environ 2 525 km jusqu’au golfe du Bengale. Ses nombreux affluents et les différentes branches du delta composent un système beaucoup plus vaste que le seul parcours touristique.",
  desc2: "Il traverse notamment l’Uttarakhand, l’Uttar Pradesh, le Bihar et le Bengale occidental, avec une portion qui borde le Jharkhand. Ce n’est donc pas un État unique, et lui attribuer une superficie d’État n’aurait pas de sens. Rishikesh et Haridwar sont en Uttarakhand ; Varanasi en Uttar Pradesh ; Patna au Bihar ; Kolkata au Bengale occidental.",
  desc3: "Kolkata se trouve sur le Hooghly, une branche du système du Gange. Plus à l’est, le cours principal poursuit son chemin vers le Bangladesh, où il est appelé Padma. Entre Rishikesh et Kolkata, les distances sont considérables. Train, avion et route peuvent se combiner : « suivre le Gange » ne signifie pas naviguer sans interruption de ville en ville."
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
  title: "Une histoire de savoirs, de villes et de croyances.",
  image: "/varanasi-opt-1600.webp",
  imageAlt: "Les ghats de Varanasi, entre histoire et vie quotidienne.",
  caption: "Les ghats de Varanasi, entre histoire et vie quotidienne.",
  creditText: "",
  creditLink: "",
  desc1: "Les plaines du Gange ont favorisé agriculture, échanges et développement de grands centres politiques. Le Magadha, dans l’actuel Bihar et les régions voisines, occupe une place importante dans l’histoire des royaumes et empires anciens. Pataliputra, dont Patna est l’héritière, a notamment été une capitale des Maurya puis des Gupta.",
  desc2: "Varanasi, également appelée Bénarès ou Kashi, est une ancienne cité de pèlerinage liée à Shiva et un centre de savoirs et d’arts. À proximité, Sarnath est associé au premier enseignement du Bouddha après son éveil. Ces traditions coexistent avec des histoires musulmanes, sikhes et d’autres communautés : les rives du fleuve sont culturellement diverses.",
  desc3: "À l’époque coloniale, Calcutta devient un centre politique et commercial majeur, puis un foyer de vie intellectuelle et artistique bengalie. Son patrimoine porte à la fois cette période et les transformations de l’Inde moderne. Comprendre le voyage demande de passer des monuments aux habitants : musiciens, tisserands, étudiants, commerçants et artistes continuent d’écrire l’histoire des villes."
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
  title: "Les étapes et ce qu’elles permettent de découvrir.",
  image: "/destination-kolkata-1200.webp",
  imageAlt: "Kolkata : découvrir une autre histoire du Bengale.",
  caption: "Kolkata : découvrir une autre histoire du Bengale.",
  city1_title: "Rishikesh : yoga, rives et pied de l’Himalaya.",
  city1_desc: "Ashrams, promenades et cérémonies du soir côtoient une ville animée. Une séance de yoga avec un enseignant choisi peut convenir aux débutants, sans transformer quelques heures de découverte en retraite. Le site lié au séjour des Beatles raconte une autre période de son histoire. Les activités sur le fleuve dépendent de la saison et des opérateurs autorisés.",
  city2_title: "Haridwar : une ville de pèlerinage à comprendre.",
  city2_desc: "Les ghats, notamment Har Ki Pauri, accueillent bains rituels et cérémonies. La visite gagne à être accompagnée pour comprendre les gestes et savoir où se placer. Marchés, offrandes et petites échoppes complètent la découverte. Les grandes fêtes peuvent attirer beaucoup de monde : dates, circulation et confort sont à anticiper plutôt qu’à découvrir le jour de l’arrivée.",
  city3_title: "Varanasi : marcher, observer et écouter.",
  city3_desc: "Les ghats se découvrent à pied et, lorsque les conditions le permettent, en bateau au début du jour. Les ruelles, le temple Kashi Vishwanath selon ses conditions d’accès et les marchés donnent plusieurs lectures de la cité. L’aarti du soir est un rite religieux très fréquenté. Il est préférable d’alterner cette intensité avec des moments calmes, un atelier ou une rencontre musicale.",
  city4_title: "Sarnath : une autre relation au silence.",
  city4_desc: "À quelques kilomètres de Varanasi, Sarnath présente vestiges, stupas et lieux de pratique bouddhique. Le musée archéologique, lorsqu’il est ouvert, donne des repères sur les sculptures et les périodes. Une visite explique le contexte du premier enseignement du Bouddha et l’évolution du site. Sarnath complète Varanasi ; ce n’est pas un simple arrêt photographique.",
  city5_title: "Patna, Nalanda et le Bihar : retrouver les centres de savoir.",
  city5_desc: "Patna permet d’approcher l’histoire de Pataliputra, ses musées et le patrimoine sikh de Takht Sri Patna Sahib. Nalanda et Rajgir peuvent constituer des excursions ou des étapes complémentaires, avec des temps de route à prévoir. Bodhgaya se situe aussi au Bihar, mais n’est pas sur le Gange : son intérêt bouddhique justifie un détour spécifique, pas une confusion géographique.",
  city6_title: "Kolkata : architecture, littérature et ateliers.",
  city6_desc: "Le Victoria Memorial, les quartiers anciens, le marché aux fleurs et les rues autour de College Street offrent des regards différents sur la ville. À Kumartuli, les ateliers de statues se visitent avec tact et en respectant le travail en cours. Durga Puja peut transformer la ville en période de fête ; les dates et les conditions d’un séjour se préparent longtemps à l’avance.",
  city7_title: "Le Bengale au-delà de Kolkata.",
  city7_desc: "Chandannagar permet de découvrir un héritage français sur le Hooghly ; Serampore conserve d’autres traces européennes. Les Sundarbans proposent un milieu de mangrove et une approche naturaliste distincte, avec une organisation dédiée et sans promesse d’observer un tigre. Ces extensions ne se ressemblent pas : l’histoire des villes, les villages et la nature demandent des choix et du temps.",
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
  title: "Des goûts qui changent avec le fleuve.",
  image: "/meal-gange-spiritualite-1200.webp",
  imageAlt: "Khasta kachori et aloo sabzi, une spécialité végétarienne de l’Uttar Pradesh.",
  caption: "Khasta kachori et aloo sabzi, une spécialité végétarienne de l’Uttar Pradesh.",
  creditText: "Photo : Shobhit Dwivedi · CC BY-SA 4.0 · format WebP",
  creditLink: "https://commons.wikimedia.org/wiki/File:Aloo_ki_sabji_with_Kachori.JPG",
  desc1: "À Rishikesh et dans les secteurs de pèlerinage, la cuisine végétarienne tient une place importante : thalis, lentilles, pains et petites préparations sucrées donnent des premiers repères. À Varanasi, les kachoris, le sabzi, les douceurs et certaines préparations saisonnières racontent une culture culinaire urbaine. Un parcours de dégustation choisi avec soin est plus utile qu’une succession d’échoppes.",
  desc2: "Au Bihar, le litti chokha associe boules de pâte farcies et légumes préparés. Au Bengale, poissons, riz, moutarde et douceurs offrent d’autres saveurs ; le mishti doi et les pâtisseries au lait sont des découvertes possibles. Les tables végétariennes restent accessibles. Nous tenons compte des allergies et sélectionnons des lieux adaptés : l’envie de goûter n’impose ni piment fort ni alimentation inhabituelle à chaque repas."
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
  title: "Approcher les rites et la vie des quartiers.",
  image1: "/culture-gange-spiritualite-1200.webp",
  image1Alt: "Un artisan de Kumartuli prépare les statues de Durga à Kolkata.",
  caption1: "Un artisan de Kumartuli prépare les statues de Durga à Kolkata.",
  creditText1: "Photo : Mike Prince · CC BY 2.0 · format WebP",
  creditLink1: "https://commons.wikimedia.org/wiki/File:Durga_Idols_at_Kumartuli_(16372138401).jpg",
  image2: "",
  image2Alt: "",
  caption2: "",
  desc1: "Varanasi est connue pour ses soieries et ses traditions musicales. Une visite d’atelier aide à comprendre les techniques, les temps de fabrication et les conditions du travail. À Kolkata, littérature, cafés, ateliers et quartiers commerçants permettent de voir une ville actuelle autant qu’un patrimoine colonial. Les rencontres sont choisies en fonction de vos intérêts et de l’accord de ceux qui accueillent.",
  desc2: "Sur les ghats, certains gestes relèvent de la prière, d’autres du deuil ou de la vie quotidienne. Les crémations ne sont pas un spectacle ; ne photographiez pas les personnes endeuillées ni les rites funéraires. Demandez l’autorisation pour les portraits et suivez les règles des temples. Notre rôle est de donner des clés de compréhension sans vous imposer une croyance ou mettre en scène l’intimité des habitants."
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
  title: "Composer un voyage cohérent.",
  desc1: "Octobre à mars est souvent adapté aux villes des plaines, tandis que Rishikesh demande aussi de tenir compte des conditions de l’Uttarakhand. Les mois d’été peuvent être très chauds ; la mousson change le niveau du fleuve et les possibilités de navigation. Brouillard hivernal, grands rassemblements et fêtes peuvent modifier déplacements et visites. Chaque étape a ses contraintes propres.",
  desc2: "Une semaine à une dizaine de jours peut se concentrer sur Rishikesh, Haridwar et Varanasi, selon les liaisons. Pour aller jusqu’à Patna et Kolkata, une durée plus généreuse permet de garder des journées de découverte. Le programme « Aux sources du Gange » est une introduction aux villes du haut cours : il ne comprend pas automatiquement le glacier de Gaumukh. Une vraie approche des sources en montagne demande une proposition distincte."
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
    { label: "Le cours du Gange", url: "https://nmcg.nic.in/courseofganga.aspx", external: true },
    { label: "Rishikesh", url: "https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh", external: true },
    { label: "Varanasi", url: "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi", external: true },
    { label: "Kolkata", url: "https://www.incredibleindia.gov.in/en/west-bengal/kolkata", external: true },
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
    link: "/sources-gange",
    image: "/varanasi-opt-960.webp",
    alt: "Aux sources du Gange",
    eyebrow: "Culture & spiritualité",
    title: "Aux sources du Gange",
    desc: "Rishikesh, Haridwar et Varanasi.",
    linkText: "Découvrir ce voyage"
  },
  {
    link: "/gange-bengale",
    image: "/varanasi-opt-960.webp",
    alt: "Du Gange au Bengale",
    eyebrow: "Voyage culturel",
    title: "Du Gange au Bengale",
    desc: "Varanasi, Patna et Kolkata.",
    linkText: "Découvrir ce voyage"
  }
];

const DEFAULT_CTA = {
  eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
  title: "Et si nous en parlions ?",
  desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  buttonText: "Créons votre voyage",
  buttonLink: "/creer-mon-voyage?envie=Rishikesh%20%C2%B7%20Varanasi%20%C2%B7%20Bengale"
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
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [onSelectCallback, setOnSelectCallback] = useState(null);

  const fetchGalleryImages = async () => {
    try {
      setLoadingGallery(true);
      const res = await fetch('/api/admin/gallery');
      const data = await res.json();
      if (data.success) {
        setGalleryImages(data.data || data.images || []);
      }
    } catch (err) {
      console.error('Error fetching gallery images:', err);
    } finally {
      setLoadingGallery(false);
    }
  };

  const openGalleryModal = (callback) => {
    setOnSelectCallback(() => callback);
    setGalleryOpen(true);
    fetchGalleryImages();
  };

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

  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [savingHero, setSavingHero] = useState(false);
  const [savingPostage, setSavingPostage] = useState(false);
  const [savingCards, setSavingCards] = useState(false);
  const [savingCardIndex, setSavingCardIndex] = useState(null);
  const [savingCta, setSavingCta] = useState(false);
  const [savingWhy, setSavingWhy] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const results = await Promise.all([
        fetch('/api/admin/gange-spiritualite/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/nav').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/nav-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/region').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/region-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/geographie').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/geographie-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/histoire').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/histoire-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/lieux').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/lieux-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/trips-header').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/trips-header-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/cards').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/cards-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/saveurs').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/saveurs-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/vie-locale').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/vie-locale-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/preparer').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/preparer-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/reperes').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/reperes-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/cta-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/gange-spiritualite/why-theme').then(r => r.json()).catch(() => null),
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
      console.error('Error fetching gange-spiritualite settings:', error);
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
      const res = await fetch('/api/admin/gange-spiritualite/hero-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/hero-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/postage-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/postage-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/nav-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/nav-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/region-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/region-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/geographie-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/geographie-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/histoire-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/histoire-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/lieux-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/lieux-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/trips-header-theme', {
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
      const res = await fetch('/api/admin/gange-spiritualite/trips-header-theme', {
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
    'page_gange_spiritualite_hero': '/api/admin/gange-spiritualite/hero',
    'page_gange_spiritualite_theme_hero': '/api/admin/gange-spiritualite/hero-theme',
    'page_gange_spiritualite_postage': '/api/admin/gange-spiritualite/postage',
    'page_gange_spiritualite_theme_postage': '/api/admin/gange-spiritualite/postage-theme',
    'page_gange_spiritualite_nav': '/api/admin/gange-spiritualite/nav',
    'page_gange_spiritualite_theme_nav': '/api/admin/gange-spiritualite/nav-theme',
    'page_gange_spiritualite_region': '/api/admin/gange-spiritualite/region',
    'page_gange_spiritualite_theme_region': '/api/admin/gange-spiritualite/region-theme',
    'page_gange_spiritualite_geographie': '/api/admin/gange-spiritualite/geographie',
    'page_gange_spiritualite_theme_geographie': '/api/admin/gange-spiritualite/geographie-theme',
    'page_gange_spiritualite_histoire': '/api/admin/gange-spiritualite/histoire',
    'page_gange_spiritualite_theme_histoire': '/api/admin/gange-spiritualite/histoire-theme',
    'page_gange_spiritualite_lieux': '/api/admin/gange-spiritualite/lieux',
    'page_gange_spiritualite_theme_lieux': '/api/admin/gange-spiritualite/lieux-theme',
    'page_gange_spiritualite_trips_header': '/api/admin/gange-spiritualite/trips-header',
    'page_gange_spiritualite_theme_trips_header': '/api/admin/gange-spiritualite/trips-header-theme',
    'page_gange_spiritualite_cards': '/api/admin/gange-spiritualite/cards',
    'page_gange_spiritualite_theme_cards': '/api/admin/gange-spiritualite/cards-theme',
    'page_gange_spiritualite_saveurs': '/api/admin/gange-spiritualite/saveurs',
    'page_gange_spiritualite_theme_saveurs': '/api/admin/gange-spiritualite/saveurs-theme',
    'page_gange_spiritualite_vie_locale': '/api/admin/gange-spiritualite/vie-locale',
    'page_gange_spiritualite_theme_vie_locale': '/api/admin/gange-spiritualite/vie-locale-theme',
    'page_gange_spiritualite_preparer': '/api/admin/gange-spiritualite/preparer',
    'page_gange_spiritualite_theme_preparer': '/api/admin/gange-spiritualite/preparer-theme',
    'page_gange_spiritualite_reperes': '/api/admin/gange-spiritualite/reperes',
    'page_gange_spiritualite_theme_reperes': '/api/admin/gange-spiritualite/reperes-theme',
    'page_gange_spiritualite_cta': '/api/admin/gange-spiritualite/cta',
    'page_gange_spiritualite_theme_cta': '/api/admin/gange-spiritualite/cta-theme',
    'page_gange_spiritualite_why': '/api/admin/gange-spiritualite/why',
    'page_gange_spiritualite_theme_why': '/api/admin/gange-spiritualite/why-theme',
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

  const saveSingleCard = async (index) => {
    setSavingCardIndex(index);
    try {
      const endpoint = KEY_TO_ENDPOINT['page_gange_spiritualite_cards'] || '/api/admin/gange-spiritualite/cards';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cardsData)
      });
      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert(`Carte #${index + 1} enregistrée avec succès !`);
      } else {
        alert(`Erreur lors de l’enregistrement de la Carte #${index + 1}.`);
      }
    } catch (e) {
      alert('Erreur réseau.');
    } finally {
      setSavingCardIndex(null);
    }
  };

  const resetSingleCard = async (index) => {
    const defaultCard = DEFAULT_CARDS[index] || {
      link: index === 0 ? "/sources-gange" : "/gange-bengale",
      image: "/varanasi-opt-960.webp",
      alt: index === 0 ? "Aux sources du Gange" : "Du Gange au Bengale",
      eyebrow: index === 0 ? "Culture & spiritualité" : "Voyage culturel",
      title: index === 0 ? "Aux sources du Gange" : "Du Gange au Bengale",
      desc: index === 0 ? "Rishikesh, Haridwar et Varanasi." : "Varanasi, Patna et Kolkata.",
      linkText: "Découvrir ce voyage"
    };

    const newCards = [...cardsData];
    newCards[index] = { ...defaultCard };
    setCardsData(newCards);

    setSavingCardIndex(index);
    try {
      const endpoint = KEY_TO_ENDPOINT['page_gange_spiritualite_cards'] || '/api/admin/gange-spiritualite/cards';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCards)
      });
      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert(`Carte #${index + 1} réinitialisée avec succès !`);
      } else {
        alert(`Erreur lors de la réinitialisation de la Carte #${index + 1}.`);
      }
    } catch (e) {
      alert('Erreur réseau.');
    } finally {
      setSavingCardIndex(null);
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
            <span className="text-gray-900 font-medium">Gange & Spiritualité</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Gange & Spiritualité — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les voyages présentés et les textes de la page /gange-spiritualite.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/gange-spiritualite"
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
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/gange-spiritualite</code> !
        </div>
      )}

      {/* 1. Hero Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">1. Hero Section (Haut de page)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_hero', heroData, setSavingHero); }} className="space-y-4">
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
                <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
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
                  onClick={() => openGalleryModal((url) => setHeroData({ ...heroData, image: url }))}
                  className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {heroData.image && <img src={heroData.image} alt="Hero" className="h-28 mt-2 object-cover rounded shadow-sm" />}
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button type="submit" disabled={savingHero} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
              {savingHero ? 'Enregistrement...' : 'Enregistrer le Hero'}
            </button>
            <button
              type="button"
              disabled={savingHero}
              onClick={() => resetSection('page_gange_spiritualite_hero', DEFAULT_HERO, setHeroData, setSavingHero)}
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
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_postage', postageData, setSavingPostage); }} className="space-y-4">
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
              onClick={() => resetSection('page_gange_spiritualite_postage', DEFAULT_POSTAGE, setPostageData, setSavingPostage)}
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

        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_nav', navData, setSavingNav); }} className="space-y-4">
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
              onClick={() => resetSection('page_gange_spiritualite_nav', DEFAULT_NAV, setNavData, setSavingNav)}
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
        <h3 className="text-lg font-semibold text-gray-800 mb-4">4. Section La région : Le Gange, un fleuve et plusieurs mondes</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_region', regionData, setSavingRegion); }} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Titre (ex: Le Gange, un fleuve et plusieurs mondes.)</label>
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
                <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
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
                  onClick={() => openGalleryModal((url) => setRegionData({ ...regionData, image: url }))}
                  className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {regionData.image && <img src={regionData.image} alt={regionData.imageAlt || regionData.title} className="h-28 mt-2 object-cover rounded shadow-sm" />}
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
              onClick={() => resetSection('page_gange_spiritualite_region', DEFAULT_REGION, setRegionData, setSavingRegion)}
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
        <h3 className="text-lg font-semibold text-gray-800 mb-4">5. Section Géographie : D’où vient le Gange et où va-t-il ?</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_geographie', geographieData, setSavingGeographie); }} className="space-y-4">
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
                <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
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
                  onClick={() => openGalleryModal((url) => setGeographieData({ ...geographieData, image: url }))}
                  className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {geographieData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={geographieData.image} alt="Preview" className="h-16 w-24 object-cover rounded border" />
                  <span className="text-xs text-gray-500 truncate">{geographieData.image}</span>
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
              onClick={() => resetSection('page_gange_spiritualite_geographie', DEFAULT_GEOGRAPHIE, setGeographieData, setSavingGeographie)}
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
        <h3 className="text-lg font-semibold text-gray-800 mb-4">6. Section Histoire : Une histoire de savoirs, de villes et de croyances</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_histoire', histoireData, setSavingHistoire); }} className="space-y-4">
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
                <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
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
                  onClick={() => openGalleryModal((url) => setHistoireData({ ...histoireData, image: url }))}
                  className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {histoireData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={histoireData.image} alt="Preview" className="h-16 w-24 object-cover rounded border" />
                  <span className="text-xs text-gray-500 truncate">{histoireData.image}</span>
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
              onClick={() => resetSection('page_gange_spiritualite_histoire', DEFAULT_HISTOIRE, setHistoireData, setSavingHistoire)}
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
        <h3 className="text-lg font-semibold text-gray-800 mb-4">7. Section Lieux : Les étapes et ce qu’elles permettent de découvrir</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_lieux', lieuxData, setSavingLieux); }} className="space-y-4">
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
                <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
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
                  onClick={() => openGalleryModal((url) => setLieuxData({ ...lieuxData, image: url }))}
                  className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {lieuxData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={lieuxData.image} alt="Preview" className="h-16 w-24 object-cover rounded border" />
                  <span className="text-xs text-gray-500 truncate">{lieuxData.image}</span>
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
              onClick={() => resetSection('page_gange_spiritualite_lieux', DEFAULT_LIEUX, setLieuxData, setSavingLieux)}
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
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_trips_header', tripsHeaderData, setSavingTripsHeader); }} className="space-y-4">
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
              onClick={() => resetSection('page_gange_spiritualite_trips_header', DEFAULT_TRIPS_HEADER, setTripsHeaderData, setSavingTripsHeader)}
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
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_cards', cardsData, setSavingCards); }} className="space-y-6">
          <div className="space-y-6">
            {cardsData.map((card, idx) => (
              <div key={idx} className="p-4 border rounded-lg bg-gray-50 flex flex-col gap-4">
                <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                  <h4 className="font-semibold text-gray-800">Carte #{idx + 1}</h4>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={savingCardIndex === idx || savingCards}
                      onClick={() => saveSingleCard(idx)}
                      className="px-4 py-1.5 bg-gray-900 hover:bg-gray-800 text-white text-xs font-semibold rounded-lg shadow-sm transition disabled:opacity-50"
                    >
                      {savingCardIndex === idx ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                    <button
                      type="button"
                      disabled={savingCardIndex === idx || savingCards}
                      onClick={() => resetSingleCard(idx)}
                      className="px-4 py-1.5 border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg shadow-sm transition disabled:opacity-50"
                    >
                      Réinitialiser
                    </button>
                  </div>
                </div>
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
                      <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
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
                        className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                      >
                        <span>🖼️</span> Choose Gallery
                      </button>
                    </div>
                    {card.image && <img src={card.image} alt={card.title} className="h-24 mt-2 object-cover rounded shadow-sm" />}
                  </div>
                </div>

                {/* Carte #{idx + 1} Theme & Styling */}
                <div className="border-t pt-4 mt-2 space-y-4 bg-gray-50/70 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h5 className="font-semibold text-gray-800 text-sm">Carte #{idx + 1} Theme & Styling</h5>
                    <button
                      type="button"
                      disabled={savingCardsTheme}
                      onClick={() => saveSection('page_gange_spiritualite_theme_cards', cardsTheme, setSavingCardsTheme)}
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
              onClick={() => resetSection('page_gange_spiritualite_cards', DEFAULT_CARDS, setCardsData, setSavingCards)}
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
            onClick={() => saveSection('page_gange_spiritualite_theme_cards', cardsTheme, setSavingCardsTheme)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
          >
            {savingCardsTheme ? 'Enregistrement...' : 'Enregistrer Cartes Theme'}
          </button>
          <button
            type="button"
            disabled={savingCardsTheme}
            onClick={() => resetSection('page_gange_spiritualite_theme_cards', DEFAULT_CARDS_THEME, setCardsTheme, setSavingCardsTheme)}
            className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
          >
            Réinitialiser Cartes Theme
          </button>
        </div>
      </div>

      {/* 10. Section Saveurs */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-saveurs">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">10. Section Saveurs : Des goûts qui changent avec le fleuve</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_saveurs', saveursData, setSavingSaveurs); }} className="space-y-4">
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
                <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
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
                  onClick={() => openGalleryModal((url) => setSaveursData({ ...saveursData, image: url }))}
                  className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {saveursData.image && (
                <div className="mt-2 flex items-center gap-2">
                  <img src={saveursData.image} alt="Preview" className="h-16 w-24 object-cover rounded border" />
                  <span className="text-xs text-gray-500 truncate">{saveursData.image}</span>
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
              onClick={() => resetSection('page_gange_spiritualite_saveurs', DEFAULT_SAVEURS, setSaveursData, setSavingSaveurs)}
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
              onClick={() => saveSection('page_gange_spiritualite_theme_saveurs', saveursTheme, setSavingSaveursTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingSaveursTheme ? 'Enregistrement...' : 'Enregistrer Saveurs Theme'}
            </button>
            <button
              type="button"
              disabled={savingSaveursTheme}
              onClick={() => resetSection('page_gange_spiritualite_theme_saveurs', DEFAULT_SAVEURS_THEME, setSaveursTheme, setSavingSaveursTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Saveurs Theme
            </button>
          </div>
        </div>
      </div>

      {/* Section Vie Locale */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-vie-locale">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">11. Section Vie locale : Approcher les rites et la vie des quartiers</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_vie_locale', vieLocaleData, setSavingVieLocale); }} className="space-y-4">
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
                    onClick={() => openGalleryModal((url) => setVieLocaleData({ ...vieLocaleData, image1: url }))}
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
                    onClick={() => openGalleryModal((url) => setVieLocaleData({ ...vieLocaleData, image2: url }))}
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
              onClick={() => resetSection('page_gange_spiritualite_vie_locale', DEFAULT_VIE_LOCALE, setVieLocaleData, setSavingVieLocale)}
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
              onClick={() => saveSection('page_gange_spiritualite_theme_vie_locale', vieLocaleTheme, setSavingVieLocaleTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingVieLocaleTheme ? 'Enregistrement...' : 'Enregistrer Vie locale Theme'}
            </button>
            <button
              type="button"
              disabled={savingVieLocaleTheme}
              onClick={() => resetSection('page_gange_spiritualite_theme_vie_locale', DEFAULT_VIE_LOCALE_THEME, setVieLocaleTheme, setSavingVieLocaleTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser Vie locale Theme
            </button>
          </div>
        </div>
      </div>

      {/* 12. Section Préparer */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-preparer">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">12. Section Préparer : Composer un voyage cohérent</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_preparer', preparerData, setSavingPreparer); }} className="space-y-4">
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
              onClick={() => resetSection('page_gange_spiritualite_preparer', DEFAULT_PREPARER, setPreparerData, setSavingPreparer)}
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
              onClick={() => saveSection('page_gange_spiritualite_theme_preparer', preparerTheme, setSavingPreparerTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingPreparerTheme ? 'Enregistrement...' : 'Enregistrer Préparer Theme'}
            </button>
            <button
              type="button"
              disabled={savingPreparerTheme}
              onClick={() => resetSection('page_gange_spiritualite_theme_preparer', DEFAULT_PREPARER_THEME, setPreparerTheme, setSavingPreparerTheme)}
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
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_reperes', reperesData, setSavingReperes); }} className="space-y-4">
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
              onClick={() => resetSection('page_gange_spiritualite_reperes', DEFAULT_REPERES, setReperesData, setSavingReperes)}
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
              onClick={() => saveSection('page_gange_spiritualite_theme_reperes', reperesTheme, setSavingReperesTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingReperesTheme ? 'Enregistrement...' : 'Enregistrer Repères Theme'}
            </button>
            <button
              type="button"
              disabled={savingReperesTheme}
              onClick={() => resetSection('page_gange_spiritualite_theme_reperes', DEFAULT_REPERES_THEME, setReperesTheme, setSavingReperesTheme)}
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
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_cta', ctaData, setSavingCta); }} className="space-y-4">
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
              onClick={() => resetSection('page_gange_spiritualite_cta', DEFAULT_CTA, setCtaData, setSavingCta)}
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
              onClick={() => saveSection('page_gange_spiritualite_theme_cta', ctaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingCtaTheme ? 'Enregistrement...' : 'Enregistrer CTA Theme'}
            </button>
            <button
              type="button"
              disabled={savingCtaTheme}
              onClick={() => resetSection('page_gange_spiritualite_theme_cta', DEFAULT_CTA_THEME, setCtaTheme, setSavingCtaTheme)}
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
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_gange_spiritualite_why', whyData, setSavingWhy); }} className="space-y-4">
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
              onClick={() => resetSection('page_gange_spiritualite_why', DEFAULT_WHY, setWhyData, setSavingWhy)}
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

            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              {loadingGallery ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3">
                  <div className="w-8 h-8 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-gray-500 font-medium">Loading gallery images...</span>
                </div>
              ) : galleryImages.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                  <p className="text-sm text-gray-500">No images found in gallery.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {galleryImages.map((img, idx) => {
                    const imgUrl = typeof img === 'string' ? img : (img.url || img.src);
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          if (onSelectCallback) onSelectCallback(imgUrl);
                          setGalleryOpen(false);
                        }}
                        className="group relative aspect-video rounded-xl overflow-hidden border border-gray-200 hover:border-emerald-500 cursor-pointer shadow-sm hover:shadow-md transition-all bg-gray-50"
                      >
                        <img
                          src={imgUrl}
                          alt="Gallery item"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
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
