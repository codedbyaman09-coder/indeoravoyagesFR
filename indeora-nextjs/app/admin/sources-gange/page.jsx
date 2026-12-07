'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  eyebrow: "VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE",
  title: "Aux sources du Gange",
  desc: "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
  subtitle: "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.",
  image: "/varanasi-opt-1600.webp"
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
              <select value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm bg-white">
                <option value="">Default</option>
                {choices[field].map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : (
              <input type="text" value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} placeholder="Default" className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm bg-white" />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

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

const DEFAULT_FACTS = {
  dureeLabel: "RYTHME",
  dureeValue: "Culture & spiritualité",
  faconLabel: "PARCOURS",
  faconValue: "Delhi · Rishikesh · Haridwar · Varanasi",
  equipeLabel: "FORMULE",
  equipeValue: "Sur mesure · devis personnalisé",
  label1: "RYTHME",
  value1: "Culture & spiritualité",
  label2: "PARCOURS",
  value2: "Delhi · Rishikesh · Haridwar · Varanasi",
  label3: "FORMULE",
  value3: "Sur mesure · devis personnalisé"
};

const DEFAULT_FACTS_THEME = {
  section: { backgroundColor: '##303637', margin: '0px', padding: '24px 7%', border: '0px', borderRadius: '0px', gap: '30px', width: '100%' },
  item: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px', textAlign: 'left' },
  label: { color: '#e8c28a', fontSize: '9px', fontWeight: '400', fontFamily: '', letterSpacing: '1.4px', lineHeight: '1.6', textTransform: 'uppercase', margin: '0 0 4px' },
  value: { color: '#fff8e9', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.4', margin: '0px' },
  icon: { color: '#e8c28a', width: '20px', height: '20px' }
};

const DEFAULT_CHAPTERS = {
  link1: "L’essentiel",
  link2: "Le parcours détaillé",
  link3: "Votre confort",
  link4: "D’autres idées de voyage",
  link5: "Personnaliser ce voyage"
};

const DEFAULT_CHAPTERS_THEME = {
  nav: { backgroundColor: '#fbfaf7', margin: '0px', padding: '20px 7%', border: '0px', borderRadius: '0px', gap: '28px', width: '100%' },
  link: { color: '#292d2b', backgroundColor: 'transparent', fontSize: '14px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', padding: '8px 0', border: '0px', borderRadius: '0px' },
  ctaLink: { color: '#817153', backgroundColor: 'transparent', fontSize: '14px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', padding: '8px 0', border: '0px', borderRadius: '0px' }
};

const DEFAULT_HIGHLIGHTS = {
  eyebrow: "LES MOMENTS DU VOYAGE",
  title: "Ce qui donne son caractère au parcours.",
  item1Number: "01",
  item1Text: "Les rives du Gange à Rishikesh",
  item2Number: "02",
  item2Text: "Les traditions vivantes de Haridwar",
  item3Number: "03",
  item3Text: "Les ghats et les ruelles de Varanasi",
  items: [
    { num: "01", title: "Les rives du Gange à Rishikesh", desc: "" },
    { num: "02", title: "Les traditions vivantes de Haridwar", desc: "" },
    { num: "03", title: "Les ghats et les ruelles de Varanasi", desc: "" }
  ]
};

const DEFAULT_HIGHLIGHTS_THEME = {
  section: { backgroundColor: '#f4eedf', margin: '0px', padding: '36px 7%', border: '0px', borderRadius: '0px', gap: '7%', width: '100%' },
  leftCol: { backgroundColor: 'transparent', margin: '0px', padding: '0px' },
  eyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.3px', lineHeight: '1.6', margin: '0 0 10px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '35px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', textTransform: 'none', letterSpacing: 'normal', lineHeight: '1.2', margin: '0px', padding: '0px' },
  list: { backgroundColor: 'transparent', margin: '0px', padding: '0px', gap: '0px' },
  item: { backgroundColor: 'transparent', margin: '0px', padding: '13px 0', border: '0px', borderRadius: '0px', gap: '22px' },
  itemNumber: { color: '#a64e37', fontSize: '14px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', margin: '0px', padding: '0px' },
  itemTitle: { color: '#123f35', fontSize: '23px', fontWeight: '400', fontFamily: "'Playfair Display', serif", letterSpacing: 'normal', lineHeight: '1.25', margin: '0px', padding: '0px' }
};

const DEFAULT_FIL_VOYAGE = {
  title: "L’esprit du voyage.",
  desc1: "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
  desc2: "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."
};

const DEFAULT_FIL_VOYAGE_THEME = {
  section: { backgroundColor: '#fffdf8', margin: '0px', padding: '38px 7%', border: '0px', borderRadius: '0px', gap: '7%', width: '100%' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '40px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.2', margin: '0px', padding: '0px' },
  contentCol: { backgroundColor: 'transparent', margin: '0px', padding: '0px' },
  route: { color: '#123f35', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 18px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_RYTHME = {
  eyebrow: "LE RYTHME DE CE PARCOURS",
  title: "Les villes sacrées au rythme du fleuve",
  desc1: "Les temps de découverte sont adaptés aux usages des lieux de culte. Les cérémonies se vivent avec respect ; leur déroulement dépend de la vie locale.",
  desc2: "Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
};

const DEFAULT_RYTHME_THEME = {
  section: { backgroundColor: '#edeedf', margin: '0px', padding: '45px 7%', border: '0px', borderRadius: '0px', gap: '7%', width: '100%' },
  leftCol: { backgroundColor: 'transparent', margin: '0px', padding: '0px' },
  eyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.3px', lineHeight: '1.6', margin: '0 0 10px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '39px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.2', margin: '0px', padding: '0px' },
  contentCol: { backgroundColor: 'transparent', margin: '0px', padding: '0px' },
  desc1: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 18px', padding: '0px' },
  desc2: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_ADVICE = {
  eyebrow: "POUR PRÉPARER CE PARCOURS",
  desc: "Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.",
  link1Text: "Choisir la saison",
  link1Url: "/quand-partir-inde",
  link2Text: "Comprendre l’accompagnement",
  link2Url: "/voyage-chauffeur",
  link3Text: "Préparer le départ",
  link3Url: "/conseils-pratiques"
};

const DEFAULT_ADVICE_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '28px 7%', border: '1px solid #d1c8b9', borderRadius: '0px', width: '100%' },
  eyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.3px', lineHeight: '1.6', margin: '0px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '12px 0', padding: '0px', maxWidth: '78ch' },
  nav: { backgroundColor: 'transparent', margin: '0px', padding: '0px', gap: '12px 28px' },
  link: { color: '#7e6037', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.5', margin: '0px', padding: '8px 0' }
};

const DEFAULT_PROGRAMME = {
  eyebrow: "LES GRANDES ÉTAPES",
  title: "Un fil conducteur. ",
  titleEm: "Votre liberté.",
  desc: "Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.",
  ctaText: "",
  ctaLink: "",
  days: [
    { dayNumber: "01", title: "Delhi", desc: "Une arrivée accompagnée et une première découverte de la capitale.", night: "" },
    { dayNumber: "02", title: "Rishikesh", desc: "Promenades sur les rives du Gange, temps libre et rencontres autour des traditions du yoga.", night: "" },
    { dayNumber: "03", title: "Haridwar", desc: "Observer les rituels publics avec un accompagnateur et respecter les espaces réservés aux pratiquants.", night: "" },
    { dayNumber: "04", title: "Varanasi", desc: "Découvrir la ville au lever du jour, ses ruelles et ses ghats. Les déplacements entre régions sont choisis avec vous.", night: "" }
  ],
  steps: [
    { num: "01", title: "Delhi", desc: "Une arrivée accompagnée et une première découverte de la capitale." },
    { num: "02", title: "Rishikesh", desc: "Promenades sur les rives du Gange, temps libre et rencontres autour des traditions du yoga." },
    { num: "03", title: "Haridwar", desc: "Observer les rituels publics avec un accompagnateur et respecter les espaces réservés aux pratiquants." },
    { num: "04", title: "Varanasi", desc: "Découvrir la ville au lever du jour, ses ruelles et ses ghats. Les déplacements entre régions sont choisis avec vous." }
  ]
};

const DEFAULT_PROGRAMME_THEME = {
  section: { backgroundColor: '#edeedf', margin: '0px', padding: '45px 7%', border: '0px', borderRadius: '0px', gap: '7%', width: '100%' },
  leftCol: { backgroundColor: 'transparent', margin: '0px', padding: '0px' },
  eyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.8px', lineHeight: '1.6', margin: '0 0 10px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '39px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 20px', padding: '0px' },
  cta: { color: '#123f35', backgroundColor: '', fontSize: '13px', fontWeight: '400', fontFamily: '', letterSpacing: '1.1px', lineHeight: '1.6', margin: '0 0 25px', padding: '0 0 7px' },
  nav: { backgroundColor: 'transparent', margin: '0px', padding: '0px' },
  navItem: { color: '#123f35', backgroundColor: '', fontSize: '14px', fontWeight: '400', fontFamily: '', margin: '0px', padding: '6px 0' },
  navItemNumber: { color: '#a64e37', fontSize: '12px', fontWeight: '600' },
  rightCol: { backgroundColor: 'transparent', margin: '0px', padding: '0px' },
  dayItem: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '1px solid #d5dace', borderRadius: '0px' },
  daySummary: { backgroundColor: 'transparent', margin: '0px', padding: '17px 0', gap: '22px' },
  dayNumber: { color: '#a8762e', fontSize: '14px', fontWeight: '400', fontFamily: '' },
  dayTitle: { color: '#123f35', backgroundColor: '', fontSize: '23px', fontWeight: '400', fontFamily: "'Playfair Display', serif", letterSpacing: 'normal', lineHeight: '1.25', margin: '0px', padding: '0px' },
  dayToggle: { color: '#123f35', fontSize: '22px' },
  dayDesc: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 10px', padding: '0px' },
  dayNight: { color: '#a8762e', backgroundColor: '', fontSize: '13px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', margin: '0px', padding: '0px' }
};

const DEFAULT_ORGANISATION = {
  title: "Ce que nous choisissons ensemble.",
  desc1: "Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.",
  desc2: "Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite."
};

const DEFAULT_ORGANISATION_THEME = {
  section: { backgroundColor: '#fffdf8', margin: '0px', padding: '38px 7%', border: '0px', borderRadius: '0px', gap: '7%', width: '100%' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '40px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.2', margin: '0px', padding: '0px' },
  contentCol: { backgroundColor: 'transparent', margin: '0px', padding: '0px' },
  desc1: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '0 0 18px', padding: '0px' },
  desc2: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '0px', padding: '0px' }
};

const DEFAULT_LOGISTICS = {
  card1Eyebrow: "HÉBERGEMENTS",
  card1Title: "Des adresses à votre image.",
  card1Desc: "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
  card2Eyebrow: "ACCOMPAGNEMENT",
  card2Title: "La bonne présence.",
  card2Desc: "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
  card3Eyebrow: "BUDGET & PRESTATIONS",
  card3Title: "Une proposition détaillée.",
  card3Desc: "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation.",
  block1_eyebrow: "HÉBERGEMENTS",
  block1_title: "Des adresses à votre image.",
  block1_desc: "Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.",
  block2_eyebrow: "ACCOMPAGNEMENT",
  block2_title: "La bonne présence.",
  block2_desc: "Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.",
  block3_eyebrow: "BUDGET & PRESTATIONS",
  block3_title: "Une proposition détaillée.",
  block3_desc: "Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation."
};

const DEFAULT_LOGISTICS_THEME = {
  section: { backgroundColor: '#542f39', margin: '0px', padding: '36px 7%', border: '0px', borderRadius: '0px', gap: '27px', width: '100%' },
  card: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px' },
  eyebrow: { color: '#ecc68d', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: 'normal', lineHeight: '1.6', margin: '0 0 14px', padding: '0px' },
  title: { color: '#fff7e8', backgroundColor: '', fontSize: '27px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.25', margin: '0 0 10px', padding: '0px' },
  desc: { color: '#f4ebe5', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.8', margin: '0px', padding: '0px' }
};

const DEFAULT_FAQ = {
  eyebrow: "AVANT DE CHOISIR",
  title: "Questions pour préparer ce voyage.",
  bottomLinkText: "Toutes les questions fréquentes →",
  bottomLinkUrl: "/faq",
  items: [
    {
      question: "Peut-on modifier les étapes et la durée ?",
      answer: "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.",
      q: "Peut-on modifier les étapes et la durée ?",
      a: "Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours."
    },
    {
      question: "Comment choisir nos hébergements ?",
      answer: "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.",
      q: "Comment choisir nos hébergements ?",
      a: "Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation."
    },
    {
      question: "Comment connaître le prix et les prestations ?",
      answer: "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.",
      q: "Comment connaître le prix et les prestations ?",
      a: "Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément."
    }
  ]
};

const DEFAULT_FAQ_THEME = {
  section: { backgroundColor: '#ffffff', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%' },
  eyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.6px', lineHeight: '1.75', margin: '0 0 10px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '40px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 25px', padding: '0px' },
  item: { backgroundColor: 'transparent', margin: '0px', padding: '18px 0', border: '', borderRadius: '0px' },
  question: { color: '#123f35', backgroundColor: '', fontSize: '25px', fontWeight: '400', fontFamily: "'Playfair Display', serif", letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '0px' },
  answer: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '18px 0 0', padding: '0px' },
  linkWrap: { backgroundColor: 'transparent', margin: '25px 0 0', padding: '0px', textAlign: 'left' },
  bottomLink: { color: '#123f35', backgroundColor: '', fontSize: '14px', fontWeight: '500', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '0px' }
};

const DEFAULT_RELATED_JOURNEYS = {
  eyebrow: "PROLONGER L’INSPIRATION",
  title: "D’autres itinéraires à découvrir.",
  allLinkText: "Toute notre collection →",
  allLinkUrl: "/voyages",
  linkText: "Toute notre collection →",
  linkUrl: "/voyages",
  journeys: [
    {
      image: "/ladakh-opt-960.webp",
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Vers le Ladakh, par la route",
      desc: "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",
      linkText: "Découvrir le parcours →",
      link: "/ladakh-route",
      linkUrl: "/ladakh-route"
    },
    {
      image: "/ladakh-opt-960.webp",
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Le Ladakh, l’essentiel",
      desc: "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",
      linkText: "Découvrir le parcours →",
      link: "/ladakh-essentiel",
      linkUrl: "/ladakh-essentiel"
    },
    {
      image: "/jaipur-opt-960.webp",
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "De palais en villages.",
      desc: "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
      linkText: "Découvrir le parcours →",
      link: "/rajasthan",
      linkUrl: "/rajasthan"
    }
  ],
  items: [
    {
      image: "/ladakh-opt-960.webp",
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Vers le Ladakh, par la route",
      desc: "Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.",
      linkText: "Découvrir le parcours →",
      link: "/ladakh-route",
      linkUrl: "/ladakh-route"
    },
    {
      image: "/ladakh-opt-960.webp",
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Le Ladakh, l’essentiel",
      desc: "Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.",
      linkText: "Découvrir le parcours →",
      link: "/ladakh-essentiel",
      linkUrl: "/ladakh-essentiel"
    },
    {
      image: "/jaipur-opt-960.webp",
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "De palais en villages.",
      desc: "Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.",
      linkText: "Découvrir le parcours →",
      link: "/rajasthan",
      linkUrl: "/rajasthan"
    }
  ]
};

