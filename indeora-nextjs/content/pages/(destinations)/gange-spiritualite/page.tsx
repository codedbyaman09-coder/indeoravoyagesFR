import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Vallée du Gange : Rishikesh, Varanasi et Bengale | Indeora",
  description:
    "Explorez l’histoire et la vie du Gange : Rishikesh, Haridwar, Varanasi, Sarnath, Patna et Kolkata. Culture, gastronomie, lieux à visiter et conseils.",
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
  whyTheme,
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
      link: "/sources-gange",
      image: "/varanasi-opt-960.webp",
      alt: "Aux sources du Gange",
      eyebrow: "Culture & spiritualité",
      title: "Aux sources du Gange",
      desc: "Rishikesh, Haridwar et Varanasi.",
      linkText: "Découvrir ce voyage"
    },
    {
      link: "/gange-bengale",
      image: "/varanasi-opt-960.webp",
      alt: "Du Gange au Bengale",
      eyebrow: "Voyage culturel",
      title: "Du Gange au Bengale",
      desc: "Varanasi, Patna et Kolkata.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/gange-spiritualite.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/gange-spiritualite.html\", \"name\": \"Vallée du Gange : Rishikesh, Varanasi et Bengale | Indeora\", \"description\": \"Explorez l’histoire et la vie du Gange : Rishikesh, Haridwar, Varanasi, Sarnath, Patna et Kolkata. Culture, gastronomie, lieux à visiter et conseils.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"voyage vallée du Gange, Rishikesh, Varanasi, Bengale, Kolkata, culture Gange\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Destinations\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destinations.html\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Vallée du Gange & Bengale\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/gange-spiritualite.html\"}]}]}" }} />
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
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {"/"}
            </span>
            <a href={"/destinations"} style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbDestinations || "Destinations"}
            </a>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {"/"}
            </span>
            <span style={heroTheme?.breadcrumbs?.color ? { color: heroTheme.breadcrumbs.color } : undefined}>
              {heroData?.breadcrumbText || "Vallée du Gange & Bengale"}
            </span>
          </nav>
          <img
            src={heroData?.image || "/varanasi-opt-1600.webp"}
            alt={heroData?.imageAlt || "Suivre le courant. Écouter une ville."}
            width={"1936"}
            height={"1288"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={`${heroData?.image || "/varanasi-opt-1600.webp"} 1600w`}
            sizes={"100vw"}
            style={getStyleObj(heroTheme?.image)}
          />
          <div style={getStyleObj(heroTheme?.content)}>
            <p className={"eyebrow"} style={getStyleObj(heroTheme?.eyebrow)}>
              {heroData?.eyebrow || "DESTINATION · Rishikesh · Varanasi · Bengale"}
            </p>
            <h1 style={getStyleObj(heroTheme?.title)}>
              {heroData?.title ? (
                heroData.title.includes('\n') ? (
                  heroData.title.split('\n').map((part: string, idx: number) => (
                    <span key={idx}>
                      {idx === 0 ? part : <em style={{ color: 'inherit' }}>{part}</em>}
                      {idx < heroData.title.split('\n').length - 1 && <br />}
                    </span>
                  ))
                ) : (
                  heroData.title
                )
              ) : (
                <>
                  {"Suivre le courant."}
                  <br />
                  <em style={{ color: 'inherit' }}>
                    {"Écouter une ville."}
                  </em>
                </>
              )}
            </h1>
            <p style={getStyleObj(heroTheme?.desc)}>
              {heroData?.desc || "Le Gange traverse des paysages et des traditions vivantes. Nous proposons de les découvrir sans transformer les lieux de pratique en spectacles."}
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
          {regionData?.image || !regionData ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(regionTheme?.heading)}>
              <h2 style={getStyleObj(regionTheme?.title)}>
                {regionData?.title || "Le Gange, un fleuve et plusieurs mondes."}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(regionTheme?.photo)}>
                <img 
                  src={regionData?.image || "/rishikesh-source-opt-1200.webp"} 
                  alt={regionData?.imageAlt || regionData?.title || "Le yoga au bord du Gange, à Rishikesh."} 
                  width={"1200"} 
                  height={"600"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(regionTheme?.image)}
                />
                {(regionData?.caption || (!regionData && "Le yoga au bord du Gange, à Rishikesh.")) && (
                  <figcaption style={getStyleObj(regionTheme?.caption)}>
                    {regionData?.caption || "Le yoga au bord du Gange, à Rishikesh."}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <h2 style={getStyleObj(regionTheme?.title)}>
              {regionData?.title || "Le Gange, un fleuve et plusieurs mondes."}
            </h2>
          )}
          <div style={getStyleObj(regionTheme?.content)}>
            <p style={getStyleObj(regionTheme?.desc1)}>
              {regionData?.desc1 || "Le Gange relie montagnes, plaines agricoles et grandes villes. Pour de nombreux hindous, il est aussi une présence sacrée, associée aux pèlerinages et aux rites. Mais sa vallée ne se réduit pas à la spiritualité : elle raconte les échanges commerciaux, les arts, la cuisine, l’agriculture et la vie de millions de personnes."}
            </p>
            <p style={getStyleObj(regionTheme?.desc2)}>
              {regionData?.desc2 || "Nos deux idées de voyage proposent des regards différents. Rishikesh et Haridwar permettent d’approcher les premières grandes villes du fleuve au pied de l’Himalaya. Varanasi offre une immersion dans une cité religieuse et artisanale ; Patna et Kolkata prolongent la découverte vers l’est. On peut apprécier ce voyage sans pratique religieuse, avec curiosité et respect pour les usages des lieux."}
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
                {geographieData?.title || "D’où vient le Gange et où va-t-il ?"}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(geographieTheme?.photo)}>
                <img 
                  src={geographieData.image} 
                  alt={geographieData?.imageAlt || geographieData?.caption || geographieData?.title || "D’où vient le Gange et où va-t-il ?"} 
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
              {geographieData?.title || "D’où vient le Gange et où va-t-il ?"}
            </h2>
          )}
          <div style={getStyleObj(geographieTheme?.content)}>
            <p style={getStyleObj(geographieTheme?.desc1)}>
              {geographieData?.desc1 || "La Bhagirathi prend naissance dans le secteur du glacier de Gangotri. À Devprayag, elle rejoint l’Alaknanda : le fleuve porte alors le nom de Ganga. Son cours est généralement donné à environ 2 525 km jusqu’au golfe du Bengale. Ses nombreux affluents et les différentes branches du delta composent un système beaucoup plus vaste que le seul parcours touristique."}
            </p>
            <p style={getStyleObj(geographieTheme?.desc2)}>
              {geographieData?.desc2 || "Il traverse notamment l’Uttarakhand, l’Uttar Pradesh, le Bihar et le Bengale occidental, avec une portion qui borde le Jharkhand. Ce n’est donc pas un État unique, et lui attribuer une superficie d’État n’aurait pas de sens. Rishikesh et Haridwar sont en Uttarakhand ; Varanasi en Uttar Pradesh ; Patna au Bihar ; Kolkata au Bengale occidental."}
            </p>
            <p style={getStyleObj(geographieTheme?.desc3)}>
              {geographieData?.desc3 || "Kolkata se trouve sur le Hooghly, une branche du système du Gange. Plus à l’est, le cours principal poursuit son chemin vers le Bangladesh, où il est appelé Padma. Entre Rishikesh et Kolkata, les distances sont considérables. Train, avion et route peuvent se combiner : « suivre le Gange » ne signifie pas naviguer sans interruption de ville en ville."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"histoire"}
          style={getStyleObj(histoireTheme?.section)}
        >
          {histoireData?.image || !histoireData ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(histoireTheme?.heading)}>
              <h2 style={getStyleObj(histoireTheme?.title)}>
                {histoireData?.title || "Une histoire de savoirs, de villes et de croyances."}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(histoireTheme?.photo)}>
                <img 
                  src={histoireData?.image || "/varanasi-opt-1600.webp"} 
                  alt={histoireData?.imageAlt || histoireData?.caption || "Les ghats de Varanasi, entre histoire et vie quotidienne."} 
                  width={"1599"} 
                  height={"1064"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  srcSet={`${histoireData?.image || "/varanasi-opt-1600.webp"} 1599w`} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(histoireTheme?.image)}
                />
                {(histoireData?.caption || (!histoireData && "Les ghats de Varanasi, entre histoire et vie quotidienne.")) && (
                  <figcaption style={getStyleObj(histoireTheme?.caption)}>
                    {histoireData?.caption || "Les ghats de Varanasi, entre histoire et vie quotidienne."}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <div className={"destination-chapter-heading"} style={{ display: 'block', ...(getStyleObj(histoireTheme?.heading) || {}) }}>
              <h2 style={getStyleObj(histoireTheme?.title)}>
                {histoireData?.title || "Une histoire de savoirs, de villes et de croyances."}
              </h2>
            </div>
          )}
          <div style={getStyleObj(histoireTheme?.content)}>
            <p style={getStyleObj(histoireTheme?.desc1)}>
              {histoireData?.desc1 || "Les plaines du Gange ont favorisé agriculture, échanges et développement de grands centres politiques. Le Magadha, dans l’actuel Bihar et les régions voisines, occupe une place importante dans l’histoire des royaumes et empires anciens. Pataliputra, dont Patna est l’héritière, a notamment été une capitale des Maurya puis des Gupta."}
            </p>
            <p style={getStyleObj(histoireTheme?.desc2)}>
              {histoireData?.desc2 || "Varanasi, également appelée Bénarès ou Kashi, est une ancienne cité de pèlerinage liée à Shiva et un centre de savoirs et d’arts. À proximité, Sarnath est associé au premier enseignement du Bouddha après son éveil. Ces traditions coexistent avec des histoires musulmanes, sikhes et d’autres communautés : les rives du fleuve sont culturellement diverses."}
            </p>
            <p style={getStyleObj(histoireTheme?.desc3)}>
              {histoireData?.desc3 || "À l’époque coloniale, Calcutta devient un centre politique et commercial majeur, puis un foyer de vie intellectuelle et artistique bengalie. Son patrimoine porte à la fois cette période et les transformations de l’Inde moderne. Comprendre le voyage demande de passer des monuments aux habitants : musiciens, tisserands, étudiants, commerçants et artistes continuent d’écrire l’histoire des villes."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide destination-city-chapter"} 
          id={"lieux"}
          style={getStyleObj(lieuxTheme?.section)}
        >
          {lieuxData?.image || !lieuxData ? (
            <div className={"destination-chapter-heading"} style={getStyleObj(lieuxTheme?.heading)}>
              <h2 style={getStyleObj(lieuxTheme?.title)}>
                {lieuxData?.title || "Les étapes et ce qu’elles permettent de découvrir."}
              </h2>
              <figure className={"destination-chapter-photo"} style={getStyleObj(lieuxTheme?.photo)}>
                <img 
                  src={lieuxData?.image || "/destination-kolkata-1200.webp"} 
                  alt={lieuxData?.imageAlt || lieuxData?.caption || "Kolkata : découvrir une autre histoire du Bengale."} 
                  width={"1200"} 
                  height={"874"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  srcSet={`${lieuxData?.image || "/destination-kolkata-1200.webp"} 1200w`} 
                  sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                  style={getStyleObj(lieuxTheme?.image)}
                />
                {(lieuxData?.caption || (!lieuxData && "Kolkata : découvrir une autre histoire du Bengale.")) && (
                  <figcaption style={getStyleObj(lieuxTheme?.caption)}>
                    {lieuxData?.caption || "Kolkata : découvrir une autre histoire du Bengale."}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <div className={"destination-chapter-heading"} style={{ display: 'block', ...(getStyleObj(lieuxTheme?.heading) || {}) }}>
              <h2 style={getStyleObj(lieuxTheme?.title)}>
                {lieuxData?.title || "Les étapes et ce qu’elles permettent de découvrir."}
              </h2>
            </div>
          )}
          <div style={getStyleObj(lieuxTheme?.content)}>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city1_title || "Rishikesh : yoga, rives et pied de l’Himalaya."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city1_desc || "Ashrams, promenades et cérémonies du soir côtoient une ville animée. Une séance de yoga avec un enseignant choisi peut convenir aux débutants, sans transformer quelques heures de découverte en retraite. Le site lié au séjour des Beatles raconte une autre période de son histoire. Les activités sur le fleuve dépendent de la saison et des opérateurs autorisés."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city2_title || "Haridwar : une ville de pèlerinage à comprendre."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city2_desc || "Les ghats, notamment Har Ki Pauri, accueillent bains rituels et cérémonies. La visite gagne à être accompagnée pour comprendre les gestes et savoir où se placer. Marchés, offrandes et petites échoppes complètent la découverte. Les grandes fêtes peuvent attirer beaucoup de monde : dates, circulation et confort sont à anticiper plutôt qu’à découvrir le jour de l’arrivée."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city3_title || "Varanasi : marcher, observer et écouter."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city3_desc || "Les ghats se découvrent à pied et, lorsque les conditions le permettent, en bateau au début du jour. Les ruelles, le temple Kashi Vishwanath selon ses conditions d’accès et les marchés donnent plusieurs lectures de la cité. L’aarti du soir est un rite religieux très fréquenté. Il est préférable d’alterner cette intensité avec des moments calmes, un atelier ou une rencontre musicale."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city4_title || "Sarnath : une autre relation au silence."}
              </h3>https://commons.wikimedia.org/wiki/File:Victoria_Memorial,_Kolkata_-_West_facade_01.jpg
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city4_desc || "À quelques kilomètres de Varanasi, Sarnath présente vestiges, stupas et lieux de pratique bouddhique. Le musée archéologique, lorsqu’il est ouvert, donne des repères sur les sculptures et les périodes. Une visite explique le contexte du premier enseignement du Bouddha et l’évolution du site. Sarnath complète Varanasi ; ce n’est pas un simple arrêt photographique."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city5_title || "Patna, Nalanda et le Bihar : retrouver les centres de savoir."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city5_desc || "Patna permet d’approcher l’histoire de Pataliputra, ses musées et le patrimoine sikh de Takht Sri Patna Sahib. Nalanda et Rajgir peuvent constituer des excursions ou des étapes complémentaires, avec des temps de route à prévoir. Bodhgaya se situe aussi au Bihar, mais n’est pas sur le Gange : son intérêt bouddhique justifie un détour spécifique, pas une confusion géographique."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city6_title || "Kolkata : architecture, littérature et ateliers."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city6_desc || "Le Victoria Memorial, les quartiers anciens, le marché aux fleurs et les rues autour de College Street offrent des regards différents sur la ville. À Kumartuli, les ateliers de statues se visitent avec tact et en respectant le travail en cours. Durga Puja peut transformer la ville en période de fête ; les dates et les conditions d’un séjour se préparent longtemps à l’avance."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city7_title || "Le Bengale au-delà de Kolkata."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city7_desc || "Chandannagar permet de découvrir un héritage français sur le Hooghly ; Serampore conserve d’autres traces européennes. Les Sundarbans proposent un milieu de mangrove et une approche naturaliste distincte, avec une organisation dédiée et sans promesse d’observer un tigre. Ces extensions ne se ressemblent pas : l’histoire des villes, les villages et la nature demandent des choix et du temps."}
              </p>
            </article>
            {lieuxData?.city8_title && (
              <article style={getStyleObj(lieuxTheme?.article)}>
                <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                  {lieuxData.city8_title}
                </h3>
                <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                  {lieuxData.city8_desc}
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
                    src={card.image || "/varanasi-opt-960.webp"}
                    alt={card.alt || card.title}
                    loading={"lazy"}
                    width={"1936"}
                    height={"1288"}
                    decoding={"async"}
                    srcSet={`${card.image || "/varanasi-opt-960.webp"} 960w`}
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
              {saveursData?.title || "Des goûts qui changent avec le fleuve."}
            </h2>
            <figure className={"destination-chapter-photo destination-meal-photo"} style={getStyleObj(saveursTheme?.photo)}>
              <img 
                src={saveursData?.image || "/meal-gange-spiritualite-1200.webp"} 
                srcSet={`${saveursData?.image || "/meal-gange-spiritualite-1200.webp"} 1200w`} 
                sizes={"(max-width: 700px) calc(100vw - 44px), 40vw"} 
                alt={saveursData?.imageAlt || "Khasta kachori et aloo sabzi, une spécialité végétarienne de l’Uttar Pradesh."} 
                width={"1200"} 
                height={"800"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(saveursTheme?.image)}
              />
              <figcaption style={getStyleObj(saveursTheme?.caption)}>
                {saveursData?.caption || "Khasta kachori et aloo sabzi, une spécialité végétarienne de l’Uttar Pradesh."}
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
                  <a href={"https://commons.wikimedia.org/wiki/File:Aloo_ki_sabji_with_Kachori.JPG"} target={"_blank"} rel={"noopener noreferrer"}>
                    {"Photo : Shobhit Dwivedi · CC BY-SA 4.0 · format WebP"}
                  </a>
                )}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(saveursTheme?.content)}>
            <p style={getStyleObj(saveursTheme?.desc1)}>
              {saveursData?.desc1 || "À Rishikesh et dans les secteurs de pèlerinage, la cuisine végétarienne tient une place importante : thalis, lentilles, pains et petites préparations sucrées donnent des premiers repères. À Varanasi, les kachoris, le sabzi, les douceurs et certaines préparations saisonnières racontent une culture culinaire urbaine. Un parcours de dégustation choisi avec soin est plus utile qu’une succession d’échoppes."}
            </p>
            <p style={getStyleObj(saveursTheme?.desc2)}>
              {saveursData?.desc2 || "Au Bihar, le litti chokha associe boules de pâte farcies et légumes préparés. Au Bengale, poissons, riz, moutarde et douceurs offrent d’autres saveurs ; le mishti doi et les pâtisseries au lait sont des découvertes possibles. Les tables végétariennes restent accessibles. Nous tenons compte des allergies et sélectionnons des lieux adaptés : l’envie de goûter n’impose ni piment fort ni alimentation inhabituelle à chaque repas."}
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
              {vieLocaleData?.title || "Approcher les rites et la vie des quartiers."}
            </h2>
            <figure className={"destination-chapter-photo destination-culture-photo"} style={getStyleObj(vieLocaleTheme?.photo1)}>
              <img 
                src={vieLocaleData?.image1 || "/culture-gange-spiritualite-1200.webp"} 
                srcSet={`${vieLocaleData?.image1 || "/culture-gange-spiritualite-1200.webp"} 1200w`} 
                sizes={"(max-width: 700px) calc(100vw - 44px), 44vw"} 
                alt={vieLocaleData?.image1Alt || "Un artisan de Kumartuli prépare les statues de Durga à Kolkata."} 
                width={"1200"} 
                height={"749"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(vieLocaleTheme?.image1)}
              />
              <figcaption style={getStyleObj(vieLocaleTheme?.caption1)}>
                {vieLocaleData?.caption1 || "Un artisan de Kumartuli prépare les statues de Durga à Kolkata."}
                {vieLocaleData?.creditText1 && (
                  vieLocaleData?.creditLink1 ? (
                    <a href={vieLocaleData.creditLink1} target={"_blank"} rel={"noopener noreferrer"}>
                      {vieLocaleData.creditText1}
                    </a>
                  ) : (
                    <span>{vieLocaleData.creditText1}</span>
                  )
                )}
                {!vieLocaleData?.creditText1 && (
                  <a href={"https://commons.wikimedia.org/wiki/File:Durga_Idols_at_Kumartuli_(16372138401).jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                    {"Photo : Mike Prince · CC BY 2.0 · format WebP"}
                  </a>
                )}
              </figcaption>
            </figure>
            {vieLocaleData?.image2 && (
              <figure className={"destination-chapter-photo destination-culture-photo"} style={getStyleObj(vieLocaleTheme?.photo2)}>
                <img 
                  src={vieLocaleData.image2} 
                  alt={vieLocaleData?.image2Alt || "Culture et traditions"} 
                  width={"1200"} 
                  height={"873"} 
                  loading={"lazy"} 
                  decoding={"async"} 
                  style={getStyleObj(vieLocaleTheme?.image2)}
                />
                {vieLocaleData?.caption2 && (
                  <figcaption style={getStyleObj(vieLocaleTheme?.caption2)}>
                    {vieLocaleData.caption2}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
          <div style={getStyleObj(vieLocaleTheme?.content)}>
            <p style={getStyleObj(vieLocaleTheme?.desc1)}>
              {vieLocaleData?.desc1 || "Varanasi est connue pour ses soieries et ses traditions musicales. Une visite d’atelier aide à comprendre les techniques, les temps de fabrication et les conditions du travail. À Kolkata, littérature, cafés, ateliers et quartiers commerçants permettent de voir une ville actuelle autant qu’un patrimoine colonial. Les rencontres sont choisies en fonction de vos intérêts et de l’accord de ceux qui accueillent."}
            </p>
            <p style={getStyleObj(vieLocaleTheme?.desc2)}>
              {vieLocaleData?.desc2 || "Sur les ghats, certains gestes relèvent de la prière, d’autres du deuil ou de la vie quotidienne. Les crémations ne sont pas un spectacle ; ne photographiez pas les personnes endeuillées ni les rites funéraires. Demandez l’autorisation pour les portraits et suivez les règles des temples. Notre rôle est de donner des clés de compréhension sans vous imposer une croyance ou mettre en scène l’intimité des habitants."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"preparer"}
          style={getStyleObj(preparerTheme?.section)}
        >
          <h2 style={getStyleObj(preparerTheme?.title)}>
            {preparerData?.title || "Composer un voyage cohérent."}
          </h2>
          <div style={getStyleObj(preparerTheme?.content)}>
            <p style={getStyleObj(preparerTheme?.desc1)}>
              {preparerData?.desc1 || "Octobre à mars est souvent adapté aux villes des plaines, tandis que Rishikesh demande aussi de tenir compte des conditions de l’Uttarakhand. Les mois d’été peuvent être très chauds ; la mousson change le niveau du fleuve et les possibilités de navigation. Brouillard hivernal, grands rassemblements et fêtes peuvent modifier déplacements et visites. Chaque étape a ses contraintes propres."}
            </p>
            <p style={getStyleObj(preparerTheme?.desc2)}>
              {preparerData?.desc2 || "Une semaine à une dizaine de jours peut se concentrer sur Rishikesh, Haridwar et Varanasi, selon les liaisons. Pour aller jusqu’à Patna et Kolkata, une durée plus généreuse permet de garder des journées de découverte. Le programme « Aux sources du Gange » est une introduction aux villes du haut cours : il ne comprend pas automatiquement le glacier de Gaumukh. Une vraie approche des sources en montagne demande une proposition distincte."}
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
                { label: "Le cours du Gange", url: "https://nmcg.nic.in/courseofganga.aspx", external: true },
                { label: "Rishikesh", url: "https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh", external: true },
                { label: "Varanasi", url: "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi", external: true },
                { label: "Kolkata", url: "https://www.incredibleindia.gov.in/en/west-bengal/kolkata", external: true },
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
            href={ctaData?.buttonLink || "/creer-mon-voyage?envie=Rishikesh%20%C2%B7%20Varanasi%20%C2%B7%20Bengale"}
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
          <div className={"footer-meta"}>
            <p>
              {"© 2026 Indeora Voyages Private Limited · Tous droits réservés"}
            </p>
            <a href={"https://www.indeoravoyages.com"} target={"_blank"} rel={"noopener"}>
              {"indeoravoyages.com"}
            </a>
            <span>
              {"FR · Français"}
            </span>
          </div>
          <nav className={"footer-legal-nav"} aria-label={"Informations et liens légaux"}>
            <a href={"/plan-du-site"}>
              {"Plan du site"}
            </a>
            <a href={"/conditions-de-voyage"}>
              {"Conditions de vente"}
            </a>
            <a href={"/cookies"}>
              {"Cookies"}
            </a>
            <a href={"/mentions-legales-cgu"}>
              {"Mentions légales & CGU"}
            </a>
            <button type={"button"} className={"cookie-settings-link"}>
              {"Préférences cookies"}
            </button>
          </nav>
        </div>
        <details className={"credits"}>
          <summary>
            {"Crédits photographiques"}
          </summary>
          <p>
            {"Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être."}
          </p>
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
