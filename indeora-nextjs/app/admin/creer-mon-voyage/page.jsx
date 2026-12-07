'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  "breadcrumbHome": "Accueil",
  "breadcrumbDestinations": "Inspirations",
  "breadcrumbText": "Créer mon voyage",
  "image": "",
  "imageAlt": "Créer mon voyage",
  "eyebrow": "VOTRE VOYAGE COMMENCE PAR UN ÉCHANGE",
  "title": "Et si l’Inde devenait\nvotre histoire ?",
  "desc": "Une idée précise ou une simple envie d’Inde : parlons de ce qui vous appelle. Notre équipe vous accompagne en français, depuis la France et depuis l’Inde."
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

const DEFAULT_CONTACTS = {
  "india_initial": "VS",
  "india_image": "",
  "india_eyebrow": "EN INDE · BIKANER, RAJASTHAN",
  "india_name": "Vishnu Swami",
  "india_desc": "Votre parcours, les rencontres et le regard du terrain.",
  "india_phone": "+91 93514 21959",
  "india_phoneLink": "https://wa.me/919351421959",
  "india_email": "bonjour@indeoravoyages.com",
  "india_linkText": "Écrire sur WhatsApp →",
  "india_linkUrl": "https://wa.me/919351421959",
  "france_initial": "X",
  "france_image": "",
  "france_eyebrow": "EN FRANCE · RELATION VOYAGEURS",
  "france_name": "Xavier",
  "france_desc": "Un échange en français pour préparer votre voyage.",
  "france_phone": "+33 7 54 37 66 40",
  "france_phoneLink": "https://wa.me/33754376640",
  "france_email": "xavier@indeoravoyages.com",
  "france_linkText": "",
  "france_linkUrl": ""
};
const DEFAULT_FORM_FIELDS = [
  { id: 'name', label: 'Votre nom', type: 'text', placeholder: '', required: true, enabled: true },
  { id: 'email', label: 'Votre adresse e-mail', type: 'email', placeholder: '', required: true, enabled: true },
  { id: 'phone', label: 'Votre téléphone', type: 'tel', placeholder: 'Facultatif · avec indicatif du pays', required: true, enabled: true },
  { id: 'contact', label: 'Votre interlocuteur', type: 'select', options: ['Vishnu · Inde', 'Xavier · France', 'Je souhaite vos conseils'], required: false, enabled: true },
  { id: 'destination', label: 'La région qui vous attire', type: 'select', options: ['Je souhaite vos conseils', 'Rajasthan / Inde du Nord', 'Tamil Nadu / Kerala / Inde du Sud', 'Himalaya & Ladakh', 'Gange & spiritualité', 'Yoga & Ayurveda'], required: false, enabled: true },
  { id: 'travelers', label: 'Nombre de voyageurs', type: 'number', placeholder: '2', defaultValue: '2', required: true, enabled: true },
  { id: 'dates', label: 'Dates ou période envisagées', type: 'text', placeholder: 'Par exemple : février, deux semaines', required: true, enabled: true },
  { id: 'budget', label: 'Budget indicatif par personne', type: 'text', placeholder: 'Facultatif · hors vols internationaux', required: true, enabled: true },
  { id: 'wishes', label: 'Vos envies', type: 'textarea', placeholder: 'Ce que vous aimez, les lieux dont vous rêvez, votre rythme…', required: true, enabled: true }
];

const DEFAULT_FORM_BUTTONS = [
  { id: 'btn_prepare', label: 'PRÉPARER MON MESSAGE', action: 'prepare', linkUrl: '', bgColor: '', textColor: '', enabled: true },
  { id: 'btn_send', label: 'SEND EMAIL', action: 'send_email', linkUrl: '', bgColor: '#c7ac78', textColor: '#1d252c', enabled: true }
];

const DEFAULT_ENQUIRY = {
  formButtons: DEFAULT_FORM_BUTTONS,
  formFields: DEFAULT_FORM_FIELDS,
  "asideTitle": "Parlons de votre projet de voyage.",
  "asideDesc1": "Vous n’avez pas besoin d’avoir tout décidé. Une période, quelques lieux ou une façon de voyager suffisent pour commencer.",
  "asideDesc2": "Vishnu et l’équipe Indeora vous accompagnent en français pour construire la suite.",
  "asideLinkText": "ÉCRIRE DIRECTEMENT",
  "asideLinkUrl": "mailto:bonjour@indeoravoyages.com",
  "eyebrow": "VOTRE PROJET, EN QUELQUES MOTS",
  "title": "Dessinons le début.",
  "desc": "Ce formulaire prépare un e-mail pour l’interlocuteur choisi. Vous le relisez dans votre messagerie avant de l’envoyer.",
  "nameLabel": "Votre nom",
  "emailLabel": "Votre adresse e-mail",
  "phoneLabel": "Votre téléphone",
  "phonePlaceholder": "Facultatif · avec indicatif du pays",
  "contactLabel": "Votre interlocuteur",
  "contactOptions": "Vishnu · Inde\nXavier · France\nJe souhaite vos conseils",
  "destinationLabel": "La région qui vous attire",
  "destinationOptions": "Je souhaite vos conseils\nRajasthan / Inde du Nord\nTamil Nadu / Kerala / Inde du Sud\nHimalaya & Ladakh\nGange & spiritualité\nYoga & Ayurveda",
  "travelersLabel": "Nombre de voyageurs",
  "travelersDefault": "2",
  "datesLabel": "Dates ou période envisagées",
  "datesPlaceholder": "Par exemple : février, deux semaines",
  "budgetLabel": "Budget indicatif par personne",
  "budgetPlaceholder": "Facultatif · hors vols internationaux",
  "wishesLabel": "Vos envies",
  "wishesPlaceholder": "Ce que vous aimez, les lieux dont vous rêvez, votre rythme…",
  "buttonText": "PRÉPARER MON MESSAGE",
  "note": "Le message s’ouvrira dans votre messagerie. Il sera envoyé uniquement lorsque vous choisirez de l’envoyer.",
  "indiaRecipient": "bonjour@indeoravoyages.com",
  "franceRecipient": "xavier@indeoravoyages.com",
  "step1Title": "Vous partagez vos envies.",
  "step1Desc": "Dates, lieux, rythme, budget : quelques repères suffisent pour commencer.",
  "step2Title": "Nous imaginons le parcours.",
  "step2Desc": "Un itinéraire cohérent, discuté avec vous et ajusté à vos préférences.",
  "step3Title": "Nous précisons les détails.",
  "step3Desc": "Hébergements, accompagnement et prestations figurent dans votre proposition."
};

