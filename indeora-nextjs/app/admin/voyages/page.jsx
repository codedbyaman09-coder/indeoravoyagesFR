'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const DEFAULT_HERO = {
  eyebrow: 'LA COLLECTION INDEORA',
  title: 'Des voyages.\nVotre façon de les vivre.',
  description:
    'Nos itinéraires sont des points de départ. Nous pouvons ajuster la durée, les étapes, les hébergements et les expériences.',
  image: '/jaipur-opt-1600.webp',
  imageAlt: 'Le Hawa Mahal, façade du palais des Vents à Jaipur',
  caption: 'JAIPUR · RAJASTHAN',
  breadcrumbHome: 'Accueil',
  breadcrumbCurrent: 'Nos voyages'
};

const DEFAULT_HERO_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%', height: '' },
  image: { width: '100%', height: '', objectFit: 'cover', objectPosition: 'center', margin: '', padding: '', borderRadius: '' },
  breadcrumbs: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  content: { backgroundColor: '', margin: '', padding: '', width: '', maxWidth: '' },
  eyebrow: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', textTransform: '', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  title: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', textTransform: '', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  titleItalic: { color: '', fontSize: '', fontFamily: '', fontWeight: '' },
  desc: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', textAlign: '', textTransform: '', letterSpacing: '', lineHeight: '', margin: '', padding: '' },
  caption: { color: '', backgroundColor: '', fontSize: '', fontWeight: '', fontFamily: '', letterSpacing: '', margin: '', padding: '' }
};

const DEFAULT_INTRO = {
  title: 'Tout commence par votre rythme.',
  desc1:
    'Préférez-vous approfondir une région ou relier plusieurs univers ? Aimez-vous les visites guidées, les journées libres ou un mélange des deux ? Nous cherchons avec vous le bon équilibre.',
  desc2:
    'Les durées proposées ne constituent pas des départs fixes. Le programme final et les prestations seront précisés dans votre devis personnalisé.'
};

const DEFAULT_INTRO_THEME = {
  section: { backgroundColor: '', margin: '', padding: '', border: '', borderRadius: '', width: '100%' },
  content: { backgroundColor: '', margin: '0 auto', padding: '', maxWidth: '800px', textAlign: 'center' },
  title: { color: '#193e35', backgroundColor: '', fontSize: '32px', fontWeight: '400', fontFamily: "'Playfair Display', serif", textAlign: 'center', letterSpacing: '', lineHeight: '', margin: '20px', padding: '' },
  desc: { color: '#555d55', backgroundColor: '', fontSize: '16px', fontWeight: '400', fontFamily: '', textAlign: 'center', letterSpacing: '', lineHeight: '1.8', margin: '', padding: '' }
};

const DEFAULT_SHOWCASE_TRIPS = [
  {
    href: '/rajasthan',
    category: 'north',
    image: '/jaipur-opt-960.webp',
    eyebrow: '15 jours · Rajasthan',
    title: 'De palais en villages',
    description: 'Une première traversée des palais, lacs et villages.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/parfums-du-sud',
    category: 'south',
    image: '/kerala-opt-960.webp',
    eyebrow: '12 jours · Sud',
    title: 'Les parfums du Sud',
    description: 'Du Tamil Nadu aux backwaters.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/triangle-or-tigres',
    category: 'north',
    image: '/taj-opt-960.webp',
    eyebrow: '9 jours · Nord',
    title: 'Le Taj Mahal & les tigres',
    description: 'Patrimoine, safari et Rajasthan rural.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/rajasthan-rural',
    category: 'north',
    image: '/jaipur-opt-960.webp',
    eyebrow: '18 jours suggérés',
    title: 'Le Rajasthan, à hauteur de village',
    description: 'Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/karnataka',
    category: 'south',
    image: '/artisan-reference-opt-946.webp',
    eyebrow: 'Durée à ajuster',
    title: 'Le Karnataka, terres de royaumes',
    description: 'Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/ladakh-route',
    category: 'mountain',
    image: '/ladakh-opt-960.webp',
    eyebrow: 'Un voyage d’altitude',
    title: 'Vers le Ladakh, par la route',
    description: 'Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/ladakh-essentiel',
    category: 'mountain',
    image: '/ladakh-opt-960.webp',
    eyebrow: 'Lentement, en altitude',
    title: 'Le Ladakh, l’essentiel',
    description: 'Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/sources-gange',
    category: 'culture',
    image: '/varanasi-opt-960.webp',
    eyebrow: 'Culture & spiritualité',
    title: 'Aux sources du Gange',
    description: 'Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/gange-bengale',
    category: 'culture',
    image: '/varanasi-opt-960.webp',
    eyebrow: 'Un fil culturel',
    title: 'Du Gange au Bengale',
    description: 'Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/kerala-bien-etre',
    category: 'south',
    image: '/kerala-opt-960.webp',
    eyebrow: 'Nature & bien-être',
    title: 'Le Kerala, prendre soin autrement',
    description: 'Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.',
    link: 'Découvrir ce voyage'
  },
  {
    href: '/sur-les-pas-bouddha',
    category: 'culture',
    image: '/varanasi-opt-960.webp',
    eyebrow: 'Patrimoine & contemplation',
    title: 'Sur les pas du Bouddha',
    description: 'Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.',
    link: 'Découvrir ce voyage'
  }
];

const DEFAULT_SHOWCASE = {
  filterCaption: 'Nos voyages personnalisés pour vous',
  eyebrow: 'L’INDE, À VOTRE RYTHME',
  title: 'Une collection.\nMille façons de voyager.',
  description: 'Choisissez un itinéraire, puis imaginons ensemble la façon de le vivre.',
  trips: DEFAULT_SHOWCASE_TRIPS
};

const DEFAULT_SHOWCASE_THEME = {
  section: { backgroundColor: '#212724', margin: '', padding: '', border: '', borderRadius: '' },
  filterBar: { backgroundColor: '', borderBottom: '', margin: '', padding: '' },
  filterCaption: { color: '#ffffff', fontSize: '9px', fontWeight: '600', letterSpacing: '', textAlign: '' },
  eyebrow: { color: '#c49852', fontSize: '11px', letterSpacing: '2px', fontWeight: '', fontFamily: '', textTransform: '' },
  title: { color: '#ffffff', fontSize: '38px', fontFamily: "'Playfair Display', serif", fontWeight: '400', letterSpacing: '', lineHeight: '' },
  titleItalic: { color: '#c9aa70', fontStyle: 'italic', fontWeight: '400' },
  desc: { color: '#d0d4d0', fontSize: '15px', lineHeight: '1.6', fontFamily: '', letterSpacing: '' },
  card: { backgroundColor: '#2e3534', borderRadius: '', border: '', boxShadow: '', margin: '', padding: '' },
  cardEyebrow: { color: '#c9aa70', fontSize: '9px', letterSpacing: '.7px', fontWeight: '500', textTransform: 'uppercase' },
  cardTitle: { color: '#ffffff', fontSize: '25px', fontFamily: "'Playfair Display', serif", fontWeight: '400', letterSpacing: '', lineHeight: '1.1' },
  cardDesc: { color: '#ffffff', fontSize: '11px', lineHeight: '1.85', fontWeight: '500' },
  cardLink: { color: '#c9aa70', fontSize: '9px', letterSpacing: '.25px', textTransform: 'uppercase' }
};

const DEFAULT_REGIONS = {
  northTitle: 'Nord & Rajasthan',
  northDesc: 'Forteresses, cités royales et villages intemporels, un Rajasthan aux multiples visages.',
  southTitle: 'Inde du Sud',
  southDesc: 'Temples millénaires, paysages luxuriants et art de vivre, une Inde tout en douceur.',
  mountainTitle: 'Himalaya & Ladakh',
  mountainDesc: 'Grands espaces, monastères et lacs d’altitude, une autre idée du temps.',
  cultureTitle: 'Gange & cultures',
  cultureDesc: 'Villes sacrées, traditions vivantes et rencontres inspirantes, au fil du fleuve.',
  trips: DEFAULT_SHOWCASE_TRIPS
};

const DEFAULT_REGIONS_THEME = {
  section: { backgroundColor: '', margin: '', padding: '' },
  title: { color: '', fontSize: '', fontFamily: '', textAlign: '' },
  desc: { color: '', fontSize: '', textAlign: '' },
  card: { backgroundColor: '', borderRadius: '', border: '' },
  cardEyebrow: { color: '', fontSize: '', letterSpacing: '', textTransform: '' },
  cardTitle: { color: '', fontSize: '', fontFamily: '', fontWeight: '' },
  cardDesc: { color: '', fontSize: '', lineHeight: '' },
  cardLink: { color: '', fontSize: '', letterSpacing: '', textTransform: '' }
};

const DEFAULT_CTA = {
  eyebrow: 'IMAGINONS LA SUITE ENSEMBLE',
  title: 'Votre histoire reste à écrire.',
  description: 'Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.',
  buttonText: 'PARLONS DE VOTRE VOYAGE',
  buttonLink: '/creer-mon-voyage'
};

const DEFAULT_WHY = {
  eyebrow: 'L’ATTENTION INDEORA',
  title: 'Pourquoi voyager ',
  titleHighlight: 'avec Indeora ?',
  linkText: 'Rencontrer notre équipe →',
  linkUrl: '/a-propos',
  cards: [
    {
      title: 'Experts locaux',
      description: 'Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.',
      icon: '/why-icon-local.svg'
    },
    {
      title: 'Voyages sur mesure',
      description: 'Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.',
      icon: '/why-icon-tailored.svg'
    },
    {
      title: 'Guides privés',
      description: 'Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.',
      icon: '/why-icon-guides.svg'
    },
    {
      title: 'Assistance voyage 24h/24 et 7j/7',
      description: 'Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.',
      icon: '/why-icon-assistance.svg'
    }
  ]
};


const DEFAULT_NORTH_THEME = {
  "section": {
    "backgroundColor": "#ffffff",
    "color": "#242727",
    "padding": "64px 8.3vw 17px",
    "margin": "0",
    "width": "100%"
  },
  "heading": {
    "color": "#242727",
    "fontSize": "48px",
    "fontFamily": "\"Playfair Display\", serif",
    "fontWeight": "400",
    "lineHeight": "1.2",
    "letterSpacing": "-1.2px",
    "textAlign": "center",
    "margin": "0 0 20px"
  },
  "description": {
    "color": "#50545a",
    "fontSize": "18px",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontWeight": "500",
    "lineHeight": "1.5",
    "letterSpacing": "",
    "textAlign": "center",
    "margin": "0",
    "padding": ""
  },
  "grid": {
    "display": "grid",
    "gridTemplateColumns": "repeat(3,minmax(0,1fr))",
    "gap": "27px"
  },
  "cards": {
    "0": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    },
    "1": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    },
    "2": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    }
  }
};

const DEFAULT_SOUTH_THEME = {
  "section": {
    "backgroundColor": "#2e3534",
    "color": "#ffffff",
    "padding": "64px 8.3vw 50px",
    "margin": "0",
    "width": "100%"
  },
  "heading": {
    "color": "#ffffff",
    "fontSize": "48px",
    "fontFamily": "\"Playfair Display\", serif",
    "fontWeight": "400",
    "lineHeight": "1.2",
    "letterSpacing": "-1.2px",
    "textAlign": "center",
    "margin": "0 0 20px"
  },
  "description": {
    "color": "#e0e0e0",
    "fontSize": "18px",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontWeight": "500",
    "lineHeight": "1.5",
    "letterSpacing": "",
    "textAlign": "center",
    "margin": "0",
    "padding": ""
  },
  "grid": {
    "display": "grid",
    "gridTemplateColumns": "repeat(3,minmax(0,1fr))",
    "gap": "27px"
  },
  "cards": {
    "0": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    },
    "1": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    },
    "2": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    }
  }
};

const DEFAULT_MOUNTAIN_THEME = {
  "section": {
    "backgroundColor": "#ffffff",
    "color": "#242727",
    "padding": "64px 8.3vw 17px",
    "margin": "0",
    "width": "100%"
  },
  "heading": {
    "color": "#242727",
    "fontSize": "48px",
    "fontFamily": "\"Playfair Display\", serif",
    "fontWeight": "400",
    "lineHeight": "1.2",
    "letterSpacing": "-1.2px",
    "textAlign": "center",
    "margin": "0 0 20px"
  },
  "description": {
    "color": "#50545a",
    "fontSize": "18px",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontWeight": "500",
    "lineHeight": "1.5",
    "letterSpacing": "",
    "textAlign": "center",
    "margin": "0",
    "padding": ""
  },
  "grid": {
    "display": "grid",
    "gridTemplateColumns": "repeat(2,minmax(0,1fr))",
    "gap": "27px"
  },
  "cards": {
    "0": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    },
    "1": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    }
  }
};

