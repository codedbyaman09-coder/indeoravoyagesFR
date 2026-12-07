export default function Page({
  pageSettings = {},
  heroData = null,
  heroTheme: heroThemeProp = null,
  postageData = null,
  postageTheme: postageThemeProp = null,
  navLinks: navLinksProp = null,
  navTheme: navThemeProp = null,
  chaptersData = null,
  chaptersTheme: chaptersThemeProp = null,
  nextData = null,
  nextTheme: nextThemeProp = null,
  whyData = null,
  whyTheme: whyThemeProp = null
}) {
  const getStyleObj = (s) => {
    if (!s) return undefined;
    const style = {};
    let hasProp = false;
    Object.keys(s).forEach((key) => {
      if (s[key] !== undefined && s[key] !== null && s[key] !== '') {
        style[key] = s[key];
        hasProp = true;
      }
    });
    return hasProp ? style : undefined;
  };

  const hero = heroData || pageSettings['page_conseils_pratiques_hero'] || {
    breadcrumbHome: "Accueil",
    breadcrumbDestinations: "Guide pratique",
    breadcrumbText: "Conseils pratiques pour votre voyage en Inde",
    image: "/detail-rhythm.jpg",
    imageAlt: "Les bons repères.  L’esprit libre. ",
    eyebrow: "GUIDE PRATIQUE · VOYAGER EN INDE",
    title: "Les bons repères.\nL’esprit libre.",
    desc: "Visa, argent, communications et habitudes locales : des réponses concrètes pour préparer votre voyage, sans en perdre le plaisir."
  };

  const heroTheme = heroThemeProp || pageSettings['page_conseils_pratiques_theme_hero'] || null;

  const postage = postageData || pageSettings['page_conseils_pratiques_postage'] || {
    eyebrow: "VOYAGER AUTREMENT",
    title: "L’Inde commence là où les itinéraires s’arrêtent.",
    desc: "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."
  };

  const postageTheme = postageThemeProp || pageSettings['page_conseils_pratiques_theme_postage'] || null;


  const navLinks = navLinksProp || pageSettings['page_conseils_pratiques_nav'] || [
    { label: "Avant de partir", url: "#documents" },
    { label: "Les premiers pas", url: "#arrivee" },
    { label: "Au quotidien", url: "#argent" },
    { label: "Rester en lien", url: "#communications" },
    { label: "À la rencontre des saveurs", url: "#table" },
    { label: "Les gestes qui ouvrent les portes", url: "#culture" },
    { label: "Bagages & confort", url: "#chapitre-7" },
    { label: "Rythme & distances", url: "#chapitre-8" },
    { label: "Avant & pendant le séjour", url: "#chapitre-9" }
  ];

  const navTheme = navThemeProp || pageSettings['page_conseils_pratiques_theme_nav'] || null;

  const chapters = chaptersData || pageSettings['page_conseils_pratiques_chapters'] || [

    {
      id: "documents",
      number: "01",
      eyebrow: "Avant de partir",
      title: "Visa, passeport & documents",
      items: [
        {
          question: "Vos formalités",
          answer: "Consultez le portail officiel indianvisaonline.gov.in pour les conditions de visa correspondant à votre nationalité, votre passeport et la durée envisagée. L’obtention du visa et la validité des documents relèvent du voyageur."
        },
        {
          question: "Le dossier à garder avec vous",
          answer: "Conservez les coordonnées de notre équipe, le programme confirmé, vos réservations et les informations de votre assurance. Une copie accessible de vos documents peut faciliter les démarches en cas de besoin."
        },
        {
          question: "Votre assurance",
          answer: "Vérifiez ce que couvre votre contrat : assistance, hospitalisation, rapatriement et activités prévues. Les questions de santé et les besoins personnels se préparent avec des professionnels qualifiés."
        }
      ]
    },
    {
      id: "arrivee",
      number: "02",
      eyebrow: "Les premiers pas",
      title: "Retrouver votre chauffeur",
      items: [
        {
          question: "Le transfert confirmé",
          answer: "Votre document de voyage précise l’arrivée, le transfert prévu et les coordonnées utiles. Communiquez-nous les informations du vol pour que l’organisation corresponde à votre arrivée."
        },
        {
          question: "Un changement de vol",
          answer: "Prévenez l’équipe dès que possible en cas de modification ou de retard. Les ajustements sont organisés selon la situation et les prestations réservées."
        },
        {
          question: "La première journée",
          answer: "Nous préférons une arrivée qui laisse le temps de s’installer. Les visites se répartissent selon l’horaire du vol, votre fatigue et le trajet jusqu’à l’hébergement."
        }
      ]
    },
    {
      id: "argent",
      number: "03",
      eyebrow: "Au quotidien",
      title: "Argent & budget",
      items: [
        {
          question: "Les dépenses sur place",
          answer: "La monnaie est la roupie indienne. Votre devis distingue les prestations incluses des dépenses personnelles, des repas non compris et des activités facultatives."
        },
        {
          question: "Espèces et cartes",
          answer: "Prévoyez plusieurs moyens de paiement et vérifiez avec votre banque les frais et les conditions d’utilisation à l’étranger. Les petites dépenses peuvent demander des espèces."
        },
        {
          question: "Pourboires",
          answer: "Ils sont laissés à votre appréciation. Nous pouvons vous donner des repères selon les prestations du séjour et le nombre de voyageurs ; ils ne remplacent pas un paiement prévu au programme."
        }
      ]
    },
    {
      id: "communications",
      number: "04",
      eyebrow: "Rester en lien",
      title: "SIM, eSIM & communications",
      items: [
        {
          question: "Avant le départ",
          answer: "Vérifiez que votre téléphone est compatible avec la solution envisagée et regardez les conditions de votre opérateur pour l’Inde. Une eSIM dépend du téléphone et du fournisseur."
        },
        {
          question: "Pendant le voyage",
          answer: "La qualité du réseau varie selon les régions et les hébergements. En montagne ou dans certaines zones rurales, il faut prévoir des périodes avec une connexion limitée."
        },
        {
          question: "Nos échanges",
          answer: "Conservez nos coordonnées et celles des transferts confirmés. Nous discutons avec vous du moyen de communication le plus pratique pour votre séjour."
        }
      ]
    },
    {
      id: "table",
      number: "05",
      eyebrow: "À la rencontre des saveurs",
      title: "Boire & manger",
      items: [
        {
          question: "Vos préférences",
          answer: "Indiquez-nous les allergies, restrictions et habitudes alimentaires au moment de la préparation. Nous transmettons ces informations et vérifions les possibilités auprès des prestataires."
        },
        {
          question: "La découverte culinaire",
          answer: "Le niveau d’épices et les traditions changent selon les régions. Nous pouvons associer un repas, un marché ou une activité culinaire au programme, lorsqu’ils sont confirmés."
        },
        {
          question: "Préparer les questions de santé",
          answer: "Pour les recommandations liées à votre situation, à l’eau, à l’alimentation ou aux médicaments, consultez un professionnel de santé avant le départ. Le voyage ne remplace pas un avis personnalisé."
        }
      ]
    },
    {
      id: "culture",
      number: "06",
      eyebrow: "Les gestes qui ouvrent les portes",
      title: "Langue & culture",
      items: [
        {
          question: "Quelques mots",
          answer: "Namaste peut ouvrir une conversation ; dhanyavaad signifie merci en hindi. Les langues varient selon les régions : l’attention et le sourire comptent autant que les mots."
        },
        {
          question: "Les lieux de pratique",
          answer: "Une tenue adaptée, les consignes concernant les chaussures et les conditions de photographie se vérifient sur place. Votre accompagnateur vous aide à comprendre les usages."
        },
        {
          question: "La photographie",
          answer: "Demandez l’accord des personnes avant de les photographier. Certaines scènes et certains lieux demandent de rester en retrait ; nous privilégions un regard respectueux."
        }
      ]
    },
    {
      id: "chapitre-7",
      number: "07",
      eyebrow: "PRÉPARER EN TOUTE SÉRÉNITÉ",
      title: "Bagages & confort",
      items: [
        {
          question: "Préparer une valise adaptée",
          answer: "Privilégiez des vêtements légers, une couche pour les matinées fraîches et une tenue couvrante pour les lieux de culte. La montagne demande une préparation différente : nous précisons les besoins selon le parcours."
        },
        {
          question: "Anticiper les trajets",
          answer: "Gardez les documents, les médicaments habituels et les objets essentiels avec vous. Pour les vols intérieurs, vérifiez la franchise du billet retenu avant de préparer vos bagages."
        }
      ]
    },
    {
      id: "chapitre-8",
      number: "08",
      eyebrow: "PRÉPARER EN TOUTE SÉRÉNITÉ",
      title: "Rythme, distances & journées libres",
      items: [
        {
          question: "Moins d’étapes, plus de présence",
          answer: "Les kilomètres ne racontent pas tout : circulation, pauses et accès aux sites influencent les journées. Nous cherchons un équilibre entre routes, visites et temps libre."
        },
        {
          question: "Adapter le séjour à chacun",
          answer: "Signalez dès la préparation les besoins de mobilité, les habitudes de sommeil ou les contraintes alimentaires. Nous discutons ensemble des adaptations possibles avant de confirmer les prestations."
        }
      ]
    },
    {
      id: "chapitre-9",
      number: "09",
      eyebrow: "PRÉPARER EN TOUTE SÉRÉNITÉ",
      title: "Avant le départ & pendant le séjour",
      items: [
        {
          question: "Relire votre proposition",
          answer: "Vérifiez les dates, les étapes, les noms, les prestations incluses et les rendez-vous d’arrivée. Conservez les confirmations et les coordonnées utiles hors ligne."
        },
        {
          question: "Poser les dernières questions",
          answer: "Un horaire, un transfert ou une visite vous semble peu clair ? Écrivez à l’équipe avant le départ. Pendant le séjour, utilisez les coordonnées communiquées dans votre dossier de voyage."
        }
      ]
    }
  ];

  const chaptersTheme = chaptersThemeProp || pageSettings['page_conseils_pratiques_theme_chapters'] || null;

  const nextSection = nextData || pageSettings['page_conseils_pratiques_next'] || {
    eyebrow: "LES SOURCES ET LA SUITE",
    title: "Les bonnes informations, ",
    title_em: "au bon moment.",
    links: [
      { label: "Le portail officiel e-Visa indien", url: "https://indianvisaonline.gov.in/evisa/", external: true },
      { label: "Choisir votre période", url: "/quand-partir-inde", external: false },
      { label: "Un premier voyage en Inde", url: "/premier-voyage-inde", external: false },
      { label: "Les questions fréquentes", url: "/faq", external: false },
      { label: "Parler de votre projet", url: "/creer-mon-voyage", external: false }
    ]
  };

  const nextTheme = nextThemeProp || pageSettings['page_conseils_pratiques_theme_next'] || null;

  const why = whyData || pageSettings['page_conseils_pratiques_why'] || {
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

  const whyTheme = whyThemeProp || pageSettings['page_conseils_pratiques_theme_why'] || null;


  return (
    <>
      <a className="skip-link" href="#main-content">Aller au contenu</a>
      <main id="main-content">
        <section className="signature-hero" style={getStyleObj(heroTheme?.section)}>
          <img
            src={hero.image || "/detail-rhythm.jpg"}
            alt={hero.imageAlt || "Les bons repères.  L’esprit libre."}
            width="582"
            height="414"
            decoding="async"
            fetchPriority="high"
            style={getStyleObj(heroTheme?.image)}
          />
          <div style={getStyleObj(heroTheme?.content)}>
            <p className="eyebrow" style={getStyleObj(heroTheme?.eyebrow)}>{hero.eyebrow}</p>
            <h1 style={getStyleObj(heroTheme?.title)}>
              {hero.title ? hero.title.split('\n').map((line, idx) => (
                <span key={idx}>
                  {idx > 0 && <br />}
                  {idx === 1 ? <em>{line}</em> : line}
                </span>
              )) : (
                <>
                  Les bons repères.<br />
                  <em>L’esprit libre.</em>
                </>
              )}
            </h1>
            <p style={getStyleObj(heroTheme?.desc)}>{hero.desc}</p>
          </div>
        </section>

        <section className="postage-strip" aria-label="Notre signature" style={getStyleObj(postageTheme?.section)}>
          <div className="postage-copy" style={getStyleObj(postageTheme?.copy)}>
            <p className="eyebrow" style={getStyleObj(postageTheme?.eyebrow)}>{postage.eyebrow}</p>
            <h2 style={getStyleObj(postageTheme?.title)}>{postage.title}</h2>
            <p style={getStyleObj(postageTheme?.desc)}>{postage.desc}</p>
          </div>
          <div className="postage-seal original-indeora-stamp" aria-hidden="true" style={getStyleObj(postageTheme?.seal)}></div>
        </section>

        <nav className="chapter-tabs" aria-label="Rubriques du guide" style={getStyleObj(navTheme?.nav)}>
          {navLinks.map((tab, idx) => (
            <a key={idx} href={tab.url} style={getStyleObj(navTheme?.link)}>
              {tab.label}
            </a>
          ))}
        </nav>

        {chapters.map((chapter) => (
          <section
            key={chapter.id}
            className="practical-chapter"
            id={chapter.id}
            style={getStyleObj(chaptersTheme?.section)}
          >
            <div>
              <span className="chapter-number" style={getStyleObj(chaptersTheme?.number)}>{chapter.number}</span>
              <p className="eyebrow" style={getStyleObj(chaptersTheme?.eyebrow)}>{chapter.eyebrow}</p>
              <h2 style={getStyleObj(chaptersTheme?.title)}>{chapter.title}</h2>
              {chapter.image && (
                <div className="mt-4 rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                  <img src={chapter.image} alt={chapter.title || 'Chapitre'} className="w-full h-48 object-cover" />
                </div>
              )}
            </div>
            <div>
              {(chapter.items || []).map((item, iIdx) => (
                <details key={iIdx} open style={getStyleObj(chaptersTheme?.details)}>
                  <summary style={getStyleObj(chaptersTheme?.summary)}>
                    {item.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p style={getStyleObj(chaptersTheme?.answer)}>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section className="practical-next" style={getStyleObj(nextTheme?.section)}>
          <div style={getStyleObj(nextTheme?.header)}>
            <p className="eyebrow" style={getStyleObj(nextTheme?.eyebrow)}>{nextSection.eyebrow}</p>
            <h2 style={getStyleObj(nextTheme?.title)}>
              {nextSection.title}
              <em>{nextSection.title_em}</em>
            </h2>
          </div>
          <div style={getStyleObj(nextTheme?.links)}>
            {(nextSection.links || []).map((link, lIdx) => (
              <a
                key={lIdx}
                href={link.url}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                style={getStyleObj(nextTheme?.link)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>

        <section
          className="why-indeora section"
          aria-label="Pourquoi voyager avec Indeora"
          style={getStyleObj(whyTheme?.section)}
        >
          <div className="why-heading" style={getStyleObj(whyTheme?.heading)}>
            <div>
              <p className="eyebrow" style={getStyleObj(whyTheme?.eyebrow)}>{why.eyebrow}</p>
              <h2 style={getStyleObj(whyTheme?.title)}>
                {why.title_start || "Pourquoi voyager "}
                <em>{why.title_em || "avec Indeora ?"}</em>
              </h2>
            </div>
            <a className="text-link" href={why.linkUrl || "/a-propos"} style={getStyleObj(whyTheme?.link)}>
              {why.linkText || "Rencontrer notre équipe →"}
            </a>
          </div>
          <div className="why-grid" style={getStyleObj(whyTheme?.grid)}>
            <article style={getStyleObj(whyTheme?.article)}>
              {why?.box1_img ? (
                <img src={why.box1_img} alt={why?.box1_title || "Experts locaux"} className="why-illustration" style={{ objectFit: 'contain', ...getStyleObj(whyTheme?.illustration) }} />
              ) : (
                <span className="why-illustration why-illustration-1" aria-hidden="true" style={getStyleObj(whyTheme?.illustration)}></span>
              )}
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box1_title || "Experts locaux"}</h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>{why.box1_desc}</p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              {why?.box2_img ? (
                <img src={why.box2_img} alt={why?.box2_title || "Voyages sur mesure"} className="why-illustration" style={{ objectFit: 'contain', ...getStyleObj(whyTheme?.illustration) }} />
              ) : (
                <span className="why-illustration why-illustration-2" aria-hidden="true" style={getStyleObj(whyTheme?.illustration)}></span>
              )}
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box2_title || "Voyages sur mesure"}</h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>{why.box2_desc}</p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              {why?.box3_img ? (
                <img src={why.box3_img} alt={why?.box3_title || "Guides privés"} className="why-illustration" style={{ objectFit: 'contain', ...getStyleObj(whyTheme?.illustration) }} />
              ) : (
                <span className="why-illustration why-illustration-3" aria-hidden="true" style={getStyleObj(whyTheme?.illustration)}></span>
              )}
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box3_title || "Guides privés"}</h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>{why.box3_desc}</p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              {why?.box4_img ? (
                <img src={why.box4_img} alt={why?.box4_title || "Assistance voyage 24h/24 et 7j/7"} className="why-illustration" style={{ objectFit: 'contain', ...getStyleObj(whyTheme?.illustration) }} />
              ) : (
                <span className="why-illustration why-illustration-4" aria-hidden="true" style={getStyleObj(whyTheme?.illustration)}></span>
              )}
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>{why.box4_title || "Assistance voyage 24h/24 et 7j/7"}</h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>{why.box4_desc}</p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