const DEFAULT_HERO_THEME = {
  section: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  breadcrumbs: { color: '#f5f0e5', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  breadcrumbLink: { color: '#f8e5b8', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  breadcrumbCurrent: { color: '#f5f0e5', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  image: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  content: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  eyebrow: { color: '#ead2a3', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.85', letterSpacing: '1.8px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  title: { color: '#fff8e9', backgroundColor: '', fontSize: 'clamp(43px, 4.6vw, 68px)', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.12', letterSpacing: '-1px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  titleEm: { color: 'inherit', backgroundColor: '', fontSize: 'inherit', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  desc: { color: '#f4f1e9', backgroundColor: '', fontSize: '17px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.85', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '720px', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  caption: { color: '#ece9df', backgroundColor: '', fontSize: '10px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'right', lineHeight: '1.5', letterSpacing: '1.5px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' }
};

const DEFAULT_CONTACTS_THEME = {
  section: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  article: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', lineHeight: '', letterSpacing: '', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  initial: { color: '#817153', backgroundColor: '#f0eee7', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '110px', letterSpacing: 'normal', margin: '', padding: '', border: '1px solid #d5cdbd', borderRadius: '0', width: '90px', maxWidth: '90px', height: '110px', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  eyebrow: { color: '#817153', backgroundColor: '', fontSize: '10px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: '1.4px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  title: { color: '#292d2b', backgroundColor: '', fontSize: '34px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.2', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.8', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  phone: { color: '#292d2b', backgroundColor: '', fontSize: '24px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.4', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  email: { color: '#123f35', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' },
  link: { color: '#a8762e', backgroundColor: '', fontSize: '12px', fontWeight: '500', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: '0.5px', margin: '', padding: '', border: '', borderRadius: '', width: '', maxWidth: '', height: '', gap: '', objectFit: '', textTransform: '', objectPosition: '' }
};

const DEFAULT_ENQUIRY_THEME = {
  section: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '40px 0', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '7%', objectFit: '', textTransform: 'none', objectPosition: '' },
  aside: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  title: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.2', letterSpacing: 'normal', margin: '15px 0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  desc: { color: '#65675f', backgroundColor: 'transparent', fontSize: '14px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.8', letterSpacing: 'normal', margin: '0 0 20px', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  steps: { color: '#817153', backgroundColor: 'transparent', fontSize: '15px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.8', letterSpacing: 'normal', margin: '35px 0 0', padding: '20px 0', border: '1px solid #dedbd2', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '18px', objectFit: '', textTransform: 'none', objectPosition: '' },
  form: { color: '', backgroundColor: '#f5f3ec', fontSize: '', fontWeight: '', fontFamily: 'inherit', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '35px', border: '1px solid #dedbd2', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  formTitle: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.2', letterSpacing: 'normal', margin: '15px 0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  label: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '13px', fontWeight: '500', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: '0.2px', margin: '0 0 8px', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  input: { color: '#292d2b', backgroundColor: '#fffefa', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', lineHeight: '1.5', letterSpacing: 'normal', margin: '0', padding: '13px 14px', border: '1px solid #d4d0c4', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  select: { color: '#292d2b', backgroundColor: '#fffefa', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', lineHeight: '1.5', letterSpacing: 'normal', margin: '0', padding: '13px 14px', border: '1px solid #d4d0c4', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  textarea: { color: '#292d2b', backgroundColor: '#fffefa', fontSize: '15px', fontWeight: '400', fontFamily: "'DM Sans', sans-serif", textAlign: 'left', lineHeight: '1.5', letterSpacing: 'normal', margin: '0', padding: '13px 14px', border: '1px solid #d4d0c4', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  button: { color: '#ffffff', backgroundColor: '#123f35', fontSize: '14px', fontWeight: '600', fontFamily: 'inherit', textAlign: 'center', lineHeight: '1.5', letterSpacing: '1.5px', margin: '0', padding: '16px 28px', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  note: { color: '#65675f', backgroundColor: 'transparent', fontSize: '12px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.6', letterSpacing: 'normal', margin: '15px 0 0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' }
};

const DEFAULT_WHY_THEME = {
  section: { color: '', backgroundColor: '#f0eee7', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '38px 0', border: '1px solid #dedbd2', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  heading: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0 0 30px', padding: '0', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '30px', objectFit: '', textTransform: 'none', objectPosition: '' },
  eyebrow: { color: '#817153', backgroundColor: 'transparent', fontSize: '11px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: '2px', margin: '0 0 12px', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'uppercase', objectPosition: '' },
  title: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.15', letterSpacing: 'normal', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  titleEm: { color: '#292d2b', backgroundColor: 'transparent', fontSize: 'inherit', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  link: { color: '#a8762e', backgroundColor: 'transparent', fontSize: '14px', fontWeight: '500', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.5', letterSpacing: 'normal', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  grid: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: '100%', maxWidth: '', height: 'auto', gap: '28px', objectFit: '', textTransform: 'none', objectPosition: '' },
  article: { color: '', backgroundColor: 'transparent', fontSize: '', fontWeight: '', fontFamily: '', textAlign: 'left', lineHeight: '', letterSpacing: '', margin: '0', padding: '0 0 0 24px', border: '1px solid #d4cdbd', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  illustration: { color: '#817153', backgroundColor: 'transparent', fontSize: '17px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', lineHeight: '39px', letterSpacing: 'normal', margin: '0', padding: '0', border: '1px solid #b8a98e', borderRadius: '50%', width: '39px', maxWidth: '39px', height: '39px', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  boxTitle: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '24px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', lineHeight: '1.3', letterSpacing: 'normal', margin: '18px 0 13px', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' },
  boxDesc: { color: '#424e46', backgroundColor: 'transparent', fontSize: '15px', fontWeight: '400', fontFamily: 'inherit', textAlign: 'left', lineHeight: '1.8', letterSpacing: 'normal', margin: '0', padding: '0', border: 'none', borderRadius: '0', width: 'auto', maxWidth: '', height: 'auto', gap: '', objectFit: '', textTransform: 'none', objectPosition: '' }
};

const DEFAULT_THEMES = {
  hero: DEFAULT_HERO_THEME,
  contacts: DEFAULT_CONTACTS_THEME,
  enquiry: DEFAULT_ENQUIRY_THEME,
  why: DEFAULT_WHY_THEME
};

const SECTIONS = [
  { key: 'hero', title: '1. Hero — Créer mon voyage', defaults: DEFAULT_HERO, elements: ['section', 'breadcrumbs', 'breadcrumbLink', 'breadcrumbCurrent', 'image', 'content', 'eyebrow', 'title', 'titleEm', 'desc', 'caption'] },
  { key: 'contacts', title: '2. Vos interlocuteurs — Vishnu et Xavier', defaults: DEFAULT_CONTACTS, elements: ['section', 'article', 'initial', 'eyebrow', 'title', 'desc', 'phone', 'email', 'link'] },
  { key: 'enquiry', title: '3. Projet de voyage — Texte, étapes et formulaire', defaults: DEFAULT_ENQUIRY, elements: ['section', 'aside', 'title', 'desc', 'steps', 'form', 'formTitle', 'label', 'input', 'select', 'textarea', 'button', 'note'] },
  { key: 'why', title: '4. Pourquoi voyager avec Indeora', defaults: DEFAULT_WHY, elements: ['section', 'heading', 'eyebrow', 'title', 'titleEm', 'link', 'grid', 'article', 'illustration', 'boxTitle', 'boxDesc'] },
];
const STYLE_FIELDS = ['color', 'backgroundColor', 'fontSize', 'fontWeight', 'fontFamily', 'textAlign', 'lineHeight', 'letterSpacing', 'margin', 'padding', 'border', 'borderRadius', 'width', 'maxWidth', 'height', 'gap', 'objectFit', 'opacity', 'display'];

export default function CreerMonVoyageAdminPage() {
  const [data, setData] = useState(() => Object.fromEntries(SECTIONS.map(s => [s.key, { ...s.defaults }])));
  const [themes, setThemes] = useState(() => ({
    hero: { ...DEFAULT_HERO_THEME },
    contacts: { ...DEFAULT_CONTACTS_THEME },
    enquiry: { ...DEFAULT_ENQUIRY_THEME },
    why: { ...DEFAULT_WHY_THEME }
  }));
  const [ready, setReady] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const abort = new AbortController();
    async function read(key) {
      const response = await fetch(`/api/admin/creer-mon-voyage/${key}`, { cache: 'no-store', signal: abort.signal });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error(`${key} : ${result.message || 'Chargement impossible'}`);
      return result.data || {};
    }
    async function load() {
      const results = await Promise.all(SECTIONS.map(async section => {
        const content = await Promise.allSettled([read(section.key), read(`${section.key}-theme`)]);
        return { section, content };
      }));
      if (abort.signal.aborted) return;
      const errors = [];
      results.forEach(({ section, content: [fields, theme] }) => {
        if (fields.status === 'fulfilled') {
          setData(p => ({ ...p, [section.key]: { ...section.defaults, ...fields.value } }));
          setReady(p => ({ ...p, [section.key]: true }));
        } else errors.push(fields.reason.message);
        if (theme.status === 'fulfilled') {
          const dbTheme = theme.value || {};
          const defaultTheme = DEFAULT_THEMES[section.key] || {};
          const mergedTheme = {};
          section.elements.forEach(el => {
            mergedTheme[el] = {
              ...(defaultTheme[el] || {}),
              ...(dbTheme[el] || {})
            };
          });
          setThemes(p => ({ ...p, [section.key]: mergedTheme }));
          setReady(p => ({ ...p, [`${section.key}-theme`]: true }));
        } else errors.push(theme.reason.message);
      });
      setError(errors.join(' · '));
      setLoading(false);
    }
    load().catch(e => { if (!abort.signal.aborted) { setError(e.message); setLoading(false); } });
    return () => abort.abort();
  }, []);

  async function save(key, value) {
    setSaving(key); setError(''); setMessage('');
    try {
      const response = await fetch(`/api/admin/creer-mon-voyage/${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(value) });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error(result.message || 'Enregistrement impossible');
      setMessage('Modifications enregistrées.');
    } catch (e) { setError(e.message); }
    finally { setSaving(''); }
  }

  async function resetContent(section) {
    if (!confirm(`Voulez-vous réinitialiser le contenu de "${section.title}" aux valeurs par défaut ?`)) return;
    setData(p => ({ ...p, [section.key]: { ...section.defaults } }));
    await save(section.key, section.defaults);
  }

  async function resetTheme(section) {
    if (!confirm(`Voulez-vous réinitialiser le thème de "${section.title}" ?`)) return;
    const defaultTheme = DEFAULT_THEMES[section.key] || {};
    setThemes(p => ({ ...p, [section.key]: { ...defaultTheme } }));
    await save(`${section.key}-theme`, defaultTheme);
  }

  const [uploadingImage, setUploadingImage] = useState(false);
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


  const handleImageUpload = async (e, sectionKey, fieldKey) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    setUploadingImage(true);
    setMessage('');
    setError('');
    try {
      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData
      });
      const resData = await res.json();
      const imageUrl = resData.url || resData?.data?.url;
      if (res.ok && imageUrl) {
        setData(p => ({
          ...p,
          [sectionKey]: {
            ...p[sectionKey],
            [fieldKey]: imageUrl
          }
        }));
        setMessage('Image uploadée avec succès ! N’oubliez pas de cliquer sur "Enregistrer".');
      } else {
        setError(resData.message || 'Erreur lors du téléchargement de l’image.');
      }
    } catch (err) {
      console.error(err);
      setError('Erreur réseau lors de l’upload de l’image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const inputClass = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white';
  return <div className="p-8 w-full">
    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
      <div><h1 className="text-3xl font-bold text-gray-900">Créer mon voyage</h1><p className="text-gray-500 mt-2">Hero, interlocuteurs, formulaire de voyage et Pourquoi Indeora.</p></div>
      <Link href="/creer-mon-voyage" target="_blank" className="text-emerald-700 underline">Voir la page →</Link>
    </div>
    {error && <p role="alert" className="bg-red-50 text-red-700 p-4 mb-6">{error}</p>}
    {message && <p role="status" className="bg-emerald-50 text-emerald-800 p-4 mb-6">{message}</p>}
    {loading && <p className="mb-4">Chargement…</p>}
    {SECTIONS.map(section => <section key={section.key} className="bg-white border rounded-xl shadow-sm p-6 mb-8">
      <h2 className="text-xl font-semibold border-b pb-4 mb-5">{section.title}</h2>
      <fieldset disabled={loading || !!saving || !ready[section.key]}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Object.keys(section.defaults).map(key => {
            const isImageField = key.toLowerCase() === 'image' || key.toLowerCase().endsWith('image');
            if (isImageField) {
              return (
                <div key={key} className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-600">
                    {key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2')} (Lien URL ou chemin)
                  </label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="/kerala-opt-1600.webp ou URL"
                    value={data[section.key]?.[key] ?? ''}
                    onChange={e => setData(p => ({ ...p, [section.key]: { ...p[section.key], [key]: e.target.value } }))}
                  />
                  <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">
                        Choose PC
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploadingImage}
                        onChange={e => handleImageUpload(e, section.key, key)}
                        className="w-full text-xs text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-gray-100 hover:file:bg-gray-200 file:cursor-pointer border border-gray-300 rounded-lg p-1 bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => {
                          setData(p => ({
                            ...p,
                            [section.key]: {
                              ...p[section.key],
                              [key]: url
                            }
                          }));
                        })}
                        className="w-full sm:w-auto px-4 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-lg font-medium text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <span>🖼️</span> Choose Gallery
                      </button>
                    </div>
                  </div>
                  {data[section.key]?.[key] && (
                    <div className="flex items-center gap-2 mt-2 bg-gray-50 p-2 rounded-lg border border-gray-200">
                      <img
                        src={data[section.key][key]}
                        alt="Preview"
                        className="h-14 w-20 object-cover rounded border"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                      <span className="text-xs text-gray-500 truncate">{data[section.key][key]}</span>
                    </div>
                  )}
                </div>
              );
            }
            return (
              <label key={key} className="block">
                <span className="block text-xs font-semibold text-gray-600 mb-2">{key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2')}</span>
                <textarea rows={/desc|options|title|note/i.test(key) ? 3 : 1} className={inputClass} value={data[section.key]?.[key] ?? ''} onChange={e => setData(p => ({ ...p, [section.key]: { ...p[section.key], [key]: e.target.value } }))} />
              </label>
            );
          })}

          {/* Custom Form Fields Manager */}
          {section.key === 'enquiry' && (
            <div className="md:col-span-2 mt-4 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <span>📋</span> Gestion des champs du formulaire (Modifier / Ajouter des champs)
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Modifiez les labels, placeholders, options, activez/désactivez ou ajoutez de nouveaux champs personnalisés.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const currentFields = Array.isArray(data.enquiry?.formFields) ? data.enquiry.formFields : DEFAULT_FORM_FIELDS;
                    const newField = {
                      id: 'custom_' + Date.now(),
                      label: 'Nouveau champ',
                      type: 'text',
                      placeholder: '',
                      required: false,
                      enabled: true,
                      options: []
                    };
                    setData(p => ({
                      ...p,
                      enquiry: {
                        ...p.enquiry,
                        formFields: [...currentFields, newField]
                      }
                    }));
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-sm transition flex items-center gap-1.5"
                >
                  <span>＋</span> Ajouter un nouveau champ
                </button>
              </div>

              <div className="space-y-4">
                {(Array.isArray(data.enquiry?.formFields) ? data.enquiry.formFields : DEFAULT_FORM_FIELDS).map((field, fIdx) => (
                  <div key={field.id || fIdx} className={`p-4 rounded-xl border transition ${field.enabled !== false ? 'bg-gray-50 border-gray-200' : 'bg-gray-100/70 border-dashed border-gray-300 opacity-60'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-200">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-700 text-xs font-bold flex items-center justify-center">
                          {fIdx + 1}
                        </span>
                        <span className="font-semibold text-sm text-gray-800">
                          {field.label || 'Champ sans titre'}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-gray-200 text-gray-600 font-mono">
                          {field.type || 'text'}
                        </span>
                        {field.required && (
                          <span className="text-xs px-2 py-0.5 rounded bg-red-100 text-red-600 font-medium">
                            Obligatoire
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1 text-xs text-gray-600 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={field.enabled !== false}
                            onChange={(e) => {
                              const currentFields = Array.isArray(data.enquiry?.formFields) ? [...data.enquiry.formFields] : [...DEFAULT_FORM_FIELDS];
                              currentFields[fIdx].enabled = e.target.checked;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formFields: currentFields }
                              }));
                            }}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>{field.enabled !== false ? 'Activé' : 'Désactivé'}</span>
                        </label>

                        {/* Move Up */}
                        {fIdx > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              const currentFields = Array.isArray(data.enquiry?.formFields) ? [...data.enquiry.formFields] : [...DEFAULT_FORM_FIELDS];
                              const temp = currentFields[fIdx - 1];
                              currentFields[fIdx - 1] = currentFields[fIdx];
                              currentFields[fIdx] = temp;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formFields: currentFields }
                              }));
                            }}
                            className="p-1 hover:bg-gray-200 rounded text-gray-500 text-xs"
                            title="Monter"
                          >
                            ▲
                          </button>
                        )}
                        {/* Move Down */}
                        {fIdx < (Array.isArray(data.enquiry?.formFields) ? data.enquiry.formFields.length : DEFAULT_FORM_FIELDS.length) - 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const currentFields = Array.isArray(data.enquiry?.formFields) ? [...data.enquiry.formFields] : [...DEFAULT_FORM_FIELDS];
                              const temp = currentFields[fIdx + 1];
                              currentFields[fIdx + 1] = currentFields[fIdx];
                              currentFields[fIdx] = temp;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formFields: currentFields }
                              }));
                            }}
                            className="p-1 hover:bg-gray-200 rounded text-gray-500 text-xs"
                            title="Descendre"
                          >
                            ▼
                          </button>
                        )}

                        {/* Delete button (for custom or any fields) */}
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Supprimer le champ "${field.label}" ?`)) {
                              const currentFields = (Array.isArray(data.enquiry?.formFields) ? data.enquiry.formFields : DEFAULT_FORM_FIELDS).filter((_, i) => i !== fIdx);
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formFields: currentFields }
                              }));
                            }
                          }}
                          className="px-2 py-1 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded border border-red-200 ml-2"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                      <div>
                        <label className="block font-semibold text-gray-600 mb-1">Label du champ</label>
                        <input
                          type="text"
                          value={field.label || ''}
                          onChange={(e) => {
                            const currentFields = Array.isArray(data.enquiry?.formFields) ? [...data.enquiry.formFields] : [...DEFAULT_FORM_FIELDS];
                            currentFields[fIdx].label = e.target.value;
                            setData(p => ({
                              ...p,
                              enquiry: { ...p.enquiry, formFields: currentFields }
                            }));
                          }}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-gray-600 mb-1">Type de champ</label>
                        <select
                          value={field.type || 'text'}
                          onChange={(e) => {
                            const currentFields = Array.isArray(data.enquiry?.formFields) ? [...data.enquiry.formFields] : [...DEFAULT_FORM_FIELDS];
                            currentFields[fIdx].type = e.target.value;
                            if (e.target.value === 'select' && (!currentFields[fIdx].options || currentFields[fIdx].options.length === 0)) {
                              currentFields[fIdx].options = ['Option 1', 'Option 2'];
                            }
                            setData(p => ({
                              ...p,
                              enquiry: { ...p.enquiry, formFields: currentFields }
                            }));
                          }}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                        >
                          <option value="text">Texte (court)</option>
                          <option value="email">E-mail</option>
                          <option value="tel">Téléphone</option>
                          <option value="number">Nombre</option>
                          <option value="select">Liste déroulante (Select)</option>
                          <option value="textarea">Zone de texte (Long / Textarea)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-semibold text-gray-600 mb-1">Placeholder (Exemple indicatif)</label>
                        <input
                          type="text"
                          value={field.placeholder || ''}
                          onChange={(e) => {
                            const currentFields = Array.isArray(data.enquiry?.formFields) ? [...data.enquiry.formFields] : [...DEFAULT_FORM_FIELDS];
                            currentFields[fIdx].placeholder = e.target.value;
                            setData(p => ({
                              ...p,
                              enquiry: { ...p.enquiry, formFields: currentFields }
                            }));
                          }}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                        />
                      </div>

                      <div className="flex items-center gap-3 pt-4">
                        <label className="flex items-center gap-1.5 font-semibold text-gray-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!!field.required}
                            onChange={(e) => {
                              const currentFields = Array.isArray(data.enquiry?.formFields) ? [...data.enquiry.formFields] : [...DEFAULT_FORM_FIELDS];
                              currentFields[fIdx].required = e.target.checked;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formFields: currentFields }
                              }));
                            }}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>Champ obligatoire (*)</span>
                        </label>
                      </div>

                      {field.type === 'select' && (
                        <div className="sm:col-span-2 md:col-span-4 mt-2 p-3 bg-white rounded border border-gray-200">
                          <label className="block font-semibold text-gray-700 mb-1">
                            Options de la liste (une par ligne) :
                          </label>
                          <textarea
                            rows={3}
                            value={Array.isArray(field.options) ? field.options.join('\n') : (field.options || '')}
                            onChange={(e) => {
                              const currentFields = Array.isArray(data.enquiry?.formFields) ? [...data.enquiry.formFields] : [...DEFAULT_FORM_FIELDS];
                              currentFields[fIdx].options = e.target.value.split('\n');
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formFields: currentFields }
                              }));
                            }}
                            placeholder="Option 1&#10;Option 2&#10;Option 3"
                            className="w-full px-2.5 py-1.5 border rounded text-xs bg-white font-mono"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setData(p => ({
                      ...p,
                      enquiry: {
                        ...p.enquiry,
                        formFields: DEFAULT_FORM_FIELDS
                      }
                    }));
                  }}
                  className="px-3 py-1.5 text-xs text-gray-600 hover:text-gray-800 border rounded hover:bg-gray-100 transition"
                >
                  ↺ Rétablir les 9 champs par défaut
                </button>
              </div>
            </div>
          )}
          {/* Custom Form Buttons Manager */}
          {section.key === 'enquiry' && (
            <div className="md:col-span-2 mt-6 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    <span>🔘</span> Gestion des boutons du formulaire (Modifier / Ajouter des boutons)
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Modifiez le texte, l’action (Préparer message, Envoyer e-mail, Lien URL), les couleurs ou ajoutez de nouveaux boutons.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const currentButtons = Array.isArray(data.enquiry?.formButtons) ? data.enquiry.formButtons : DEFAULT_FORM_BUTTONS;
                    const newBtn = {
                      id: 'btn_' + Date.now(),
                      label: 'Nouveau bouton',
                      action: 'send_email',
                      linkUrl: '',
                      bgColor: '#c7ac78',
                      textColor: '#1d252c',
                      enabled: true
                    };
                    setData(p => ({
                      ...p,
                      enquiry: {
                        ...p.enquiry,
                        formButtons: [...currentButtons, newBtn]
                      }
                    }));
                  }}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold shadow-sm transition flex items-center gap-1.5"
                >
                  <span>＋</span> Ajouter un nouveau bouton
                </button>
              </div>

              <div className="space-y-4">
                {(Array.isArray(data.enquiry?.formButtons) ? data.enquiry.formButtons : DEFAULT_FORM_BUTTONS).map((btn, bIdx) => (
                  <div key={btn.id || bIdx} className={`p-4 rounded-xl border transition ${btn.enabled !== false ? 'bg-amber-50/40 border-amber-200/70' : 'bg-gray-100/70 border-dashed border-gray-300 opacity-60'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-200">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center">
                          {bIdx + 1}
                        </span>
                        <span className="font-semibold text-sm text-gray-800">
                          {btn.label || 'Bouton sans texte'}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-gray-200 text-gray-700 font-mono">
                          {btn.action === 'prepare' ? 'Préparer Message (Afficher récapitulatif)' : btn.action === 'send_email' ? 'Envoyer E-mail direct' : 'Lien Web (URL)'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1 text-xs text-gray-600 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={btn.enabled !== false}
                            onChange={(e) => {
                              const currentButtons = Array.isArray(data.enquiry?.formButtons) ? [...data.enquiry.formButtons] : [...DEFAULT_FORM_BUTTONS];
                              currentButtons[bIdx].enabled = e.target.checked;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formButtons: currentButtons }
                              }));
                            }}
                            className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                          />
                          <span>{btn.enabled !== false ? 'Activé' : 'Désactivé'}</span>
                        </label>

                        {/* Move Up */}
                        {bIdx > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              const currentButtons = Array.isArray(data.enquiry?.formButtons) ? [...data.enquiry.formButtons] : [...DEFAULT_FORM_BUTTONS];
                              const temp = currentButtons[bIdx - 1];
                              currentButtons[bIdx - 1] = currentButtons[bIdx];
                              currentButtons[bIdx] = temp;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formButtons: currentButtons }
                              }));
                            }}
                            className="p-1 hover:bg-gray-200 rounded text-gray-500 text-xs"
                            title="Monter"
                          >
                            ▲
                          </button>
                        )}
                        {/* Move Down */}
                        {bIdx < (Array.isArray(data.enquiry?.formButtons) ? data.enquiry.formButtons.length : DEFAULT_FORM_BUTTONS.length) - 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const currentButtons = Array.isArray(data.enquiry?.formButtons) ? [...data.enquiry.formButtons] : [...DEFAULT_FORM_BUTTONS];
                              const temp = currentButtons[bIdx + 1];
                              currentButtons[bIdx + 1] = currentButtons[bIdx];
                              currentButtons[bIdx] = temp;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formButtons: currentButtons }
                              }));
                            }}
                            className="p-1 hover:bg-gray-200 rounded text-gray-500 text-xs"
                            title="Descendre"
                          >
                            ▼
                          </button>
                        )}

                        {/* Delete button */}
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Supprimer le bouton "${btn.label}" ?`)) {
                              const currentButtons = (Array.isArray(data.enquiry?.formButtons) ? data.enquiry.formButtons : DEFAULT_FORM_BUTTONS).filter((_, i) => i !== bIdx);
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formButtons: currentButtons }
                              }));
                            }
                          }}
                          className="px-2 py-1 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 rounded border border-red-200 ml-2"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                      <div>
                        <label className="block font-semibold text-gray-600 mb-1">Texte du bouton</label>
                        <input
                          type="text"
                          value={btn.label || ''}
                          onChange={(e) => {
                            const currentButtons = Array.isArray(data.enquiry?.formButtons) ? [...data.enquiry.formButtons] : [...DEFAULT_FORM_BUTTONS];
                            currentButtons[bIdx].label = e.target.value;
                            setData(p => ({
                              ...p,
                              enquiry: { ...p.enquiry, formButtons: currentButtons }
                            }));
                          }}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-gray-600 mb-1">Action au clic</label>
                        <select
                          value={btn.action || 'send_email'}
                          onChange={(e) => {
                            const currentButtons = Array.isArray(data.enquiry?.formButtons) ? [...data.enquiry.formButtons] : [...DEFAULT_FORM_BUTTONS];
                            currentButtons[bIdx].action = e.target.value;
                            setData(p => ({
                              ...p,
                              enquiry: { ...p.enquiry, formButtons: currentButtons }
                            }));
                          }}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                        >
                          <option value="prepare">Préparer mon message (Afficher message)</option>
                          <option value="send_email">Envoyer E-mail (Ouvre messagerie / client mail)</option>
                          <option value="link">Ouvrir un lien / URL (ex: WhatsApp, Page)</option>
                        </select>
                      </div>

                      {btn.action === 'link' ? (
                        <div>
                          <label className="block font-semibold text-gray-600 mb-1">URL du lien (ex: https://...)</label>
                          <input
                            type="text"
                            value={btn.linkUrl || ''}
                            onChange={(e) => {
                              const currentButtons = Array.isArray(data.enquiry?.formButtons) ? [...data.enquiry.formButtons] : [...DEFAULT_FORM_BUTTONS];
                              currentButtons[bIdx].linkUrl = e.target.value;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formButtons: currentButtons }
                              }));
                            }}
                            placeholder="https://wa.me/... ou /contact"
                            className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                          />
                        </div>
                      ) : (
                        <div>
                          <label className="block font-semibold text-gray-600 mb-1">Couleur d'arrière-plan (Optionnel)</label>
                          <input
                            type="text"
                            value={btn.bgColor || ''}
                            onChange={(e) => {
                              const currentButtons = Array.isArray(data.enquiry?.formButtons) ? [...data.enquiry.formButtons] : [...DEFAULT_FORM_BUTTONS];
                              currentButtons[bIdx].bgColor = e.target.value;
                              setData(p => ({
                                ...p,
                                enquiry: { ...p.enquiry, formButtons: currentButtons }
                              }));
                            }}
                            placeholder="#c7ac78 ou laissez vide"
                            className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                          />
                        </div>
                      )}

                      <div>
                        <label className="block font-semibold text-gray-600 mb-1">Couleur du texte (Optionnel)</label>
                        <input
                          type="text"
                          value={btn.textColor || ''}
                          onChange={(e) => {
                            const currentButtons = Array.isArray(data.enquiry?.formButtons) ? [...data.enquiry.formButtons] : [...DEFAULT_FORM_BUTTONS];
                            currentButtons[bIdx].textColor = e.target.value;
                            setData(p => ({
                              ...p,
                              enquiry: { ...p.enquiry, formButtons: currentButtons }
                            }));
                          }}
                          placeholder="#1d252c ou laissez vide"
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setData(p => ({
                      ...p,
                      enquiry: {
                        ...p.enquiry,
                        formButtons: DEFAULT_FORM_BUTTONS
                      }
                    }));
                  }}
                  className="px-3 py-1.5 text-xs text-gray-600 hover:text-gray-800 border rounded hover:bg-gray-100 transition"
                >
                  ↺ Rétablir les 2 boutons par défaut
                </button>
              </div>
            </div>
          )}


        </div>
        <div className="flex items-center gap-4 mt-5">
          <button type="button" onClick={() => save(section.key, data[section.key])} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg disabled:opacity-50 text-sm shadow-sm transition">
            {saving === section.key ? 'Enregistrement…' : 'Enregistrer'}
          </button>
          <button type="button" onClick={() => resetContent(section)} className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-5 py-2 rounded-lg disabled:opacity-50 text-sm transition">
            Réinitialiser
          </button>
        </div>
      </fieldset>
      <div className="theme-editor">
        <h3 className="theme-editor-title">{section.key === 'hero' ? 'Hero' : section.title.replace(/^\d+\.\s*/, '')} Theme &amp; Styling</h3>
        <p className="theme-editor-note">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
        <fieldset disabled={loading || !!saving || !ready[`${section.key}-theme`]}>
          {section.elements.map(element => <div key={element} className="theme-panel">
            <h4>{({
              section: section.key === 'hero' ? 'Complete Hero Section' : `Section Container (${section.title.replace(/^\d+\.\s*/, '')})`,
              image: 'Background Image',
              breadcrumbs: 'Breadcrumbs Bar',
              breadcrumbLink: 'Breadcrumbs Links',
              breadcrumbCurrent: 'Breadcrumb Active Page',
              content: 'Content Area',
              eyebrow: 'Eyebrow Text',
              title: 'Main Heading',
              titleEm: 'Title Italic Text (Second Line)',
              desc: 'Description Text',
              caption: 'Image Caption',
              article: 'Contact Card (Article Box)',
              initial: 'Initial Badge Circle (VS / X)',
              phone: 'Phone Number Link',
              email: 'Email Link',
              link: 'Direct Action Link',
              aside: 'Aside Left Column',
              steps: 'Steps Timeline Box',
              form: 'Form Container Box',
              formTitle: 'Form Main Title',
              label: 'Form Input Labels',
              input: 'Text Input Fields',
              select: 'Dropdown Select Fields',
              textarea: 'Textarea Message Field',
              button: 'Submit Button',
              note: 'Legal / Info Note',
              heading: 'Section Heading Container',
              grid: '4-Columns Grid Container',
              illustration: 'Number Badge / Icon',
              boxTitle: 'Feature Card Title',
              boxDesc: 'Feature Card Description'
            })[element] || element.replace(/([a-z])([A-Z])/g, '$1 $2')}</h4>
            <div className="theme-fields">
              {Array.from(new Set([...STYLE_FIELDS, 'textTransform', 'objectPosition'])).map(property => {
                const label = ({ color: 'Text Color', backgroundColor: 'Background Color', fontSize: 'Font Size', fontWeight: 'Font Weight', fontFamily: 'Font Family', textAlign: 'Text Align', textTransform: 'Text Transform', letterSpacing: 'Letter Spacing', lineHeight: 'Line Height', borderRadius: 'Border Radius', maxWidth: 'Max Width', objectFit: 'Object Fit', objectPosition: 'Object Position' })[property] || property.charAt(0).toUpperCase() + property.slice(1);
                const options = ({ textAlign: ['left', 'center', 'right', 'justify'], textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'], objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down'] })[property];
                const defVal = DEFAULT_THEMES[section.key]?.[element]?.[property] ?? '';
                const value = themes[section.key]?.[element]?.[property] ?? defVal;
                const change = e => setThemes(p => ({ ...p, [section.key]: { ...p[section.key], [element]: { ...p[section.key]?.[element], [property]: e.target.value } } }));
                return <label key={property}><span>{label}</span>{options ? <select value={value} onChange={change}><option value="">Existing theme</option>{!options.includes(value) && value && <option value={value}>{value}</option>}{options.map(option => <option key={option} value={option}>{option}</option>)}</select> : <input value={value} onChange={change} placeholder={defVal || "Existing theme"} />}</label>;
              })}
            </div>
          </div>)}
          <div className="flex items-center gap-4 mt-4">
            <button type="button" onClick={() => save(`${section.key}-theme`, themes[section.key] || {})} className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-2 rounded-lg disabled:opacity-50 text-sm shadow-sm transition">
              {saving === `${section.key}-theme` ? 'Enregistrement…' : 'Enregistrer le thème'}
            </button>
            <button type="button" onClick={() => resetTheme(section)} className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold px-5 py-2 rounded-lg disabled:opacity-50 text-sm transition">
              Réinitialiser le thème
            </button>
          </div>
        </fieldset>
      </div>
    </section>)}
    <style>{`
      .theme-editor{margin-top:28px;border-top:1px solid #e5e7eb;padding-top:24px;color:#334155}
      .theme-editor-title{font-size:15px;font-weight:600;margin:0 0 26px}
      .theme-editor-note{font-size:13px;color:#788396;margin:0 0 24px;line-height:1.6}
      .theme-editor fieldset{border:0;margin:0;padding:0;min-width:0}
      .theme-panel{background:#f8f9fb;border:1px solid #dfe3e9;border-radius:7px;padding:32px 16px;margin:0 0 22px}
      .theme-panel h4{font-size:13px;font-weight:500;margin:0 0 22px;color:#334155}
      .theme-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 16px}
      .theme-fields label{display:block;min-width:0;font-size:12px;color:#788396}
      .theme-fields label>span{display:block;margin-bottom:9px}
      .theme-fields input,.theme-fields select{display:block;box-sizing:border-box;width:100%;height:46px;padding:10px 12px;border:1px solid #ced0c4;border-radius:0;background:#fcfcfa;font:inherit;font-size:14px;color:#404643}
      .theme-fields input:focus,.theme-fields select:focus{outline:2px solid #b6c6cf;outline-offset:1px}
      @media(max-width:900px){.theme-fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:540px){.theme-fields{grid-template-columns:1fr}}
    `}</style>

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
  </div>;
}