const DEFAULT_RELATED_JOURNEYS_THEME = {
  section: { backgroundColor: '#fbfaf7', margin: '0px', padding: '48px 7%', border: '0px', borderRadius: '0px', width: '100%' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', gap: '20px' },
  headerEyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.6px', lineHeight: '1.75', margin: '0px', padding: '0px' },
  headerTitle: { color: '#123f35', backgroundColor: '', fontSize: '40px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.2', margin: '0px', padding: '0px' },
  headerLink: { color: '#a64e37', backgroundColor: '', fontSize: '14px', fontWeight: '500', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '0px' },
  grid: { gap: '28px', margin: '0px', padding: '0px' },
  card: { backgroundColor: 'transparent', margin: '0px', padding: '0px', border: '0px', borderRadius: '0px' },
  image: { width: '100%', height: '240px', objectFit: 'cover', borderRadius: '0px', margin: '0px', padding: '0px' },
  cardContent: { backgroundColor: 'transparent', margin: '0px', padding: '22px 0 28px' },
  cardEyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.3px', lineHeight: '1.6', margin: '0 0 10px', padding: '0px' },
  cardTitle: { color: '#123f35', backgroundColor: '', fontSize: '29px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.2', margin: '15px 0', padding: '0px' },
  cardDesc: { color: '#424e46', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.8', margin: '0 0 12px', padding: '0px' },
  cardLink: { color: '#a64e37', backgroundColor: '', fontSize: '14px', fontWeight: '500', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '0px' }
};

const DEFAULT_CTA = {
  eyebrow: "LA SUITE S’ÉCRIT AVEC VOUS",
  title: "Et si nous en parlions ?",
  desc: "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.",
  buttonText: "Créons votre voyage",
  buttonLink: "/creer-mon-voyage?envie=Aux%20sources%20du%20Gange"
};

const DEFAULT_CTA_THEME = {
  section: { backgroundColor: '#e8eadc', margin: '0px', padding: '45px 7%', border: '0px', borderRadius: '0px', width: '100%', textAlign: 'left' },
  eyebrow: { color: '#a64e37', backgroundColor: '', fontSize: '12px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '1.6px', lineHeight: '1.75', margin: '0 0 10px', padding: '0px' },
  title: { color: '#123f35', backgroundColor: '', fontSize: '43px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.2', margin: '0 0 15px', padding: '0px' },
  desc: { color: '#424e46', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.85', margin: '18px 0 25px', padding: '0px' },
  button: { color: '#ffffff', backgroundColor: '#a8762e', fontSize: '14px', fontWeight: '500', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '13px 28px', border: '0px', borderRadius: '4px' }
};

const DEFAULT_WHY_INDEORA = {
  eyebrow: "L’ATTENTION INDEORA",
  title: "Pourquoi voyager ",
  titleHighlight: "avec Indeora ?",
  linkText: "Rencontrer notre équipe →",
  linkUrl: "/a-propos",
  features: [
    {
      title: "Experts locaux",
      desc: "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      illustrationClass: "why-illustration-1",
      icon: "/why-icon-local.svg"
    },
    {
      title: "Voyages sur mesure",
      desc: "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      illustrationClass: "why-illustration-2",
      icon: "/why-icon-tailored.svg"
    },
    {
      title: "Guides privés",
      desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      illustrationClass: "why-illustration-3",
      icon: "/why-icon-guides.svg"
    },
    {
      title: "Assistance voyage 24h/24 et 7j/7",
      desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      illustrationClass: "why-illustration-4",
      icon: "/why-icon-assistance.svg"
    }
  ]
};

const DEFAULT_WHY_INDEORA_THEME = {
  section: { backgroundColor: '#f0eee7', margin: '0px', padding: '38px 7%', border: '0px', borderRadius: '0px', width: '100%' },
  heading: { backgroundColor: 'transparent', margin: '0 0 30px', padding: '0px', gap: '30px' },
  headerEyebrow: { color: '#817153', backgroundColor: '', fontSize: '11px', fontWeight: '400', fontFamily: '', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '2px', lineHeight: '1.6', margin: '0 0 12px', padding: '0px' },
  headerTitle: { color: '#292d2b', backgroundColor: '', fontSize: '38px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'left', letterSpacing: 'normal', lineHeight: '1.15', margin: '0px', padding: '0px' },
  headerLink: { color: '#817153', backgroundColor: '', fontSize: '14px', fontWeight: '500', fontFamily: '', letterSpacing: 'normal', lineHeight: '1.6', margin: '0px', padding: '0px' },
  grid: { gap: '22px', margin: '0px', padding: '0px' },
  card: { backgroundColor: '#302e29', margin: '0px', padding: '25px 22px 28px', border: '1px solid #5e594f', borderRadius: '18px', textAlign: 'center' },
  icon: { width: '120px', height: '110px', borderRadius: '50%', margin: '0 auto 15px', padding: '0px', backgroundColor: '' },
  cardTitle: { color: '#fffaf0', backgroundColor: '', fontSize: '26px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', letterSpacing: 'normal', lineHeight: '1.25', margin: '17px 0 18px', padding: '0px' },
  cardDesc: { color: '#e2ded6', backgroundColor: '', fontSize: '15px', fontWeight: '400', fontFamily: '', textAlign: 'center', letterSpacing: 'normal', lineHeight: '1.9', margin: '0px', padding: '0px' }
};

export default function RajasthanRuralAdminPage() {
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [heroTheme, setHeroTheme] = useState(DEFAULT_HERO_THEME);
  const [postageData, setPostageData] = useState(DEFAULT_POSTAGE);
  const [postageTheme, setPostageTheme] = useState(DEFAULT_POSTAGE_THEME);
  const [factsData, setFactsData] = useState(DEFAULT_FACTS);
  const [factsTheme, setFactsTheme] = useState(DEFAULT_FACTS_THEME);
  const [chaptersData, setChaptersData] = useState(DEFAULT_CHAPTERS);
  const [chaptersTheme, setChaptersTheme] = useState(DEFAULT_CHAPTERS_THEME);
  const [highlightsData, setHighlightsData] = useState(DEFAULT_HIGHLIGHTS);
  const [highlightsTheme, setHighlightsTheme] = useState(DEFAULT_HIGHLIGHTS_THEME);
  const [filVoyageData, setFilVoyageData] = useState(DEFAULT_FIL_VOYAGE);
  const [filVoyageTheme, setFilVoyageTheme] = useState(DEFAULT_FIL_VOYAGE_THEME);
  const [rythmeData, setRythmeData] = useState(DEFAULT_RYTHME);
  const [rythmeTheme, setRythmeTheme] = useState(DEFAULT_RYTHME_THEME);
  const [adviceData, setAdviceData] = useState(DEFAULT_ADVICE);
  const [adviceTheme, setAdviceTheme] = useState(DEFAULT_ADVICE_THEME);
  const [programmeData, setProgrammeData] = useState(DEFAULT_PROGRAMME);
  const [programmeTheme, setProgrammeTheme] = useState(DEFAULT_PROGRAMME_THEME);
  const [organisationData, setOrganisationData] = useState(DEFAULT_ORGANISATION);
  const [organisationTheme, setOrganisationTheme] = useState(DEFAULT_ORGANISATION_THEME);
  const [logisticsData, setLogisticsData] = useState(DEFAULT_LOGISTICS);
  const [logisticsTheme, setLogisticsTheme] = useState(DEFAULT_LOGISTICS_THEME);
  const [faqData, setFaqData] = useState(DEFAULT_FAQ);
  const [faqTheme, setFaqTheme] = useState(DEFAULT_FAQ_THEME);
  const [relatedJourneysData, setRelatedJourneysData] = useState(DEFAULT_RELATED_JOURNEYS);
  const [relatedJourneysTheme, setRelatedJourneysTheme] = useState(DEFAULT_RELATED_JOURNEYS_THEME);
  const [ctaData, setCtaData] = useState(DEFAULT_CTA);
  const [ctaTheme, setCtaTheme] = useState(DEFAULT_CTA_THEME);
  const [whyIndeoraData, setWhyIndeoraData] = useState(DEFAULT_WHY_INDEORA);
  const [whyIndeoraTheme, setWhyIndeoraTheme] = useState(DEFAULT_WHY_INDEORA_THEME);
  const [loading, setLoading] = useState(true);
  const [savingHero, setSavingHero] = useState(false);
  const [savingHeroTheme, setSavingHeroTheme] = useState(false);
  const [savingPostage, setSavingPostage] = useState(false);
  const [savingPostageTheme, setSavingPostageTheme] = useState(false);
  const [savingFacts, setSavingFacts] = useState(false);
  const [savingFactsTheme, setSavingFactsTheme] = useState(false);
  const [savingChapters, setSavingChapters] = useState(false);
  const [savingChaptersTheme, setSavingChaptersTheme] = useState(false);
  const [savingHighlights, setSavingHighlights] = useState(false);
  const [savingHighlightsTheme, setSavingHighlightsTheme] = useState(false);
  const [savingFilVoyage, setSavingFilVoyage] = useState(false);
  const [savingFilVoyageTheme, setSavingFilVoyageTheme] = useState(false);
  const [savingRythme, setSavingRythme] = useState(false);
  const [savingRythmeTheme, setSavingRythmeTheme] = useState(false);
  const [savingAdvice, setSavingAdvice] = useState(false);
  const [savingAdviceTheme, setSavingAdviceTheme] = useState(false);
  const [savingProgramme, setSavingProgramme] = useState(false);
  const [savingProgrammeTheme, setSavingProgrammeTheme] = useState(false);
  const [savingOrganisation, setSavingOrganisation] = useState(false);
  const [savingOrganisationTheme, setSavingOrganisationTheme] = useState(false);
  const [savingLogistics, setSavingLogistics] = useState(false);
  const [savingLogisticsTheme, setSavingLogisticsTheme] = useState(false);
  const [savingFaq, setSavingFaq] = useState(false);
  const [savingFaqTheme, setSavingFaqTheme] = useState(false);
  const [savingRelatedJourneys, setSavingRelatedJourneys] = useState(false);
  const [savingRelatedJourneysTheme, setSavingRelatedJourneysTheme] = useState(false);
  const [savingCta, setSavingCta] = useState(false);
  const [savingCtaTheme, setSavingCtaTheme] = useState(false);
  const [savingWhyIndeora, setSavingWhyIndeora] = useState(false);
  const [savingWhyIndeoraTheme, setSavingWhyIndeoraTheme] = useState(false);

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
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/sources-gange/hero').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/hero-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/postage').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/postage-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/facts').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/facts-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/chapters').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/chapters-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/highlights').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/highlights-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/fil-voyage').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/fil-voyage-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/rythme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/rythme-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/reading-advice').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/reading-advice-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/programme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/programme-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/organisation').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/organisation-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/logistics').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/logistics-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/faq').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/faq-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/related-journeys').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/related-journeys-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/cta').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/cta-theme').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/why-indeora').then((res) => res.json()).catch(() => null),
      fetch('/api/admin/sources-gange/why-indeora-theme').then((res) => res.json()).catch(() => null)
    ])
      .then(([heroRes, heroThemeRes, postageRes, postageThemeRes, factsRes, factsThemeRes, chaptersRes, chaptersThemeRes, highlightsRes, highlightsThemeRes, filRes, filThemeRes, rythmeRes, rythmeThemeRes, adviceRes, adviceThemeRes, progRes, progThemeRes, orgRes, orgThemeRes, logRes, logThemeRes, faqRes, faqThemeRes, relRes, relThemeRes, ctaRes, ctaThemeRes, whyRes, whyThemeRes]) => {
        if (heroRes?.success && heroRes.data) {
          const rawHero = heroRes.data;
          setHeroData({
            ...DEFAULT_HERO,
            ...rawHero,
            desc: rawHero.desc || rawHero.subtitle || DEFAULT_HERO.desc,
            subtitle: rawHero.subtitle || rawHero.desc || DEFAULT_HERO.subtitle
          });
        }
        if (heroThemeRes?.success && heroThemeRes.data) {
          setHeroTheme({ ...DEFAULT_HERO_THEME, ...heroThemeRes.data });
        }
        if (postageRes?.success && postageRes.data) {
          setPostageData({ ...DEFAULT_POSTAGE, ...postageRes.data });
        }
        if (postageThemeRes?.success && postageThemeRes.data) {
          setPostageTheme({ ...DEFAULT_POSTAGE_THEME, ...postageThemeRes.data });
        }
        if (factsRes?.success && factsRes.data) {
          const rawFacts = factsRes.data;
          setFactsData({
            ...DEFAULT_FACTS,
            ...rawFacts,
            dureeLabel: rawFacts.dureeLabel || rawFacts.label1 || DEFAULT_FACTS.dureeLabel,
            dureeValue: rawFacts.dureeValue || rawFacts.value1 || DEFAULT_FACTS.dureeValue,
            faconLabel: rawFacts.faconLabel || rawFacts.label2 || DEFAULT_FACTS.faconLabel,
            faconValue: rawFacts.faconValue || rawFacts.value2 || DEFAULT_FACTS.faconValue,
            equipeLabel: rawFacts.equipeLabel || rawFacts.label3 || DEFAULT_FACTS.equipeLabel,
            equipeValue: rawFacts.equipeValue || rawFacts.value3 || DEFAULT_FACTS.equipeValue,
            label1: rawFacts.label1 || rawFacts.dureeLabel || DEFAULT_FACTS.label1,
            value1: rawFacts.value1 || rawFacts.dureeValue || DEFAULT_FACTS.value1,
            label2: rawFacts.label2 || rawFacts.faconLabel || DEFAULT_FACTS.label2,
            value2: rawFacts.value2 || rawFacts.faconValue || DEFAULT_FACTS.value2,
            label3: rawFacts.label3 || rawFacts.equipeLabel || DEFAULT_FACTS.label3,
            value3: rawFacts.value3 || rawFacts.equipeValue || DEFAULT_FACTS.value3,
          });
        }
        if (factsThemeRes?.success && factsThemeRes.data) {
          setFactsTheme({ ...DEFAULT_FACTS_THEME, ...factsThemeRes.data });
        }
        if (chaptersRes?.success && chaptersRes.data) {
          setChaptersData({ ...DEFAULT_CHAPTERS, ...chaptersRes.data });
        }
        if (chaptersThemeRes?.success && chaptersThemeRes.data) {
          setChaptersTheme({ ...DEFAULT_CHAPTERS_THEME, ...chaptersThemeRes.data });
        }
        if (highlightsRes?.success && highlightsRes.data) {
          const raw = highlightsRes.data;
          setHighlightsData({
            ...DEFAULT_HIGHLIGHTS,
            ...raw,
            item1Number: raw.item1Number || (raw.items && raw.items[0]?.number) || DEFAULT_HIGHLIGHTS.item1Number,
            item1Text: raw.item1Text || (raw.items && raw.items[0]?.title) || DEFAULT_HIGHLIGHTS.item1Text,
            item2Number: raw.item2Number || (raw.items && raw.items[1]?.number) || DEFAULT_HIGHLIGHTS.item2Number,
            item2Text: raw.item2Text || (raw.items && raw.items[1]?.title) || DEFAULT_HIGHLIGHTS.item2Text,
            item3Number: raw.item3Number || (raw.items && raw.items[2]?.number) || DEFAULT_HIGHLIGHTS.item3Number,
            item3Text: raw.item3Text || (raw.items && raw.items[2]?.title) || DEFAULT_HIGHLIGHTS.item3Text
          });
        }
        if (highlightsThemeRes?.success && highlightsThemeRes.data) {
          setHighlightsTheme({ ...DEFAULT_HIGHLIGHTS_THEME, ...highlightsThemeRes.data });
        }
        if (filRes?.success && filRes.data) {
          setFilVoyageData({ ...DEFAULT_FIL_VOYAGE, ...filRes.data });
        }
        if (filThemeRes?.success && filThemeRes.data) {
          setFilVoyageTheme({ ...DEFAULT_FIL_VOYAGE_THEME, ...filThemeRes.data });
        }
        if (rythmeRes?.success && rythmeRes.data) {
          setRythmeData({ ...DEFAULT_RYTHME, ...rythmeRes.data });
        }
        if (rythmeThemeRes?.success && rythmeThemeRes.data) {
          setRythmeTheme({ ...DEFAULT_RYTHME_THEME, ...rythmeThemeRes.data });
        }
        if (adviceRes?.success && adviceRes.data) {
          setAdviceData({ ...DEFAULT_ADVICE, ...adviceRes.data });
        }
        if (adviceThemeRes?.success && adviceThemeRes.data) {
          setAdviceTheme({ ...DEFAULT_ADVICE_THEME, ...adviceThemeRes.data });
        }
        if (progRes?.success && progRes.data) {
          const rawProg = progRes.data;
          const rawDays = (rawProg.days && rawProg.days.length > 0)
            ? rawProg.days
            : (rawProg.steps && rawProg.steps.length > 0)
              ? rawProg.steps.map((s) => ({ dayNumber: s.num || s.dayNumber, title: s.title, desc: s.desc, night: s.night || '' }))
              : DEFAULT_PROGRAMME.days;
          setProgrammeData({
            ...DEFAULT_PROGRAMME,
            ...rawProg,
            days: rawDays
          });
        }
        if (progThemeRes?.success && progThemeRes.data) {
          setProgrammeTheme({ ...DEFAULT_PROGRAMME_THEME, ...progThemeRes.data });
        }
        if (orgRes?.success && orgRes.data) {
          setOrganisationData({ ...DEFAULT_ORGANISATION, ...orgRes.data });
        }
        if (orgThemeRes?.success && orgThemeRes.data) {
          setOrganisationTheme({ ...DEFAULT_ORGANISATION_THEME, ...orgThemeRes.data });
        }
        if (logRes?.success && logRes.data) {
          const rawLog = logRes.data;
          setLogisticsData({
            ...DEFAULT_LOGISTICS,
            ...rawLog,
            card1Eyebrow: rawLog.card1Eyebrow || rawLog.block1_eyebrow || DEFAULT_LOGISTICS.block1_eyebrow,
            card1Title: rawLog.card1Title || rawLog.block1_title || DEFAULT_LOGISTICS.block1_title,
            card1Desc: rawLog.card1Desc || rawLog.block1_desc || DEFAULT_LOGISTICS.block1_desc,
            card2Eyebrow: rawLog.card2Eyebrow || rawLog.block2_eyebrow || DEFAULT_LOGISTICS.block2_eyebrow,
            card2Title: rawLog.card2Title || rawLog.block2_title || DEFAULT_LOGISTICS.block2_title,
            card2Desc: rawLog.card2Desc || rawLog.block2_desc || DEFAULT_LOGISTICS.block2_desc,
            card3Eyebrow: rawLog.card3Eyebrow || rawLog.block3_eyebrow || DEFAULT_LOGISTICS.block3_eyebrow,
            card3Title: rawLog.card3Title || rawLog.block3_title || DEFAULT_LOGISTICS.block3_title,
            card3Desc: rawLog.card3Desc || rawLog.block3_desc || DEFAULT_LOGISTICS.block3_desc,
            block1_eyebrow: rawLog.block1_eyebrow || rawLog.card1Eyebrow || DEFAULT_LOGISTICS.block1_eyebrow,
            block1_title: rawLog.block1_title || rawLog.card1Title || DEFAULT_LOGISTICS.block1_title,
            block1_desc: rawLog.block1_desc || rawLog.card1Desc || DEFAULT_LOGISTICS.block1_desc,
            block2_eyebrow: rawLog.block2_eyebrow || rawLog.card2Eyebrow || DEFAULT_LOGISTICS.block2_eyebrow,
            block2_title: rawLog.block2_title || rawLog.card2Title || DEFAULT_LOGISTICS.block2_title,
            block2_desc: rawLog.block2_desc || rawLog.card2Desc || DEFAULT_LOGISTICS.block2_desc,
            block3_eyebrow: rawLog.block3_eyebrow || rawLog.card3Eyebrow || DEFAULT_LOGISTICS.block3_eyebrow,
            block3_title: rawLog.block3_title || rawLog.card3Title || DEFAULT_LOGISTICS.block3_title,
            block3_desc: rawLog.block3_desc || rawLog.card3Desc || DEFAULT_LOGISTICS.block3_desc,
          });
        }
        if (logThemeRes?.success && logThemeRes.data) {
          setLogisticsTheme({ ...DEFAULT_LOGISTICS_THEME, ...logThemeRes.data });
        }
        if (faqRes?.success && faqRes.data) {
          const rawFaq = faqRes.data;
          const rawItems = Array.isArray(rawFaq.items)
            ? rawFaq.items.map((it) => ({
                question: it.question || it.q || '',
                answer: it.answer || it.a || '',
                q: it.q || it.question || '',
                a: it.a || it.answer || ''
              }))
            : DEFAULT_FAQ.items;
          setFaqData({
            ...DEFAULT_FAQ,
            ...rawFaq,
            bottomLinkText: rawFaq.bottomLinkText || rawFaq.linkText || DEFAULT_FAQ.bottomLinkText,
            bottomLinkUrl: rawFaq.bottomLinkUrl || rawFaq.linkUrl || DEFAULT_FAQ.bottomLinkUrl,
            items: rawItems
          });
        }
        if (faqThemeRes?.success && faqThemeRes.data) {
          setFaqTheme({ ...DEFAULT_FAQ_THEME, ...faqThemeRes.data });
        }
        if (relRes?.success && relRes.data) {
          const rawRel = relRes.data;
          const rawCards = (Array.isArray(rawRel.journeys) && rawRel.journeys.length > 0)
            ? rawRel.journeys
            : (Array.isArray(rawRel.items) && rawRel.items.length > 0)
              ? rawRel.items.map((it) => ({
                  image: it.image || '',
                  eyebrow: it.eyebrow || 'UNE AUTRE FAÇON DE VOYAGER',
                  title: it.title || '',
                  desc: it.desc || '',
                  linkText: it.linkText || 'Découvrir le parcours →',
                  link: it.link || it.linkUrl || '',
                  linkUrl: it.linkUrl || it.link || ''
                }))
              : DEFAULT_RELATED_JOURNEYS.journeys;
          setRelatedJourneysData({
            ...DEFAULT_RELATED_JOURNEYS,
            ...rawRel,
            allLinkText: rawRel.allLinkText || rawRel.linkText || DEFAULT_RELATED_JOURNEYS.allLinkText,
            allLinkUrl: rawRel.allLinkUrl || rawRel.linkUrl || DEFAULT_RELATED_JOURNEYS.allLinkUrl,
            journeys: rawCards,
            items: rawCards
          });
        }
        if (relThemeRes?.success && relThemeRes.data) {
          setRelatedJourneysTheme({ ...DEFAULT_RELATED_JOURNEYS_THEME, ...relThemeRes.data });
        }
        if (ctaRes?.success && ctaRes.data) {
          setCtaData({ ...DEFAULT_CTA, ...ctaRes.data });
        }
        if (ctaThemeRes?.success && ctaThemeRes.data) {
          setCtaTheme({ ...DEFAULT_CTA_THEME, ...ctaThemeRes.data });
        }
        if (whyRes?.success && whyRes.data) {
          setWhyIndeoraData({ ...DEFAULT_WHY_INDEORA, ...whyRes.data });
        }
        if (whyThemeRes?.success && whyThemeRes.data) {
          setWhyIndeoraTheme({ ...DEFAULT_WHY_INDEORA_THEME, ...whyThemeRes.data });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load rajasthan data:', err);
        setLoading(false);
      });
  }, []);

  const handleHeroThemeChange = (element, field, value) => {
    setHeroTheme(prev => ({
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
      const res = await fetch('/api/admin/sources-gange/hero-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(heroTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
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
      await fetch('/api/admin/sources-gange/hero-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_HERO_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingHeroTheme(false);
    }
  };

  const handleHeroSubmit = async (e) => {
    e.preventDefault();
    setSavingHero(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(heroData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingHero(false);
    }
  };

  const handlePostageSubmit = async (e) => {
    e.preventDefault();
    setSavingPostage(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/postage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postageData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingPostage(false);
    }
  };

  const handlePostageReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les valeurs par défaut de la signature ?')) return;
    setPostageData(DEFAULT_POSTAGE);
    setSavingPostage(true);
    try {
      await fetch('/api/admin/sources-gange/postage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_POSTAGE)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingPostage(false);
    }
  };

  const handlePostageThemeChange = (element, field, value) => {
    setPostageTheme(prev => ({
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
      const res = await fetch('/api/admin/sources-gange/postage-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postageTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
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
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la Signature ?')) return;
    setPostageTheme(DEFAULT_POSTAGE_THEME);
    setSavingPostageTheme(true);
    try {
      await fetch('/api/admin/sources-gange/postage-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_POSTAGE_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingPostageTheme(false);
    }
  };

  const handleFactsSubmit = async (e) => {
    e.preventDefault();
    setSavingFacts(true);
    setSaveSuccess(false);

    const payload = {
      ...factsData,
      dureeLabel: factsData.dureeLabel || factsData.label1,
      dureeValue: factsData.dureeValue || factsData.value1,
      faconLabel: factsData.faconLabel || factsData.label2,
      faconValue: factsData.faconValue || factsData.value2,
      equipeLabel: factsData.equipeLabel || factsData.label3,
      equipeValue: factsData.equipeValue || factsData.value3,
      label1: factsData.label1 || factsData.dureeLabel,
      value1: factsData.value1 || factsData.dureeValue,
      label2: factsData.label2 || factsData.faconLabel,
      value2: factsData.value2 || factsData.faconValue,
      label3: factsData.label3 || factsData.equipeLabel,
      value3: factsData.value3 || factsData.equipeValue,
    };

    try {
      const res = await fetch('/api/admin/sources-gange/facts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingFacts(false);
    }
  };

  const handleFactsReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les repères du voyage ?')) return;
    setFactsData(DEFAULT_FACTS);
    setSavingFacts(true);
    try {
      await fetch('/api/admin/sources-gange/facts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_FACTS)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingFacts(false);
    }
  };

  const handleFactsThemeChange = (element, field, value) => {
    setFactsTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleFactsThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingFactsTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/facts-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(factsTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingFactsTheme(false);
    }
  };

  const handleFactsThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles des Repères du Voyage ?')) return;
    setFactsTheme(DEFAULT_FACTS_THEME);
    setSavingFactsTheme(true);
    try {
      await fetch('/api/admin/sources-gange/facts-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_FACTS_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingFactsTheme(false);
    }
  };

  const handleChaptersSubmit = async (e) => {
    e.preventDefault();
    setSavingChapters(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/chapters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(chaptersData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingChapters(false);
    }
  };

  const handleChaptersReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser le sommaire du voyage ?')) return;
    setChaptersData(DEFAULT_CHAPTERS);
    setSavingChapters(true);
    try {
      await fetch('/api/admin/sources-gange/chapters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_CHAPTERS)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingChapters(false);
    }
  };

  const handleChaptersThemeChange = (element, field, value) => {
    setChaptersTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleChaptersThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingChaptersTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/chapters-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(chaptersTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingChaptersTheme(false);
    }
  };

  const handleChaptersThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles du Sommaire du Voyage ?')) return;
    setChaptersTheme(DEFAULT_CHAPTERS_THEME);
    setSavingChaptersTheme(true);
    try {
      await fetch('/api/admin/sources-gange/chapters-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_CHAPTERS_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingChaptersTheme(false);
    }
  };

  const handleHighlightsSubmit = async (e) => {
    e.preventDefault();
    setSavingHighlights(true);
    setSaveSuccess(false);

    const payload = {
      ...highlightsData,
      item1Number: highlightsData.item1Number || "01",
      item1Text: highlightsData.item1Text || "Les rives du Gange à Rishikesh",
      item2Number: highlightsData.item2Number || "02",
      item2Text: highlightsData.item2Text || "Les traditions vivantes de Haridwar",
      item3Number: highlightsData.item3Number || "03",
      item3Text: highlightsData.item3Text || "Les ghats et les ruelles de Varanasi",
      items: [
        { num: highlightsData.item1Number || "01", title: highlightsData.item1Text || "Les rives du Gange à Rishikesh", desc: "" },
        { num: highlightsData.item2Number || "02", title: highlightsData.item2Text || "Les traditions vivantes de Haridwar", desc: "" },
        { num: highlightsData.item3Number || "03", title: highlightsData.item3Text || "Les ghats et les ruelles de Varanasi", desc: "" }
      ]
    };

    try {
      const res = await fetch('/api/admin/sources-gange/highlights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingHighlights(false);
    }
  };

  const handleHighlightsReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les moments du voyage ?')) return;
    setHighlightsData(DEFAULT_HIGHLIGHTS);
    setSavingHighlights(true);
    try {
      await fetch('/api/admin/sources-gange/highlights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_HIGHLIGHTS)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingHighlights(false);
    }
  };

  const handleHighlightsThemeChange = (element, field, value) => {
    setHighlightsTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleHighlightsThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingHighlightsTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/highlights-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(highlightsTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingHighlightsTheme(false);
    }
  };

  const handleHighlightsThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles des Moments du Voyage ?')) return;
    setHighlightsTheme(DEFAULT_HIGHLIGHTS_THEME);
    setSavingHighlightsTheme(true);
    try {
      await fetch('/api/admin/sources-gange/highlights-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_HIGHLIGHTS_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingHighlightsTheme(false);
    }
  };

  const handleFilVoyageSubmit = async (e) => {
    e.preventDefault();
    setSavingFilVoyage(true);
    setSaveSuccess(false);

    const payload = {
      ...filVoyageData,
      title: filVoyageData.title || "L’esprit du voyage.",
      desc1: filVoyageData.desc1 || filVoyageData.route || "Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.",
      desc2: filVoyageData.desc2 || filVoyageData.desc || "Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.",
      route: filVoyageData.route || filVoyageData.desc1,
      desc: filVoyageData.desc || filVoyageData.desc2
    };

    try {
      const res = await fetch('/api/admin/sources-gange/fil-voyage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingFilVoyage(false);
    }
  };

  const handleFilVoyageReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser le fil du voyage ?')) return;
    setFilVoyageData(DEFAULT_FIL_VOYAGE);
    setSavingFilVoyage(true);
    try {
      await fetch('/api/admin/sources-gange/fil-voyage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_FIL_VOYAGE)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingFilVoyage(false);
    }
  };

  const handleFilVoyageThemeChange = (element, field, value) => {
    setFilVoyageTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleFilVoyageThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingFilVoyageTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/fil-voyage-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filVoyageTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingFilVoyageTheme(false);
    }
  };

  const handleFilVoyageThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles du Fil du Voyage ?')) return;
    setFilVoyageTheme(DEFAULT_FIL_VOYAGE_THEME);
    setSavingFilVoyageTheme(true);
    try {
      await fetch('/api/admin/sources-gange/fil-voyage-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_FIL_VOYAGE_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingFilVoyageTheme(false);
    }
  };

  const handleRythmeSubmit = async (e) => {
    e.preventDefault();
    setSavingRythme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/rythme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rythmeData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingRythme(false);
    }
  };

  const handleRythmeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser le rythme du parcours ?')) return;
    setRythmeData(DEFAULT_RYTHME);
    setSavingRythme(true);
    try {
      await fetch('/api/admin/sources-gange/rythme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_RYTHME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingRythme(false);
    }
  };

  const handleRythmeThemeChange = (element, field, value) => {
    setRythmeTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleRythmeThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingRythmeTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/rythme-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rythmeTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingRythmeTheme(false);
    }
  };

  const handleRythmeThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles du Rythme de ce Parcours ?')) return;
    setRythmeTheme(DEFAULT_RYTHME_THEME);
    setSavingRythmeTheme(true);
    try {
      await fetch('/api/admin/sources-gange/rythme-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_RYTHME_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingRythmeTheme(false);
    }
  };

  const handleAdviceSubmit = async (e) => {
    e.preventDefault();
    setSavingAdvice(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/reading-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adviceData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingAdvice(false);
    }
  };

  const handleAdviceReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les conseils de lecture (Pour préparer ce parcours) ?')) return;
    setAdviceData(DEFAULT_ADVICE);
    setSavingAdvice(true);
    try {
      await fetch('/api/admin/sources-gange/reading-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_ADVICE)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingAdvice(false);
    }
  };

  const handleAdviceThemeChange = (element, field, value) => {
    setAdviceTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleAdviceThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingAdviceTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/reading-advice-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(adviceTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingAdviceTheme(false);
    }
  };

  const handleAdviceThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de Pour Préparer ce Parcours ?')) return;
    setAdviceTheme(DEFAULT_ADVICE_THEME);
    setSavingAdviceTheme(true);
    try {
      await fetch('/api/admin/sources-gange/reading-advice-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_ADVICE_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingAdviceTheme(false);
    }
  };

  const handleProgrammeSubmit = async (e) => {
    e.preventDefault();
    setSavingProgramme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/programme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(programmeData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingProgramme(false);
    }
  };

  const handleProgrammeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser tout le programme (jour après jour) ?')) return;
    setProgrammeData(DEFAULT_PROGRAMME);
    setSavingProgramme(true);
    try {
      await fetch('/api/admin/sources-gange/programme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_PROGRAMME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingProgramme(false);
    }
  };

  const handleProgrammeThemeChange = (element, field, value) => {
    setProgrammeTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleProgrammeThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingProgrammeTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/programme-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(programmeTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingProgrammeTheme(false);
    }
  };

  const handleProgrammeThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles du Programme (Jour par Jour) ?')) return;
    setProgrammeTheme(DEFAULT_PROGRAMME_THEME);
    setSavingProgrammeTheme(true);
    try {
      await fetch('/api/admin/sources-gange/programme-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_PROGRAMME_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingProgrammeTheme(false);
    }
  };

  const updateProgrammeDay = (index, field, value) => {
    const updatedDays = [...(programmeData.days || [])];
    updatedDays[index] = {
      ...updatedDays[index],
      [field]: value
    };
    setProgrammeData({ ...programmeData, days: updatedDays });
  };

  const addProgrammeDay = () => {
    const currentDays = programmeData.days || [];
    const nextNum = currentDays.length + 1;
    const formattedNum = nextNum < 10 ? `0${nextNum}` : `${nextNum}`;
    const newDay = {
      dayNumber: formattedNum,
      title: `Étape ${nextNum}`,
      desc: "Description de la journée...",
      night: `Nuit : Étape ${nextNum}`
    };
    setProgrammeData({
      ...programmeData,
      days: [...currentDays, newDay]
    });
  };

  const removeProgrammeDay = (index) => {
    if (!confirm(`Voulez-vous vraiment supprimer le jour ${index + 1} ?`)) return;
    const currentDays = programmeData.days || [];
    const updatedDays = currentDays.filter((_, i) => i !== index);
    setProgrammeData({
      ...programmeData,
      days: updatedDays
    });
  };

  const handleOrganisationSubmit = async (e) => {
    e.preventDefault();
    setSavingOrganisation(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/organisation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(organisationData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingOrganisation(false);
    }
  };

  const handleOrganisationReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser la section Hébergements, visites et organisation ?')) return;
    setOrganisationData(DEFAULT_ORGANISATION);
    setSavingOrganisation(true);
    try {
      await fetch('/api/admin/sources-gange/organisation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_ORGANISATION)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingOrganisation(false);
    }
  };

  const handleOrganisationThemeChange = (element, field, value) => {
    setOrganisationTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleOrganisationThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingOrganisationTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/organisation-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(organisationTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingOrganisationTheme(false);
    }
  };

  const handleOrganisationThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de Hébergements, Visites et Organisation ?')) return;
    setOrganisationTheme(DEFAULT_ORGANISATION_THEME);
    setSavingOrganisationTheme(true);
    try {
      await fetch('/api/admin/sources-gange/organisation-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_ORGANISATION_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingOrganisationTheme(false);
    }
  };

  const handleLogisticsSubmit = async (e) => {
    e.preventDefault();
    setSavingLogistics(true);
    setSaveSuccess(false);

    const payload = {
      ...logisticsData,
      card1Eyebrow: logisticsData.card1Eyebrow || logisticsData.block1_eyebrow || DEFAULT_LOGISTICS.block1_eyebrow,
      card1Title: logisticsData.card1Title || logisticsData.block1_title || DEFAULT_LOGISTICS.block1_title,
      card1Desc: logisticsData.card1Desc || logisticsData.block1_desc || DEFAULT_LOGISTICS.block1_desc,
      card2Eyebrow: logisticsData.card2Eyebrow || logisticsData.block2_eyebrow || DEFAULT_LOGISTICS.block2_eyebrow,
      card2Title: logisticsData.card2Title || logisticsData.block2_title || DEFAULT_LOGISTICS.block2_title,
      card2Desc: logisticsData.card2Desc || logisticsData.block2_desc || DEFAULT_LOGISTICS.block2_desc,
      card3Eyebrow: logisticsData.card3Eyebrow || logisticsData.block3_eyebrow || DEFAULT_LOGISTICS.block3_eyebrow,
      card3Title: logisticsData.card3Title || logisticsData.block3_title || DEFAULT_LOGISTICS.block3_title,
      card3Desc: logisticsData.card3Desc || logisticsData.block3_desc || DEFAULT_LOGISTICS.block3_desc,
      block1_eyebrow: logisticsData.block1_eyebrow || logisticsData.card1Eyebrow || DEFAULT_LOGISTICS.block1_eyebrow,
      block1_title: logisticsData.block1_title || logisticsData.card1Title || DEFAULT_LOGISTICS.block1_title,
      block1_desc: logisticsData.block1_desc || logisticsData.card1Desc || DEFAULT_LOGISTICS.block1_desc,
      block2_eyebrow: logisticsData.block2_eyebrow || logisticsData.card2Eyebrow || DEFAULT_LOGISTICS.block2_eyebrow,
      block2_title: logisticsData.block2_title || logisticsData.card2Title || DEFAULT_LOGISTICS.block2_title,
      block2_desc: logisticsData.block2_desc || logisticsData.card2Desc || DEFAULT_LOGISTICS.block2_desc,
      block3_eyebrow: logisticsData.block3_eyebrow || logisticsData.card3Eyebrow || DEFAULT_LOGISTICS.block3_eyebrow,
      block3_title: logisticsData.block3_title || logisticsData.card3Title || DEFAULT_LOGISTICS.block3_title,
      block3_desc: logisticsData.block3_desc || logisticsData.card3Desc || DEFAULT_LOGISTICS.block3_desc,
    };

    try {
      const res = await fetch('/api/admin/sources-gange/logistics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingLogistics(false);
    }
  };

  const handleLogisticsReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les 3 blocs logistiques (Hébergements, Accompagnement, Budget) ?')) return;
    setLogisticsData(DEFAULT_LOGISTICS);
    setSavingLogistics(true);
    try {
      await fetch('/api/admin/sources-gange/logistics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_LOGISTICS)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingLogistics(false);
    }
  };

  const handleLogisticsThemeChange = (element, field, value) => {
    setLogisticsTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleLogisticsThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingLogisticsTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/logistics-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(logisticsTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingLogisticsTheme(false);
    }
  };

  const handleLogisticsThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de Logistique du Voyage (Bande Sombre) ?')) return;
    setLogisticsTheme(DEFAULT_LOGISTICS_THEME);
    setSavingLogisticsTheme(true);
    try {
      await fetch('/api/admin/sources-gange/logistics-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_LOGISTICS_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingLogisticsTheme(false);
    }
  };

  const handleFaqSubmit = async (e) => {
    e.preventDefault();
    setSavingFaq(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/faq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(faqData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingFaq(false);
    }
  };

  const handleFaqReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser la section Questions Fréquentes (FAQ) ?')) return;
    setFaqData(DEFAULT_FAQ);
    setSavingFaq(true);
    try {
      await fetch('/api/admin/sources-gange/faq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_FAQ)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingFaq(false);
    }
  };

  const updateFaqItem = (index, field, value) => {
    const updatedItems = [...(faqData.items || [])];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    };
    setFaqData({ ...faqData, items: updatedItems });
  };

  const addFaqItem = () => {
    const currentItems = faqData.items || [];
    const newItem = {
      question: "Nouvelle question ?",
      answer: "Réponse détaillée à la question..."
    };
    setFaqData({
      ...faqData,
      items: [...currentItems, newItem]
    });
  };

  const removeFaqItem = (index) => {
    if (!confirm(`Voulez-vous vraiment supprimer la question ${index + 1} ?`)) return;
    const currentItems = faqData.items || [];
    const updatedItems = currentItems.filter((_, i) => i !== index);
    setFaqData({
      ...faqData,
      items: updatedItems
    });
  };

  const handleFaqThemeChange = (element, field, value) => {
    setFaqTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleFaqThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingFaqTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/faq-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(faqTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingFaqTheme(false);
    }
  };

  const handleFaqThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de Questions Fréquentes (FAQ) ?')) return;
    setFaqTheme(DEFAULT_FAQ_THEME);
    setSavingFaqTheme(true);
    try {
      await fetch('/api/admin/sources-gange/faq-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_FAQ_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingFaqTheme(false);
    }
  };

  const handleRelatedJourneysSubmit = async (e) => {
    e.preventDefault();
    setSavingRelatedJourneys(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/related-journeys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(relatedJourneysData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingRelatedJourneys(false);
    }
  };

  const handleRelatedJourneysReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser la section D’autres itinéraires à découvrir ?')) return;
    setRelatedJourneysData(DEFAULT_RELATED_JOURNEYS);
    setSavingRelatedJourneys(true);
    try {
      await fetch('/api/admin/sources-gange/related-journeys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_RELATED_JOURNEYS)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingRelatedJourneys(false);
    }
  };

  const updateRelatedJourneyCard = (index, field, value) => {
    const updatedJourneys = [...(relatedJourneysData.journeys || [])];
    updatedJourneys[index] = {
      ...updatedJourneys[index],
      [field]: value
    };
    setRelatedJourneysData({ ...relatedJourneysData, journeys: updatedJourneys });
  };

  const addRelatedJourneyCard = () => {
    const currentJourneys = relatedJourneysData.journeys || [];
    const newCard = {
      eyebrow: "UNE AUTRE FAÇON DE VOYAGER",
      title: "Nouvel itinéraire",
      desc: "Description brève de ce parcours inspirant...",
      image: "/jaipur-opt-960.webp",
      link: "/voyages",
      linkText: "Découvrir le parcours →"
    };
    setRelatedJourneysData({
      ...relatedJourneysData,
      journeys: [...currentJourneys, newCard]
    });
  };

  const removeRelatedJourneyCard = (index) => {
    if (!confirm(`Voulez-vous vraiment supprimer l'itinéraire ${index + 1} ?`)) return;
    const currentJourneys = relatedJourneysData.journeys || [];
    const updatedJourneys = currentJourneys.filter((_, i) => i !== index);
    setRelatedJourneysData({
      ...relatedJourneysData,
      journeys: updatedJourneys
    });
  };

  const handleRelatedJourneysThemeChange = (element, field, value) => {
    setRelatedJourneysTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleRelatedJourneysThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingRelatedJourneysTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/related-journeys-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(relatedJourneysTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingRelatedJourneysTheme(false);
    }
  };

  const handleRelatedJourneysThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de D’autres Itinéraires à Découvrir ?')) return;
    setRelatedJourneysTheme(DEFAULT_RELATED_JOURNEYS_THEME);
    setSavingRelatedJourneysTheme(true);
    try {
      await fetch('/api/admin/sources-gange/related-journeys-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_RELATED_JOURNEYS_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingRelatedJourneysTheme(false);
    }
  };

  const handleCtaSubmit = async (e) => {
    e.preventDefault();
    setSavingCta(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/cta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ctaData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingCta(false);
    }
  };

  const handleCtaReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser la section Appel à l’action (CTA) ?')) return;
    setCtaData(DEFAULT_CTA);
    setSavingCta(true);
    try {
      await fetch('/api/admin/sources-gange/cta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_CTA)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingCta(false);
    }
  };

  const handleCtaThemeChange = (element, field, value) => {
    setCtaTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleCtaThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingCtaTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/cta-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ctaTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingCtaTheme(false);
    }
  };

  const handleCtaThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de la Bannière Appel à l’Action (CTA) ?')) return;
    setCtaTheme(DEFAULT_CTA_THEME);
    setSavingCtaTheme(true);
    try {
      await fetch('/api/admin/sources-gange/cta-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_CTA_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingCtaTheme(false);
    }
  };

  const handleWhyIndeoraSubmit = async (e) => {
    e.preventDefault();
    setSavingWhyIndeora(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/why-indeora', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(whyIndeoraData)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingWhyIndeora(false);
    }
  };

  const handleWhyIndeoraReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser la section Pourquoi voyager avec Indeora ?')) return;
    setWhyIndeoraData(DEFAULT_WHY_INDEORA);
    setSavingWhyIndeora(true);
    try {
      await fetch('/api/admin/sources-gange/why-indeora', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_WHY_INDEORA)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingWhyIndeora(false);
    }
  };

  const updateWhyIndeoraFeature = (index, field, value) => {
    const updatedFeatures = [...(whyIndeoraData.features || [])];
    updatedFeatures[index] = {
      ...updatedFeatures[index],
      [field]: value
    };
    setWhyIndeoraData({ ...whyIndeoraData, features: updatedFeatures });
  };

  const handleWhyIndeoraThemeChange = (element, field, value) => {
    setWhyIndeoraTheme(prev => ({
      ...prev,
      [element]: {
        ...(prev[element] || {}),
        [field]: value
      }
    }));
  };

  const handleWhyIndeoraThemeSubmit = async (e) => {
    e.preventDefault();
    setSavingWhyIndeoraTheme(true);
    setSaveSuccess(false);

    try {
      const res = await fetch('/api/admin/sources-gange/why-indeora-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(whyIndeoraTheme)
      });
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        alert(data.message || 'Erreur lors de l’enregistrement');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur réseau');
    } finally {
      setSavingWhyIndeoraTheme(false);
    }
  };

  const handleWhyIndeoraThemeReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les styles de Pourquoi voyager avec Indeora ?')) return;
    setWhyIndeoraTheme(DEFAULT_WHY_INDEORA_THEME);
    setSavingWhyIndeoraTheme(true);
    try {
      await fetch('/api/admin/sources-gange/why-indeora-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_WHY_INDEORA_THEME)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingWhyIndeoraTheme(false);
    }
  };



  const handleImageUpload = async (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      let res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: formData
        });
      }
      if (res.ok) {
        const data = await res.json();
        const uploadedUrl = data.url || data?.data?.url;
        if (uploadedUrl) {
          if (typeof callback === 'function') {
            callback(uploadedUrl);
          } else {
            setHeroData((prev) => ({ ...prev, image: uploadedUrl }));
          }
        } else {
          alert('URL introuvable dans la réponse');
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        alert(errData.message || 'Échec de téléchargement de l’image');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur lors du téléchargement');
    }
  };

  const handleReset = async () => {
    if (!confirm('Voulez-vous vraiment réinitialiser les valeurs par défaut ?')) return;
    setHeroData(DEFAULT_HERO);
    setSavingHero(true);
    try {
      await fetch('/api/admin/sources-gange/hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_HERO)
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingHero(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 h-full overflow-y-auto w-full flex items-center justify-center min-h-[400px]">
        <div className="text-gray-500 font-medium">Chargement des données du Rajasthan...</div>
      </div>
    );
  }

  return (
    <div className="p-8 h-full overflow-y-auto w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-200">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Circuit Rajasthan : De palais en villages</h1>
          <p className="text-sm text-gray-500 mt-1">
            Gérez le contenu et le visuel de la page publique{' '}
            <a
              href="/rajasthan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 underline font-medium hover:text-emerald-800"
            >
              /rajasthan ↗
            </a>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/rajasthan"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition"
          >
            Voir la page en direct ↗
          </Link>
          <Link
            href="/admin/destinations"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition shadow-sm"
          >
            ← Retour à Destinations
          </Link>
        </div>
      </div>

      {saveSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm flex items-center gap-2">
          <span className="font-bold">✓</span> Les modifications ont été enregistrées avec succès et sont actives sur <code>/rajasthan</code> !
        </div>
      )}

      {/* Hero Section Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <div className="border-b pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">1. Hero Section (Haut de page)</h2>
          <p className="text-sm text-gray-500 mt-0.5">Modifiez le titre, surtitre, texte et l’image principale du circuit.</p>
        </div>

        <form onSubmit={handleHeroSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Eyebrow (Surtitre)
              </label>
              <input
                type="text"
                value={heroData.eyebrow}
                onChange={(e) => setHeroData({ ...heroData, eyebrow: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="RAJASTHAN · CULTURE & RENCONTRES"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Title (Titre principal)
              </label>
              <input
                type="text"
                value={heroData.title}
                onChange={(e) => setHeroData({ ...heroData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="De palais en villages."
              />
              <span className="text-[11px] text-gray-400 mt-1 block">Conseil : sautez une ligne pour mettre la 2ème ligne en italique.</span>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Description (Sous-titre)
              </label>
              <textarea
                value={heroData.desc || heroData.subtitle || ''}
                onChange={(e) => setHeroData({ ...heroData, desc: e.target.value, subtitle: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="2"
                placeholder="Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre."
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Image d’arrière-plan (Hero Image)
              </label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setHeroData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  Choose Gallery
                </button>
              </div>
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="text"
                  value={heroData.image}
                  onChange={(e) => setHeroData({ ...heroData, image: e.target.value })}
                  className="flex-1 px-3 py-1.5 border border-gray-200 rounded text-xs text-gray-600 focus:outline-none"
                  placeholder="URL de l'image (ex: /ladakh-opt-1600.webp)"
                />
              </div>
              {heroData.image && (
                <div className="mt-3 relative w-full h-44 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                  <img src={heroData.image} alt="Hero Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingHero}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingHero ? 'Enregistrement...' : 'Enregistrer le Hero'}
            </button>
            <button
              type="button"
              disabled={savingHero}
              onClick={handleReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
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

      {/* Postage Section Form (Voyager Autrement) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <div className="border-b pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">2. Notre Signature (Voyager Autrement)</h2>
          <p className="text-sm text-gray-500 mt-0.5">Modifiez le surtitre, titre et texte du bloc signature.</p>
        </div>

        <form onSubmit={handlePostageSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Eyebrow (Surtitre)
              </label>
              <input
                type="text"
                value={postageData.eyebrow}
                onChange={(e) => setPostageData({ ...postageData, eyebrow: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="VOYAGER AUTREMENT"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Title (Titre)
              </label>
              <input
                type="text"
                value={postageData.title}
                onChange={(e) => setPostageData({ ...postageData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="L’Inde commence là où les itinéraires s’arrêtent."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Description (Texte)
              </label>
              <textarea
                value={postageData.desc}
                onChange={(e) => setPostageData({ ...postageData, desc: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="3"
                placeholder="Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
              ></textarea>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingPostage}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingPostage ? 'Enregistrement...' : 'Enregistrer la Signature'}
            </button>
            <button
              type="button"
              disabled={savingPostage}
              onClick={handlePostageReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Signature (Voyager Autrement) Theme & Styling */}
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

      {/* Facts Section Form (Durée, Façon de voyager, Équipe) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <div className="border-b pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">3. Repères du Voyage (Facts Strip)</h2>
          <p className="text-sm text-gray-500 mt-0.5">Modifiez les 3 blocs d’informations clés : Durée suggérée, Façon de voyager et Équipe.</p>
        </div>

        <form onSubmit={handleFactsSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Fact 1 */}
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide block">Bloc 1</span>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                  Libellé (Label)
                </label>
                <input
                  type="text"
                  value={factsData.dureeLabel}
                  onChange={(e) => setFactsData({ ...factsData, dureeLabel: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                  placeholder="RYTHME"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                  Valeur (Valeur)
                </label>
                <input
                  type="text"
                  value={factsData.dureeValue}
                  onChange={(e) => setFactsData({ ...factsData, dureeValue: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-semibold text-gray-900"
                  placeholder="Lentement, en altitude"
                />
              </div>
            </div>

            {/* Fact 2 */}
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide block">Bloc 2</span>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                  Libellé (Label)
                </label>
                <input
                  type="text"
                  value={factsData.faconLabel}
                  onChange={(e) => setFactsData({ ...factsData, faconLabel: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                  placeholder="PARCOURS"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                  Valeur (Valeur)
                </label>
                <input
                  type="text"
                  value={factsData.faconValue}
                  onChange={(e) => setFactsData({ ...factsData, faconValue: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-semibold text-gray-900"
                  placeholder="Delhi · Leh · Nubra · Pangong"
                />
              </div>
            </div>

            {/* Fact 3 */}
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide block">Bloc 3</span>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                  Libellé (Label)
                </label>
                <input
                  type="text"
                  value={factsData.equipeLabel}
                  onChange={(e) => setFactsData({ ...factsData, equipeLabel: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                  placeholder="FORMULE"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                  Valeur (Valeur)
                </label>
                <input
                  type="text"
                  value={factsData.equipeValue}
                  onChange={(e) => setFactsData({ ...factsData, equipeValue: e.target.value })}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-semibold text-gray-900"
                  placeholder="Sur mesure · devis personnalisé"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingFacts}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingFacts ? 'Enregistrement...' : 'Enregistrer les Repères'}
            </button>
            <button
              type="button"
              disabled={savingFacts}
              onClick={handleFactsReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Repères du Voyage (Facts Strip) Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Repères du Voyage Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la bande des repères clés (fond vert émeraude foncé, typographie des libellés et des valeurs, marges, icônes). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleFactsThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_FACTS_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Repères Section Wrapper (Bandeau complet)',
                  item: 'Repères Bloc Colonne (Chaque bloc individuel)',
                  label: 'Repères Libellé / Surtitre (ex: DURÉE SUGGÉRÉE)',
                  value: 'Repères Valeur Principale (ex: 15 jours / 14 nuits)',
                  icon: 'Repères Icône SVG'
                }[element] || element}
                value={{ ...DEFAULT_FACTS_THEME[element], ...(factsTheme[element] || {}) }}
                onChange={(field, value) => handleFactsThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingFactsTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingFactsTheme ? 'Enregistrement...' : 'Enregistrer Repères Theme'}
              </button>
              <button
                type="button"
                disabled={savingFactsTheme}
                onClick={handleFactsThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Repères Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Chapters Section Form (Navigation Sommaire) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <div className="border-b pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">4. Sommaire du Voyage (Navigation Chapitres)</h2>
          <p className="text-sm text-gray-500 mt-0.5">Modifiez les liens d’accès rapide aux différentes parties du circuit.</p>
        </div>

        <form onSubmit={handleChaptersSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 1 (#moments)
              </label>
              <input
                type="text"
                value={chaptersData.link1}
                onChange={(e) => setChaptersData({ ...chaptersData, link1: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="L’essentiel"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 2 (#programme)
              </label>
              <input
                type="text"
                value={chaptersData.link2}
                onChange={(e) => setChaptersData({ ...chaptersData, link2: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Le parcours détaillé"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 3 (#organisation)
              </label>
              <input
                type="text"
                value={chaptersData.link3}
                onChange={(e) => setChaptersData({ ...chaptersData, link3: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Votre confort"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 4 (#autres-voyages)
              </label>
              <input
                type="text"
                value={chaptersData.link4}
                onChange={(e) => setChaptersData({ ...chaptersData, link4: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="D’autres idées de voyage"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 5 (Bouton Action)
              </label>
              <input
                type="text"
                value={chaptersData.link5}
                onChange={(e) => setChaptersData({ ...chaptersData, link5: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Personnaliser ce voyage"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingChapters}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingChapters ? 'Enregistrement...' : 'Enregistrer le Sommaire'}
            </button>
            <button
              type="button"
              disabled={savingChapters}
              onClick={handleChaptersReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Sommaire du Voyage (Navigation Chapitres) Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Sommaire du Voyage Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la barre de navigation du sommaire (fond, espacement, couleur et typographie des liens de navigation et du bouton action). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleChaptersThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_CHAPTERS_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  nav: 'Sommaire Nav Wrapper (Barre complète de navigation)',
                  link: 'Sommaire Liens Standards (ex: L’essentiel, Le parcours...)',
                  ctaLink: 'Sommaire Dernier Lien Action (ex: Personnaliser ce voyage)'
                }[element] || element}
                value={{ ...DEFAULT_CHAPTERS_THEME[element], ...(chaptersTheme[element] || {}) }}
                onChange={(field, value) => handleChaptersThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingChaptersTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingChaptersTheme ? 'Enregistrement...' : 'Enregistrer Sommaire Theme'}
              </button>
              <button
                type="button"
                disabled={savingChaptersTheme}
                onClick={handleChaptersThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Sommaire Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Highlights Section Form (Les Moments du voyage) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <div className="border-b pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">5. Les Moments du Voyage (Points Forts)</h2>
          <p className="text-sm text-gray-500 mt-0.5">Modifiez le surtitre, titre et les 3 moments phares du parcours.</p>
        </div>

        <form onSubmit={handleHighlightsSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Eyebrow (Surtitre)
              </label>
              <input
                type="text"
                value={highlightsData.eyebrow}
                onChange={(e) => setHighlightsData({ ...highlightsData, eyebrow: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="LES MOMENTS DU VOYAGE"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Title (Titre)
              </label>
              <input
                type="text"
                value={highlightsData.title}
                onChange={(e) => setHighlightsData({ ...highlightsData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Ce qui donne son caractère au parcours."
              />
            </div>
          </div>

          <div className="pt-2 border-t border-gray-100 space-y-4">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Les 3 Étapes / Moments phares</span>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Item 1 */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
                <span className="text-xs font-bold text-emerald-800 block">Moment 01</span>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-gray-600 mb-1">Numéro</label>
                  <input
                    type="text"
                    value={highlightsData.item1Number ?? ''}
                    onChange={(e) => setHighlightsData({ ...highlightsData, item1Number: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs"
                    placeholder="01"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-gray-600 mb-1">Titre du moment</label>
                  <input
                    type="text"
                    value={highlightsData.item1Text ?? ''}
                    onChange={(e) => setHighlightsData({ ...highlightsData, item1Text: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs font-medium text-gray-900"
                    placeholder="Le Temple d’Or à Amritsar"
                  />
                </div>
              </div>

              {/* Item 2 */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
                <span className="text-xs font-bold text-emerald-800 block">Moment 02</span>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-gray-600 mb-1">Numéro</label>
                  <input
                    type="text"
                    value={highlightsData.item2Number ?? ''}
                    onChange={(e) => setHighlightsData({ ...highlightsData, item2Number: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs"
                    placeholder="02"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-gray-600 mb-1">Titre du moment</label>
                  <input
                    type="text"
                    value={highlightsData.item2Text ?? ''}
                    onChange={(e) => setHighlightsData({ ...highlightsData, item2Text: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs font-medium text-gray-900"
                    placeholder="Les vallées autour de Manali et Jispa"
                  />
                </div>
              </div>

              {/* Item 3 */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
                <span className="text-xs font-bold text-emerald-800 block">Moment 03</span>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-gray-600 mb-1">Numéro</label>
                  <input
                    type="text"
                    value={highlightsData.item3Number ?? ''}
                    onChange={(e) => setHighlightsData({ ...highlightsData, item3Number: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs"
                    placeholder="03"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase text-gray-600 mb-1">Titre du moment</label>
                  <input
                    type="text"
                    value={highlightsData.item3Text ?? ''}
                    onChange={(e) => setHighlightsData({ ...highlightsData, item3Text: e.target.value })}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded text-xs font-medium text-gray-900"
                    placeholder="La montée vers Leh, avec des haltes adaptées"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingHighlights}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingHighlights ? 'Enregistrement...' : 'Enregistrer les Moments'}
            </button>
            <button
              type="button"
              disabled={savingHighlights}
              onClick={handleHighlightsReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Les Moments du Voyage (Points Forts) Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Les Moments du Voyage Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section des points forts (fond beige, typographie du surtitre terracotta et du grand titre, liste numérotée et titres des moments). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleHighlightsThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_HIGHLIGHTS_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Moments Section Wrapper (Bloc conteneur complet)',
                  leftCol: 'Moments Colonne Gauche (Bloc titre/surtitre)',
                  eyebrow: 'Moments Eyebrow (Surtitre terracotta)',
                  title: 'Moments Title (Grand Titre)',
                  list: 'Moments Liste Conteneur (Liste des 3 moments)',
                  item: 'Moments Ligne Moment (Chaque ligne numérotée)',
                  itemNumber: 'Moments Numéro (01, 02, 03)',
                  itemTitle: 'Moments Titre du Moment (Texte descriptif)'
                }[element] || element}
                value={{ ...DEFAULT_HIGHLIGHTS_THEME[element], ...(highlightsTheme[element] || {}) }}
                onChange={(field, value) => handleHighlightsThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingHighlightsTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingHighlightsTheme ? 'Enregistrement...' : 'Enregistrer Moments Theme'}
              </button>
              <button
                type="button"
                disabled={savingHighlightsTheme}
                onClick={handleHighlightsThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Moments Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Fil du Voyage Section Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <div className="border-b pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">6. Le Fil du Voyage (Itinéraire Global)</h2>
          <p className="text-sm text-gray-500 mt-0.5">Modifiez le titre, la liste des étapes principales et le descriptif introductif.</p>
        </div>

        <form onSubmit={handleFilVoyageSubmit} className="space-y-5">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Title (Titre)
              </label>
              <input
                type="text"
                value={filVoyageData.title}
                onChange={(e) => setFilVoyageData({ ...filVoyageData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="L’esprit du voyage."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Description Paragraphe 1
              </label>
              <textarea
                value={filVoyageData.desc1 || filVoyageData.route || ''}
                onChange={(e) => setFilVoyageData({ ...filVoyageData, desc1: e.target.value, route: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="3"
                placeholder="Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment."
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Description Paragraphe 2
              </label>
              <textarea
                value={filVoyageData.desc2 || filVoyageData.desc || ''}
                onChange={(e) => setFilVoyageData({ ...filVoyageData, desc2: e.target.value, desc: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="3"
                placeholder="Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues."
              ></textarea>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingFilVoyage}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingFilVoyage ? 'Enregistrement...' : 'Enregistrer le Fil du Voyage'}
            </button>
            <button
              type="button"
              disabled={savingFilVoyage}
              onClick={handleFilVoyageReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Le Fil du Voyage Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Le Fil du Voyage Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section itinéraire global (fond, typographie du titre, texte de la route et paragraphe de description). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleFilVoyageThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_FIL_VOYAGE_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Fil du Voyage Wrapper (Bloc conteneur complet)',
                  title: 'Fil du Voyage Titre (ex: Le fil du voyage.)',
                  contentCol: 'Fil du Voyage Colonne Droite (Bloc texte)',
                  route: 'Fil du Voyage Route / Étapes (Texte du tracé)',
                  desc: 'Fil du Voyage Description (Texte explicatif)'
                }[element] || element}
                value={{ ...DEFAULT_FIL_VOYAGE_THEME[element], ...(filVoyageTheme[element] || {}) }}
                onChange={(field, value) => handleFilVoyageThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingFilVoyageTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingFilVoyageTheme ? 'Enregistrement...' : 'Enregistrer Fil du Voyage Theme'}
              </button>
              <button
                type="button"
                disabled={savingFilVoyageTheme}
                onClick={handleFilVoyageThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Fil du Voyage Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Rythme du parcours Section Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
        <div className="border-b pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-800">7. Le Rythme de ce Parcours</h2>
          <p className="text-sm text-gray-500 mt-0.5">Modifiez le surtitre, titre et les paragraphes expliquant le rythme du voyage.</p>
        </div>

        <form onSubmit={handleRythmeSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Eyebrow (Surtitre)
              </label>
              <input
                type="text"
                value={rythmeData.eyebrow}
                onChange={(e) => setRythmeData({ ...rythmeData, eyebrow: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="LE RYTHME DE CE PARCOURS"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Title (Titre)
              </label>
              <input
                type="text"
                value={rythmeData.title}
                onChange={(e) => setRythmeData({ ...rythmeData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Les villes sacrées au rythme du fleuve"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Paragraphe 1
              </label>
              <textarea
                value={rythmeData.desc1}
                onChange={(e) => setRythmeData({ ...rythmeData, desc1: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="3"
                placeholder="Les premières journées à Leh se préparent avec un rythme adapté. Les excursions vers Nubra et Pangong se choisissent ensuite selon les conditions, les autorisations et vos besoins."
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Paragraphe 2
              </label>
              <textarea
                value={rythmeData.desc2}
                onChange={(e) => setRythmeData({ ...rythmeData, desc2: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="3"
                placeholder="Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager."
              ></textarea>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingRythme}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingRythme ? 'Enregistrement...' : 'Enregistrer le Rythme'}
            </button>
            <button
              type="button"
              disabled={savingRythme}
              onClick={handleRythmeReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Le Rythme de ce Parcours Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Le Rythme de ce Parcours Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section Rythme du parcours (fond beige-vert olive doux, typographie du surtitre terracotta, grand titre, paragraphes descriptifs, marges et paddings). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleRythmeThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_RYTHME_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Rythme Section Wrapper (Bloc conteneur complet)',
                  leftCol: 'Rythme Colonne Gauche (Bloc titre/surtitre)',
                  eyebrow: 'Rythme Eyebrow (Surtitre terracotta)',
                  title: 'Rythme Title (Grand Titre)',
                  contentCol: 'Rythme Colonne Droite (Bloc texte paragraphes)',
                  desc1: 'Rythme Paragraphe 1 (Premier texte)',
                  desc2: 'Rythme Paragraphe 2 (Second texte)'
                }[element] || element}
                value={{ ...DEFAULT_RYTHME_THEME[element], ...(rythmeTheme[element] || {}) }}
                onChange={(field, value) => handleRythmeThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingRythmeTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingRythmeTheme ? 'Enregistrement...' : 'Enregistrer Rythme Theme'}
              </button>
              <button
                type="button"
                disabled={savingRythmeTheme}
                onClick={handleRythmeThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Rythme Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 8. Pour Préparer ce Parcours (Conseils de Lecture) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">8. Pour Préparer ce Parcours (Conseils de Lecture)</h2>
            <p className="text-xs text-gray-500 mt-0.5">Modifier le titre, la description et les liens de conseil pour préparer ce voyage</p>
          </div>
          <span className="text-xs px-2.5 py-1 bg-amber-50 text-amber-700 font-medium rounded-full border border-amber-100">
            Section Conseils
          </span>
        </div>

        <form onSubmit={handleAdviceSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Sur-titre (Eyebrow)
              </label>
              <input
                type="text"
                value={adviceData.eyebrow}
                onChange={(e) => setAdviceData({ ...adviceData, eyebrow: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="POUR PRÉPARER CE PARCOURS"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Description / Conseils
              </label>
              <textarea
                value={adviceData.desc}
                onChange={(e) => setAdviceData({ ...adviceData, desc: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="3"
                placeholder="Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir..."
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 1 Texte (Choisir la saison)
              </label>
              <input
                type="text"
                value={adviceData.link1Text}
                onChange={(e) => setAdviceData({ ...adviceData, link1Text: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Choisir la saison"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 1 Page URL
              </label>
              <input
                type="text"
                value={adviceData.link1Url || ''}
                onChange={(e) => setAdviceData({ ...adviceData, link1Url: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="/quand-partir-inde"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 2 Texte (Comprendre l’accompagnement)
              </label>
              <input
                type="text"
                value={adviceData.link2Text}
                onChange={(e) => setAdviceData({ ...adviceData, link2Text: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Comprendre l’accompagnement"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 2 Page URL
              </label>
              <input
                type="text"
                value={adviceData.link2Url || ''}
                onChange={(e) => setAdviceData({ ...adviceData, link2Url: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="/voyage-chauffeur"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 3 Texte (Préparer le départ)
              </label>
              <input
                type="text"
                value={adviceData.link3Text}
                onChange={(e) => setAdviceData({ ...adviceData, link3Text: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Préparer le départ"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien 3 Page URL
              </label>
              <input
                type="text"
                value={adviceData.link3Url || ''}
                onChange={(e) => setAdviceData({ ...adviceData, link3Url: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="/conseils-pratiques"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingAdvice}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingAdvice ? 'Enregistrement...' : 'Enregistrer les Conseils'}
            </button>
            <button
              type="button"
              disabled={savingAdvice}
              onClick={handleAdviceReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Pour Préparer ce Parcours (Conseils de Lecture) Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Pour Préparer ce Parcours Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section Conseils de lecture (fond, bordure, surtitre terracotta, paragraphe de conseils, conteneur des liens et typographie des liens cliquables). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleAdviceThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_ADVICE_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Conseils Section Wrapper (Bloc conteneur complet aside)',
                  eyebrow: 'Conseils Eyebrow (Surtitre terracotta)',
                  desc: 'Conseils Description (Paragraphe explicatif)',
                  nav: 'Conseils Liens Wrapper (Conteneur des liens nav)',
                  link: 'Conseils Lien (Chaque lien cliquable souligné)'
                }[element] || element}
                value={{ ...DEFAULT_ADVICE_THEME[element], ...(adviceTheme[element] || {}) }}
                onChange={(field, value) => handleAdviceThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingAdviceTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingAdviceTheme ? 'Enregistrement...' : 'Enregistrer Conseils Theme'}
              </button>
              <button
                type="button"
                disabled={savingAdviceTheme}
                onClick={handleAdviceThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Conseils Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 9. Le Programme, Jour par Jour */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">9. Le Programme, Jour par Jour</h2>
            <p className="text-xs text-gray-500 mt-0.5">Modifier le titre, le bouton de personnalisation et chaque étape/journée du voyage</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addProgrammeDay}
              className="px-3.5 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold rounded-lg text-xs transition border border-blue-200"
            >
              + Ajouter un jour
            </button>
            <span className="text-xs px-2.5 py-1 bg-purple-50 text-purple-700 font-medium rounded-full border border-purple-100">
              {(programmeData.days || []).length} Étapes
            </span>
          </div>
        </div>

        <form onSubmit={handleProgrammeSubmit} className="space-y-6">
          {/* Header fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Sur-titre (Eyebrow)
              </label>
              <input
                type="text"
                value={programmeData.eyebrow}
                onChange={(e) => setProgrammeData({ ...programmeData, eyebrow: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                placeholder="VOTRE VOYAGE, JOUR APRÈS JOUR"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Titre Principal
              </label>
              <input
                type="text"
                value={programmeData.title}
                onChange={(e) => setProgrammeData({ ...programmeData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                placeholder="Le programme, jour par jour."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Texte Bouton CTA
              </label>
              <input
                type="text"
                value={programmeData.ctaText}
                onChange={(e) => setProgrammeData({ ...programmeData, ctaText: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                placeholder="PERSONNALISER CE PARCOURS"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Lien Bouton CTA
              </label>
              <input
                type="text"
                value={programmeData.ctaLink}
                onChange={(e) => setProgrammeData({ ...programmeData, ctaLink: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                placeholder="/creer-mon-voyage"
              />
            </div>
          </div>

          {/* Days Accordion List */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
              Étapes du programme ({ (programmeData.days || []).length } jours)
            </h3>

            {(programmeData.days || []).map((day, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4 bg-white hover:border-gray-300 transition">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">
                      {day.dayNumber || (idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`)}
                    </span>
                    <span className="font-semibold text-gray-900 text-sm">
                      Jour {idx + 1} : {day.title || `Étape ${idx + 1}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeProgrammeDay(idx)}
                    className="text-xs text-red-500 hover:text-red-700 font-medium px-2.5 py-1 rounded hover:bg-red-50 transition"
                  >
                    Supprimer
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Numéro (ex: 01)
                    </label>
                    <input
                      type="text"
                      value={day.dayNumber || ''}
                      onChange={(e) => updateProgrammeDay(idx, 'dayNumber', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="01"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Titre de l'étape
                    </label>
                    <input
                      type="text"
                      value={day.title || ''}
                      onChange={(e) => updateProgrammeDay(idx, 'title', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Arrivée à Delhi"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Description du jour
                    </label>
                    <textarea
                      value={day.desc || ''}
                      onChange={(e) => updateProgrammeDay(idx, 'desc', e.target.value)}
                      rows="2"
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Accueil à l’aéroport, transfert et installation..."
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Nuitée / Hébergement (ex: Nuit : Delhi)
                    </label>
                    <input
                      type="text"
                      value={day.night || ''}
                      onChange={(e) => updateProgrammeDay(idx, 'night', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Nuit : Delhi"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingProgramme}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingProgramme ? 'Enregistrement...' : 'Enregistrer le Programme'}
            </button>
            <button
              type="button"
              disabled={savingProgramme}
              onClick={handleProgrammeReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Le Programme, Jour par Jour Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Le Programme, Jour par Jour Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section Programme jour par jour (fond beige, typographie du surtitre, titre, bouton CTA, navigation latérale des étapes, accordéons des jours, titre d’étape, numéro et hébergement). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleProgrammeThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_PROGRAMME_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Programme Section Wrapper (Bloc conteneur complet section)',
                  leftCol: 'Programme Colonne Gauche (Bloc titre, surtitre et CTA)',
                  eyebrow: 'Programme Eyebrow (Surtitre terracotta)',
                  title: 'Programme Title (Grand Titre)',
                  cta: 'Programme Bouton / Lien CTA (Personnaliser ce parcours)',
                  nav: 'Programme Navigation Étapes Wrapper (Conteneur sommaire)',
                  navItem: 'Programme Lien Étape (Chaque ligne de lien)',
                  navItemNumber: 'Programme Numéro dans Lien (01, 02...)',
                  rightCol: 'Programme Colonne Droite (Bloc accordéon des journées)',
                  dayItem: 'Programme Bloc Journée (Chaque bloc details)',
                  daySummary: 'Programme Barre Titre Journée (Bandeau cliquable summary)',
                  dayNumber: 'Programme Numéro du Jour (01, 02...)',
                  dayTitle: 'Programme Titre de l’Étape (Titre h3)',
                  dayToggle: 'Programme Bouton Déplier / Replier (+)',
                  dayDesc: 'Programme Texte Descriptif du Jour (Paragraphe)',
                  dayNight: 'Programme Hébergement / Nuitée (Texte Nuit : ...)'
                }[element] || element}
                value={{ ...DEFAULT_PROGRAMME_THEME[element], ...(programmeTheme[element] || {}) }}
                onChange={(field, value) => handleProgrammeThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingProgrammeTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingProgrammeTheme ? 'Enregistrement...' : 'Enregistrer Programme Theme'}
              </button>
              <button
                type="button"
                disabled={savingProgrammeTheme}
                onClick={handleProgrammeThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Programme Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 10. Hébergements, visites et organisation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">10. Hébergements, Visites et Organisation</h2>
            <p className="text-xs text-gray-500 mt-0.5">Modifier le grand titre et les 2 paragraphes explicatifs sur la formule et la logistique</p>
          </div>
          <span className="text-xs px-2.5 py-1 bg-cyan-50 text-cyan-700 font-medium rounded-full border border-cyan-100">
            Section Organisation
          </span>
        </div>

        <form onSubmit={handleOrganisationSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Titre Principal
              </label>
              <input
                type="text"
                value={organisationData.title}
                onChange={(e) => setOrganisationData({ ...organisationData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                placeholder="Ce que nous choisissons ensemble."
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Paragraphe 1 (Formule, prestations, devis)
              </label>
              <textarea
                value={organisationData.desc1}
                onChange={(e) => setOrganisationData({ ...organisationData, desc1: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="3"
                placeholder="Hôtels de caractère, véhicule privé, guides et activités : nous composons la formule..."
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Paragraphe 2 (Organisation des journées et trajets)
              </label>
              <textarea
                value={organisationData.desc2}
                onChange={(e) => setOrganisationData({ ...organisationData, desc2: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                rows="3"
                placeholder="Les journées peuvent être allégées, prolongées ou réorganisées..."
              ></textarea>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingOrganisation}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingOrganisation ? 'Enregistrement...' : 'Enregistrer l’Organisation'}
            </button>
            <button
              type="button"
              disabled={savingOrganisation}
              onClick={handleOrganisationReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Hébergements, Visites et Organisation Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Hébergements, Visites et Organisation Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section Organisation (fond, typographie du titre, colonne de contenu et paragraphes explicatifs). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleOrganisationThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_ORGANISATION_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Organisation Section Wrapper (Bloc conteneur complet section)',
                  title: 'Organisation Titre Principal (Grand Titre h2)',
                  contentCol: 'Organisation Colonne Droite (Bloc texte paragraphes)',
                  desc1: 'Organisation Paragraphe 1 (Formule, prestations, devis)',
                  desc2: 'Organisation Paragraphe 2 (Organisation journées et trajets)'
                }[element] || element}
                value={{ ...DEFAULT_ORGANISATION_THEME[element], ...(organisationTheme[element] || {}) }}
                onChange={(field, value) => handleOrganisationThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingOrganisationTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingOrganisationTheme ? 'Enregistrement...' : 'Enregistrer Organisation Theme'}
              </button>
              <button
                type="button"
                disabled={savingOrganisationTheme}
                onClick={handleOrganisationThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Organisation Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 11. Logistique du Voyage (Hébergements, Accompagnement, Budget) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">11. Logistique du Voyage (Bande Sombre)</h2>
            <p className="text-xs text-gray-500 mt-0.5">Modifier les 3 blocs : Hébergements, Accompagnement, et Budget & Prestations</p>
          </div>
          <span className="text-xs px-2.5 py-1 bg-gray-900 text-amber-400 font-medium rounded-full">
            3 Blocs Logistique
          </span>
        </div>

        <form onSubmit={handleLogisticsSubmit} className="space-y-6">
          {/* Bloc 1 : Hébergements */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
              Bloc 1 : Hébergements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Sur-titre (Eyebrow)
                </label>
                <input
                  type="text"
                  value={logisticsData.card1Eyebrow || logisticsData.block1_eyebrow || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card1Eyebrow: e.target.value, block1_eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  placeholder="HÉBERGEMENTS"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Titre du Bloc
                </label>
                <input
                  type="text"
                  value={logisticsData.card1Title || logisticsData.block1_title || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card1Title: e.target.value, block1_title: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  placeholder="Des adresses à votre image."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  value={logisticsData.card1Desc || logisticsData.block1_desc || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card1Desc: e.target.value, block1_desc: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  rows="2"
                  placeholder="Le niveau de confort, le style et l’emplacement sont choisis avec vous..."
                ></textarea>
              </div>
            </div>
          </div>

          {/* Bloc 2 : Accompagnement */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
              Bloc 2 : Accompagnement
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Sur-titre (Eyebrow)
                </label>
                <input
                  type="text"
                  value={logisticsData.card2Eyebrow || logisticsData.block2_eyebrow || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card2Eyebrow: e.target.value, block2_eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  placeholder="ACCOMPAGNEMENT"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Titre du Bloc
                </label>
                <input
                  type="text"
                  value={logisticsData.card2Title || logisticsData.block2_title || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card2Title: e.target.value, block2_title: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  placeholder="La bonne présence."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  value={logisticsData.card2Desc || logisticsData.block2_desc || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card2Desc: e.target.value, block2_desc: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  rows="2"
                  placeholder="Chauffeur privé, guides pour les visites choisies..."
                ></textarea>
              </div>
            </div>
          </div>

          {/* Bloc 3 : Budget & Prestations */}
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
              Bloc 3 : Budget & Prestations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Sur-titre (Eyebrow)
                </label>
                <input
                  type="text"
                  value={logisticsData.card3Eyebrow || logisticsData.block3_eyebrow || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card3Eyebrow: e.target.value, block3_eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  placeholder="BUDGET & PRESTATIONS"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Titre du Bloc
                </label>
                <input
                  type="text"
                  value={logisticsData.card3Title || logisticsData.block3_title || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card3Title: e.target.value, block3_title: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  placeholder="Une proposition détaillée."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  value={logisticsData.card3Desc || logisticsData.block3_desc || ''}
                  onChange={(e) => setLogisticsData({ ...logisticsData, card3Desc: e.target.value, block3_desc: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                  rows="2"
                  placeholder="Le prix dépend de vos dates, du nombre de voyageurs et des prestations..."
                ></textarea>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingLogistics}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingLogistics ? 'Enregistrement...' : 'Enregistrer la Logistique'}
            </button>
            <button
              type="button"
              disabled={savingLogistics}
              onClick={handleLogisticsReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Logistique du Voyage (Bande Sombre) Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Logistique du Voyage (Bande Sombre) Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section Logistique (bande sombre, cartes/colonnes, sur-titres, titres et textes explicatifs). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleLogisticsThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_LOGISTICS_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Logistique Section Wrapper (Conteneur principal bande sombre)',
                  card: 'Logistique Carte / Colonne (Bloc individuel article)',
                  eyebrow: 'Logistique Sur-titre (HÉBERGEMENTS, ACCOMPAGNEMENT...)',
                  title: 'Logistique Titre du Bloc (Titre h3)',
                  desc: 'Logistique Description (Paragraphe explicatif)'
                }[element] || element}
                value={{ ...DEFAULT_LOGISTICS_THEME[element], ...(logisticsTheme[element] || {}) }}
                onChange={(field, value) => handleLogisticsThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingLogisticsTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingLogisticsTheme ? 'Enregistrement...' : 'Enregistrer Logistique Theme'}
              </button>
              <button
                type="button"
                disabled={savingLogisticsTheme}
                onClick={handleLogisticsThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Logistique Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 12. Questions pour préparer ce voyage (FAQ) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">12. Questions Fréquentes (FAQ)</h2>
            <p className="text-xs text-gray-500 mt-0.5">Modifier le titre, le sur-titre, le lien vers toutes les questions et les questions/réponses</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={addFaqItem}
              className="px-3.5 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold rounded-lg text-xs transition border border-blue-200"
            >
              + Ajouter une question
            </button>
            <span className="text-xs px-2.5 py-1 bg-amber-50 text-amber-700 font-medium rounded-full border border-amber-100">
              {(faqData.items || []).length} Questions
            </span>
          </div>
        </div>

        <form onSubmit={handleFaqSubmit} className="space-y-6">
          {/* Header & Link fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Sur-titre (Eyebrow)
              </label>
              <input
                type="text"
                value={faqData.eyebrow}
                onChange={(e) => setFaqData({ ...faqData, eyebrow: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                placeholder="AVANT DE CHOISIR"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Titre Principal
              </label>
              <input
                type="text"
                value={faqData.title}
                onChange={(e) => setFaqData({ ...faqData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                placeholder="Questions pour préparer ce voyage."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Texte du lien en bas
              </label>
              <input
                type="text"
                value={faqData.bottomLinkText}
                onChange={(e) => setFaqData({ ...faqData, bottomLinkText: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                placeholder="Toutes les questions fréquentes →"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                URL du lien en bas
              </label>
              <input
                type="text"
                value={faqData.bottomLinkUrl}
                onChange={(e) => setFaqData({ ...faqData, bottomLinkUrl: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm bg-white"
                placeholder="/faq"
              />
            </div>
          </div>

          {/* FAQ Items Accordion list */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
              Questions & Réponses
            </h3>

            {(faqData.items || []).map((item, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4 bg-white hover:border-gray-300 transition">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                  <span className="font-semibold text-gray-900 text-sm">
                    Question {idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFaqItem(idx)}
                    className="text-xs text-red-500 hover:text-red-700 font-medium px-2.5 py-1 rounded hover:bg-red-50 transition"
                  >
                    Supprimer
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={item.question || ''}
                      onChange={(e) => updateFaqItem(idx, 'question', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Peut-on modifier les étapes et la durée ?"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Réponse
                    </label>
                    <textarea
                      value={item.answer || ''}
                      onChange={(e) => updateFaqItem(idx, 'answer', e.target.value)}
                      rows="3"
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Oui. Vous pouvez ajouter une nuit, réduire les étapes..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingFaq}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingFaq ? 'Enregistrement...' : 'Enregistrer la FAQ'}
            </button>
            <button
              type="button"
              disabled={savingFaq}
              onClick={handleFaqReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Questions Fréquentes (FAQ) Theme & Styling */}
        <div className="border-t pt-6 mt-8 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Questions Fréquentes (FAQ) Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section FAQ (fond de la section, typographie du sur-titre et titre principal, accordéon des questions/réponses et lien en bas). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleFaqThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_FAQ_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'FAQ Section Wrapper (Conteneur principal section)',
                  eyebrow: 'FAQ Sur-titre (AVANT DE CHOISIR)',
                  title: 'FAQ Titre Principal (Questions pour préparer ce voyage.)',
                  item: 'FAQ Élément Accordéon (Conteneur details/ligne)',
                  question: 'FAQ Question (Titre accordéon summary)',
                  answer: 'FAQ Réponse (Texte paragraphe)',
                  linkWrap: 'FAQ Bloc Lien Bas (Conteneur du lien inférieur)',
                  bottomLink: 'FAQ Lien Inférieur (Toutes les questions fréquentes →)'
                }[element] || element}
                value={{ ...DEFAULT_FAQ_THEME[element], ...(faqTheme[element] || {}) }}
                onChange={(field, value) => handleFaqThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingFaqTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingFaqTheme ? 'Enregistrement...' : 'Enregistrer FAQ Theme'}
              </button>
              <button
                type="button"
                disabled={savingFaqTheme}
                onClick={handleFaqThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser FAQ Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 13. D'AUTRES ITINÉRAIRES À DÉCOUVRIR (PROLONGER L’INSPIRATION) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 bg-gray-50 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              13. D’autres Itinéraires à Découvrir (Prolonger l’inspiration)
            </h2>
            <p className="text-sm text-gray-500">
              Gérez les cartes de voyages et suggestions en bas de page (3 itinéraires avec image, titre, description et lien).
            </p>
          </div>
          <button
            type="button"
            onClick={addRelatedJourneyCard}
            className="px-3.5 py-1.5 bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 font-semibold rounded-lg transition text-xs shadow-sm"
          >
            + Ajouter un itinéraire
          </button>
        </div>

        <form onSubmit={handleRelatedJourneysSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Sur-titre (Eyebrow)
              </label>
              <input
                type="text"
                value={relatedJourneysData.eyebrow || ''}
                onChange={(e) => setRelatedJourneysData({ ...relatedJourneysData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="PROLONGER L’INSPIRATION"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Titre principal de la section
              </label>
              <input
                type="text"
                value={relatedJourneysData.title || ''}
                onChange={(e) => setRelatedJourneysData({ ...relatedJourneysData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="D’autres itinéraires à découvrir."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Lien haut à droite - Texte
              </label>
              <input
                type="text"
                value={relatedJourneysData.allLinkText || ''}
                onChange={(e) => setRelatedJourneysData({ ...relatedJourneysData, allLinkText: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="Toute notre collection →"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Lien haut à droite - URL
              </label>
              <input
                type="text"
                value={relatedJourneysData.allLinkUrl || ''}
                onChange={(e) => setRelatedJourneysData({ ...relatedJourneysData, allLinkUrl: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="/voyages"
              />
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-bold text-gray-800">
              Cartes des itinéraires ({relatedJourneysData.journeys?.length || 0})
            </h3>

            {(relatedJourneysData.journeys || []).map((journey, idx) => (
              <div
                key={idx}
                className="p-5 border border-gray-200 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition space-y-4"
              >
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <span className="font-semibold text-gray-900 text-sm">
                    Itinéraire {idx + 1} : {journey.title || 'Sans titre'}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeRelatedJourneyCard(idx)}
                    className="text-xs text-red-500 hover:text-red-700 font-medium px-2.5 py-1 rounded hover:bg-red-50 transition"
                  >
                    Supprimer
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Sur-titre de la carte
                    </label>
                    <input
                      type="text"
                      value={journey.eyebrow || ''}
                      onChange={(e) => updateRelatedJourneyCard(idx, 'eyebrow', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="UNE AUTRE FAÇON DE VOYAGER"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Titre de l’itinéraire
                    </label>
                    <input
                      type="text"
                      value={journey.title || ''}
                      onChange={(e) => updateRelatedJourneyCard(idx, 'title', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Aux sources du Gange"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Image (URL ou chemin public)
                  </label>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                      <span>Choose PC</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, (url) => updateRelatedJourneyCard(idx, 'image', url))}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => openGalleryModal((url) => updateRelatedJourneyCard(idx, 'image', url))}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                    >
                      Choose Gallery
                    </button>
                  </div>
                  <input
                    type="text"
                    value={journey.image || ''}
                    onChange={(e) => updateRelatedJourneyCard(idx, 'image', e.target.value)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                    placeholder="/jaipur-opt-960.webp"
                  />
                  {journey.image && (
                    <div className="mt-2 relative w-full h-32 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                      <img src={journey.image} alt={journey.title || "Preview"} className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Description
                  </label>
                  <textarea
                    value={journey.desc || ''}
                    onChange={(e) => updateRelatedJourneyCard(idx, 'desc', e.target.value)}
                    rows="2"
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                    placeholder="Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Lien (URL de destination)
                    </label>
                    <input
                      type="text"
                      value={journey.link || ''}
                      onChange={(e) => updateRelatedJourneyCard(idx, 'link', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="/sources-gange"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Texte du lien
                    </label>
                    <input
                      type="text"
                      value={journey.linkText || ''}
                      onChange={(e) => updateRelatedJourneyCard(idx, 'linkText', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Découvrir le parcours →"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingRelatedJourneys}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingRelatedJourneys ? 'Enregistrement...' : 'Enregistrer les Itinéraires'}
            </button>
            <button
              type="button"
              disabled={savingRelatedJourneys}
              onClick={handleRelatedJourneysReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* D'autres Itinéraires à Découvrir Theme & Styling */}
        <div className="border-t pt-6 mt-8 p-6 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">D’autres Itinéraires à Découvrir (Prolonger l’inspiration) Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section d'itinéraires reliés (fond de section, en-tête avec titre/lien, grille des cartes, images, typographie des cartes et liens). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleRelatedJourneysThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_RELATED_JOURNEYS_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Itinéraires Section Wrapper (Conteneur principal section)',
                  heading: 'Itinéraires En-tête (Bloc alignant titre et lien haut)',
                  headerEyebrow: 'Itinéraires Sur-titre En-tête (PROLONGER L’INSPIRATION)',
                  headerTitle: 'Itinéraires Titre En-tête (D’autres itinéraires à découvrir.)',
                  headerLink: 'Itinéraires Lien En-tête (Toute notre collection →)',
                  grid: 'Itinéraires Grille (Conteneur grid des cartes)',
                  card: 'Itinéraires Carte Wrapper (Bloc individuel voyage)',
                  image: 'Itinéraires Image Carte (Visuel vignette du voyage)',
                  cardContent: 'Itinéraires Contenu Carte (Bloc texte sous l’image)',
                  cardEyebrow: 'Itinéraires Sur-titre Carte (UNE AUTRE FAÇON DE VOYAGER)',
                  cardTitle: 'Itinéraires Titre Carte (Nom de l’itinéraire)',
                  cardDesc: 'Itinéraires Description Carte (Texte explicatif)',
                  cardLink: 'Itinéraires Lien Carte (Découvrir le parcours →)'
                }[element] || element}
                value={{ ...DEFAULT_RELATED_JOURNEYS_THEME[element], ...(relatedJourneysTheme[element] || {}) }}
                onChange={(field, value) => handleRelatedJourneysThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingRelatedJourneysTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingRelatedJourneysTheme ? 'Enregistrement...' : 'Enregistrer Itinéraires Theme'}
              </button>
              <button
                type="button"
                disabled={savingRelatedJourneysTheme}
                onClick={handleRelatedJourneysThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Itinéraires Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 14. BANNIÈRE APPEL À L'ACTION (CTA) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 bg-gray-50 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              14. Bannière Appel à l’Action (CTA)
            </h2>
            <p className="text-sm text-gray-500">
              Personnalisez le bloc "Ce voyage peut devenir le vôtre" (Sur-titre, Titre, Description et Bouton doré).
            </p>
          </div>
        </div>

        <form onSubmit={handleCtaSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Sur-titre (Eyebrow)
              </label>
              <input
                type="text"
                value={ctaData.eyebrow || ''}
                onChange={(e) => setCtaData({ ...ctaData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="IMAGINONS LA SUITE ENSEMBLE"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Titre principal
              </label>
              <input
                type="text"
                value={ctaData.title || ''}
                onChange={(e) => setCtaData({ ...ctaData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="Ce voyage peut devenir le vôtre."
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Description / Texte d’accroche
            </label>
            <textarea
              value={ctaData.desc || ''}
              onChange={(e) => setCtaData({ ...ctaData, desc: e.target.value })}
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
              placeholder="Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Texte du bouton doré
              </label>
              <input
                type="text"
                value={ctaData.buttonText || ''}
                onChange={(e) => setCtaData({ ...ctaData, buttonText: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="PARLONS DE VOTRE VOYAGE"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Lien de redirection du bouton (URL)
              </label>
              <input
                type="text"
                value={ctaData.buttonLink || ''}
                onChange={(e) => setCtaData({ ...ctaData, buttonLink: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="/creer-mon-voyage"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingCta}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingCta ? 'Enregistrement...' : 'Enregistrer le CTA'}
            </button>
            <button
              type="button"
              disabled={savingCta}
              onClick={handleCtaReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Bannière Appel à l’Action (CTA) Theme & Styling */}
        <div className="border-t pt-6 mt-8 p-6 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Bannière Appel à l’Action (CTA) Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la bannière CTA (fond de section, sur-titre, titre principal, description et bouton doré). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleCtaThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_CTA_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'CTA Section Wrapper (Conteneur principal bandeau vert clair)',
                  eyebrow: 'CTA Sur-titre (IMAGINONS LA SUITE ENSEMBLE)',
                  title: 'CTA Titre Principal (Ce voyage peut devenir le vôtre.)',
                  desc: 'CTA Description / Accroche (Vos dates, vos envies...)',
                  button: 'CTA Bouton Doré (PARLONS DE VOTRE VOYAGE)'
                }[element] || element}
                value={{ ...DEFAULT_CTA_THEME[element], ...(ctaTheme[element] || {}) }}
                onChange={(field, value) => handleCtaThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingCtaTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingCtaTheme ? 'Enregistrement...' : 'Enregistrer CTA Theme'}
              </button>
              <button
                type="button"
                disabled={savingCtaTheme}
                onClick={handleCtaThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser CTA Theme
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 15. POURQUOI VOYAGER AVEC INDEORA */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 bg-gray-50 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              15. Pourquoi voyager avec Indeora (L’attention Indeora)
            </h2>
            <p className="text-sm text-gray-500">
              Gérez les 4 piliers de réassurance (Experts locaux, Voyages sur mesure, Guides privés, Assistance 24/7).
            </p>
          </div>
        </div>

        <form onSubmit={handleWhyIndeoraSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Sur-titre (Eyebrow)
              </label>
              <input
                type="text"
                value={whyIndeoraData.eyebrow || ''}
                onChange={(e) => setWhyIndeoraData({ ...whyIndeoraData, eyebrow: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="L’ATTENTION INDEORA"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Titre principal (Début)
              </label>
              <input
                type="text"
                value={whyIndeoraData.title || ''}
                onChange={(e) => setWhyIndeoraData({ ...whyIndeoraData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="Pourquoi voyager "
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Titre en italique (Mise en valeur)
              </label>
              <input
                type="text"
                value={whyIndeoraData.titleHighlight || ''}
                onChange={(e) => setWhyIndeoraData({ ...whyIndeoraData, titleHighlight: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="avec Indeora ?"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Lien haut à droite - Texte
              </label>
              <input
                type="text"
                value={whyIndeoraData.linkText || ''}
                onChange={(e) => setWhyIndeoraData({ ...whyIndeoraData, linkText: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="Rencontrer notre équipe →"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Lien haut à droite - URL
              </label>
              <input
                type="text"
                value={whyIndeoraData.linkUrl || ''}
                onChange={(e) => setWhyIndeoraData({ ...whyIndeoraData, linkUrl: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                placeholder="/a-propos"
              />
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-bold text-gray-800">
              Les 4 piliers d’expérience
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(whyIndeoraData.features || []).map((feature, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-gray-200 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition space-y-3"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-gray-200">
                    <span className="font-semibold text-gray-900 text-xs uppercase tracking-wider block">
                      Pilier {idx + 1}
                    </span>
                    {/* ICON PREVIEW */}
                    <div className="flex items-center gap-2 bg-stone-900 px-3 py-1.5 rounded-lg border border-stone-700">
                      <span className="text-[11px] text-stone-300 font-medium">Icône :</span>
                      {feature.icon ? (
                        <img
                          src={feature.icon}
                          alt="preview"
                          className="w-6 h-6 object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <span className={`why-illustration why-illustration-${(idx % 4) + 1} !w-6 !h-6 !inline-block`} />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Icône (URL ou fichier SVG)
                    </label>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*,.svg"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const formData = new FormData();
                            formData.append('image', file);
                            fetch('/api/admin/upload', { method: 'POST', body: formData })
                              .then(res => res.json())
                              .then(data => {
                                if (data.url) updateWhyIndeoraFeature(idx, 'icon', data.url);
                              })
                              .catch(console.error);
                          }}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => updateWhyIndeoraFeature(idx, 'icon', url))}
                        className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                      >
                        Choose Gallery
                      </button>
                    </div>
                    <input
                      type="text"
                      value={feature.icon || (idx === 0 ? '/why-icon-local.svg' : idx === 1 ? '/why-icon-tailored.svg' : idx === 2 ? '/why-icon-guides.svg' : '/why-icon-assistance.svg')}
                      onChange={(e) => updateWhyIndeoraFeature(idx, 'icon', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 font-mono text-xs"
                      placeholder="/why-icon-local.svg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Titre
                    </label>
                    <input
                      type="text"
                      value={feature.title || ''}
                      onChange={(e) => updateWhyIndeoraFeature(idx, 'title', e.target.value)}
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Experts locaux"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Description
                    </label>
                    <textarea
                      value={feature.desc || ''}
                      onChange={(e) => updateWhyIndeoraFeature(idx, 'desc', e.target.value)}
                      rows="3"
                      className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="Nos spécialistes du voyage connaissent l’Inde..."
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-gray-100">
            <button
              type="submit"
              disabled={savingWhyIndeora}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
            >
              {savingWhyIndeora ? 'Enregistrement...' : 'Enregistrer la section'}
            </button>
            <button
              type="button"
              disabled={savingWhyIndeora}
              onClick={handleWhyIndeoraReset}
              className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
            >
              Réinitialiser
            </button>
          </div>
        </form>

        {/* Pourquoi voyager avec Indeora Theme & Styling */}
        <div className="border-t pt-6 mt-8 p-6 space-y-6">
          <div>
            <h4 className="text-base font-bold text-gray-800">Pourquoi voyager avec Indeora (L’attention Indeora) Theme & Styling</h4>
            <p className="text-sm text-gray-500 mt-0.5">Personnalisez les styles de la section "Pourquoi voyager avec Indeora" (fond de section, en-tête avec titre/lien, grille des 4 piliers, cartes, icônes/illustrations et typographie). Laissez un champ vide pour utiliser le style par défaut.</p>
          </div>

          <form onSubmit={handleWhyIndeoraThemeSubmit} className="space-y-6">
            {Object.keys(DEFAULT_WHY_INDEORA_THEME).map((element) => (
              <HeroThemeControls
                key={element}
                title={{
                  section: 'Why Indeora Section Wrapper (Conteneur principal bandeau beige clair)',
                  heading: 'Why Indeora En-tête (Bloc alignant titre et lien haut)',
                  headerEyebrow: 'Why Indeora Sur-titre En-tête (L’ATTENTION INDEORA)',
                  headerTitle: 'Why Indeora Titre En-tête (Pourquoi voyager avec Indeora ?)',
                  headerLink: 'Why Indeora Lien En-tête (Rencontrer notre équipe →)',
                  grid: 'Why Indeora Grille (Conteneur grid des 4 piliers)',
                  card: 'Why Indeora Carte / Pilier Wrapper (Bloc sombre de réassurance)',
                  icon: 'Why Indeora Icône / Illustration (Vignette ronde en haut du pilier)',
                  cardTitle: 'Why Indeora Titre Pilier (Experts locaux, Sur mesure...)',
                  cardDesc: 'Why Indeora Description Pilier (Texte explicatif du pilier)'
                }[element] || element}
                value={{ ...DEFAULT_WHY_INDEORA_THEME[element], ...(whyIndeoraTheme[element] || {}) }}
                onChange={(field, value) => handleWhyIndeoraThemeChange(element, field, value)}
              />
            ))}

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingWhyIndeoraTheme}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingWhyIndeoraTheme ? 'Enregistrement...' : 'Enregistrer Why Indeora Theme'}
              </button>
              <button
                type="button"
                disabled={savingWhyIndeoraTheme}
                onClick={handleWhyIndeoraThemeReset}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm"
              >
                Réinitialiser Why Indeora Theme
              </button>
            </div>
          </form>
        </div>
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





