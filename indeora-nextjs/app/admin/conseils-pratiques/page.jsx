'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  "breadcrumbHome": "Accueil",
  "breadcrumbDestinations": "Guide pratique",
  "breadcrumbText": "Conseils pratiques pour votre voyage en Inde",
  "image": "/detail-rhythm.jpg",
  "imageAlt": "Les bons repères. L’esprit libre.",
  "eyebrow": "GUIDE PRATIQUE · VOYAGER EN INDE",
  "title": "Les bons repères.\nL’esprit libre.",
  "desc": "Visa, argent, communications et habitudes locales : des réponses concrètes pour préparer votre voyage, sans en perdre le plaisir."
};

const DEFAULT_POSTAGE = {
  "eyebrow": "VOYAGER AUTREMENT",
  "title": "L’Inde commence là où les itinéraires s’arrêtent.",
  "desc": "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
};

const DEFAULT_NAV = [
  {
    "label": "Avant de partir",
    "url": "#documents"
  },
  {
    "label": "Les premiers pas",
    "url": "#arrivee"
  },
  {
    "label": "Au quotidien",
    "url": "#argent"
  },
  {
    "label": "Rester en lien",
    "url": "#communications"
  },
  {
    "label": "À la rencontre des saveurs",
    "url": "#table"
  },
  {
    "label": "Les gestes qui ouvrent les portes",
    "url": "#culture"
  },
  {
    "label": "Bagages & confort",
    "url": "#chapitre-7"
  },
  {
    "label": "Rythme & distances",
    "url": "#chapitre-8"
  },
  {
    "label": "Avant & pendant le séjour",
    "url": "#chapitre-9"
  }
];