const DEFAULT_CULTURE_THEME = {
  "section": {
    "backgroundColor": "#2e3534",
    "color": "#ffffff",
    "padding": "64px 8.3vw 50px",
    "margin": "0",
    "width": "100%"
  },
  "heading": {
    "color": "#ffffff",
    "fontSize": "48px",
    "fontFamily": "\"Playfair Display\", serif",
    "fontWeight": "400",
    "lineHeight": "1.2",
    "letterSpacing": "-1.2px",
    "textAlign": "center",
    "margin": "0 0 20px"
  },
  "description": {
    "color": "#e0e0e0",
    "fontSize": "18px",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontWeight": "500",
    "lineHeight": "1.5",
    "letterSpacing": "",
    "textAlign": "center",
    "margin": "0",
    "padding": ""
  },
  "grid": {
    "display": "grid",
    "gridTemplateColumns": "repeat(3,minmax(0,1fr))",
    "gap": "27px"
  },
  "cards": {
    "0": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    },
    "1": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    },
    "2": {
      "container": {
        "backgroundColor": "#303736",
        "height": "428px",
        "border": "0",
        "borderRadius": "0",
        "boxShadow": "none",
        "padding": "",
        "margin": ""
      },
      "image": {
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "opacity": "1",
        "borderRadius": "0"
      },
      "eyebrow": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "600",
        "lineHeight": "1.5",
        "letterSpacing": "1px",
        "textAlign": "left",
        "margin": "0 0 20px",
        "padding": "",
        "textTransform": "uppercase"
      },
      "title": {
        "color": "#ffffff",
        "fontSize": "36px",
        "fontFamily": "\"Playfair Display\", serif",
        "fontWeight": "400",
        "lineHeight": "1.25",
        "letterSpacing": "-.8px",
        "textAlign": "left",
        "margin": "0 0 17px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontSize": "16px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.9",
        "letterSpacing": "",
        "textAlign": "left",
        "margin": "0 0 29px",
        "padding": ""
      },
      "link": {
        "color": "#c6a86d",
        "fontSize": "13px",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontWeight": "500",
        "lineHeight": "1.5",
        "letterSpacing": ".7px",
        "textAlign": "left",
        "margin": "0",
        "padding": "0 0 3px",
        "textTransform": "uppercase",
        "borderBottom": "1px solid #c6a86d",
        "textDecoration": "none"
      },
      "overlay": {
        "background": "linear-gradient(to bottom,rgba(46,53,52,0) 5%,rgba(46,53,52,.15) 30%,rgba(46,53,52,.6) 64%,rgba(46,53,52,.95) 100%)"
      },
      "copy": {
        "left": "29px",
        "right": "29px",
        "bottom": "57px"
      }
    }
  }
};

const DEFAULT_CTA_THEME = {
  "section": {
    "backgroundColor": "#ffffff",
    "padding": "45px 7%",
    "margin": "0",
    "width": "100%",
    "maxWidth": "none",
    "border": "",
    "borderRadius": "",
    "textAlign": "left"
  },
  "eyebrow": {
    "color": "#92784e",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontSize": "12px",
    "fontWeight": "500",
    "lineHeight": "1.7",
    "letterSpacing": ".13em",
    "textAlign": "left",
    "margin": "",
    "padding": "",
    "textTransform": "uppercase"
  },
  "heading": {
    "color": "#202222",
    "fontFamily": "\"Playfair Display\", serif",
    "fontSize": "43px",
    "fontWeight": "400",
    "lineHeight": "1.16",
    "letterSpacing": "",
    "textAlign": "left",
    "margin": "",
    "padding": ""
  },
  "description": {
    "color": "#4b4e4d",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontSize": "16px",
    "fontWeight": "400",
    "lineHeight": "1.8",
    "letterSpacing": "",
    "textAlign": "left",
    "margin": "18px 0 25px",
    "padding": ""
  },
  "button": {
    "color": "#ffffff",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontSize": "14px",
    "fontWeight": "400",
    "lineHeight": "1.8",
    "letterSpacing": "",
    "textAlign": "left",
    "margin": "",
    "padding": "15px 27px",
    "backgroundColor": "#92784e",
    "border": "0",
    "borderRadius": "0",
    "textDecoration": "none",
    "display": "inline-block"
  },
  "buttonHover": {
    "color": "",
    "backgroundColor": "",
    "borderColor": "",
    "boxShadow": "0 7px 20px #7a582c24"
  }
};

