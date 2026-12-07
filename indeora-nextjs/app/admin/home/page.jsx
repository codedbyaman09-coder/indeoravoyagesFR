'use client';

import { useState, useEffect, useRef } from 'react';
import HomeThemeManagement from './HomeThemeManagement';

const DEFAULT_HERO = {
  eyebrow: 'INDEORA VOYAGES · AGENCE LOCALE FRANCOPHONE',
  title1: "L'Inde,",
  title2: 'intensément vôtre.',
  desc1: "Des palais à l'intimité d'un village.",
  desc2: "L'exception se vit, elle ne se ressemble pas.",
  btnText: 'Explorer les itinéraires',
  btnLink: '/voyages',
  bgImage: '/hero-reference-opt-1600.webp',
};

const DEFAULT_WELCOME = {
  postcardImg: '/postcard-natural.webp',
  promise1Img: '/promise-compass-sketch.png',
  promise1Title: 'Où vous voulez',
  promise1Desc: 'Des régions iconiques aux trésors méconnus, nous créons votre itinéraire idéal.',
  promise2Img: '/promise-calendar-sketch.png',
  promise2Title: 'Quand vous voulez',
  promise2Desc: 'Nous adaptons votre voyage au bon moment, selon vos envies.',
  promise3Img: '/promise-notebook-sketch.png',
  promise3Title: 'Comme vous aimez voyager',
  promise3Desc: 'Aventure, culture, nature ou bien-être : un voyage à votre image.',
};

const DEFAULT_INTRO = {
  title: "L'Inde, au-delà du premier regard.",
  paragraph1: "L'Inde attire par ses palais, ses paysages et ses traditions. Elle se découvre aussi dans un atelier, autour d'un thé, dans les rues d'une petite ville. Pour comprendre un lieu, il faut parfois ralentir, écouter et laisser une rencontre prendre sa place.",
  paragraph2: "Depuis 2012, j'accompagne des voyageurs francophones à travers l'Inde. Avec l'équipe Indeora, nous partageons notre connaissance du terrain pour vous aider à choisir vos régions, comprendre les étapes et préparer un voyage qui respecte votre curiosité et votre rythme.",
  authorText: "Vishnu Swami · Fondateur et guide francophone",
  authorLink: "/a-propos"
};

const DEFAULT_COLLECTION = {
  eyebrow: "LA COLLECTION INDEORA",
  title1: "Trois voyages. ",
  title2: "Une infinité de possibles.",
  desc1: "Un point de départ, jamais un cadre figé.",
  desc2: "Chaque histoire s'écrit avec vous.",
  linkText: "Voir toute la collection",
  linkUrl: "/voyages",
  trip1: {
    url: "/rajasthan", img: "/jaipur-opt-960.webp", imgAlt: "Le Hawa Mahal à Jaipur", imgLabel: "RAJASTHAN",
    smallText: "15 JOURS · CULTURE & RENCONTRES", title: "De palais en villages", itinerary: "Delhi · Mandawa · Bikaner · Jodhpur · Udaipur · Jaipur · Agra", dataJourney: "rajasthan"
  },
  trip2: {
    url: "/parfums-du-sud", img: "/kerala-opt-960.webp", imgAlt: "Les backwaters bordés de palmiers au Kerala", imgLabel: "KERALA & TAMIL NADU",
    smallText: "12 JOURS · NATURE & CULTURE", title: "Les parfums du Sud", itinerary: "Chennai · Pondichéry · Madurai · Thekkady · Backwaters · Kochi", dataJourney: "sud"
  },
  trip3: {
    url: "/triangle-or-tigres", img: "/taj-opt-960.webp", imgAlt: "Le Taj Mahal et ses jardins à Agra", imgLabel: "TRIANGLE D'OR & FAUNE",
    smallText: "9 JOURS · PALAIS & VIE SAUVAGE", title: "Le Taj Mahal & les tigres", itinerary: "Delhi · Agra · Ranthambore · Pachewar · Jaipur", dataJourney: "triangle"
  }
};

const DEFAULT_DESTINATIONS = {
  eyebrow: "UN PAYS. MILLE MONDES.",
  title1: "Quelle Inde ",
  title2: "vous appelle ?",
  linkText: "TOUTES LES DESTINATIONS",
  linkUrl: "/destinations",
  dest1: {
    url: "/inde-du-nord", img: "/jaipur-opt-960.webp", imgAlt: "Façade du Hawa Mahal à Jaipur",
    smallText: "01 / PALAIS & RENCONTRES", title: "Le Nord, royal.", subtitle: "Rajasthan & Triangle d'or"
  },
  dest2: {
    url: "/inde-du-sud", img: "/kerala-opt-960.webp", imgAlt: "Canaux et palmiers du Kerala",
    smallText: "02 / NATURE & CULTURES", title: "Le Sud, sensible.", subtitle: "Kerala & Tamil Nadu"
  },
  other1: { url: "/himalaya-ladakh", text: "Himalaya & Ladakh", rightText: "Grands espaces" },
  other2: { url: "/gange-spiritualite", text: "Le Gange & la spiritualité", rightText: "Cultures vivantes" }
};

const DEFAULT_INSPIRATION = {
  eyebrow: "LES SAISONS DE L'INDE",
  title1: "Une fête. ",
  title2: "Mille émotions.",
  desc: "Holi, Diwali, Onam : choisissez un moment qui vous touche, nous dessinons le voyage autour.",
  btnText: "Trouver mon inspiration",
  btnUrl: "/inspirations",
  img: "/holi-opt-960.webp",
  imgAlt: "Deux participantes à Holi entourées de poudres colorées",
  imgSubtitle: "Holi · Le printemps en couleurs",
  imgUrl: "/holi"
};

const DEFAULT_EDITORIAL = {
  row1: {
    img: "/kerala-original-opt-770.webp",
    title: "Prendre le temps de découvrir.",
    desc1: "Prendre le temps d'un thé partagé, d'un marché qui s'éveille, d'un paysage qui ne demande rien d'autre que d'être regardé.",
    desc2: "Nous imaginons des voyages où le temps retrouve sa place, où chaque étape laisse la possibilité d'observer, d'échanger et de ressentir.",
    linkText: "Comprendre nos itinéraires",
    linkUrl: "/voyages"
  },
  row2: {
    img: "/artisan-reference-opt-946.webp",
    title: "Rencontrer une Inde vivante.",
    desc1: "Quitter les itinéraires tracés pour rencontrer les artisans, les familles et les lieux qui donnent une âme à l'Inde.",
    desc2: "Ce sont souvent les rencontres les plus simples qui deviennent les souvenirs les plus précieux : un atelier, une maison, un marché ou une conversation inattendue.",
    linkText: "Lire notre approche du voyage",
    linkUrl: "/esprit-indeora"
  }
};