const DEFAULT_CHAPTERS = [
  {
    "id": "documents",
    "number": "01",
    "eyebrow": "Avant de partir",
    "title": "Visa, passeport & documents",
    "items": [
      {
        "question": "Vos formalités",
        "answer": "Consultez le portail officiel indianvisaonline.gov.in pour les conditions de visa correspondant à votre nationalité, votre passeport et la durée envisagée. L’obtention du visa et la validité des documents relèvent du voyageur."
      },
      {
        "question": "Le dossier à garder avec vous",
        "answer": "Conservez les coordonnées de notre équipe, le programme confirmé, vos réservations et les informations de votre assurance. Une copie accessible de vos documents peut faciliter les démarches en cas de besoin."
      },
      {
        "question": "Votre assurance",
        "answer": "Vérifiez ce que couvre votre contrat : assistance, hospitalisation, rapatriement et activités prévues. Les questions de santé et les besoins personnels se préparent avec des professionnels qualifiés."
      }
    ]
  },
  {
    "id": "arrivee",
    "number": "02",
    "eyebrow": "Les premiers pas",
    "title": "Retrouver votre chauffeur",
    "items": [
      {
        "question": "Le transfert confirmé",
        "answer": "Votre document de voyage précise l’arrivée, le transfert prévu et les coordonnées utiles. Communiquez-nous les informations du vol pour que l’organisation corresponde à votre arrivée."
      },
      {
        "question": "Un changement de vol",
        "answer": "Prévenez l’équipe dès que possible en cas de modification ou de retard. Les ajustements sont organisés selon la situation et les prestations réservées."
      },
      {
        "question": "La première journée",
        "answer": "Nous préférons une arrivée qui laisse le temps de s’installer. Les visites se répartissent selon l’horaire du vol, votre fatigue et le trajet jusqu’à l’hébergement."
      }
    ]
  },
  {
    "id": "argent",
    "number": "03",
    "eyebrow": "Au quotidien",
    "title": "Argent & budget",
    "items": [
      {
        "question": "Les dépenses sur place",
        "answer": "La monnaie est la roupie indienne. Votre devis distingue les prestations incluses des dépenses personnelles, des repas non compris et des activités facultatives."
      },
      {
        "question": "Espèces et cartes",
        "answer": "Prévoyez plusieurs moyens de paiement et vérifiez avec votre banque les frais et les conditions d’utilisation à l’étranger. Les petites dépenses peuvent demander des espèces."
      },
      {
        "question": "Pourboires",
        "answer": "Ils sont laissés à votre appréciation. Nous pouvons vous donner des repères selon les prestations du séjour et le nombre de voyageurs ; ils ne remplacent pas un paiement prévu au programme."
      }
    ]
  },
  {
    "id": "communications",
    "number": "04",
    "eyebrow": "Rester en lien",
    "title": "SIM, eSIM & communications",
    "items": [
      {
        "question": "Avant le départ",
        "answer": "Vérifiez que votre téléphone est compatible avec la solution envisagée et regardez les conditions de votre opérateur pour l’Inde. Une eSIM dépend du téléphone et du fournisseur."
      },
      {
        "question": "Pendant le voyage",
        "answer": "La qualité du réseau varie selon les régions et les hébergements. En montagne ou dans certaines zones rurales, il faut prévoir des périodes avec une connexion limitée."
      },
      {
        "question": "Nos échanges",
        "answer": "Conservez nos coordonnées et celles des transferts confirmés. Nous discutons avec vous du moyen de communication le plus pratique pour votre séjour."
      }
    ]
  },
  {
    "id": "table",
    "number": "05",
    "eyebrow": "À la rencontre des saveurs",
    "title": "Boire & manger",
    "items": [
      {
        "question": "Vos préférences",
        "answer": "Indiquez-nous les allergies, restrictions et habitudes alimentaires au moment de la préparation. Nous transmettons ces informations et vérifions les possibilités auprès des prestataires."
      },
      {
        "question": "La découverte culinaire",
        "answer": "Le niveau d’épices et les traditions changent selon les régions. Nous pouvons associer un repas, un marché ou une activité culinaire au programme, lorsqu’ils sont confirmés."
      },
      {
        "question": "Préparer les questions de santé",
        "answer": "Pour les recommandations liées à votre situation, à l’eau, à l’alimentation ou aux médicaments, consultez un professionnel de santé avant le départ. Le voyage ne remplace pas un avis personnalisé."
      }
    ]
  },
  {
    "id": "culture",
    "number": "06",
    "eyebrow": "Les gestes qui ouvrent les portes",
    "title": "Langue & culture",
    "items": [
      {
        "question": "Quelques mots",
        "answer": "Namaste peut ouvrir une conversation ; dhanyavaad signifie merci en hindi. Les langues varient selon les régions : l’attention et le sourire comptent autant que les mots."
      },
      {
        "question": "Les lieux de pratique",
        "answer": "Une tenue adaptée, les consignes concernant les chaussures et les conditions de photographie se vérifient sur place. Votre accompagnateur vous aide à comprendre les usages."
      },
      {
        "question": "La photographie",
        "answer": "Demandez l’accord des personnes avant de les photographier. Certaines scènes et certains lieux demandent de rester en retrait ; nous privilégions un regard respectueux."
      }
    ]
  },
  {
    "id": "chapitre-7",
    "number": "07",
    "eyebrow": "PRÉPARER EN TOUTE SÉRÉNITÉ",
    "title": "Bagages & confort",
    "items": [
      {
        "question": "Préparer une valise adaptée",
        "answer": "Privilégiez des vêtements légers, une couche pour les matinées fraîches et une tenue couvrante pour les lieux de culte. La montagne demande une préparation différente : nous précisons les besoins selon le parcours."
      },
      {
        "question": "Anticiper les trajets",
        "answer": "Gardez les documents, les médicaments habituels et les objets essentiels avec vous. Pour les vols intérieurs, vérifiez la franchise du billet retenu avant de préparer vos bagages."
      }
    ]
  },
  {
    "id": "chapitre-8",
    "number": "08",
    "eyebrow": "PRÉPARER EN TOUTE SÉRÉNITÉ",
    "title": "Rythme, distances & journées libres",
    "items": [
      {
        "question": "Moins d’étapes, plus de présence",
        "answer": "Les kilomètres ne racontent pas tout : circulation, pauses et accès aux sites influencent les journées. Nous cherchons un équilibre entre routes, visites et temps libre."
      },
      {
        "question": "Adapter le séjour à chacun",
        "answer": "Signalez dès la préparation les besoins de mobilité, les habitudes de sommeil ou les contraintes alimentaires. Nous discutons ensemble des adaptations possibles avant de confirmer les prestations."
      }
    ]
  },
  {
    "id": "chapitre-9",
    "number": "09",
    "eyebrow": "PRÉPARER EN TOUTE SÉRÉNITÉ",
    "title": "Avant le départ & pendant le séjour",
    "items": [
      {
        "question": "Relire votre proposition",
        "answer": "Vérifiez les dates, les étapes, les noms, les prestations incluses et les rendez-vous d’arrivée. Conservez les confirmations et les coordonnées utiles hors ligne."
      },
      {
        "question": "Poser les dernières questions",
        "answer": "Un horaire, un transfert ou une visite vous semble peu clair ? Écrivez à l’équipe avant le départ. Pendant le séjour, utilisez les coordonnées communiquées dans votre dossier de voyage."
      }
    ]
  }
];

