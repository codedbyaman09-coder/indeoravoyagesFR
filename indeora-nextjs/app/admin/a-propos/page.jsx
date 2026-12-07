'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Default Data Constants
const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', margin: '-102px 0 0 0', padding: '0px', border: '', borderRadius: '', width: '100%', height: '620px' },
  image: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', margin: '0px', padding: '0px' },
  breadcrumbs: { color: '#f5f0e5', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.6', margin: '0px', padding: '0px' },
  content: { backgroundColor: '', margin: '0px', padding: '0px', width: '', maxWidth: '900px' },
  eyebrow: { color: '#ead2a3', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0 0 16px', padding: '0px' },
  title: { color: '#fff8e9', backgroundColor: '', fontSize: '68px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1px', lineHeight: '1.12', margin: '0 0 24px', padding: '0px' },
  desc: { color: '#f4f1e9', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: '', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

function HeroThemeControls({ title, value, onChange }) {
  if (!value) return null;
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
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-3">
      <h5 className="font-semibold text-xs text-gray-700 uppercase tracking-wide mb-3">{title}</h5>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs font-medium text-gray-600 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded bg-white text-xs text-gray-800"
              >
                <option value="">Default</option>
                {choices[field].map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : field.toLowerCase().includes('color') ? (
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={value[field] && value[field].startsWith('#') ? value[field] : '#ffffff'}
                  onChange={(e) => onChange(field, e.target.value)}
                  className="w-8 h-8 rounded border p-0.5 cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={value[field] ?? ''}
                  onChange={(e) => onChange(field, e.target.value)}
                  placeholder="e.g. #fff8e9"
                  className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded bg-white text-xs text-gray-800"
                />
              </div>
            ) : (
              <input
                type="text"
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
                placeholder="e.g. 16px"
                className="w-full px-2.5 py-1.5 border border-gray-300 rounded bg-white text-xs text-gray-800"
              />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

const DEFAULT_HERO = {
  breadcrumbHome: "Accueil",
  breadcrumbDestinations: "Inspirations",
  breadcrumbText: "Votre agence locale en Inde",
  image: "",
  imageAlt: "Votre agence locale en Inde",
  eyebrow: "LA MAISON INDEORA",
  title: "Votre agence locale\nen Inde",
  desc: "Découvrez l’équipe Indeora et notre façon de construire votre voyage en Inde, avec un accompagnement francophone."
};

const DEFAULT_POSTAGE = {
  eyebrow: "VOYAGER AUTREMENT",
  title: "L’Inde commence là où les itinéraires s’arrêtent.",
  desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
};

const DEFAULT_POSTAGE_THEME = {
  section: { backgroundColor: '#f6eedb', margin: '-47px auto 28px', padding: '18px 26px 18px 90px', border: '1px solid #ded1b1', borderRadius: '0px', width: '72.6%', height: '', gap: '25px' },
  copy: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: 'auto', maxWidth: '760px' },
  eyebrow: { color: '#946d3e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2px', lineHeight: '1.6', margin: '0 0 8px', padding: '0px' },
  title: { color: '#244330', backgroundColor: '', fontSize: '25px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.22', margin: '0 0 9px', padding: '0px' },
  desc: { color: '#5a604c', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.55', margin: '0px', padding: '0px' },
  seal: { backgroundColor: '', margin: '0px', padding: '0px', border: '0px', borderRadius: '50%', width: '138px', height: '138px' }
};

const DEFAULT_VIE_LOCALE = {
  // SÉQUENCE SOMBRE 6 ÉCRANS (TEAM SEQUENCE):
  // Écran 1: NOTRE MISSION
  mission_eyebrow: "NOTRE MISSION",
  mission_title: "Vous rapprocher de l’Inde.\nVous laisser la liberté\nde la vivre.",
  mission_desc: "Créer des voyages privés qui associent découverte, rencontres et sérénité. Vous accompagner avec attention, tout en laissant une place à votre curiosité et à votre rythme.",
  mission_scroll_text: "FAITES DÉFILER POUR DÉCOUVRIR LA SUITE",

  // Écran 2: POUR NOS VOYAGEURS
  voyageurs_eyebrow: "POUR NOS VOYAGEURS",
  voyageurs_title: "Partir en confiance.\nVoyager à votre rythme.",
  voyageurs_desc: "Vous offrir une préparation attentive, des interlocuteurs identifiés et une organisation pensée sur place. Vous aider à comprendre votre parcours avant le départ et rester présents pendant votre séjour.",
  voyageurs_link_text: "Parlons de vos envies",
  voyageurs_link_url: "/creer-mon-voyage",
  voyageurs_image: "/artisan-reference-opt-946.webp",
  voyageurs_image_alt: "Artisan imprimeur sur textile en Inde",

  // Écran 3: POUR LES PERSONNES QUI VOUS ACCUEILLENT
  accueillent_eyebrow: "POUR LES PERSONNES QUI VOUS ACCUEILLENT",
  accueillent_title: "Des partenariats durables,\nancrés sur le terrain.",
  accueillent_desc: "Travailler avec des chauffeurs, des guides et des hôtes que nous connaissons personnellement. Veiller à une rémunération juste, au respect de chacun et à des relations de confiance qui rendent chaque étape plus chaleureuse.",
  accueillent_link_text: "Découvrir notre approche",
  accueillent_link_url: "/creer-mon-voyage",
  accueillent_image: "/driver-reference-opt-946.webp",
  accueillent_image_alt: "Chauffeur professionnel et guide Indeora",

  // Écran 4: VISHNU
  vishnu_role: "FONDATEUR · GUIDE FRANCOPHONE",
  vishnu_title: "Vishnu",
  vishnu_desc1: "Né au Rajasthan, Vishnu a commencé sa carrière comme guide francophone. Passionné par l’histoire de son pays et par la richesse de ses cultures, il a arpenté l’Inde du Nord au Sud, du Ladakh aux rivages du Kerala.",
  vishnu_desc2: "En créant Indeora, son souhait était simple : proposer aux voyageurs francophones une approche authentique, humaine et sans intermédiaire superflu.",
  vishnu_desc3: "Sur place, il supervise l’organisation de chaque séjour avec l’exigence et la chaleur qui le caractérisent.",
  vishnu_link_text: "Échanger avec Vishnu",
  vishnu_link_url: "/creer-mon-voyage",
  vishnu_image: "/vishnu.webp",
  vishnu_image_alt: "Vishnu, co-fondateur Indeora",

  // Écran 5: XAVIER
  xavier_role: "FRANCE · RELATION VOYAGEURS",
  xavier_title: "Xavier",
  xavier_desc1: "Après de nombreux voyages en Inde et un attachement profond pour ce pays, Xavier a rejoint l’aventure Indeora pour assurer le lien direct avec les voyageurs en France et en Europe francophone.",
  xavier_desc2: "À votre écoute dès vos premières interrogations, il vous conseille pour donner forme à votre itinéraire et veille à ce que votre préparation soit fluide et sereine.",
  xavier_image: "",
  xavier_image_alt: "Xavier, relation voyageurs",

  // Écran 6: SHIV LAL
  shiv_role: "CHAUFFEUR ACCOMPAGNATEUR RÉFÉRENT",
  shiv_title: "Shiv Lal",
  shiv_desc1: "Figure incontournable d’Indeora sur les routes du Nord de l’Inde, Shiv Lal accompagne nos voyageurs avec une attention de chaque instant, une conduite exemplaire et une bienveillance rassurante.",
  shiv_desc2: "Sa parfaite connaissance des routes, des villages et des petites adresses secrètes fait de chaque trajet un voyage dans le voyage.",
  shiv_image: "/shiv-lal.webp",
  shiv_image_alt: "Shiv Lal, chauffeur accompagnateur",

  // 1. Notre Équipe (Fond sombre gauche)
  team_eyebrow: "NOTRE ÉQUIPE · INDEORA VOYAGES",
  team_title: "Une agence\nfranco-indienne.\nUne Inde à vivre.",

  // 2. Deux cultures (Bloc blanc droite)
  culture_title: "Deux cultures.\nUne même attention.",
  culture_p1: "Nous vivons en Inde. Nous échangeons en français. Nous imaginons votre voyage avec vous.",
  culture_p2: "Indeora Voyages est une agence locale basée au Rajasthan, dédiée aux voyageurs francophones. Notre travail consiste à faire le lien entre vos envies et les réalités du terrain : choisir les régions, accorder les étapes à votre rythme et préparer les détails qui vous permettent de profiter du voyage.",
  culture_p3: "Découvrir l’Inde peut susciter autant d’enthousiasme que de questions. Comment se déplacer ? Quelles distances prévoir ? Avec qui visiter ? Où prendre le temps de s’arrêter ?",
  culture_p4: "Nous vous accompagnons dans ces choix, en français, avec une connaissance vécue du pays. Notre regard franco-indien nous aide à expliquer les différences, à anticiper les besoins et à construire un dialogue simple, dès les premiers échanges.",

  // 3. Notre Histoire + Photo Ladakh
  histoire_eyebrow: "NOTRE HISTOIRE",
  histoire_title: "Depuis 2012,\nune histoire de rencontres.",
  histoire_p1: "L’histoire d’Indeora est liée au parcours de Vishnu, qui travaille dans le tourisme depuis 2012. Des années de guidage, de voyages et de rencontres ont nourri une conviction : un itinéraire réussi ne se mesure pas seulement au nombre de lieux visités.",
  histoire_p2: "Il se reconnaît aussi à une conversation, à une découverte inattendue et au sentiment d’avoir trouvé sa place, le temps d’un voyage.",
  histoire_image: "/ladakh-opt-1600.webp",
  histoire_image_alt: "Photographie au Ladakh",

  // 4. Notre Façon de Travailler + Photo Fort Mehrangarh + Lien
  travail_image: "/state-editorial-rajasthan-960.webp",
  travail_image_alt: "Fort de Mehrangarh à Jodhpur",
  travail_eyebrow: "NOTRE FAÇON DE TRAVAILLER",
  travail_title: "Le sur-mesure\ncommence par l’écoute.",
  travail_intro: "Avant de proposer des étapes, nous cherchons à comprendre votre façon de voyager.",
  travail_p1: "Un premier séjour, un voyage en famille, une envie de nature ou de culture : chaque projet demande des choix différents. Nous ajustons les trajets, les hébergements, les visites et les moments libres autour de ce qui compte pour vous.",
  travail_p2: "Nous vous expliquons aussi les contraintes. Vous pouvez ainsi choisir votre parcours avec des repères clairs.",
  travail_link_text: "Imaginer votre voyage",
  travail_link_url: "/creer-mon-voyage"
};

const DEFAULT_VIE_LOCALE_THEME = {
  section: { backgroundColor: '#303737', margin: '0px', padding: '0px', width: '100%', height: '100vh', gap: '0px' },
  missionKicker: { color: '#b7ad87', fontSize: '10px', fontWeight: '600', letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 24px' },
  missionTitle: { color: '#ffffff', fontSize: '56px', fontWeight: '400', fontFamily: "'Playfair Display', serif", lineHeight: '1.18', letterSpacing: '-0.025em', margin: '0 0 28px', maxWidth: '820px' },
  missionDesc: { color: '#ffffff', fontSize: '13px', fontWeight: '400', lineHeight: '1.85', margin: '0 auto 45px', maxWidth: '620px' },
  missionScrollNotice: { color: '#c4ae73', fontSize: '9px', fontWeight: '600', letterSpacing: '0.18em', textTransform: 'uppercase' },

  voyageursKicker: { color: '#b7ad87', fontSize: '9px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 20px' },
  voyageursTitle: { color: '#ffffff', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", lineHeight: '1.15', letterSpacing: '-0.025em', margin: '0 0 22px' },
  voyageursDesc: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 24px', maxWidth: '480px' },
  voyageursLink: { color: '#b7ad87', fontSize: '11px', textDecoration: 'underline' },
  voyageursImage: { width: '100%', maxWidth: '560px', height: '360px', objectFit: 'cover', borderRadius: '0px' },

  accueillentKicker: { color: '#b7ad87', fontSize: '9px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 20px' },
  accueillentTitle: { color: '#ffffff', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", lineHeight: '1.15', letterSpacing: '-0.025em', margin: '0 0 22px' },
  accueillentDesc: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 24px', maxWidth: '480px' },
  accueillentLink: { color: '#b7ad87', fontSize: '11px', textDecoration: 'underline' },
  accueillentImage: { width: '100%', maxWidth: '560px', height: '360px', objectFit: 'cover', borderRadius: '0px' },

  content: { color: '#ffffff', maxWidth: '510px' },
  title: { color: '#ffffff', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", lineHeight: '1.1', margin: '0 0 24px' },
  desc1: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 12px' },
  desc2: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 12px' },
  desc3: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0 0 20px' },
  image1: { width: '300px', height: '300px', borderRadius: '50%', objectFit: 'cover' }
};

const DEFAULT_PREPARER = {
  eyebrow: "LA CONFIANCE SE CONSTRUIT",
  title: "Pourquoi nous confier votre voyage ?",
  desc1: "Une équipe sur place, des échanges en français, un parcours qui vous ressemble et des interlocuteurs identifiés.",
  box1_title: "Une équipe sur place.",
  box1_desc: "Nous préparons votre séjour depuis l’Inde, en tenant compte des distances, des saisons et des conditions locales.",
  box2_title: "Des échanges en français.",
  box2_desc: "Vous pouvez exprimer vos attentes, poser vos questions et comprendre les choix proposés dans votre langue.",
  box3_title: "Un parcours qui vous ressemble.",
  box3_desc: "Nous construisons votre itinéraire autour de vos centres d’intérêt, de votre confort et du temps dont vous disposez.",
  box4_title: "Des interlocuteurs identifiés.",
  box4_desc: "Vous savez qui prépare votre voyage et qui contacter. Notre équipe vous accompagne avant le départ et pendant le séjour, avec une assistance disponible 24h/24 et 7j/7."
};

const DEFAULT_PREPARER_THEME = {
  section: { backgroundColor: '#1d2220', margin: '0px', padding: '60px 7%', border: '0px none', borderRadius: '0px', width: '100%' },
  eyebrow: { color: '#b7ad87', fontSize: '11px', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', textAlign: 'center', margin: '0 0 12px' },
  title: { color: '#ffffff', fontSize: '42px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '1.1', margin: '0 auto 54px' },
  grid: { gap: '0px' },
  article: { backgroundColor: 'transparent', padding: '0 18px', borderLeft: '1px solid #535b56', borderRadius: '0px' },
  icon: { color: '#c9a24d', width: '34px', height: '34px' },
  articleTitle: { color: '#ffffff', fontSize: '21px', fontWeight: '400', fontFamily: "'Playfair Display', serif", margin: '0 0 12px' },
  articleDesc: { color: '#ffffff', fontSize: '12px', fontWeight: '400', lineHeight: '1.8', margin: '0px' }
};

const DEFAULT_CTA = {
  eyebrow: "DONNONS UNE FORME À VOS ENVIES",
  title: "Votre voyage commence par une conversation.",
  desc: "Parlez-nous de vos envies, de vos dates et de votre façon de voyager. Ensemble, donnons une forme à votre prochaine découverte de l’Inde.",
  buttonText: "Parlons de votre projet",
  buttonLink: "/creer-mon-voyage",
  image: "/varanasi-opt-1600.webp"
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '70px 7% 80px', border: '0px none', borderRadius: '0px', width: '100%' },
  eyebrow: { color: '#ffffff', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px' },
  title: { color: '#ffffff', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '1.2', margin: '0 0 20px' },
  desc: { color: '#ffffff', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', lineHeight: '1.75', margin: '18px 0 25px' },
  button: { color: '#193e35', backgroundColor: '#c5a059', fontSize: '13px', fontWeight: '500', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', lineHeight: '1.6', margin: '0px', padding: '14px 28px', border: '0px none', borderRadius: '0px' }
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
  box4_title: "Assistance 24/7",
  box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
};

const DEFAULT_WHY_THEME = {
  section: { backgroundColor: 'transparent', margin: '0px', padding: '48px 7%', border: '0px none', borderRadius: '0px', width: '100%' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', width: '100%' },
  eyebrow: { color: '#a8762e', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2.5px', lineHeight: '1.6', margin: '0 0 25px' },
  title: { color: '#123f35', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.16', margin: '0px' },
  titleEm: { color: '#123f35', fontStyle: 'italic', fontWeight: '400' },
  link: { color: '#99533f', fontSize: '11px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", letterSpacing: '1.8px', margin: '0px' },
  grid: { backgroundColor: 'transparent', margin: '0px', padding: '0px', gap: '22px' },
  article: { backgroundColor: '#303637', margin: '0px', padding: '28px 24px 32px', border: '1px solid #4a5051', borderRadius: '16px' },
  illustration: { width: '80px', height: '74px', margin: '0 auto 16px' },
  boxTitle: { color: '#ffffff', fontSize: '22px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '1.3', margin: '0 0 12px' },
  boxDesc: { color: '#e2ded6', fontSize: '14px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'center', lineHeight: '1.75', margin: '0px' }
};

export default function AdminAProposPage() {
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
  const [showHeroTheme, setShowHeroTheme] = useState(false);
  const [postageData, setPostageData] = useState(DEFAULT_POSTAGE);
  const [postageTheme, setPostageTheme] = useState(DEFAULT_POSTAGE_THEME);
  const [showPostageTheme, setShowPostageTheme] = useState(false);
  const [vieLocaleData, setVieLocaleData] = useState(DEFAULT_VIE_LOCALE);
  const [vieLocaleTheme, setVieLocaleTheme] = useState(DEFAULT_VIE_LOCALE_THEME);
  const [showVieLocaleTheme, setShowVieLocaleTheme] = useState(false);
  const [preparerData, setPreparerData] = useState(DEFAULT_PREPARER);
  const [preparerTheme, setPreparerTheme] = useState(DEFAULT_PREPARER_THEME);
  const [showPreparerTheme, setShowPreparerTheme] = useState(false);
  const [whyData, setWhyData] = useState(DEFAULT_WHY);
  const [whyTheme, setWhyTheme] = useState(DEFAULT_WHY_THEME);
  const [showWhyTheme, setShowWhyTheme] = useState(false);
  const [ctaData, setCtaData] = useState(DEFAULT_CTA);
  const [ctaTheme, setCtaTheme] = useState(DEFAULT_CTA_THEME);
  const [showCtaTheme, setShowCtaTheme] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resHero, resHeroTheme, resPostage, resPostageTheme, resVie, resVieTheme, resPrep, resPrepTheme, resWhy, resWhyTheme, resCta, resCtaTheme] = await Promise.all([
        fetch('/api/admin/a-propos/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/vie-locale').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/vie-locale-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/preparer').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/preparer-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/why-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/cta').then(r => r.json()).catch(() => null),
        fetch('/api/admin/a-propos/cta-theme').then(r => r.json()).catch(() => null),
      ]);

      if (resHero?.success && resHero.data) setHeroData({ ...DEFAULT_HERO, ...resHero.data });
      if (resHeroTheme?.success && resHeroTheme.data) setHeroTheme({ ...DEFAULT_HERO_THEME, ...resHeroTheme.data });
      if (resPostage?.success && resPostage.data) setPostageData({ ...DEFAULT_POSTAGE, ...resPostage.data });
      if (resPostageTheme?.success && resPostageTheme.data) setPostageTheme({ ...DEFAULT_POSTAGE_THEME, ...resPostageTheme.data });
      if (resVie?.success && resVie.data) setVieLocaleData({ ...DEFAULT_VIE_LOCALE, ...resVie.data });
      if (resVieTheme?.success && resVieTheme.data) setVieLocaleTheme({ ...DEFAULT_VIE_LOCALE_THEME, ...resVieTheme.data });
      if (resPrep?.success && resPrep.data) setPreparerData({ ...DEFAULT_PREPARER, ...resPrep.data });
      if (resPrepTheme?.success && resPrepTheme.data) setPreparerTheme({ ...DEFAULT_PREPARER_THEME, ...resPrepTheme.data });
      if (resWhy?.success && resWhy.data) setWhyData({ ...DEFAULT_WHY, ...resWhy.data });
      if (resWhyTheme?.success && resWhyTheme.data) setWhyTheme({ ...DEFAULT_WHY_THEME, ...resWhyTheme.data });
      if (resCta?.success && resCta.data) setCtaData({ ...DEFAULT_CTA, ...resCta.data });
      if (resCtaTheme?.success && resCtaTheme.data) setCtaTheme({ ...DEFAULT_CTA_THEME, ...resCtaTheme.data });
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (msg, type = 'success') => {
    setMessage({ text: msg, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 4000);
  };

  const saveSection = async (endpoint, payload, sectionName) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/a-propos/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotification(`${sectionName} enregistré avec succès ! Visible sur /a-propos`, 'success');
      } else {
        showNotification(data.message || 'Erreur lors de la sauvegarde.', 'error');
      }
    } catch (err) {
      console.error('Save error:', err);
      showNotification('Erreur réseau lors de la sauvegarde.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      showNotification('Téléchargement de l’image en cours...', 'info');
      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      const imageUrl = data.url || data?.data?.url;
      if (res.ok && imageUrl) {
        callback(imageUrl);
        showNotification('Image uploadée avec succès ! N’oubliez pas d’enregistrer la section.', 'success');
      } else {
        showNotification(data.message || 'Erreur lors de l’upload de l’image.', 'error');
      }
    } catch (err) {
      console.error('Upload error:', err);
      showNotification('Erreur réseau lors du téléchargement de l’image.', 'error');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500 font-medium">Chargement des données de la page À Propos...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans w-full">
      {/* Top Header */}
      <div className="w-full mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
            <Link href="/admin" className="hover:underline">Dashboard</Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">À Propos</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion de la Page À Propos (MVC)</h1>
          <p className="text-sm text-gray-600">Modifiez le contenu ici : les changements sont automatiquement appliqués sur le frontend.</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/a-propos"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition shadow-sm"
          >
            Voir le site en direct ↗
          </a>
        </div>
      </div>

      {/* Alert Notification */}
      {message.text && (
        <div className={`w-full mb-6 p-4 rounded-lg text-sm font-medium transition ${
          message.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
        }`}>
          {message.text}
        </div>
      )}

      {/* Sections stacked sequentially in page order */}
      <div className="w-full space-y-12">
        {/* SECTION 1: HERO & SIGNATURE */}
        <div className="space-y-8">
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
            <h2 className="text-xl font-bold text-gray-900 mb-2">1. Section Hero</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
                <input
                  type="text"
                  value={heroData.eyebrow || ''}
                  onChange={(e) => setHeroData({ ...heroData, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre principal</label>
                <textarea
                  rows="2"
                  value={heroData.title || ''}
                  onChange={(e) => setHeroData({ ...heroData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                ></textarea>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
              <textarea
                rows="2"
                value={heroData.desc || ''}
                onChange={(e) => setHeroData({ ...heroData, desc: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              ></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Image Hero (Upload / Gallery / URL)</label>
                <div className="flex flex-wrap items-center gap-3 p-2 bg-blue-50/50 rounded-lg border border-blue-100 mb-2">
                  <div className="flex-1 min-w-[150px]">
                    <span className="block text-[11px] font-medium text-gray-600 mb-1">Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (url) => setHeroData({ ...heroData, image: url }))}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                    />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setHeroData(prev => ({ ...prev, image: url })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded font-medium text-xs transition flex items-center gap-1 shadow-sm mt-3"
                    >
                      <span>🖼️</span> Choose Gallery
                    </button>
                  </div>
                </div>
                <input
                  type="text"
                  value={heroData.image || ''}
                  onChange={(e) => setHeroData({ ...heroData, image: e.target.value })}
                  placeholder="/ladakh-opt-1600.webp"
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Texte Alternatif de l'image (Alt)</label>
                <input
                  type="text"
                  value={heroData.imageAlt || ''}
                  onChange={(e) => setHeroData({ ...heroData, imageAlt: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Fil d'ariane 1 (Accueil)</label>
                <input
                  type="text"
                  value={heroData.breadcrumbHome || ''}
                  onChange={(e) => setHeroData({ ...heroData, breadcrumbHome: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Fil d'ariane 2 (Destinations)</label>
                <input
                  type="text"
                  value={heroData.breadcrumbDestinations || ''}
                  onChange={(e) => setHeroData({ ...heroData, breadcrumbDestinations: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Fil d'ariane 3 (Texte actuel)</label>
                <input
                  type="text"
                  value={heroData.breadcrumbText || ''}
                  onChange={(e) => setHeroData({ ...heroData, breadcrumbText: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('hero', heroData, 'Contenu Hero')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition text-sm"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer Hero'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser le contenu du Hero aux valeurs par défaut ?')) {
                    setHeroData(DEFAULT_HERO);
                    saveSection('hero', DEFAULT_HERO, 'Contenu Hero (Reset)');
                  }
                }}
                className="px-6 py-2.5 border rounded-lg text-sm text-gray-700 hover:bg-gray-50"
              >
                Réinitialiser Contenu
              </button>
              <button
                type="button"
                onClick={() => setShowHeroTheme(!showHeroTheme)}
                className="px-4 py-2.5 border border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 transition text-sm ml-auto flex items-center gap-2"
              >
                🎨 {showHeroTheme ? 'Masquer Theme & Styling' : 'Theme & Styling'}
              </button>
            </div>

            {/* THEME & STYLING ACCORDION */}
            {showHeroTheme && (
              <div className="mt-6 pt-6 border-t border-indigo-100 bg-indigo-50/40 p-5 rounded-xl space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Hero · Theme & Styling</h3>
                    <p className="text-xs text-gray-600">Personnalisez les couleurs, polices, tailles et espacements du Hero en temps réel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveSection('hero-theme', heroTheme, 'Theme Hero')}
                      disabled={saving}
                      className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-xs shadow-sm"
                    >
                      Enregistrer Theme
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Réinitialiser le style du Hero aux valeurs par défaut ?')) {
                          setHeroTheme(DEFAULT_HERO_THEME);
                          saveSection('hero-theme', DEFAULT_HERO_THEME, 'Theme Hero (Reset)');
                        }
                      }}
                      className="px-4 py-2 border border-gray-300 bg-white rounded-lg text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Reset Theme
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Section Conteneur (Background, Hauteur, Marges)"
                    value={heroTheme.section || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      section: { ...heroTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Image Hero (Object Fit, Position)"
                    value={heroTheme.image || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      image: { ...heroTheme.image, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Fil d’ariane / Breadcrumbs (Couleur, Police)"
                    value={heroTheme.breadcrumbs || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      breadcrumbs: { ...heroTheme.breadcrumbs, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sur-titre / Eyebrow (Couleur, Taille, Espacement)"
                    value={heroTheme.eyebrow || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      eyebrow: { ...heroTheme.eyebrow, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre Principal / H1 (Couleur, Police, Taille, Marges)"
                    value={heroTheme.title || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      title: { ...heroTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Description (Couleur, Taille, Interligne)"
                    value={heroTheme.desc || {}}
                    onChange={(k, v) => setHeroTheme({
                      ...heroTheme,
                      desc: { ...heroTheme.desc, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-indigo-200">
                  <button
                    type="button"
                    onClick={() => saveSection('hero-theme', heroTheme, 'Theme Hero')}
                    disabled={saving}
                    className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-sm shadow-sm"
                  >
                    Enregistrer Theme Hero
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* POSTAGE */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
            <h2 className="text-xl font-bold text-gray-900 mb-2">2. Signature Postage</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                <input
                  type="text"
                  value={postageData.eyebrow || ''}
                  onChange={(e) => setPostageData({ ...postageData, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                <input
                  type="text"
                  value={postageData.title || ''}
                  onChange={(e) => setPostageData({ ...postageData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
              <textarea
                rows="2"
                value={postageData.desc || ''}
                onChange={(e) => setPostageData({ ...postageData, desc: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              ></textarea>
            </div>
            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('postage', postageData, 'Contenu Postage')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition text-sm"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer Postage'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser le contenu du Postage aux valeurs par défaut ?')) {
                    setPostageData(DEFAULT_POSTAGE);
                    saveSection('postage', DEFAULT_POSTAGE, 'Contenu Postage (Reset)');
                  }
                }}
                className="px-6 py-2.5 border rounded-lg text-sm text-gray-700 hover:bg-gray-50"
              >
                Réinitialiser Contenu
              </button>
              <button
                type="button"
                onClick={() => setShowPostageTheme(!showPostageTheme)}
                className="px-4 py-2.5 border border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 transition text-sm ml-auto flex items-center gap-2"
              >
                🎨 {showPostageTheme ? 'Masquer Theme & Styling' : 'Theme & Styling'}
              </button>
            </div>

            {/* THEME & STYLING ACCORDION FOR POSTAGE */}
            {showPostageTheme && (
              <div className="mt-6 pt-6 border-t border-indigo-100 bg-indigo-50/40 p-5 rounded-xl space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Postage · Theme & Styling</h3>
                    <p className="text-xs text-gray-600">Personnalisez les couleurs, le bandeau signature, le cadre et les polices en temps réel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveSection('postage-theme', postageTheme, 'Theme Postage')}
                      disabled={saving}
                      className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-xs shadow-sm"
                    >
                      Enregistrer Theme
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Réinitialiser le style du Postage aux valeurs par défaut ?')) {
                          setPostageTheme(DEFAULT_POSTAGE_THEME);
                          saveSection('postage-theme', DEFAULT_POSTAGE_THEME, 'Theme Postage (Reset)');
                        }
                      }}
                      className="px-4 py-2 border border-gray-300 bg-white rounded-lg text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Reset Theme
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Bandeau Signature / Section (Background, Marges, Bordure, Padding)"
                    value={postageTheme.section || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      section: { ...postageTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Bloc Texte / Copy (Padding, Largeur Max)"
                    value={postageTheme.copy || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      copy: { ...postageTheme.copy, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sur-titre (Couleur, Taille, Espacement)"
                    value={postageTheme.eyebrow || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      eyebrow: { ...postageTheme.eyebrow, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre Principal (Couleur, Police, Taille, Marges)"
                    value={postageTheme.title || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      title: { ...postageTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Description (Couleur, Taille, Interligne)"
                    value={postageTheme.desc || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      desc: { ...postageTheme.desc, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sceau / Timbre Postal (Taille, Bordure, Background)"
                    value={postageTheme.seal || {}}
                    onChange={(k, v) => setPostageTheme({
                      ...postageTheme,
                      seal: { ...postageTheme.seal, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-indigo-200">
                  <button
                    type="button"
                    onClick={() => saveSection('postage-theme', postageTheme, 'Theme Postage')}
                    disabled={saving}
                    className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-sm shadow-sm"
                  >
                    Enregistrer Theme Postage
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 2: SEQUENCE 6 ECRANS (Dark Scroll) */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">3. Notre Équipe & Façon de Travailler (Séquence A Propos)</h2>
              <p className="text-xs text-gray-500">
                Gérez les blocs de présentation de l’équipe, notre histoire et notre façon de travailler sur <code>/a-propos</code>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveSection('vie-locale', vieLocaleData, 'Séquence 6 Écrans')}
                disabled={saving}
                className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-xs shadow flex items-center gap-1.5"
              >
                <span>💾</span>
                <span>{saving ? 'Enregistrement...' : 'Enregistrer la Séquence'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser cette séquence aux valeurs par défaut ?')) {
                    setVieLocaleData(DEFAULT_VIE_LOCALE);
                    saveSection('vie-locale', DEFAULT_VIE_LOCALE, 'Séquence 6 Écrans (Reset)');
                  }
                }}
                disabled={saving}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-xs transition flex items-center gap-1.5"
              >
                <span>↺</span>
                <span>Réinitialiser</span>
              </button>
              <button
                type="button"
                onClick={() => setShowVieLocaleTheme(!showVieLocaleTheme)}
                className="px-3 py-2 border border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
              >
                <span>🎨</span>
                <span>{showVieLocaleTheme ? 'Masquer Thème' : 'Thème & Style'}</span>
              </button>
            </div>
          </div>

                        {/* SÉQUENCE SOMBRE ÉCRAN 1 : NOTRE MISSION */}
            <div className="p-5 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl border border-gray-700 space-y-4 shadow">
              <div className="flex items-center justify-between border-b border-gray-700 pb-2">
                <span className="inline-block px-3 py-1 bg-amber-400/20 text-amber-300 text-xs font-bold rounded">
                  ✦ Écran 1 : NOTRE MISSION (Séquence Défilement Sombre)
                </span>
                <span className="text-xs text-gray-400">Affiché en premier dans la séquence animée</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Sur-titre (Kicker)</label>
                  <input
                    type="text"
                    value={vieLocaleData.mission_eyebrow || ''}
                    placeholder="NOTRE MISSION"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, mission_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Notice Défilement Bas</label>
                  <input
                    type="text"
                    value={vieLocaleData.mission_scroll_text || ''}
                    placeholder="FAITES DÉFILER POUR DÉCOUVRIR LA SUITE"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, mission_scroll_text: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Titre Principal de la Mission (Grand Titre Blanc)</label>
                <textarea
                  rows="3"
                  value={vieLocaleData.mission_title || ''}
                  placeholder={"Vous rapprocher de l’Inde.\nVous laisser la liberté\nde la vivre."}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, mission_title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                ></textarea>
                <span className="text-[11px] text-gray-400">Conseil : sautez une ligne pour découper le titre comme sur l'écran.</span>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Description / Paragraphe de la Mission</label>
                <textarea
                  rows="2"
                  value={vieLocaleData.mission_desc || ''}
                  placeholder="Créer des voyages privés qui associent découverte, rencontres et sérénité..."
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, mission_desc: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                ></textarea>
              </div>
            </div>

            {/* SÉQUENCE SOMBRE ÉCRAN 2 : POUR NOS VOYAGEURS */}
            <div className="p-5 bg-gray-900 text-white rounded-xl border border-gray-700 space-y-4">
              <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-bold rounded">
                Écran 2 : POUR NOS VOYAGEURS
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Sur-titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_eyebrow || ''}
                    placeholder="POUR NOS VOYAGEURS"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_title || ''}
                    placeholder="Partir en confiance."
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={vieLocaleData.voyageurs_desc || ''}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_desc: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Image (Upload / Gallery / URL)</label>
                  <div className="flex flex-wrap items-center gap-2 p-2 bg-gray-800 rounded-lg border border-gray-700 mb-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, voyageurs_image: url }))}
                      className="text-xs text-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, voyageurs_image: url })))}
                      className="px-2.5 py-1 bg-emerald-700 text-white rounded text-xs"
                    >
                      🖼️ Choose Gallery
                    </button>
                  </div>
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_image || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_image: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                  {vieLocaleData.voyageurs_image && <img src={vieLocaleData.voyageurs_image} alt="Preview" className="h-16 mt-2 rounded object-cover" />}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Texte du Lien & URL</label>
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_link_text || ''}
                    placeholder="Parlons de vos envies"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_link_text: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm mb-2"
                  />
                  <input
                    type="text"
                    value={vieLocaleData.voyageurs_link_url || ''}
                    placeholder="/creer-mon-voyage"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, voyageurs_link_url: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* SÉQUENCE SOMBRE ÉCRAN 3 : POUR LES PERSONNES QUI VOUS ACCUEILLENT */}
            <div className="p-5 bg-gray-900 text-white rounded-xl border border-gray-700 space-y-4">
              <span className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded">
                Écran 3 : POUR LES PERSONNES QUI VOUS ACCUEILLENT
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Sur-titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_eyebrow || ''}
                    placeholder="POUR LES PERSONNES QUI VOUS ACCUEILLENT"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Titre</label>
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_title || ''}
                    placeholder="Des partenariats durables"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={vieLocaleData.accueillent_desc || ''}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_desc: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Image (Upload / Gallery / URL)</label>
                  <div className="flex flex-wrap items-center gap-2 p-2 bg-gray-800 rounded-lg border border-gray-700 mb-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, accueillent_image: url }))}
                      className="text-xs text-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, accueillent_image: url })))}
                      className="px-2.5 py-1 bg-emerald-700 text-white rounded text-xs"
                    >
                      🖼️ Choose Gallery
                    </button>
                  </div>
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_image || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_image: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                  {vieLocaleData.accueillent_image && <img src={vieLocaleData.accueillent_image} alt="Preview" className="h-16 mt-2 rounded object-cover" />}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Texte du Lien & URL</label>
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_link_text || ''}
                    placeholder="Découvrir notre approche"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_link_text: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm mb-2"
                  />
                  <input
                    type="text"
                    value={vieLocaleData.accueillent_link_url || ''}
                    placeholder="/creer-mon-voyage"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, accueillent_link_url: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
              </div>
            </div>


            {/* SÉQUENCE SOMBRE ÉCRAN 4 : VISHNU */}
            <div className="p-5 bg-gray-900 text-white rounded-xl border border-gray-700 space-y-4">
              <span className="inline-block px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-bold rounded">
                Écran 4 : VISHNU (Fondateur · Guide Francophone)
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Rôle / Kicker</label>
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_role || ''}
                    placeholder="FONDATEUR · GUIDE FRANCOPHONE"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_role: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Titre</label>
                  <textarea
                    rows="2"
                    value={vieLocaleData.vishnu_title || ''}
                    placeholder={"Bonjour,\nje suis Vishnu."}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Paragraphe 1</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.vishnu_desc1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_desc1: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.vishnu_desc2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_desc2: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Paragraphe 3</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.vishnu_desc3 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_desc3: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-800">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Photo Vishnu</label>
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, vishnu_image: url }))}
                      className="text-xs text-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, vishnu_image: url })))}
                      className="px-2.5 py-1 bg-emerald-700 text-white rounded text-xs"
                    >
                      🖼️ Choose Gallery
                    </button>
                  </div>
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_image || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_image: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                  {vieLocaleData.vishnu_image && <img src={vieLocaleData.vishnu_image} alt="Vishnu" className="h-16 mt-2 rounded object-cover" />}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Lien Vishnu (Texte & URL)</label>
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_link_text || ''}
                    placeholder="En savoir plus"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_link_text: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm mb-2"
                  />
                  <input
                    type="text"
                    value={vieLocaleData.vishnu_link_url || ''}
                    placeholder="/creer-mon-voyage"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, vishnu_link_url: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* SÉQUENCE SOMBRE ÉCRAN 5 : XAVIER */}
            <div className="p-5 bg-gray-900 text-white rounded-xl border border-gray-700 space-y-4">
              <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 text-xs font-bold rounded">
                Écran 5 : XAVIER (France · Relation Voyageurs)
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Rôle / Kicker</label>
                  <input
                    type="text"
                    value={vieLocaleData.xavier_role || ''}
                    placeholder="FRANCE · RELATION VOYAGEURS"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_role: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Titre</label>
                  <textarea
                    rows="2"
                    value={vieLocaleData.xavier_title || ''}
                    placeholder={"Bonjour,\nje suis Xavier."}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Paragraphe 1</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.xavier_desc1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_desc1: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.xavier_desc2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_desc2: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-800">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Photo Xavier (Optionnelle - Monogramme par défaut)</label>
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, xavier_image: url }))}
                      className="text-xs text-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, xavier_image: url })))}
                      className="px-2.5 py-1 bg-emerald-700 text-white rounded text-xs"
                    >
                      🖼️ Choose Gallery
                    </button>
                  </div>
                  <input
                    type="text"
                    value={vieLocaleData.xavier_image || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_image: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                  {vieLocaleData.xavier_image && <img src={vieLocaleData.xavier_image} alt="Xavier" className="h-16 mt-2 rounded object-cover" />}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Monogramme (Si pas de photo)</label>
                  <input
                    type="text"
                    value={vieLocaleData.xavier_monogram || 'X'}
                    placeholder="X"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, xavier_monogram: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* SÉQUENCE SOMBRE ÉCRAN 6 : SHIV LAL */}
            <div className="p-5 bg-gray-900 text-white rounded-xl border border-gray-700 space-y-4">
              <span className="inline-block px-3 py-1 bg-orange-500/20 text-orange-300 text-xs font-bold rounded">
                Écran 6 : SHIV LAL (Inde · Suivi des Dossiers)
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Rôle / Kicker</label>
                  <input
                    type="text"
                    value={vieLocaleData.shiv_role || ''}
                    placeholder="INDE · SUIVI DES DOSSIERS"
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_role: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Titre</label>
                  <textarea
                    rows="2"
                    value={vieLocaleData.shiv_title || ''}
                    placeholder={"Bonjour,\nje suis Shiv Lal."}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Paragraphe 1</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.shiv_desc1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_desc1: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.shiv_desc2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_desc2: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-800">
                <label className="block text-xs font-semibold text-gray-300 mb-1">Photo Shiv Lal</label>
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, shiv_image: url }))}
                    className="text-xs text-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, shiv_image: url })))}
                    className="px-2.5 py-1 bg-emerald-700 text-white rounded text-xs"
                  >
                    🖼️ Choose Gallery
                  </button>
                </div>
                <input
                  type="text"
                  value={vieLocaleData.shiv_image || ''}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, shiv_image: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-900 text-white text-sm"
                />
                {vieLocaleData.shiv_image && <img src={vieLocaleData.shiv_image} alt="Shiv Lal" className="h-16 mt-2 rounded object-cover" />}
              </div>
            </div>

            {/* BLOC 1 : NOTRE ÉQUIPE */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-800 text-white text-xs font-semibold rounded">Bloc 1 : Notre Équipe (Fond sombre gauche)</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
                  <input
                    type="text"
                    value={vieLocaleData.team_eyebrow || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, team_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Titre principal (H1)</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.team_title || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, team_title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* BLOC 2 : DEUX CULTURES */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Bloc 2 : Deux cultures (Bloc blanc droite)</span>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre (H2)</label>
                <textarea
                  rows="2"
                  value={vieLocaleData.culture_title || ''}
                  onChange={(e) => setVieLocaleData({ ...vieLocaleData, culture_title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                ></textarea>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 1</label>
                  <textarea
                    rows="2"
                    value={vieLocaleData.culture_p1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, culture_p1: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.culture_p2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, culture_p2: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 3</label>
                  <textarea
                    rows="2"
                    value={vieLocaleData.culture_p3 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, culture_p3: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 4</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.culture_p4 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, culture_p4: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* BLOC 3 : NOTRE HISTOIRE + PHOTO LADAKH */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Bloc 3 : Notre Histoire (Gauche) + Photo Ladakh (Droite)</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
                  <input
                    type="text"
                    value={vieLocaleData.histoire_eyebrow || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, histoire_eyebrow: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Titre (H2)</label>
                  <textarea
                    rows="2"
                    value={vieLocaleData.histoire_title || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, histoire_title: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 1</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.histoire_p1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, histoire_p1: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.histoire_p2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, histoire_p2: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-200">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Image Droite (Upload / URL)</label>
                  <div className="flex flex-wrap items-center gap-3 p-2 bg-blue-50/50 rounded-lg border border-blue-100 mb-2">
                    <div className="flex-1 min-w-[150px]">
                      <span className="block text-[11px] font-medium text-gray-600 mb-1">Choose PC</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, histoire_image: url }))}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                      />
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, histoire_image: url })))}
                        className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded font-medium text-xs transition flex items-center gap-1 shadow-sm mt-3"
                      >
                        <span>🖼️</span> Choose Gallery
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={vieLocaleData.histoire_image || ''}
                    placeholder="/chemin/image.jpg ou https://..."
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, histoire_image: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                  {vieLocaleData.histoire_image && (
                    <div className="mt-2">
                      <img src={vieLocaleData.histoire_image} alt="Aperçu" className="h-20 w-36 object-cover rounded border" />
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Texte alternatif (Alt)</label>
                  <input
                    type="text"
                    value={vieLocaleData.histoire_image_alt || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, histoire_image_alt: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* BLOC 4 : NOTRE FAÇON DE TRAVAILLER / LE SUR-MESURE */}
            <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 space-y-4">
              <span className="inline-block px-2.5 py-0.5 bg-gray-200 text-gray-700 text-xs font-semibold rounded">Bloc 4 : Notre Façon de Travailler (Photo Gauche + Texte Droite)</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Image Gauche (Upload / URL)</label>
                  <div className="flex flex-wrap items-center gap-3 p-2 bg-blue-50/50 rounded-lg border border-blue-100 mb-2">
                    <div className="flex-1 min-w-[150px]">
                      <span className="block text-[11px] font-medium text-gray-600 mb-1">Choose PC</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, url => setVieLocaleData({ ...vieLocaleData, travail_image: url }))}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                      />
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => setVieLocaleData(prev => ({ ...prev, travail_image: url })))}
                        className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded font-medium text-xs transition flex items-center gap-1 shadow-sm mt-3"
                      >
                        <span>🖼️</span> Choose Gallery
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={vieLocaleData.travail_image || ''}
                    placeholder="/chemin/image.jpg ou https://..."
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_image: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                  {vieLocaleData.travail_image && (
                    <div className="mt-2">
                      <img src={vieLocaleData.travail_image} alt="Aperçu" className="h-20 w-36 object-cover rounded border" />
                    </div>
                  )}
                  <div className="mt-3">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Texte alternatif (Alt)</label>
                    <input
                      type="text"
                      value={vieLocaleData.travail_image_alt || ''}
                      onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_image_alt: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
                    <input
                      type="text"
                      value={vieLocaleData.travail_eyebrow || ''}
                      onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_eyebrow: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Titre (H2)</label>
                    <textarea
                      rows="2"
                      value={vieLocaleData.travail_title || ''}
                      onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_title: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Introduction (Gras)</label>
                    <textarea
                      rows="2"
                      value={vieLocaleData.travail_intro || ''}
                      onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_intro: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-200">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 1</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.travail_p1 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_p1: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Paragraphe 2</label>
                  <textarea
                    rows="3"
                    value={vieLocaleData.travail_p2 || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_p2: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  ></textarea>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-200">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Lien Texte</label>
                  <input
                    type="text"
                    value={vieLocaleData.travail_link_text || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_link_text: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Lien URL</label>
                  <input
                    type="text"
                    value={vieLocaleData.travail_link_url || ''}
                    onChange={(e) => setVieLocaleData({ ...vieLocaleData, travail_link_url: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Save Buttons */}
            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('vie-locale', vieLocaleData, 'Séquence 6 Écrans')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm shadow"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer la Séquence Équipe'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser cette séquence aux valeurs par défaut ?')) {
                    setVieLocaleData(DEFAULT_VIE_LOCALE);
                    saveSection('vie-locale', DEFAULT_VIE_LOCALE, 'Séquence 6 Écrans (Reset)');
                  }
                }}
                disabled={saving}
                className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
              >
                Réinitialiser Contenu
              </button>
              <button
                type="button"
                onClick={() => setShowVieLocaleTheme(!showVieLocaleTheme)}
                className="px-4 py-2.5 border border-indigo-200 bg-indigo-50 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-100 transition text-sm ml-auto flex items-center gap-2"
              >
                🎨 {showVieLocaleTheme ? 'Masquer Theme & Styling' : 'Theme & Styling'}
              </button>
            </div>

            {/* THEME & STYLING ACCORDION FOR VIE LOCALE / 6 PANELS */}
            {showVieLocaleTheme && (
              <div className="mt-6 pt-6 border-t border-indigo-100 bg-indigo-50/40 p-5 rounded-xl space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Séquence Sombre · Theme & Styling</h3>
                    <p className="text-xs text-gray-600">Personnalisez le fond sombre (#303737), les titres dorés/blancs, les polices et espacements des 6 panneaux.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => saveSection('vie-locale-theme', vieLocaleTheme, 'Theme Séquence Sombre')}
                      disabled={saving}
                      className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-xs shadow-sm"
                    >
                      Enregistrer Theme
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Réinitialiser le style de la séquence aux valeurs par défaut ?')) {
                          setVieLocaleTheme(DEFAULT_VIE_LOCALE_THEME);
                          saveSection('vie-locale-theme', DEFAULT_VIE_LOCALE_THEME, 'Theme Séquence Sombre (Reset)');
                        }
                      }}
                      className="px-4 py-2 border border-gray-300 bg-white rounded-lg text-xs text-gray-700 hover:bg-gray-50"
                    >
                      Reset Theme
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Conteneur Global Sombre (Background, Hauteur)"
                    value={vieLocaleTheme.section || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      section: { ...vieLocaleTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 1 (Mission) - Sur-titre Kicker (Couleur, Taille, Espacement)"
                    value={vieLocaleTheme.missionKicker || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      missionKicker: { ...vieLocaleTheme.missionKicker, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 1 (Mission) - Titre H2 (Couleur, Police, Taille, Marges)"
                    value={vieLocaleTheme.missionTitle || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      missionTitle: { ...vieLocaleTheme.missionTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 1 (Mission) - Description (Couleur, Taille, Interligne)"
                    value={vieLocaleTheme.missionDesc || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      missionDesc: { ...vieLocaleTheme.missionDesc, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 1 (Mission) - Notice Défilement (Couleur, Taille)"
                    value={vieLocaleTheme.missionScrollNotice || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      missionScrollNotice: { ...vieLocaleTheme.missionScrollNotice, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 2 (Voyageurs) - Titre H2 (Couleur, Police, Taille)"
                    value={vieLocaleTheme.voyageursTitle || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      voyageursTitle: { ...vieLocaleTheme.voyageursTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 2 (Voyageurs) - Description (Couleur, Taille)"
                    value={vieLocaleTheme.voyageursDesc || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      voyageursDesc: { ...vieLocaleTheme.voyageursDesc, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 2 (Voyageurs) - Photo (Taille, Coins Arrondis)"
                    value={vieLocaleTheme.voyageursImage || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      voyageursImage: { ...vieLocaleTheme.voyageursImage, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 3 (Accueillants) - Titre H2 (Couleur, Police, Taille)"
                    value={vieLocaleTheme.accueillentTitle || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      accueillentTitle: { ...vieLocaleTheme.accueillentTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 3 (Accueillants) - Description (Couleur, Taille)"
                    value={vieLocaleTheme.accueillentDesc || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      accueillentDesc: { ...vieLocaleTheme.accueillentDesc, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneau 3 (Accueillants) - Photo (Taille, Coins Arrondis)"
                    value={vieLocaleTheme.accueillentImage || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      accueillentImage: { ...vieLocaleTheme.accueillentImage, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneaux 4, 5, 6 (Équipe) - Titres Noms (Couleur, Police, Taille)"
                    value={vieLocaleTheme.title || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      title: { ...vieLocaleTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Panneaux 4, 5, 6 (Équipe) - Biographies & Descriptions (Couleur, Taille)"
                    value={vieLocaleTheme.desc1 || {}}
                    onChange={(k, v) => setVieLocaleTheme({
                      ...vieLocaleTheme,
                      desc1: { ...vieLocaleTheme.desc1, [k]: v },
                      desc2: { ...vieLocaleTheme.desc2, [k]: v },
                      desc3: { ...vieLocaleTheme.desc3, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-indigo-200">
                  <button
                    type="button"
                    onClick={() => saveSection('vie-locale-theme', vieLocaleTheme, 'Theme Séquence Sombre')}
                    disabled={saving}
                    className="px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition text-sm shadow-sm"
                  >
                    Enregistrer Theme Séquence Sombre
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 3: CONFIANCE & WHY INDEORA */}
        <div className="space-y-8">
          {/* PREPARER / TRUST */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">4. Pourquoi nous confier votre voyage</h2>
                <p className="text-xs text-gray-500">
                  Section des 4 piliers de confiance sur fond sombre sur <code>/a-propos</code>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => saveSection('preparer', preparerData, 'Pourquoi nous confier votre voyage')}
                  disabled={saving}
                  className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-xs shadow flex items-center gap-1.5"
                >
                  <span>💾</span>
                  <span>{saving ? 'Enregistrement...' : 'Enregistrer'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Voulez-vous réinitialiser cette section aux valeurs par défaut ?')) {
                      setPreparerData(DEFAULT_PREPARER);
                      saveSection('preparer', DEFAULT_PREPARER, 'Pourquoi nous confier votre voyage (Reset)');
                    }
                  }}
                  disabled={saving}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-xs transition flex items-center gap-1.5"
                >
                  <span>↺</span>
                  <span>Réinitialiser</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPreparerTheme(!showPreparerTheme)}
                  className="px-3 py-2 border border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <span>🎨</span>
                  <span>{showPreparerTheme ? 'Masquer Thème' : 'Thème & Style'}</span>
                </button>
              </div>
            </div>

            {/* THEME & STYLING PANEL */}
            {showPreparerTheme && (
              <div className="p-5 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-purple-900 flex items-center gap-2">
                    <span>🎨</span> Thème & Style : 4. Pourquoi nous confier votre voyage
                  </h3>
                  <span className="text-xs text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full">
                    Synchronisé en temps réel avec <code>/a-propos</code>
                  </span>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Section Conteneur (Background, Marges, Bordure, Padding)"
                    value={preparerTheme.section || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      section: { ...preparerTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sur-titre / Kicker (Couleur, Police, Taille, Espacement)"
                    value={preparerTheme.eyebrow || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      eyebrow: { ...preparerTheme.eyebrow, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre Principal (Couleur, Police, Taille, Marges)"
                    value={preparerTheme.title || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      title: { ...preparerTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Grille des Piliers / Grid (Gap, Espacement)"
                    value={preparerTheme.grid || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      grid: { ...preparerTheme.grid, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Cartes des Piliers / Article (Background, Padding, Bordure)"
                    value={preparerTheme.article || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      article: { ...preparerTheme.article, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Icônes SVG des Piliers (Couleur, Taille)"
                    value={preparerTheme.icon || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      icon: { ...preparerTheme.icon, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre de Pilier (Couleur, Police, Taille, Marges)"
                    value={preparerTheme.articleTitle || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      articleTitle: { ...preparerTheme.articleTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Description de Pilier (Couleur, Taille, Interligne)"
                    value={preparerTheme.articleDesc || {}}
                    onChange={(k, v) => setPreparerTheme({
                      ...preparerTheme,
                      articleDesc: { ...preparerTheme.articleDesc, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-purple-200">
                  <button
                    type="button"
                    onClick={() => saveSection('preparer-theme', preparerTheme, 'Thème Pourquoi nous confier')}
                    disabled={saving}
                    className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 text-xs font-semibold shadow"
                  >
                    {saving ? 'Enregistrement...' : 'Enregistrer le Thème'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm('Réinitialiser le style de cette section ?')) {
                        setPreparerTheme(DEFAULT_PREPARER_THEME);
                        saveSection('preparer-theme', DEFAULT_PREPARER_THEME, 'Thème Pourquoi nous confier (Reset)');
                      }
                    }}
                    disabled={saving}
                    className="px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-100 text-xs font-semibold"
                  >
                    Réinitialiser le Thème
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                <input
                  type="text"
                  value={preparerData.eyebrow || ''}
                  onChange={(e) => setPreparerData({ ...preparerData, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
                <input
                  type="text"
                  value={preparerData.title || ''}
                  onChange={(e) => setPreparerData({ ...preparerData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-sm font-bold text-gray-800 mb-3">4 Piliers de Confiance</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { num: 1, defaultTitle: 'Une équipe sur place.' },
                  { num: 2, defaultTitle: 'Des échanges en français.' },
                  { num: 3, defaultTitle: 'Un parcours qui vous ressemble.' },
                  { num: 4, defaultTitle: 'Des interlocuteurs identifiés.' }
                ].map(({ num, defaultTitle }) => (
                  <div key={num} className="p-3 bg-gray-50 rounded-lg border space-y-2">
                    <label className="block text-xs font-semibold text-gray-700">Pilier {num} - {defaultTitle}</label>
                    <input
                      type="text"
                      value={preparerData[`box${num}_title`] || ''}
                      onChange={(e) => setPreparerData({ ...preparerData, [`box${num}_title`]: e.target.value })}
                      placeholder="Titre du pilier"
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    />
                    <textarea
                      rows="2"
                      value={preparerData[`box${num}_desc`] || ''}
                      onChange={(e) => setPreparerData({ ...preparerData, [`box${num}_desc`]: e.target.value })}
                      placeholder="Description du pilier"
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    ></textarea>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('preparer', preparerData, 'Pourquoi nous confier votre voyage')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm shadow"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser cette section aux valeurs par défaut ?')) {
                    setPreparerData(DEFAULT_PREPARER);
                    saveSection('preparer', DEFAULT_PREPARER, 'Pourquoi nous confier votre voyage (Reset)');
                  }
                }}
                disabled={saving}
                className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
              >
                Réinitialiser
              </button>
            </div>
          </div>

          {/* WHY INDEORA */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">5. Les 4 Engagements Indeora</h2>
                <p className="text-xs text-gray-500">
                  Section des engagements et garanties Indeora sur <code>/a-propos</code>.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => saveSection('why', whyData, 'Why Indeora')}
                  disabled={saving}
                  className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-xs shadow flex items-center gap-1.5"
                >
                  <span>💾</span>
                  <span>{saving ? 'Enregistrement...' : 'Enregistrer'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Voulez-vous réinitialiser cette section aux valeurs par défaut ?')) {
                      setWhyData(DEFAULT_WHY);
                      saveSection('why', DEFAULT_WHY, 'Why Indeora (Reset)');
                    }
                  }}
                  disabled={saving}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-xs transition flex items-center gap-1.5"
                >
                  <span>↺</span>
                  <span>Réinitialiser</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowWhyTheme(!showWhyTheme)}
                  className="px-3 py-2 border border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <span>🎨</span>
                  <span>{showWhyTheme ? 'Masquer Thème' : 'Thème & Style'}</span>
                </button>
              </div>
            </div>

            {/* THEME & STYLING PANEL */}
            {showWhyTheme && (
              <div className="p-5 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-purple-900 flex items-center gap-2">
                    <span>🎨</span> Thème & Style : 5. Les 4 Engagements Indeora
                  </h3>
                  <span className="text-xs text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full">
                    Synchronisé en temps réel avec <code>/a-propos</code>
                  </span>
                </div>

                <div className="space-y-4">
                  <HeroThemeControls
                    title="Section Conteneur (Background, Marges, Bordure, Padding)"
                    value={whyTheme.section || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      section: { ...whyTheme.section, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Bloc En-tête / Heading (Margin, Padding)"
                    value={whyTheme.heading || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      heading: { ...whyTheme.heading, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Sur-titre / Eyebrow (Couleur, Police, Taille, Espacement)"
                    value={whyTheme.eyebrow || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      eyebrow: { ...whyTheme.eyebrow, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre Principal (Couleur, Police, Taille, Marges)"
                    value={whyTheme.title || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      title: { ...whyTheme.title, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Texte en Italique / Accent (Couleur, Style)"
                    value={whyTheme.titleEm || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      titleEm: { ...whyTheme.titleEm, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Lien d'équipe (Couleur, Police, Taille, Espacement)"
                    value={whyTheme.link || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      link: { ...whyTheme.link, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Grille des 4 Cartes / Grid (Gap, Espacement)"
                    value={whyTheme.grid || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      grid: { ...whyTheme.grid, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Cartes d'Engagement / Article (Background, Padding, Bordure, Coins arrondis)"
                    value={whyTheme.article || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      article: { ...whyTheme.article, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Illustration / Icône (Taille, Marges)"
                    value={whyTheme.illustration || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      illustration: { ...whyTheme.illustration, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Titre d'Engagement / Box Title (Couleur, Police, Taille)"
                    value={whyTheme.boxTitle || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      boxTitle: { ...whyTheme.boxTitle, [k]: v }
                    })}
                  />

                  <HeroThemeControls
                    title="Description d'Engagement / Box Desc (Couleur, Taille, Interligne)"
                    value={whyTheme.boxDesc || {}}
                    onChange={(k, v) => setWhyTheme({
                      ...whyTheme,
                      boxDesc: { ...whyTheme.boxDesc, [k]: v }
                    })}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-purple-200">
                  <button
                    type="button"
                    onClick={() => saveSection('why-theme', whyTheme, 'Thème Why Indeora')}
                    disabled={saving}
                    className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 text-xs font-semibold shadow"
                  >
                    {saving ? 'Enregistrement...' : 'Enregistrer le Thème'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm('Réinitialiser le style de cette section ?')) {
                        setWhyTheme(DEFAULT_WHY_THEME);
                        saveSection('why-theme', DEFAULT_WHY_THEME, 'Thème Why Indeora (Reset)');
                      }
                    }}
                    disabled={saving}
                    className="px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-100 text-xs font-semibold"
                  >
                    Réinitialiser le Thème
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
                <input
                  type="text"
                  value={whyData.eyebrow || ''}
                  onChange={(e) => setWhyData({ ...whyData, eyebrow: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Texte Lien</label>
                <input
                  type="text"
                  value={whyData.linkText || ''}
                  onChange={(e) => setWhyData({ ...whyData, linkText: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Début du Titre</label>
                <input
                  type="text"
                  value={whyData.title_start || ''}
                  onChange={(e) => setWhyData({ ...whyData, title_start: e.target.value })}
                  placeholder="Pourquoi voyager "
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Titre mis en valeur (Italique)</label>
                <input
                  type="text"
                  value={whyData.title_em || ''}
                  onChange={(e) => setWhyData({ ...whyData, title_em: e.target.value })}
                  placeholder="avec Indeora ?"
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-gray-700 mb-1">URL du Lien</label>
                <input
                  type="text"
                  value={whyData.linkUrl || ''}
                  onChange={(e) => setWhyData({ ...whyData, linkUrl: e.target.value })}
                  placeholder="/a-propos"
                  className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(num => (
                <div key={num} className="p-3 bg-gray-50 rounded-lg border space-y-2">
                  <label className="block text-xs font-semibold text-gray-700">Engagement {num}</label>
                  <input
                    type="text"
                    value={whyData[`box${num}_title`] || ''}
                    onChange={(e) => setWhyData({ ...whyData, [`box${num}_title`]: e.target.value })}
                    placeholder="Titre"
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm font-medium"
                  />
                  <textarea
                    rows="2"
                    value={whyData[`box${num}_desc`] || ''}
                    onChange={(e) => setWhyData({ ...whyData, [`box${num}_desc`]: e.target.value })}
                    placeholder="Description"
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                  ></textarea>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4 border-t">
              <button
                type="button"
                onClick={() => saveSection('why', whyData, 'Why Indeora')}
                disabled={saving}
                className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm shadow"
              >
                {saving ? 'Enregistrement...' : 'Enregistrer Engagements'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser cette section aux valeurs par défaut ?')) {
                    setWhyData(DEFAULT_WHY);
                    saveSection('why', DEFAULT_WHY, 'Why Indeora (Reset)');
                  }
                }}
                disabled={saving}
                className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 4: CTA */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">6. Appel à l'action (CTA)</h2>
              <p className="text-xs text-gray-500">
                Bandeau d'appel à l'action final avec image de fond sur <code>/a-propos</code>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveSection('cta', ctaData, 'CTA')}
                disabled={saving}
                className="px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-xs shadow flex items-center gap-1.5"
              >
                <span>💾</span>
                <span>{saving ? 'Enregistrement...' : 'Enregistrer CTA'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm('Voulez-vous réinitialiser le CTA aux valeurs par défaut ?')) {
                    setCtaData(DEFAULT_CTA);
                    saveSection('cta', DEFAULT_CTA, 'CTA (Reset)');
                  }
                }}
                disabled={saving}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-xs transition flex items-center gap-1.5"
              >
                <span>↺</span>
                <span>Réinitialiser</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCtaTheme(!showCtaTheme)}
                className="px-3 py-2 border border-purple-300 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
              >
                <span>🎨</span>
                <span>{showCtaTheme ? 'Masquer Thème' : 'Thème & Style'}</span>
              </button>
            </div>
          </div>

          {/* THEME & STYLING PANEL */}
          {showCtaTheme && (
            <div className="p-5 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200 space-y-5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-purple-900 flex items-center gap-2">
                  <span>🎨</span> Thème & Style : 6. Appel à l'action (CTA)
                </h3>
                <span className="text-xs text-purple-600 bg-purple-100 px-2.5 py-1 rounded-full">
                  Synchronisé en temps réel avec <code>/a-propos</code>
                </span>
              </div>

              <div className="space-y-4">
                <HeroThemeControls
                  title="Section Conteneur (Background, Marges, Bordure, Padding)"
                  value={ctaTheme.section || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    section: { ...ctaTheme.section, [k]: v }
                  })}
                />

                <HeroThemeControls
                  title="Sur-titre / Eyebrow (Couleur, Police, Taille, Espacement)"
                  value={ctaTheme.eyebrow || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    eyebrow: { ...ctaTheme.eyebrow, [k]: v }
                  })}
                />

                <HeroThemeControls
                  title="Titre Principal (Couleur, Police, Taille, Marges)"
                  value={ctaTheme.title || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    title: { ...ctaTheme.title, [k]: v }
                  })}
                />

                <HeroThemeControls
                  title="Description (Couleur, Police, Taille, Interligne)"
                  value={ctaTheme.desc || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    desc: { ...ctaTheme.desc, [k]: v }
                  })}
                />

                <HeroThemeControls
                  title="Bouton d'Action (Couleur, Background, Padding, Bordure, Rayon)"
                  value={ctaTheme.button || {}}
                  onChange={(k, v) => setCtaTheme({
                    ...ctaTheme,
                    button: { ...ctaTheme.button, [k]: v }
                  })}
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-purple-200">
                <button
                  type="button"
                  onClick={() => saveSection('cta-theme', ctaTheme, 'Thème CTA')}
                  disabled={saving}
                  className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 text-xs font-semibold shadow"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer le Thème'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Réinitialiser le style du CTA ?')) {
                      setCtaTheme(DEFAULT_CTA_THEME);
                      saveSection('cta-theme', DEFAULT_CTA_THEME, 'Thème CTA (Reset)');
                    }
                  }}
                  disabled={saving}
                  className="px-4 py-2 border border-purple-300 text-purple-700 rounded-lg hover:bg-purple-100 text-xs font-semibold"
                >
                  Réinitialiser le Thème
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Sur-titre</label>
              <input
                type="text"
                value={ctaData.eyebrow || ''}
                onChange={(e) => setCtaData({ ...ctaData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Titre</label>
              <input
                type="text"
                value={ctaData.title || ''}
                onChange={(e) => setCtaData({ ...ctaData, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
            <textarea
              rows="2"
              value={ctaData.desc || ''}
              onChange={(e) => setCtaData({ ...ctaData, desc: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
            ></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Texte du bouton</label>
              <input
                type="text"
                value={ctaData.buttonText || ''}
                onChange={(e) => setCtaData({ ...ctaData, buttonText: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Lien du bouton</label>
              <input
                type="text"
                value={ctaData.buttonLink || ''}
                onChange={(e) => setCtaData({ ...ctaData, buttonLink: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Image de fond (URL ou Téléversement)</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              <input
                type="text"
                value={ctaData.image || ''}
                onChange={(e) => setCtaData({ ...ctaData, image: e.target.value })}
                placeholder="/varanasi-opt-1600.webp"
                className="w-full px-3 py-2 border rounded-lg bg-white text-sm"
              />
              <div>
                <div className="flex flex-wrap items-center gap-3 p-2 bg-blue-50/50 rounded-lg border border-blue-100 mb-2">
                  <div className="flex-1 min-w-[150px]">
                    <span className="block text-[11px] font-medium text-gray-600 mb-1">Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, url => setCtaData({ ...ctaData, image: url }))}
                      className="w-full px-2 py-1 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-0.5 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
                    />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setCtaData(prev => ({ ...prev, image: url })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded font-medium text-xs transition flex items-center gap-1 shadow-sm mt-3"
                    >
                      <span>🖼️</span> Choose Gallery
                    </button>
                  </div>
                </div>
                {ctaData.image && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={ctaData.image} alt="Preview CTA" className="h-12 w-20 object-cover rounded border" />
                    <span className="text-xs text-gray-500 truncate">{ctaData.image}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              onClick={() => saveSection('cta', ctaData, 'CTA')}
              disabled={saving}
              className="px-6 py-2.5 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50 text-sm shadow"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer CTA'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (confirm('Voulez-vous réinitialiser le CTA aux valeurs par défaut ?')) {
                  setCtaData(DEFAULT_CTA);
                  saveSection('cta', DEFAULT_CTA, 'CTA (Reset)');
                }
              }}
              disabled={saving}
              className="px-6 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
            >
              Réinitialiser
            </button>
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