const DEFAULT_FEELING = {
  eyebrow: "VOYAGER PAR ENVIE",
  title1: "Plus qu'un lieu. ",
  title2: "Une façon de ressentir.",
  desc1: "Ce que vous aimez vivre nous aide",
  desc2: "à dessiner ce que vous allez découvrir.",
  item1: { url: "/experiences", title: "Rencontrer.", desc: "Ateliers, marchés et savoir-faire.", tag: "Culture & rencontres" },
  item2: { url: "/yoga-ayurveda", title: "Respirer.", desc: "Du temps pour retrouver son rythme.", tag: "Yoga & bien-être" },
  item3: { url: "/triangle-or-tigres", title: "S'émerveiller.", desc: "Le patrimoine et la vie sauvage.", tag: "Nature & découverte" },
  item4: { url: "/parfums-du-sud", title: "Ralentir.", desc: "Au fil de l'eau, au gré des rencontres.", tag: "Voyager autrement" }
};

const DEFAULT_NOTEBOOK = {
  eyebrow: "LE CARNET INDEORA · AVANT LE DÉPART",
  title1: "Comprendre l'Inde.",
  title2: " Puis trouver votre chemin.",
  desc: "Des réponses pour choisir avec confiance, à votre rythme. Commencez par les questions qui comptent pour vous.",
  item1: { url: "/quand-partir-inde", tag: "LES SAISONS", title: "Quand partir en Inde ?", desc: "Lire les repères par région avant de fixer vos dates.", linkText: "Consulter le guide" },
  item2: { url: "/premier-voyage-inde", tag: "LES PREMIERS REPÈRES", title: "Par où commencer ?", desc: "Choisir un parcours cohérent pour une première découverte.", linkText: "Lire nos conseils" },
  item3: { url: "/conseils-pratiques", tag: "LA PRÉPARATION", title: "Les questions du quotidien.", desc: "Organisation, communication et habitudes de voyage.", linkText: "Ouvrir le carnet pratique" }
};

const DEFAULT_DETAILS = {
  eyebrow: "LE VOYAGE SE JOUE DANS LES DÉTAILS",
  title: "Quand chaque choix trouve sa juste place.",
  desc: "Une halte bien placée, une adresse choisie avec soin,\nun itinéraire qui respire : ce sont les détails silencieux\nqui rendent un voyage inoubliable.",
  item1: { img: "/detail-rhythm.jpg", imgAlt: "Un train traverse les paysages de l'Inde", title: "Des étapes qui laissent du temps", desc: "Nous accordons les étapes aux saisons, aux distances et à votre manière de voyager, pour que chaque journée reste légère." },
  item2: { img: "/jaipur-opt-960.webp", imgAlt: "L'architecture de Jaipur, entre patrimoine et caractère", title: "Des nuits avec du caractère", desc: "Maisons de caractère, hôtels de charme et adresses choisies pour leur atmosphère, leur accueil et leur histoire." },
  item3: { img: "/guide-reference-opt-942.webp", imgAlt: "Un accompagnement attentif, au fil des découvertes", title: "Une organisation expliquée", desc: "Transferts, visites et temps libres s'enchaînent naturellement. Une organisation précise, pour un voyage qui semble évident." },
  ctaText: "PARLONS DE VOTRE VOYAGE",
  ctaUrl: "/creer-mon-voyage"
};

const DEFAULT_FOUNDER = {
  img: "/vishnu-original-opt-960.webp",
  imgAlt: "Vishnu Swami au bureau Indeora",
  eyebrow: "VOTRE PREMIER LIEN AVEC L'INDE",
  title1: "Bonjour, ",
  title2: "je suis Vishnu.",
  desc1: "Je vis au Rajasthan et j'accompagne des voyageurs francophones en Inde depuis 2012. Mon envie : vous faire découvrir les lieux que vous rêvez de voir, et ceux que vous n'auriez pas trouvés seul.",
  desc2: "Avec Xavier, Priya et Shiv Lal, nous préparons votre voyage avec la même attention, de notre premier échange à votre retour.",
  name: "Vishnu Swami",
  role: "Fondateur · Indeora Voyages",
  ctaText: "ÉCHANGER AVEC NOTRE ÉQUIPE",
  ctaUrl: "mailto:bonjour@indeoravoyages.com?subject=Parlons%20de%20mon%20voyage"
};

const DEFAULT_PROCESS = {
  eyebrow: "LE SUR-MESURE, SIMPLEMENT",
  title1: "Vous rêvez. ",
  title2: "Nous dessinons.",
  ctaText: "COMMENÇONS LA CONVERSATION",
  ctaUrl: "/creer-mon-voyage",
  item1: { title: "À l'écoute de vos envies.", desc: "Vos envies, vos dates, vos compagnons de voyage. Nous commençons par vous écouter." },
  item2: { title: "Une proposition qui vous ressemble.", desc: "Étapes, rythme et adresses : nous affinons ensemble votre itinéraire et votre devis." },
  item3: { title: "L'Inde, avec nous à vos côtés.", desc: "Une équipe locale et une assistance francophone pendant votre voyage." }
};