const DEFAULT_NEXT = {
  "eyebrow": "LES SOURCES ET LA SUITE",
  "title": "Les bonnes informations, ",
  "title_em": "au bon moment.",
  "links": [
    {
      "label": "Le portail officiel e-Visa indien",
      "url": "https://indianvisaonline.gov.in/evisa/",
      "external": true
    },
    {
      "label": "Choisir votre période",
      "url": "/quand-partir-inde",
      "external": false
    },
    {
      "label": "Un premier voyage en Inde",
      "url": "/premier-voyage-inde",
      "external": false
    },
    {
      "label": "Les questions fréquentes",
      "url": "/faq",
      "external": false
    },
    {
      "label": "Parler de votre projet",
      "url": "/creer-mon-voyage",
      "external": false
    }
  ]
};

const DEFAULT_WHY = {
  "eyebrow": "L’ATTENTION INDEORA",
  "title_start": "Pourquoi voyager ",
  "title_em": "avec Indeora ?",
  "linkText": "Rencontrer notre équipe →",
  "linkUrl": "/a-propos",
  "box1_title": "Experts locaux",
  "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
  "box2_title": "Voyages sur mesure",
  "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
  "box3_title": "Guides privés",
  "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
  "box4_title": "Assistance voyage 24h/24 et 7j/7",
  "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."
};

const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '#123f35', borderRadius: '0px', margin: '-102px 0 0', width: '100%', padding: '0px', border: '0px', height: '580px' },
  image: { width: '100%', margin: '0px', height: '100%', padding: '0px', objectFit: 'cover', objectPosition: 'center' },
  content: { backgroundColor: '', maxWidth: '840px', margin: '0px', padding: '0px', width: '' },
  eyebrow: { color: '#f6d398', fontFamily: '', lineHeight: '1.6', backgroundColor: '', textAlign: 'left', margin: '0 0 20px', fontSize: '12px', textTransform: 'uppercase', padding: '0px', fontWeight: '400', letterSpacing: '2px' },
  title: { color: '#fff8e9', backgroundColor: '', fontSize: '68px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: '-1.5px', lineHeight: '1.08', margin: '0 0 24px', padding: '0px' },
  desc: { color: '#fff8e9', fontFamily: "'DM Sans', sans-serif", lineHeight: '1.8', backgroundColor: '', fontSize: '18px', textAlign: 'left', margin: '0px', textTransform: 'none', padding: '0px', fontWeight: '400', letterSpacing: '' }
};


