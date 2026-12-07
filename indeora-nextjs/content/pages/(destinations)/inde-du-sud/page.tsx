import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Inde du Sud : histoire, temples, cuisine et vie locale | Indeora",
  description:
    "Découvrez le Tamil Nadu, le Kerala et le Karnataka : histoire, géographie, villes, temples, backwaters, gastronomie et rencontres locales.",
};

const behaviour = {
  "bodyClass": "general-page",
  "bodyId": "page-top",
  "scripts": [
    {
      "src": "/pages.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/indeora-chat.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/cookie-preferences.js",
      "type": "",
      "code": ""
    },
    {
      "src": "/page-transition.js",
      "type": "",
      "code": ""
    }
  ]
};

export default function Page({
  heroData,
  heroTheme,
  postageData,
  postageTheme,
  navLinks,
  navTheme,
  regionData,
  regionTheme,
  geographieData,
  geographieTheme,
  histoireData,
  histoireTheme,
  lieuxData,
  lieuxTheme,
  tripsHeaderData,
  tripsHeaderTheme,
  saveursData,
  saveursTheme,
  vieLocaleData,
  vieLocaleTheme,
  preparerData,
  preparerTheme,
  reperesData,
  reperesTheme,
  cardsData,
  cardsTheme,
  ctaData,
  ctaTheme,
  whyData,
  whyTheme
}: {
  heroData?: any;
  heroTheme?: any;
  postageData?: any;
  postageTheme?: any;
  navLinks?: any[];
  navTheme?: any;
  regionData?: any;
  regionTheme?: any;
  geographieData?: any;
  geographieTheme?: any;
  histoireData?: any;
  histoireTheme?: any;
  lieuxData?: any;
  lieuxTheme?: any;
  tripsHeaderData?: any;
  tripsHeaderTheme?: any;
  saveursData?: any;
  saveursTheme?: any;
  vieLocaleData?: any;
  vieLocaleTheme?: any;
  preparerData?: any;
  preparerTheme?: any;
  reperesData?: any;
  reperesTheme?: any;
  cardsData?: any[];
  cardsTheme?: any[];
  ctaData?: any;
  ctaTheme?: any;
  whyData?: any;
  whyTheme?: any;
}) {
  const getStyleObj = (s: any) => {
    if (!s) return {};
    const style: Record<string, string> = {};
    Object.keys(s).forEach((key) => {
      if (s[key] && s[key] !== '') {
        style[key] = s[key];
      }
    });
    return style;
  };

  const defaultLinks = [
    { label: "La région", url: "#comprendre" },
    { label: "Géographie", url: "#geographie" },
    { label: "Histoire", url: "#histoire" },
    { label: "Lieux à visiter", url: "#lieux" },
    { label: "Saveurs", url: "#saveurs" },
    { label: "Vie locale", url: "#vie-locale" },
    { label: "Préparer le voyage", url: "#preparer" },
    { label: "Idées de voyage", url: "#idees-voyage" }
  ];

  const links = navLinks && navLinks.length > 0 ? navLinks : defaultLinks;

  const defaultCards = [
    {
      link: "/parfums-du-sud",
      image: "/kerala-opt-960.webp",
      alt: "Du Tamil Nadu au Kerala",
      eyebrow: "12 jours suggérés",
      title: "Du Tamil Nadu au Kerala",
      desc: "Des temples aux backwaters, entre culture et douceur.",
      linkText: "Découvrir ce voyage"
    },
    {
      link: "/karnataka",
      image: "/artisan-reference-opt-946.webp",
      alt: "Le Karnataka, terres de royaumes",
      eyebrow: "Voyage à personnaliser",
      title: "Le Karnataka, terres de royaumes",
      desc: "Mysore, Coorg et Hampi, avant Goa.",
      linkText: "Découvrir ce voyage"
    }
  ];

  const cards = cardsData && cardsData.length > 0 ? cardsData : defaultCards;

  return (
    <>
      <link rel="stylesheet" href={"/style.css"} />
      <link rel="stylesheet" href={"/signature.css"} />
      <link rel="stylesheet" href={"/destination-guide.css"} />
      <link rel="stylesheet" href={"/indeora-chat.css"} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-sud.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-sud.html\", \"name\": \"Inde du Sud : histoire, temples, cuisine et vie locale | Indeora\", \"description\": \"Découvrez le Tamil Nadu, le Kerala et le Karnataka : histoire, géographie, villes, temples, backwaters, gastronomie et rencontres locales.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"voyage Inde du Sud, Tamil Nadu, Kerala, Karnataka, temples Inde du Sud\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Destinations\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destinations.html\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Inde du Sud\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-sud.html\"}]}]}" }} />
      <PageBehaviour {...behaviour} />
      <a className={"skip-link"} href={"#main-content"}>
        {"Aller au contenu"}
      </a>
      <header className={"refined-nav"}>
        <div className={"nav-start"}>
          <details className={"site-menu"}>
            <summary aria-label={"Ouvrir le menu"}>
              <span className={"menu-lines"} aria-hidden={"true"}>
              </span>
              <span className={"menu-label"}>
                {"Menu"}
              </span>
            </summary>
            <nav aria-label={"Menu complet"}>
              <p className={"eyebrow"}>
                {"EXPLORER L’INDE"}
              </p>
              <a href={"/destinations"}>
                {"Destinations"}
              </a>
              <a href={"/voyages"}>
                {"Nos voyages"}
              </a>
              <a href={"/inspirations"}>
                {"Inspirations & festivals"}
              </a>
              <a href={"/voyage-sur-mesure"}>
                {"Voyage sur mesure"}
              </a>
              <a href={"/yoga-ayurveda"}>
                {"Yoga & Ayurveda"}
              </a>
              <p className={"eyebrow"}>
                {"LA MAISON INDEORA"}
              </p>
              <a href={"/a-propos"}>
                {"Notre équipe"}
              </a>
              <a href={"/esprit-indeora"}>
                {"L’esprit Indeora"}
              </a>
              <a href={"/experiences"}>
                {"Expériences en Inde"}
              </a>
              <a href={"/conseils-pratiques"}>
                {"Guide pratique"}
              </a>
              <a href={"/faq"}>
                {"Questions fréquentes"}
              </a>
              <a href={"/creer-mon-voyage"}>
                {"Parlons de votre voyage"}
              </a>
            </nav>
          </details>
          <nav className={"desktop-nav"} aria-label={"Navigation principale"}>
            <a href={"/destinations"}>
              {"Destinations"}
            </a>
            <a href={"/voyages"}>
              {"Nos voyages"}
            </a>
            <a href={"/inspirations"}>
              {"Inspirations"}
            </a>
          </nav>
        </div>
        <a className={"brand"} href={"/"} aria-label={"Indeora Voyages, accueil"}>
          <img src={"/indeora-logo-lossless.webp"} alt={"Indeora Voyages · Voyage autrement"} width={"6276"} height={"2779"} decoding={"async"} />
        </a>
        <div className={"nav-end"}>
          <nav className={"desktop-nav nav-secondary"} aria-label={"Préparer et découvrir Indeora"}>
            <a href={"/conseils-pratiques"}>
              {"Guide pratique"}
            </a>
            <a href={"/a-propos"}>
              {"Notre équipe"}
            </a>
          </nav>
          <a className={"button gold"} href={"/creer-mon-voyage"}>
            <span className={"nav-cta-full"}>
              {"Parlons de votre voyage"}
            </span>
            <span className={"nav-cta-short"}>
              {"Parlons-en"}
            </span>
          </a>
        </div>
      </header>
      <main id={"main-content"}>
        <section className={"page-hero"} style={getStyleObj(heroTheme?.section)}>
          <nav className={"hero-breadcrumbs"} aria-label={"Fil d’Ariane"} style={getStyleObj(heroTheme?.breadcrumbs)}>
            <a href={"/"} style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbHome || "Accueil"}
            </a>
            <span>
              {"/"}
            </span>
            <a href={"/destinations"} style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbDestinations || "Destinations"}
            </a>
            <span>
              {"/"}
            </span>
            <span>
              {heroData?.breadcrumbText || "Inde du Sud"}
            </span>
          </nav>
          <img
            src={heroData?.image || "/kerala-opt-1600.webp"}
            alt={heroData?.imageAlt || "L’Inde des eaux et des temples."}
            width={"4032"}
            height={"2688"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={`${heroData?.image || "/kerala-opt-1600.webp"} 1600w`}
            sizes={"100vw"}
            style={getStyleObj(heroTheme?.image)}
          />
          <div style={getStyleObj(heroTheme?.content)}>
            <p className={"eyebrow"} style={getStyleObj(heroTheme?.eyebrow)}>
              {heroData?.eyebrow || "DESTINATION · Tamil Nadu · Kerala · Karnataka"}
            </p>
            <h1 style={getStyleObj(heroTheme?.title)}>
              {heroData?.title ? (
                heroData.title.includes('et') ? (
                  <>
                    {heroData.title.split('et')[0]}
                    <br />
                    <em style={{ color: 'inherit' }}>{`et${heroData.title.split('et').slice(1).join('et')}`}</em>
                  </>
                ) : (
                  heroData.title
                )
              ) : (
                <>
                  {"L’Inde des eaux"}
                  <br />
                  <em style={{ color: 'inherit' }}>
                    {"et des temples."}
                  </em>
                </>
              )}
            </h1>
            <p style={getStyleObj(heroTheme?.desc)}>
              {heroData?.desc || "Au Sud, les cultures et les paysages changent d’une étape à l’autre. Temples vivants, maisons de caractère, collines et backwaters invitent à varier les découvertes."}
            </p>
          </div>
        </section>
        <section className={"postage-strip"} aria-label={"Notre signature"} style={getStyleObj(postageTheme?.section)}>
          <div className={"postage-copy"} style={getStyleObj(postageTheme?.copy)}>
            <p className={"eyebrow"} style={getStyleObj(postageTheme?.eyebrow)}>
              {postageData?.eyebrow || "VOYAGER AUTREMENT"}
            </p>
            <h2 style={getStyleObj(postageTheme?.title)}>
              {postageData?.title || "L’Inde commence là où les itinéraires s’arrêtent."}
            </h2>
            <p style={getStyleObj(postageTheme?.desc)}>
              {postageData?.desc || "Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine."}
            </p>
          </div>
          <div className={"postage-seal original-indeora-stamp"} aria-hidden={"true"} style={getStyleObj(postageTheme?.seal)}>
          </div>
        </section>
        <nav className={"reading-index destination-guide-index"} aria-label={"Sommaire de la destination"} style={getStyleObj(navTheme?.nav)}>
          {links.map((item, idx) => (
            <a
              key={idx}
              href={item.url || "#"}
              style={getStyleObj(navTheme?.link)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <section 
          className={"page-text section destination-guide"} 
          id={"comprendre"}
          style={getStyleObj(regionTheme?.section)}
        >
          {regionData?.image ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(regionTheme?.heading)}>
              <h2 style={getStyleObj(regionTheme?.title)}>
                {regionData?.title || "Plusieurs cultures, une péninsule à explorer."}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(regionTheme?.photo)}>
                <img 
                  src={regionData.image} 
                  alt={regionData?.imageAlt || regionData?.title || "Inde du Sud"} 
                  width={"942"} 
                  height={"698"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(regionTheme?.image)}
                />
                {regionData?.caption && (
                  <figcaption style={getStyleObj(regionTheme?.caption)}>
                    {regionData.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <h2 style={getStyleObj(regionTheme?.title)}>
              {regionData?.title || "Plusieurs cultures, une péninsule à explorer."}
            </h2>
          )}
          <div style={getStyleObj(regionTheme?.content)}>
            <p style={getStyleObj(regionTheme?.desc1)}>
              {regionData?.desc1 || "L’Inde du Sud n’est pas un seul État ni une culture uniforme. Elle comprend notamment le Tamil Nadu, le Kerala, le Karnataka, l’Andhra Pradesh et le Telangana, ainsi que des territoires comme Puducherry. Nos deux idées de voyage se concentrent sur le Tamil Nadu, le Kerala et le Karnataka : trois ensembles qui se complètent, mais demandent de faire des choix."}
            </p>
            <p style={getStyleObj(regionTheme?.desc2)}>
              {regionData?.desc2 || "On vient y découvrir des temples encore fréquentés, des villes marchandes, des paysages tropicaux et des traditions artistiques. Le voyage peut associer patrimoine et repos : une visite de temple, un marché de fleurs, une promenade dans les collines, puis quelques jours au bord des eaux. Cette diversité convient à ceux qui veulent comprendre la vie quotidienne autant que voir de grands monuments."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"geographie"}
          style={getStyleObj(geographieTheme?.section)}
        >
          {geographieData?.image ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(geographieTheme?.heading)}>
              <h2 style={getStyleObj(geographieTheme?.title)}>
                {geographieData?.title || "Situer le Tamil Nadu, le Kerala et le Karnataka."}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(geographieTheme?.photo)}>
                <img 
                  src={geographieData.image} 
                  alt={geographieData?.imageAlt || geographieData?.caption || "Canaux et végétation tropicale dans les backwaters du Kerala."} 
                  width={"942"} 
                  height={"576"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(geographieTheme?.image)}
                />
                {geographieData?.caption && (
                  <figcaption style={getStyleObj(geographieTheme?.caption)}>
                    {geographieData.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <h2 style={getStyleObj(geographieTheme?.title)}>
              {geographieData?.title || "Situer le Tamil Nadu, le Kerala et le Karnataka."}
            </h2>
          )}
          <div style={getStyleObj(geographieTheme?.content)}>
            <p style={getStyleObj(geographieTheme?.desc1)}>
              {geographieData?.desc1 || "Le Tamil Nadu couvre environ 130 058 km² et a pour capitale Chennai. Il est voisin de l’Andhra Pradesh, du Karnataka et du Kerala. Son littoral s’ouvre sur le golfe du Bengale ; plusieurs enclaves du territoire de Puducherry se trouvent le long de cette côte. Plaines agricoles, villes de temples et reliefs des Ghats occidentaux composent des paysages contrastés."}
            </p>
            <p style={getStyleObj(geographieTheme?.desc2)}>
              {geographieData?.desc2 || "Le Kerala, dont la capitale est Thiruvananthapuram, couvre environ 38 863 km². Il s’étire entre la mer d’Arabie et les Ghats occidentaux, à côté du Karnataka et du Tamil Nadu ; l’enclave de Mahé appartient à Puducherry. Les backwaters sont un réseau de lacs, lagunes et canaux, et non une rivière unique. Les collines intérieures offrent une ambiance différente de celle du littoral."}
            </p>
            <p style={getStyleObj(geographieTheme?.desc3)}>
              {geographieData?.desc3 || "Le Karnataka s’étend sur environ 191 791 km², avec Bengaluru pour capitale. Il touche le Maharashtra, Goa, le Telangana, l’Andhra Pradesh, le Tamil Nadu et le Kerala. Son territoire relie le plateau du Deccan aux Ghats occidentaux et à la mer d’Arabie. Goa peut prolonger un itinéraire, mais c’est un autre État. Les distances entre Chennai, Kochi, Mysuru et Hampi demandent un parcours réaliste."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"histoire"}
          style={getStyleObj(histoireTheme?.section)}
        >
          <div className={"destination-chapter-heading"} style={getStyleObj(histoireTheme?.heading)}>
            <h2 style={getStyleObj(histoireTheme?.title)}>
              {histoireData?.title || "Des royaumes, des ports et des échanges."}
            </h2>
            <figure className={"destination-chapter-photo"} style={getStyleObj(histoireTheme?.photo)}>
              <img 
                src={histoireData?.image || "/destination-hampi-1200.webp"} 
                alt={histoireData?.imageAlt || "Le patrimoine de Vijayanagara à Hampi, au Karnataka."} 
                width={"1200"} 
                height={"799"} 
                loading={"lazy"} 
                decoding={"async"} 
                srcSet={histoireData?.image ? undefined : "/destination-hampi-480.webp 480w, /destination-hampi-960.webp 960w, /destination-hampi-1200.webp 1200w"} 
                sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                style={getStyleObj(histoireTheme?.image)}
              />
              <figcaption style={getStyleObj(histoireTheme?.caption)}>
                {histoireData?.caption || "Le patrimoine de Vijayanagara à Hampi, au Karnataka."}
                {histoireData?.creditText && (
                  histoireData?.creditLink ? (
                    <a href={histoireData.creditLink} target={"_blank"} rel={"noopener noreferrer"} style={getStyleObj(histoireTheme?.creditLink)}>
                      {histoireData.creditText}
                    </a>
                  ) : (
                    <span>{histoireData.creditText}</span>
                  )
                )}
                {!histoireData && (
                  <a href={"https://commons.wikimedia.org/wiki/File:Hampi_chariot.jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                    {"Photo : Apadegal · CC BY-SA 3.0 · recadrage à l’affichage"}
                  </a>
                )}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(histoireTheme?.content)}>
            <p style={getStyleObj(histoireTheme?.desc1)}>
              {histoireData?.desc1 || "Les anciens royaumes tamouls, notamment les Chera, Chola et Pandya, ont développé commerce, littérature et traditions religieuses. Les Pallava ont laissé à Mamallapuram des monuments sculptés ; les Chola ont édifié de grands temples, dont celui de Brihadishvara à Thanjavur. Ces lieux ne sont pas seulement des vestiges : plusieurs restent au cœur de pratiques vivantes."}
            </p>
            <p style={getStyleObj(histoireTheme?.desc2)}>
              {histoireData?.desc2 || "Au Karnataka, les Chalukya et les Hoysala ont marqué l’architecture de temples. Plus tard, Vijayanagara développe une capitale dont Hampi conserve des vestiges spectaculaires. Mysuru raconte une autre histoire, liée à la dynastie Wodeyar et aux transformations politiques du sud du Deccan. Ces périodes expliquent pourquoi les monuments changent autant d’une région à l’autre."}
            </p>
            <p style={getStyleObj(histoireTheme?.desc3)}>
              {histoireData?.desc3 || "Sur la côte du Kerala, le commerce des épices a relié depuis longtemps l’Inde à des partenaires de l’océan Indien. Les présences juive, chrétienne et musulmane, puis les puissances européennes, ont laissé des traces dans les ports et les quartiers de Kochi. Puducherry porte un héritage français, au sein d’une ville profondément tamoule. Le voyage gagne à croiser ces histoires plutôt qu’à considérer le Sud comme un simple paysage exotique."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide destination-city-chapter"} 
          id={"lieux"}
          style={getStyleObj(lieuxTheme?.section)}
        >
          {lieuxData?.image ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(lieuxTheme?.heading)}>
              <h2 style={getStyleObj(lieuxTheme?.title)}>
                {lieuxData?.title || "Que voir, ville par ville ?"}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(lieuxTheme?.photo)}>
                <img 
                  src={lieuxData.image} 
                  alt={lieuxData?.imageAlt || lieuxData?.title || "Villes et patrimoine"} 
                  width={"1600"} 
                  height={"1200"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(lieuxTheme?.image)}
                />
                {lieuxData?.caption && (
                  <figcaption style={getStyleObj(lieuxTheme?.caption)}>
                    {lieuxData.caption}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <div className={"destination-chapter-heading"} style={{ display: 'block', ...(getStyleObj(lieuxTheme?.heading) || {}) }}>
              <h2 style={getStyleObj(lieuxTheme?.title)}>
                {lieuxData?.title || "Que voir, ville par ville ?"}
              </h2>
            </div>
          )}
          <div style={getStyleObj(lieuxTheme?.content)}>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city1_title || "Chennai et Mamallapuram : une première lecture du pays tamoul."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city1_desc || "Chennai permet d’approcher les quartiers anciens, le temple Kapaleeshwarar et la vie culturelle de la capitale. À Mamallapuram, le temple du Rivage, les rathas et les reliefs sculptés illustrent l’art pallava. Les ateliers de sculpture rappellent que le travail de la pierre se poursuit. Une étape calme facilite un début de voyage plus doux après l’arrivée."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city2_title || "Puducherry : deux héritages dans une même ville."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city2_desc || "Les rues de l’ancien quartier français contrastent avec les marchés et les maisons du quartier tamoul. On peut parcourir le bord de mer, visiter des lieux liés à Sri Aurobindo et découvrir la cuisine locale. Auroville est une communauté distincte, située à proximité : ses modalités de visite se préparent. Il vaut mieux garder du temps pour marcher que réduire l’étape à quelques façades."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city3_title || "Thanjavur, Darasuram et Kumbakonam : les temples chola."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city3_desc || "Le temple Brihadishvara à Thanjavur aide à comprendre l’ampleur des constructions chola. Darasuram permet une lecture plus intime des sculptures. Kumbakonam et ses environs mêlent temples, rues commerçantes et artisanat ; Swamimalai est connu pour la fonte de bronzes à la cire perdue. Un guide donne des clés sur les images et les usages, sans demander de tout retenir."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city4_title || "Chettinad et Madurai : maisons marchandes et ville de pèlerinage."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city4_desc || "Le Chettinad conserve de grandes demeures liées aux familles commerçantes chettiars et une cuisine particulière. À Madurai, le temple Meenakshi structure la ville et la vie de ses quartiers. Les marchés, les fleurs et les repas du matin complètent la visite. Certains espaces religieux sont réservés ; les conditions d’accès et les règles de photographie se respectent."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city5_title || "Kochi : un port, plusieurs mémoires."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city5_desc || "Fort Kochi et Mattancherry permettent de relier commerce, architecture et traditions religieuses. Les filets de pêche, le palais de Mattancherry et le quartier de la synagogue constituent des repères. Une représentation de kathakali peut faire découvrir gestes, maquillage et récit, à condition de choisir un format expliqué. Les cafés et les petites galeries ajoutent une lecture contemporaine de la ville."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city6_title || "Munnar, Thekkady et les backwaters : changer de rythme."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city6_desc || "Munnar ouvre sur les plantations de thé et les reliefs. Thekkady permet d’approcher les épices et, selon les activités ouvertes, les milieux naturels de Periyar. Alappuzha et Kumarakom donnent accès aux backwaters : une petite embarcation ou une nuit sur un bateau proposent des expériences différentes. Marari convient à une pause côtière ; la mer et les courants déterminent les possibilités de baignade."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city7_title || "Bengaluru, Mysuru, Coorg et Hampi : le Karnataka en plusieurs temps."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city7_desc || "Bengaluru associe jardins, marchés et vie urbaine. Mysuru est connue pour son palais et le marché Devaraja ; Coorg pour ses paysages et ses plantations de café. Hampi révèle l’ancienne capitale de Vijayanagara, au milieu des rochers et des cultures. Belur et Halebidu peuvent compléter un parcours d’architecture. L’ensemble demande plusieurs étapes : une carte ne montre pas toujours le temps de route."}
              </p>
            </article>
            {(lieuxData?.city8_title || (!lieuxData && false)) && (
              <article style={getStyleObj(lieuxTheme?.article)}>
                <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                  {lieuxData?.city8_title}
                </h3>
                <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                  {lieuxData?.city8_desc}
                </p>
              </article>
            )}
          </div>
        </section>
        <section className={"section"} id={"idees-voyage"} style={getStyleObj(tripsHeaderTheme?.section)}>
          <div className={"section-heading"} style={getStyleObj(tripsHeaderTheme?.heading)}>
            <div>
              <p className={"eyebrow"} style={getStyleObj(tripsHeaderTheme?.eyebrow)}>
                {tripsHeaderData?.eyebrow || "POUR IMAGINER VOTRE PARCOURS"}
              </p>
              <h2 style={getStyleObj(tripsHeaderTheme?.title)}>
                {tripsHeaderData?.title || "Deux idées de voyage dans cette région."}
              </h2>
            </div>
          </div>
          <div className={"page-cards"}>
            {cards.map((card, idx) => {
              const theme = cardsTheme?.[idx];
              return (
                <a key={idx} className={"page-card"} href={card.link || "#"} style={getStyleObj(theme?.card)}>
                  <img
                    src={card.image || "/kerala-opt-960.webp"}
                    alt={card.alt || card.title}
                    loading={"lazy"}
                    width={"4032"}
                    height={"2688"}
                    decoding={"async"}
                    srcSet={`${card.image || "/kerala-opt-960.webp"} 960w`}
                    sizes={"(max-width: 700px) calc(100vw - 44px), 50vw"}
                    style={getStyleObj(theme?.image)}
                  />
                  <div style={getStyleObj(theme?.content)}>
                    <p className={"eyebrow"} style={getStyleObj(theme?.eyebrow)}>
                      {card.eyebrow}
                    </p>
                    <h3 style={getStyleObj(theme?.title)}>
                      {card.title}
                    </h3>
                    <p style={getStyleObj(theme?.desc)}>
                      {card.desc}
                    </p>
                    <span className={"text-link"} style={getStyleObj(theme?.link)}>
                      {card.linkText || "Découvrir ce voyage"}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"saveurs"}
          style={getStyleObj(saveursTheme?.section)}
        >
          <div className={"destination-chapter-heading"} style={getStyleObj(saveursTheme?.heading)}>
            <h2 style={getStyleObj(saveursTheme?.title)}>
              {saveursData?.title || "Goûter le Sud, sans le réduire au dosa."}
            </h2>
            <figure className={"destination-chapter-photo destination-meal-photo"} style={getStyleObj(saveursTheme?.photo)}>
              <img 
                src={saveursData?.image || "/meal-inde-du-sud-1200.webp"} 
                alt={saveursData?.imageAlt || "Sadya végétarien du Kerala, servi sur une feuille de bananier."} 
                width={"1200"} 
                height={"900"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(saveursTheme?.image)}
              />
              <figcaption style={getStyleObj(saveursTheme?.caption)}>
                {saveursData?.caption || "Sadya végétarien du Kerala, servi sur une feuille de bananier."}
                {saveursData?.creditText && (
                  saveursData?.creditLink ? (
                    <a href={saveursData.creditLink} target={"_blank"} rel={"noopener noreferrer"} style={getStyleObj(saveursTheme?.creditLink)}>
                      {saveursData.creditText}
                    </a>
                  ) : (
                    <span>{saveursData.creditText}</span>
                  )
                )}
                {!saveursData?.creditText && (
                  <a href={"https://commons.wikimedia.org/wiki/File:Kerala_sadhya.jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                    {"Photo : Joelgeorge181 · CC BY-SA 4.0 · format WebP"}
                  </a>
                )}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(saveursTheme?.content)}>
            <p style={getStyleObj(saveursTheme?.desc1)}>
              {saveursData?.desc1 || "Les idlis, dosas, sambars et chutneys constituent de bons premiers repères, mais les recettes changent d’un État à l’autre. Au Tamil Nadu, découvrez un repas de riz et de légumes, le café filtre et les épices du Chettinad. Au Kerala, noix de coco, poissons et épices occupent une place importante ; les appams, le puttu ou une sadya végétarienne montrent d’autres textures et manières de servir."}
            </p>
            <p style={getStyleObj(saveursTheme?.desc2)}>
              {saveursData?.desc2 || "Au Karnataka, les cuisines de Mysuru, de la côte et de Coorg diffèrent. Le bisi bele bath, les dosas et le Mysore pak peuvent ouvrir la découverte. Un marché ou un atelier de cuisine aide à comprendre les ingrédients. Un repas sur feuille de bananier est une expérience à expliquer, pas une obligation de manger à la main. Les choix végétariens sont nombreux ; les allergies se signalent à l’avance."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide destination-culture-chapter"} 
          id={"vie-locale"}
          style={getStyleObj(vieLocaleTheme?.section)}
        >
          <div className={"destination-chapter-heading"} style={getStyleObj(vieLocaleTheme?.heading)}>
            <h2 style={getStyleObj(vieLocaleTheme?.title)}>
              {vieLocaleData?.title || "Observer, apprendre et rencontrer."}
            </h2>
            <figure className={"destination-chapter-photo"} style={getStyleObj(vieLocaleTheme?.photo1)}>
              <img 
                src={vieLocaleData?.image1 || "/kerala-original-opt-770.webp"} 
                alt={vieLocaleData?.image1Alt || "Une scène de pêche sur les eaux du Kerala."} 
                width={"770"} 
                height={"700"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(vieLocaleTheme?.image1)}
              />
              <figcaption style={getStyleObj(vieLocaleTheme?.caption1)}>
                {vieLocaleData?.caption1 || "Une scène de pêche sur les eaux du Kerala."}
              </figcaption>
            </figure>
            <figure className={"destination-chapter-photo destination-culture-photo"} style={getStyleObj(vieLocaleTheme?.photo2)}>
              <img 
                src={vieLocaleData?.image2 || "/culture-inde-du-sud-1200.webp"} 
                alt={vieLocaleData?.image2Alt || "Artistes de kathakali au Kerala : costumes, gestes et récits."} 
                width={"1200"} 
                height={"873"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(vieLocaleTheme?.image2)}
              />
              <figcaption style={getStyleObj(vieLocaleTheme?.caption2)}>
                {vieLocaleData?.caption2 || "Artistes de kathakali au Kerala : costumes, gestes et récits."}
                {vieLocaleData?.creditText && (
                  vieLocaleData?.creditLink ? (
                    <a href={vieLocaleData.creditLink} target={"_blank"} rel={"noopener noreferrer"} style={getStyleObj(vieLocaleTheme?.creditLink)}>
                      {vieLocaleData.creditText}
                    </a>
                  ) : (
                    <span>{vieLocaleData.creditText}</span>
                  )
                )}
                {!vieLocaleData && (
                  <a href={"https://commons.wikimedia.org/wiki/File:Kathakali_1(Kerala).jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                    {"Photo : Jijojoygd · CC BY-SA 4.0 · format WebP"}
                  </a>
                )}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(vieLocaleTheme?.content)}>
            <p style={getStyleObj(vieLocaleTheme?.desc1)}>
              {vieLocaleData?.desc1 || "Le bharatanatyam et la musique carnatique appartiennent à de riches traditions du pays tamoul ; le kathakali est associé au Kerala. Les bronziers, tisserands, sculpteurs et fabricants de carreaux transmettent aussi des savoir-faire. Un atelier doit laisser les artisans travailler et rémunérer correctement leur temps. Dans les villages des backwaters, la pêche, les déplacements et l’agriculture font partie d’une vie quotidienne réelle."}
            </p>
            <p style={getStyleObj(vieLocaleTheme?.desc2)}>
              {vieLocaleData?.desc2 || "Le tamoul, le malayalam et le kannada sont trois langues différentes. Les usages religieux et les cuisines le sont également. Dans les temples, prévoyez une tenue couvrante, retirez vos chaussures lorsque c’est demandé et suivez les règles propres à chaque lieu. Pongal et Onam permettent d’approcher des traditions de récolte et de célébration, si les dates de votre séjour correspondent."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"preparer"}
          style={getStyleObj(preparerTheme?.section)}
        >
          <h2 style={getStyleObj(preparerTheme?.title)}>
            {preparerData?.title || "Quelle saison, quelle durée ?"}
          </h2>
          <div style={getStyleObj(preparerTheme?.content)}>
            <p style={getStyleObj(preparerTheme?.desc1)}>
              {preparerData?.desc1 || "Le Sud a plusieurs régimes de pluie. Le Kerala et la côte occidentale reçoivent une grande partie de la mousson du sud-ouest entre juin et septembre. Le Tamil Nadu peut connaître de fortes pluies pendant la mousson du nord-est, surtout en octobre et novembre. Décembre à mars est souvent adapté à de nombreux parcours, avec des nuances selon les côtes, les reliefs et les activités."}
            </p>
            <p style={getStyleObj(preparerTheme?.desc2)}>
              {preparerData?.desc2 || "Pour environ douze jours, choisissez un fil conducteur : du Tamil Nadu au Kerala, ou un parcours au Karnataka. Pour combiner les trois États sans multiplier les longues journées, davantage de temps est préférable. Un séjour ayurvédique demande une organisation spécifique et ne se confond pas avec une simple pause de bien-être. Nous ajustons les étapes aux distances, à la chaleur et au temps que vous souhaitez consacrer aux rencontres."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide destination-guide-sources"} 
          id={"reperes"}
          style={getStyleObj(reperesTheme?.section)}
        >
          <h2 style={getStyleObj(reperesTheme?.title)}>
            {reperesData?.title || "Pour approfondir votre découverte."}
          </h2>
          <div style={getStyleObj(reperesTheme?.content)}>
            <p style={getStyleObj(reperesTheme?.desc)}>
              {reperesData?.desc || "Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours."}
            </p>
            <nav aria-label={"Sources et guides utiles"} style={getStyleObj(reperesTheme?.nav)}>
              {(reperesData?.links && reperesData.links.length > 0 ? reperesData.links : [
                { label: "Tamil Nadu : géographie", url: "https://www.tamilnadutourism.tn.gov.in/plan-your-trip/tamil-nadu-at-a-glance", external: true },
                { label: "Kerala : repères géographiques", url: "https://keralahouse.kerala.gov.in/about-the-state-of-kerala", external: true },
                { label: "Karnataka : territoire", url: "https://kla.kar.nic.in/council/karnataka.htm", external: true },
                { label: "Tamil Nadu : patrimoine", url: "https://www.incredibleindia.gov.in/en/tamil-nadu", external: true },
                { label: "Kerala : découvertes", url: "https://www.incredibleindia.gov.in/en/kerala", external: true },
                { label: "Karnataka : découvertes", url: "https://www.incredibleindia.gov.in/en/karnataka", external: true },
                { label: "Quand partir en Inde ?", url: "/quand-partir-inde", external: false },
                { label: "Conseils pratiques pour votre voyage", url: "/conseils-pratiques", external: false }
              ]).map((linkItem: any, idx: number) => (
                <a 
                  key={idx} 
                  href={linkItem.url} 
                  target={linkItem.external ? "_blank" : undefined} 
                  rel={linkItem.external ? "noopener noreferrer" : undefined}
                  style={getStyleObj(reperesTheme?.link)}
                >
                  {linkItem.label}
                </a>
              ))}
            </nav>
          </div>
        </section>
        <section className={"page-cta section"} style={getStyleObj(ctaTheme?.section)}>
          <p className={"eyebrow"} style={getStyleObj(ctaTheme?.eyebrow)}>
            {ctaData?.eyebrow || "LA SUITE S’ÉCRIT AVEC VOUS"}
          </p>
          <h2 style={getStyleObj(ctaTheme?.title)}>
            {ctaData?.title || "Et si nous en parlions ?"}
          </h2>
          <p style={getStyleObj(ctaTheme?.desc)}>
            {ctaData?.desc || "Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent."}
          </p>
          <a
            className={"button gold"}
            href={ctaData?.buttonLink || "/creer-mon-voyage?envie=Tamil%20Nadu%20%C2%B7%20Kerala%20%C2%B7%20Karnataka"}
            style={getStyleObj(ctaTheme?.button)}
          >
            {ctaData?.buttonText || "Créons votre voyage"}
          </a>
        </section>
        <section className={"why-indeora section"} aria-label={"Pourquoi voyager avec Indeora"} style={getStyleObj(whyTheme?.section)}>
          <div className={"why-heading"} style={getStyleObj(whyTheme?.heading)}>
            <div>
              <p className={"eyebrow"} style={getStyleObj(whyTheme?.eyebrow)}>
                {whyData?.eyebrow || "L’ATTENTION INDEORA"}
              </p>
              <h2 style={getStyleObj(whyTheme?.title)}>
                {whyData?.title_start || "Pourquoi voyager "}
                <em style={getStyleObj(whyTheme?.titleEm)}>
                  {whyData?.title_em || "avec Indeora ?"}
                </em>
              </h2>
            </div>
            <a className={"text-link"} href={whyData?.linkUrl || "/a-propos"} style={getStyleObj(whyTheme?.link)}>
              {whyData?.linkText || "Rencontrer notre équipe →"}
            </a>
          </div>
          <div className={"why-grid"} style={getStyleObj(whyTheme?.grid)}>
            <article style={getStyleObj(whyTheme?.article)}>
              {whyData?.box1_img ? (
                <img src={whyData.box1_img} alt={whyData?.box1_title || "Experts locaux"} className={"why-illustration"} style={{ objectFit: 'contain', ...getStyleObj(whyTheme?.illustration) }} />
              ) : (
                <span className={"why-illustration why-illustration-1"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}></span>
              )}
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box1_title || "Experts locaux"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box1_desc || "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              {whyData?.box2_img ? (
                <img src={whyData.box2_img} alt={whyData?.box2_title || "Voyages sur mesure"} className={"why-illustration"} style={{ objectFit: 'contain', ...getStyleObj(whyTheme?.illustration) }} />
              ) : (
                <span className={"why-illustration why-illustration-2"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}></span>
              )}
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box2_title || "Voyages sur mesure"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box2_desc || "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              {whyData?.box3_img ? (
                <img src={whyData.box3_img} alt={whyData?.box3_title || "Guides privés"} className={"why-illustration"} style={{ objectFit: 'contain', ...getStyleObj(whyTheme?.illustration) }} />
              ) : (
                <span className={"why-illustration why-illustration-3"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}></span>
              )}
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box3_title || "Guides privés"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box3_desc || "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              {whyData?.box4_img ? (
                <img src={whyData.box4_img} alt={whyData?.box4_title || "Assistance voyage 24h/24 et 7j/7"} className={"why-illustration"} style={{ objectFit: 'contain', ...getStyleObj(whyTheme?.illustration) }} />
              ) : (
                <span className={"why-illustration why-illustration-4"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}></span>
              )}
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box4_title || "Assistance voyage 24h/24 et 7j/7"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box4_desc || "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."}
              </p>
            </article>
          </div>
        </section>
      </main>
      <footer className={"refined-footer"}>
        <div className={"footer-columns"}>
          <div className={"footer-story"}>
            <span className={"footer-rule"}>
            </span>
            <h2>
              {"Votre passage vers l’Inde"}
            </h2>
            <p>
              {"Voyages sur mesure en Inde,"}
              <br />
              {"imaginés par une équipe locale"}
              <br />
              {"francophone."}
            </p>
            <a className={"footer-brand"} href={"/"}>
              <img src={"/indeora-logo-lossless.webp"} alt={"Indeora Voyages · Voyage autrement"} width={"6276"} height={"2779"} decoding={"async"} />
            </a>
            <nav className={"footer-social"} aria-label={"Réseaux sociaux"}>
              <a href={"https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Indeora Voyages sur Facebook"}>
                <img src={"/brand-facebook.svg"} alt={"Facebook"} width={"24"} height={"24"} loading={"lazy"} />
              </a>
              <a href={"https://www.instagram.com/indeoravoyages/"} target={"_blank"} rel={"noopener noreferrer"} aria-label={"Indeora Voyages sur Instagram"}>
                <img src={"/brand-instagram.svg"} alt={"Instagram"} width={"24"} height={"24"} loading={"lazy"} />
              </a>
            </nav>
          </div>
          <nav aria-label={"Voyages et destinations"}>
            <h3>
              {"Explorer"}
            </h3>
            <a href={"/destinations"}>
              {"Nos destinations"}
            </a>
            <a href={"/voyages"}>
              {"La collection"}
            </a>
            <a href={"/inspirations"}>
              {"Inspirations & festivals"}
            </a>
            <a href={"/voyage-sur-mesure"}>
              {"Voyage sur mesure"}
            </a>
            <a href={"/yoga-ayurveda"}>
              {"Yoga & Ayurveda"}
            </a>
            <a href={"/esprit-indeora"}>
              {"L’esprit Indeora"}
            </a>
          </nav>
          <nav aria-label={"Agence et préparation"}>
            <h3>
              {"Préparer votre voyage"}
            </h3>
            <a href={"/a-propos"}>
              {"Qui sommes-nous ?"}
            </a>
            <a href={"/experiences"}>
              {"Notre façon de voyager"}
            </a>
            <a href={"/conseils-pratiques"}>
              {"Conseils pratiques"}
            </a>
            <a href={"/conditions-de-voyage"}>
              {"Conditions de voyage"}
            </a>
            <a href={"/faq"}>
              {"Questions fréquentes"}
            </a>
            <a href={"/plan-du-site"}>
              {"Toutes les pages"}
            </a>
          </nav>
          <div className={"footer-contact"}>
            <h3>
              {"Parlons de votre projet"}
            </h3>
            <p>
              {"France & Inde"}
              <br />
              {"Des échanges en français,"}
              <br />
              {"une équipe sur le terrain."}
            </p>
            <a className={"text-link"} href={"mailto:bonjour@indeoravoyages.com"}>
              {"ÉCRIRE À NOTRE ÉQUIPE"}
            </a>
            <a className={"footer-email"} href={"mailto:bonjour@indeoravoyages.com"}>
              {"bonjour@indeoravoyages.com"}
            </a>
            <div className={"footer-phones"}>
              <a href={"https://wa.me/919351421959"}>
                {"Vishnu · Inde"}
                <br />
                <strong>
                  {"+91 93514 21959"}
                </strong>
              </a>
              <a href={"https://wa.me/33754376640"}>
                {"Xavier · France"}
                <br />
                <strong>
                  {"+33 7 54 37 66 40"}
                </strong>
              </a>
              <a href={"mailto:xavier@indeoravoyages.com"}>
                {"xavier@indeoravoyages.com"}
              </a>
            </div>
          </div>
        </div>
        <div className={"recognition-row"} aria-label={"Organismes et programmes"}>
          <div className={"recognition-logos"}>
            <img src={"/logo-tids.png"} alt={"IATA TIDS"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
            <img src={"/logo-msme.png"} alt={"MSME"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
            <img src={"/logo-startup.png"} alt={"Startup India"} loading={"lazy"} width={"180"} height={"180"} decoding={"async"} />
          </div>
          <a className={"recognition-back-top"} href={"#page-top"}>
            {"Retour en haut"}
          </a>
        </div>
        <div className={"footer-bottom"}>
          <p>
            {"© 2026 Indeora Voyages. Tous droits réservés."}
          </p>
          <nav aria-label={"Informations légales"}>
            <a href={"/mentions-legales-cgu"}>
              {"Mentions légales"}
            </a>
            <a href={"/conditions-de-voyage"}>
              {"Conditions de voyage"}
            </a>
            <a href={"/cookies"}>
              {"Cookies"}
            </a>
          </nav>
        </div>
        <details className={"footer-credits"}>
          <summary>
            {"Crédits photographiques"}
          </summary>
          <p>
            {"Photographies additionnelles recadrées : Ladakh, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Thiksey_Monastery,_Ladakh,_India_(2011).jpg"}>
              {"Siddharthguj"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/3.0/"}>
              {"CC BY 3.0"}
            </a>
            {" ; Varanasi, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Varanasi_ghats_from_opposite_bank_of_Ganges.jpg"}>
              {"neverbutterfly"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/2.0/"}>
              {"CC BY 2.0"}
            </a>
            {" ; Holi, "}
            <a href={"https://commons.wikimedia.org/wiki/File:Holi_festival%E2%80%94colors,_joy,_and_the_spirit_of_togetherness.jpg"}>
              {"Imghosh anjan"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by-sa/4.0/"}>
              {"CC BY-SA 4.0"}
            </a>
            {"."}
          </p>
          <p>
            {"Visuels de référence extraits de la capture et de l’enregistrement fournis. Taj Mahal : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Taj_Mahal_from_Mehtab_Bagh_3.jpg"}>
              {"Rangan Datta Wiki"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by-sa/4.0/"}>
              {"CC BY-SA 4.0"}
            </a>
            {". Jaipur : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg"}>
              {"Chainwit."}
            </a>
            {", CC BY-SA 4.0. Kerala : "}
            <a href={"https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_River,_India.jpg"}>
              {"Vyacheslav Argenberg"}
            </a>
            {", "}
            <a href={"https://creativecommons.org/licenses/by/4.0/"}>
              {"CC BY 4.0"}
            </a>
            {". Cadrages adaptés."}
          </p>
        </details>
      </footer>
      <a className={"floating-contact"} href={"/creer-mon-voyage"}>
        <span>
          {"Votre voyage commence ici"}
        </span>
        <strong>
          {"PARLONS-EN"}
        </strong>
      </a>
    </>
  );
}
