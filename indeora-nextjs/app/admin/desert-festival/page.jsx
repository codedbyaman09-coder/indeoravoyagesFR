'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  "breadcrumbHome": "Accueil",
  "breadcrumbDestinations": "Inspirations",
  "breadcrumbText": "Le désert se met à chanter — voyage autour des festivals en Inde",
  "image": "/jaipur-opt-1600.webp",
  "imageAlt": "Architecture du Rajasthan, illustration de la région",
  "eyebrow": "INSPIRATIONS · FÊTES ET CULTURES DE L’INDE",
  "title": "Le désert se met à chanter",
  "desc": "La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle."
};

const DEFAULT_GUIDE_INTRO = {
  "eyebrow": "COMPRENDRE AVANT DE PARTIR",
  "title": "Le festival du désert : les repères essentiels",
  "desc": "Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.",
  "fact1_label": "PÉRIODE HABITUELLE",
  "fact1_value": "Hiver",
  "fact2_label": "OÙ VOYAGER",
  "fact2_value": "Jaisalmer & Rajasthan",
  "fact3_label": "À PRÉVOIR",
  "fact3_value": "Dates à confirmer pour votre année"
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
  nav: { backgroundColor: '#ffffff', margin: '0px', padding: '16px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '4px 28px' },
  label: { color: '#999999', backgroundColor: '', fontSize: '12px', fontWeight: '600', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: 'normal', margin: '0 8px 0 0', padding: '0px' },
  link: { color: '#393e3a', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.5', margin: '0px', padding: '10px 0', border: '', borderRadius: '' }
};

const DEFAULT_ARTICLES = {
  "origines": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Le nom, les origines et les récits.",
    "desc1": "Le Festival du désert, aussi appelé Maru Mahotsav, célèbre les arts et les cultures du Thar. Maru désigne le désert et mahotsav une grande fête. C'est un rendez-vous culturel organisé par Rajasthan Tourism, avec des artistes et des traditions régionales. Il n'est pas nécessaire de lui attribuer une légende religieuse fondatrice : son rôle est de mettre en valeur un patrimoine vivant.",
    "desc2": "Les chants, les instruments, les costumes et les danses présentés viennent de pratiques transmises dans les communautés du désert. Le festival leur offre une scène publique. Il faut distinguer cette programmation d'une cérémonie de village ou d'une rencontre avec des musiciens chez eux : le spectacle rassemble plusieurs expressions du Rajasthan, sans résumer toute la vie du Thar."
  },
  "quand": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Quand la fête a-t-elle lieu ?",
    "desc": "Le rendez-vous se tient en hiver, généralement en janvier ou février, autour de la pleine lune de Magh selon la tradition du calendrier de l'événement. La durée est habituellement de trois jours. Les dates, les lieux et les horaires doivent être vérifiés dans le programme de l'édition choisie : les activités en ville et celles des dunes ne se déroulent pas nécessairement le même jour."
  },
  "traditions": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Ce que l'on peut voir et comprendre.",
    "image": "/festival-jaisalmer-960.webp",
    "imageAlt": "Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009.",
    "captionText": "Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009.",
    "authorName": "Yogesh Mankar",
    "authorLink": "#",
    "licenseName": "Domaine public",
    "licenseLink": "#",
    "captionNote": "WebP, sans recadrage.",
    "desc": "La programmation peut réunir processions, musiques populaires, danses, concours de turbans ou de moustaches, ainsi que des activités autour des dromadaires. Certains spectacles ont lieu dans le cadre de Jaisalmer, d'autres près de Sam. Tous les numéros ne sont pas proposés à chaque édition. Un guide peut expliquer les instruments, les costumes et l'origine des interprètes au lieu de laisser les spectacles sans contexte."
  },
  "importance": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Pourquoi cette fête compte.",
    "desc": "Ce rendez-vous aide à percevoir le désert comme une région habitée, avec des métiers, des mémoires et des savoir-faire. Pour les artistes, il constitue une occasion de présenter leur travail à un public plus large. Pour le voyageur, sa valeur tient à la qualité de l'écoute et de la rencontre : le Thar possède une culture qui dépasse largement l'image des dunes."
  },
  "saveurs": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Les saveurs et les moments de partage.",
    "desc": "Le séjour permet de découvrir les cuisines du Rajasthan occidental, avec des préparations adaptées à un milieu sec. Une dégustation locale peut compléter la visite, mais aucun plat unique ne définit le programme du festival. Demandez les ingrédients, le niveau d'épices et les options végétariennes ; privilégiez un repas préparé à votre rythme plutôt qu'une succession de stands."
  },
  "deroulement": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Le désert comme scène culturelle",
    "sub1_title": "Une manifestation culturelle, pas un rite ancien unique",
    "sub1_desc": "Le Festival du désert de Jaisalmer présente des traditions régionales dans un événement organisé. Son programme rassemble des artistes et des animations ; il ne faut pas confondre l'âge de ces pratiques avec celui du festival. Le mot « désert » renvoie ici au Thar, à ses paysages et aux communautés qui y vivent, plutôt qu'à un espace vide ou inhabité.",
    "sub2_title": "Écouter avant de photographier",
    "sub2_desc": "Les chants, les instruments et les styles de jeu expriment des histoires locales. Un concert devient plus intéressant quand on connaît le nom des artistes et celui des instruments. Demandez au guide de présenter les interprètes, quand ces informations sont disponibles, et d'expliquer les paroles ou le contexte. Les traditions musicales ne se résument pas à un accompagnement sonore pour une soirée sur les dunes.",
    "sub3_title": "Des costumes aux savoir-faire",
    "sub3_desc": "Turbans, textiles, bijoux et broderies témoignent de gestes et de codes régionaux. Les démonstrations publiques n'expliquent pas toute la vie quotidienne : les personnes présentes ne portent pas nécessairement une tenue de fête tous les jours. Une visite chez un artisan, indépendante du programme, permet de comprendre les matières, le temps de fabrication et les usages des objets."
  },
  "lieux": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Composer une visite à Jaisalmer",
    "sub1_title": "Le programme en ville",
    "sub1_desc": "Consultez les lieux, horaires et conditions d'accès de l'édition choisie. Les représentations et les animations peuvent être réparties entre plusieurs espaces. Évitez de multiplier les transferts pour voir chaque numéro : un programme bien choisi avec du temps pour écouter vaut mieux qu'une suite de passages rapides. L'affluence peut changer les temps de trajet et la disponibilité des hébergements.",
    "sub2_title": "Le fort, les havelis et les environs",
    "sub2_desc": "Gardez une demi-journée pour lire la ville : architecture de grès, maisons de marchands et rues habitées racontent une autre histoire du désert. Une sortie dans les environs peut compléter la visite, sans promettre le silence absolu sur les sites très fréquentés. Demandez quels villages, quelles dunes et quels temps de route sont prévus, et si la sortie correspond réellement à votre rythme."
  },
  "reperes": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Le voyage derrière les images",
    "sub1_title": "Chameaux et vie pastorale",
    "sub1_desc": "Le chameau a joué un rôle important dans les déplacements et les économies du désert. Les concours ou défilés éventuels montrent une facette festive de cette relation. Ils ne sont pas une obligation pour le visiteur. Avant une activité avec un animal, observez les conditions de soin et choisissez librement de rester spectateur ; le programme culturel offre d'autres façons de découvrir la région.",
    "sub2_title": "Qu'emporter pour une soirée ?",
    "sub2_desc": "Même après une journée ensoleillée, les soirées d'hiver peuvent être fraîches. Prévoyez une couche chaude, de l'eau et des chaussures fermées pour les sols irréguliers. Le sable et le vent demandent aussi de protéger le matériel. Pour les personnes sensibles au bruit ou à la foule, choisissez une représentation plus courte et organisez un point de retour précis avec le chauffeur."
  },
  "visite": {
    "eyebrow": "LE FESTIVAL DU DÉSERT DE JAISALMER",
    "title": "Vivre la fête à votre rythme.",
    "desc1": "Prévoyez du temps pour la ville de Jaisalmer et pour les déplacements vers les dunes. Une matinée culturelle, une pause et un spectacle en fin de journée forment un parcours plus lisible qu'une course entre tous les événements. Les places, accès et éventuels billets dépendent du programme annoncé. Une soirée musicale privée ne doit pas être présentée comme faisant automatiquement partie du festival.",
    "desc2": "Les soirées d'hiver peuvent être fraîches : emportez une couche chaude et protégez le matériel de la poussière. Demandez l'autorisation pour les portraits, rémunérez correctement une rencontre organisée et choisissez des activités qui respectent les animaux. Le lendemain, une promenade guidée dans la ville aide à relier ce que vous avez vu sur scène à l'histoire des lieux."
  },
  "sources": {
    "eyebrow": "POUR ALLER PLUS LOIN",
    "title": "Sources officielles et informations utiles.",
    "desc": "Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.",
    "link1_label": "Rajasthan Tourism · Festival du désert et autres fêtes",
    "link1_url": "#",
    "link2_label": "Festival du désert · site officiel de Jaisalmer",
    "link2_url": "#",
    "link3_label": "Rajasthan Tourism · découvrir Jaisalmer",
    "link3_url": "#"
  },
  "split": {
    "title": "Un voyage, pas seulement un événement.",
    "desc1": "Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.",
    "desc2": "Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles."
  },
  "context": {
    "eyebrow": "LE REGARD INDEORA",
    "title": "Le désert, au-delà de l'événement.",
    "desc": "La rencontre peut se prolonger dans les villages et les paysages autour de Jaisalmer. Nous gardons du temps pour la ville et ses patrimoines.",
    "aside_eyebrow": "POUR BIEN LE VIVRE",
    "aside_desc": "Le programme officiel, la fréquentation et les disponibilités guident les réservations. Le type de nuit dans le désert, les sanitaires et les transports doivent être clairement précisés.",
    "aside_link_text": "Imaginer mon voyage autour de cette fête",
    "aside_link_url": "/creer-mon-voyage?envie=desert-festival"
  }
};

