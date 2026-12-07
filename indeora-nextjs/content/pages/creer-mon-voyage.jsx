'use client';

const DEFAULT_FORM_BUTTONS = [
  { id: 'btn_prepare', label: 'PRÉPARER MON MESSAGE', action: 'prepare', linkUrl: '', bgColor: '', textColor: '', enabled: true },
  { id: 'btn_send', label: 'SEND EMAIL', action: 'send_email', linkUrl: '', bgColor: '#c7ac78', textColor: '#1d252c', enabled: true }
];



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

import { useState } from 'react';

export default function Page({
  heroData,
  heroTheme,
  contactsData,
  contactsTheme,
  enquiryData,
  enquiryTheme,
  whyData,
  whyTheme
}) {
  const activeFormButtons = (enquiryData?.formButtons && Array.isArray(enquiryData.formButtons))
    ? enquiryData.formButtons.filter(b => b.enabled !== false)
    : DEFAULT_FORM_BUTTONS;

  const activeFormFields = (enquiryData?.formFields && Array.isArray(enquiryData.formFields))
    ? enquiryData.formFields.filter(f => f.enabled !== false)
    : DEFAULT_FORM_FIELDS;

  const [formData, setFormData] = useState(() => {
    const initial = {
      name: '',
      email: '',
      phone: '',
      contact: '',
      destination: '',
      travelers: '2',
      dates: '',
      budget: '',
      wishes: ''
    };
    activeFormFields.forEach(f => {
      if (initial[f.id] === undefined) {
        initial[f.id] = f.defaultValue || (f.type === 'select' && Array.isArray(f.options) && f.options.length > 0 ? f.options[0] : '');
      }
    });
    return initial;
  });

  const [formErrors, setFormErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState('');
  const [showFallback, setShowFallback] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const getStyleObj = (s) => {
    if (!s) return {};
    const style = {};
    Object.keys(s).forEach((key) => {
      if (s[key] && s[key] !== '') {
        style[key] = s[key];
      }
    });
    return style;
  };

  // Section 1: Hero
  const hero = {
    breadcrumbHome: "Accueil",
    breadcrumbDestinations: "",
    breadcrumbText: "Créer mon voyage",
    image: "/kerala-opt-1600.webp",
    imageAlt: "Palmiers et canaux des backwaters du Kerala",
    eyebrow: "VOTRE VOYAGE COMMENCE PAR UN ÉCHANGE",
    title: "Et si l’Inde devenait\nvotre histoire ?",
    desc: "Une idée précise ou une simple envie d’Inde : parlons de ce qui vous appelle. Notre équipe vous accompagne en français, depuis la France et depuis l’Inde.",
    caption: "LE DÉBUT D’UNE HISTOIRE",
    ...heroData
  };

  // Section 2: Contacts
  const contacts = {
    india_initial: "VS",
    india_image: "",
    india_eyebrow: "EN INDE · BIKANER, RAJASTHAN",
    india_name: "Vishnu Swami",
    india_desc: "Votre parcours, les rencontres et le regard du terrain.",
    india_phone: "+91 93514 21959",
    india_phoneLink: "https://wa.me/919351421959",
    india_email: "bonjour@indeoravoyages.com",
    india_linkText: "Écrire sur WhatsApp →",
    india_linkUrl: "https://wa.me/919351421959",
    france_initial: "X",
    france_image: "",
    france_eyebrow: "EN FRANCE · RELATION VOYAGEURS",
    france_name: "Xavier",
    france_desc: "Un échange en français pour préparer votre voyage.",
    france_phone: "+33 7 54 37 66 40",
    france_phoneLink: "https://wa.me/33754376640",
    france_email: "xavier@indeoravoyages.com",
    france_linkText: "",
    france_linkUrl: "",
    ...contactsData
  };

  // Section 3: Enquiry
  const enquiry = {
    asideTitle: "Parlons de votre projet de voyage.",
    asideDesc1: "Vous n’avez pas besoin d’avoir tout décidé. Une période, quelques lieux ou une façon de voyager suffisent pour commencer.",
    asideDesc2: "Vishnu et l’équipe Indeora vous accompagnent en français pour construire la suite.",
    asideLinkText: "ÉCRIRE DIRECTEMENT",
    asideLinkUrl: "mailto:bonjour@indeoravoyages.com",
    eyebrow: "VOTRE PROJET, EN QUELQUES MOTS",
    title: "Dessinons le début.",
    desc: "Ce formulaire prépare un e-mail pour l’interlocuteur choisi. Vous le relisez dans votre messagerie avant de l’envoyer.",
    nameLabel: "Votre nom",
    emailLabel: "Votre adresse e-mail",
    phoneLabel: "Votre téléphone",
    phonePlaceholder: "Facultatif · avec indicatif du pays",
    contactLabel: "Votre interlocuteur",
    contactOptions: "Vishnu · Inde\nXavier · France\nJe souhaite vos conseils",
    destinationLabel: "La région qui vous attire",
    destinationOptions: "Je souhaite vos conseils\nRajasthan / Inde du Nord\nTamil Nadu / Kerala / Inde du Sud\nHimalaya & Ladakh\nGange & spiritualité\nYoga & Ayurveda",
    travelersLabel: "Nombre de voyageurs",
    travelersDefault: "2",
    datesLabel: "Dates ou période envisagées",
    datesPlaceholder: "Par exemple : février, deux semaines",
    budgetLabel: "Budget indicatif par personne",
    budgetPlaceholder: "Facultatif · hors vols internationaux",
    wishesLabel: "Vos envies",
    wishesPlaceholder: "Ce que vous aimez, les lieux dont vous rêvez, votre rythme…",
    buttonText: "PRÉPARER MON MESSAGE",
    note: "Le message s’ouvrira dans votre messagerie. Il sera envoyé uniquement lorsque vous choisirez de l’envoyer.",
    indiaRecipient: "bonjour@indeoravoyages.com",
    franceRecipient: "xavier@indeoravoyages.com",
    step1Title: "Vous partagez vos envies.",
    step1Desc: "Dates, lieux, rythme, budget : quelques repères suffisent pour commencer.",
    step2Title: "Nous imaginons le parcours.",
    step2Desc: "Un itinéraire cohérent, discuté avec vous et ajusté à vos préférences.",
    step3Title: "Nous précisons les détails.",
    step3Desc: "Hébergements, accompagnement et prestations figurent dans votre proposition.",
    ...enquiryData
  };

  // Section 4: Why
  const why = {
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
    box4_desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
    ...whyData
  };

  const contactOpts = typeof enquiry.contactOptions === 'string'
    ? enquiry.contactOptions.split('\n').filter(Boolean)
    : ["Vishnu · Inde", "Xavier · France", "Je souhaite vos conseils"];

  const destinationOpts = typeof enquiry.destinationOptions === 'string'
    ? enquiry.destinationOptions.split('\n').filter(Boolean)
    : [
        "Je souhaite vos conseils",
        "Rajasthan / Inde du Nord",
        "Tamil Nadu / Kerala / Inde du Sud",
        "Himalaya & Ladakh",
        "Gange & spiritualité",
        "Yoga & Ayurveda"
      ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Veuillez renseigner votre nom.';
    if (!formData.email.trim()) {
      errors.email = 'Veuillez renseigner votre adresse e-mail.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Veuillez saisir une adresse e-mail valide.';
    }
    if (!formData.phone.trim()) errors.phone = 'Veuillez renseigner votre numéro de téléphone.';
    if (!formData.travelers.trim()) errors.travelers = 'Veuillez indiquer le nombre de voyageurs.';
    if (!formData.dates.trim()) errors.dates = 'Veuillez indiquer les dates ou la période envisagée.';
    if (!formData.budget.trim()) errors.budget = 'Veuillez indiquer votre budget indicatif par personne.';
    if (!formData.wishes.trim()) errors.wishes = 'Veuillez préciser vos envies de voyage.';
    return errors;
  };

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    const contactPerson = formData.contact || (activeFormFields.find(f => f.id === 'contact')?.options?.[0] || contactOpts[0]);
    const greeting = contactPerson.includes('Xavier') ? 'Xavier' : 'Vishnu';

    let messageDetails = '';
    activeFormFields.forEach(f => {
      const val = (formData[f.id] || '').toString().trim();
      if (f.id !== 'wishes') {
        messageDetails += `${f.label} : ${val}\n`;
      }
    });
    const wishesVal = (formData.wishes || '').toString().trim();
    if (wishesVal) {
      messageDetails += `\nMes envies :\n${wishesVal}`;
    }

    const message = `Bonjour ${greeting},\n\nJe souhaite imaginer un voyage en Inde.\n\n${messageDetails}`;

    const recipientEmail = contactPerson.includes('Xavier')
      ? 'xavier@indeoravoyages.com'
      : 'bonjour@indeoravoyages.com';

    const subject = encodeURIComponent(`Projet de voyage en Inde - ${formData.name.trim()}`);
    const body = encodeURIComponent(message);
    const mailtoUrl = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;

    setPreparedMessage(message);
    setIsSubmitted(true);
    setShowFallback(true);
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});

    const contactPerson = formData.contact || (activeFormFields.find(f => f.id === 'contact')?.options?.[0] || contactOpts[0]);
    const greeting = contactPerson.includes('Xavier') ? 'Xavier' : 'Vishnu';

    let messageDetails = '';
    activeFormFields.forEach(f => {
      const val = (formData[f.id] || '').toString().trim();
      if (f.id !== 'wishes') {
        messageDetails += `${f.label} : ${val}\n`;
      }
    });
    const wishesVal = (formData.wishes || '').toString().trim();
    if (wishesVal) {
      messageDetails += `\nMes envies :\n${wishesVal}`;
    }

    const message = `Bonjour ${greeting},\n\nJe souhaite imaginer un voyage en Inde.\n\n${messageDetails}`;

    const recipientEmail = contactPerson.includes('Xavier')
      ? 'xavier@indeoravoyages.com'
      : 'bonjour@indeoravoyages.com';

    const subject = encodeURIComponent(`Projet de voyage en Inde - ${formData.name.trim()}`);
    const body = encodeURIComponent(message);

    setPreparedMessage(message);
    setIsSubmitted(true);
    setShowFallback(true);

    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopyStatus('Message copié.');
    } catch (e) {
      setCopyStatus('Sélectionnez et copiez le message manuellement.');
    }
  };

  const renderTitle = (text) => {
    if (!text) return null;
    const parts = text.split('\n');
    return parts.map((part, idx) => (
      <span key={idx}>
        {idx > 0 && <br />}
        {part.includes('<em>') ? (
          <span dangerouslySetInnerHTML={{ __html: part }} />
        ) : (
          idx === 1 ? (
            <em style={{ color: 'inherit', ...getStyleObj(heroTheme?.titleEm) }}>{part}</em>
          ) : (
            part
          )
        )}
      </span>
    ));
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Aller au contenu
      </a>

      <main id="main-content">
        {/* 1. Hero Section */}
        <section className="page-hero" style={getStyleObj(heroTheme?.section)}>
          <nav className="hero-breadcrumbs" aria-label="Fil d’Ariane" style={getStyleObj(heroTheme?.breadcrumbs)}>
            <a href="/" style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : getStyleObj(heroTheme?.breadcrumbLink)}>{hero.breadcrumbHome || 'Accueil'}</a>
            {hero.breadcrumbDestinations && (
              <>
                <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>/</span>
                <a href="/inspirations" style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : getStyleObj(heroTheme?.breadcrumbLink)}>{hero.breadcrumbDestinations}</a>
              </>
            )}
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>/</span>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : getStyleObj(heroTheme?.breadcrumbCurrent)}>{hero.breadcrumbText || 'Créer mon voyage'}</span>
          </nav>

          <img
            src={hero.image || '/kerala-opt-1600.webp'}
            alt={hero.imageAlt || 'Palmiers et canaux des backwaters du Kerala'}
            width="4032"
            height="2688"
            decoding="async"
            fetchPriority="high"
            srcSet={`${hero.image || '/kerala-opt-1600.webp'} 1600w`}
            sizes="100vw"
            style={getStyleObj(heroTheme?.image)}
          />

          <div className="hero-page-copy" style={getStyleObj(heroTheme?.content)}>
            <p className="eyebrow" style={getStyleObj(heroTheme?.eyebrow)}>
              {hero.eyebrow}
            </p>

            <h1 style={getStyleObj(heroTheme?.title)}>
              {renderTitle(hero.title)}
            </h1>

            <p style={getStyleObj(heroTheme?.desc)}>
              {hero.desc}
            </p>
          </div>

          <figcaption className="page-hero-caption" style={getStyleObj(heroTheme?.caption)}>
            {hero.caption || 'LE DÉBUT D’UNE HISTOIRE'}
          </figcaption>
        </section>

        {/* 2. Direct Contacts */}
        <section
          className="direct-contacts section"
          aria-label="Vos interlocuteurs"
          id="lecture-1"
          style={getStyleObj(contactsTheme?.section)}
        >
          <article style={getStyleObj(contactsTheme?.article)}>
            <div className="contact-initial" aria-hidden="true" style={{ overflow: 'hidden', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...getStyleObj(contactsTheme?.initial) }}>
              {contacts.india_image ? (
                <img
                  src={contacts.india_image}
                  alt={contacts.india_name || 'Vishnu Swami'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                contacts.india_initial || 'VS'
              )}
            </div>

            <div>
              <p className="eyebrow" style={getStyleObj(contactsTheme?.eyebrow)}>
                {contacts.india_eyebrow}
              </p>

              <h2 style={getStyleObj(contactsTheme?.title)}>{contacts.india_name}</h2>

              <p style={getStyleObj(contactsTheme?.desc)}>
                {contacts.india_desc}
              </p>

              <a
                className="contact-number"
                href={contacts.india_phoneLink || `https://wa.me/${contacts.india_phone?.replace(/[^0-9]/g, '')}`}
                style={getStyleObj(contactsTheme?.phone)}
              >
                {contacts.india_phone}
              </a>

              <a href={`mailto:${contacts.india_email}`} style={getStyleObj(contactsTheme?.email)}>
                {contacts.india_email}
              </a>

              {contacts.india_linkText && (
                <a
                  className="text-link"
                  href={contacts.india_linkUrl || contacts.india_phoneLink || '#'}
                  target="_blank"
                  rel="noopener"
                  style={getStyleObj(contactsTheme?.link)}
                >
                  {contacts.india_linkText}
                </a>
              )}
            </div>
          </article>

          <article style={getStyleObj(contactsTheme?.article)}>
            <div className="contact-initial" aria-hidden="true" style={{ overflow: 'hidden', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...getStyleObj(contactsTheme?.initial) }}>
              {contacts.france_image ? (
                <img
                  src={contacts.france_image}
                  alt={contacts.france_name || 'Xavier'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                contacts.france_initial || 'X'
              )}
            </div>

            <div>
              <p className="eyebrow" style={getStyleObj(contactsTheme?.eyebrow)}>
                {contacts.france_eyebrow}
              </p>

              <h2 style={getStyleObj(contactsTheme?.title)}>{contacts.france_name}</h2>

              <p style={getStyleObj(contactsTheme?.desc)}>
                {contacts.france_desc}
              </p>

              <a
                className="contact-number"
                href={contacts.france_phoneLink || `https://wa.me/${contacts.france_phone?.replace(/[^0-9]/g, '')}`}
                style={getStyleObj(contactsTheme?.phone)}
              >
                {contacts.france_phone}
              </a>

              <a href={`mailto:${contacts.france_email}`} style={getStyleObj(contactsTheme?.email)}>
                {contacts.france_email}
              </a>

              {contacts.france_linkText && (
                <a
                  className="text-link"
                  href={contacts.france_linkUrl || contacts.france_phoneLink || '#'}
                  target="_blank"
                  rel="noopener"
                  style={getStyleObj(contactsTheme?.link)}
                >
                  {contacts.france_linkText}
                </a>
              )}
            </div>
          </article>
        </section>

        {/* 3. Enquiry Layout */}
        <section className="enquiry-layout section" id="lecture-2" style={getStyleObj(enquiryTheme?.section)}>
          <aside style={getStyleObj(enquiryTheme?.aside)}>
            <h2 style={getStyleObj(enquiryTheme?.title)}>{enquiry.asideTitle}</h2>

            <p style={getStyleObj(enquiryTheme?.desc)}>
              {enquiry.asideDesc1}
            </p>

            <p style={getStyleObj(enquiryTheme?.desc)}>
              {enquiry.asideDesc2}
            </p>

            <a
              className="text-link"
              href={enquiry.asideLinkUrl || 'mailto:bonjour@indeoravoyages.com'}
            >
              {enquiry.asideLinkText || 'ÉCRIRE DIRECTEMENT'}
            </a>

            <ol className="contact-steps" style={getStyleObj(enquiryTheme?.steps)}>
              <li>
                <span>01</span>
                <div>
                  <h3>{enquiry.step1Title}</h3>
                  <p>{enquiry.step1Desc}</p>
                </div>
              </li>

              <li>
                <span>02</span>
                <div>
                  <h3>{enquiry.step2Title}</h3>
                  <p>{enquiry.step2Desc}</p>
                </div>
              </li>

              <li>
                <span>03</span>
                <div>
                  <h3>{enquiry.step3Title}</h3>
                  <p>{enquiry.step3Desc}</p>
                </div>
              </li>
            </ol>
          </aside>

          <form id="enquiry-form" onSubmit={handleSubmit} noValidate style={getStyleObj(enquiryTheme?.form)}>
            <div className="form-heading">
              <p className="eyebrow">
                {enquiry.eyebrow}
              </p>

              <h2 style={getStyleObj(enquiryTheme?.formTitle)}>{enquiry.title}</h2>

              <p>
                {enquiry.desc}
              </p>

              {submitAttempted && Object.keys(formErrors).length > 0 && (
                <div style={{
                  backgroundColor: '#fef2f2',
                  border: '1px solid #f87171',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  color: '#b91c1c',
                  fontSize: '14px',
                  marginTop: '16px',
                  lineHeight: '1.5'
                }}>
                  Veuillez remplir tous les champs obligatoires avant d’envoyer le formulaire.
                </div>
              )}
            </div>

            {/* Dynamic Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
              {activeFormFields.map((field) => {
                const isFullWidth = field.type === 'textarea';
                const optionsList = Array.isArray(field.options)
                  ? field.options
                  : (typeof field.options === 'string' ? field.options.split('\n').filter(Boolean) : []);

                return (
                  <div
                    key={field.id}
                    className={isFullWidth ? "md:col-span-2" : "col-span-1"}
                  >
                    <label style={getStyleObj(enquiryTheme?.label)} className="block w-full">
                      <span className="block mb-1.5 font-medium">
                        {field.label} {field.required && <span style={{ color: '#dc2626' }}>*</span>}
                      </span>

                      {field.type === 'textarea' ? (
                        <textarea
                          name={field.id}
                          rows={4}
                          value={formData[field.id] ?? ''}
                          onChange={handleInputChange}
                          placeholder={field.placeholder || ''}
                          style={{
                            ...getStyleObj(enquiryTheme?.textarea),
                            borderColor: formErrors[field.id] ? '#dc2626' : undefined,
                            width: '100%'
                          }}
                        />
                      ) : field.type === 'select' ? (
                        <select
                          name={field.id}
                          value={formData[field.id] ?? (optionsList[0] || '')}
                          onChange={handleInputChange}
                          style={{
                            ...getStyleObj(enquiryTheme?.select),
                            borderColor: formErrors[field.id] ? '#dc2626' : undefined,
                            width: '100%'
                          }}
                        >
                          {optionsList.map((opt, oIdx) => (
                            <option key={oIdx} value={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          name={field.id}
                          type={field.type || 'text'}
                          value={formData[field.id] ?? ''}
                          onChange={handleInputChange}
                          placeholder={field.placeholder || ''}
                          autoComplete={field.id === 'name' ? 'name' : field.id === 'email' ? 'email' : field.id === 'phone' ? 'tel' : undefined}
                          style={{
                            ...getStyleObj(enquiryTheme?.input),
                            borderColor: formErrors[field.id] ? '#dc2626' : undefined,
                            width: '100%'
                          }}
                        />
                      )}

                      {formErrors[field.id] && (
                        <span style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                          {formErrors[field.id]}
                        </span>
                      )}
                    </label>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Form Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginTop: '8px' }}>
              {activeFormButtons.map((btn) => {
                const btnStyle = {
                  ...getStyleObj(enquiryTheme?.button),
                  cursor: 'pointer',
                  ...(btn.bgColor ? { backgroundColor: btn.bgColor, borderColor: btn.bgColor } : {}),
                  ...(btn.textColor ? { color: btn.textColor } : {})
                };

                if (btn.action === 'prepare') {
                  return (
                    <button
                      key={btn.id}
                      type="submit"
                      className="button gold"
                      style={btnStyle}
                    >
                      {btn.label || 'PRÉPARER MON MESSAGE'}
                    </button>
                  );
                }

                if (btn.action === 'send_email') {
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={handleSendEmail}
                      className="button gold"
                      style={btnStyle}
                    >
                      {btn.label || 'SEND EMAIL'}
                    </button>
                  );
                }

                if (btn.action === 'link') {
                  return (
                    <a
                      key={btn.id}
                      href={btn.linkUrl || '#'}
                      target={btn.linkUrl?.startsWith('http') ? '_blank' : undefined}
                      rel={btn.linkUrl?.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="button gold"
                      style={{
                        ...btnStyle,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textDecoration: 'none'
                      }}
                    >
                      {btn.label || 'LIEN'}
                    </a>
                  );
                }

                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={handleSendEmail}
                    className="button gold"
                    style={btnStyle}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            {isSubmitted && (
              <div style={{
                backgroundColor: '#f0fdf4',
                border: '1px solid #597262ff',
                borderRadius: '8px',
                padding: '16px 20px',
                color: '#166534',
                marginTop: '16px'
              }}>
                <div style={{ fontWeight: '600', fontSize: '16px', marginBottom: '4px' }}>
                  ✓ Votre demande a été préparée avec succès !
                </div>
                <div style={{ fontSize: '14px', color: '#15803d', lineHeight: '1.5' }}>
                  Notre équipe ({formData.contact || contactOpts[0]}) a bien pris note de votre projet et vous répondra dans les plus brefs délais.
                </div>
              </div>
            )}

            <div id="email-fallback" hidden={!showFallback} style={{ marginTop: '20px' }}>
              <p style={{ fontWeight: '500', marginBottom: '8px' }}>
                Récapitulatif de votre message (pour vos archives ou envoi direct) :
              </p>

              <textarea
                id="prepared-message"
                rows={8}
                readOnly
                value={preparedMessage}
                aria-label="Message préparé"
              />

              <button
                className="text-link"
                id="copy-message"
                type="button"
                onClick={handleCopy}
                style={{ marginTop: '8px', display: 'inline-block' }}
              >
                COPIER LE MESSAGE
              </button>

              {copyStatus && <span id="copy-status" role="status" style={{ marginLeft: '12px', color: '#166534', fontWeight: '500' }}>{copyStatus}</span>}
            </div>
          </form>
        </section>

        {/* 4. Why Indeora */}
        <section
          className="why-indeora section"
          aria-label="Pourquoi voyager avec Indeora"
          style={getStyleObj(whyTheme?.section)}
        >
          <div className="why-heading" style={getStyleObj(whyTheme?.heading)}>
            <div>
              <p className="eyebrow" style={getStyleObj(whyTheme?.eyebrow)}>{why.eyebrow || 'L’ATTENTION INDEORA'}</p>

              <h2 style={getStyleObj(whyTheme?.title)}>
                {why.title_start || 'Pourquoi voyager '}
                <em style={getStyleObj(whyTheme?.titleEm)}>{why.title_em || 'avec Indeora ?'}</em>
              </h2>
            </div>

            <a className="text-link" href={why.linkUrl || '/a-propos'} style={getStyleObj(whyTheme?.link)}>
              {why.linkText || 'Rencontrer notre équipe →'}
            </a>
          </div>

          <div className="why-grid" style={getStyleObj(whyTheme?.grid)}>
            <article style={getStyleObj(whyTheme?.article)}>
              <span
                className="why-illustration why-illustration-1"
                aria-hidden="true"
                style={getStyleObj(whyTheme?.illustration)}
              />

              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box1_title || 'Experts locaux'}</h3>

              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {why.box1_desc}
              </p>
            </article>

            <article style={getStyleObj(whyTheme?.article)}>
              <span
                className="why-illustration why-illustration-2"
                aria-hidden="true"
                style={getStyleObj(whyTheme?.illustration)}
              />

              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box2_title || 'Voyages sur mesure'}</h3>

              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {why.box2_desc}
              </p>
            </article>

            <article style={getStyleObj(whyTheme?.article)}>
              <span
                className="why-illustration why-illustration-3"
                aria-hidden="true"
                style={getStyleObj(whyTheme?.illustration)}
              />

              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box3_title || 'Guides privés'}</h3>

              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {why.box3_desc}
              </p>
            </article>

            <article style={getStyleObj(whyTheme?.article)}>
              <span
                className="why-illustration why-illustration-4"
                aria-hidden="true"
                style={getStyleObj(whyTheme?.illustration)}
              />

              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box4_title || 'Assistance voyage 24h/24 et 7j/7'}</h3>

              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {why.box4_desc}
              </p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}