const DEFAULT_WHY_THEME = {
  "section": {
    "backgroundColor": "#ffffff",
    "padding": "38px 7%",
    "margin": "0",
    "borderTop": "1px solid #dedbd2",
    "borderBottom": "1px solid #dedbd2"
  },
  "header": {
    "display": "flex",
    "alignItems": "center",
    "justifyContent": "space-between",
    "gap": "30px",
    "margin": "0 0 30px"
  },
  "eyebrow": {
    "color": "#92784e",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontSize": "11px",
    "fontWeight": "500",
    "lineHeight": "1.7",
    "letterSpacing": "2px",
    "textAlign": "left",
    "margin": "0 0 12px",
    "padding": "",
    "textTransform": "uppercase"
  },
  "heading": {
    "color": "#202222",
    "fontFamily": "\"Playfair Display\", serif",
    "fontSize": "clamp(2rem,3vw,2.8rem)",
    "fontWeight": "400",
    "lineHeight": "1.16",
    "letterSpacing": "",
    "textAlign": "left",
    "margin": "",
    "padding": ""
  },
  "highlight": {
    "color": "#202222",
    "fontFamily": "\"Playfair Display\", serif",
    "fontSize": "inherit",
    "fontWeight": "400",
    "lineHeight": "1.16",
    "letterSpacing": "",
    "textAlign": "left",
    "margin": "",
    "padding": "",
    "fontStyle": "italic"
  },
  "teamLink": {
    "color": "#202222",
    "fontFamily": "\"DM Sans\", sans-serif",
    "fontSize": "13px",
    "fontWeight": "400",
    "lineHeight": "1.8",
    "letterSpacing": "",
    "textAlign": "left",
    "margin": "",
    "padding": "",
    "textDecoration": "underline",
    "textUnderlineOffset": "7px"
  },
  "teamLinkHover": {
    "color": "",
    "backgroundColor": ""
  },
  "grid": {
    "display": "grid",
    "gridTemplateColumns": "repeat(4,minmax(0,1fr))",
    "gap": "22px"
  },
  "cards": {
    "0": {
      "container": {
        "backgroundColor": "#303637",
        "color": "#ffffff",
        "padding": "25px 22px 28px",
        "margin": "0",
        "border": "1px solid #dedede",
        "borderRadius": "18px",
        "textAlign": "center",
        "boxShadow": ""
      },
      "title": {
        "color": "#ffffff",
        "fontFamily": "\"Playfair Display\", serif",
        "fontSize": "1.3rem",
        "fontWeight": "400",
        "lineHeight": "1.35",
        "letterSpacing": "",
        "textAlign": "center",
        "margin": "17px 0 18px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontSize": ".9375rem",
        "fontWeight": "400",
        "lineHeight": "1.85",
        "letterSpacing": "",
        "textAlign": "center",
        "margin": "0",
        "padding": ""
      }
    },
    "1": {
      "container": {
        "backgroundColor": "#303637",
        "color": "#ffffff",
        "padding": "25px 22px 28px",
        "margin": "0",
        "border": "1px solid #dedede",
        "borderRadius": "18px",
        "textAlign": "center",
        "boxShadow": ""
      },
      "title": {
        "color": "#ffffff",
        "fontFamily": "\"Playfair Display\", serif",
        "fontSize": "1.3rem",
        "fontWeight": "400",
        "lineHeight": "1.35",
        "letterSpacing": "",
        "textAlign": "center",
        "margin": "17px 0 18px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontSize": ".9375rem",
        "fontWeight": "400",
        "lineHeight": "1.85",
        "letterSpacing": "",
        "textAlign": "center",
        "margin": "0",
        "padding": ""
      }
    },
    "2": {
      "container": {
        "backgroundColor": "#303637",
        "color": "#ffffff",
        "padding": "25px 22px 28px",
        "margin": "0",
        "border": "1px solid #dedede",
        "borderRadius": "18px",
        "textAlign": "center",
        "boxShadow": ""
      },
      "title": {
        "color": "#ffffff",
        "fontFamily": "\"Playfair Display\", serif",
        "fontSize": "1.3rem",
        "fontWeight": "400",
        "lineHeight": "1.35",
        "letterSpacing": "",
        "textAlign": "center",
        "margin": "17px 0 18px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontSize": ".9375rem",
        "fontWeight": "400",
        "lineHeight": "1.85",
        "letterSpacing": "",
        "textAlign": "center",
        "margin": "0",
        "padding": ""
      }
    },
    "3": {
      "container": {
        "backgroundColor": "#303637",
        "color": "#ffffff",
        "padding": "25px 22px 28px",
        "margin": "0",
        "border": "1px solid #dedede",
        "borderRadius": "18px",
        "textAlign": "center",
        "boxShadow": ""
      },
      "title": {
        "color": "#ffffff",
        "fontFamily": "\"Playfair Display\", serif",
        "fontSize": "1.3rem",
        "fontWeight": "400",
        "lineHeight": "1.35",
        "letterSpacing": "",
        "textAlign": "center",
        "margin": "17px 0 18px",
        "padding": ""
      },
      "description": {
        "color": "#ffffff",
        "fontFamily": "\"DM Sans\", sans-serif",
        "fontSize": ".9375rem",
        "fontWeight": "400",
        "lineHeight": "1.85",
        "letterSpacing": "",
        "textAlign": "center",
        "margin": "0",
        "padding": ""
      }
    }
  }
};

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
            ) : (
              <input
                type="text"
                value={value[field] ?? ''}
                onChange={(e) => onChange(field, e.target.value)}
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

export default function AdminVoyagesPage() {
  // Hero State
  const [heroData, setHeroData] = useState({ ...DEFAULT_HERO });
  const [heroTheme, setHeroTheme] = useState({ ...DEFAULT_HERO_THEME });
  const [savingHero, setSavingHero] = useState(false);
  const [savingHeroTheme, setSavingHeroTheme] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Intro State
  const [introData, setIntroData] = useState({ ...DEFAULT_INTRO });
  const [introTheme, setIntroTheme] = useState({ ...DEFAULT_INTRO_THEME });
  const [savingIntro, setSavingIntro] = useState(false);
  const [savingIntroTheme, setSavingIntroTheme] = useState(false);

  // Showcase Carousel State
  const [showcaseData, setShowcaseData] = useState({ ...DEFAULT_SHOWCASE });
  const [showcaseTheme, setShowcaseTheme] = useState({ ...DEFAULT_SHOWCASE_THEME });
  const [savingShowcase, setSavingShowcase] = useState(false);
  const [savingShowcaseTheme, setSavingShowcaseTheme] = useState(false);
  const [uploadingCardIndex, setUploadingCardIndex] = useState(null);

  // Regions State (Nord, Sud, Himalaya, Gange)
  const [regionsData, setRegionsData] = useState({ ...DEFAULT_REGIONS });
  const [regionsTheme, setRegionsTheme] = useState({ ...DEFAULT_REGIONS_THEME });
  const [savingRegions, setSavingRegions] = useState(false);
  const [savingRegionsTheme, setSavingRegionsTheme] = useState(false);
  const [savingNorthTheme, setSavingNorthTheme] = useState(false);
  const [savingSouthTheme, setSavingSouthTheme] = useState(false);
  const [savingMountainTheme, setSavingMountainTheme] = useState(false);
  const [savingCultureTheme, setSavingCultureTheme] = useState(false);
  const [uploadingRegionCardIndex, setUploadingRegionCardIndex] = useState(null);

  // CTA State (Votre histoire reste à écrire)
  const [ctaData, setCtaData] = useState({ ...DEFAULT_CTA });
  const [savingCta, setSavingCta] = useState(false);
  const [savingCtaTheme, setSavingCtaTheme] = useState(false);

  // Why Indeora State (Pourquoi voyager avec Indeora)
  const [whyData, setWhyData] = useState({ ...DEFAULT_WHY });
  const [savingWhy, setSavingWhy] = useState(false);
  const [savingWhyTheme, setSavingWhyTheme] = useState(false);
  const [uploadingWhyCardIndex, setUploadingWhyCardIndex] = useState(null);

  // General State
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState('');
  const [error, setError] = useState('');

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

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const [
          heroRes,
          themeRes,
          introRes,
          introThemeRes,
          showcaseRes,
          showcaseThemeRes,
          regionsRes,
          regionsThemeRes,
          ctaRes,
          whyRes
        ] = await Promise.all([
          fetch('/api/admin/voyages/hero', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/hero-theme', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/intro', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/intro-theme', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/showcase', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/showcase-theme', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/regions', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/regions-theme', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/cta', { cache: 'no-store', signal: controller.signal }),
          fetch('/api/admin/voyages/why', { cache: 'no-store', signal: controller.signal })
        ]);

        if (heroRes.ok) {
          const heroResult = await heroRes.json();
          if (heroResult.success && heroResult.data) {
            const saved = typeof heroResult.data === 'string' ? JSON.parse(heroResult.data) : heroResult.data;
            if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
              let formattedTitle = saved.title || DEFAULT_HERO.title;
              if (saved.titleItalic && !formattedTitle.includes('\n')) {
                formattedTitle = `${saved.title}\n${saved.titleItalic}`;
              }
              setHeroData({
                ...DEFAULT_HERO,
                ...saved,
                title: formattedTitle,
                description: saved.description || saved.desc || DEFAULT_HERO.description
              });
            }
          }
        }

        if (themeRes.ok) {
          const themeResult = await themeRes.json();
          if (themeResult.success && themeResult.data) {
            const savedTheme = typeof themeResult.data === 'string' ? JSON.parse(themeResult.data) : themeResult.data;
            if (savedTheme && typeof savedTheme === 'object') {
              setHeroTheme({ ...DEFAULT_HERO_THEME, ...savedTheme });
            }
          }
        }

        if (introRes.ok) {
          const introResult = await introRes.json();
          if (introResult.success && introResult.data) {
            const savedIntro = typeof introResult.data === 'string' ? JSON.parse(introResult.data) : introResult.data;
            if (savedIntro && typeof savedIntro === 'object') {
              setIntroData({ ...DEFAULT_INTRO, ...savedIntro });
            }
          }
        }

        if (introThemeRes.ok) {
          const introThemeResult = await introThemeRes.json();
          if (introThemeResult.success && introThemeResult.data) {
            const savedIntroTheme = typeof introThemeResult.data === 'string' ? JSON.parse(introThemeResult.data) : introThemeResult.data;
            if (savedIntroTheme && typeof savedIntroTheme === 'object') {
              setIntroTheme({ ...DEFAULT_INTRO_THEME, ...savedIntroTheme });
            }
          }
        }

        if (showcaseRes.ok) {
          const scResult = await showcaseRes.json();
          if (scResult.success && scResult.data) {
            const savedSc = typeof scResult.data === 'string' ? JSON.parse(scResult.data) : scResult.data;
            if (savedSc && typeof savedSc === 'object') {
              setShowcaseData({
                ...DEFAULT_SHOWCASE,
                ...savedSc,
                trips: savedSc.trips && Array.isArray(savedSc.trips) && savedSc.trips.length > 0 ? savedSc.trips : DEFAULT_SHOWCASE_TRIPS
              });
            }
          }
        }

        if (showcaseThemeRes.ok) {
          const scThemeResult = await showcaseThemeRes.json();
          if (scThemeResult.success && scThemeResult.data) {
            const savedScTheme = typeof scThemeResult.data === 'string' ? JSON.parse(scThemeResult.data) : scThemeResult.data;
            if (savedScTheme && typeof savedScTheme === 'object') {
              setShowcaseTheme({ ...DEFAULT_SHOWCASE_THEME, ...savedScTheme });
            }
          }
        }

        if (regionsRes.ok) {
          const regResult = await regionsRes.json();
          if (regResult.success && regResult.data) {
            const savedReg = typeof regResult.data === 'string' ? JSON.parse(regResult.data) : regResult.data;
            if (savedReg && typeof savedReg === 'object') {
              setRegionsData({
                ...DEFAULT_REGIONS,
                ...savedReg,
                trips: savedReg.trips && Array.isArray(savedReg.trips) && savedReg.trips.length > 0
                  ? savedReg.trips
                  : DEFAULT_SHOWCASE_TRIPS
              });
            }
          }
        }

        if (regionsThemeRes.ok) {
          const regThemeResult = await regionsThemeRes.json();
          if (regThemeResult.success && regThemeResult.data) {
            const savedRegTheme = typeof regThemeResult.data === 'string' ? JSON.parse(regThemeResult.data) : regThemeResult.data;
            if (savedRegTheme && typeof savedRegTheme === 'object') {
              setRegionsTheme({ ...DEFAULT_REGIONS_THEME, ...savedRegTheme });
            }
          }
        }

        if (ctaRes.ok) {
          const ctaResult = await ctaRes.json();
          if (ctaResult.success && ctaResult.data) {
            const savedCta = typeof ctaResult.data === 'string' ? JSON.parse(ctaResult.data) : ctaResult.data;
            if (savedCta && typeof savedCta === 'object') {
              setCtaData({ ...DEFAULT_CTA, ...savedCta });
            }
          }
        }

        if (whyRes.ok) {
          const whyResult = await whyRes.json();
          if (whyResult.success && whyResult.data) {
            const savedWhy = typeof whyResult.data === 'string' ? JSON.parse(whyResult.data) : whyResult.data;
            if (savedWhy && typeof savedWhy === 'object') {
              setWhyData({
                ...DEFAULT_WHY,
                ...savedWhy,
                cards: savedWhy.cards && Array.isArray(savedWhy.cards) && savedWhy.cards.length > 0
                  ? savedWhy.cards
                  : DEFAULT_WHY.cards
              });
            }
          }
        }

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Error loading settings.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, []);

  const showNotification = (msg) => {
    setSaveSuccess(msg);
    setTimeout(() => setSaveSuccess(''), 5000);
  };

  // Image upload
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
        alert('Échec de téléchargement de l’image');
      }
    } catch (err) {
      console.error(err);
      alert('Erreur lors du téléchargement');
    }
  };

  // Hero Submit
  const handleHeroSubmit = async (e) => {
    e.preventDefault();
    if (loading || savingHero) return;

    setSavingHero(true);
    setError('');

    const lines = (heroData.title || '').split('\n');
    const titleMain = lines[0] || '';
    const titleItalic = lines.slice(1).join(' ');

    const payload = {
      ...heroData,
      title: titleMain,
      titleItalic: titleItalic,
      desc: heroData.description
    };

    try {
      const response = await fetch('/api/admin/voyages/hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Failed to save Hero settings.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Hero settings.');

      showNotification('Les modifications du Hero ont été enregistrées avec succès et sont actives sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Hero settings.');
    } finally {
      setSavingHero(false);
    }
  };

  // Hero Theme Submit
  const handleHeroThemeSubmit = async (e) => {
    e.preventDefault();
    if (savingHeroTheme) return;

    setSavingHeroTheme(true);
    setError('');

    try {
      const response = await fetch('/api/admin/voyages/hero-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(heroTheme)
      });

      if (!response.ok) throw new Error('Failed to save Hero Theme.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Hero Theme.');

      showNotification('Les styles Hero Theme ont été enregistrés avec succès et sont actifs sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Hero Theme.');
    } finally {
      setSavingHeroTheme(false);
    }
  };

  // Intro Submit
  const handleIntroSubmit = async (e) => {
    e.preventDefault();
    if (savingIntro) return;

    setSavingIntro(true);
    setError('');

    try {
      const response = await fetch('/api/admin/voyages/intro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(introData)
      });

      if (!response.ok) throw new Error('Failed to save Intro settings.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Intro settings.');

      showNotification('Les modifications du Rythme (Intro) ont été enregistrées avec succès et sont actives sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Intro settings.');
    } finally {
      setSavingIntro(false);
    }
  };

  // Intro Theme Submit
  const handleIntroThemeSubmit = async (e) => {
    e.preventDefault();
    if (savingIntroTheme) return;

    setSavingIntroTheme(true);
    setError('');

    try {
      const response = await fetch('/api/admin/voyages/intro-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(introTheme)
      });

      if (!response.ok) throw new Error('Failed to save Intro Theme.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Intro Theme.');

      showNotification('Les styles Rythme (Intro) ont été enregistrés avec succès et sont actifs sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Intro Theme.');
    } finally {
      setSavingIntroTheme(false);
    }
  };

  // Showcase Submit
  const handleShowcaseSubmit = async (e) => {
    e.preventDefault();
    if (savingShowcase) return;

    setSavingShowcase(true);
    setError('');

    try {
      const response = await fetch('/api/admin/voyages/showcase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(showcaseData)
      });

      if (!response.ok) throw new Error('Failed to save Showcase settings.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Showcase settings.');

      showNotification('Les modifications de la Collection (Carrousel) ont été enregistrées avec succès et sont actives sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Showcase settings.');
    } finally {
      setSavingShowcase(false);
    }
  };

  // Showcase Theme Submit
  const handleShowcaseThemeSubmit = async (e) => {
    e.preventDefault();
    if (savingShowcaseTheme) return;

    setSavingShowcaseTheme(true);
    setError('');

    try {
      const response = await fetch('/api/admin/voyages/showcase-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(showcaseTheme)
      });

      if (!response.ok) throw new Error('Failed to save Showcase Theme.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Showcase Theme.');

      showNotification('Les styles Collection Theme ont été enregistrés avec succès et sont actifs sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Showcase Theme.');
    } finally {
      setSavingShowcaseTheme(false);
    }
  };

  const updateRegionTrip = (index, field, value) => {
    const list = regionsData.trips && Array.isArray(regionsData.trips) && regionsData.trips.length > 0
      ? [...regionsData.trips]
      : [...DEFAULT_SHOWCASE_TRIPS];
    list[index] = { ...list[index], [field]: value };
    setRegionsData((prev) => ({ ...prev, trips: list }));
  };

  // Regions Submit
  const handleRegionsSubmit = async (e, customData = null) => {
    if (e && e.preventDefault) e.preventDefault();
    if (savingRegions) return;

    setSavingRegions(true);
    setError('');

    const payload = customData || regionsData;

    try {
      const response = await fetch('/api/admin/voyages/regions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Failed to save Regions settings.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Regions settings.');

      showNotification('Les données de la région ont été enregistrées avec succès et sont actives sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Regions settings.');
    } finally {
      setSavingRegions(false);
    }
  };

  // Reset a specific region's title, description, and trip cards back to defaults
  const handleResetRegion = (regionCategory) => {
    setRegionsData((prev) => {
      const currentTrips = (prev.trips && Array.isArray(prev.trips) && prev.trips.length > 0)
        ? prev.trips
        : DEFAULT_SHOWCASE_TRIPS;

      const defaultTripsForCategory = DEFAULT_SHOWCASE_TRIPS.filter((t) => t.category === regionCategory);

      // Rebuild trips preserving index positions where each category appears
      const updatedTrips = currentTrips.map((trip) => {
        if (trip.category === regionCategory) {
          const match = defaultTripsForCategory.find((d) => d.href === trip.href);
          return match ? { ...match } : trip;
        }
        return trip;
      });

      let updated = { ...prev, trips: updatedTrips };

      if (regionCategory === 'north') {
        updated.northTitle = DEFAULT_REGIONS.northTitle;
        updated.northDesc = DEFAULT_REGIONS.northDesc;
      } else if (regionCategory === 'south') {
        updated.southTitle = DEFAULT_REGIONS.southTitle;
        updated.southDesc = DEFAULT_REGIONS.southDesc;
      } else if (regionCategory === 'mountain') {
        updated.mountainTitle = DEFAULT_REGIONS.mountainTitle;
        updated.mountainDesc = DEFAULT_REGIONS.mountainDesc;
      } else if (regionCategory === 'culture') {
        updated.cultureTitle = DEFAULT_REGIONS.cultureTitle;
        updated.cultureDesc = DEFAULT_REGIONS.cultureDesc;
      }

      showNotification(`La section a été réinitialisée aux valeurs par défaut ! Cliquez sur Enregistrer pour propager à /voyages.`);
      return updated;
    });
  };

  const updateNorthTheme = (element, field, value, cardIndex = null) => {
    setRegionsTheme(prev => {
      const north = prev.north || {};
      if (cardIndex === null) {
        return { ...prev, north: { ...north, [element]: { ...north[element], [field]: value } } };
      }
      const cards = north.cards || {};
      const card = cards[cardIndex] || {};
      return { ...prev, north: { ...north, cards: {
        ...cards, [cardIndex]: { ...card, [element]: { ...card[element], [field]: value } }
      } } };
    });
  };

  const saveNorthTheme = async () => {
    if (loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme) return;
    setSavingNorthTheme(true);
    setError('');
    try {
      const response = await fetch('/api/admin/voyages/regions-theme', { cache: 'no-store' });
      if (!response.ok) throw new Error('Could not load saved Regions Theme.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Could not load Regions Theme.');
      const stored = result.data == null || result.data === '' ? {}
        : typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
      if (!stored || typeof stored !== 'object' || Array.isArray(stored)) throw new Error('Invalid Regions Theme data.');
      const saved = await fetch('/api/admin/voyages/regions-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...stored, north: regionsTheme.north || {} })
      });
      if (!saved.ok) throw new Error('Failed to save Nord & Rajasthan Theme.');
      const savedResult = await saved.json();
      if (!savedResult.success) throw new Error(savedResult.message || 'Failed to save Nord & Rajasthan Theme.');
      showNotification('Nord & Rajasthan Theme enregistré.');
    } catch (err) {
      setError(err.message || 'Error saving Nord & Rajasthan Theme.');
    } finally {
      setSavingNorthTheme(false);
    }
  };

  const renderNorthThemeControls = (element, title, cardIndex = null) => {
    const defaults = cardIndex === null ? DEFAULT_NORTH_THEME[element] : DEFAULT_NORTH_THEME.cards[cardIndex][element];
    const custom = cardIndex === null ? regionsTheme.north?.[element] : regionsTheme.north?.cards?.[cardIndex]?.[element];
    return <ThemeControls title={title} value={{ ...defaults, ...custom }}
      onChange={(field, value) => updateNorthTheme(element, field, value, cardIndex)} />;
  };

  const updateSouthTheme = (element, field, value, cardIndex = null) => {
    setRegionsTheme(prev => {
      const south = prev.south || {};
      if (cardIndex === null) {
        return { ...prev, south: { ...south, [element]: { ...south[element], [field]: value } } };
      }
      const cards = south.cards || {};
      const card = cards[cardIndex] || {};
      return { ...prev, south: { ...south, cards: {
        ...cards, [cardIndex]: { ...card, [element]: { ...card[element], [field]: value } }
      } } };
    });
  };

  const saveSouthTheme = async () => {
    if (loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme) return;
    setSavingSouthTheme(true);
    setError('');
    try {
      const response = await fetch('/api/admin/voyages/regions-theme', { cache: 'no-store' });
      if (!response.ok) throw new Error('Could not load saved Regions Theme.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Could not load Regions Theme.');
      const stored = result.data == null || result.data === '' ? {}
        : typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
      if (!stored || typeof stored !== 'object' || Array.isArray(stored)) throw new Error('Invalid Regions Theme data.');
      const saved = await fetch('/api/admin/voyages/regions-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...stored, south: regionsTheme.south || {} })
      });
      if (!saved.ok) throw new Error('Failed to save Inde du Sud Theme.');
      const savedResult = await saved.json();
      if (!savedResult.success) throw new Error(savedResult.message || 'Failed to save Inde du Sud Theme.');
      showNotification('Inde du Sud Theme enregistré.');
    } catch (err) {
      setError(err.message || 'Error saving Inde du Sud Theme.');
    } finally {
      setSavingSouthTheme(false);
    }
  };

  const renderSouthThemeControls = (element, title, cardIndex = null) => {
    const defaults = cardIndex === null ? DEFAULT_SOUTH_THEME[element] : DEFAULT_SOUTH_THEME.cards[cardIndex][element];
    const custom = cardIndex === null ? regionsTheme.south?.[element] : regionsTheme.south?.cards?.[cardIndex]?.[element];
    return <ThemeControls title={title} value={{ ...defaults, ...custom }}
      onChange={(field, value) => updateSouthTheme(element, field, value, cardIndex)} />;
  };

  const updateMountainTheme = (element, field, value, cardIndex = null) => {
    setRegionsTheme(prev => {
      const mountain = prev.mountain || {};
      if (cardIndex === null) {
        return { ...prev, mountain: { ...mountain, [element]: { ...mountain[element], [field]: value } } };
      }
      const cards = mountain.cards || {};
      const card = cards[cardIndex] || {};
      return { ...prev, mountain: { ...mountain, cards: {
        ...cards, [cardIndex]: { ...card, [element]: { ...card[element], [field]: value } }
      } } };
    });
  };

  const saveMountainTheme = async () => {
    if (loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme) return;
    setSavingMountainTheme(true);
    setError('');
    try {
      const response = await fetch('/api/admin/voyages/regions-theme', { cache: 'no-store' });
      if (!response.ok) throw new Error('Could not load saved Regions Theme.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Could not load Regions Theme.');
      const stored = result.data == null || result.data === '' ? {}
        : typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
      if (!stored || typeof stored !== 'object' || Array.isArray(stored)) throw new Error('Invalid Regions Theme data.');
      const saved = await fetch('/api/admin/voyages/regions-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...stored, mountain: regionsTheme.mountain || {} })
      });
      if (!saved.ok) throw new Error('Failed to save Himalaya & Ladakh Theme.');
      const savedResult = await saved.json();
      if (!savedResult.success) throw new Error(savedResult.message || 'Failed to save Himalaya & Ladakh Theme.');
      showNotification('Himalaya & Ladakh Theme enregistré.');
    } catch (err) {
      setError(err.message || 'Error saving Himalaya & Ladakh Theme.');
    } finally {
      setSavingMountainTheme(false);
    }
  };

  const renderMountainThemeControls = (element, title, cardIndex = null) => {
    const defaults = cardIndex === null ? DEFAULT_MOUNTAIN_THEME[element] : DEFAULT_MOUNTAIN_THEME.cards[cardIndex][element];
    const custom = cardIndex === null ? regionsTheme.mountain?.[element] : regionsTheme.mountain?.cards?.[cardIndex]?.[element];
    return <ThemeControls title={title} value={{ ...defaults, ...custom }}
      onChange={(field, value) => updateMountainTheme(element, field, value, cardIndex)} />;
  };

  const updateCultureTheme = (element, field, value, cardIndex = null) => {
    setRegionsTheme(prev => {
      const culture = prev.culture || {};
      if (cardIndex === null) {
        return { ...prev, culture: { ...culture, [element]: { ...culture[element], [field]: value } } };
      }
      const cards = culture.cards || {};
      const card = cards[cardIndex] || {};
      return { ...prev, culture: { ...culture, cards: {
        ...cards, [cardIndex]: { ...card, [element]: { ...card[element], [field]: value } }
      } } };
    });
  };

  const saveCultureTheme = async () => {
    if (loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme) return;
    setSavingCultureTheme(true);
    setError('');
    try {
      const response = await fetch('/api/admin/voyages/regions-theme', { cache: 'no-store' });
      if (!response.ok) throw new Error('Could not load saved Regions Theme.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Could not load Regions Theme.');
      const stored = result.data == null || result.data === '' ? {}
        : typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
      if (!stored || typeof stored !== 'object' || Array.isArray(stored)) throw new Error('Invalid Regions Theme data.');
      const saved = await fetch('/api/admin/voyages/regions-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...stored, culture: regionsTheme.culture || {} })
      });
      if (!saved.ok) throw new Error('Failed to save Gange & cultures Theme.');
      const savedResult = await saved.json();
      if (!savedResult.success) throw new Error(savedResult.message || 'Failed to save Gange & cultures Theme.');
      showNotification('Gange & cultures Theme enregistré.');
    } catch (err) {
      setError(err.message || 'Error saving Gange & cultures Theme.');
    } finally {
      setSavingCultureTheme(false);
    }
  };

  const renderCultureThemeControls = (element, title, cardIndex = null) => {
    const defaults = cardIndex === null ? DEFAULT_CULTURE_THEME[element] : DEFAULT_CULTURE_THEME.cards[cardIndex][element];
    const custom = cardIndex === null ? regionsTheme.culture?.[element] : regionsTheme.culture?.cards?.[cardIndex]?.[element];
    return <ThemeControls title={title} value={{ ...defaults, ...custom }}
      onChange={(field, value) => updateCultureTheme(element, field, value, cardIndex)} />;
  };

  // Regions Theme Submit
  const handleRegionsThemeSubmit = async (e) => {
    e.preventDefault();
    if (savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme) return;

    setSavingRegionsTheme(true);
    setError('');

    try {
      const currentResponse = await fetch('/api/admin/voyages/regions-theme', { cache: 'no-store' });
      if (!currentResponse.ok) throw new Error('Could not load saved Regions Theme.');
      const currentResult = await currentResponse.json();
      if (!currentResult.success) throw new Error('Could not load saved Regions Theme.');
      const currentTheme = typeof currentResult.data === 'string' ? JSON.parse(currentResult.data || '{}') : (currentResult.data || {});
      const sharedTheme = Object.fromEntries(Object.keys(DEFAULT_REGIONS_THEME).map(key => [key, regionsTheme[key]]));
      const response = await fetch('/api/admin/voyages/regions-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...currentTheme, ...sharedTheme })
      });

      if (!response.ok) throw new Error('Failed to save Regions Theme.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Regions Theme.');

      showNotification('Les styles des Régions ont été enregistrés avec succès et sont actifs sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Regions Theme.');
    } finally {
      setSavingRegionsTheme(false);
    }
  };

  const updateSectionTheme = (section, element, field, value, cardIndex = null) => {
    const setter = section === 'cta' ? setCtaData : setWhyData;
    setter(prev => {
      const theme = prev.theme || {};
      if (cardIndex === null) return { ...prev, theme: { ...theme, [element]: { ...theme[element], [field]: value } } };
      const cards = theme.cards || {};
      const card = cards[cardIndex] || {};
      return { ...prev, theme: { ...theme, cards: { ...cards,
        [cardIndex]: { ...card, [element]: { ...card[element], [field]: value } }
      } } };
    });
  };

  const saveContentTheme = async (section) => {
    const isCta = section === 'cta';
    if (loading || (isCta ? savingCta || savingCtaTheme : savingWhy || savingWhyTheme)) return;
    const setBusy = isCta ? setSavingCtaTheme : setSavingWhyTheme;
    const defaults = isCta ? DEFAULT_CTA : DEFAULT_WHY;
    const theme = (isCta ? ctaData : whyData).theme || {};
    setBusy(true);
    setError('');
    try {
      const url = `/api/admin/voyages/${section}`;
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error('Could not load saved section.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Could not load saved section.');
      const stored = result.data == null || result.data === '' ? {}
        : typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
      if (!stored || typeof stored !== 'object' || Array.isArray(stored)) throw new Error('Invalid section data.');
      const saved = await fetch(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...defaults, ...stored, theme })
      });
      if (!saved.ok) throw new Error('Failed to save section theme.');
      const savedResult = await saved.json();
      if (!savedResult.success) throw new Error(savedResult.message || 'Failed to save section theme.');
      // Verify that the existing API retains the new theme property.
      const check = await fetch(url, { cache: 'no-store' });
      if (!check.ok) throw new Error('Could not verify saved theme. Reload the page to check.');
      const checked = await check.json();
      const data = typeof checked.data === 'string' ? JSON.parse(checked.data) : checked.data;
      const canonicalTheme = value => {
        if (Array.isArray(value)) return value.map(canonicalTheme);
        if (value && typeof value === 'object') return Object.fromEntries(
          Object.keys(value).sort().map(key => [key, canonicalTheme(value[key])])
        );
        return value;
      };
      if (!checked.success || !data?.theme || JSON.stringify(canonicalTheme(data.theme)) !== JSON.stringify(canonicalTheme(theme))) {
        throw new Error('The API did not retain the theme. Update the section Model/Controller to store the theme property.');
      }
      showNotification(`${isCta ? 'CTA' : 'Why Indeora'} Theme enregistré.`);
    } catch (err) {
      setError(err.message || 'Error saving theme.');
    } finally {
      setBusy(false);
    }
  };

  const renderContentThemeControl = (section, element, label, cardIndex = null) => {
    const defaults = section === 'cta' ? DEFAULT_CTA_THEME : DEFAULT_WHY_THEME;
    const theme = (section === 'cta' ? ctaData : whyData).theme || {};
    const base = cardIndex === null ? defaults[element] : defaults.cards[cardIndex][element];
    const custom = cardIndex === null ? theme[element] : theme.cards?.[cardIndex]?.[element];
    return <ThemeControls title={label} value={{ ...base, ...custom }}
      onChange={(field, value) => updateSectionTheme(section, element, field, value, cardIndex)} />;
  };

  // CTA Submit (Votre histoire reste à écrire)
  const handleCtaSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (savingCta || savingCtaTheme) return;

    setSavingCta(true);
    setError('');

    try {
      const response = await fetch('/api/admin/voyages/cta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ctaData)
      });

      if (!response.ok) throw new Error('Failed to save CTA settings.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save CTA settings.');

      showNotification('La section CTA (Votre histoire reste à écrire) a été enregistrée avec succès et est active sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving CTA settings.');
    } finally {
      setSavingCta(false);
    }
  };

  // Why Indeora Submit (Pourquoi voyager avec Indeora)
  const handleWhySubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (savingWhy || savingWhyTheme) return;

    setSavingWhy(true);
    setError('');

    try {
      const response = await fetch('/api/admin/voyages/why', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(whyData)
      });

      if (!response.ok) throw new Error('Failed to save Why Indeora settings.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Failed to save Why Indeora settings.');

      showNotification('La section "Pourquoi voyager avec Indeora" a été enregistrée avec succès et est active sur /voyages !');
    } catch (err) {
      setError(err.message || 'Error saving Why settings.');
    } finally {
      setSavingWhy(false);
    }
  };

  const updateWhyCard = (index, field, value) => {
    const list = whyData.cards && Array.isArray(whyData.cards) && whyData.cards.length > 0
      ? [...whyData.cards]
      : [...DEFAULT_WHY.cards];
    list[index] = { ...list[index], [field]: value };
    setWhyData((prev) => ({ ...prev, cards: list }));
  };

  const updateTrip = (index, field, value) => {
    const updated = [...showcaseData.trips];
    updated[index] = { ...updated[index], [field]: value };
    setShowcaseData({ ...showcaseData, trips: updated });
  };

  return (
    <div className="p-8 h-full overflow-y-auto w-full">
      <div className="w-full">
        {saveSuccess && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-sm flex items-center gap-2">
            <span className="font-bold">✓</span> {saveSuccess}
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* 1. HERO SECTION FORM */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              1. Hero Section (Haut de page)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Modifiez le titre, surtitre, texte et l’image principale du circuit.
            </p>
          </div>

          <form onSubmit={handleHeroSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  EYEBROW (SURTITRE)
                </label>
                <input
                  type="text"
                  value={heroData.eyebrow}
                  onChange={(e) => setHeroData({ ...heroData, eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="LA COLLECTION INDEORA"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITLE (TITRE PRINCIPAL)
                </label>
                <input
                  type="text"
                  value={heroData.title}
                  onChange={(e) => setHeroData({ ...heroData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="Des voyages."
                />
                <span className="text-[11px] text-gray-400 mt-1.5 block">
                  Conseil : sautez une ligne pour mettre la 2ème ligne en italique.
                </span>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  DESCRIPTION (SOUS-TITRE)
                </label>
                <textarea
                  value={heroData.description}
                  onChange={(e) => setHeroData({ ...heroData, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm resize-y"
                  rows={3}
                  placeholder="Nos itinéraires sont des points de départ. Nous pouvons ajuster la durée, les étapes, les hébergements et les expériences."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  IMAGE D’ARRIÈRE-PLAN (HERO IMAGE)
                </label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                    <span>Choose PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        setUploadingImage(true);
                        handleImageUpload(e, (url) => {
                          setHeroData((prev) => ({ ...prev, image: url }));
                          setUploadingImage(false);
                        });
                      }}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => openGalleryModal((url) => setHeroData((prev) => ({ ...prev, image: url })))}
                    className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                  >
                    Choose Gallery
                  </button>
                </div>
                {uploadingImage && (
                  <p className="text-xs text-emerald-600 mt-1">Téléchargement en cours...</p>
                )}
                <div className="mt-2.5 flex items-center gap-3">
                  <input
                    type="text"
                    value={heroData.image}
                    onChange={(e) => setHeroData({ ...heroData, image: e.target.value })}
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-lg text-xs text-gray-700 focus:outline-none"
                    placeholder="URL de l'image (ex: /jaipur-opt-1600.webp)"
                  />
                </div>
                {heroData.image && (
                  <div className="mt-3 relative w-full h-44 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                    <img
                      src={heroData.image}
                      alt="Hero Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingHero || loading}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingHero ? 'Enregistrement...' : 'Enregistrer le Hero'}
              </button>
              <button
                type="button"
                disabled={savingHero || loading}
                onClick={() => setHeroData({ ...DEFAULT_HERO })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </form>

          {/* Hero Theme & Styling */}
          <div className="border-t pt-6 mt-8 space-y-6">
            <div>
              <h4 className="text-base font-bold text-gray-800">Hero Theme & Styling</h4>
              <p className="text-sm text-gray-500 mt-0.5">
                Personnalisez les styles du Hero (couleurs, polices, dimensions, espacements). Laissez un champ vide pour utiliser le style par défaut.
              </p>
            </div>

            <form onSubmit={handleHeroThemeSubmit} className="space-y-6">
              {Object.keys(DEFAULT_HERO_THEME).map((element) => (
                <ThemeControls
                  key={element}
                  title={
                    {
                      section: 'Hero Complete Section (Conteneur principal)',
                      image: 'Hero Background Image (Image de fond)',
                      breadcrumbs: 'Hero Fil d’Ariane (Breadcrumbs)',
                      content: 'Hero Content Wrapper (Bloc textes)',
                      eyebrow: 'Hero Eyebrow (Surtitre)',
                      title: 'Hero Title (Titre)',
                      titleItalic: 'Hero Title Italic (Deuxième ligne en italique)',
                      desc: 'Hero Description (Sous-titre)',
                      caption: 'Hero Caption Photo (Crédit/Légende en bas à droite)'
                    }[element] || element
                  }
                  value={{ ...DEFAULT_HERO_THEME[element], ...(heroTheme[element] || {}) }}
                  onChange={(field, value) =>
                    setHeroTheme((prev) => ({
                      ...prev,
                      [element]: { ...(prev[element] || {}), [field]: value }
                    }))
                  }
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
                  onClick={() => setHeroTheme({ ...DEFAULT_HERO_THEME })}
                  className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
                >
                  Réinitialiser Hero Theme
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* 2. RYTHME / INTRO SECTION FORM */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              2. Rythme du Voyage (Introduction)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Modifiez le titre et le texte explicatif de la section « Tout commence par votre rythme ».
            </p>
          </div>

          <form onSubmit={handleIntroSubmit} className="space-y-6">
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITLE (TITRE PRINCIPAL)
                </label>
                <input
                  type="text"
                  value={introData.title}
                  onChange={(e) => setIntroData({ ...introData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="Tout commence par votre rythme."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  PARAGRAPHE 1
                </label>
                <textarea
                  value={introData.desc1}
                  onChange={(e) => setIntroData({ ...introData, desc1: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm resize-y"
                  rows={3}
                  placeholder="Préférez-vous approfondir une région ou relier plusieurs univers ? Aimez-vous les visites guidées, les journées libres ou un mélange des deux ? Nous cherchons avec vous le bon équilibre."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  PARAGRAPHE 2
                </label>
                <textarea
                  value={introData.desc2}
                  onChange={(e) => setIntroData({ ...introData, desc2: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm resize-y"
                  rows={3}
                  placeholder="Les durées proposées ne constituent pas des départs fixes. Le programme final et les prestations seront précisés dans votre devis personnalisé."
                />
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingIntro || loading}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingIntro ? 'Enregistrement...' : 'Enregistrer le Rythme'}
              </button>
              <button
                type="button"
                disabled={savingIntro || loading}
                onClick={() => setIntroData({ ...DEFAULT_INTRO })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </form>

          {/* Intro Theme & Styling */}
          <div className="border-t pt-6 mt-8 space-y-6">
            <div>
              <h4 className="text-base font-bold text-gray-800">Rythme Theme & Styling</h4>
              <p className="text-sm text-gray-500 mt-0.5">
                Personnalisez les styles (couleurs, polices, dimensions, espacements). Laissez un champ vide pour utiliser le style par défaut.
              </p>
            </div>

            <form onSubmit={handleIntroThemeSubmit} className="space-y-6">
              {Object.keys(DEFAULT_INTRO_THEME).map((element) => (
                <ThemeControls
                  key={element}
                  title={
                    {
                      section: 'Intro Section (Conteneur principal)',
                      content: 'Intro Content Wrapper (Bloc textes)',
                      title: 'Intro Title (Titre)',
                      desc: 'Intro Description (Paragraphes)'
                    }[element] || element
                  }
                  value={{ ...DEFAULT_INTRO_THEME[element], ...(introTheme[element] || {}) }}
                  onChange={(field, value) =>
                    setIntroTheme((prev) => ({
                      ...prev,
                      [element]: { ...(prev[element] || {}), [field]: value }
                    }))
                  }
                />
              ))}

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <button
                  type="submit"
                  disabled={savingIntroTheme}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
                >
                  {savingIntroTheme ? 'Enregistrement...' : 'Enregistrer Rythme Theme'}
                </button>
                <button
                  type="button"
                  disabled={savingIntroTheme}
                  onClick={() => setIntroTheme({ ...DEFAULT_INTRO_THEME })}
                  className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
                >
                  Réinitialiser Rythme Theme
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* 3. SHOWCASE / CAROUSEL COLLECTION SECTION FORM */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              3. Collection de Voyages (Carrousel Principal)
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Gérez la section carrousel « Une collection. Mille façons de voyager », les titres et la liste de cartes voyages.
            </p>
          </div>

          <form onSubmit={handleShowcaseSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  EYEBROW (SURTITRE CARROUSEL)
                </label>
                <input
                  type="text"
                  value={showcaseData.eyebrow}
                  onChange={(e) => setShowcaseData({ ...showcaseData, eyebrow: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="L’INDE, À VOTRE RYTHME"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  TITRE CARROUSEL
                </label>
                <input
                  type="text"
                  value={showcaseData.title}
                  onChange={(e) => setShowcaseData({ ...showcaseData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="Une collection.&#10;Mille façons de voyager."
                />
                <span className="text-[11px] text-gray-400 mt-1 block">Conseil : sautez une ligne pour mettre la 2ème ligne en italique.</span>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  LÉGENDE DU FILTRE
                </label>
                <input
                  type="text"
                  value={showcaseData.filterCaption}
                  onChange={(e) => setShowcaseData({ ...showcaseData, filterCaption: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="Nos voyages personnalisés pour vous"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
                  DESCRIPTION (SOUS-TITRE)
                </label>
                <input
                  type="text"
                  value={showcaseData.description}
                  onChange={(e) => setShowcaseData({ ...showcaseData, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm"
                  placeholder="Choisissez un itinéraire, puis imaginons ensemble la façon de le vivre."
                />
              </div>
            </div>

            {/* List of Carousel Trips */}
            <div className="border-t pt-6 mt-6">
              <h3 className="text-base font-semibold text-gray-800 mb-4">
                Cartes de voyages ({showcaseData.trips?.length || 0})
              </h3>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {showcaseData.trips?.map((trip, idx) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded-lg bg-gray-50 space-y-3">
                    <div className="flex items-center justify-between border-b pb-2">
                      <span className="font-semibold text-xs uppercase tracking-wider text-gray-700">
                        Voyage #{idx + 1} — {trip.title}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">{trip.category}</span>
                        {trip.href && (
                          <Link
                            href={trip.href.startsWith('/') ? `/admin/voyages${trip.href}` : `/admin/voyages/${trip.href}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded shadow-sm transition"
                            title={`Ouvrir la page admin de ${trip.title}`}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            <span>Page</span>
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block text-gray-600 mb-1">Titre</label>
                        <input
                          type="text"
                          value={trip.title}
                          onChange={(e) => updateTrip(idx, 'title', e.target.value)}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-600 mb-1">Surtitre (Eyebrow)</label>
                        <input
                          type="text"
                          value={trip.eyebrow}
                          onChange={(e) => updateTrip(idx, 'eyebrow', e.target.value)}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-600 mb-1">Lien (Href)</label>
                        <input
                          type="text"
                          value={trip.href}
                          onChange={(e) => updateTrip(idx, 'href', e.target.value)}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-sm"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-gray-600 mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={trip.description}
                          onChange={(e) => updateTrip(idx, 'description', e.target.value)}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-600 mb-1">Image URL / Upload</label>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                            <span>Choose PC</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                setUploadingCardIndex(idx);
                                handleImageUpload(e, (url) => {
                                  updateTrip(idx, 'image', url);
                                  setUploadingCardIndex(null);
                                });
                              }}
                              className="hidden"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => openGalleryModal((url) => updateTrip(idx, 'image', url))}
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                          >
                            Choose Gallery
                          </button>
                        </div>
                        {uploadingCardIndex === idx && <span className="text-[10px] text-emerald-600">Téléchargement...</span>}
                        <input
                          type="text"
                          value={trip.image}
                          onChange={(e) => updateTrip(idx, 'image', e.target.value)}
                          className="w-full px-2.5 py-1.5 border rounded bg-white text-xs"
                          placeholder="/jaipur-opt-960.webp"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingShowcase || loading}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingShowcase ? 'Enregistrement...' : 'Enregistrer la Collection'}
              </button>
              <button
                type="button"
                disabled={savingShowcase || loading}
                onClick={() => setShowcaseData({ ...DEFAULT_SHOWCASE })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </form>

          {/* Showcase Theme & Styling */}
          <div className="border-t pt-6 mt-8 space-y-6">
            <div>
              <h4 className="text-base font-bold text-gray-800">Collection Theme & Styling</h4>
              <p className="text-sm text-gray-500 mt-0.5">
                Personnalisez les styles (couleurs d’arrière-plan sombre, polices, espacements). Laissez un champ vide pour utiliser le style par défaut.
              </p>
            </div>

            <form onSubmit={handleShowcaseThemeSubmit} className="space-y-6">
              {Object.keys(DEFAULT_SHOWCASE_THEME).map((element) => (
                <ThemeControls
                  key={element}
                  title={
                    {
                      section: 'Section — Conteneur Principal (Fond sombre)',
                      filterBar: 'Barre de filtres — Conteneur',
                      filterCaption: 'Légende de filtres (Texte)',
                      eyebrow: 'Surtitre Carrousel (Eyebrow)',
                      title: 'Titre Carrousel (Heading)',
                      titleItalic: 'Titre Carrousel (Partie Italique)',
                      desc: 'Description Carrousel (Sous-titre)',
                      card: 'Carte Voyage — Conteneur',
                      cardEyebrow: 'Carte Voyage — Surtitre',
                      cardTitle: 'Carte Voyage — Titre',
                      cardDesc: 'Carte Voyage — Description',
                      cardLink: 'Carte Voyage — Lien'
                    }[element] || element
                  }
                  value={{ ...DEFAULT_SHOWCASE_THEME[element], ...(showcaseTheme[element] || {}) }}
                  onChange={(field, value) =>
                    setShowcaseTheme((prev) => ({
                      ...prev,
                      [element]: { ...(prev[element] || {}), [field]: value }
                    }))
                  }
                />
              ))}

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <button
                  type="submit"
                  disabled={savingShowcaseTheme}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
                >
                  {savingShowcaseTheme ? 'Enregistrement...' : 'Enregistrer Collection Theme'}
                </button>
                <button
                  type="button"
                  disabled={savingShowcaseTheme}
                  onClick={() => setShowcaseTheme({ ...DEFAULT_SHOWCASE_THEME })}
                  className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
                >
                  Réinitialiser Collection Theme
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* 4. REGIONS & DESTINATIONS SECTION FORM (Nord, Sud, Himalaya, Gange) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              4. Régions & Destinations (Nord & Rajasthan, Sud, Himalaya, Gange)
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Modifiez les titres et sous-titres introductifs pour chaque région affichée sur la page /voyages.
            </p>
          </div>

          <form onSubmit={handleRegionsSubmit} className="space-y-6">
            {/* Nord & Rajasthan */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 space-y-4">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
                Nord & Rajasthan
              </h3>
              <div className="space-y-3">
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700 block mb-1">Titre de la section</span>
                  <input
                    type="text"
                    value={regionsData.northTitle || ''}
                    onChange={(e) => setRegionsData({ ...regionsData, northTitle: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                    placeholder="Nord & Rajasthan"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700 block mb-1">Description</span>
                  <textarea
                    rows={2}
                    value={regionsData.northDesc || ''}
                    onChange={(e) => setRegionsData({ ...regionsData, northDesc: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                    placeholder="Forteresses, cités royales et villages intemporels, un Rajasthan aux multiples visages."
                  />
                </label>
              </div>

              {/* Nord & Rajasthan Trips */}
              <div className="border-t pt-4 mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-3">
                  Cartes Voyages — Nord & Rajasthan
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(regionsData.trips || DEFAULT_SHOWCASE_TRIPS).map((trip, idx) => {
                    if (trip.category !== 'north') return null;
                    return (
                      <div key={idx} className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-gray-700 border-b pb-1.5">
                          <span>{trip.title || `Voyage #${idx + 1}`}</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">Nord</span>
                            {trip.href && (
                              <Link
                                href={trip.href.startsWith('/') ? `/admin/voyages${trip.href}` : `/admin/voyages/${trip.href}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded shadow-sm transition"
                                title={`Ouvrir la page admin de ${trip.title}`}
                              >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                <span>Page</span>
                              </Link>
                            )}
                          </div>
                        </div>

                        {/* Image Preview & Upload */}
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Photo / Image</label>
                          {trip.image && (
                            <div className="w-full h-28 mb-1.5 rounded overflow-hidden bg-gray-100 border">
                              <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                              <span>Choose PC</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  setUploadingRegionCardIndex(idx);
                                  handleImageUpload(e, (url) => {
                                    updateRegionTrip(idx, 'image', url);
                                    setUploadingRegionCardIndex(null);
                                  });
                                }}
                                className="hidden"
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => openGalleryModal((url) => updateRegionTrip(idx, 'image', url))}
                              className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                            >
                              Choose Gallery
                            </button>
                          </div>
                          {uploadingRegionCardIndex === idx && <span className="text-[10px] text-emerald-600 block">Téléchargement...</span>}
                          <input
                            type="text"
                            value={trip.image || ''}
                            onChange={(e) => updateRegionTrip(idx, 'image', e.target.value)}
                            placeholder="/jaipur-opt-960.webp"
                            className="w-full px-2 py-1 text-xs border rounded bg-gray-50 font-mono"
                          />
                        </div>

                        {/* Eyebrow */}
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Surtitre (Eyebrow / Durée)</label>
                          <input
                            type="text"
                            value={trip.eyebrow || ''}
                            onChange={(e) => updateRegionTrip(idx, 'eyebrow', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                            placeholder="15 jours · Rajasthan"
                          />
                        </div>

                        {/* Title */}
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Titre du voyage</label>
                          <input
                            type="text"
                            value={trip.title || ''}
                            onChange={(e) => updateRegionTrip(idx, 'title', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white font-medium"
                            placeholder="De palais en villages"
                          />
                        </div>

                        {/* Description */}
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Description</label>
                          <textarea
                            rows={2}
                            value={trip.description || ''}
                            onChange={(e) => updateRegionTrip(idx, 'description', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                            placeholder="Une première traversée des palais, lacs et villages."
                          />
                        </div>

                        {/* Link text & href */}
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">Bouton Link</label>
                            <input
                              type="text"
                              value={trip.link || 'Découvrir ce voyage'}
                              onChange={(e) => updateRegionTrip(idx, 'link', e.target.value)}
                              className="w-full px-2 py-1 text-[11px] border rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">URL (Href)</label>
                            <input
                              type="text"
                              value={trip.href || ''}
                              onChange={(e) => updateRegionTrip(idx, 'href', e.target.value)}
                              className="w-full px-2 py-1 text-[11px] border rounded bg-white font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons for Nord & Rajasthan */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={(e) => handleRegionsSubmit(e)}
                  disabled={savingRegions || loading}
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-xs shadow-sm flex items-center gap-1.5"
                >
                  <span>💾</span>
                  <span>{savingRegions ? 'Enregistrement...' : 'Enregistrer Nord & Rajasthan'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleResetRegion('north')}
                  disabled={savingRegions || loading}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-xs bg-white flex items-center gap-1.5"
                >
                  <span>↺</span>
                  <span>Réinitialiser Nord & Rajasthan</span>
                </button>
              </div>

              <div className="border-t border-gray-200 pt-6 mt-6 space-y-5">
                <h4 className="text-lg font-bold text-gray-800">Nord & Rajasthan Theme & Styling</h4>
                <p className="text-sm text-gray-500">Styles du Nord uniquement. Les valeurs initiales reprennent le CSS fourni. Les champs vides héritent du CSS du site. Les styles sont enregistrés séparément du contenu.</p>
                <fieldset disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme} className="space-y-4">
                  {renderNorthThemeControls('section', 'Section — Background & Spacing')}
                  {renderNorthThemeControls('heading', 'Titre de la section')}
                  {renderNorthThemeControls('description', 'Description de la section')}
                  {renderNorthThemeControls('grid', 'Cartes Voyages — Columns & Gap')}
                  {DEFAULT_SHOWCASE_TRIPS.filter(trip => trip.category === 'north').map((trip, cardIndex) => (
                    <details key={cardIndex} className="border rounded-lg p-4 bg-white" open>
                      <summary className="font-semibold cursor-pointer">{trip.title}</summary>
                      <div className="space-y-4 mt-4">
                        {renderNorthThemeControls('container', 'Carte — Container', cardIndex)}
                        {renderNorthThemeControls('image', 'Photo / Image', cardIndex)}
                        {renderNorthThemeControls('eyebrow', 'Surtitre (Eyebrow / Durée)', cardIndex)}
                        {renderNorthThemeControls('title', 'Titre du voyage', cardIndex)}
                        {renderNorthThemeControls('description', 'Description', cardIndex)}
                        {renderNorthThemeControls('link', 'Bouton Link', cardIndex)}
                        {renderNorthThemeControls('overlay', 'Image Overlay / Gradient', cardIndex)}
                        {renderNorthThemeControls('copy', 'Text Position', cardIndex)}
                      </div>
                    </details>
                  ))}
                </fieldset>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={saveNorthTheme} disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg disabled:opacity-50">
                    {savingNorthTheme ? 'Enregistrement...' : 'Save Nord & Rajasthan Theme'}
                  </button>
                  <button type="button" disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                    onClick={() => setRegionsTheme(prev => ({ ...prev, north: {} }))}
                    className="px-5 py-2 border rounded-lg font-semibold text-gray-700 disabled:opacity-50">
                    Reset Nord & Rajasthan Theme
                  </button>
                </div>
                <p className="text-xs text-gray-500">Après Reset, cliquez sur Save pour enregistrer. Le frontend doit appliquer regionsTheme.north pour afficher ces styles.</p>
              </div>
            </div>

            {/* Inde du Sud */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 space-y-4">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                Inde du Sud
              </h3>
              <div className="space-y-3">
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700 block mb-1">Titre de la section</span>
                  <input
                    type="text"
                    value={regionsData.southTitle || ''}
                    onChange={(e) => setRegionsData({ ...regionsData, southTitle: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                    placeholder="Inde du Sud"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700 block mb-1">Description</span>
                  <textarea
                    rows={2}
                    value={regionsData.southDesc || ''}
                    onChange={(e) => setRegionsData({ ...regionsData, southDesc: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                    placeholder="Temples millénaires, paysages luxuriants et art de vivre, une Inde tout en douceur."
                  />
                </label>
              </div>

              {/* Inde du Sud Trips */}
              <div className="border-t pt-4 mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-3">
                  Cartes Voyages — Inde du Sud
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(regionsData.trips || DEFAULT_SHOWCASE_TRIPS).map((trip, idx) => {
                    if (trip.category !== 'south') return null;
                    return (
                      <div key={idx} className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-gray-700 border-b pb-1.5">
                          <span>{trip.title || `Voyage #${idx + 1}`}</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Sud</span>
                            {trip.href && (
                              <Link
                                href={trip.href.startsWith('/') ? `/admin/voyages${trip.href}` : `/admin/voyages/${trip.href}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded shadow-sm transition"
                                title={`Ouvrir la page admin de ${trip.title}`}
                              >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                <span>Page</span>
                              </Link>
                            )}
                          </div>
                        </div>

                        {/* Image Preview & Upload */}
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Photo / Image</label>
                          {trip.image && (
                            <div className="w-full h-28 mb-1.5 rounded overflow-hidden bg-gray-100 border">
                              <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                              <span>Choose PC</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  setUploadingRegionCardIndex(idx);
                                  handleImageUpload(e, (url) => {
                                    updateRegionTrip(idx, 'image', url);
                                    setUploadingRegionCardIndex(null);
                                  });
                                }}
                                className="hidden"
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => openGalleryModal((url) => updateRegionTrip(idx, 'image', url))}
                              className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                            >
                              Choose Gallery
                            </button>
                          </div>
                          {uploadingRegionCardIndex === idx && <span className="text-[10px] text-emerald-600 block">Téléchargement...</span>}
                          <input
                            type="text"
                            value={trip.image || ''}
                            onChange={(e) => updateRegionTrip(idx, 'image', e.target.value)}
                            placeholder="/kerala-opt-960.webp"
                            className="w-full px-2 py-1 text-xs border rounded bg-gray-50 font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Surtitre (Eyebrow / Durée)</label>
                          <input
                            type="text"
                            value={trip.eyebrow || ''}
                            onChange={(e) => updateRegionTrip(idx, 'eyebrow', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                            placeholder="12 jours · Sud"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Titre du voyage</label>
                          <input
                            type="text"
                            value={trip.title || ''}
                            onChange={(e) => updateRegionTrip(idx, 'title', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white font-medium"
                            placeholder="Les parfums du Sud"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Description</label>
                          <textarea
                            rows={2}
                            value={trip.description || ''}
                            onChange={(e) => updateRegionTrip(idx, 'description', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                            placeholder="Du Tamil Nadu aux backwaters."
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">Bouton Link</label>
                            <input
                              type="text"
                              value={trip.link || 'Découvrir ce voyage'}
                              onChange={(e) => updateRegionTrip(idx, 'link', e.target.value)}
                              className="w-full px-2 py-1 text-[11px] border rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">URL (Href)</label>
                            <input
                              type="text"
                              value={trip.href || ''}
                              onChange={(e) => updateRegionTrip(idx, 'href', e.target.value)}
                              className="w-full px-2 py-1 text-[11px] border rounded bg-white font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons for Inde du Sud */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={(e) => handleRegionsSubmit(e)}
                  disabled={savingRegions || loading}
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-xs shadow-sm flex items-center gap-1.5"
                >
                  <span>💾</span>
                  <span>{savingRegions ? 'Enregistrement...' : 'Enregistrer Inde du Sud'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleResetRegion('south')}
                  disabled={savingRegions || loading}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-xs bg-white flex items-center gap-1.5"
                >
                  <span>↺</span>
                  <span>Réinitialiser Inde du Sud</span>
                </button>
              </div>
              <div className="border-t border-gray-200 pt-6 mt-6 space-y-5">
                <h4 className="text-lg font-bold text-gray-800">Inde du Sud Theme & Styling</h4>
                <p className="text-sm text-gray-500">Styles du Nord uniquement. Les valeurs initiales reprennent le CSS fourni. Les champs vides héritent du CSS du site. Les styles sont enregistrés séparément du contenu.</p>
                <fieldset disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme} className="space-y-4">
                  {renderSouthThemeControls('section', 'Section — Background & Spacing')}
                  {renderSouthThemeControls('heading', 'Titre de la section')}
                  {renderSouthThemeControls('description', 'Description de la section')}
                  {renderSouthThemeControls('grid', 'Cartes Voyages — Columns & Gap')}
                  {DEFAULT_SHOWCASE_TRIPS.filter(trip => trip.category === 'south').map((trip, cardIndex) => (
                    <details key={cardIndex} className="border rounded-lg p-4 bg-white" open>
                      <summary className="font-semibold cursor-pointer">{trip.title}</summary>
                      <div className="space-y-4 mt-4">
                        {renderSouthThemeControls('container', 'Carte — Container', cardIndex)}
                        {renderSouthThemeControls('image', 'Photo / Image', cardIndex)}
                        {renderSouthThemeControls('eyebrow', 'Surtitre (Eyebrow / Durée)', cardIndex)}
                        {renderSouthThemeControls('title', 'Titre du voyage', cardIndex)}
                        {renderSouthThemeControls('description', 'Description', cardIndex)}
                        {renderSouthThemeControls('link', 'Bouton Link', cardIndex)}
                        {renderSouthThemeControls('overlay', 'Image Overlay / Gradient', cardIndex)}
                        {renderSouthThemeControls('copy', 'Text Position', cardIndex)}
                      </div>
                    </details>
                  ))}
                </fieldset>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={saveSouthTheme} disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg disabled:opacity-50">
                    {savingSouthTheme ? 'Enregistrement...' : 'Save Inde du Sud Theme'}
                  </button>
                  <button type="button" disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                    onClick={() => setRegionsTheme(prev => ({ ...prev, south: {} }))}
                    className="px-5 py-2 border rounded-lg font-semibold text-gray-700 disabled:opacity-50">
                    Reset Inde du Sud Theme
                  </button>
                </div>
                <p className="text-xs text-gray-500">Après Reset, cliquez sur Save pour enregistrer. Le frontend doit appliquer regionsTheme.south pour afficher ces styles.</p>
              </div>
            </div>

            {/* Himalaya & Ladakh */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 space-y-4">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span>
                Himalaya & Ladakh
              </h3>
              <div className="space-y-3">
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700 block mb-1">Titre de la section</span>
                  <input
                    type="text"
                    value={regionsData.mountainTitle || ''}
                    onChange={(e) => setRegionsData({ ...regionsData, mountainTitle: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                    placeholder="Himalaya & Ladakh"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700 block mb-1">Description</span>
                  <textarea
                    rows={2}
                    value={regionsData.mountainDesc || ''}
                    onChange={(e) => setRegionsData({ ...regionsData, mountainDesc: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                    placeholder="Grands espaces, monastères et lacs d’altitude, une autre idée du temps."
                  />
                </label>
              </div>

              {/* Himalaya & Ladakh Trips */}
              <div className="border-t pt-4 mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-3">
                  Cartes Voyages — Himalaya & Ladakh
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(regionsData.trips || DEFAULT_SHOWCASE_TRIPS).map((trip, idx) => {
                    if (trip.category !== 'mountain') return null;
                    return (
                      <div key={idx} className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-gray-700 border-b pb-1.5">
                          <span>{trip.title || `Voyage #${idx + 1}`}</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-sky-600 bg-sky-50 px-1.5 py-0.5 rounded">Himalaya</span>
                            {trip.href && (
                              <Link
                                href={trip.href.startsWith('/') ? `/admin/voyages${trip.href}` : `/admin/voyages/${trip.href}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded shadow-sm transition"
                                title={`Ouvrir la page admin de ${trip.title}`}
                              >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                <span>Page</span>
                              </Link>
                            )}
                          </div>
                        </div>

                        {/* Image Preview & Upload */}
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Photo / Image</label>
                          {trip.image && (
                            <div className="w-full h-28 mb-1.5 rounded overflow-hidden bg-gray-100 border">
                              <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                              <span>Choose PC</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  setUploadingRegionCardIndex(idx);
                                  handleImageUpload(e, (url) => {
                                    updateRegionTrip(idx, 'image', url);
                                    setUploadingRegionCardIndex(null);
                                  });
                                }}
                                className="hidden"
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => openGalleryModal((url) => updateRegionTrip(idx, 'image', url))}
                              className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                            >
                              Choose Gallery
                            </button>
                          </div>
                          {uploadingRegionCardIndex === idx && <span className="text-[10px] text-emerald-600 block">Téléchargement...</span>}
                          <input
                            type="text"
                            value={trip.image || ''}
                            onChange={(e) => updateRegionTrip(idx, 'image', e.target.value)}
                            placeholder="/ladakh-opt-960.webp"
                            className="w-full px-2 py-1 text-xs border rounded bg-gray-50 font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Surtitre (Eyebrow / Durée)</label>
                          <input
                            type="text"
                            value={trip.eyebrow || ''}
                            onChange={(e) => updateRegionTrip(idx, 'eyebrow', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                            placeholder="Un voyage d’altitude"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Titre du voyage</label>
                          <input
                            type="text"
                            value={trip.title || ''}
                            onChange={(e) => updateRegionTrip(idx, 'title', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white font-medium"
                            placeholder="Vers le Ladakh, par la route"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Description</label>
                          <textarea
                            rows={2}
                            value={trip.description || ''}
                            onChange={(e) => updateRegionTrip(idx, 'description', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                            placeholder="Une montée progressive vers les paysages himalayens."
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">Bouton Link</label>
                            <input
                              type="text"
                              value={trip.link || 'Découvrir ce voyage'}
                              onChange={(e) => updateRegionTrip(idx, 'link', e.target.value)}
                              className="w-full px-2 py-1 text-[11px] border rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">URL (Href)</label>
                            <input
                              type="text"
                              value={trip.href || ''}
                              onChange={(e) => updateRegionTrip(idx, 'href', e.target.value)}
                              className="w-full px-2 py-1 text-[11px] border rounded bg-white font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons for Himalaya & Ladakh */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={(e) => handleRegionsSubmit(e)}
                  disabled={savingRegions || loading}
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-xs shadow-sm flex items-center gap-1.5"
                >
                  <span>💾</span>
                  <span>{savingRegions ? 'Enregistrement...' : 'Enregistrer Himalaya & Ladakh'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleResetRegion('mountain')}
                  disabled={savingRegions || loading}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-xs bg-white flex items-center gap-1.5"
                >
                  <span>↺</span>
                  <span>Réinitialiser Himalaya & Ladakh</span>
                </button>
              </div>
              <div className="border-t border-gray-200 pt-6 mt-6 space-y-5">
                <h4 className="text-lg font-bold text-gray-800">Himalaya & Ladakh Theme & Styling</h4>
                <p className="text-sm text-gray-500">Styles du Nord uniquement. Les valeurs initiales reprennent le CSS fourni. Les champs vides héritent du CSS du site. Les styles sont enregistrés séparément du contenu.</p>
                <fieldset disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme} className="space-y-4">
                  {renderMountainThemeControls('section', 'Section — Background & Spacing')}
                  {renderMountainThemeControls('heading', 'Titre de la section')}
                  {renderMountainThemeControls('description', 'Description de la section')}
                  {renderMountainThemeControls('grid', 'Cartes Voyages — Columns & Gap')}
                  {DEFAULT_SHOWCASE_TRIPS.filter(trip => trip.category === 'mountain').map((trip, cardIndex) => (
                    <details key={cardIndex} className="border rounded-lg p-4 bg-white" open>
                      <summary className="font-semibold cursor-pointer">{trip.title}</summary>
                      <div className="space-y-4 mt-4">
                        {renderMountainThemeControls('container', 'Carte — Container', cardIndex)}
                        {renderMountainThemeControls('image', 'Photo / Image', cardIndex)}
                        {renderMountainThemeControls('eyebrow', 'Surtitre (Eyebrow / Durée)', cardIndex)}
                        {renderMountainThemeControls('title', 'Titre du voyage', cardIndex)}
                        {renderMountainThemeControls('description', 'Description', cardIndex)}
                        {renderMountainThemeControls('link', 'Bouton Link', cardIndex)}
                        {renderMountainThemeControls('overlay', 'Image Overlay / Gradient', cardIndex)}
                        {renderMountainThemeControls('copy', 'Text Position', cardIndex)}
                      </div>
                    </details>
                  ))}
                </fieldset>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={saveMountainTheme} disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg disabled:opacity-50">
                    {savingMountainTheme ? 'Enregistrement...' : 'Save Himalaya & Ladakh Theme'}
                  </button>
                  <button type="button" disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                    onClick={() => setRegionsTheme(prev => ({ ...prev, mountain: {} }))}
                    className="px-5 py-2 border rounded-lg font-semibold text-gray-700 disabled:opacity-50">
                    Reset Himalaya & Ladakh Theme
                  </button>
                </div>
                <p className="text-xs text-gray-500">Après Reset, cliquez sur Save pour enregistrer. Le frontend doit appliquer regionsTheme.mountain pour afficher ces styles.</p>
              </div>
            </div>

            {/* Gange & cultures */}
            <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 space-y-4">
              <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
                Gange & cultures
              </h3>
              <div className="space-y-3">
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700 block mb-1">Titre de la section</span>
                  <input
                    type="text"
                    value={regionsData.cultureTitle || ''}
                    onChange={(e) => setRegionsData({ ...regionsData, cultureTitle: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                    placeholder="Gange & cultures"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-gray-700 block mb-1">Description</span>
                  <textarea
                    rows={2}
                    value={regionsData.cultureDesc || ''}
                    onChange={(e) => setRegionsData({ ...regionsData, cultureDesc: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                    placeholder="Villes sacrées, traditions vivantes et rencontres inspirantes, au fil du fleuve."
                  />
                </label>
              </div>

              {/* Gange & cultures Trips */}
              <div className="border-t pt-4 mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-3">
                  Cartes Voyages — Gange & cultures
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(regionsData.trips || DEFAULT_SHOWCASE_TRIPS).map((trip, idx) => {
                    if (trip.category !== 'culture') return null;
                    return (
                      <div key={idx} className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-gray-700 border-b pb-1.5">
                          <span>{trip.title || `Voyage #${idx + 1}`}</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded">Culture</span>
                            {trip.href && (
                              <Link
                                href={trip.href.startsWith('/') ? `/admin/voyages${trip.href}` : `/admin/voyages/${trip.href}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded shadow-sm transition"
                                title={`Ouvrir la page admin de ${trip.title}`}
                              >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                <span>Page</span>
                              </Link>
                            )}
                          </div>
                        </div>

                        {/* Image Preview & Upload */}
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-1">Photo / Image</label>
                          {trip.image && (
                            <div className="w-full h-28 mb-1.5 rounded overflow-hidden bg-gray-100 border">
                              <img src={trip.image} alt={trip.title} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                              <span>Choose PC</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  setUploadingRegionCardIndex(idx);
                                  handleImageUpload(e, (url) => {
                                    updateRegionTrip(idx, 'image', url);
                                    setUploadingRegionCardIndex(null);
                                  });
                                }}
                                className="hidden"
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => openGalleryModal((url) => updateRegionTrip(idx, 'image', url))}
                              className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                            >
                              Choose Gallery
                            </button>
                          </div>
                          {uploadingRegionCardIndex === idx && <span className="text-[10px] text-emerald-600 block">Téléchargement...</span>}
                          <input
                            type="text"
                            value={trip.image || ''}
                            onChange={(e) => updateRegionTrip(idx, 'image', e.target.value)}
                            placeholder="/varanasi-opt-960.webp"
                            className="w-full px-2 py-1 text-xs border rounded bg-gray-50 font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Surtitre (Eyebrow / Durée)</label>
                          <input
                            type="text"
                            value={trip.eyebrow || ''}
                            onChange={(e) => updateRegionTrip(idx, 'eyebrow', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                            placeholder="Culture & spiritualité"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Titre du voyage</label>
                          <input
                            type="text"
                            value={trip.title || ''}
                            onChange={(e) => updateRegionTrip(idx, 'title', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white font-medium"
                            placeholder="Aux sources du Gange"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Description</label>
                          <textarea
                            rows={2}
                            value={trip.description || ''}
                            onChange={(e) => updateRegionTrip(idx, 'description', e.target.value)}
                            className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                            placeholder="Des contreforts de l’Himalaya aux ghats de Varanasi."
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">Bouton Link</label>
                            <input
                              type="text"
                              value={trip.link || 'Découvrir ce voyage'}
                              onChange={(e) => updateRegionTrip(idx, 'link', e.target.value)}
                              className="w-full px-2 py-1 text-[11px] border rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">URL (Href)</label>
                            <input
                              type="text"
                              value={trip.href || ''}
                              onChange={(e) => updateRegionTrip(idx, 'href', e.target.value)}
                              className="w-full px-2 py-1 text-[11px] border rounded bg-white font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons for Gange & cultures */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={(e) => handleRegionsSubmit(e)}
                  disabled={savingRegions || loading}
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-xs shadow-sm flex items-center gap-1.5"
                >
                  <span>💾</span>
                  <span>{savingRegions ? 'Enregistrement...' : 'Enregistrer Gange & cultures'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleResetRegion('culture')}
                  disabled={savingRegions || loading}
                  className="px-4 py-2 border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-xs bg-white flex items-center gap-1.5"
                >
                  <span>↺</span>
                  <span>Réinitialiser Gange & cultures</span>
                </button>
              </div>
              <div className="border-t border-gray-200 pt-6 mt-6 space-y-5">
                <h4 className="text-lg font-bold text-gray-800">Gange & cultures Theme & Styling</h4>
                <p className="text-sm text-gray-500">Styles du Nord uniquement. Les valeurs initiales reprennent le CSS fourni. Les champs vides héritent du CSS du site. Les styles sont enregistrés séparément du contenu.</p>
                <fieldset disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme} className="space-y-4">
                  {renderCultureThemeControls('section', 'Section — Background & Spacing')}
                  {renderCultureThemeControls('heading', 'Titre de la section')}
                  {renderCultureThemeControls('description', 'Description de la section')}
                  {renderCultureThemeControls('grid', 'Cartes Voyages — Columns & Gap')}
                  {DEFAULT_SHOWCASE_TRIPS.filter(trip => trip.category === 'culture').map((trip, cardIndex) => (
                    <details key={cardIndex} className="border rounded-lg p-4 bg-white" open>
                      <summary className="font-semibold cursor-pointer">{trip.title}</summary>
                      <div className="space-y-4 mt-4">
                        {renderCultureThemeControls('container', 'Carte — Container', cardIndex)}
                        {renderCultureThemeControls('image', 'Photo / Image', cardIndex)}
                        {renderCultureThemeControls('eyebrow', 'Surtitre (Eyebrow / Durée)', cardIndex)}
                        {renderCultureThemeControls('title', 'Titre du voyage', cardIndex)}
                        {renderCultureThemeControls('description', 'Description', cardIndex)}
                        {renderCultureThemeControls('link', 'Bouton Link', cardIndex)}
                        {renderCultureThemeControls('overlay', 'Image Overlay / Gradient', cardIndex)}
                        {renderCultureThemeControls('copy', 'Text Position', cardIndex)}
                      </div>
                    </details>
                  ))}
                </fieldset>
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={saveCultureTheme} disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg disabled:opacity-50">
                    {savingCultureTheme ? 'Enregistrement...' : 'Save Gange & cultures Theme'}
                  </button>
                  <button type="button" disabled={loading || savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                    onClick={() => setRegionsTheme(prev => ({ ...prev, culture: {} }))}
                    className="px-5 py-2 border rounded-lg font-semibold text-gray-700 disabled:opacity-50">
                    Reset Gange & cultures Theme
                  </button>
                </div>
                <p className="text-xs text-gray-500">Après Reset, cliquez sur Save pour enregistrer. Le frontend doit appliquer regionsTheme.culture pour afficher ces styles.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingRegions || loading}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
              >
                {savingRegions ? 'Enregistrement...' : 'Enregistrer les Régions'}
              </button>
              <button
                type="button"
                disabled={savingRegions || loading}
                onClick={() => setRegionsData({ ...DEFAULT_REGIONS })}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
              >
                Réinitialiser
              </button>
            </div>
          </form>


          {/* Regions Theme & Styling */}
          <div className="border-t pt-6 mt-8 space-y-6">
            <div>
              <h4 className="text-base font-bold text-gray-800">Regions Theme & Styling</h4>
              <p className="text-sm text-gray-500 mt-0.5">
                Personnalisez les styles partagés pour les blocs régions (couleurs d’arrière-plan, polices des titres, espacements). Laissez un champ vide pour le style par défaut.
              </p>
            </div>

            <form onSubmit={handleRegionsThemeSubmit} className="space-y-6">
              {Object.keys(DEFAULT_REGIONS_THEME).map((element) => (
                <ThemeControls
                  key={element}
                  title={
                    {
                      section: 'Conteneur de Région (Section Container)',
                      title: 'Titres des Régions (Headings h2)',
                      desc: 'Descriptions des Régions (Subtitles p)',
                      card: 'Cartes Voyages (Conteneur Card)',
                      cardEyebrow: 'Surtitre de Carte (Eyebrow)',
                      cardTitle: 'Titre de Carte (Card Title h3)',
                      cardDesc: 'Description de Carte (Card Text)',
                      cardLink: 'Bouton Lien de Carte (Card Link)'
                    }[element] || element
                  }
                  value={{ ...DEFAULT_REGIONS_THEME[element], ...(regionsTheme[element] || {}) }}
                  onChange={(field, value) =>
                    setRegionsTheme((prev) => ({
                      ...prev,
                      [element]: { ...(prev[element] || {}), [field]: value }
                    }))
                  }
                />
              ))}

              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <button
                  type="submit"
                  disabled={savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm"
                >
                  {savingRegionsTheme ? 'Enregistrement...' : 'Enregistrer Regions Theme'}
                </button>
                <button
                  type="button"
                  disabled={savingRegionsTheme || savingNorthTheme || savingSouthTheme || savingMountainTheme || savingCultureTheme}
                  onClick={() => setRegionsTheme(prev => ({ ...prev, ...DEFAULT_REGIONS_THEME }))}
                  className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white"
                >
                  Réinitialiser Regions Theme
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* 5. CALL TO ACTION (CTA) SECTION FORM */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              5. Section Appel à l'action (CTA — Votre histoire reste à écrire)
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Modifiez le texte d’appel et le bouton d’invitation avant les points forts d’Indeora.
            </p>
          </div>

          <form onSubmit={handleCtaSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Surtitre (Eyebrow)</label>
              <input
                type="text"
                value={ctaData.eyebrow || ''}
                onChange={(e) => setCtaData({ ...ctaData, eyebrow: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                placeholder="IMAGINONS LA SUITE ENSEMBLE"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Titre principal (Heading)</label>
              <input
                type="text"
                value={ctaData.title || ''}
                onChange={(e) => setCtaData({ ...ctaData, title: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                placeholder="Votre histoire reste à écrire."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
              <textarea
                rows={2}
                value={ctaData.description || ''}
                onChange={(e) => setCtaData({ ...ctaData, description: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                placeholder="Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Texte du Bouton</label>
                <input
                  type="text"
                  value={ctaData.buttonText || ''}
                  onChange={(e) => setCtaData({ ...ctaData, buttonText: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                  placeholder="PARLONS DE VOTRE VOYAGE"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Lien du Bouton (Href)</label>
                <input
                  type="text"
                  value={ctaData.buttonLink || ''}
                  onChange={(e) => setCtaData({ ...ctaData, buttonLink: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm font-mono"
                  placeholder="/creer-mon-voyage"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingCta || savingCtaTheme || loading}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm flex items-center gap-1.5"
              >
                <span>💾</span>
                <span>{savingCta ? 'Enregistrement...' : 'Enregistrer CTA'}</span>
              </button>
              <button
                type="button"
                disabled={savingCta || savingCtaTheme || loading}
                onClick={() => setCtaData(prev => ({ ...DEFAULT_CTA, theme: prev.theme || {} }))}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white flex items-center gap-1.5"
              >
                <span>↺</span>
                <span>Réinitialiser CTA</span>
              </button>
            </div>
          </form>
          <div className="border-t pt-6 mt-8 space-y-5">
            <h4 className="text-lg font-bold text-gray-800">5. Section Appel à l’action — Theme & Styling</h4>
            <p className="text-sm text-gray-500">Styles indépendants du contenu. Le frontend doit appliquer la propriété theme enregistrée. Le Href se modifie dans le champ de contenu existant.</p>
            <fieldset disabled={loading || savingCta || savingCtaTheme} className="space-y-4">
              {renderContentThemeControl('cta', 'section', "Section — Background & Spacing")}
              {renderContentThemeControl('cta', 'eyebrow', "Surtitre (Eyebrow)")}
              {renderContentThemeControl('cta', 'heading', "Titre principal (Heading)")}
              {renderContentThemeControl('cta', 'description', "Description")}
              {renderContentThemeControl('cta', 'button', "Texte du Bouton / Lien du Bouton (Href) — Style")}
              {renderContentThemeControl('cta', 'buttonHover', "Bouton — Hover")}
            </fieldset>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => saveContentTheme('cta')} disabled={loading || savingCta || savingCtaTheme}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg disabled:opacity-50">
                {savingCtaTheme ? 'Enregistrement...' : 'Save CTA Theme'}
              </button>
              <button type="button" disabled={loading || savingCta || savingCtaTheme}
                onClick={() => setCtaData(prev => ({ ...prev, theme: {} }))}
                className="px-5 py-2 border rounded-lg font-semibold text-gray-700 disabled:opacity-50">
                Reset CTA Theme
              </button>
            </div>
            <p className="text-xs text-gray-500">Après Reset, cliquez sur Save Theme pour enregistrer.</p>
          </div>

        </div>

        {/* 6. WHY INDEORA SECTION FORM */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b pb-4 mb-6">
            <h2 className="text-xl font-serif text-gray-900 tracking-tight text-[26px]">
              6. Section Pourquoi voyager avec Indeora (L'Attention Indeora)
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Modifiez le titre, le lien d’équipe et les 4 cartes d’engagements.
            </p>
          </div>

          <form onSubmit={handleWhySubmit} className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-4">
              <h3 className="text-sm font-bold text-gray-700">En-tête de section</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Surtitre (Eyebrow)</label>
                  <input
                    type="text"
                    value={whyData.eyebrow || ''}
                    onChange={(e) => setWhyData({ ...whyData, eyebrow: e.target.value })}
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    placeholder="L’ATTENTION INDEORA"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Titre principal</label>
                  <input
                    type="text"
                    value={whyData.title || ''}
                    onChange={(e) => setWhyData({ ...whyData, title: e.target.value })}
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                    placeholder="Pourquoi voyager "
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Partie en Italique (Highlight)</label>
                  <input
                    type="text"
                    value={whyData.titleHighlight || ''}
                    onChange={(e) => setWhyData({ ...whyData, titleHighlight: e.target.value })}
                    className="w-full px-3 py-1.5 border rounded bg-white text-sm italic"
                    placeholder="avec Indeora ?"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Texte Lien d'équipe</label>
                    <input
                      type="text"
                      value={whyData.linkText || ''}
                      onChange={(e) => setWhyData({ ...whyData, linkText: e.target.value })}
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm"
                      placeholder="Rencontrer notre équipe →"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">URL Lien d'équipe</label>
                    <input
                      type="text"
                      value={whyData.linkUrl || ''}
                      onChange={(e) => setWhyData({ ...whyData, linkUrl: e.target.value })}
                      className="w-full px-3 py-1.5 border rounded bg-white text-sm font-mono"
                      placeholder="/a-propos"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Cards Grid */}
            <div>
              <h3 className="text-sm font-bold text-gray-700 mb-3">Cartes des 4 Piliers / Engagements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {(whyData.cards || DEFAULT_WHY.cards).map((card, idx) => {
                  const defaultIcons = [
                    '/why-icon-local.svg',
                    '/why-icon-tailored.svg',
                    '/why-icon-guides.svg',
                    '/why-icon-assistance.svg'
                  ];
                  const currentIcon = card.icon || defaultIcons[idx % 4];

                  return (
                    <div key={idx} className="p-3 bg-gray-50 border border-gray-200 rounded-lg space-y-2">
                      <div className="flex items-center justify-between border-b pb-1">
                        <span className="text-xs font-bold text-gray-600">Pilier #{idx + 1}</span>
                        <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center p-1 border border-gray-300">
                          <img
                            src={currentIcon}
                            alt={`Icon ${idx + 1}`}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                          Icône — Télécharger image / SVG
                        </label>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                            <span>Choose PC</span>
                            <input
                              type="file"
                              accept="image/*,.svg"
                              disabled={uploadingWhyCardIndex === idx}
                              onChange={(e) => {
                                setUploadingWhyCardIndex(idx);
                                handleImageUpload(e, (url) => {
                                  updateWhyCard(idx, 'icon', url);
                                  setUploadingWhyCardIndex(null);
                                });
                              }}
                              className="hidden"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() => openGalleryModal((url) => updateWhyCard(idx, 'icon', url))}
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                          >
                            Choose Gallery
                          </button>
                        </div>
                        {uploadingWhyCardIndex === idx && (
                          <p className="text-[11px] text-emerald-600 mt-0.5">Téléchargement en cours...</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">
                          Lien de l’icône (URL ou chemin SVG)
                        </label>
                        <input
                          type="text"
                          value={card.icon || ''}
                          placeholder={defaultIcons[idx % 4]}
                          onChange={(e) => updateWhyCard(idx, 'icon', e.target.value)}
                          className="w-full px-2.5 py-1 text-xs border rounded bg-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Titre</label>
                        <input
                          type="text"
                          value={card.title || ''}
                          onChange={(e) => updateWhyCard(idx, 'title', e.target.value)}
                          className="w-full px-2.5 py-1 text-xs border rounded bg-white font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-0.5">Description</label>
                        <textarea
                          rows={3}
                          value={card.description || ''}
                          onChange={(e) => updateWhyCard(idx, 'description', e.target.value)}
                          className="w-full px-2.5 py-1 text-xs border rounded bg-white"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
              <button
                type="submit"
                disabled={savingWhy || savingWhyTheme || loading}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition disabled:opacity-50 text-sm shadow-sm flex items-center gap-1.5"
              >
                <span>💾</span>
                <span>{savingWhy ? 'Enregistrement...' : 'Enregistrer Pourquoi voyager avec Indeora'}</span>
              </button>
              <button
                type="button"
                disabled={savingWhy || savingWhyTheme || loading}
                onClick={() => setWhyData(prev => ({ ...DEFAULT_WHY, theme: prev.theme || {} }))}
                className="px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-lg transition disabled:opacity-50 text-sm bg-white flex items-center gap-1.5"
              >
                <span>↺</span>
                <span>Réinitialiser</span>
              </button>
            </div>
          </form>
          <div className="border-t pt-6 mt-8 space-y-5">
            <h4 className="text-lg font-bold text-gray-800">6. Section Pourquoi voyager avec Indeora — Theme & Styling</h4>
            <p className="text-sm text-gray-500">Styles indépendants du contenu. Le frontend doit appliquer la propriété theme enregistrée. Le Href se modifie dans le champ de contenu existant.</p>
            <fieldset disabled={loading || savingWhy || savingWhyTheme} className="space-y-4">
              {renderContentThemeControl('why', 'section', "Section — Background & Spacing")}
              {renderContentThemeControl('why', 'header', "En-tête de section — Layout")}
              {renderContentThemeControl('why', 'eyebrow', "Surtitre (Eyebrow)")}
              {renderContentThemeControl('why', 'heading', "Titre principal")}
              {renderContentThemeControl('why', 'highlight', "Partie en Italique (Highlight)")}
              {renderContentThemeControl('why', 'teamLink', "Texte Lien d’équipe")}
              {renderContentThemeControl('why', 'teamLinkHover', "Lien d’équipe — Hover")}
              {renderContentThemeControl('why', 'grid', "Cartes des 4 Piliers — Columns & Gap")}
              {[0, 1, 2, 3].map(index => (
                <details key={index} open className="border rounded-lg p-4 bg-white">
                  <summary className="font-semibold cursor-pointer">Pilier #{index + 1}</summary>
                  <div className="space-y-4 mt-4">
                    {renderContentThemeControl('why', 'container', 'Carte — Container', index)}
                    {renderContentThemeControl('why', 'title', 'Titre', index)}
                    {renderContentThemeControl('why', 'description', 'Description', index)}
                  </div>
                </details>
              ))}
            </fieldset>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => saveContentTheme('why')} disabled={loading || savingWhy || savingWhyTheme}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg disabled:opacity-50">
                {savingWhyTheme ? 'Enregistrement...' : 'Save Why Indeora Theme'}
              </button>
              <button type="button" disabled={loading || savingWhy || savingWhyTheme}
                onClick={() => setWhyData(prev => ({ ...prev, theme: {} }))}
                className="px-5 py-2 border rounded-lg font-semibold text-gray-700 disabled:opacity-50">
                Reset Why Indeora Theme
              </button>
            </div>
            <p className="text-xs text-gray-500">Après Reset, cliquez sur Save Theme pour enregistrer.</p>
          </div>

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