const DEFAULT_ARTICLES_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '20px 5vw 80px', border: '0px', borderRadius: '0px', width: '100%' },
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

const DEFAULT_CTA = {
  "eyebrow": "LA SUITE S’ÉCRIT AVEC VOUS",
  "title": "Et si nous en parlions ?",
  "desc": "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  "buttonText": "Créons votre voyage",
  "buttonLink": "/creer-mon-voyage?envie=Le%20d%C3%A9sert%20se%20met%20%C3%A0%20chanter"
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '70px 7% 80px', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '0px' },
  eyebrow: { color: '#a8762e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px', padding: '0px' },
  title: { color: '#193e35', backgroundColor: '', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', textTransform: 'none', letterSpacing: '-0.5px', lineHeight: '1.2', margin: '0 0 20px', padding: '0px' },
  desc: { color: '#424a46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.75', margin: '18px 0 25px', padding: '0px' },
  button: { color: '#193e35', backgroundColor: '#c5a059', fontSize: '13px', fontWeight: '500', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '14px 28px', border: '0px', borderRadius: '0px', width: 'auto', height: 'auto' }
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
  container: { backgroundColor: 'transparent', margin: '0 auto', padding: '0px', width: '100%', maxWidth: '900px' },
  eyebrow: { color: '#767676', backgroundColor: '', fontSize: '13px', fontWeight: '600', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: '1.6', margin: '0 0 24px', padding: '0px' },
  title: { color: '#242727', backgroundColor: '', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 24px', padding: '0px' },
  desc: { color: '#555d55', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.8', margin: '0 0 48px', padding: '0px' },
  factsContainer: {
    backgroundColor: '#303737',
    margin: '0px',
    padding: '25px 7%',
    border: '0px',
    borderRadius: '0px',
    width: '100%',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '0px'
  },
  fact1Item: {
    backgroundColor: 'transparent',
    margin: '0px',
    padding: '0px',
    border: '0px',
    borderRadius: '0px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start'
  },
  fact1Label: {
    color: '#ddb77e',
    backgroundColor: '',
    fontSize: '12px',
    fontWeight: '500',
    fontFamily: "'DM Sans', sans-serif",
    textAlign: 'left',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    lineHeight: '1.3',
    margin: '0 0 16px',
    padding: '0px'
  },
  fact1Value: {
    color: '#ffffff',
    backgroundColor: '',
    fontSize: '16px',
    fontWeight: '400',
    fontFamily: "'DM Sans', sans-serif",
    textAlign: 'left',
    textTransform: 'none',
    letterSpacing: 'normal',
    lineHeight: '1.4',
    margin: '0px',
    padding: '0px'
  },
  fact2Item: {
    backgroundColor: 'transparent',
    margin: '0px',
    padding: '0px',
    border: '0px',
    borderRadius: '0px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  fact2Label: {
    color: '#ddb77e',
    backgroundColor: '',
    fontSize: '12px',
    fontWeight: '500',
    fontFamily: "'DM Sans', sans-serif",
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    lineHeight: '1.3',
    margin: '0 0 16px',
    padding: '0px'
  },
  fact2Value: {
    color: '#ffffff',
    backgroundColor: '',
    fontSize: '16px',
    fontWeight: '400',
    fontFamily: "'DM Sans', sans-serif",
    textAlign: 'center',
    textTransform: 'none',
    letterSpacing: 'normal',
    lineHeight: '1.4',
    margin: '0px',
    padding: '0px'
  },
  fact3Item: {
    backgroundColor: 'transparent',
    margin: '0px',
    padding: '0px',
    border: '0px',
    borderRadius: '0px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end'
  },
  fact3Label: {
    color: '#ddb77e',
    backgroundColor: '',
    fontSize: '12px',
    fontWeight: '500',
    fontFamily: "'DM Sans', sans-serif",
    textAlign: 'right',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    lineHeight: '1.3',
    margin: '0 0 16px',
    padding: '0px'
  },
  fact3Value: {
    color: '#ffffff',
    backgroundColor: '',
    fontSize: '16px',
    fontWeight: '400',
    fontFamily: "'DM Sans', sans-serif",
    textAlign: 'right',
    textTransform: 'none',
    letterSpacing: 'normal',
    lineHeight: '1.4',
    margin: '0px',
    padding: '0px'
  }
};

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

export function DesertFestivalAdminPage() {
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
  const [savingCta, setSavingCta] = useState(false);
  const [savingWhy, setSavingWhy] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const results = await Promise.all([
        fetch('/api/admin/desert-festival/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/guide-intro').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/guide-intro-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/nav').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/nav-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/articles').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/articles-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/cta-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/desert-festival/why-theme').then(r => r.json()).catch(() => null),
      ]);

      const [
        heroRes, heroThemeRes,
        postageRes, postageThemeRes,
        guideIntroRes, guideIntroThemeRes, navRes, navThemeRes,
        articlesRes, articlesThemeRes,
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
      if (ctaRes?.success && ctaRes.data) setCtaData({ ...DEFAULT_CTA, ...ctaRes.data });
      if (ctaThemeRes?.success && ctaThemeRes.data) setCtaTheme({ ...DEFAULT_CTA_THEME, ...ctaThemeRes.data });
      if (whyRes?.success && whyRes.data) setWhyData({ ...DEFAULT_WHY, ...whyRes.data });
      if (whyThemeRes?.success && whyThemeRes.data) setWhyTheme({ ...DEFAULT_WHY_THEME, ...whyThemeRes.data });
    } catch (error) {
      console.error('Error fetching desert-festival settings:', error);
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
      const res = await fetch('/api/admin/desert-festival/hero-theme', {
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
      const res = await fetch('/api/admin/desert-festival/hero-theme', {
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
      const res = await fetch('/api/admin/desert-festival/postage-theme', {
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
      const res = await fetch('/api/admin/desert-festival/postage-theme', {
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
      const res = await fetch('/api/admin/desert-festival/guide-intro-theme', {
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
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la section Comprendre avant de partir ?')) return;
    setGuideIntroTheme(DEFAULT_GUIDE_INTRO_THEME);
    setSavingGuideIntroTheme(true);
    try {
      const res = await fetch('/api/admin/desert-festival/guide-intro-theme', {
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
      const res = await fetch('/api/admin/desert-festival/nav-theme', {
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
      const res = await fetch('/api/admin/desert-festival/nav-theme', {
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
      const res = await fetch('/api/admin/desert-festival/articles-theme', {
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
      const res = await fetch('/api/admin/desert-festival/articles-theme', {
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

  const handleWhyThemeChange = (element, field, value) => {
    setWhyTheme((prev) => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const saveSection = async (endpoint, data, setSaving) => {
    if (setSaving) setSaving(true);
    setSaveSuccess(false);

    try {
      const apiPath = endpoint.replace('page_desert_festival_', '').replace(/_/g, '-');
      const res = await fetch(`/api/admin/desert-festival/${apiPath}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await res.json();
      if (result.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        alert('Enregistré avec succès !');
      } else {
        alert(result.message || 'Erreur lors de l’enregistrement.');
      }
    } catch (e) {
      console.error(e);
      alert('Erreur réseau.');
    } finally {
      if (setSaving) setSaving(false);
    }
  };

  const resetSection = async (endpoint, defaultData, setData, setSaving) => {
    if (!confirm('Voulez-vous vraiment réinitialiser cette section ?')) return;
    if (setSaving) setSaving(true);

    try {
      const apiPath = endpoint.replace('page_desert_festival_', '').replace(/_/g, '-');
      const res = await fetch(`/api/admin/desert-festival/${apiPath}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(defaultData)
      });

      const result = await res.json();
      if (result.success) {
        setData(defaultData);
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
            <span className="text-gray-900 font-medium">Festival du désert</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Festival du désert — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les repères et les articles de la page /desert-festival.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/desert-festival"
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
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/desert-festival</code> !
        </div>
      )}

      {/* 1. Hero Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">1. Hero Section (Haut de page)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_desert_festival_hero', heroData, setSavingHero); }} className="space-y-4">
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
            <div>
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
                  <img src={heroData.image} alt={heroData.imageAlt || "Hero preview"} className="h-28 object-cover rounded shadow-sm" />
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
              onClick={() => resetSection('page_desert_festival_hero', DEFAULT_HERO, setHeroData, setSavingHero)}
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
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section Hero (couleurs, polices, tailles, espacements). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleHeroThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_HERO_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Hero Section Wrapper (Conteneur principal)',
                  image: 'Hero Image (Image de fond / illustration)',
                  breadcrumbs: 'Hero Breadcrumbs (Fil d’Ariane)',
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
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_desert_festival_postage', postageData, setSavingPostage); }} className="space-y-4">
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
              onClick={() => resetSection('page_desert_festival_postage', DEFAULT_POSTAGE, setPostageData, setSavingPostage)}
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

      {/* 3. Guide Intro Section (Comprendre avant de partir & Repères) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-guide-intro">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">3. Comprendre avant de partir (Guide Intro & Repères essentiels)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_desert_festival_guide_intro', guideIntroData, setSavingGuideIntro); }} className="space-y-4">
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
              onClick={() => resetSection('page_desert_festival_guide_intro', DEFAULT_GUIDE_INTRO, setGuideIntroData, setSavingGuideIntro)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Guide Intro Theme & Styling */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="mb-4">
            <h4 className="font-semibold text-gray-800">Comprendre avant de partir (Guide Intro & Repères essentiels) Theme & Styling</h4>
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
                  factsContainer: 'Bandeau Sombre Repères / Facts Container (Fond sombre #2f3434, padding, etc.)',
                  fact1Item: 'Point 1 : Conteneur / Box',
                  fact1Label: 'Point 1 : Titre / Label',
                  fact1Value: 'Point 1 : Valeur',
                  fact2Item: 'Point 2 : Conteneur / Box',
                  fact2Label: 'Point 2 : Titre / Label',
                  fact2Value: 'Point 2 : Valeur',
                  fact3Item: 'Point 3 : Conteneur / Box',
                  fact3Label: 'Point 3 : Titre / Label (ex: Avant de réserver)',
                  fact3Value: 'Point 3 : Valeur (ex: Vérifier la date, les accès...)'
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

      {/* 4. Sommaire de lecture (Navigation Links) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-sommaire">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">4. Sommaire de lecture (Liens d’ancrage)</h3>
        <p className="text-sm text-gray-500 mb-4">Définissez les 10 liens du sommaire affichés sous l'introduction.</p>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_desert_festival_nav', navData, setSavingNav); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {navData.map((item, idx) => (
              <div key={idx} className="p-3 border rounded-lg bg-gray-50 flex flex-col gap-2">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Lien #{idx + 1}</span>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Libellé (Label)</label>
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
                  <label className="block text-xs text-gray-600 mb-1">Cible / URL (ex: #origines, #quand)</label>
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
              onClick={() => resetSection('page_desert_festival_nav', DEFAULT_NAV, setNavData, setSavingNav)}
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
                  label: 'Sommaire Label ("DANS CETTE PAGE")',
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

      {/* 5. Articles de destination (Origines, Quand, Traditions, etc.) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-articles">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">5. Articles & Récits d’Festival du désert (Contenu éditorial principal)</h3>
            <p className="text-sm text-gray-500">Modifiez le contenu textuel et les images de chaque article affiché sur <code>/desert-festival</code>.</p>
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_desert_festival_articles', articlesData, setSavingArticles); }} className="space-y-6">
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
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #3 — Ce que l'on peut voir et comprendre (#traditions)</h4>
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
                <label className="block text-xs font-semibold text-gray-600 mb-1">Auteur / Source</label>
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
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #6 — Du calendrier solaire au ciel des villes (#le-deroulement)</h4>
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
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #7 — Comment vivre la journée à Jaisalmer (#les-lieux)</h4>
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
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #8 — Saveurs et gestes à connaître (#reperes-pratiques)</h4>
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

          {/* Article 11: Un voyage, pas seulement un événement */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #11 — Un voyage, pas seulement un événement (#lecture-2)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                <input
                  type="text"
                  value={articlesData.split?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, split: { ...articlesData.split, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Paragraphe 1</label>
                <textarea
                  value={articlesData.split?.desc1 || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, split: { ...articlesData.split, desc1: e.target.value } })}
                  rows="3"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Paragraphe 2</label>
                <textarea
                  value={articlesData.split?.desc2 || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, split: { ...articlesData.split, desc2: e.target.value } })}
                  rows="3"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
            </div>
          </div>

          {/* Article 12: Le Regard Indeora / Contexte */}
          <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
            <h4 className="font-semibold text-gray-800 text-sm border-b pb-2">Article #12 — Le Regard Indeora (Coulisses & Pour bien le vivre - #lecture-3)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Surtitre gauche (Eyebrow)</label>
                <input
                  type="text"
                  value={articlesData.context?.eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, context: { ...articlesData.context, eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Titre gauche</label>
                <input
                  type="text"
                  value={articlesData.context?.title || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, context: { ...articlesData.context, title: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description gauche</label>
                <textarea
                  value={articlesData.context?.desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, context: { ...articlesData.context, desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Surtitre encadré (Aside Eyebrow)</label>
                <input
                  type="text"
                  value={articlesData.context?.aside_eyebrow || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, context: { ...articlesData.context, aside_eyebrow: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Texte du lien encadré</label>
                <input
                  type="text"
                  value={articlesData.context?.aside_link_text || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, context: { ...articlesData.context, aside_link_text: e.target.value } })}
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description encadrée (Aside)</label>
                <textarea
                  value={articlesData.context?.aside_desc || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, context: { ...articlesData.context, aside_desc: e.target.value } })}
                  rows="2"
                  className="w-full px-3 py-1.5 border rounded text-sm bg-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">URL du lien encadré</label>
                <input
                  type="text"
                  value={articlesData.context?.aside_link_url || ''}
                  onChange={(e) => setArticlesData({ ...articlesData, context: { ...articlesData.context, aside_link_url: e.target.value } })}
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
              onClick={() => resetSection('page_desert_festival_articles', DEFAULT_ARTICLES, setArticlesData, setSavingArticles)}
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

      {/* 6. Section Call To Action (Et si nous en parlions ?) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-cta">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">6. Section CTA : Et si nous en parlions ?</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_desert_festival_cta', ctaData, setSavingCta); }} className="space-y-4">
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
              onClick={() => resetSection('page_desert_festival_cta', DEFAULT_CTA, setCtaData, setSavingCta)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* CTA Theme & Styling */}
        <div className="mt-8 pt-6 border-t border-gray-200 space-y-6">
          <h4 className="font-semibold text-gray-800 text-md">CTA Theme & Styling</h4>
          {Object.keys(DEFAULT_CTA_THEME).map((element) => (
            <HeroThemeControls
              key={element}
              title={{
                section: 'CTA Section Wrapper (.page-cta)',
                eyebrow: 'CTA Eyebrow Text (.eyebrow)',
                title: 'CTA Title Text (h2)',
                desc: 'CTA Description Paragraph (<p>)',
                button: 'CTA Button Link (.button.gold)'
              }[element] || element}
              value={{ ...DEFAULT_CTA_THEME[element], ...(ctaTheme[element] || {}) }}
              onChange={(field, value) => setCtaTheme(prev => ({ ...prev, [element]: { ...(prev[element] || {}), [field]: value } }))}
            />
          ))}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              disabled={savingCtaTheme}
              onClick={() => saveSection('page_desert_festival_theme_cta', ctaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingCtaTheme ? 'Enregistrement...' : 'Enregistrer CTA Theme'}
            </button>
            <button
              type="button"
              disabled={savingCtaTheme}
              onClick={() => resetSection('page_desert_festival_theme_cta', DEFAULT_CTA_THEME, setCtaTheme, setSavingCtaTheme)}
              className="px-6 py-2.5 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm disabled:opacity-50"
            >
              Réinitialiser CTA Theme
            </button>
          </div>
        </div>
      </div>

      {/* 7. Section Why Indeora */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8" id="admin-why">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">7. Section Why : Pourquoi voyager avec Indeora ?</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSection('page_desert_festival_why', whyData, setSavingWhy); }} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Surtitre (Eyebrow)</label>
              <input
                type="text"
                value={whyData.eyebrow}
                onChange={(e) => setWhyData({ ...whyData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Titre Début</label>
              <input
                type="text"
                value={whyData.title_start}
                onChange={(e) => setWhyData({ ...whyData, title_start: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Titre Accent (Italique)</label>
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
              onClick={() => resetSection('page_desert_festival_why', DEFAULT_WHY, setWhyData, setSavingWhy)}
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
              onClick={() => saveSection('page_desert_festival_theme_why', whyTheme, setSavingWhyTheme)}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              {savingWhyTheme ? 'Enregistrement...' : 'Enregistrer Why Theme'}
            </button>
            <button
              type="button"
              disabled={savingWhyTheme}
              onClick={() => resetSection('page_desert_festival_theme_why', DEFAULT_WHY_THEME, setWhyTheme, setSavingWhyTheme)}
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

export default DesertFestivalAdminPage;
