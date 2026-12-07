import FooterModel from '../backend/models/Footer.js';

export default async function Footer() {
  let footerData = null;
  try {
    footerData = await FooterModel.getAllFooterData();
  } catch (err) {
    // Graceful fallback to default values
  }

  const main = footerData?.main || {
    title: "Votre passage vers l’Inde",
    description: "Voyages sur mesure en Inde,\nimaginés par une équipe locale\nfrancophone.",
    logo: "/indeora-logo.png",
    logo_alt: "Indeora Voyages · Voyage autrement",
    logo_link: "/",
    socials: [
      {
        name: "Facebook",
        icon: "/brand-facebook.svg",
        url: "https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629",
        aria_label: "Indeora Voyages sur Facebook"
      },
      {
        name: "Instagram",
        icon: "/brand-instagram.svg",
        url: "https://www.instagram.com/indeoravoyages/",
        aria_label: "Indeora Voyages sur Instagram"
      }
    ]
  };

  const explore = footerData?.explore || {
    title: "Explorer",
    links: [
      { label: "Nos destinations", url: "/destinations" },
      { label: "La collection", url: "/voyages" },
      { label: "Inspirations & festivals", url: "/inspirations" },
      { label: "Voyage sur mesure", url: "/voyage-sur-mesure" },
      { label: "Yoga & Ayurveda", url: "/yoga-ayurveda" },
      { label: "L’esprit Indeora", url: "/esprit-indeora" }
    ]
  };

  const prepare = footerData?.prepare || {
    title: "Préparer votre voyage",
    links: [
      { label: "Qui sommes-nous ?", url: "/a-propos" },
      { label: "Notre façon de voyager", url: "/experiences" },
      { label: "Conseils pratiques", url: "/conseils-pratiques" },
      { label: "Conditions de voyage", url: "/conditions-de-voyage" },
      { label: "Questions fréquentes", url: "/faq" },
      { label: "Toutes les pages", url: "/plan-du-site" }
    ]
  };

  const contact = footerData?.contact || {
    title: "Parlons de votre projet",
    country_label: "France & Inde",
    subtext: "Des échanges en français,\nune équipe sur le terrain.",
    action_text: "ÉCRIRE À NOTRE ÉQUIPE",
    action_url: "mailto:bonjour@indeoravoyages.com",
    main_email: "bonjour@indeoravoyages.com",
    contacts: [
      {
        name: "Vishnu · Inde",
        phone: "+91 93514 21959",
        url: "https://wa.me/919351421959"
      },
      {
        name: "Xavier · France",
        phone: "+33 7 54 37 66 40",
        url: "https://wa.me/33754376640"
      }
    ],
    secondary_email: "xavier@indeoravoyages.com"
  };

  const badges = footerData?.badges || {
    items: [
      { image: "/logo-tids.png", alt: "IATA TIDS", link: "" },
      { image: "/logo-msme.png", alt: "MSME", link: "" },
      { image: "/logo-startup.png", alt: "Startup India", link: "" }
    ],
    back_to_top_text: "Retour en haut"
  };

  const bottom = footerData?.bottom || {
    copyright: "© 2026 Indeora Voyages Private Limited · Tous droits réservés",
    domain_name: "indeoravoyages.com",
    domain_url: "https://www.indeoravoyages.com",
    language: "FR · Français",
    links: [
      { label: "Plan du site", url: "/plan-du-site", is_button: false },
      { label: "Conditions de vente", url: "/conditions-de-voyage", is_button: false },
      { label: "Cookies", url: "/cookies", is_button: false },
      { label: "Mentions légales & CGU", url: "/mentions-legales-cgu", is_button: false },
      { label: "Préférences cookies", url: "", is_button: true }
    ],
    credits_title: "Crédits photographiques",
    credits_paragraphs: [
      "Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être.",
      "Photographies additionnelles recadrées : Ladakh, Siddharthguj, CC BY 3.0 ; Varanasi, neverbutterfly, CC BY 2.0 ; Holi, Imghosh anjan, CC BY-SA 4.0.",
      "Visuels de référence extraits de la capture et de l'enregistrement fournis. Taj Mahal : Rangan Datta Wiki, CC BY-SA 4.0. Jaipur : Chainwit., CC BY-SA 4.0. Kerala : Vyacheslav Argenberg, CC BY 4.0. Cadrages adaptés."
    ]
  };

  const theme = footerData?.theme;
  const sectionStyles = theme?.section || {};
  const headingsStyles = theme?.headings || {};
  const textStyles = theme?.text || {};
  const linksStyles = theme?.links || {};
  const recognitionStyles = theme?.recognition || {};
  const bottomRowStyles = theme?.bottomRow || {};

  const footerInlineStyles = {
    backgroundColor: sectionStyles.backgroundColor || theme?.background_color || '#303637',
    color: sectionStyles.color || theme?.text_color || '#d1cec7',
    padding: sectionStyles.padding || theme?.padding || undefined,
    fontSize: sectionStyles.fontSize || theme?.font_size || undefined,
    margin: sectionStyles.margin || undefined,
    border: sectionStyles.border || undefined,
    borderRadius: sectionStyles.borderRadius || undefined,
    width: sectionStyles.width || undefined
  };

  return (
    <footer className="refined-footer" style={footerInlineStyles}>
      <div className="footer-columns">
        {/* Column 1: Story / Brand */}
        <div className="footer-story">
          <span className="footer-rule"></span>
          <h2 style={{
            color: headingsStyles.color || theme?.heading_color || '#e8c99b',
            fontSize: headingsStyles.fontSize || undefined,
            fontFamily: headingsStyles.fontFamily || undefined,
            lineHeight: headingsStyles.lineHeight || undefined,
            margin: headingsStyles.margin || undefined
          }}>
            {main.title || "Votre passage vers l’Inde"}
          </h2>
          <p style={{
            whiteSpace: 'pre-line',
            color: textStyles.color || undefined,
            fontSize: textStyles.fontSize || undefined,
            lineHeight: textStyles.lineHeight || undefined
          }}>
            {main.description}
          </p>
          <a className="footer-brand" href={main.logo_link || "/"}>
            <img
              src={main.logo || "/indeora-logo.png"}
              alt={main.logo_alt || "Indeora Voyages · Voyage autrement"}
              width="6276"
              height="2779"
              decoding="async"
            />
          </a>
          {main.socials && main.socials.length > 0 && (
            <nav className="footer-social" aria-label="Réseaux sociaux">
              {main.socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.aria_label || social.name}
                >
                  <img src={social.icon} alt={social.name} width="24" height="24" loading="lazy" />
                </a>
              ))}
            </nav>
          )}
        </div>

        {/* Column 2: Explorer */}
        <nav aria-label="Voyages et destinations">
          <h3 style={{
            color: headingsStyles.color || theme?.heading_color || '#e8c99b',
            fontSize: headingsStyles.fontSize || undefined,
            fontFamily: headingsStyles.fontFamily || undefined,
            margin: headingsStyles.margin || undefined
          }}>
            {explore.title || "Explorer"}
          </h3>
          {explore.links && explore.links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              style={{
                color: linksStyles.color || undefined,
                fontSize: linksStyles.fontSize || undefined
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Column 3: Préparer votre voyage */}
        <nav aria-label="Agence et préparation">
          <h3 style={{
            color: headingsStyles.color || theme?.heading_color || '#e8c99b',
            fontSize: headingsStyles.fontSize || undefined,
            fontFamily: headingsStyles.fontFamily || undefined,
            margin: headingsStyles.margin || undefined
          }}>
            {prepare.title || "Préparer votre voyage"}
          </h3>
          {prepare.links && prepare.links.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              style={{
                color: linksStyles.color || undefined,
                fontSize: linksStyles.fontSize || undefined
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Column 4: Contact & Parlons de votre projet */}
        <div className="footer-contact">
          <h3 style={{
            color: headingsStyles.color || theme?.heading_color || '#e8c99b',
            fontSize: headingsStyles.fontSize || undefined,
            fontFamily: headingsStyles.fontFamily || undefined,
            margin: headingsStyles.margin || undefined
          }}>
            {contact.title || "Parlons de votre projet"}
          </h3>
          <p style={{
            color: textStyles.color || undefined,
            fontSize: textStyles.fontSize || undefined
          }}>
            {contact.country_label && (
              <>
                {contact.country_label}
                <br />
              </>
            )}
            <span style={{ whiteSpace: 'pre-line' }}>{contact.subtext}</span>
          </p>
          {contact.action_text && (
            <a className="text-link" href={contact.action_url || `mailto:${contact.main_email}`}>
              {contact.action_text}
            </a>
          )}
          {contact.main_email && (
            <a className="footer-email" href={`mailto:${contact.main_email}`}>
              {contact.main_email}
            </a>
          )}
          <div className="footer-phones">
            {contact.contacts && contact.contacts.map((c, idx) => (
              <a key={idx} href={c.url || `https://wa.me/${c.phone?.replace(/[^0-9]/g, '')}`}>
                {c.name}
                <br />
                <strong>{c.phone}</strong>
              </a>
            ))}
            {contact.secondary_email && (
              <a href={`mailto:${contact.secondary_email}`}>
                {contact.secondary_email}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Recognition Badges Row */}
      <div
        className="recognition-row"
        aria-label="Organismes et programmes"
        style={{
          padding: recognitionStyles.padding || undefined,
          gap: recognitionStyles.gap || undefined
        }}
      >
        <div className="recognition-logos">
          {badges.items && badges.items.map((badge, idx) => (
            badge.link ? (
              <a key={idx} href={badge.link} target="_blank" rel="noopener noreferrer">
                <img src={badge.image} alt={badge.alt} loading="lazy" width="180" height="180" decoding="async" />
              </a>
            ) : (
              <img key={idx} src={badge.image} alt={badge.alt} loading="lazy" width="180" height="180" decoding="async" />
            )
          ))}
        </div>
        <a className="recognition-back-top" href="#page-top">
          {badges.back_to_top_text || "Retour en haut"}
        </a>
      </div>

      {/* Footer Bottom Row */}
      <div
        className="footer-bottom"
        style={{
          padding: bottomRowStyles.padding || undefined,
          fontSize: bottomRowStyles.fontSize || undefined
        }}
      >
        <div className="footer-meta">
          <p>{bottom.copyright}</p>
          <a href={bottom.domain_url || "https://www.indeoravoyages.com"} target="_blank" rel="noopener noreferrer">
            {bottom.domain_name || "indeoravoyages.com"}
          </a>
          <span>{bottom.language || "FR · Français"}</span>
        </div>
        <nav className="footer-legal-nav" aria-label="Informations et liens légaux">
          {bottom.links && bottom.links.map((link, idx) => (
            link.is_button ? (
              <button key={idx} type="button" className="cookie-settings-link">
                {link.label}
              </button>
            ) : (
              <a key={idx} href={link.url}>
                {link.label}
              </a>
            )
          ))}
        </nav>
      </div>

      {/* Photography Credits */}
      {bottom.credits_title && (
        <details className="credits">
          <summary>{bottom.credits_title}</summary>
          {bottom.credits_paragraphs && bottom.credits_paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </details>
      )}
    </footer>
  );
}