const DEFAULT_REVIEWS = {
  eyebrow: "ILS ONT VÉCU L'INDE AVEC NOUS",
  title1: "Leurs voyages. ",
  title2: "Leurs mots.",
  googleText: "Lire les avis Google",
  googleUrl: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo",
  trustpilotText: "Lire les avis Trustpilot",
  trustpilotUrl: "https://fr.trustpilot.com/review/indeoravoyages.com",
  reviewsList: [
    { text: "Le guide et le chauffeur étaient tout aussi parfaits.", author: "Fanny Cabé", detail: "Kerala · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
    { text: "Un super séjour de 13 jours avec un groupe de 8 femmes.", author: "Marie Constans", detail: "Voyage en groupe · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
    { text: "15 jours merveilleusement préparés et guidés.", author: "Hélène Thiercelin", detail: "Voyage sur mesure · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
    { text: "Grâce à eux, nous avons vécu un voyage unique, authentique et parfaitement organisé.", author: "Carole Vidal", detail: "Hors des sentiers battus · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
    { text: "Tout a été parfait 🤩 Je recommande vivement 👍😊", author: "Olivia Ruiz", detail: "Bengale occidental · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
    { text: "Excellente agence de voyages je conseille entièrement.", author: "Daniela Cadenas León", detail: "Inde du Nord · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
    { text: "Vishnu est un guide très expérimenté et passionné", author: "Florence Thépot", detail: "Tamil Nadu & Kerala · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
    { text: "Sublime voyage avec Vishnu", author: "Sarah Morier", detail: "Découverte de l'Inde · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" }
  ]
};

const DEFAULT_NUMBERS = {
  eyebrow: "INDEORA EN QUELQUES MOTS",
  item1: { title: "Depuis 2012", desc1: "Des voyages et des rencontres,", desc2: "depuis plus de dix ans." },
  item2: { title: "24h/24", desc1: "Une assistance francophone", desc2: "pendant votre voyage." },
  item3: { title: "100 % sur mesure", desc1: "Des itinéraires imaginés", desc2: "pour vous." },
  item4: { title: "France & Inde", desc1: "Deux cultures, une même", desc2: "passion du voyage." }
};

const DEFAULT_CONTACT = {
  noteGreeting: "À vous les voyageurs,",
  noteBody1: "Merci de faire de vos rêves une si belle réalité.",
  noteBody2: "L'Inde nous rappelle chaque jour l'essentiel :",
  noteBody3: "la richesse d'un voyage se trouve dans les rencontres.",
  noteSignoff1: "À bientôt en Inde,",
  noteSignoff2: "Vishnu & l'équipe Indeora",
  title1: "Et si l'Inde devenait ",
  title2: "votre histoire ?",
  subtitle: "Partagez vos envies. Nous imaginons la suite ensemble.",
  ctaText: "PARLONS DE VOTRE VOYAGE",
  ctaUrl: "/creer-mon-voyage"
};

const DEFAULT_WHY = {
  eyebrow: "L'ATTENTION INDEORA",
  title1: "Pourquoi voyager ",
  title2: "avec Indeora ?",
  ctaText: "Rencontrer notre équipe",
  ctaUrl: "/a-propos",
  item1: { title: "Experts locaux", desc: "Nos spécialistes du voyage connaissent l'Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques." },
  item2: { title: "Voyages sur mesure", desc: "Chaque itinéraire est conçu autour de vos centres d'intérêt, de votre style de voyage et de votre rythme." },
  item3: { title: "Guides privés", desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones." },
  item4: { title: "Assistance voyage 24h/24 et 7j/7", desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci." }
};

export default function AdminHomePage() {
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [welcomeData, setWelcomeData] = useState(DEFAULT_WELCOME);
  const [introData, setIntroData] = useState(DEFAULT_INTRO);
  const [collectionData, setCollectionData] = useState(DEFAULT_COLLECTION);
  const [destinationsData, setDestinationsData] = useState(DEFAULT_DESTINATIONS);
  const [inspirationData, setInspirationData] = useState(DEFAULT_INSPIRATION);
  const [editorialData, setEditorialData] = useState(DEFAULT_EDITORIAL);
  const [feelingData, setFeelingData] = useState(DEFAULT_FEELING);
  const [notebookData, setNotebookData] = useState(DEFAULT_NOTEBOOK);
  const [detailsData, setDetailsData] = useState(DEFAULT_DETAILS);
  const [founderData, setFounderData] = useState(DEFAULT_FOUNDER);
  const [processData, setProcessData] = useState(DEFAULT_PROCESS);
  const [reviewsData, setReviewsData] = useState(DEFAULT_REVIEWS);
  const [numbersData, setNumbersData] = useState(DEFAULT_NUMBERS);
  const [contactData, setContactData] = useState(DEFAULT_CONTACT);
  const [whyData, setWhyData] = useState(DEFAULT_WHY);

  const [loading, setLoading] = useState(true);
  const [savingHero, setSavingHero] = useState(false);
  const [savingWelcome, setSavingWelcome] = useState(false);
  const [savingIntro, setSavingIntro] = useState(false);
  const [savingCollection, setSavingCollection] = useState(false);
  const [savingDestinations, setSavingDestinations] = useState(false);
  const [savingInspiration, setSavingInspiration] = useState(false);
  const [savingEditorial, setSavingEditorial] = useState(false);
  const [savingFeeling, setSavingFeeling] = useState(false);
  const [savingNotebook, setSavingNotebook] = useState(false);
  const [savingDetails, setSavingDetails] = useState(false);
  const [savingFounder, setSavingFounder] = useState(false);
  const [savingProcess, setSavingProcess] = useState(false);
  const [savingReviews, setSavingReviews] = useState(false);
  const [savingNumbers, setSavingNumbers] = useState(false);
  const [savingContact, setSavingContact] = useState(false);
  const [savingWhy, setSavingWhy] = useState(false);

  // Gallery Picker Modal State
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [activePickerCallback, setActivePickerCallback] = useState(null);

  const openGalleryModal = (onSelectImage) => {
    setActivePickerCallback(() => onSelectImage);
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

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/settings?key=home_hero').then(r => r.json()),
      fetch('/api/admin/settings?key=home_welcome').then(r => r.json()),
      fetch('/api/admin/settings?key=home_intro').then(r => r.json()),
      fetch('/api/admin/settings?key=home_collection').then(r => r.json()),
      fetch('/api/admin/settings?key=home_destinations').then(r => r.json()),
      fetch('/api/admin/settings?key=home_inspiration').then(r => r.json()),
      fetch('/api/admin/settings?key=home_editorial').then(r => r.json()),
      fetch('/api/admin/settings?key=home_feeling').then(r => r.json()),
      fetch('/api/admin/settings?key=home_notebook').then(r => r.json()),
      fetch('/api/admin/settings?key=home_details').then(r => r.json()),
      fetch('/api/admin/settings?key=home_founder').then(r => r.json()),
      fetch('/api/admin/settings?key=home_process').then(r => r.json()),
      fetch('/api/admin/settings?key=home_reviews').then(r => r.json()),
      fetch('/api/admin/settings?key=home_numbers').then(r => r.json()),
      fetch('/api/admin/settings?key=home_contact').then(r => r.json()),
      fetch('/api/admin/settings?key=home_why').then(r => r.json())
    ]).then(([heroRes, welcomeRes, introRes, colRes, destRes, inspRes, editRes, feelRes, noteRes, detRes, foundRes, procRes, revRes, numRes, contRes, whyRes]) => {
      if (heroRes.success && heroRes.data) {
        try { setHeroData(JSON.parse(heroRes.data)); } catch (e) { }
      }
      if (welcomeRes.success && welcomeRes.data) {
        try { setWelcomeData(JSON.parse(welcomeRes.data)); } catch (e) { }
      }
      if (introRes.success && introRes.data) {
        try { setIntroData(JSON.parse(introRes.data)); } catch (e) { }
      }
      if (colRes.success && colRes.data) {
        try { setCollectionData(JSON.parse(colRes.data)); } catch (e) { }
      }
      if (destRes.success && destRes.data) {
        try { setDestinationsData(JSON.parse(destRes.data)); } catch (e) { }
      }
      if (inspRes.success && inspRes.data) {
        try { setInspirationData(JSON.parse(inspRes.data)); } catch (e) { }
      }
      if (editRes.success && editRes.data) {
        try { setEditorialData(JSON.parse(editRes.data)); } catch (e) { }
      }
      if (feelRes.success && feelRes.data) {
        try { setFeelingData(JSON.parse(feelRes.data)); } catch (e) { }
      }
      if (noteRes.success && noteRes.data) {
        try { setNotebookData(JSON.parse(noteRes.data)); } catch (e) { }
      }
      if (detRes.success && detRes.data) {
        try { setDetailsData(JSON.parse(detRes.data)); } catch (e) { }
      }
      if (foundRes.success && foundRes.data) {
        try { setFounderData(JSON.parse(foundRes.data)); } catch (e) { }
      }
      if (procRes.success && procRes.data) {
        try { setProcessData(JSON.parse(procRes.data)); } catch (e) { }
      }
      if (revRes.success && revRes.data) {
        try { setReviewsData(JSON.parse(revRes.data)); } catch (e) { }
      }
      if (numRes.success && numRes.data) {
        try { setNumbersData(JSON.parse(numRes.data)); } catch (e) { }
      }
      if (contRes.success && contRes.data) {
        try { setContactData(JSON.parse(contRes.data)); } catch (e) { }
      }
      if (whyRes.success && whyRes.data) {
        try { setWhyData(JSON.parse(whyRes.data)); } catch (e) { }
      }
      setLoading(false);
    });
  }, []);

  const handleHeroChange = (e) => setHeroData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleWelcomeChange = (e) => setWelcomeData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleIntroChange = (e) => setIntroData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleNestedChange = (e, setter) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [key1, key2] = name.split('.');
      setter(prev => ({ ...prev, [key1]: { ...prev[key1], [key2]: value } }));
    } else {
      setter(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCollectionChange = (e) => handleNestedChange(e, setCollectionData);
  const handleDestinationsChange = (e) => handleNestedChange(e, setDestinationsData);
  const handleInspirationChange = (e) => setInspirationData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleEditorialChange = (e) => handleNestedChange(e, setEditorialData);
  const handleFeelingChange = (e) => handleNestedChange(e, setFeelingData);
  const handleNotebookChange = (e) => handleNestedChange(e, setNotebookData);
  const handleDetailsChange = (e) => handleNestedChange(e, setDetailsData);
  const handleFounderChange = (e) => setFounderData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleProcessChange = (e) => handleNestedChange(e, setProcessData);
  const handleNumbersChange = (e) => handleNestedChange(e, setNumbersData);
  const handleContactChange = (e) => setContactData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleWhyChange = (e) => handleNestedChange(e, setWhyData);

  const handleReviewsChange = (e) => setReviewsData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleReviewItemChange = (index, field, value) => {
    setReviewsData(prev => {
      const newList = [...prev.reviewsList];
      newList[index] = { ...newList[index], [field]: value };
      return { ...prev, reviewsList: newList };
    });
  };

  const addReview = () => {
    setReviewsData(prev => ({
      ...prev,
      reviewsList: [...prev.reviewsList, { text: "", author: "", detail: "", link: "" }]
    }));
  };

  const removeReview = (indexToRemove) => {
    setReviewsData(prev => ({
      ...prev,
      reviewsList: prev.reviewsList.filter((_, index) => index !== indexToRemove)
    }));
  };

  const saveSettings = async (key, data, setSaving) => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value: JSON.stringify(data) }),
      });
      if (res.ok) alert(`${key} updated successfully!`);
      else alert(`Failed to update ${key}.`);
    } catch (error) {
      alert(`Error updating ${key}.`);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e, stateSetter, keyName) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        stateSetter(prev => ({ ...prev, [keyName]: data.url }));
        alert('Image uploaded successfully!');
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading image.');
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8 h-full overflow-y-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Home Page Management</h1>

      {/* Hero Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Hero Section (Banner)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_hero', heroData, setSavingHero); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow Text</label><input type="text" name="eyebrow" value={heroData.eyebrow} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label><input type="text" name="btnText" value={heroData.btnText} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title Line 1</label><input type="text" name="title1" value={heroData.title1} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title Line 2</label><input type="text" name="title2" value={heroData.title2} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Description Line 1</label><input type="text" name="desc1" value={heroData.desc1} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" /></div>
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Description Line 2</label><input type="text" name="desc2" value={heroData.desc2} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Button Link</label><input type="text" name="btnLink" value={heroData.btnLink} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Background Image</label>
              <div className="flex flex-wrap items-center gap-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setHeroData, 'bgImage')} className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setHeroData(prev => ({ ...prev, bgImage: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  Choose Gallery
                </button>
              </div>
              {heroData.bgImage && (
                <div className="mt-2 relative inline-block">
                  <img src={heroData.bgImage} alt="Preview" className="h-20 object-cover rounded border" />
                  <span className="text-xs text-gray-500 block truncate max-w-xs">{heroData.bgImage}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingHero} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingHero ? 'Saving...' : 'Save Hero Section'}
            </button>
            <button type="button" onClick={() => setHeroData(DEFAULT_HERO)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Hero Section
            </button>
          </div>
        </form>
      </div>
      <HomeThemeManagement />


      {/* Welcome Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Welcome Section (Promises / Postcard)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_welcome', welcomeData, setSavingWelcome); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Promise 1 */}
            <div className="p-4 border rounded-lg bg-gray-50">
              <h4 className="font-semibold text-gray-700 mb-4">Promise 1</h4>
              <div className="space-y-3">
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name="promise1Title" value={welcomeData.promise1Title} onChange={handleWelcomeChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description</label><textarea name="promise1Desc" value={welcomeData.promise1Desc} onChange={handleWelcomeChange} className="w-full px-3 py-2 text-sm border rounded" rows="2"></textarea></div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Icon Upload</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setWelcomeData, 'promise1Img')} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setWelcomeData(prev => ({ ...prev, promise1Img: url })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {welcomeData.promise1Img && <img src={welcomeData.promise1Img} alt="Icon" className="h-10 mt-2 object-contain" />}
                </div>
              </div>
            </div>

            {/* Promise 2 */}
            <div className="p-4 border rounded-lg bg-gray-50">
              <h4 className="font-semibold text-gray-700 mb-4">Promise 2</h4>
              <div className="space-y-3">
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name="promise2Title" value={welcomeData.promise2Title} onChange={handleWelcomeChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description</label><textarea name="promise2Desc" value={welcomeData.promise2Desc} onChange={handleWelcomeChange} className="w-full px-3 py-2 text-sm border rounded" rows="2"></textarea></div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Icon Upload</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setWelcomeData, 'promise2Img')} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setWelcomeData(prev => ({ ...prev, promise2Img: url })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {welcomeData.promise2Img && <img src={welcomeData.promise2Img} alt="Icon" className="h-10 mt-2 object-contain" />}
                </div>
              </div>
            </div>

            {/* Promise 3 */}
            <div className="p-4 border rounded-lg bg-gray-50">
              <h4 className="font-semibold text-gray-700 mb-4">Promise 3</h4>
              <div className="space-y-3">
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name="promise3Title" value={welcomeData.promise3Title} onChange={handleWelcomeChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description</label><textarea name="promise3Desc" value={welcomeData.promise3Desc} onChange={handleWelcomeChange} className="w-full px-3 py-2 text-sm border rounded" rows="2"></textarea></div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Icon Upload</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setWelcomeData, 'promise3Img')} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setWelcomeData(prev => ({ ...prev, promise3Img: url })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {welcomeData.promise3Img && <img src={welcomeData.promise3Img} alt="Icon" className="h-10 mt-2 object-contain" />}
                </div>
              </div>
            </div>

            {/* Postcard */}
            <div className="p-4 border rounded-lg bg-gray-50">
              <h4 className="font-semibold text-gray-700 mb-4">Postcard Image</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Upload Postcard</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setWelcomeData, 'postcardImg')} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setWelcomeData(prev => ({ ...prev, postcardImg: url })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {welcomeData.postcardImg && <img src={welcomeData.postcardImg} alt="Postcard" className="h-20 mt-2 object-cover rounded" />}
                </div>
              </div>
            </div>

          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingWelcome} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingWelcome ? 'Saving...' : 'Save Welcome Section'}
            </button>
            <button type="button" onClick={() => setWelcomeData(DEFAULT_WELCOME)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Welcome Section
            </button>
          </div>
        </form>
      </div>

      {/* Introduction Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Introduction Section (About)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_intro', introData, setSavingIntro); }} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Heading / Title</label>
              <input type="text" name="title" value={introData.title} onChange={handleIntroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paragraph 1</label>
              <textarea name="paragraph1" value={introData.paragraph1} onChange={handleIntroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" rows="3" required></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paragraph 2</label>
              <textarea name="paragraph2" value={introData.paragraph2} onChange={handleIntroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" rows="3"></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Author / Signature Text</label>
                <input type="text" name="authorText" value={introData.authorText} onChange={handleIntroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Author Link</label>
                <input type="text" name="authorLink" value={introData.authorLink} onChange={handleIntroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingIntro} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingIntro ? 'Saving...' : 'Save Introduction Section'}
            </button>
            <button type="button" onClick={() => setIntroData(DEFAULT_INTRO)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Introduction Section
            </button>
          </div>
        </form>
      </div>

      {/* Collection / Voyages Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Collection Section (Voyages)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_collection', collectionData, setSavingCollection); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={collectionData.eyebrow} onChange={handleCollectionChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={collectionData.title1} onChange={handleCollectionChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={collectionData.title2} onChange={handleCollectionChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description 1</label><input type="text" name="desc1" value={collectionData.desc1} onChange={handleCollectionChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description 2</label><input type="text" name="desc2" value={collectionData.desc2} onChange={handleCollectionChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Link Text</label><input type="text" name="linkText" value={collectionData.linkText} onChange={handleCollectionChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Link URL</label><input type="text" name="linkUrl" value={collectionData.linkUrl} onChange={handleCollectionChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['trip1', 'trip2', 'trip3'].map((tripKey, index) => (
              <div key={tripKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Trip {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${tripKey}.title`} value={collectionData[tripKey].title} onChange={handleCollectionChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">URL / Link</label><input type="text" name={`${tripKey}.url`} value={collectionData[tripKey].url} onChange={handleCollectionChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Image Label</label><input type="text" name={`${tripKey}.imgLabel`} value={collectionData[tripKey].imgLabel} onChange={handleCollectionChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Small Text</label><input type="text" name={`${tripKey}.smallText`} value={collectionData[tripKey].smallText} onChange={handleCollectionChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Itinerary</label><input type="text" name={`${tripKey}.itinerary`} value={collectionData[tripKey].itinerary} onChange={handleCollectionChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Image Upload</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input type="file" accept="image/*" onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const formData = new FormData();
                        formData.append('image', file);
                        const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
                        const data = await res.json();
                        if (data.success) {
                          setCollectionData(prev => ({ ...prev, [tripKey]: { ...prev[tripKey], img: data.url } }));
                        }
                      }} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setCollectionData(prev => ({ ...prev, [tripKey]: { ...prev[tripKey], img: url } })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {collectionData[tripKey].img && <img src={collectionData[tripKey].img} alt="preview" className="h-20 object-cover mt-2 rounded border" />}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingCollection} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingCollection ? 'Saving...' : 'Save Collection Section'}
            </button>
            <button type="button" onClick={() => setCollectionData(DEFAULT_COLLECTION)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Collection Section
            </button>
          </div>
        </form>
      </div>

      {/* Destinations Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Destinations Section (Visual Atlas)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_destinations', destinationsData, setSavingDestinations); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={destinationsData.eyebrow} onChange={handleDestinationsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={destinationsData.title1} onChange={handleDestinationsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={destinationsData.title2} onChange={handleDestinationsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Link Text</label><input type="text" name="linkText" value={destinationsData.linkText} onChange={handleDestinationsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Link URL</label><input type="text" name="linkUrl" value={destinationsData.linkUrl} onChange={handleDestinationsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {['dest1', 'dest2'].map((destKey, index) => (
              <div key={destKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Main Destination {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${destKey}.title`} value={destinationsData[destKey].title} onChange={handleDestinationsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Subtitle / Regions</label><input type="text" name={`${destKey}.subtitle`} value={destinationsData[destKey].subtitle} onChange={handleDestinationsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Eyebrow / Category</label><input type="text" name={`${destKey}.smallText`} value={destinationsData[destKey].smallText} onChange={handleDestinationsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">URL / Link</label><input type="text" name={`${destKey}.url`} value={destinationsData[destKey].url} onChange={handleDestinationsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Background Image Upload</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input type="file" accept="image/*" onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const formData = new FormData();
                        formData.append('image', file);
                        const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
                        const data = await res.json();
                        if (data.success) {
                          setDestinationsData(prev => ({ ...prev, [destKey]: { ...prev[destKey], img: data.url } }));
                        }
                      }} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setDestinationsData(prev => ({ ...prev, [destKey]: { ...prev[destKey], img: url } })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {destinationsData[destKey].img && <img src={destinationsData[destKey].img} alt="preview" className="h-20 object-cover mt-2 rounded border" />}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['other1', 'other2'].map((otherKey, index) => (
              <div key={otherKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Other Destination {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Text</label><input type="text" name={`${otherKey}.text`} value={destinationsData[otherKey].text} onChange={handleDestinationsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Right Text (Tag)</label><input type="text" name={`${otherKey}.rightText`} value={destinationsData[otherKey].rightText} onChange={handleDestinationsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">URL / Link</label><input type="text" name={`${otherKey}.url`} value={destinationsData[otherKey].url} onChange={handleDestinationsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingDestinations} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingDestinations ? 'Saving...' : 'Save Destinations Section'}
            </button>
            <button type="button" onClick={() => setDestinationsData(DEFAULT_DESTINATIONS)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Destinations Section
            </button>
          </div>
        </form>
      </div>

      {/* Inspiration Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Inspiration Section (Seasons/Holi)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_inspiration', inspirationData, setSavingInspiration); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={inspirationData.eyebrow} onChange={handleInspirationChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={inspirationData.title1} onChange={handleInspirationChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={inspirationData.title2} onChange={handleInspirationChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><input type="text" name="desc" value={inspirationData.desc} onChange={handleInspirationChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label><input type="text" name="btnText" value={inspirationData.btnText} onChange={handleInspirationChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Button URL</label><input type="text" name="btnUrl" value={inspirationData.btnUrl} onChange={handleInspirationChange} className="w-full px-4 py-2 border rounded-lg" required /></div>

            <div className="md:col-span-2 border-t pt-4 mt-2">
              <h4 className="font-semibold text-gray-700 mb-4">Inspiration Image Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Image Subtitle</label><input type="text" name="imgSubtitle" value={inspirationData.imgSubtitle} onChange={handleInspirationChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Image Link URL</label><input type="text" name="imgUrl" value={inspirationData.imgUrl} onChange={handleInspirationChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input type="file" accept="image/*" onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const formData = new FormData();
                        formData.append('image', file);
                        const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
                        const data = await res.json();
                        if (data.success) {
                          setInspirationData(prev => ({ ...prev, img: data.url }));
                        }
                      }} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setInspirationData(prev => ({ ...prev, img: url })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {inspirationData.img && <img src={inspirationData.img} alt="preview" className="h-20 object-cover mt-2 rounded border" />}
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingInspiration} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingInspiration ? 'Saving...' : 'Save Inspiration Section'}
            </button>
            <button type="button" onClick={() => setInspirationData(DEFAULT_INSPIRATION)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Inspiration Section
            </button>
          </div>
        </form>
      </div>

      {/* Editorial Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Editorial Sections (Images + Text blocks)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_editorial', editorialData, setSavingEditorial); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['row1', 'row2'].map((rowKey, index) => (
              <div key={rowKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Editorial Row {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${rowKey}.title`} value={editorialData[rowKey].title} onChange={handleEditorialChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description Paragraph 1</label><textarea name={`${rowKey}.desc1`} value={editorialData[rowKey].desc1} onChange={handleEditorialChange} className="w-full px-3 py-2 text-sm border rounded" rows="2"></textarea></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description Paragraph 2</label><textarea name={`${rowKey}.desc2`} value={editorialData[rowKey].desc2} onChange={handleEditorialChange} className="w-full px-3 py-2 text-sm border rounded" rows="2"></textarea></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Link Text</label><input type="text" name={`${rowKey}.linkText`} value={editorialData[rowKey].linkText} onChange={handleEditorialChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Link URL</label><input type="text" name={`${rowKey}.linkUrl`} value={editorialData[rowKey].linkUrl} onChange={handleEditorialChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Image Upload</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input type="file" accept="image/*" onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const formData = new FormData();
                        formData.append('image', file);
                        const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
                        const data = await res.json();
                        if (data.success) {
                          setEditorialData(prev => ({ ...prev, [rowKey]: { ...prev[rowKey], img: data.url } }));
                        }
                      }} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setEditorialData(prev => ({ ...prev, [rowKey]: { ...prev[rowKey], img: url } })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {editorialData[rowKey].img && <img src={editorialData[rowKey].img} alt="preview" className="h-20 object-cover mt-2 rounded border" />}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingEditorial} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingEditorial ? 'Saving...' : 'Save Editorial Sections'}
            </button>
            <button type="button" onClick={() => setEditorialData(DEFAULT_EDITORIAL)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Editorial Sections
            </button>
          </div>
        </form>
      </div>

      {/* Feeling Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Feeling Section (Voyager Par Envie)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_feeling', feelingData, setSavingFeeling); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={feelingData.eyebrow} onChange={handleFeelingChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={feelingData.title1} onChange={handleFeelingChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={feelingData.title2} onChange={handleFeelingChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 1</label><input type="text" name="desc1" value={feelingData.desc1} onChange={handleFeelingChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 2</label><input type="text" name="desc2" value={feelingData.desc2} onChange={handleFeelingChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {['item1', 'item2', 'item3', 'item4'].map((itemKey, index) => (
              <div key={itemKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Feeling Item {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${itemKey}.title`} value={feelingData[itemKey].title} onChange={handleFeelingChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description</label><input type="text" name={`${itemKey}.desc`} value={feelingData[itemKey].desc} onChange={handleFeelingChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Tag (Bold Text)</label><input type="text" name={`${itemKey}.tag`} value={feelingData[itemKey].tag} onChange={handleFeelingChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">URL / Link</label><input type="text" name={`${itemKey}.url`} value={feelingData[itemKey].url} onChange={handleFeelingChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingFeeling} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingFeeling ? 'Saving...' : 'Save Feeling Section'}
            </button>
            <button type="button" onClick={() => setFeelingData(DEFAULT_FEELING)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Feeling Section
            </button>
          </div>
        </form>
      </div>

      {/* Notebook Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Notebook Section (Le Carnet Indeora)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_notebook', notebookData, setSavingNotebook); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={notebookData.eyebrow} onChange={handleNotebookChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={notebookData.title1} onChange={handleNotebookChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={notebookData.title2} onChange={handleNotebookChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><input type="text" name="desc" value={notebookData.desc} onChange={handleNotebookChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['item1', 'item2', 'item3'].map((itemKey, index) => (
              <div key={itemKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Notebook Link {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Tag (Eyebrow)</label><input type="text" name={`${itemKey}.tag`} value={notebookData[itemKey].tag} onChange={handleNotebookChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${itemKey}.title`} value={notebookData[itemKey].title} onChange={handleNotebookChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description</label><input type="text" name={`${itemKey}.desc`} value={notebookData[itemKey].desc} onChange={handleNotebookChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Link Text (Bold)</label><input type="text" name={`${itemKey}.linkText`} value={notebookData[itemKey].linkText} onChange={handleNotebookChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">URL</label><input type="text" name={`${itemKey}.url`} value={notebookData[itemKey].url} onChange={handleNotebookChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingNotebook} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingNotebook ? 'Saving...' : 'Save Notebook Section'}
            </button>
            <button type="button" onClick={() => setNotebookData(DEFAULT_NOTEBOOK)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Notebook Section
            </button>
          </div>
        </form>
      </div>

      {/* Details Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Details Section (Le Voyage Se Joue Dans Les Détails)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_details', detailsData, setSavingDetails); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={detailsData.eyebrow} onChange={handleDetailsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label><input type="text" name="title" value={detailsData.title} onChange={handleDetailsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Description (Use Enter for new lines)</label><textarea name="desc" value={detailsData.desc} onChange={handleDetailsChange} className="w-full px-4 py-2 border rounded-lg" rows="4" required></textarea></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 border-b pb-6">
            {['item1', 'item2', 'item3'].map((itemKey, index) => (
              <div key={itemKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Detail Card {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${itemKey}.title`} value={detailsData[itemKey].title} onChange={handleDetailsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description</label><textarea name={`${itemKey}.desc`} value={detailsData[itemKey].desc} onChange={handleDetailsChange} className="w-full px-3 py-2 text-sm border rounded" rows="3"></textarea></div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Image URL</label>
                  <input type="text" name={`${itemKey}.img`} value={detailsData[itemKey].img} onChange={handleDetailsChange} className="w-full px-3 py-2 text-sm border rounded" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Image Upload</label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const formData = new FormData();
                          formData.append('image', file);
                          try {
                            const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
                            const data = await res.json();
                            if (data.success) {
                              setDetailsData(prev => ({
                                ...prev,
                                [itemKey]: {
                                  ...prev[itemKey],
                                  img: data.url
                                }
                              }));
                              alert('Image uploaded successfully!');
                            } else {
                              alert('Upload failed: ' + (data.message || 'Unknown error'));
                            }
                          } catch (error) {
                            alert('Error uploading image.');
                          }
                        }} 
                        className="hidden" 
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setDetailsData(prev => ({
                        ...prev,
                        [itemKey]: {
                          ...prev[itemKey],
                          img: url
                        }
                      })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  {detailsData[itemKey]?.img && (
                    <div className="mt-2">
                      <img src={detailsData[itemKey].img} alt="Preview" className="h-16 w-auto object-cover rounded border" />
                    </div>
                  )}
                </div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Image Alt</label><input type="text" name={`${itemKey}.imgAlt`} value={detailsData[itemKey].imgAlt} onChange={handleDetailsChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA Text</label><input type="text" name="ctaText" value={detailsData.ctaText} onChange={handleDetailsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA Link URL</label><input type="text" name="ctaUrl" value={detailsData.ctaUrl} onChange={handleDetailsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingDetails} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingDetails ? 'Saving...' : 'Save Details Section'}
            </button>
            <button type="button" onClick={() => setDetailsData(DEFAULT_DETAILS)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Details Section
            </button>
          </div>
        </form>
      </div>

      {/* Founder Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Founder Section (Vishnu)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_founder', founderData, setSavingFounder); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={founderData.eyebrow} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={founderData.title1} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={founderData.title2} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div></div>
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 1</label><textarea name="desc1" value={founderData.desc1} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" rows="3" required></textarea></div>
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Description Paragraph 2</label><textarea name="desc2" value={founderData.desc2} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" rows="3" required></textarea></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Founder Name</label><input type="text" name="name" value={founderData.name} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Founder Role</label><input type="text" name="role" value={founderData.role} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA Text</label><input type="text" name="ctaText" value={founderData.ctaText} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA Link URL (mailto:)</label><input type="text" name="ctaUrl" value={founderData.ctaUrl} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input type="text" name="img" value={founderData.img} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg mb-2" required />
              <div className="flex flex-wrap items-center gap-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setFounderData, 'img')} className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setFounderData(prev => ({ ...prev, img: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>🖼️</span> Choose Gallery
                </button>
              </div>
              {founderData.img && (
                <div className="mt-2 relative inline-block">
                  <img src={founderData.img} alt="Preview" className="h-20 object-cover rounded border" />
                  <span className="text-xs text-gray-500 block truncate max-w-xs">{founderData.img}</span>
                </div>
              )}
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Image Alt Text</label><input type="text" name="imgAlt" value={founderData.imgAlt} onChange={handleFounderChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingFounder} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingFounder ? 'Saving...' : 'Save Founder Section'}
            </button>
            <button type="button" onClick={() => setFounderData(DEFAULT_FOUNDER)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Founder Section
            </button>
          </div>
        </form>
      </div>

      {/* Process Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Process Section (Le Sur-Mesure, Simplement)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_process', processData, setSavingProcess); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={processData.eyebrow} onChange={handleProcessChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={processData.title1} onChange={handleProcessChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={processData.title2} onChange={handleProcessChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA Text</label><input type="text" name="ctaText" value={processData.ctaText} onChange={handleProcessChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA Link URL</label><input type="text" name="ctaUrl" value={processData.ctaUrl} onChange={handleProcessChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['item1', 'item2', 'item3'].map((itemKey, index) => (
              <div key={itemKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Process Step {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${itemKey}.title`} value={processData[itemKey].title} onChange={handleProcessChange} className="w-full px-3 py-2 text-sm border rounded" /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description</label><textarea name={`${itemKey}.desc`} value={processData[itemKey].desc} onChange={handleProcessChange} className="w-full px-3 py-2 text-sm border rounded" rows="3"></textarea></div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingProcess} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingProcess ? 'Saving...' : 'Save Process Section'}
            </button>
            <button type="button" onClick={() => setProcessData(DEFAULT_PROCESS)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Process Section
            </button>
          </div>
        </form>
      </div>

      {/* Reviews Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Reviews Section (Témoignages)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_reviews', reviewsData, setSavingReviews); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={reviewsData.eyebrow} onChange={handleReviewsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={reviewsData.title1} onChange={handleReviewsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={reviewsData.title2} onChange={handleReviewsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Google Reviews Text</label><input type="text" name="googleText" value={reviewsData.googleText} onChange={handleReviewsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Google Reviews URL</label><input type="text" name="googleUrl" value={reviewsData.googleUrl} onChange={handleReviewsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Trustpilot Reviews Text</label><input type="text" name="trustpilotText" value={reviewsData.trustpilotText} onChange={handleReviewsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Trustpilot Reviews URL</label><input type="text" name="trustpilotUrl" value={reviewsData.trustpilotUrl} onChange={handleReviewsChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-semibold text-gray-700">Reviews Carousel ({reviewsData.reviewsList.length} Items)</h4>
              <button type="button" onClick={addReview} className="px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded hover:bg-blue-100 transition">
                + Add Review
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviewsData.reviewsList.map((review, index) => (
                <div key={index} className="p-4 border rounded-lg bg-gray-50 space-y-3 relative">
                  <div className="flex justify-between items-center mb-2">
                    <h5 className="text-sm font-medium text-gray-700">Review {index + 1}</h5>
                    <button type="button" onClick={() => removeReview(index)} className="text-red-500 hover:text-red-700 text-sm font-medium">
                      Delete
                    </button>
                  </div>
                  <div><label className="block text-xs font-medium text-gray-500 mb-1">Author</label><input type="text" value={review.author} onChange={(e) => handleReviewItemChange(index, 'author', e.target.value)} className="w-full px-3 py-2 text-sm border rounded" required /></div>
                  <div><label className="block text-xs font-medium text-gray-500 mb-1">Text Quote</label><textarea value={review.text} onChange={(e) => handleReviewItemChange(index, 'text', e.target.value)} className="w-full px-3 py-2 text-sm border rounded" rows="2" required></textarea></div>
                  <div><label className="block text-xs font-medium text-gray-500 mb-1">Detail (e.g. Region · Extrait)</label><input type="text" value={review.detail} onChange={(e) => handleReviewItemChange(index, 'detail', e.target.value)} className="w-full px-3 py-2 text-sm border rounded" required /></div>
                  <div><label className="block text-xs font-medium text-gray-500 mb-1">Link URL</label><input type="text" value={review.link} onChange={(e) => handleReviewItemChange(index, 'link', e.target.value)} className="w-full px-3 py-2 text-sm border rounded" required /></div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingReviews} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingReviews ? 'Saving...' : 'Save Reviews Section'}
            </button>
            <button type="button" onClick={() => setReviewsData(DEFAULT_REVIEWS)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Reviews Section
            </button>
          </div>
        </form>
      </div>

      {/* Numbers Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Numbers Section (En Quelques Mots)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_numbers', numbersData, setSavingNumbers); }} className="space-y-6">
          <div className="mb-6 border-b pb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label>
            <input type="text" name="eyebrow" value={numbersData.eyebrow} onChange={(e) => setNumbersData(prev => ({ ...prev, eyebrow: e.target.value }))} className="w-full px-4 py-2 border rounded-lg max-w-md" required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['item1', 'item2', 'item3', 'item4'].map((itemKey, index) => (
              <div key={itemKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Item {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${itemKey}.title`} value={numbersData[itemKey].title} onChange={handleNumbersChange} className="w-full px-3 py-2 text-sm border rounded" required /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description Line 1</label><input type="text" name={`${itemKey}.desc1`} value={numbersData[itemKey].desc1} onChange={handleNumbersChange} className="w-full px-3 py-2 text-sm border rounded" required /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description Line 2</label><input type="text" name={`${itemKey}.desc2`} value={numbersData[itemKey].desc2} onChange={handleNumbersChange} className="w-full px-3 py-2 text-sm border rounded" required /></div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingNumbers} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingNumbers ? 'Saving...' : 'Save Numbers Section'}
            </button>
            <button type="button" onClick={() => setNumbersData(DEFAULT_NUMBERS)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Numbers Section
            </button>
          </div>
        </form>
      </div>

      {/* Contact Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Section (Et si l'Inde devenait...)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_contact', contactData, setSavingContact); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div className="md:col-span-2"><h4 className="font-semibold text-gray-700">Postcard (Closing Note)</h4></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Greeting</label><input type="text" name="noteGreeting" value={contactData.noteGreeting} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Body Line 1</label><input type="text" name="noteBody1" value={contactData.noteBody1} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Body Line 2</label><input type="text" name="noteBody2" value={contactData.noteBody2} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Body Line 3</label><input type="text" name="noteBody3" value={contactData.noteBody3} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Signoff 1</label><input type="text" name="noteSignoff1" value={contactData.noteSignoff1} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Signoff 2 (Author)</label><input type="text" name="noteSignoff2" value={contactData.noteSignoff2} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2"><h4 className="font-semibold text-gray-700">Main Call to Action</h4></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={contactData.title1} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={contactData.title2} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label><input type="text" name="subtitle" value={contactData.subtitle} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA Text</label><input type="text" name="ctaText" value={contactData.ctaText} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA URL</label><input type="text" name="ctaUrl" value={contactData.ctaUrl} onChange={handleContactChange} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingContact} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingContact ? 'Saving...' : 'Save Contact Section'}
            </button>
            <button type="button" onClick={() => setContactData(DEFAULT_CONTACT)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Contact Section
            </button>
          </div>
        </form>
      </div>

      {/* Why Indeora Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Why Indeora Section (L'attention Indeora)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('home_why', whyData, setSavingWhy); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 border-b pb-6">
            <div className="md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow</label><input type="text" name="eyebrow" value={whyData.eyebrow} onChange={(e) => setWhyData(prev => ({ ...prev, eyebrow: e.target.value }))} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 1</label><input type="text" name="title1" value={whyData.title1} onChange={(e) => setWhyData(prev => ({ ...prev, title1: e.target.value }))} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title 2 (Italic)</label><input type="text" name="title2" value={whyData.title2} onChange={(e) => setWhyData(prev => ({ ...prev, title2: e.target.value }))} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA Text</label><input type="text" name="ctaText" value={whyData.ctaText} onChange={(e) => setWhyData(prev => ({ ...prev, ctaText: e.target.value }))} className="w-full px-4 py-2 border rounded-lg" required /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">CTA URL</label><input type="text" name="ctaUrl" value={whyData.ctaUrl} onChange={(e) => setWhyData(prev => ({ ...prev, ctaUrl: e.target.value }))} className="w-full px-4 py-2 border rounded-lg" required /></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['item1', 'item2', 'item3', 'item4'].map((itemKey, index) => (
              <div key={itemKey} className="p-4 border rounded-lg bg-gray-50 space-y-3">
                <h4 className="font-semibold text-gray-700 mb-2">Item {index + 1}</h4>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Title</label><input type="text" name={`${itemKey}.title`} value={whyData[itemKey].title} onChange={handleWhyChange} className="w-full px-3 py-2 text-sm border rounded" required /></div>
                <div><label className="block text-xs font-medium text-gray-500 mb-1">Description</label><textarea name={`${itemKey}.desc`} value={whyData[itemKey].desc} onChange={handleWhyChange} className="w-full px-3 py-2 text-sm border rounded" rows="3" required></textarea></div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Icon/Image</label>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                      {whyData[itemKey].image ? (
                        <img src={whyData[itemKey].image} alt="Icon preview" className="w-12 h-12 object-contain bg-gray-200 rounded p-1 border" />
                      ) : (
                        <div className="w-12 h-12 bg-gray-200 rounded p-1 flex items-center justify-center">
                          <img 
                            src={
                              index === 0 ? '/why-icon-local.svg' : 
                              index === 1 ? '/why-icon-tailored.svg' : 
                              index === 2 ? '/why-icon-guides.svg' : 
                              '/why-icon-assistance.svg'
                            } 
                            alt="Default icon" 
                            className="w-8 h-8 object-contain opacity-50" 
                          />
                        </div>
                      )}
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                          <span>Choose PC</span>
                          <input type="file" accept="image/*" onChange={async (e) => {
                            const file = e.target.files[0];
                            if (!file) return;
                            const formData = new FormData();
                            formData.append('image', file);
                            try {
                              const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
                              const data = await res.json();
                              if (data.success) {
                                setWhyData(prev => ({ ...prev, [itemKey]: { ...prev[itemKey], image: data.url } }));
                                alert('Image uploaded successfully!');
                              } else {
                                alert('Upload failed.');
                              }
                            } catch (error) {
                              alert('Error uploading image.');
                            }
                          }} className="hidden" />
                        </label>
                        <button
                          type="button"
                          onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, [itemKey]: { ...prev[itemKey], image: url } })))}
                          className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                        >
                          Choose Gallery
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={savingWhy} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 mt-6">
              {savingWhy ? 'Saving...' : 'Save Why Indeora Section'}
            </button>
            <button type="button" onClick={() => setWhyData(DEFAULT_WHY)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Why Indeora Section
            </button>
          </div>
        </form>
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
                className="px-5 py-2 border rounded-lg text-sm font-medium hover:bg-gray-100 transition text-gray-700"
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