const DEFAULT_POSTAGE_THEME = {
  section: { backgroundColor: '#f6eedb', margin: '-47px auto 28px', padding: '18px 26px 18px 90px', border: '1px solid #ded1b1', borderRadius: '0px', width: '72.6%', height: '', gap: '25px' },
  copy: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: 'auto', maxWidth: '760px' },
  eyebrow: { color: '#946d3e', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2px', lineHeight: '1.6', margin: '0 0 8px', padding: '0px' },
  title: { color: '#244330', backgroundColor: '', fontSize: '25px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.22', margin: '0 0 9px', padding: '0px' },
  desc: { color: '#5a604c', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.55', margin: '0px', padding: '0px' },
  seal: { backgroundColor: '', margin: '0px', padding: '0px', border: '0px', borderRadius: '50%', width: '138px', height: '138px' }
};

const DEFAULT_NAV_THEME = {
  nav: { backgroundColor: 'transparent', margin: '0px', padding: '18px 6%', border: '1px solid #d8d5c9', borderRadius: '0px', width: '100%', height: '', gap: '30px' },
  link: { color: '#123f35', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.5', margin: '0px', padding: '10px 0' }
};

const DEFAULT_CHAPTERS_THEME = {
  section: { backgroundColor: '#fffdf8', margin: '0px', padding: '35px 7%', border: '1px solid #d8d5c9', borderRadius: '0px', width: '100%', height: '', gap: '8%' },
  number: { color: '#a64e37', backgroundColor: '', fontSize: '48px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1', margin: '0 0 15px', padding: '0px' },
  eyebrow: { color: '#8e542f', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.5px', lineHeight: '1.6', margin: '0 0 15px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 20px', padding: '0px' },
  details: { backgroundColor: 'transparent', margin: '0px', padding: '0px', borderBottom: '1px solid #cbd0bc' },
  summary: { color: '#123f35', backgroundColor: '', fontSize: '25px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.3', margin: '0px', padding: '13px 0' },
  answer: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.85', margin: '6px 0 18px', padding: '0px' }
};

const DEFAULT_NEXT_THEME = {
  section: { backgroundColor: '#123f35', margin: '0px', padding: '35px 7%', border: '0px', borderRadius: '0px', width: '100%', height: '', gap: '8%' },
  header: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%' },
  eyebrow: { color: '#edc488', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0 0 16px', padding: '0px' },
  title: { color: '#f6efdf', backgroundColor: '', fontSize: '39px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0px', padding: '0px' },
  links: { backgroundColor: 'transparent', margin: '0px', padding: '0px', width: '100%' },
  link: { color: '#f6efdf', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '13px 0', borderBottom: '1px solid #71887a' }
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

function ThemeControls({ title, value, onChange }) {
  const labels = {
    color: 'Text Color', backgroundColor: 'Background Color', fontSize: 'Font Size',
    fontWeight: 'Font Weight', fontFamily: 'Font Family', textAlign: 'Text Align',
    textTransform: 'Text Transform', letterSpacing: 'Letter Spacing', lineHeight: 'Line Height',
    margin: 'Margin', padding: 'Padding', border: 'Border', borderRadius: 'Border Radius',
    width: 'Width', maxWidth: 'Max Width', height: 'Height', gap: 'Gap', objectFit: 'Object Fit', objectPosition: 'Object Position',
    borderBottom: 'Border Bottom'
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
        {Object.keys(value || {}).map((field) => (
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

function ConseilsPratiquesAdminPage() {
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

  const [navData, setNavData] = useState(DEFAULT_NAV);
  const [savingNav, setSavingNav] = useState(false);
  const [navTheme, setNavTheme] = useState(DEFAULT_NAV_THEME);
  const [savingNavTheme, setSavingNavTheme] = useState(false);

  const [chaptersData, setChaptersData] = useState(DEFAULT_CHAPTERS);
  const [savingChapters, setSavingChapters] = useState(false);
  const [chaptersTheme, setChaptersTheme] = useState(DEFAULT_CHAPTERS_THEME);
  const [savingChaptersTheme, setSavingChaptersTheme] = useState(false);

  const [nextData, setNextData] = useState(DEFAULT_NEXT);
  const [savingNext, setSavingNext] = useState(false);
  const [nextTheme, setNextTheme] = useState(DEFAULT_NEXT_THEME);
  const [savingNextTheme, setSavingNextTheme] = useState(false);

  const [whyData, setWhyData] = useState(DEFAULT_WHY);
  const [savingWhy, setSavingWhy] = useState(false);
  const [whyTheme, setWhyTheme] = useState(DEFAULT_WHY_THEME);
  const [savingWhyTheme, setSavingWhyTheme] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [savingHero, setSavingHero] = useState(false);
  const [uploadingHero, setUploadingHero] = useState(false);
  const [savingPostage, setSavingPostage] = useState(false);

  const handleImageUpload = async (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    formData.append('file', file);
    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const data = await res.json();
        const url = data.url || data.data?.url;
        if (url) {
          callback(url);
        } else {
          alert('Échec de récupération de l’URL.');
        }
      } else {
        alert('Échec de téléchargement de l’image.');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur lors du téléchargement.');
    } finally {
      e.target.value = '';
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const results = await Promise.all([
        fetch('/api/admin/conseils-pratiques/hero').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/hero-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/postage').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/postage-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/nav').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/nav-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/chapters').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/chapters-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/next').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/next-theme').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/why').then(r => r.json()).catch(() => null),
        fetch('/api/admin/conseils-pratiques/why-theme').then(r => r.json()).catch(() => null)
      ]);

      const [hero, heroTh, postage, postageTh, nav, navTh, chapters, chaptersTh, nextSec, nextTh, why, whyTh] = results;

      if (hero?.data) setHeroData(hero.data);
      if (heroTh?.data) setHeroTheme(heroTh.data);
      if (postage?.data) setPostageData(postage.data);
      if (postageTh?.data) setPostageTheme(postageTh.data);
      if (nav?.data) setNavData(nav.data);
      if (navTh?.data) setNavTheme(navTh.data);
      if (chapters?.data) setChaptersData(chapters.data);
      if (chaptersTh?.data) setChaptersTheme(chaptersTh.data);
      if (nextSec?.data) setNextData(nextSec.data);
      if (nextTh?.data) setNextTheme(nextTh.data);
      if (why?.data) setWhyData(why.data);
      if (whyTh?.data) setWhyTheme(whyTh.data);
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSection = async (endpoint, data, setSaving) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/conseils-pratiques/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (error) {
      console.error(`Error saving ${endpoint}:`, error);
    } finally {
      setSaving(false);
    }
  };

  const resetSection = async (endpoint, defaultVal, setVal, setSaving) => {
    if (!confirm('Are you sure you want to reset this section to defaults?')) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/conseils-pratiques/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(defaultVal)
      });
      if (res.ok) {
        setVal(defaultVal);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (error) {
      console.error(`Error resetting ${endpoint}:`, error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Chargement des données...</div>;
  }

  return (
    <div className="p-8 h-full overflow-y-auto w-full">
      {/* Header Breadcrumb & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-8 border-b border-gray-200 gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link href="/admin" className="hover:text-blue-600 transition">Admin</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Conseils Pratiques</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Conseils Pratiques — Page Management</h1>
          <p className="text-sm text-gray-500 mt-1">Gérez le contenu éditorial, les repères et les chapitres de la page /conseils-pratiques.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/conseils-pratiques"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 border rounded-lg bg-white text-gray-700 hover:bg-gray-50 text-sm font-semibold transition shadow-sm"
          >
            <span>Voir le site</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        </div>
      </div>

      {saveSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm flex items-center gap-2">
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/conseils-pratiques</code> !
        </div>
      )}

      <div className="space-y-12">
        {/* HERO SECTION */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">1. Hero Section</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
              <input type="text" value={heroData.eyebrow || ''} onChange={e => setHeroData({...heroData, eyebrow: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image (Upload / URL)</label>
              <div className="flex flex-wrap items-center gap-4 p-3 bg-blue-50/50 rounded-lg border border-blue-100 mb-2">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Choose PC</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, (url) => setHeroData({ ...heroData, image: url }))}
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs bg-white cursor-pointer file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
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
              <input
                type="text"
                value={heroData.image || ''}
                placeholder="/detail-rhythm.jpg ou https://..."
                onChange={e => setHeroData({...heroData, image: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {heroData.image && (
                <div className="mt-2">
                  <img
                    src={heroData.image}
                    alt={heroData.imageAlt || 'Hero preview'}
                    className="h-24 w-40 object-cover rounded border border-gray-200 shadow-sm"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre principal</label>
              <textarea rows={2} value={heroData.title || ''} onChange={e => setHeroData({...heroData, title: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea rows={2} value={heroData.desc || ''} onChange={e => setHeroData({...heroData, desc: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t mb-8">
            <button onClick={() => saveSection('hero', heroData, setSavingHero)} disabled={savingHero} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingHero ? 'Enregistrement...' : 'Enregistrer Hero Content'}
            </button>
            <button onClick={() => resetSection('hero', DEFAULT_HERO, setHeroData, setSavingHero)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Hero Content
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4">Hero Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_HERO_THEME).map(elem => (
              <ThemeControls key={elem} title={`Hero ${elem}`} value={{ ...DEFAULT_HERO_THEME[elem], ...(heroTheme[elem] || {}) }} onChange={(f, v) => setHeroTheme({...heroTheme, [elem]: {...(heroTheme[elem] || {}), [f]: v}})} />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button onClick={() => saveSection('hero-theme', heroTheme, setSavingHeroTheme)} disabled={savingHeroTheme} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingHeroTheme ? 'Enregistrement...' : 'Enregistrer Hero Theme'}
            </button>
            <button onClick={() => resetSection('hero-theme', DEFAULT_HERO_THEME, setHeroTheme, setSavingHeroTheme)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Hero Theme
            </button>
          </div>
        </div>

        {/* POSTAGE SECTION */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">2. Postage Section (Notre Signature)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre (Eyebrow)</label>
              <input type="text" value={postageData.eyebrow || ''} onChange={e => setPostageData({...postageData, eyebrow: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
              <input type="text" value={postageData.title || ''} onChange={e => setPostageData({...postageData, title: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea rows={2} value={postageData.desc || ''} onChange={e => setPostageData({...postageData, desc: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
          </div>
          <div className="flex gap-4 pt-4 border-t mb-8">
            <button onClick={() => saveSection('postage', postageData, setSavingPostage)} disabled={savingPostage} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingPostage ? 'Enregistrement...' : 'Enregistrer Postage Content'}
            </button>
            <button onClick={() => resetSection('postage', DEFAULT_POSTAGE, setPostageData, setSavingPostage)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Postage Content
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4">Postage Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_POSTAGE_THEME).map(elem => (
              <ThemeControls key={elem} title={`Postage ${elem}`} value={{ ...DEFAULT_POSTAGE_THEME[elem], ...(postageTheme[elem] || {}) }} onChange={(f, v) => setPostageTheme({...postageTheme, [elem]: {...(postageTheme[elem] || {}), [f]: v}})} />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button onClick={() => saveSection('postage-theme', postageTheme, setSavingPostageTheme)} disabled={savingPostageTheme} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingPostageTheme ? 'Enregistrement...' : 'Enregistrer Postage Theme'}
            </button>
            <button onClick={() => resetSection('postage-theme', DEFAULT_POSTAGE_THEME, setPostageTheme, setSavingPostageTheme)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Postage Theme
            </button>
          </div>
        </div>

        {/* NAVIGATION TABS SECTION */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">3. Onglets de Navigation (Chapter Tabs)</h2>
          <div className="space-y-4 mb-6">
            {navData.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <input type="text" value={item.label || ''} onChange={e => {
                  const updated = [...navData];
                  updated[idx].label = e.target.value;
                  setNavData(updated);
                }} placeholder="Label" className="w-1/2 px-3 py-2 border rounded-lg text-sm" />
                <input type="text" value={item.url || ''} onChange={e => {
                  const updated = [...navData];
                  updated[idx].url = e.target.value;
                  setNavData(updated);
                }} placeholder="#id" className="w-1/2 px-3 py-2 border rounded-lg text-sm" />
              </div>
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t mb-8">
            <button onClick={() => saveSection('nav', navData, setSavingNav)} disabled={savingNav} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingNav ? 'Enregistrement...' : 'Enregistrer Navigation'}
            </button>
            <button onClick={() => resetSection('nav', DEFAULT_NAV, setNavData, setSavingNav)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Navigation
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4">Navigation Tabs Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_NAV_THEME).map(elem => (
              <ThemeControls key={elem} title={`Nav ${elem}`} value={{ ...DEFAULT_NAV_THEME[elem], ...(navTheme[elem] || {}) }} onChange={(f, v) => setNavTheme({...navTheme, [elem]: {...(navTheme[elem] || {}), [f]: v}})} />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button onClick={() => saveSection('nav-theme', navTheme, setSavingNavTheme)} disabled={savingNavTheme} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingNavTheme ? 'Enregistrement...' : 'Enregistrer Navigation Theme'}
            </button>
            <button onClick={() => resetSection('nav-theme', DEFAULT_NAV_THEME, setNavTheme, setSavingNavTheme)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Navigation Theme
            </button>
          </div>
        </div>

        {/* 9 PRACTICAL CHAPTERS */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">4. Les 9 Chapitres Pratiques (FAQ Accordions)</h2>
          <div className="space-y-8 mb-6">
            {chaptersData.map((chapter, cIdx) => (
              <div key={chapter.id || cIdx} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Numéro (ex: 01)</label>
                    <input type="text" value={chapter.number || ''} onChange={e => {
                      const updated = [...chaptersData];
                      updated[cIdx].number = e.target.value;
                      setChaptersData(updated);
                    }} className="w-full px-3 py-1.5 border rounded bg-white text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Sur-titre</label>
                    <input type="text" value={chapter.eyebrow || ''} onChange={e => {
                      const updated = [...chaptersData];
                      updated[cIdx].eyebrow = e.target.value;
                      setChaptersData(updated);
                    }} className="w-full px-3 py-1.5 border rounded bg-white text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Titre du chapitre</label>
                    <input type="text" value={chapter.title || ''} onChange={e => {
                      const updated = [...chaptersData];
                      updated[cIdx].title = e.target.value;
                      setChaptersData(updated);
                    }} className="w-full px-3 py-1.5 border rounded bg-white text-sm" />
                  </div>
                </div>

                {/* Chapter Image (Choose PC + Choose Gallery) */}
                <div className="mb-4 p-3 bg-white rounded-lg border border-gray-200">
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Image / Illustration du Chapitre</label>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, (url) => {
                          const updated = [...chaptersData];
                          updated[cIdx].image = url;
                          setChaptersData(updated);
                        })}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => {
                        const updated = [...chaptersData];
                        updated[cIdx].image = url;
                        setChaptersData(updated);
                      })}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      <span>🖼️</span> Choose Gallery
                    </button>
                    {chapter.image && (
                      <button
                        type="button"
                        onClick={() => {
                          const updated = [...chaptersData];
                          updated[cIdx].image = '';
                          setChaptersData(updated);
                        }}
                        className="px-2.5 py-1 text-xs text-red-600 hover:text-red-700 border border-red-200 rounded hover:bg-red-50"
                      >
                        Supprimer l’image
                      </button>
                    )}
                  </div>
                  {chapter.image && (
                    <div className="mt-2 flex items-center gap-3">
                      <img src={chapter.image} alt={chapter.title || 'Chapitre'} className="h-16 w-24 object-cover rounded border" />
                      <span className="text-xs text-gray-500 truncate max-w-sm">{chapter.image}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Points & Questions ({chapter.items?.length || 0})</h4>
                  {(chapter.items || []).map((item, iIdx) => (
                    <div key={iIdx} className="p-3 bg-white rounded border border-gray-200 space-y-2">
                      <div>
                        <label className="block text-xs text-gray-500 mb-0.5">Question / Titre</label>
                        <input type="text" value={item.question || ''} onChange={e => {
                          const updated = [...chaptersData];
                          updated[cIdx].items[iIdx].question = e.target.value;
                          setChaptersData(updated);
                        }} className="w-full px-3 py-1.5 border rounded text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-0.5">Réponse / Explication</label>
                        <textarea rows={2} value={item.answer || ''} onChange={e => {
                          const updated = [...chaptersData];
                          updated[cIdx].items[iIdx].answer = e.target.value;
                          setChaptersData(updated);
                        }} className="w-full px-3 py-1.5 border rounded text-sm" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t mb-8">
            <button onClick={() => saveSection('chapters', chaptersData, setSavingChapters)} disabled={savingChapters} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingChapters ? 'Enregistrement...' : 'Enregistrer Chapitres Content'}
            </button>
            <button onClick={() => resetSection('chapters', DEFAULT_CHAPTERS, setChaptersData, setSavingChapters)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Chapitres Content
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4">Chapters Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_CHAPTERS_THEME).map(elem => (
              <ThemeControls key={elem} title={`Chapters ${elem}`} value={{ ...DEFAULT_CHAPTERS_THEME[elem], ...(chaptersTheme[elem] || {}) }} onChange={(f, v) => setChaptersTheme({...chaptersTheme, [elem]: {...(chaptersTheme[elem] || {}), [f]: v}})} />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button onClick={() => saveSection('chapters-theme', chaptersTheme, setSavingChaptersTheme)} disabled={savingChaptersTheme} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingChaptersTheme ? 'Enregistrement...' : 'Enregistrer Chapters Theme'}
            </button>
            <button onClick={() => resetSection('chapters-theme', DEFAULT_CHAPTERS_THEME, setChaptersTheme, setSavingChaptersTheme)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Chapters Theme
            </button>
          </div>
        </div>

        {/* NEXT SECTION (Sources et la Suite) */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">5. Section Sources et la Suite (.practical-next)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre</label>
              <input type="text" value={nextData.eyebrow || ''} onChange={e => setNextData({...nextData, eyebrow: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre (début)</label>
              <input type="text" value={nextData.title || ''} onChange={e => setNextData({...nextData, title: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre italique (em)</label>
              <input type="text" value={nextData.title_em || ''} onChange={e => setNextData({...nextData, title_em: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <label className="block text-sm font-semibold text-gray-700">Liens utiles</label>
            {(nextData.links || []).map((lnk, lIdx) => (
              <div key={lIdx} className="flex gap-4 items-center">
                <input type="text" value={lnk.label || ''} onChange={e => {
                  const updated = {...nextData};
                  updated.links[lIdx].label = e.target.value;
                  setNextData(updated);
                }} placeholder="Label" className="w-1/2 px-3 py-2 border rounded-lg text-sm" />
                <input type="text" value={lnk.url || ''} onChange={e => {
                  const updated = {...nextData};
                  updated.links[lIdx].url = e.target.value;
                  setNextData(updated);
                }} placeholder="URL" className="w-1/2 px-3 py-2 border rounded-lg text-sm" />
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t mb-8">
            <button onClick={() => saveSection('next', nextData, setSavingNext)} disabled={savingNext} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingNext ? 'Enregistrement...' : 'Enregistrer Next Section'}
            </button>
            <button onClick={() => resetSection('next', DEFAULT_NEXT, setNextData, setSavingNext)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Next Section
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4">Next Section Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_NEXT_THEME).map(elem => (
              <ThemeControls key={elem} title={`Next ${elem}`} value={{ ...DEFAULT_NEXT_THEME[elem], ...(nextTheme[elem] || {}) }} onChange={(f, v) => setNextTheme({...nextTheme, [elem]: {...(nextTheme[elem] || {}), [f]: v}})} />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button onClick={() => saveSection('next-theme', nextTheme, setSavingNextTheme)} disabled={savingNextTheme} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingNextTheme ? 'Enregistrement...' : 'Enregistrer Next Theme'}
            </button>
            <button onClick={() => resetSection('next-theme', DEFAULT_NEXT_THEME, setNextTheme, setSavingNextTheme)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Next Theme
            </button>
          </div>
        </div>

        {/* WHY INDEORA SECTION */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">6. Why Indeora Section</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sur-titre</label>
              <input type="text" value={whyData.eyebrow || ''} onChange={e => setWhyData({...whyData, eyebrow: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Texte du lien</label>
              <input type="text" value={whyData.linkText || ''} onChange={e => setWhyData({...whyData, linkText: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre (début)</label>
              <input type="text" value={whyData.title_start || ''} onChange={e => setWhyData({...whyData, title_start: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titre italique (em)</label>
              <input type="text" value={whyData.title_em || ''} onChange={e => setWhyData({...whyData, title_em: e.target.value})} className="w-full px-3 py-2 border rounded-lg" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {[1, 2, 3, 4].map(num => (
              <div key={num} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="font-semibold text-sm text-gray-800">Box {num} : {whyData[`box${num}_title`] || `Box ${num}`}</span>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Box {num} Image / Icon</label>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, (url) => setWhyData(prev => ({ ...prev, [`box${num}_img`]: url })))}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => setWhyData(prev => ({ ...prev, [`box${num}_img`]: url })))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      <span>🖼️</span> Choose Gallery
                    </button>
                    {whyData[`box${num}_img`] && (
                      <button
                        type="button"
                        onClick={() => setWhyData(prev => ({ ...prev, [`box${num}_img`]: '' }))}
                        className="px-2.5 py-1 text-xs text-red-600 hover:text-red-700 border border-red-200 rounded hover:bg-red-50"
                      >
                        Supprimer
                      </button>
                    )}
                  </div>
                  {whyData[`box${num}_img`] && (
                    <div className="mt-2 flex items-center gap-2">
                      <img src={whyData[`box${num}_img`]} alt={`Box ${num}`} className="h-16 w-16 object-contain rounded border bg-white p-1" />
                      <span className="text-xs text-gray-500 truncate max-w-xs">{whyData[`box${num}_img`]}</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Titre</label>
                  <input type="text" value={whyData[`box${num}_title`] || ''} onChange={e => setWhyData({...whyData, [`box${num}_title`]: e.target.value})} placeholder={`Box ${num} Title`} className="w-full px-3 py-1.5 border rounded text-sm font-medium bg-white" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                  <textarea rows={2} value={whyData[`box${num}_desc`] || ''} onChange={e => setWhyData({...whyData, [`box${num}_desc`]: e.target.value})} placeholder={`Box ${num} Description`} className="w-full px-3 py-1.5 border rounded text-sm bg-white" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t mb-8">
            <button onClick={() => saveSection('why', whyData, setSavingWhy)} disabled={savingWhy} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingWhy ? 'Enregistrement...' : 'Enregistrer Why Content'}
            </button>
            <button onClick={() => resetSection('why', DEFAULT_WHY, setWhyData, setSavingWhy)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
              Réinitialiser Why Content
            </button>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4">Why Section Typography & Theme</h3>
          <div className="space-y-4 mb-6">
            {Object.keys(DEFAULT_WHY_THEME).map(elem => (
              <ThemeControls key={elem} title={`Why ${elem}`} value={{ ...DEFAULT_WHY_THEME[elem], ...(whyTheme[elem] || {}) }} onChange={(f, v) => setWhyTheme({...whyTheme, [elem]: {...(whyTheme[elem] || {}), [f]: v}})} />
            ))}
          </div>
          <div className="flex gap-4 pt-4 border-t">
            <button onClick={() => saveSection('why-theme', whyTheme, setSavingWhyTheme)} disabled={savingWhyTheme} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm">
              {savingWhyTheme ? 'Enregistrement...' : 'Enregistrer Why Theme'}
            </button>
            <button onClick={() => resetSection('why-theme', DEFAULT_WHY_THEME, setWhyTheme, setSavingWhyTheme)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-semibold text-sm">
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

export default ConseilsPratiquesAdminPage;
