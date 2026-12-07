import type { Metadata } from "next";

import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Voyage au Rajasthan : histoire, villes et culture | Indeora",
  description:
    "Comprendre le Rajasthan : histoire, géographie, villes incontournables, cuisine, artisanat et vie locale. Deux idées de circuits privés à découvrir.",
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
      link: "/rajasthan",
      image: "/jaipur-opt-960.webp",
      alt: "De palais en villages",
      eyebrow: "15 jours suggérés",
      title: "De palais en villages",
      desc: "Le Rajasthan emblématique, à votre rythme.",
      linkText: "Découvrir ce voyage"
    },
    {
      link: "/rajasthan-rural",
      image: "/guide-reference-opt-942.webp",
      alt: "Le Rajasthan rural",
      eyebrow: "Voyage à personnaliser",
      title: "Le Rajasthan rural",
      desc: "Désert, villages et paysages sauvages.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-nord.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-nord.html\", \"name\": \"Voyage au Rajasthan : histoire, villes et culture | Indeora\", \"description\": \"Comprendre le Rajasthan : histoire, géographie, villes incontournables, cuisine, artisanat et vie locale. Deux idées de circuits privés à découvrir.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}, \"keywords\": \"voyage Rajasthan, histoire Rajasthan, que visiter au Rajasthan, culture Rajasthan, Inde du Nord\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Destinations\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destinations.html\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Rajasthan & Inde du Nord\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/inde-du-nord.html\"}]}]}" }} />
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
            <a href={"/"}>
              {heroData?.breadcrumbHome || "Accueil"}
            </a>
            <span>
              {"/"}
            </span>
            <a href={"/destinations"}>
              {heroData?.breadcrumbDestinations || "Destinations"}
            </a>
            <span>
              {"/"}
            </span>
            <span>
              {heroData?.breadcrumbText || "Rajasthan & Inde du Nord"}
            </span>
          </nav>
          <img
            src={heroData?.image || "/jaipur-opt-1600.webp"}
            alt={heroData?.imageAlt || "Le Rajasthan, mémoire des royaumes."}
            width={"4032"}
            height={"3024"}
            decoding={"async"}
            fetchPriority={"high"}
            srcSet={`${heroData?.image || "/jaipur-opt-1600.webp"} 1600w`}
            sizes={"100vw"}
            style={getStyleObj(heroTheme?.image)}
          />
          <div style={getStyleObj(heroTheme?.content)}>
            <p className={"eyebrow"} style={getStyleObj(heroTheme?.eyebrow)}>
              {heroData?.eyebrow || "DESTINATION · Forteresses, villes peintes et routes du désert."}
            </p>
            <h1 style={getStyleObj(heroTheme?.title)}>
              {heroData?.title ? (
                heroData.title.includes(',') ? (
                  <>
                    {heroData.title.split(',')[0]},
                    <br />
                    {heroData.title.split(',').slice(1).join(',')}
                  </>
                ) : (
                  heroData.title
                )
              ) : (
                <>
                  {"Le Rajasthan,"}
                  <br />
                  {"mémoire des royaumes."}
                </>
              )}
            </h1>
            <p style={getStyleObj(heroTheme?.desc)}>
              {heroData?.desc || "Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien."}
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
        <section className={"page-text section destination-guide"} id={"comprendre"} style={getStyleObj(regionTheme?.section)}>
          <div className={"destination-chapter-heading"} style={getStyleObj(regionTheme?.heading)}>
            <h2 style={getStyleObj(regionTheme?.title)}>
              {regionData?.title || "Qu’est-ce que le Rajasthan ?"}
            </h2>
            <figure className={"destination-chapter-photo"} style={getStyleObj(regionTheme?.photo)}>
              <img
                src={regionData?.image || "/guide-reference-opt-942.webp"}
                alt={regionData?.imageAlt || "Une rencontre accompagnée au Rajasthan."}
                width={"942"}
                height={"698"}
                loading={"lazy"}
                decoding={"async"}
                srcSet={`${regionData?.image || "/guide-reference-opt-942.webp"} 942w`}
                sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"}
                style={getStyleObj(regionTheme?.image)}
              />
              <figcaption style={getStyleObj(regionTheme?.caption)}>
                {regionData?.caption || "Une rencontre accompagnée au Rajasthan."}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(regionTheme?.content)}>
            <p style={getStyleObj(regionTheme?.desc1)}>
              {regionData?.desc1 || "Le Rajasthan se situe dans le nord-ouest de l’Inde. Son nom évoque le « pays des rois », mais ses palais ne racontent qu’une partie de son histoire : marchands, artisans, agriculteurs, musiciens et communautés rurales ont aussi façonné cette région. On vient pour ses forteresses et ses villes anciennes ; on y reste volontiers pour les ruelles, les marchés et les paysages entre deux étapes."}
            </p>
            <p style={getStyleObj(regionTheme?.desc2)}>
              {regionData?.desc2 || "C’est une bonne porte d’entrée pour une première découverte culturelle de l’Inde. L’architecture se lit facilement, les villes ont chacune leur caractère et les expériences peuvent varier : un musée le matin, un atelier de textile l’après-midi, puis une promenade au calme. Un parcours équilibré laisse le temps de comprendre les lieux plutôt que d’enchaîner les monuments."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"geographie"}
          style={getStyleObj(geographieTheme?.section)}
        >
          <div className={geographieData?.image ? "destination-chapter-heading" : ""} style={getStyleObj(geographieTheme?.heading)}>
            <h2 style={getStyleObj(geographieTheme?.title)}>
              {geographieData?.title || "Un grand État, entre désert et montagnes."}
            </h2>
            {geographieData?.image && (
              <figure className={"destination-chapter-photo"} style={getStyleObj(geographieTheme?.photo)}>
                <img
                  src={geographieData.image}
                  alt={geographieData?.imageAlt || geographieData?.title || "Section Géographique"}
                  width={"942"}
                  height={"698"}
                  loading={"lazy"}
                  decoding={"async"}
                  style={getStyleObj(geographieTheme?.image)}
                />
                {geographieData?.caption && (
                  <figcaption style={getStyleObj(geographieTheme?.caption)}>
                    {geographieData.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
          <div style={getStyleObj(geographieTheme?.content)}>
            <p style={getStyleObj(geographieTheme?.desc1)}>
              {geographieData?.desc1 || "Avec environ 342 000 km², le Rajasthan est le plus grand État indien par sa superficie. Jaipur est sa capitale. Il partage ses frontières avec cinq États : le Punjab au nord, l’Haryana et l’Uttar Pradesh au nord-est, le Madhya Pradesh à l’est et au sud-est, et le Gujarat au sud-ouest. À l’ouest et au nord-ouest, il possède une frontière internationale avec le Pakistan."}
            </p>
            <p style={getStyleObj(geographieTheme?.desc2)}>
              {geographieData?.desc2 || "Le Thar occupe une grande partie de l’ouest : dunes, terrains pierreux, villages et cultures adaptées à un milieu sec. La chaîne des Aravalli traverse l’État et donne au sud des reliefs, des vallées et des paysages plus verts. Le Rajasthan n’est donc pas un désert uniforme. Les lacs d’Udaipur, les collines de Ranakpur et les forêts de Ranthambore proposent des ambiances très différentes."}
            </p>
            <p style={getStyleObj(geographieTheme?.desc3)}>
              {geographieData?.desc3 || "Delhi et Agra ne sont pas au Rajasthan. Delhi est un territoire de la capitale nationale ; Agra appartient à l’Uttar Pradesh. On les associe souvent au Rajasthan pour relier l’histoire moghole, le Taj Mahal et les anciennes cours rajputes. Cette combinaison constitue un voyage dans le Nord, et non une visite d’un seul État."}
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
              {histoireData?.title || "Quelques repères pour lire son histoire."}
            </h2>
            <figure className={"destination-chapter-photo"} style={getStyleObj(histoireTheme?.photo)}>
              <img 
                src={histoireData?.image || "/taj-opt-1600.webp"} 
                alt={histoireData?.imageAlt || "Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord."} 
                width={"1600"} 
                height={"1060"} 
                loading={"lazy"} 
                decoding={"async"} 
                srcSet={histoireData?.image ? undefined : "/taj-opt-480.webp 480w, /taj-opt-960.webp 960w, /taj-opt-1600.webp 1600w"} 
                sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                style={getStyleObj(histoireTheme?.image)}
              />
              <figcaption style={getStyleObj(histoireTheme?.caption)}>
                {histoireData?.caption || "Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord."}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(histoireTheme?.content)}>
            <p style={getStyleObj(histoireTheme?.desc1)}>
              {histoireData?.desc1 || "Bien avant les palais actuels, la région accueillait des communautés agricoles et des échanges commerciaux. Kalibangan, dans le nord du Rajasthan, témoigne de la civilisation de l’Indus. Les routes caravanières ont ensuite relié le désert aux grands marchés du sous-continent, créant des richesses dont les demeures marchandes gardent la trace."}
            </p>
            <p style={getStyleObj(histoireTheme?.desc2)}>
              {histoireData?.desc2 || "Au Moyen Âge, plusieurs dynasties rajputes développent leurs royaumes. Le Mewar, autour de Chittorgarh puis d’Udaipur, et le Marwar, autour de Jodhpur, possèdent des histoires distinctes. Les forteresses protègent des territoires, mais abritent aussi des palais, des temples et une vie de cour. Les relations avec les souverains moghols mêlent selon les périodes alliances, mariages politiques et conflits."}
            </p>
            <p style={getStyleObj(histoireTheme?.desc3)}>
              {histoireData?.desc3 || "À partir du XIXe siècle, les États princiers conservent leurs souverains sous la prépondérance britannique. Après l’indépendance de l’Inde en 1947, leur intégration construit progressivement le Rajasthan moderne. Le 30 mars 1949 est une date majeure de cette union ; les ajustements territoriaux se poursuivent ensuite. Les palais devenus musées ou hôtels permettent aujourd’hui d’approcher ce passé, sans oublier la société contemporaine qui les entoure."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide destination-city-chapter"} 
          id={"lieux"}
          style={getStyleObj(lieuxTheme?.section)}
        >
          <div className={"destination-chapter-heading"} style={getStyleObj(lieuxTheme?.heading)}>
            <h2 style={getStyleObj(lieuxTheme?.title)}>
              {lieuxData?.title || "Les villes et les lieux à découvrir."}
            </h2>
            <figure className={"destination-chapter-photo"} style={getStyleObj(lieuxTheme?.photo)}>
              <img 
                src={lieuxData?.image || "/jaipur-opt-1600.webp"} 
                alt={lieuxData?.imageAlt || "Le Hawa Mahal, au cœur de Jaipur."} 
                width={"1600"} 
                height={"1200"} 
                loading={"lazy"} 
                decoding={"async"} 
                srcSet={lieuxData?.image ? undefined : "/jaipur-opt-480.webp 480w, /jaipur-opt-960.webp 960w, /jaipur-opt-1600.webp 1600w"} 
                sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                style={getStyleObj(lieuxTheme?.image)}
              />
              <figcaption style={getStyleObj(lieuxTheme?.caption)}>
                {lieuxData?.caption || "Le Hawa Mahal, au cœur de Jaipur."}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(lieuxTheme?.content)}>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city1_title || "Jaipur : urbanisme, palais et savoir-faire."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city1_desc || "Fondée en 1727 par Sawai Jai Singh II, Jaipur est une capitale planifiée. Le City Palace raconte la vie de cour ; le Jantar Mantar montre l’importance de l’astronomie ; le Hawa Mahal permet de comprendre une architecture pensée pour regarder la rue. À proximité, Amber relie fortifications et décors de palais. Les bazars et les ateliers de bijoux ou d’impression textile complètent les visites."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city2_title || "Jodhpur : le Marwar autour de Mehrangarh."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city2_desc || "Le fort Mehrangarh domine la vieille ville et présente armes, peintures et objets de cour. En contrebas, ruelles et maisons bleues conduisent aux marchés autour de la tour de l’horloge. Jaswant Thada offre une autre lecture de l’architecture funéraire royale. Dans les environs, une visite préparée avec des habitants permet de découvrir poterie, tissage et modes de vie ruraux."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city3_title || "Udaipur : les lacs et l’histoire du Mewar."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city3_desc || "Le City Palace surplombe le lac Pichola. Le temple Jagdish, les petites rues et les ateliers de peinture miniature invitent à marcher entre deux visites. Une sortie sur le lac dépend des conditions du jour. Udaipur convient aux voyageurs qui souhaitent mêler patrimoine, promenades et temps libre, avec au moins deux nuits pour éviter une découverte trop rapide."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city4_title || "Bikaner : une ville du désert qui se vit à pied."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city4_desc || "Le fort Junagarh se distingue par ses cours et ses décors, tandis que la vieille ville conserve havelis, temples jaïns et commerces. Bikaner est aussi connue pour ses spécialités salées et sa peinture miniature. Les environs ouvrent sur les villages et les paysages du Thar. C’est notre région d’ancrage : nous aimons y montrer le quotidien autant que les monuments."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city5_title || "Jaisalmer : une cité de grès dans le Thar."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city5_desc || "Le fort et les havelis témoignent des anciennes routes commerciales. Une partie de la cité fortifiée demeure habitée : on la visite en respectant ses résidents et la fragilité du patrimoine. Au-delà des excursions dans les dunes, les villages, les points d’eau et les musiques du désert donnent du sens à cette étape. L’éloignement demande de prévoir suffisamment de temps."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city6_title || "Shekhawati, Bundi et les étapes moins connues."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city6_desc || "Mandawa et Nawalgarh sont réputées pour leurs havelis peintes, héritage de familles marchandes. Bundi offre palais, peintures et puits à degrés. Chittorgarh éclaire l’histoire du Mewar ; Ranakpur permet de découvrir l’architecture jaïne. Pushkar et Ajmer rapprochent traditions hindoues et soufies. Ces étapes se choisissent selon vos intérêts, plutôt que comme une liste à compléter."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city7_title || "Delhi et Agra : comprendre le patrimoine du Nord."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city7_desc || "Delhi permet de relier le Qutb Minar, le tombeau de Humayun et les quartiers d’Old Delhi à la capitale contemporaine. À Agra, le Taj Mahal est un mausolée moghol ; le fort d’Agra éclaire la vie et le pouvoir de cette dynastie. Fatehpur Sikri peut compléter cette lecture selon le parcours. Ces étapes enrichissent un voyage au Rajasthan, mais demandent des nuits et du temps de transport supplémentaires : elles ne sont pas des excursions depuis Jaipur."}
              </p>
            </article>
            <article style={getStyleObj(lieuxTheme?.article)}>
              <h3 style={getStyleObj(lieuxTheme?.articleTitle)}>
                {lieuxData?.city8_title || "Nature : Ranthambore et Bharatpur."}
              </h3>
              <p style={getStyleObj(lieuxTheme?.articleDesc)}>
                {lieuxData?.city8_desc || "Ranthambore associe forêt, vestiges et observation de la faune, dont le tigre, sans garantie de rencontre. Le parc de Keoladeo, à Bharatpur, intéresse les amateurs d’oiseaux et de marche douce. Les saisons, les zones ouvertes et les disponibilités conditionnent les visites. Un safari ne remplace pas le temps nécessaire aux villes : il ajoute une autre dimension au parcours."}
              </p>
            </article>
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
                    src={card.image || "/jaipur-opt-960.webp"}
                    alt={card.alt || card.title}
                    loading={"lazy"}
                    width={"4032"}
                    height={"3024"}
                    decoding={"async"}
                    srcSet={`${card.image || "/jaipur-opt-960.webp"} 960w`}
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
              {saveursData?.title || "Ce que l’on peut goûter."}
            </h2>
            <figure className={"destination-chapter-photo destination-meal-photo"} style={getStyleObj(saveursTheme?.photo)}>
              <img 
                src={saveursData?.image || "/meal-inde-du-nord-1200.webp"} 
                srcSet={saveursData?.image ? undefined : "/meal-inde-du-nord-480.webp 480w, /meal-inde-du-nord-960.webp 960w, /meal-inde-du-nord-1200.webp 1200w"} 
                sizes={"(max-width: 700px) calc(100vw - 44px), 40vw"} 
                alt={saveursData?.imageAlt || "Dal baati churma du Rajasthan, servi avec chaach et sauce à l’ail."} 
                width={"1200"} 
                height={"675"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(saveursTheme?.image)}
              />
              <figcaption style={getStyleObj(saveursTheme?.caption)}>
                {saveursData?.caption || "Dal baati churma du Rajasthan, servi avec chaach et sauce à l’ail."}
                {saveursData?.creditText && (
                  saveursData?.creditLink ? (
                    <a href={saveursData.creditLink} target={"_blank"} rel={"noopener noreferrer"} style={getStyleObj(saveursTheme?.creditLink)}>
                      {saveursData.creditText}
                    </a>
                  ) : (
                    <span>{saveursData.creditText}</span>
                  )
                )}
                {!saveursData && (
                  <a href={"https://commons.wikimedia.org/wiki/File:Dal-Batti-Churma.jpg"} target={"_blank"} rel={"noopener noreferrer"}>
                    {"Photo : Rishabhbenganijain · CC BY-SA 4.0 · format WebP"}
                  </a>
                )}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(saveursTheme?.content)}>
            <p style={getStyleObj(saveursTheme?.desc1)}>
              {saveursData?.desc1 || "La cuisine reflète notamment la disponibilité limitée de l’eau dans l’ouest et les traditions des différentes communautés. Le dal baati churma associe lentilles, pains cuits et préparation sucrée. Les gatte sont faits de farine de pois chiche ; le ker sangri utilise des produits du désert. Les pains de millet, les kachoris et les préparations à base de lait offrent d’autres découvertes."}
            </p>
            <p style={getStyleObj(saveursTheme?.desc2)}>
              {saveursData?.desc2 || "Le laal maas est un plat de viande relevé, mais toute la cuisine du Rajasthan n’est pas très pimentée. Les tables végétariennes sont nombreuses. À Bikaner, les bhujias font partie des spécialités locales ; le ghevar accompagne certaines fêtes. Nous pouvons prévoir une découverte culinaire ou un repas chez l’habitant lorsqu’un accueil est organisé. Indiquez vos allergies et demandez une préparation adaptée à votre tolérance au piment."}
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
              {vieLocaleData?.title || "Rencontrer le Rajasthan vivant."}
            </h2>
            <figure className={"destination-chapter-photo"} style={getStyleObj(vieLocaleTheme?.photo1)}>
              <img 
                src={vieLocaleData?.image1 || "/artisan-reference-opt-946.webp"} 
                alt={vieLocaleData?.image1Alt || "L’impression au tampon : comprendre un savoir-faire par le geste."} 
                width={"946"} 
                height={"570"} 
                loading={"lazy"} 
                decoding={"async"} 
                srcSet={vieLocaleData?.image1 ? undefined : "/artisan-reference-opt-480.webp 480w, /artisan-reference-opt-946.webp 946w"} 
                sizes={"(max-width: 700px) calc(100vw - 44px), 38vw"} 
                style={getStyleObj(vieLocaleTheme?.image1)}
              />
              <figcaption style={getStyleObj(vieLocaleTheme?.caption1)}>
                {vieLocaleData?.caption1 || "L’impression au tampon : comprendre un savoir-faire par le geste."}
              </figcaption>
            </figure>
            <figure className={"destination-chapter-photo destination-culture-photo"} style={getStyleObj(vieLocaleTheme?.photo2)}>
              <img 
                src={vieLocaleData?.image2 || "/holi-opt-1600.webp"} 
                srcSet={vieLocaleData?.image2 ? undefined : "/holi-opt-480.webp 480w, /holi-opt-960.webp 960w, /holi-opt-1600.webp 1600w"} 
                sizes={"(max-width: 700px) calc(100vw - 44px), 44vw"} 
                alt={vieLocaleData?.image2Alt || "Holi : un moment de fête, de couleurs et de rencontres."} 
                width={"1600"} 
                height={"1067"} 
                loading={"lazy"} 
                decoding={"async"} 
                style={getStyleObj(vieLocaleTheme?.image2)}
              />
              <figcaption style={getStyleObj(vieLocaleTheme?.caption2)}>
                {vieLocaleData?.caption2 || "Holi : un moment de fête, de couleurs et de rencontres."}
              </figcaption>
            </figure>
          </div>
          <div style={getStyleObj(vieLocaleTheme?.content)}>
            <p style={getStyleObj(vieLocaleTheme?.desc1)}>
              {vieLocaleData?.desc1 || "Une démonstration d’impression au tampon, un atelier de poterie ou une conversation autour du thé permettent de relier un objet à celles et ceux qui le fabriquent. Les traditions musicales des Manganiyars et des Langas, les textiles et la peinture miniature sont des portes d’entrée vers la culture régionale. Les fêtes changent l’ambiance des villes, mais leurs dates et leur accès se vérifient pour chaque voyage."}
            </p>
            <p style={getStyleObj(vieLocaleTheme?.desc2)}>
              {vieLocaleData?.desc2 || "Les villages ne sont pas des décors. Une rencontre se prépare avec l’accord des personnes qui accueillent, dans un format qui respecte leur travail et leur intimité. Demandez avant de photographier, acceptez de ne pas entrer dans certains lieux et prenez le temps d’écouter. Un accompagnement local aide à comprendre les différences entre communautés sans les réduire à des clichés."}
            </p>
          </div>
        </section>
        <section 
          className={"page-text section destination-guide"} 
          id={"preparer"}
          style={getStyleObj(preparerTheme?.section)}
        >
          <h2 style={getStyleObj(preparerTheme?.title)}>
            {preparerData?.title || "Choisir la saison et le bon rythme."}
          </h2>
          <div style={getStyleObj(preparerTheme?.content)}>
            <p style={getStyleObj(preparerTheme?.desc1)}>
              {preparerData?.desc1 || "Pour un voyage culturel classique, octobre à mars offre généralement des températures plus agréables. Décembre et janvier peuvent être frais le matin et le soir. Avril à juin est souvent très chaud ; la mousson, principalement de juillet à septembre, transforme certains paysages et modifie les conditions de visite. Les parcs suivent leurs propres calendriers."}
            </p>
            <p style={getStyleObj(preparerTheme?.desc2)}>
              {preparerData?.desc2 || "Une dizaine de jours permet une sélection ; deux semaines ou davantage laissent mieux respirer un parcours avec Delhi, Agra et plusieurs villes du Rajasthan. Ajouter Jaisalmer allonge nettement les distances. Nous conseillons de choisir des priorités, d’alterner visites et temps libre, et de garder des haltes entre les grands sites. Consultez aussi notre guide pratique et notre page sur les saisons."}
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
                { label: "Rajasthan : géographie", url: "https://foundation.rajasthan.gov.in/Geography.aspx", external: true },
                { label: "Rajasthan : intégration historique", url: "https://foundation.rajasthan.gov.in/Post-Independence.aspx", external: true },
                { label: "Villes et patrimoine", url: "https://www.tourism.rajasthan.gov.in/tourist-destinations.html", external: true },
                { label: "Cuisine régionale", url: "https://foundation.rajasthan.gov.in/CuisineofRajasthan.aspx", external: true },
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
            href={ctaData?.buttonLink || "/creer-mon-voyage?envie=Forteresses,%20villes%20peintes%20et%20routes%20du%20d%C3%A9sert."}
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
              <span className={"why-illustration why-illustration-1"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box1_title || "Experts locaux"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box1_desc || "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-2"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box2_title || "Voyages sur mesure"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box2_desc || "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-3"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
              <h3 style={getStyleObj(whyTheme?.boxTitle)}>
                {whyData?.box3_title || "Guides privés"}
              </h3>
              <p style={getStyleObj(whyTheme?.boxDesc)}>
                {whyData?.box3_desc || "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>
            <article style={getStyleObj(whyTheme?.article)}>
              <span className={"why-illustration why-illustration-4"} aria-hidden={"true"} style={getStyleObj(whyTheme?.illustration)}>
              </span>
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
