'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// ─── DEFAULT DATA ─────────────────────────────────────────────────────────────

const DEFAULT_HERO = {
  eyebrow: "INSPIRATIONS DE VOYAGE EN INDE",
  title: "L'Inde se vit aussi\nau rythme de ses fêtes.",
  subtitle: "Des couleurs du printemps aux lumières de l'automne : trouvez une émotion, nous imaginons le voyage autour.",
  desc: "Des couleurs du printemps aux lumières de l'automne : trouvez une émotion, nous imaginons le voyage autour.",
  image: "/varanasi-opt-1600.webp",
  imageAlt: "L'Inde se vit aussi au rythme de ses fêtes.",
  breadcrumbs: "Festivals en Inde — inspirations de voyage"
};

const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', margin: '-102px 0 0 0', padding: '0px', border: '', borderRadius: '', width: '100%', height: '620px' },
  image: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', margin: '0px', padding: '0px', borderRadius: '' },
  breadcrumbs: { color: '#f5f0e5', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '0px' },
  content: { backgroundColor: '', margin: '0px', padding: '0px', width: '', maxWidth: '900px' },
  eyebrow: { color: '#ead2a3', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0 0 16px', padding: '0px' },
  title: { color: '#fff8e9', backgroundColor: '', fontSize: '68px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1px', lineHeight: '1.12', margin: '0 0 24px', padding: '0px' },
  desc: { color: '#f4f1e9', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_POSTAGE = {
  eyebrow: "VOYAGER AUTREMENT",
  title: "L'Inde commence là où les itinéraires s'arrêtent.",
  text: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
};

const DEFAULT_POSTAGE_THEME = {
  section: { backgroundColor: '#f6eedb', margin: '-47px auto 28px', padding: '18px 26px 18px 90px', border: '1px solid #ded1b1', borderRadius: '0px', width: '72.6%', height: '', gap: '25px' },
  copy: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: 'auto', maxWidth: '760px' },
  eyebrow: { color: '#946d3e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2px', lineHeight: '1.6', margin: '0 0 8px', padding: '0px' },
  title: { color: '#244330', backgroundColor: '', fontSize: '25px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.22', margin: '0 0 9px', padding: '0px' },
  text: { color: '#5a604c', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.55', margin: '0px', padding: '0px' },
  seal: { backgroundColor: '', margin: '0px', padding: '0px', border: '0px', borderRadius: '50%', width: '138px', height: '138px' }
};

const DEFAULT_FESTIVAL_INTRO = {
  eyebrow: "FESTIVALS DE L'INDE · HISTOIRE ET VIE LOCALE",
  title: "Comprendre une fête, c'est\nentrer dans une culture.",
  para1: "En Inde, une fête peut réunir plusieurs histoires : un récit religieux, le retour d'une saison, un moment de l'histoire d'une communauté et les habitudes d'une famille. Les lumières de Diwali, les fleurs d'Onam ou les couleurs de Holi sont des signes visibles. Derrière eux, il y a des préparatifs, des savoir-faire, des repas et des gestes transmis. Les comprendre rend le voyage plus intéressant que la seule recherche d'une belle photographie.",
  para2: "Nos guides présentent dix célébrations, avec leur nom, leur sens, leurs origines et leurs façons d'être vécues. Ils distinguent les récits traditionnels des événements historiques et les pratiques religieuses des manifestations organisées. Les régions ne célèbrent pas toutes une fête de la même manière : choisir une ville, un quartier ou une rencontre familiale change l'expérience.",
  items: [
    { title: "Les saisons et les récoltes", text: "Uttarayan, Baisakhi et Onam relient la fête aux cycles de la nature et à la vie agricole. Le calendrier, la cuisine et les retrouvailles permettent de lire ces liens, même lors d'une célébration en ville." },
    { title: "Les récits et la foi", text: "Holi, Diwali, Durga Puja et Buddha Purnima donnent une place aux récits et à la dévotion. Les temples, les maisons et les lieux de pèlerinage proposent des expériences différentes, avec leurs règles propres." },
    { title: "Les arts et les rencontres", text: "Le Festival du désert, la foire de Pushkar et la Journée du yoga font découvrir des pratiques dans des cadres très différents. Un événement culturel, une foire et une journée internationale n'ont pas la même origine." }
  ]
};

const DEFAULT_FESTIVAL_INTRO_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0 auto', padding: '100px 5vw 80px', border: '', borderRadius: '', width: '100%', maxWidth: '1400px', gap: '8vw' },
  left: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '', maxWidth: '' },
  eyebrow: { color: '#c6a86d', backgroundColor: '', fontSize: '13px', fontWeight: '600', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: '1.6', margin: '0 0 24px', padding: '0px' },
  title: { color: '#242727', backgroundColor: '', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1px', lineHeight: '1.15', margin: '0 0 32px', padding: '0px' },
  para: { color: '#555d55', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.8', margin: '0 0 24px', padding: '0px' },
  right: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '', maxWidth: '' },
  item: { backgroundColor: 'transparent', margin: '0px', padding: '30px 0', border: '', borderRadius: '' },
  itemTitle: { color: '#242727', backgroundColor: '', fontSize: '24px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.3', margin: '0 0 16px', padding: '0px' },
  itemText: { color: '#555d55', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.7', margin: '0px', padding: '0px' }
};

const DEFAULT_SEASONS = {
  janvier: {
    eyebrow: "JANVIER",
    title: "L'année commence en couleurs.",
    cards: [
      { image: "/holi-opt-960.webp", imageAlt: "Holi, le printemps en couleurs", eyebrow: "Février–mars · Rajasthan & Inde du Nord", title: "Holi, le printemps en couleurs", desc: "La fête des couleurs marque le printemps. Elle se vit différemment d'une ville à l'autre, entre rencontres, musique et célébrations.", link: "/holi" },
      { image: "/detail-rhythm.jpg", imageAlt: "Ahmedabad, le ciel en fête", eyebrow: "Janvier · Gujarat", title: "Ahmedabad, le ciel en fête", desc: "Les cerfs-volants transforment le ciel d'Ahmedabad autour d'Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête.", link: "/cerfs-volants" },
      { image: "/jaipur-opt-960.webp", imageAlt: "Le désert se met à chanter", eyebrow: "Hiver · Jaisalmer & Rajasthan", title: "Le désert se met à chanter", desc: "La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle.", link: "/desert-festival" }
    ]
  },
  avril: {
    eyebrow: "AVRIL",
    title: "Le temps des traditions vivantes.",
    cards: [
      { image: "/artisan-reference-opt-946.webp", imageAlt: "Baisakhi, le Punjab en fête", eyebrow: "Avril · Punjab", title: "Baisakhi, le Punjab en fête", desc: "Une fête liée aux récoltes et à l'histoire sikhe, qui invite à découvrir le Punjab et Amritsar avec un regard attentif.", link: "/baisakhi" },
      { image: "/varanasi-opt-960.webp", imageAlt: "Bodhgaya, au temps du Bouddha", eyebrow: "Avril–mai · Bihar & Sarnath", title: "Bodhgaya, au temps du Bouddha", desc: "Buddha Purnima rassemble les pratiquants autour de lieux essentiels de la tradition bouddhique. Le voyage invite à comprendre et à observer.", link: "/buddha-purnima" },
      { image: "/rishikesh-source-opt-960.webp", imageAlt: "Pratique du yoga face au Gange à Rishikesh", eyebrow: "Juin · Rishikesh", title: "Le yoga au bord du Gange", desc: "Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d'une simple séance.", link: "/yoga-day" }
    ]
  },
  juillet: {
    eyebrow: "JUILLET",
    title: "La nature et les cultures en fête.",
    cards: [
      { image: "/kerala-opt-960.webp", imageAlt: "Onam, le Kerala en partage", eyebrow: "Août–septembre · Kerala", title: "Onam, le Kerala en partage", desc: "Au Kerala, Onam réunit traditions, décors floraux et repas de fête. Une découverte de la culture locale à travers ses gestes et ses saveurs.", link: "/onam" }
    ]
  },
  octobre: {
    eyebrow: "OCTOBRE",
    title: "La saison des lumières.",
    cards: [
      { image: "/artisan-reference-opt-946.webp", imageAlt: "Kolkata, l'énergie de Durga Puja", eyebrow: "Septembre–octobre · Bengale", title: "Kolkata, l'énergie de Durga Puja", desc: "Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une atmosphère particulière pendant Durga Puja.", link: "/durga-puja" },
      { image: "/varanasi-opt-960.webp", imageAlt: "Diwali, une Inde de lumière", eyebrow: "Octobre–novembre · Plusieurs régions de l'Inde", title: "Diwali, une Inde de lumière", desc: "La fête des lumières se déploie dans les maisons, les rues et les lieux de pratique. Ses traditions varient selon les régions.", link: "/diwali" },
      { image: "/pushkar-opt-960.webp", imageAlt: "Pushkar, le Rajasthan se rassemble", eyebrow: "Automne · Pushkar & Rajasthan", title: "Pushkar, le Rajasthan se rassemble", desc: "La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux.", link: "/pushkar" }
    ]
  }
};

const DEFAULT_SEASONS_THEME = {
  seasonNav: { backgroundColor: '#fdfbf7', margin: '0px', padding: '30px 6%', border: '0px', borderBottom: '1px solid #d8d5c9', borderRadius: '0px', width: '100%', gap: '35px' },
  seasonNavLinks: { color: '#193e35', backgroundColor: 'transparent', fontSize: '14px', fontWeight: '400', fontFamily: '', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '10px 0' },
  seasonSection: { backgroundColor: '#ffffff', margin: '0px', padding: '48px 0', border: '0px', borderRadius: '0px', width: '100%' },
  seasonEyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0 0 16px', padding: '0 7%' },
  seasonTitle: { color: '#123f35', backgroundColor: '', fontSize: '46px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.5px', lineHeight: '1.15', margin: '0 0 45px', padding: '0 7%' },
  cardsContainer: { backgroundColor: 'transparent', margin: '0px', padding: '0px', gap: '45px' },
  card: { backgroundColor: '#ffffff', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px' },
  cardImageWrapper: { margin: '0px', padding: '0px', borderRadius: '0px', height: '350px' },
  cardImage: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', borderRadius: '0px' },
  cardContent: { backgroundColor: '#ffffff', margin: '0px', padding: '30px 10%' },
  cardEyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0 0 17px', padding: '0px' },
  cardTitle: { color: '#123f35', backgroundColor: '', fontSize: '36px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-0.5px', lineHeight: '1.15', margin: '0 0 16px', padding: '0px' },
  cardDesc: { color: '#424e46', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.8', margin: '0 0 20px', padding: '0px' },
  cardLink: { color: '#123f35', backgroundColor: '', fontSize: '13px', fontWeight: '400', fontFamily: '', textAlign: 'left', letterSpacing: '1.1px', lineHeight: '1.6', margin: '0px', padding: '0 0 7px' }
};

const DEFAULT_CALENDAR = {
  eyebrow: "CHOISIR SA PÉRIODE",
  title: "Le calendrier : un repère, pas une date unique.",
  intro: "Plusieurs fêtes suivent un calendrier lunaire ou régional : elles changent de date dans notre calendrier d'une année à l'autre. Une célébration peut aussi commencer avant le jour férié et se poursuivre après. Les périodes ci-dessous servent à préparer un projet ; elles ne remplacent pas le programme officiel de votre année.",
  caption: "Périodes habituelles des dix célébrations présentées",
  rows: [
    { festival: "Holi", period: "Février–mars", where: "Rajasthan, Braj et Inde du Nord", link: "/holi" },
    { festival: "Uttarayan", period: "Autour du 14 janvier", where: "Ahmedabad et Gujarat", link: "/cerfs-volants" },
    { festival: "Le Festival du désert de Jaisalmer", period: "Janvier–février, selon l'édition", where: "Jaisalmer et dunes de Sam", link: "/desert-festival" },
    { festival: "Baisakhi / Vaisakhi", period: "Autour du 13–14 avril", where: "Punjab - Amritsar, Anandpur Sahib, Talwandi Sabo", link: "/baisakhi" },
    { festival: "Buddha Purnima", period: "Avril–mai, selon la pleine lune", where: "Bodhgaya, Sarnath et lieux bouddhiques", link: "/buddha-purnima" },
    { festival: "La Journée internationale du yoga", period: "21 juin, chaque année", where: "Rishikesh et de nombreuses villes de l'Inde", link: "/yoga-day" },
    { festival: "Onam", period: "Août–septembre · mois de Chingam", where: "Kerala", link: "/onam" },
    { festival: "Durga Puja", period: "Septembre–octobre", where: "Kolkata et Bengale occidental", link: "/durga-puja" },
    { festival: "Diwali / Deepavali", period: "Octobre–novembre", where: "Plusieurs régions de l'Inde", link: "/diwali" },
    { festival: "La foire de Pushkar", period: "Octobre–novembre · période de Kartik Purnima", where: "Pushkar, près d'Ajmer au Rajasthan", link: "/pushkar" }
  ],
  note: "Uttarayan est généralement lié à la mi-janvier ; la Journée internationale du yoga a lieu le 21 juin. Pour les autres rendez-vous, vérifiez la date religieuse et, séparément, celle des manifestations publiques. Les courses de bateaux, les concerts ou la présence des animaux à Pushkar peuvent avoir un calendrier différent du temps fort de la fête."
};

const DEFAULT_CALENDAR_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0 auto', padding: '80px 5vw', border: '', borderRadius: '', width: '100%', maxWidth: '1200px' },
  eyebrow: { color: '#c6a86d', backgroundColor: '', fontSize: '13px', fontWeight: '600', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: '1.6', margin: '0 0 24px', padding: '0px' },
  title: { color: '#242727', backgroundColor: '', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1px', lineHeight: '1.15', margin: '0 0 24px', padding: '0px' },
  intro: { color: '#555d55', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.8', margin: '0 0 40px', padding: '0px' },
  tableContainer: { backgroundColor: 'transparent', margin: '0 0 40px', padding: '0px', border: '', borderRadius: '', width: '100%' },
  table: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '', borderRadius: '', width: '100%' },
  caption: { color: '#767676', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: '', textAlign: 'center', textTransform: 'none', letterSpacing: '', lineHeight: '1.6', margin: '0 0 16px', padding: '0 0 16px' },
  th: { color: '#242727', backgroundColor: '#f7f7f3', fontSize: '15px', fontWeight: '600', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '20px 24px' },
  tr: { backgroundColor: 'transparent', border: '', borderBottom: '1px solid #e3e3da', borderRadius: '' },
  tdFestival: { color: '#80612f', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '20px 24px' },
  tdLink: { color: '#80612f', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', textTransform: 'none', letterSpacing: '', lineHeight: '', margin: '0px', padding: '0px' },
  td: { color: '#555d55', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '20px 24px' },
  note: { color: '#767676', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.7', margin: '0px', padding: '0px' }
};

const DEFAULT_PRACTICAL_ADVICE = {
  eyebrow: "ASSISTER, COMPRENDRE, PARTICIPER",
  title: "Choisir la rencontre qui vous ressemble.",
  items: [
    { title: "Une cérémonie, une foule ou un moment en petit comité ?", text: "La réponse change le programme. Pour écouter des récits et poser des questions, une rencontre préparée ou un parcours avec un guide local est souvent plus adapté qu'un grand rassemblement. Pour découvrir l'énergie d'une ville en fête, choisissez un quartier et un horaire précis, avec du temps pour sortir de la foule. Il est possible de regarder sans participer à un rite." },
    { title: "Combien de temps prévoir ?", text: "Gardez une marge autour du jour principal. Les préparatifs, un atelier ou un marché peuvent être aussi intéressants que la cérémonie elle-même. Les déplacements prennent parfois plus de temps et les hébergements les mieux situés se remplissent. Évitez d'arriver juste avant un rendez-vous important ou de réserver un transfert serré immédiatement après." },
    { title: "Photographier et partager avec respect", text: "Demandez l'accord des personnes, notamment dans les ateliers, les maisons et près des espaces de prière. Un accès public ne signifie pas que chaque geste peut être photographié. Ne bloquez pas les passages pour obtenir une image et respectez les consignes sur les chaussures, la tenue, le flash ou les appareils." },
    { title: "Avec des enfants ou un besoin de calme", text: "Privilégiez une sortie courte, un point de retour simple et un espace où se reposer. Précisez les besoins de mobilité, les allergies et la sensibilité au bruit avant de choisir l'événement. Un repas de fête, une démonstration artisanale ou une petite rencontre permettent aussi de découvrir la culture sans passer une journée entière dans une foule." }
  ],
  footerTitle: "Vérifier les programmes à la source",
  footerText: "Les pages ci-dessous expliquent le sens des célébrations. Pour les horaires, les accès et les dates de l'édition, consultez aussi les organismes officiels. Les traditions locales et les programmes évoluent ; un concert, une procession ou une invitation ne doit être considéré comme confirmé qu'après vérification.",
  links: [
    { label: "Indian Culture · Festivals of India", url: "#" },
    { label: "Incredible India · fêtes et événements", url: "#" },
    { label: "Rajasthan Tourism · Pushkar", url: "#" }
  ]
};

const DEFAULT_BON_MOMENT = {
  title: "Choisir le bon moment.",
  para1: "Vous souhaitez voyager pendant Holi, Diwali ou une fête régionale ? Dites-nous ce qui vous attire : une célébration intime, un événement public, la photographie ou une rencontre culturelle.",
  para2: "La période, les dates officielles et le niveau d'affluence guideront notre proposition. Nous gardons de la souplesse pour que la fête trouve sa juste place dans votre voyage."
};

const DEFAULT_PRACTICAL_ADVICE_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0 auto', padding: '80px 5vw', border: '', borderRadius: '', width: '100%', maxWidth: '1200px' },
  header: { backgroundColor: 'transparent', margin: '0 0 40px', padding: '0px', border: '', borderRadius: '' },
  eyebrow: { color: '#c6a86d', backgroundColor: '', fontSize: '13px', fontWeight: '600', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: '1.6', margin: '0 0 24px', padding: '0px' },
  title: { color: '#242727', backgroundColor: '', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1px', lineHeight: '1.15', margin: '0px', padding: '0px' },
  grid: { backgroundColor: 'transparent', margin: '0px', padding: '0px', gap: '0 60px', border: '', borderRadius: '', width: '100%' },
  item: { backgroundColor: 'transparent', margin: '0px', padding: '30px 0', border: '', borderTop: '1px solid #e3e3da', borderRadius: '' },
  itemTitle: { color: '#242727', backgroundColor: '', fontSize: '20px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.3', margin: '0 0 16px', padding: '0px' },
  itemText: { color: '#555d55', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.7', margin: '0px', padding: '0px' },
  footerItem: { backgroundColor: 'transparent', margin: '0px', padding: '30px 0', border: '', borderTop: '1px solid #e3e3da', borderRadius: '' },
  footerTitle: { color: '#242727', backgroundColor: '', fontSize: '20px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.3', margin: '0 0 16px', padding: '0px' },
  footerText: { color: '#555d55', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.7', margin: '0px', padding: '0px' },
  linksContainer: { backgroundColor: 'transparent', margin: '0px', padding: '20px 0 0', border: '', borderTop: '1px solid #e3e3da', borderRadius: '', gap: '24px' },
  link: { color: '#80612f', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '0px' }
};

const DEFAULT_BON_MOMENT_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0 auto', padding: '80px 5vw', border: '', borderRadius: '', width: '100%', maxWidth: '1200px' },
  container: { backgroundColor: 'transparent', margin: '0 auto', padding: '0px', gap: '8vw', border: '', borderRadius: '' },
  title: { color: '#242727', backgroundColor: '', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1px', lineHeight: '1.15', margin: '0px', padding: '0px' },
  textBlock: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '', borderRadius: '' },
  para: { color: '#555d55', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.8', margin: '0 0 24px', padding: '0px' }
};

// ─── THEME CONTROLS COMPONENT ────────────────────────────────────────────────

function ThemeControls({ title, value, onChange }) {
  const labels = {
    color: 'Text Color',
    backgroundColor: 'Background Color',
    fontSize: 'Font Size',
    fontWeight: 'Font Weight',
    fontFamily: 'Font Family',
    textAlign: 'Text Align',
    textTransform: 'Text Transform',
    letterSpacing: 'Letter Spacing',
    lineHeight: 'Line Height',
    margin: 'Margin',
    padding: 'Padding',
    border: 'Border',
    borderRadius: 'Border Radius',
    width: 'Width',
    maxWidth: 'Max Width',
    height: 'Height',
    gap: 'Gap',
    objectFit: 'Object Fit',
    objectPosition: 'Object Position'
  };

  const choices = {
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };

  const isColorField = field => field === 'color' || field === 'backgroundColor';
  const isHexColor = color => /^#[0-9a-fA-F]{6}$/.test(color || '');

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-medium text-gray-700 mb-4">{title}</h5>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs text-gray-500 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm bg-white"
              >
                <option value="">Default</option>
                {choices[field].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : isColorField(field) ? (
              <div className="flex items-center gap-2">
                <span
                  className="h-5 w-5 shrink-0 rounded border border-gray-300"
                  style={{ backgroundColor: value[field] || 'transparent' }}
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={value[field] ?? ''}
                  onChange={e => onChange(field, e.target.value)}
                  placeholder="#123f35"
                  className="w-full min-w-0 px-3 py-1.5 border rounded focus:outline-none text-sm bg-white"
                />
                {isHexColor(value[field]) && (
                  <input
                    type="color"
                    value={value[field]}
                    onChange={e => onChange(field, e.target.value)}
                    title="Choisir une couleur"
                    aria-label={`${labels[field]} picker`}
                    className="h-7 w-8 shrink-0 cursor-pointer rounded border bg-white p-0"
                  />
                )}
              </div>
            ) : (
              <input
                type="text"
                value={value[field] ?? ''}
                onChange={e => onChange(field, e.target.value)}
                placeholder="Default"
                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm bg-white"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

// ─── SECTION WRAPPER ─────────────────────────────────────────────────────────

function SectionCard({ number, title, subtitle, children }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
      <div className="border-b pb-4 mb-5">
        <h2 className="text-lg font-semibold text-gray-800">{number}. {title}</h2>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

// ─── SAVE BUTTON ROW ─────────────────────────────────────────────────────────

function SaveRow({ onSave, onReset, saving, label = 'Enregistrer' }) {
  return (
    <div className="flex items-center gap-4 pt-4 border-t border-gray-100 mt-4">
      <button onClick={onSave} disabled={saving} className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm">
        {saving ? 'Enregistrement...' : label}
      </button>
      <button onClick={onReset} disabled={saving} className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50">
        Réinitialiser
      </button>
    </div>
  );
}

// ─── MAIN PAGE ───────────────────────────────────────────────────────────────

export default function InspirationsAdminPage() {
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState('');
  const [uploadingHero, setUploadingHero] = useState(false);
  const [heroUploadError, setHeroUploadError] = useState('');
  const [uploadingCard, setUploadingCard] = useState(null);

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

  // State for each section
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [postageData, setPostageData] = useState(DEFAULT_POSTAGE);
  const [postageTheme, setPostageTheme] = useState(DEFAULT_POSTAGE_THEME);
  const [festivalIntroData, setFestivalIntroData] = useState(DEFAULT_FESTIVAL_INTRO);
  const [festivalIntroTheme, setFestivalIntroTheme] = useState(DEFAULT_FESTIVAL_INTRO_THEME);
  const [seasonsData, setSeasonsData] = useState(DEFAULT_SEASONS);
  const [seasonsTheme, setSeasonsTheme] = useState(DEFAULT_SEASONS_THEME);
  const [calendarData, setCalendarData] = useState(DEFAULT_CALENDAR);
  const [calendarTheme, setCalendarTheme] = useState(DEFAULT_CALENDAR_THEME);
  const [practicalAdviceData, setPracticalAdviceData] = useState(DEFAULT_PRACTICAL_ADVICE);
  const [practicalAdviceTheme, setPracticalAdviceTheme] = useState(DEFAULT_PRACTICAL_ADVICE_THEME);
  const [bonMomentData, setBonMomentData] = useState(DEFAULT_BON_MOMENT);
  const [bonMomentTheme, setBonMomentTheme] = useState(DEFAULT_BON_MOMENT_THEME);

  // Saving states
  const [saving, setSaving] = useState({});

  // Active tab for seasons
  const [activeSeason, setActiveSeason] = useState('janvier');

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/inspirations/hero').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/hero-theme').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/postage').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/postage-theme').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/festival-intro').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/festival-intro-theme').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/seasons').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/seasons-theme').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/calendar').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/calendar-theme').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/practical-advice').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/practical-advice-theme').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/bon-moment').then(r => r.json()).catch(() => null),
      fetch('/api/admin/inspirations/bon-moment-theme').then(r => r.json()).catch(() => null),
    ]).then(([heroRes, heroThemeRes, postageRes, postageThemeRes, fiRes, fiThemeRes, seasonsRes, seasonsThemeRes, calRes, calThemeRes, paRes, paThemeRes, bmRes, bmThemeRes]) => {
      if (heroRes?.success && heroRes.data) setHeroData(prev => ({ ...prev, ...heroRes.data }));
      if (heroThemeRes?.success && heroThemeRes.data) setHeroTheme(prev => ({ ...prev, ...heroThemeRes.data }));
      if (postageRes?.success && postageRes.data) setPostageData(prev => ({ ...prev, ...postageRes.data }));
      if (postageThemeRes?.success && postageThemeRes.data) setPostageTheme(prev => ({ ...prev, ...postageThemeRes.data }));
      if (fiRes?.success && fiRes.data) setFestivalIntroData(prev => ({ ...prev, ...fiRes.data }));
      if (fiThemeRes?.success && fiThemeRes.data) setFestivalIntroTheme(prev => ({ ...prev, ...fiThemeRes.data }));
      if (seasonsRes?.success && seasonsRes.data) setSeasonsData(prev => ({ ...prev, ...seasonsRes.data }));
      if (seasonsThemeRes?.success && seasonsThemeRes.data) setSeasonsTheme(prev => ({ ...prev, ...seasonsThemeRes.data }));
      if (calRes?.success && calRes.data) setCalendarData(prev => ({ ...prev, ...calRes.data }));
      if (calThemeRes?.success && calThemeRes.data) setCalendarTheme(prev => ({ ...prev, ...calThemeRes.data }));
      if (paRes?.success && paRes.data) setPracticalAdviceData(prev => ({ ...prev, ...paRes.data }));
      if (paThemeRes?.success && paThemeRes.data) setPracticalAdviceTheme(prev => ({ ...prev, ...paThemeRes.data }));
      if (bmRes?.success && bmRes.data) setBonMomentData(prev => ({ ...prev, ...bmRes.data }));
      if (bmThemeRes?.success && bmThemeRes.data) setBonMomentTheme(prev => ({ ...prev, ...bmThemeRes.data }));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const uploadHeroImage = async event => {
    const file = event.target.files?.[0];
    if (!file || uploadingHero) return;
    setUploadingHero(true);
    setHeroUploadError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const result = await response.json();
      const url = result.url || result.data?.url;
      if (!response.ok || result.success === false || typeof url !== 'string' || !url) {
        throw new Error(result.message || 'Impossible de télécharger cette image.');
      }
      setHeroData(prev => ({ ...prev, image: url }));
    } catch (error) {
      setHeroUploadError(error.message || 'Erreur lors du téléchargement.');
    } finally {
      setUploadingHero(false);
      event.target.value = '';
    }
  };

  // ── Generic save helper ──
  const saveSection = async (key, endpoint, data, defaultData) => {
    setSaving(prev => ({ ...prev, [key]: true }));
    setSaveSuccess('');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json();
      if (json.success) {
        setSaveSuccess(key);
        setTimeout(() => setSaveSuccess(''), 3000);
      } else {
        alert(json.message || 'Erreur lors de l\'enregistrement');
      }
    } catch {
      alert('Erreur réseau');
    } finally {
      setSaving(prev => ({ ...prev, [key]: false }));
    }
  };

  const resetSection = async (key, endpoint, defaultData, setter) => {
    if (!confirm('Réinitialiser aux valeurs par défaut ?')) return;
    setter(defaultData);
    await saveSection(key, endpoint, defaultData);
  };

  const uploadCardImage = async (event, season, index) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadingCard(`${season}-${index}`);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      const url = data.url || data.data?.url;
      if (url) {
        const cards = [...(seasonsData[season]?.cards || [])];
        cards[index] = { ...cards[index], image: url };
        setSeasonsData(p => ({ ...p, [season]: { ...p[season], cards } }));
      } else {
        alert('Erreur: impossible d’obtenir l’URL du fichier.');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur lors du téléchargement');
    } finally {
      setUploadingCard(null);
      event.target.value = '';
    }
  };

  if (loading) {
    return <div className="p-8 flex items-center justify-center h-full"><div className="text-gray-500">Chargement...</div></div>;
  }

  return (
    <div className="p-8 h-full overflow-y-auto w-full">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-200">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Inspirations</h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez le contenu et les styles de la page publique{' '}
            <a href="/inspirations" target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline font-medium hover:text-emerald-800">/inspirations ↗</a>
          </p>
        </div>
        <Link href="/inspirations" target="_blank" className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition">
          Voir la page en direct ↗
        </Link>
      </div>

      {saveSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm flex items-center gap-2">
          <span className="font-bold">✓</span> Modifications enregistrées avec succès sur <code>/inspirations</code> !
        </div>
      )}

      {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <div className="border-b border-gray-700 pb-6 mb-6">
          <h2 className="text-[32px] leading-tight font-normal text-[#292d2b]" style={{ fontFamily: "'Playfair Display', serif" }}>
            1. Hero Section (Haut de page)
          </h2>
          <p className="text-xs text-gray-500 mt-1">Modifiez le titre, surtitre, texte et l’image principale de la page.</p>
        </div>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-5">Eyebrow (Surtitre)</span>
              <input type="text" value={heroData.eyebrow} onChange={e => setHeroData(p => ({ ...p, eyebrow: e.target.value }))}
                className="w-full px-3 py-3 border border-[#cdd1c4] bg-[#fafaf8] rounded-none focus:outline-none focus:border-emerald-700 text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-5">Title (Titre principal)</span>
              <input type="text" value={heroData.title} onChange={e => setHeroData(p => ({ ...p, title: e.target.value }))}
                className="w-full px-3 py-3 border border-[#cdd1c4] bg-[#fafaf8] rounded-none focus:outline-none focus:border-emerald-700 text-sm" />
              <span className="block text-xs text-slate-400 mt-1.5">Conseil : sautez une ligne pour mettre la 2ème ligne en italique.</span>
            </label>
          </div>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-5">Description (Sous-titre)</span>
            <textarea rows={3} value={heroData.desc} onChange={e => setHeroData(p => ({ ...p, desc: e.target.value }))}
              className="w-full px-3 py-3 border border-[#cdd1c4] bg-[#fafaf8] rounded-none focus:outline-none focus:border-emerald-700 text-sm" />
          </label>
          <div className="space-y-3">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">Image d’arrière-plan (Hero Image)</span>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={uploadHeroImage}
                    disabled={uploadingHero || !!saving.hero}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setHeroData(p => ({ ...p, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  Choose Gallery
                </button>
              </div>
            </div>
            {uploadingHero && <p role="status" className="text-xs text-gray-500">Téléchargement en cours...</p>}
            {heroUploadError && <p role="alert" className="text-sm text-red-600">{heroUploadError}</p>}
            <input type="text" aria-label="Hero image URL" value={heroData.image} onChange={e => setHeroData(p => ({ ...p, image: e.target.value }))}
              className="w-full px-3 py-3 border border-[#cdd1c4] bg-[#fafaf8] rounded-none focus:outline-none focus:border-emerald-700 text-sm" />
            {heroData.image && <img src={heroData.image} alt={heroData.imageAlt || 'Hero Preview'} className="w-full h-40 object-cover rounded" />}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs text-gray-500 mb-2">Breadcrumbs</span>
              <input type="text" value={heroData.breadcrumbs} onChange={e => setHeroData(p => ({ ...p, breadcrumbs: e.target.value }))}
                className="w-full px-3 py-2 border border-[#cdd1c4] bg-[#fafaf8] rounded-none text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs text-gray-500 mb-2">Image Alt Text</span>
              <input type="text" value={heroData.imageAlt} onChange={e => setHeroData(p => ({ ...p, imageAlt: e.target.value }))}
                className="w-full px-3 py-2 border border-[#cdd1c4] bg-[#fafaf8] rounded-none text-sm" />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-100">
            <button type="button" onClick={() => saveSection('hero', '/api/admin/inspirations/hero', heroData)} disabled={!!saving.hero || uploadingHero}
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-md disabled:opacity-50">
              {saving.hero ? 'Enregistrement...' : 'Enregistrer le Hero'}
            </button>
            <button type="button" onClick={() => resetSection('hero', '/api/admin/inspirations/hero', DEFAULT_HERO, setHeroData)} disabled={!!saving.hero || uploadingHero}
              className="px-4 py-2.5 text-gray-700 hover:bg-gray-50 text-sm font-semibold rounded-md disabled:opacity-50">
              Réinitialiser
            </button>
          </div>
        </div>

        {/* Hero Theme */}
        <div className="border-t pt-5 mt-6">
          <h4 className="font-bold text-gray-800 mb-1">Hero Theme & Styling</h4>
          <p className="text-sm text-gray-500 mb-4">Personnalisez les couleurs, polices et dimensions. Laissez vide pour le style par défaut.</p>
          <div className="space-y-3">
            {Object.keys(DEFAULT_HERO_THEME).map(el => (
              <ThemeControls
                key={el}
                title={{ section: 'Section (Conteneur)', image: 'Image de fond', breadcrumbs: 'Breadcrumbs', content: 'Content Wrapper', eyebrow: 'Eyebrow', title: 'Titre', desc: 'Description' }[el] || el}
                value={{ ...DEFAULT_HERO_THEME[el], ...(heroTheme[el] || {}) }}
                onChange={(field, val) => setHeroTheme(prev => ({ ...prev, [el]: { ...(prev[el] || {}), [field]: val } }))}
              />
            ))}
          </div>
          <SaveRow onSave={() => saveSection('heroTheme', '/api/admin/inspirations/hero-theme', heroTheme)} onReset={() => resetSection('heroTheme', '/api/admin/inspirations/hero-theme', DEFAULT_HERO_THEME, setHeroTheme)} saving={!!saving.heroTheme} label="Enregistrer Hero Theme" />
        </div>
      </div>

      {/* ── 2. POSTAGE ───────────────────────────────────────────────────────── */}
      <SectionCard number="2" title="Postage Strip" subtitle="La bande de signature en bas du hero.">
        {/* <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Eyebrow</span>
              <input type="text" value={postageData.eyebrow} onChange={e => setPostageData(p => ({ ...p, eyebrow: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Titre (h2)</span>
              <input type="text" value={postageData.title} onChange={e => setPostageData(p => ({ ...p, title: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Texte</span>
              <textarea value={postageData.text} onChange={e => setPostageData(p => ({ ...p, text: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" rows={2} />
            </label>
          </div>
          <SaveRow onSave={() => saveSection('postage', '/api/admin/inspirations/postage', postageData)} onReset={() => resetSection('postage', '/api/admin/inspirations/postage', DEFAULT_POSTAGE, setPostageData)} saving={!!saving.postage} label="Enregistrer Postage" />
        </div> */}
                <div className="space-y-5">
          {[
            ['eyebrow', 'Eyebrow'],
            ['title', 'Title (Titre principal)'],
            ['text', 'Texte']
          ].map(([field, label]) => (
            <label key={field} className="block">
              <span
                className="block mb-5"
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#343936',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3px'
                }}
              >
                {label}
              </span>

              {field === 'text' ? (
                <textarea
                  rows={3}
                  value={postageData[field] ?? ''}
                  onChange={event =>
                    setPostageData(previous => ({
                      ...previous,
                      [field]: event.target.value
                    }))
                  }
                  style={{
                    display: 'block',
                    width: '100%',
                    minHeight: '70px',
                    padding: '10px',
                    border: '1px solid #cdd1c4',
                    borderRadius: 0,
                    backgroundColor: '#fafaf8',
                    color: '#343936',
                    fontFamily: 'inherit',
                    fontSize: '12px',
                    lineHeight: '1.6',
                    boxSizing: 'border-box',
                    resize: 'vertical'
                  }}
                />
              ) : (
                <input
                  type="text"
                  value={postageData[field] ?? ''}
                  onChange={event =>
                    setPostageData(previous => ({
                      ...previous,
                      [field]: event.target.value
                    }))
                  }
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '38px',
                    padding: '10px',
                    border: '1px solid #cdd1c4',
                    borderRadius: 0,
                    backgroundColor: '#fafaf8',
                    color: '#343936',
                    fontFamily: 'inherit',
                    fontSize: '12px',
                    boxSizing: 'border-box'
                  }}
                />
              )}
            </label>
          ))}

          <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-4">
            <button
              type="button"
              disabled={!!saving.postage}
              onClick={() =>
                saveSection(
                  'postage',
                  '/api/admin/inspirations/postage',
                  postageData
                )
              }
              style={{
                padding: '9px 18px',
                border: 'none',
                borderRadius: '6px',
                backgroundColor: '#00835f',
                color: '#ffffff',
                fontSize: '12px',
                fontWeight: 600,
                cursor: saving.postage ? 'wait' : 'pointer',
                opacity: saving.postage ? 0.5 : 1
              }}
            >
              {saving.postage
                ? 'Enregistrement...'
                : 'Enregistrer Postage'}
            </button>

            <button
              type="button"
              disabled={!!saving.postage}
              onClick={() =>
                resetSection(
                  'postage',
                  '/api/admin/inspirations/postage',
                  DEFAULT_POSTAGE,
                  setPostageData
                )
              }
              style={{
                padding: '9px 16px',
                border: 'none',
                borderRadius: '6px',
                backgroundColor: 'transparent',
                color: '#334155',
                fontSize: '12px',
                fontWeight: 600,
                cursor: saving.postage ? 'wait' : 'pointer',
                opacity: saving.postage ? 0.5 : 1
              }}
            >
              Réinitialiser
            </button>
          </div>
        </div>

        <div className="border-t pt-5 mt-6">
          <h4 className="font-bold text-gray-800 mb-3">Postage Theme & Styling</h4>
          <div className="space-y-3">
            {Object.keys(DEFAULT_POSTAGE_THEME).map(el => (
              <ThemeControls
                key={el}
                title={{
                  section: 'Postage Strip Section (Conteneur complet)',
                  copy: 'Postage Content Copy (Bloc des textes)',
                  eyebrow: 'Eyebrow (Surtitre)',
                  title: 'Title (Titre)',
                  text: 'Text (Description)',
                  seal: 'Seal / Stamp (Tampon Indeora)'
                }[el] || el}
                value={{ ...DEFAULT_POSTAGE_THEME[el], ...(postageTheme[el] || {}) }}
                onChange={(field, val) => setPostageTheme(prev => ({ ...prev, [el]: { ...(prev[el] || {}), [field]: val } }))}
              />
            ))}
          </div>
          <SaveRow onSave={() => saveSection('postageTheme', '/api/admin/inspirations/postage-theme', postageTheme)} onReset={() => resetSection('postageTheme', '/api/admin/inspirations/postage-theme', DEFAULT_POSTAGE_THEME, setPostageTheme)} saving={!!saving.postageTheme} label="Enregistrer Postage Theme" />
        </div>
      </SectionCard>

      {/* ── 3. FESTIVAL INTRO ─────────────────────────────────────────────────── */}
      <SectionCard number="3" title="Festival Intro" subtitle="Section d'introduction aux festivals — texte gauche + 3 items droite.">
        <div className="space-y-4">
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Eyebrow</span>
            <input type="text" value={festivalIntroData.eyebrow} onChange={e => setFestivalIntroData(p => ({ ...p, eyebrow: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Titre (h2) — saut de ligne avec \n</span>
            <input type="text" value={festivalIntroData.title} onChange={e => setFestivalIntroData(p => ({ ...p, title: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Paragraphe 1</span>
            <textarea value={festivalIntroData.para1} onChange={e => setFestivalIntroData(p => ({ ...p, para1: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" rows={3} />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Paragraphe 2</span>
            <textarea value={festivalIntroData.para2} onChange={e => setFestivalIntroData(p => ({ ...p, para2: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" rows={3} />
          </label>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-3">Items (colonne droite)</span>
            {(festivalIntroData.items || []).map((item, i) => (
              <div key={i} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-3">
                <p className="text-xs font-semibold text-gray-500 mb-2">Item {i + 1}</p>
                <label className="block mb-2">
                  <span className="block text-xs text-gray-500 mb-1">Titre (h3)</span>
                  <input type="text" value={item.title} onChange={e => { const items = [...festivalIntroData.items]; items[i] = { ...items[i], title: e.target.value }; setFestivalIntroData(p => ({ ...p, items })); }} className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white" />
                </label>
                <label className="block">
                  <span className="block text-xs text-gray-500 mb-1">Texte</span>
                  <textarea value={item.text} onChange={e => { const items = [...festivalIntroData.items]; items[i] = { ...items[i], text: e.target.value }; setFestivalIntroData(p => ({ ...p, items })); }} className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white" rows={2} />
                </label>
              </div>
            ))}
          </div>

          <SaveRow onSave={() => saveSection('festivalIntro', '/api/admin/inspirations/festival-intro', festivalIntroData)} onReset={() => resetSection('festivalIntro', '/api/admin/inspirations/festival-intro', DEFAULT_FESTIVAL_INTRO, setFestivalIntroData)} saving={!!saving.festivalIntro} label="Enregistrer Festival Intro" />
        </div>

        <div className="border-t pt-5 mt-6">
          <h4 className="font-bold text-gray-800 mb-3">Festival Intro Theme & Styling</h4>
          <div className="space-y-3">
            {Object.keys(DEFAULT_FESTIVAL_INTRO_THEME).map(el => (
              <ThemeControls
                key={el}
                title={{
                  section: 'Section Wrapper (Conteneur complet)',
                  left: 'Colonne Gauche (Left Column)',
                  eyebrow: 'Eyebrow (Surtitre)',
                  title: 'Title (Titre principal h2)',
                  para: 'Paragraphes (Description gauche)',
                  right: 'Colonne Droite (Right Column)',
                  item: 'Cartouche Item (Bloc item)',
                  itemTitle: 'Item Titre (h3)',
                  itemText: 'Item Texte'
                }[el] || el}
                value={{ ...DEFAULT_FESTIVAL_INTRO_THEME[el], ...(festivalIntroTheme[el] || {}) }}
                onChange={(field, val) => setFestivalIntroTheme(prev => ({ ...prev, [el]: { ...(prev[el] || {}), [field]: val } }))}
              />
            ))}
          </div>
          <SaveRow onSave={() => saveSection('festivalIntroTheme', '/api/admin/inspirations/festival-intro-theme', festivalIntroTheme)} onReset={() => resetSection('festivalIntroTheme', '/api/admin/inspirations/festival-intro-theme', DEFAULT_FESTIVAL_INTRO_THEME, setFestivalIntroTheme)} saving={!!saving.festivalIntroTheme} label="Enregistrer Festival Intro Theme" />
        </div>
      </SectionCard>

      {/* ── 4. SEASONS ───────────────────────────────────────────────────────── */}
      <SectionCard number="4" title="Seasons & Festival Cards" subtitle="4 saisons + festival cards (image, titre, description, lien).">
        {/* Season tabs */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {['janvier', 'avril', 'juillet', 'octobre'].map(s => (
            <button key={s} onClick={() => setActiveSeason(s)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${activeSeason === s ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {['janvier', 'avril', 'juillet', 'octobre'].map(season => activeSeason === season && (
          <div key={season} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Eyebrow</span>
                <input type="text" value={seasonsData[season]?.eyebrow || ''} onChange={e => setSeasonsData(p => ({ ...p, [season]: { ...p[season], eyebrow: e.target.value } }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
              </label>
              <label className="block">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Titre (h2)</span>
                <input type="text" value={seasonsData[season]?.title || ''} onChange={e => setSeasonsData(p => ({ ...p, [season]: { ...p[season], title: e.target.value } }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
              </label>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-3">Festival Cards</span>
              {(seasonsData[season]?.cards || []).map((card, i) => (
                <div key={i} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-3">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-gray-500">Card {i + 1}</p>
                    <button onClick={() => {
                      const cards = (seasonsData[season]?.cards || []).filter((_, idx) => idx !== i);
                      setSeasonsData(p => ({ ...p, [season]: { ...p[season], cards } }));
                    }} className="text-xs text-red-500 hover:text-red-700">Supprimer</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {['eyebrow', 'title', 'desc', 'link', 'image', 'imageAlt'].map(field => {
                      if (field === 'desc') {
                        return (
                          <label key={field} className="md:col-span-2 block">
                            <span className="block text-xs text-gray-500 mb-1 capitalize">{field}</span>
                            <textarea value={card[field] || ''} onChange={e => { const cards = [...(seasonsData[season]?.cards || [])]; cards[i] = { ...cards[i], [field]: e.target.value }; setSeasonsData(p => ({ ...p, [season]: { ...p[season], cards } })); }} className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white" rows={2} />
                          </label>
                        );
                      }

                      if (field === 'image') {
                        const isUploadingThis = uploadingCard === `${season}-${i}`;
                        return (
                          <div key={field} className="space-y-1.5">
                            <div>
                              <span className="block text-xs text-gray-500 mb-1">Image (Upload / URL)</span>
                              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                                  <span>Choose PC</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={e => uploadCardImage(e, season, i)}
                                    disabled={isUploadingThis || !!saving.seasons}
                                    className="hidden"
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() => openGalleryModal((url) => {
                                    const cards = [...(seasonsData[season]?.cards || [])];
                                    cards[i] = { ...cards[i], image: url };
                                    setSeasonsData(p => ({ ...p, [season]: { ...p[season], cards } }));
                                  })}
                                  className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                                >
                                  Choose Gallery
                                </button>
                              </div>
                            </div>
                            {isUploadingThis && (
                              <p className="text-xs text-emerald-600 font-medium">Téléchargement en cours...</p>
                            )}
                            <input
                              type="text"
                              value={card.image || ''}
                              placeholder="/chemin/image.jpg ou https://..."
                              onChange={e => {
                                const cards = [...(seasonsData[season]?.cards || [])];
                                cards[i] = { ...cards[i], image: e.target.value };
                                setSeasonsData(p => ({ ...p, [season]: { ...p[season], cards } }));
                              }}
                              className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white"
                            />
                            {card.image && (
                              <div className="mt-1">
                                <img
                                  src={card.image}
                                  alt={card.imageAlt || `Card ${i + 1}`}
                                  className="h-20 w-32 object-cover rounded border border-gray-200"
                                  onError={(e) => { e.target.style.display = 'none'; }}
                                />
                              </div>
                            )}
                          </div>
                        );
                      }

                      return (
                        <label key={field} className="block">
                          <span className="block text-xs text-gray-500 mb-1 capitalize">{field}</span>
                          <input type="text" value={card[field] || ''} onChange={e => { const cards = [...(seasonsData[season]?.cards || [])]; cards[i] = { ...cards[i], [field]: e.target.value }; setSeasonsData(p => ({ ...p, [season]: { ...p[season], cards } })); }} className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white" />
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
              <button onClick={() => {
                const newCard = { image: '', imageAlt: '', eyebrow: '', title: '', desc: '', link: '' };
                setSeasonsData(p => ({ ...p, [season]: { ...p[season], cards: [...(p[season]?.cards || []), newCard] } }));
              }} className="text-sm text-emerald-700 border border-emerald-300 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition">
                + Ajouter une card
              </button>
            </div>
          </div>
        ))}

        <SaveRow onSave={() => saveSection('seasons', '/api/admin/inspirations/seasons', seasonsData)} onReset={() => resetSection('seasons', '/api/admin/inspirations/seasons', DEFAULT_SEASONS, setSeasonsData)} saving={!!saving.seasons} label="Enregistrer toutes les saisons" />

        <div className="border-t pt-5 mt-6">
          <h4 className="font-bold text-gray-800 mb-3">Seasons Theme &amp; Styling</h4>
          <div className="space-y-3">
            {Object.keys(DEFAULT_SEASONS_THEME).map(el => (
              <ThemeControls
                key={el}
                title={{
                  seasonNav: 'Season Nav (Barre de navigation saisons)',
                  seasonNavLinks: 'Season Nav Links (Liens de navigation)',
                  seasonSection: 'Season Section (Conteneur de section)',
                  seasonEyebrow: 'Season Eyebrow (Surtitre de saison)',
                  seasonTitle: 'Season Title (Titre h2 de saison)',
                  cardsContainer: 'Cards Container (Grille de cards)',
                  card: 'Card Article (Bloc card)',
                  cardImageWrapper: 'Card Image Wrapper (Lien image)',
                  cardImage: 'Card Image (Image de card)',
                  cardContent: 'Card Content (Contenu texte)',
                  cardEyebrow: 'Card Eyebrow (Surtitre de card)',
                  cardTitle: 'Card Title (Titre h3 de card)',
                  cardDesc: 'Card Description (Paragraphe de card)',
                  cardLink: 'Card Link (Lien texte)'
                }[el] || el}
                value={{ ...DEFAULT_SEASONS_THEME[el], ...(seasonsTheme[el] || {}) }}
                onChange={(field, val) => setSeasonsTheme(prev => ({ ...prev, [el]: { ...(prev[el] || {}), [field]: val } }))}
              />
            ))}
          </div>
          <SaveRow onSave={() => saveSection('seasonsTheme', '/api/admin/inspirations/seasons-theme', seasonsTheme)} onReset={() => resetSection('seasonsTheme', '/api/admin/inspirations/seasons-theme', DEFAULT_SEASONS_THEME, setSeasonsTheme)} saving={!!saving.seasonsTheme} label="Enregistrer Seasons Theme" />
        </div>
      </SectionCard>

      {/* ── 5. CALENDAR ──────────────────────────────────────────────────────── */}
      <SectionCard number="5" title="Calendar Section" subtitle="Tableau de calendrier des festivals.">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Eyebrow</span>
              <input type="text" value={calendarData.eyebrow} onChange={e => setCalendarData(p => ({ ...p, eyebrow: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Caption du tableau</span>
              <input type="text" value={calendarData.caption} onChange={e => setCalendarData(p => ({ ...p, caption: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
            </label>
            <div className="md:col-span-2">
              <label className="block">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Titre (h2)</span>
                <input type="text" value={calendarData.title} onChange={e => setCalendarData(p => ({ ...p, title: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
              </label>
            </div>
            <div className="md:col-span-2">
              <label className="block">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Intro</span>
                <textarea value={calendarData.intro} onChange={e => setCalendarData(p => ({ ...p, intro: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" rows={3} />
              </label>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-3">Lignes du tableau</span>
            {(calendarData.rows || []).map((row, i) => (
              <div key={i} className="bg-gray-50 p-3 rounded-lg border border-gray-200 mb-2">
                <div className="grid grid-cols-2 md:grid-cols-[repeat(4,minmax(0,1fr))_auto] gap-3 items-end">
                  <label>
                    <span className="block text-xs text-gray-500 mb-1">Festival</span>
                    <input type="text" value={row.festival} onChange={e => { const rows = [...calendarData.rows]; rows[i] = { ...rows[i], festival: e.target.value }; setCalendarData(p => ({ ...p, rows })); }} className="w-full px-2 py-1.5 border rounded text-xs focus:outline-none bg-white" />
                  </label>
                  <label>
                    <span className="block text-xs text-gray-500 mb-1">Période</span>
                    <input type="text" value={row.period} onChange={e => { const rows = [...calendarData.rows]; rows[i] = { ...rows[i], period: e.target.value }; setCalendarData(p => ({ ...p, rows })); }} className="w-full px-2 py-1.5 border rounded text-xs focus:outline-none bg-white" />
                  </label>
                  <label>
                    <span className="block text-xs text-gray-500 mb-1">Où</span>
                    <input type="text" value={row.where} onChange={e => { const rows = [...calendarData.rows]; rows[i] = { ...rows[i], where: e.target.value }; setCalendarData(p => ({ ...p, rows })); }} className="w-full px-2 py-1.5 border rounded text-xs focus:outline-none bg-white" />
                  </label>
                  <label>
                    <span className="block text-xs text-gray-500 mb-1">Lien</span>
                    <input type="text" value={row.link} onChange={e => { const rows = [...calendarData.rows]; rows[i] = { ...rows[i], link: e.target.value }; setCalendarData(p => ({ ...p, rows })); }} className="w-full px-2 py-1.5 border rounded text-xs focus:outline-none bg-white" />
                  </label>
                  <div className="flex justify-end col-span-2 md:col-span-1">
                    {typeof row.link === 'string' && /^\/(?![\/\\])[^\\\s]*$/.test(row.link.trim()) ? (
                      <Link
                        href={row.link.trim().startsWith('/admin/') ? row.link.trim() : `/admin${row.link.trim()}`}
                        aria-label={`Ouvrir la page admin ${row.festival || 'du festival'}`}
                        className="inline-flex items-center justify-center whitespace-nowrap px-4 py-1.5 bg-gray-900 text-white text-xs font-semibold rounded hover:bg-gray-800 transition"
                      >
                        Page ↗
                      </Link>
                    ) : (
                      <button type="button" disabled title="Renseignez un lien de page, par exemple /holi"
                        className="px-4 py-1.5 bg-gray-200 text-gray-500 text-xs font-semibold rounded cursor-not-allowed">
                        Page ↗
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <button onClick={() => setCalendarData(p => ({ ...p, rows: [...(p.rows || []), { festival: '', period: '', where: '', link: '' }] }))} className="text-sm text-emerald-700 border border-emerald-300 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition">
              + Ajouter une ligne
            </button>
          </div>

          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Note de bas de tableau</span>
            <textarea value={calendarData.note} onChange={e => setCalendarData(p => ({ ...p, note: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" rows={3} />
          </label>

          <SaveRow onSave={() => saveSection('calendar', '/api/admin/inspirations/calendar', calendarData)} onReset={() => resetSection('calendar', '/api/admin/inspirations/calendar', DEFAULT_CALENDAR, setCalendarData)} saving={!!saving.calendar} label="Enregistrer Calendar" />
        </div>

        <div className="border-t pt-5 mt-6">
          <h4 className="font-bold text-gray-800 mb-3">Calendar Theme &amp; Styling</h4>
          <div className="space-y-3">
            {Object.keys(DEFAULT_CALENDAR_THEME).map(el => (
              <ThemeControls
                key={el}
                title={{
                  section: 'Section (Conteneur principal)',
                  eyebrow: 'Eyebrow (Surtitre)',
                  title: 'Title (Titre h2)',
                  intro: 'Intro (Paragraphe intro)',
                  tableContainer: 'Table Container (Wrapper du tableau)',
                  table: 'Table (Élément table)',
                  caption: 'Caption (Légende du tableau)',
                  th: 'Table Header (En-tête th)',
                  tr: 'Table Row (Ligne tr)',
                  tdFestival: 'TD Festival (Cellule festival)',
                  tdLink: 'TD Link (Lien festival)',
                  td: 'TD (Cellule période/lieu)',
                  note: 'Note (Note de bas de tableau)'
                }[el] || el}
                value={{ ...DEFAULT_CALENDAR_THEME[el], ...(calendarTheme[el] || {}) }}
                onChange={(field, val) => setCalendarTheme(prev => ({ ...prev, [el]: { ...(prev[el] || {}), [field]: val } }))}
              />
            ))}
          </div>
          <SaveRow onSave={() => saveSection('calendarTheme', '/api/admin/inspirations/calendar-theme', calendarTheme)} onReset={() => resetSection('calendarTheme', '/api/admin/inspirations/calendar-theme', DEFAULT_CALENDAR_THEME, setCalendarTheme)} saving={!!saving.calendarTheme} label="Enregistrer Calendar Theme" />
        </div>
      </SectionCard>

      {/* ── 6. PRACTICAL ADVICE ──────────────────────────────────────────────── */}
      <SectionCard number="6" title="Practical Advice" subtitle="Section de conseils pratiques — 4 items + footer item + liens.">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Eyebrow</span>
              <input type="text" value={practicalAdviceData.eyebrow} onChange={e => setPracticalAdviceData(p => ({ ...p, eyebrow: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
            </label>
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Titre (h2)</span>
              <input type="text" value={practicalAdviceData.title} onChange={e => setPracticalAdviceData(p => ({ ...p, title: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
            </label>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-3">Items (grille 2 colonnes)</span>
            {(practicalAdviceData.items || []).map((item, i) => (
              <div key={i} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-3">
                <p className="text-xs font-semibold text-gray-500 mb-2">Item {i + 1}</p>
                <label className="block mb-2">
                  <span className="block text-xs text-gray-500 mb-1">Titre (h3)</span>
                  <input type="text" value={item.title} onChange={e => { const items = [...practicalAdviceData.items]; items[i] = { ...items[i], title: e.target.value }; setPracticalAdviceData(p => ({ ...p, items })); }} className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white" />
                </label>
                <label className="block">
                  <span className="block text-xs text-gray-500 mb-1">Texte</span>
                  <textarea value={item.text} onChange={e => { const items = [...practicalAdviceData.items]; items[i] = { ...items[i], text: e.target.value }; setPracticalAdviceData(p => ({ ...p, items })); }} className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white" rows={3} />
                </label>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <p className="text-xs font-semibold text-gray-500 mb-3">Footer Item (pleine largeur)</p>
            <label className="block mb-2">
              <span className="block text-xs text-gray-500 mb-1">Titre (h3)</span>
              <input type="text" value={practicalAdviceData.footerTitle} onChange={e => setPracticalAdviceData(p => ({ ...p, footerTitle: e.target.value }))} className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white" />
            </label>
            <label className="block">
              <span className="block text-xs text-gray-500 mb-1">Texte</span>
              <textarea value={practicalAdviceData.footerText} onChange={e => setPracticalAdviceData(p => ({ ...p, footerText: e.target.value }))} className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none bg-white" rows={3} />
            </label>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-3">Liens externes</span>
            {(practicalAdviceData.links || []).map((link, i) => (
              <div key={i} className="flex gap-3 mb-2">
                <input type="text" placeholder="Label" value={link.label} onChange={e => { const links = [...practicalAdviceData.links]; links[i] = { ...links[i], label: e.target.value }; setPracticalAdviceData(p => ({ ...p, links })); }} className="flex-1 px-3 py-1.5 border rounded text-sm focus:outline-none" />
                <input type="text" placeholder="URL" value={link.url} onChange={e => { const links = [...practicalAdviceData.links]; links[i] = { ...links[i], url: e.target.value }; setPracticalAdviceData(p => ({ ...p, links })); }} className="flex-1 px-3 py-1.5 border rounded text-sm focus:outline-none" />
              </div>
            ))}
            <button onClick={() => setPracticalAdviceData(p => ({ ...p, links: [...(p.links || []), { label: '', url: '' }] }))} className="text-sm text-emerald-700 border border-emerald-300 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition">
              + Ajouter un lien
            </button>
          </div>

          <SaveRow onSave={() => saveSection('practicalAdvice', '/api/admin/inspirations/practical-advice', practicalAdviceData)} onReset={() => resetSection('practicalAdvice', '/api/admin/inspirations/practical-advice', DEFAULT_PRACTICAL_ADVICE, setPracticalAdviceData)} saving={!!saving.practicalAdvice} label="Enregistrer Practical Advice" />
        </div>

        <div className="border-t pt-5 mt-6">
          <h4 className="font-bold text-gray-800 mb-3">Practical Advice Theme &amp; Styling</h4>
          <div className="space-y-3">
            {Object.keys(DEFAULT_PRACTICAL_ADVICE_THEME).map(el => (
              <ThemeControls
                key={el}
                title={{
                  section: 'Section (Conteneur principal)',
                  header: 'Header (En-tête eyebrow + titre)',
                  eyebrow: 'Eyebrow (Surtitre)',
                  title: 'Title (Titre h2)',
                  grid: 'Grid (Grille des items)',
                  item: 'Item (Bloc item)',
                  itemTitle: 'Item Title (Titre h3 item)',
                  itemText: 'Item Text (Texte item)',
                  footerItem: 'Footer Item (Bloc footer pleine largeur)',
                  footerTitle: 'Footer Title (Titre h3 footer)',
                  footerText: 'Footer Text (Texte footer)',
                  linksContainer: 'Links Container (Barre de liens)',
                  link: 'Link (Lien externe)'
                }[el] || el}
                value={{ ...DEFAULT_PRACTICAL_ADVICE_THEME[el], ...(practicalAdviceTheme[el] || {}) }}
                onChange={(field, val) => setPracticalAdviceTheme(prev => ({ ...prev, [el]: { ...(prev[el] || {}), [field]: val } }))}
              />
            ))}
          </div>
          <SaveRow onSave={() => saveSection('practicalAdviceTheme', '/api/admin/inspirations/practical-advice-theme', practicalAdviceTheme)} onReset={() => resetSection('practicalAdviceTheme', '/api/admin/inspirations/practical-advice-theme', DEFAULT_PRACTICAL_ADVICE_THEME, setPracticalAdviceTheme)} saving={!!saving.practicalAdviceTheme} label="Enregistrer Practical Advice Theme" />
        </div>
      </SectionCard>

      {/* ── 7. BON MOMENT ────────────────────────────────────────────────────── */}
      <SectionCard number="7" title="Bon Moment Section" subtitle="Section finale avec titre et 2 paragraphes.">
        <div className="space-y-4">
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Titre (h2)</span>
            <input type="text" value={bonMomentData.title} onChange={e => setBonMomentData(p => ({ ...p, title: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Paragraphe 1</span>
            <textarea value={bonMomentData.para1} onChange={e => setBonMomentData(p => ({ ...p, para1: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" rows={3} />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">Paragraphe 2</span>
            <textarea value={bonMomentData.para2} onChange={e => setBonMomentData(p => ({ ...p, para2: e.target.value }))} className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm" rows={3} />
          </label>
          <SaveRow onSave={() => saveSection('bonMoment', '/api/admin/inspirations/bon-moment', bonMomentData)} onReset={() => resetSection('bonMoment', '/api/admin/inspirations/bon-moment', DEFAULT_BON_MOMENT, setBonMomentData)} saving={!!saving.bonMoment} label="Enregistrer Bon Moment" />
        </div>

        <div className="border-t pt-5 mt-6">
          <h4 className="font-bold text-gray-800 mb-3">Bon Moment Theme &amp; Styling</h4>
          <div className="space-y-3">
            {Object.keys(DEFAULT_BON_MOMENT_THEME).map(el => (
              <ThemeControls
                key={el}
                title={{
                  section: 'Section (Conteneur principal)',
                  container: 'Container (Flex row wrapper)',
                  title: 'Title (Titre h2)',
                  textBlock: 'Text Block (Bloc de texte droite)',
                  para: 'Paragraph (Paragraphes)'
                }[el] || el}
                value={{ ...DEFAULT_BON_MOMENT_THEME[el], ...(bonMomentTheme[el] || {}) }}
                onChange={(field, val) => setBonMomentTheme(prev => ({ ...prev, [el]: { ...(prev[el] || {}), [field]: val } }))}
              />
            ))}
          </div>
          <SaveRow onSave={() => saveSection('bonMomentTheme', '/api/admin/inspirations/bon-moment-theme', bonMomentTheme)} onReset={() => resetSection('bonMomentTheme', '/api/admin/inspirations/bon-moment-theme', DEFAULT_BON_MOMENT_THEME, setBonMomentTheme)} saving={!!saving.bonMomentTheme} label="Enregistrer Bon Moment Theme" />
        </div>
      </SectionCard>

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
