export default function Page({ themeData, heroData, welcomeData, introData, collectionData, destinationsData, inspirationData, editorialData, feelingData, notebookData, detailsData, founderData, processData, reviewsData, numbersData, contactData, whyData }) {
    const hero = heroData || {
        eyebrow: 'INDEORA VOYAGES · AGENCE LOCALE FRANCOPHONE',
        title1: "L'Inde,",
        title2: 'intensément vôtre.',
        desc1: "Des palais à l'intimité d'un village.",
        desc2: "L'exception se vit, elle ne se ressemble pas.",
        btnText: 'Explorer les itinéraires',
        btnLink: '/voyages',
        bgImage: '/hero-reference-opt-1600.webp',
    };

    const welcome = welcomeData || {
        postcardImg: '/postcard-natural.webp',
        promise1Img: '/promise-compass-sketch.png',
        promise1Title: 'Où vous voulez',
        promise1Desc: 'Des régions iconiques aux trésors méconnus, nous créons votre itinéraire idéal.',
        promise2Img: '/promise-calendar-sketch.png',
        promise2Title: 'Quand vous voulez',
        promise2Desc: 'Nous adaptons votre voyage au bon moment, selon vos envies.',
        promise3Img: '/promise-notebook-sketch.png',
        promise3Title: 'Comme vous aimez voyager',
        promise3Desc: 'Aventure, culture, nature ou bien-être : un voyage à votre image.',
    };

    const intro = introData || {
        title: "L'Inde, au-delà du premier regard.",
        paragraph1: "L'Inde attire par ses palais, ses paysages et ses traditions. Elle se découvre aussi dans un atelier, autour d'un thé, dans les rues d'une petite ville. Pour comprendre un lieu, il faut parfois ralentir, écouter et laisser une rencontre prendre sa place.",
        paragraph2: "Depuis 2012, j'accompagne des voyageurs francophones à travers l'Inde. Avec l'équipe Indeora, nous partageons notre connaissance du terrain pour vous aider à choisir vos régions, comprendre les étapes et préparer un voyage qui respecte votre curiosité et votre rythme.",
        authorText: "Vishnu Swami · Fondateur et guide francophone",
        authorLink: "/a-propos"
    };

    const col = collectionData || {
        eyebrow: "LA COLLECTION INDEORA",
        title1: "Trois voyages. ",
        title2: "Une infinité de possibles.",
        desc1: "Un point de départ, jamais un cadre figé.",
        desc2: "Chaque histoire s'écrit avec vous.",
        linkText: "Voir toute la collection",
        linkUrl: "/voyages",
        trip1: {
            url: "/rajasthan", img: "/jaipur-opt-960.webp", imgAlt: "Le Hawa Mahal à Jaipur", imgLabel: "RAJASTHAN",
            smallText: "15 JOURS · CULTURE & RENCONTRES", title: "De palais en villages", itinerary: "Delhi · Mandawa · Bikaner · Jodhpur · Udaipur · Jaipur · Agra", dataJourney: "rajasthan"
        },
        trip2: {
            url: "/parfums-du-sud", img: "/kerala-opt-960.webp", imgAlt: "Les backwaters bordés de palmiers au Kerala", imgLabel: "KERALA & TAMIL NADU",
            smallText: "12 JOURS · NATURE & CULTURE", title: "Les parfums du Sud", itinerary: "Chennai · Pondichéry · Madurai · Thekkady · Backwaters · Kochi", dataJourney: "sud"
        },
        trip3: {
            url: "/triangle-or-tigres", img: "/taj-opt-960.webp", imgAlt: "Le Taj Mahal et ses jardins à Agra", imgLabel: "TRIANGLE D'OR & FAUNE",
            smallText: "9 JOURS · PALAIS & VIE SAUVAGE", title: "Le Taj Mahal & les tigres", itinerary: "Delhi · Agra · Ranthambore · Pachewar · Jaipur", dataJourney: "triangle"
        }
    };

    const dests = destinationsData || {
        eyebrow: "UN PAYS. MILLE MONDES.",
        title1: "Quelle Inde ",
        title2: "vous appelle ?",
        linkText: "TOUTES LES DESTINATIONS",
        linkUrl: "/destinations",
        dest1: {
            url: "/inde-du-nord", img: "/jaipur-opt-960.webp", imgAlt: "Façade du Hawa Mahal à Jaipur",
            smallText: "01 / PALAIS & RENCONTRES", title: "Le Nord, royal.", subtitle: "Rajasthan & Triangle d'or"
        },
        dest2: {
            url: "/inde-du-sud", img: "/kerala-opt-960.webp", imgAlt: "Canaux et palmiers du Kerala",
            smallText: "02 / NATURE & CULTURES", title: "Le Sud, sensible.", subtitle: "Kerala & Tamil Nadu"
        },
        other1: { url: "/himalaya-ladakh", text: "Himalaya & Ladakh", rightText: "Grands espaces" },
        other2: { url: "/gange-spiritualite", text: "Le Gange & la spiritualité", rightText: "Cultures vivantes" }
    };

    const insp = inspirationData || {
        eyebrow: "LES SAISONS DE L'INDE",
        title1: "Une fête. ",
        title2: "Mille émotions.",
        desc: "Holi, Diwali, Onam : choisissez un moment qui vous touche, nous dessinons le voyage autour.",
        btnText: "Trouver mon inspiration",
        btnUrl: "/inspirations",
        img: "/holi-opt-960.webp",
        imgAlt: "Deux participantes à Holi entourées de poudres colorées",
        imgSubtitle: "Holi · Le printemps en couleurs",
        imgUrl: "/holi"
    };

    const edit = editorialData || {
        row1: {
            img: "/kerala-original-opt-770.webp",
            title: "Prendre le temps de découvrir.",
            desc1: "Prendre le temps d'un thé partagé, d'un marché qui s'éveille, d'un paysage qui ne demande rien d'autre que d'être regardé.",
            desc2: "Nous imaginons des voyages où le temps retrouve sa place, où chaque étape laisse la possibilité d'observer, d'échanger et de ressentir.",
            linkText: "Comprendre nos itinéraires",
            linkUrl: "/voyages"
        },
        row2: {
            img: "/artisan-reference-opt-946.webp",
            title: "Rencontrer une Inde vivante.",
            desc1: "Quitter les itinéraires tracés pour rencontrer les artisans, les familles et les lieux qui donnent une âme à l'Inde.",
            desc2: "Ce sont souvent les rencontres les plus simples qui deviennent les souvenirs les plus précieux : un atelier, une maison, un marché ou une conversation inattendue.",
            linkText: "Lire notre approche du voyage",
            linkUrl: "/esprit-indeora"
        }
    };

    const feel = feelingData || {
        eyebrow: "VOYAGER PAR ENVIE",
        title1: "Plus qu'un lieu. ",
        title2: "Une façon de ressentir.",
        desc1: "Ce que vous aimez vivre nous aide",
        desc2: "à dessiner ce que vous allez découvrir.",
        item1: { url: "/experiences", title: "Rencontrer.", desc: "Ateliers, marchés et savoir-faire.", tag: "Culture & rencontres" },
        item2: { url: "/yoga-ayurveda", title: "Respirer.", desc: "Du temps pour retrouver son rythme.", tag: "Yoga & bien-être" },
        item3: { url: "/triangle-or-tigres", title: "S'émerveiller.", desc: "Le patrimoine et la vie sauvage.", tag: "Nature & découverte" },
        item4: { url: "/parfums-du-sud", title: "Ralentir.", desc: "Au fil de l'eau, au gré des rencontres.", tag: "Voyager autrement" }
    };

    const notebook = notebookData || {
        eyebrow: "LE CARNET INDEORA · AVANT LE DÉPART",
        title1: "Comprendre l'Inde.",
        title2: " Puis trouver votre chemin.",
        desc: "Des réponses pour choisir avec confiance, à votre rythme. Commencez par les questions qui comptent pour vous.",
        item1: { url: "/quand-partir-inde", tag: "LES SAISONS", title: "Quand partir en Inde ?", desc: "Lire les repères par région avant de fixer vos dates.", linkText: "Consulter le guide" },
        item2: { url: "/premier-voyage-inde", tag: "LES PREMIERS REPÈRES", title: "Par où commencer ?", desc: "Choisir un parcours cohérent pour une première découverte.", linkText: "Lire nos conseils" },
        item3: { url: "/conseils-pratiques", tag: "LA PRÉPARATION", title: "Les questions du quotidien.", desc: "Organisation, communication et habitudes de voyage.", linkText: "Ouvrir le carnet pratique" }
    };

    const details = detailsData || {
        eyebrow: "LE VOYAGE SE JOUE DANS LES DÉTAILS",
        title: "Quand chaque choix trouve sa juste place.",
        desc: "Une halte bien placée, une adresse choisie avec soin,\nun itinéraire qui respire : ce sont les détails silencieux\nqui rendent un voyage inoubliable.",
        item1: { img: "/detail-rhythm.jpg", imgAlt: "Un train traverse les paysages de l'Inde", title: "Des étapes qui laissent du temps", desc: "Nous accordons les étapes aux saisons, aux distances et à votre manière de voyager, pour que chaque journée reste légère." },
        item2: { img: "/jaipur-opt-960.webp", imgAlt: "L'architecture de Jaipur, entre patrimoine et caractère", title: "Des nuits avec du caractère", desc: "Maisons de caractère, hôtels de charme et adresses choisies pour leur atmosphère, leur accueil et leur histoire." },
        item3: { img: "/guide-reference-opt-942.webp", imgAlt: "Un accompagnement attentif, au fil des découvertes", title: "Une organisation expliquée", desc: "Transferts, visites et temps libres s'enchaînent naturellement. Une organisation précise, pour un voyage qui semble évident." },
        ctaText: "PARLONS DE VOTRE VOYAGE",
        ctaUrl: "/creer-mon-voyage"
    };

    const founder = founderData || {
        img: "/vishnu-original-opt-960.webp",
        imgAlt: "Vishnu Swami au bureau Indeora",
        eyebrow: "VOTRE PREMIER LIEN AVEC L'INDE",
        title1: "Bonjour, ",
        title2: "je suis Vishnu.",
        desc1: "Je vis au Rajasthan et j'accompagne des voyageurs francophones en Inde depuis 2012. Mon envie : vous faire découvrir les lieux que vous rêvez de voir, et ceux que vous n'auriez pas trouvés seul.",
        desc2: "Avec Xavier, Priya et Shiv Lal, nous préparons votre voyage avec la même attention, de notre premier échange à votre retour.",
        name: "Vishnu Swami",
        role: "Fondateur · Indeora Voyages",
        ctaText: "ÉCHANGER AVEC NOTRE ÉQUIPE",
        ctaUrl: "mailto:bonjour@indeoravoyages.com?subject=Parlons%20de%20mon%20voyage"
    };

    const process = processData || {
        eyebrow: "LE SUR-MESURE, SIMPLEMENT",
        title1: "Vous rêvez. ",
        title2: "Nous dessinons.",
        ctaText: "COMMENÇONS LA CONVERSATION",
        ctaUrl: "/creer-mon-voyage",
        item1: { title: "À l'écoute de vos envies.", desc: "Vos envies, vos dates, vos compagnons de voyage. Nous commençons par vous écouter." },
        item2: { title: "Une proposition qui vous ressemble.", desc: "Étapes, rythme et adresses : nous affinons ensemble votre itinéraire et votre devis." },
        item3: { title: "L'Inde, avec nous à vos côtés.", desc: "Une équipe locale et une assistance francophone pendant votre voyage." }
    };

    const reviews = reviewsData || {
        eyebrow: "ILS ONT VÉCU L'INDE AVEC NOUS",
        title1: "Leurs voyages. ",
        title2: "Leurs mots.",
        googleText: "Lire les avis Google",
        googleUrl: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo",
        trustpilotText: "Lire les avis Trustpilot",
        trustpilotUrl: "https://fr.trustpilot.com/review/indeoravoyages.com",
        reviewsList: [
            { text: "Le guide et le chauffeur étaient tout aussi parfaits.", author: "Fanny Cabé", detail: "Kerala · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
            { text: "Un super séjour de 13 jours avec un groupe de 8 femmes.", author: "Marie Constans", detail: "Voyage en groupe · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
            { text: "15 jours merveilleusement préparés et guidés.", author: "Hélène Thiercelin", detail: "Voyage sur mesure · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
            { text: "Grâce à eux, nous avons vécu un voyage unique, authentique et parfaitement organisé.", author: "Carole Vidal", detail: "Hors des sentiers battus · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
            { text: "Tout a été parfait 🤩 Je recommande vivement 👍😊", author: "Olivia Ruiz", detail: "Bengale occidental · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
            { text: "Excellente agence de voyages je conseille entièrement.", author: "Daniela Cadenas León", detail: "Inde du Nord · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
            { text: "Vishnu est un guide très expérimenté et passionné", author: "Florence Thépot", detail: "Tamil Nadu & Kerala · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" },
            { text: "Sublime voyage avec Vishnu", author: "Sarah Morier", detail: "Découverte de l'Inde · Extrait d'un avis publié", link: "https://www.google.com/searchviewer/10?svid=CAwSHRIbCgNwdnESFENnMHZaeTh4TVhSa1kydzFkek0zGAo" }
        ]
    };

    const numbers = numbersData || {
        eyebrow: "INDEORA EN QUELQUES MOTS",
        item1: { title: "Depuis 2012", desc1: "Des voyages et des rencontres,", desc2: "depuis plus de dix ans." },
        item2: { title: "24h/24", desc1: "Une assistance francophone", desc2: "pendant votre voyage." },
        item3: { title: "100 % sur mesure", desc1: "Des itinéraires imaginés", desc2: "pour vous." },
        item4: { title: "France & Inde", desc1: "Deux cultures, une même", desc2: "passion du voyage." }
    };

    const contact = contactData || {
        noteGreeting: "À vous les voyageurs,",
        noteBody1: "Merci de faire de vos rêves une si belle réalité.",
        noteBody2: "L'Inde nous rappelle chaque jour l'essentiel :",
        noteBody3: "la richesse d'un voyage se trouve dans les rencontres.",
        noteSignoff1: "À bientôt en Inde,",
        noteSignoff2: "Vishnu & l'équipe Indeora",
        title1: "Et si l'Inde devenait ",
        title2: "votre histoire ?",
        subtitle: "Partagez vos envies. Nous imaginons la suite ensemble.",
        ctaText: "PARLONS DE VOTRE VOYAGE",
        ctaUrl: "/creer-mon-voyage"
    };

    const why = whyData || {
        eyebrow: "L'ATTENTION INDEORA",
        title1: "Pourquoi voyager ",
        title2: "avec Indeora ?",
        ctaText: "Rencontrer notre équipe",
        ctaUrl: "/a-propos",
        item1: { title: "Experts locaux", desc: "Nos spécialistes du voyage connaissent l'Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques." },
        item2: { title: "Voyages sur mesure", desc: "Chaque itinéraire est conçu autour de vos centres d'intérêt, de votre style de voyage et de votre rythme." },
        item3: { title: "Guides privés", desc: "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones." },
        item4: { title: "Assistance voyage 24h/24 et 7j/7", desc: "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci." }
    };

    const getSectionStyle = (theme) => {
        if (!theme) return {};
        const styles = {};
        if (theme.backgroundColor && theme.backgroundColor !== "transparent") styles.backgroundColor = theme.backgroundColor;
        if (theme.textColor) styles.color = theme.textColor;
        if (theme.fontFamily) styles.fontFamily = theme.fontFamily;
        if (theme.textAlignment) styles.textAlign = theme.textAlignment;
        if (theme.paddingTop) styles.paddingTop = `${theme.paddingTop}px`;
        if (theme.paddingBottom) styles.paddingBottom = `${theme.paddingBottom}px`;
        if (theme.paddingLeft) styles.paddingLeft = `${theme.paddingLeft}%`;
        if (theme.paddingRight) styles.paddingRight = `${theme.paddingRight}%`;
        if (theme.minHeight && theme.minHeight !== "0") styles.minHeight = `${theme.minHeight}px`;
        return styles;
    };

    const getHeadingStyle = (theme) => {
        if (!theme) return {};
        const styles = {};
        if (theme.headingColor) styles.color = theme.headingColor;
        if (theme.headingFontFamily) styles.fontFamily = theme.headingFontFamily;
        if (theme.headingFontSize) styles.fontSize = `${theme.headingFontSize}px`;
        if (theme.headingWeight) styles.fontWeight = theme.headingWeight;
        return styles;
    };

    const getEyebrowStyle = (theme) => {
        if (!theme) return {};
        const styles = {};
        if (theme.eyebrowColor) styles.color = theme.eyebrowColor;
        return styles;
    };
    
    const getParagraphStyle = (theme) => {
        if (!theme) return {};
        const styles = {};
        if (theme.textFontSize) styles.fontSize = `${theme.textFontSize}px`;
        return styles;
    };
    
    const getImageStyle = (theme) => {
        if (!theme) return {};
        const styles = {};
        if (theme.imageRadius && theme.imageRadius !== "0") styles.borderRadius = `${theme.imageRadius}px`;
        if (theme.imageFit) styles.objectFit = theme.imageFit;
        if (theme.imagePosition) styles.objectPosition = theme.imagePosition;
        return styles;
    };

    return (
        <>
            <a className="skip-link" href="#main-content">
                Aller au contenu
            </a>
            <main id="main-content">
                <section className="hero luxury-hero">
                    <img src={hero.bgImage} alt="Hero Background" width="1898" height="550" decoding="async" fetchPriority="high" srcSet={`${hero.bgImage} 1600w`} sizes="100vw" style={{ objectFit: 'cover' }} />
                    <div className="luxury-hero-copy">
                        <p className="eyebrow">
                            {hero.eyebrow}
                        </p>
                        <h1>
                            {hero.title1}
                            <br />
                            <em>
                                {hero.title2}
                            </em>
                        </h1>
                        <p>
                            {hero.desc1}
                            <br />
                            {hero.desc2}
                        </p>
                        <a className="hero-link" href={hero.btnLink}>
                            {hero.btnText}
                            <span aria-hidden="true">
                            </span>
                        </a>
                    </div>
                </section>
                <section className="welcome">
                    <img className="postcard-image" src={welcome.postcardImg} alt="Carte postale ancienne" width="880" height="567" decoding="async" loading="lazy" />
                    <div className="promises">
                        <div>
                            <img src={welcome.promise1Img} alt="" width="240" height="240" decoding="async" loading="lazy" />
                            <h3>
                                {welcome.promise1Title}
                            </h3>
                            <p>
                                {welcome.promise1Desc}
                            </p>
                        </div>
                        <div>
                            <img src={welcome.promise2Img} alt="" width="240" height="240" decoding="async" loading="lazy" />
                            <h3>
                                {welcome.promise2Title}
                            </h3>
                            <p>
                                {welcome.promise2Desc}
                            </p>
                        </div>
                        <div>
                            <img src={welcome.promise3Img} alt="" width="240" height="240" decoding="async" loading="lazy" />
                            <h3>
                                {welcome.promise3Title}
                            </h3>
                            <p>
                                {welcome.promise3Desc}
                            </p>
                        </div>
                    </div>
                </section>
                <section className="intro section original-introduction" style={{ ...getSectionStyle(themeData?.intro) }}>
                    <h2 style={{ ...getHeadingStyle(themeData?.intro) }}>
                        {intro.title}
                    </h2>
                    <p style={{ ...getParagraphStyle(themeData?.intro) }}>
                        {intro.paragraph1}
                    </p>
                    <p style={{ ...getParagraphStyle(themeData?.intro) }}>
                        {intro.paragraph2}
                    </p>
                    <a href={intro.authorLink} className="intro-author" style={{ color: themeData?.intro?.textColor || "inherit" }}>
                        {intro.authorText}
                    </a>
                </section>
                <section className="voyages section luxury-collection" id="voyages" style={{ ...getSectionStyle(themeData?.collection) }}>
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.collection) }}>
                                {col.eyebrow}
                            </p>
                            <h2 style={{ ...getHeadingStyle(themeData?.collection) }}>
                                {col.title1}
                                <em>
                                    {col.title2}
                                </em>
                            </h2>
                        </div>
                        <p style={{ ...getParagraphStyle(themeData?.collection) }}>
                            {col.desc1}
                            <br />
                            {col.desc2}
                            <br />
                            <a className="text-link" href={col.linkUrl} style={{ color: themeData?.collection?.textColor || "inherit" }}>
                                {col.linkText}
                            </a>
                        </p>
                    </div>
                    <p className="mobile-collection-hint">
                        {"3 idées de voyage "}
                        <span aria-hidden="true">
                            · Faites glisser →
                        </span>
                    </p>
                    <div className="trip-grid" aria-label="Trois idées de voyage à découvrir" tabIndex="0">
                        {[col.trip1, col.trip2, col.trip3].map((trip, idx) => (
                            <article key={idx} id={trip.dataJourney === 'sud' ? 'sud' : undefined}>
                                <a className="trip-image" href={trip.url} style={{ height: themeData?.collection?.[`trip${idx + 1}ImageHeight`] ? `${themeData.collection[`trip${idx + 1}ImageHeight`]}px` : undefined }}>
                                    <img src={trip.img} alt={trip.imgAlt} loading="lazy" width="4032" height="3024" decoding="async" srcSet={`${trip.img} 1600w`} sizes="(max-width: 700px) calc(100vw - 44px), 50vw" style={{ objectFit: 'cover' }} />
                                    <span style={{ fontSize: themeData?.collection?.[`trip${idx + 1}ImageLabelFontSize`] ? `${themeData.collection[`trip${idx + 1}ImageLabelFontSize`]}px` : undefined, color: themeData?.collection?.[`trip${idx + 1}ImageLabelColor`] || undefined }}>
                                        {trip.imgLabel}
                                    </span>
                                </a>
                                <div className="trip-copy">
                                    <small style={{ fontSize: themeData?.collection?.[`trip${idx + 1}SmallTextFontSize`] ? `${themeData.collection[`trip${idx + 1}SmallTextFontSize`]}px` : undefined, color: themeData?.collection?.[`trip${idx + 1}SmallTextColor`] || undefined }}>
                                        {trip.smallText}
                                    </small>
                                    <h3 style={{ fontSize: themeData?.collection?.[`trip${idx + 1}TitleFontSize`] ? `${themeData.collection[`trip${idx + 1}TitleFontSize`]}px` : undefined, color: themeData?.collection?.[`trip${idx + 1}TitleColor`] || undefined }}>
                                        {trip.title}
                                    </h3>
                                    <p style={{ fontSize: themeData?.collection?.[`trip${idx + 1}ItineraryFontSize`] ? `${themeData.collection[`trip${idx + 1}ItineraryFontSize`]}px` : undefined, color: themeData?.collection?.[`trip${idx + 1}ItineraryColor`] || undefined }}>
                                        {trip.itinerary}
                                    </p>
                                    <button className="text-link journey-open" data-journey={trip.dataJourney} aria-label={`Lire le parcours : ${trip.title}`}>
                                        Lire le parcours
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
                {"\n"}
                <section className="section visual-atlas" id="regions" style={{ ...getSectionStyle(themeData?.destinations) }}>
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.destinations) }}>
                                {dests.eyebrow}
                            </p>
                            <h2 style={{ ...getHeadingStyle(themeData?.destinations) }}>
                                {dests.title1}
                                <em>
                                    {dests.title2}
                                </em>
                            </h2>
                        </div>
                        <a className="text-link" href={dests.linkUrl} style={{ color: themeData?.destinations?.textColor || "inherit" }}>
                            {dests.linkText}
                        </a>
                    </div>
                    <div className="atlas-grid">
                        <a href={dests.dest1.url}>
                            <img src={dests.dest1.img} alt={dests.dest1.imgAlt} loading="lazy" width="4032" height="3024" decoding="async" srcSet={`${dests.dest1.img} 1600w`} sizes="(max-width: 700px) calc(100vw - 44px), 50vw" style={{ objectFit: 'cover', height: themeData?.destinations?.dest1ImageHeight ? `${themeData.destinations.dest1ImageHeight}px` : undefined }} />
                            <div>
                                <small style={{ fontSize: themeData?.destinations?.dest1SmallTextFontSize ? `${themeData.destinations.dest1SmallTextFontSize}px` : undefined, color: themeData?.destinations?.dest1SmallTextColor || undefined }}>
                                    {dests.dest1.smallText}
                                </small>
                                <h3 style={{ fontSize: themeData?.destinations?.dest1TitleFontSize ? `${themeData.destinations.dest1TitleFontSize}px` : undefined, color: themeData?.destinations?.dest1TitleColor || undefined }}>
                                    {dests.dest1.title}
                                </h3>
                                <span style={{ fontSize: themeData?.destinations?.dest1SubtitleFontSize ? `${themeData.destinations.dest1SubtitleFontSize}px` : undefined, color: themeData?.destinations?.dest1SubtitleColor || undefined }}>
                                    {dests.dest1.subtitle}
                                </span>
                            </div>
                        </a>
                        <a href={dests.dest2.url}>
                            <img src={dests.dest2.img} alt={dests.dest2.imgAlt} loading="lazy" width="4032" height="2688" decoding="async" srcSet={`${dests.dest2.img} 1600w`} sizes="(max-width: 700px) calc(100vw - 44px), 50vw" style={{ objectFit: 'cover', height: themeData?.destinations?.dest2ImageHeight ? `${themeData.destinations.dest2ImageHeight}px` : undefined }} />
                            <div>
                                <small style={{ fontSize: themeData?.destinations?.dest2SmallTextFontSize ? `${themeData.destinations.dest2SmallTextFontSize}px` : undefined, color: themeData?.destinations?.dest2SmallTextColor || undefined }}>
                                    {dests.dest2.smallText}
                                </small>
                                <h3 style={{ fontSize: themeData?.destinations?.dest2TitleFontSize ? `${themeData.destinations.dest2TitleFontSize}px` : undefined, color: themeData?.destinations?.dest2TitleColor || undefined }}>
                                    {dests.dest2.title}
                                </h3>
                                <span style={{ fontSize: themeData?.destinations?.dest2SubtitleFontSize ? `${themeData.destinations.dest2SubtitleFontSize}px` : undefined, color: themeData?.destinations?.dest2SubtitleColor || undefined }}>
                                    {dests.dest2.subtitle}
                                </span>
                            </div>
                        </a>
                    </div>
                    <div className="atlas-more">
                        <a href={dests.other1.url}>
                            {dests.other1.text}{" "}
                            <span>
                                {dests.other1.rightText}
                            </span>
                        </a>
                        <a href={dests.other2.url}>
                            {dests.other2.text}{" "}
                            <span>
                                {dests.other2.rightText}
                            </span>
                        </a>
                    </div>
                </section>
                <section className="section home-inspiration" style={{ ...getSectionStyle(themeData?.inspiration) }}>
                    <div>
                        <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.inspiration), color: themeData?.inspiration?.inspEyebrowColor || undefined, fontSize: themeData?.inspiration?.inspEyebrowFontSize ? `${themeData.inspiration.inspEyebrowFontSize}px` : undefined }}>
                            {insp.eyebrow}
                        </p>
                        <h2 style={{ ...getHeadingStyle(themeData?.inspiration), color: themeData?.inspiration?.inspTitle1Color || undefined, fontSize: themeData?.inspiration?.inspTitle1FontSize ? `${themeData.inspiration.inspTitle1FontSize}px` : undefined }}>
                            {insp.title1}
                            <em style={{ color: themeData?.inspiration?.inspTitle2Color || undefined, fontSize: themeData?.inspiration?.inspTitle2FontSize ? `${themeData.inspiration.inspTitle2FontSize}px` : undefined }}>
                                {insp.title2}
                            </em>
                        </h2>
                        <p style={{ ...getParagraphStyle(themeData?.inspiration), color: themeData?.inspiration?.inspDescColor || undefined, fontSize: themeData?.inspiration?.inspDescFontSize ? `${themeData.inspiration.inspDescFontSize}px` : undefined }}>
                            {insp.desc}
                        </p>
                        <a className="button gold" href={insp.btnUrl} style={{ backgroundColor: themeData?.inspiration?.inspBtnBgColor || themeData?.inspiration?.buttonBackground || undefined, color: themeData?.inspiration?.inspBtnTextColor || themeData?.inspiration?.buttonColor || undefined, fontSize: themeData?.inspiration?.inspBtnFontSize ? `${themeData.inspiration.inspBtnFontSize}px` : undefined, borderRadius: themeData?.inspiration?.buttonRadius ? `${themeData.inspiration.buttonRadius}px` : undefined }}>
                            {insp.btnText}
                        </a>
                    </div>
                    <a href={insp.imgUrl}>
                        <img src={insp.img} alt={insp.imgAlt} loading="lazy" width="1920" height="1280" decoding="async" srcSet={`${insp.img} 1600w`} sizes="(max-width: 700px) calc(100vw - 44px), 50vw" style={{ ...getImageStyle(themeData?.inspiration), height: themeData?.inspiration?.inspImageHeight ? `${themeData.inspiration.inspImageHeight}px` : undefined }} />
                        <span style={{ fontSize: themeData?.inspiration?.inspSubtitleFontSize ? `${themeData.inspiration.inspSubtitleFontSize}px` : undefined, color: themeData?.inspiration?.inspSubtitleColor || undefined }}>
                            {insp.imgSubtitle}
                        </span>
                    </a>
                </section>
                <section className="editorial" id="esprit" style={{ ...getSectionStyle(themeData?.editorial) }}>
                    <div className="editorial-row reverse">
                        <img src={edit.row1.img} alt="" width="770" height="700" decoding="async" loading="lazy" srcSet={`${edit.row1.img} 770w`} sizes="(max-width: 700px) calc(100vw - 44px), 50vw" style={{ objectFit: 'cover', height: themeData?.editorial?.edit1ImageHeight ? `${themeData.editorial.edit1ImageHeight}px` : undefined }} />
                        <div>
                            <h2 style={{ color: themeData?.editorial?.edit1TitleColor || undefined, fontSize: themeData?.editorial?.edit1TitleFontSize ? `${themeData.editorial.edit1TitleFontSize}px` : undefined }}>
                                {edit.row1.title}
                            </h2>
                            <p style={{ color: themeData?.editorial?.edit1DescColor || undefined, fontSize: themeData?.editorial?.edit1DescFontSize ? `${themeData.editorial.edit1DescFontSize}px` : undefined }}>
                                {edit.row1.desc1}
                            </p>
                            <p style={{ color: themeData?.editorial?.edit1DescColor || undefined, fontSize: themeData?.editorial?.edit1DescFontSize ? `${themeData.editorial.edit1DescFontSize}px` : undefined }}>
                                {edit.row1.desc2}
                            </p>
                            <a className="text-link" href={edit.row1.linkUrl} style={{ color: themeData?.editorial?.edit1LinkColor || undefined, fontSize: themeData?.editorial?.edit1LinkFontSize ? `${themeData.editorial.edit1LinkFontSize}px` : undefined }}>
                                {edit.row1.linkText}
                            </a>
                        </div>
                    </div>
                    <div className="editorial-row">
                        <img src={edit.row2.img} alt="" width="946" height="570" decoding="async" loading="lazy" srcSet={`${edit.row2.img} 946w`} sizes="(max-width: 700px) calc(100vw - 44px), 50vw" style={{ objectFit: 'cover', height: themeData?.editorial?.edit2ImageHeight ? `${themeData.editorial.edit2ImageHeight}px` : undefined }} />
                        <div>
                            <h2 style={{ color: themeData?.editorial?.edit2TitleColor || undefined, fontSize: themeData?.editorial?.edit2TitleFontSize ? `${themeData.editorial.edit2TitleFontSize}px` : undefined }}>
                                {edit.row2.title}
                            </h2>
                            <p style={{ color: themeData?.editorial?.edit2DescColor || undefined, fontSize: themeData?.editorial?.edit2DescFontSize ? `${themeData.editorial.edit2DescFontSize}px` : undefined }}>
                                {edit.row2.desc1}
                            </p>
                            <p style={{ color: themeData?.editorial?.edit2DescColor || undefined, fontSize: themeData?.editorial?.edit2DescFontSize ? `${themeData.editorial.edit2DescFontSize}px` : undefined }}>
                                {edit.row2.desc2}
                            </p>
                            <a className="text-link" href={edit.row2.linkUrl} style={{ color: themeData?.editorial?.edit2LinkColor || undefined, fontSize: themeData?.editorial?.edit2LinkFontSize ? `${themeData.editorial.edit2LinkFontSize}px` : undefined }}>
                                {edit.row2.linkText}
                            </a>
                        </div>
                    </div>
                </section>
                <section className="section feeling-section" style={{ ...getSectionStyle(themeData?.feeling) }}>
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.feeling), color: themeData?.feeling?.feelEyebrowColor || undefined, fontSize: themeData?.feeling?.feelEyebrowFontSize ? `${themeData.feeling.feelEyebrowFontSize}px` : undefined }}>
                                {feel.eyebrow}
                            </p>
                            <h2 style={{ ...getHeadingStyle(themeData?.feeling), color: themeData?.feeling?.feelTitle1Color || undefined, fontSize: themeData?.feeling?.feelTitle1FontSize ? `${themeData.feeling.feelTitle1FontSize}px` : undefined }}>
                                {feel.title1}
                                <em style={{ color: themeData?.feeling?.feelTitle2Color || undefined, fontSize: themeData?.feeling?.feelTitle2FontSize ? `${themeData.feeling.feelTitle2FontSize}px` : undefined }}>
                                    {feel.title2}
                                </em>
                            </h2>
                        </div>
                        <p style={{ color: themeData?.feeling?.feelDescColor || undefined, fontSize: themeData?.feeling?.feelDescFontSize ? `${themeData.feeling.feelDescFontSize}px` : undefined }}>
                            {feel.desc1}
                            <br />
                            {feel.desc2}
                        </p>
                    </div>
                    <div className="feeling-grid">
                        {[feel.item1, feel.item2, feel.item3, feel.item4].map((item, idx) => {
                            const num = idx + 1;
                            const tColor = themeData?.feeling?.[`feelItem${num}TitleColor`] || undefined;
                            const tSize = themeData?.feeling?.[`feelItem${num}TitleFontSize`] ? `${themeData.feeling[`feelItem${num}TitleFontSize`]}px` : undefined;
                            const dColor = themeData?.feeling?.[`feelItem${num}DescColor`] || undefined;
                            const dSize = themeData?.feeling?.[`feelItem${num}DescFontSize`] ? `${themeData.feeling[`feelItem${num}DescFontSize`]}px` : undefined;
                            const tagColor = themeData?.feeling?.[`feelItem${num}TagColor`] || undefined;
                            const tagSize = themeData?.feeling?.[`feelItem${num}TagFontSize`] ? `${themeData.feeling[`feelItem${num}TagFontSize`]}px` : undefined;

                            return (
                                <a href={item.url} key={idx}>
                                    <h3 style={{ color: tColor, fontSize: tSize }}>
                                        {item.title}
                                    </h3>
                                    <p style={{ color: dColor, fontSize: dSize }}>
                                        {item.desc}
                                    </p>
                                    <b style={{ color: tagColor, fontSize: tagSize }}>
                                        {item.tag}{" "}
                                    </b>
                                </a>
                            );
                        })}
                    </div>
                </section>
                <section className="travel-notebook section" id="preparer" style={{ ...getSectionStyle(themeData?.notebook) }}>
                    <div className="notebook-intro">
                        <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.notebook), color: themeData?.notebook?.noteEyebrowColor || undefined, fontSize: themeData?.notebook?.noteEyebrowFontSize ? `${themeData.notebook.noteEyebrowFontSize}px` : undefined }}>
                            {notebook.eyebrow}
                        </p>
                        <h2 style={{ ...getHeadingStyle(themeData?.notebook), color: themeData?.notebook?.noteTitle1Color || undefined, fontSize: themeData?.notebook?.noteTitle1FontSize ? `${themeData.notebook.noteTitle1FontSize}px` : undefined }}>
                            {notebook.title1}
                            <em style={{ color: themeData?.notebook?.noteTitle2Color || undefined, fontSize: themeData?.notebook?.noteTitle2FontSize ? `${themeData.notebook.noteTitle2FontSize}px` : undefined }}>
                                {notebook.title2}
                            </em>
                        </h2>
                        <p style={{ color: themeData?.notebook?.noteDescColor || undefined, fontSize: themeData?.notebook?.noteDescFontSize ? `${themeData.notebook.noteDescFontSize}px` : undefined }}>
                            {notebook.desc}
                        </p>
                    </div>
                    <div className="notebook-links">
                        {[notebook.item1, notebook.item2, notebook.item3].map((item, idx) => {
                            const num = idx + 1;
                            const tagColor = themeData?.notebook?.[`noteItem${num}TagColor`] || undefined;
                            const tagSize = themeData?.notebook?.[`noteItem${num}TagFontSize`] ? `${themeData.notebook[`noteItem${num}TagFontSize`]}px` : undefined;
                            const tColor = themeData?.notebook?.[`noteItem${num}TitleColor`] || undefined;
                            const tSize = themeData?.notebook?.[`noteItem${num}TitleFontSize`] ? `${themeData.notebook[`noteItem${num}TitleFontSize`]}px` : undefined;
                            const dColor = themeData?.notebook?.[`noteItem${num}DescColor`] || undefined;
                            const dSize = themeData?.notebook?.[`noteItem${num}DescFontSize`] ? `${themeData.notebook[`noteItem${num}DescFontSize`]}px` : undefined;
                            const lColor = themeData?.notebook?.[`noteItem${num}LinkColor`] || undefined;
                            const lSize = themeData?.notebook?.[`noteItem${num}LinkFontSize`] ? `${themeData.notebook[`noteItem${num}LinkFontSize`]}px` : undefined;

                            return (
                                <a href={item.url} key={idx}>
                                    <span style={{ color: tagColor, fontSize: tagSize }}>
                                        {item.tag}
                                    </span>
                                    <h3 style={{ color: tColor, fontSize: tSize }}>
                                        {item.title}
                                    </h3>
                                    <p style={{ color: dColor, fontSize: dSize }}>
                                        {item.desc}
                                    </p>
                                    <b style={{ color: lColor, fontSize: lSize }}>
                                        {item.linkText}
                                    </b>
                                </a>
                            );
                        })}
                    </div>
                </section>
                <section className="details-section section" id="details" style={{ ...getSectionStyle(themeData?.details) }}>
                    <div className="details-heading">
                        <div>
                            <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.details), color: themeData?.details?.detailsEyebrowColor || undefined, fontSize: themeData?.details?.detailsEyebrowFontSize ? `${themeData.details.detailsEyebrowFontSize}px` : undefined }}>
                                {details.eyebrow}
                            </p>
                            <h2 style={{ ...getHeadingStyle(themeData?.details), color: themeData?.details?.detailsTitleColor || undefined, fontSize: themeData?.details?.detailsTitleFontSize ? `${themeData.details.detailsTitleFontSize}px` : undefined }}>
                                {details.title}
                            </h2>
                        </div>
                        <p style={{ whiteSpace: 'pre-line', color: themeData?.details?.detailsDescColor || undefined, fontSize: themeData?.details?.detailsDescFontSize ? `${themeData.details.detailsDescFontSize}px` : undefined }}>
                            {details.desc}
                        </p>
                    </div>
                    <div className="details-grid">
                        {[details.item1, details.item2, details.item3].map((item, idx) => {
                            const num = idx + 1;
                            const tColor = themeData?.details?.[`detailsItem${num}TitleColor`] || undefined;
                            const tSize = themeData?.details?.[`detailsItem${num}TitleFontSize`] ? `${themeData.details[`detailsItem${num}TitleFontSize`]}px` : undefined;
                            const dColor = themeData?.details?.[`detailsItem${num}DescColor`] || undefined;
                            const dSize = themeData?.details?.[`detailsItem${num}DescFontSize`] ? `${themeData.details[`detailsItem${num}DescFontSize`]}px` : undefined;
                            const iHeight = themeData?.details?.[`detailsItem${num}ImageHeight`] ? `${themeData.details[`detailsItem${num}ImageHeight`]}px` : undefined;

                            return (
                                <article key={idx}>
                                    <img src={item.img} alt={item.imgAlt} loading="lazy" width={idx === 1 ? "4032" : (idx === 0 ? "582" : "942")} height={idx === 1 ? "3024" : (idx === 0 ? "414" : "698")} decoding="async" style={{ objectFit: 'cover', ...(iHeight ? { height: iHeight } : {}) }} />
                                    <h3 style={{ color: tColor, fontSize: tSize }}>
                                        {item.title}
                                    </h3>
                                    <span className="short-rule" style={{ borderColor: tColor }}>
                                    </span>
                                    <p style={{ color: dColor, fontSize: dSize }}>
                                        {item.desc}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                    <div className="details-cta">
                        <a className="text-link" href={details.ctaUrl} style={{ color: themeData?.details?.detailsCtaColor || undefined, fontSize: themeData?.details?.detailsCtaFontSize ? `${themeData.details.detailsCtaFontSize}px` : undefined }}>
                            {details.ctaText}
                        </a>
                    </div>
                </section>
                <section className="people section founder-section" id="vishnu" style={{ ...getSectionStyle(themeData?.founder) }}>
                    <div>
                        <img className="home-founder-portrait" src={founder.img} alt={founder.imgAlt} loading="lazy" width="960" height="1280" decoding="async" srcSet={`${founder.img} 960w`} sizes="(max-width: 700px) calc(100vw - 44px), 50vw" style={{ objectFit: 'cover', height: themeData?.founder?.foundImageHeight ? `${themeData.founder.foundImageHeight}px` : undefined }} />
                        <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.founder), color: themeData?.founder?.foundEyebrowColor || undefined, fontSize: themeData?.founder?.foundEyebrowFontSize ? `${themeData.founder.foundEyebrowFontSize}px` : undefined }}>
                            {founder.eyebrow}
                        </p>
                        <h2 style={{ ...getHeadingStyle(themeData?.founder), color: themeData?.founder?.foundTitle1Color || undefined, fontSize: themeData?.founder?.foundTitle1FontSize ? `${themeData.founder.foundTitle1FontSize}px` : undefined }}>
                            {founder.title1}
                            <em style={{ color: themeData?.founder?.foundTitle2Color || undefined, fontSize: themeData?.founder?.foundTitle2FontSize ? `${themeData.founder.foundTitle2FontSize}px` : undefined }}>
                                {founder.title2}
                            </em>
                        </h2>
                    </div>
                    <div>
                        <p style={{ color: themeData?.founder?.foundDescColor || undefined, fontSize: themeData?.founder?.foundDescFontSize ? `${themeData.founder.foundDescFontSize}px` : undefined }}>
                            {founder.desc1}
                        </p>
                        <p style={{ color: themeData?.founder?.foundDescColor || undefined, fontSize: themeData?.founder?.foundDescFontSize ? `${themeData.founder.foundDescFontSize}px` : undefined }}>
                            {founder.desc2}
                        </p>
                        <div className="founder-signature" style={{ color: themeData?.founder?.foundNameColor || undefined, fontSize: themeData?.founder?.foundNameFontSize ? `${themeData.founder.foundNameFontSize}px` : undefined }}>
                            {founder.name}
                            <span style={{ color: themeData?.founder?.foundRoleColor || undefined, fontSize: themeData?.founder?.foundRoleFontSize ? `${themeData.founder.foundRoleFontSize}px` : undefined }}>
                                {founder.role}
                            </span>
                        </div>
                        <a className="text-link" href={founder.ctaUrl} style={{ color: themeData?.founder?.foundCtaColor || undefined, fontSize: themeData?.founder?.foundCtaFontSize ? `${themeData.founder.foundCtaFontSize}px` : undefined, borderColor: themeData?.founder?.foundCtaColor || undefined }}>
                            {founder.ctaText}
                        </a>
                    </div>
                </section>
                {"\n"}
                <section className="section journey-process" style={{ ...getSectionStyle(themeData?.process) }}>
                    <div>
                        <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.process), color: themeData?.process?.processEyebrowColor || undefined, fontSize: themeData?.process?.processEyebrowFontSize ? `${themeData.process.processEyebrowFontSize}px` : undefined }}>
                            {process.eyebrow}
                        </p>
                        <h2 style={{ ...getHeadingStyle(themeData?.process), color: themeData?.process?.processTitle1Color || undefined, fontSize: themeData?.process?.processTitle1FontSize ? `${themeData.process.processTitle1FontSize}px` : undefined }}>
                            {process.title1}
                            <em style={{ color: themeData?.process?.processTitle2Color || undefined, fontSize: themeData?.process?.processTitle2FontSize ? `${themeData.process.processTitle2FontSize}px` : undefined }}>
                                {process.title2}
                            </em>
                        </h2>
                        <a className="text-link" href={process.ctaUrl} style={{ color: themeData?.process?.processCtaColor || undefined, fontSize: themeData?.process?.processCtaFontSize ? `${themeData.process.processCtaFontSize}px` : undefined, borderColor: themeData?.process?.processCtaColor || undefined }}>
                            {process.ctaText}
                        </a>
                    </div>
                    <ol>
                        {[process.item1, process.item2, process.item3].map((item, idx) => {
                            const num = idx + 1;
                            const nColor = themeData?.process?.[`processItem${num}NumColor`] || undefined;
                            const nSize = themeData?.process?.[`processItem${num}NumFontSize`] ? `${themeData.process[`processItem${num}NumFontSize`]}px` : undefined;
                            const tColor = themeData?.process?.[`processItem${num}TitleColor`] || undefined;
                            const tSize = themeData?.process?.[`processItem${num}TitleFontSize`] ? `${themeData.process[`processItem${num}TitleFontSize`]}px` : undefined;
                            const dColor = themeData?.process?.[`processItem${num}DescColor`] || undefined;
                            const dSize = themeData?.process?.[`processItem${num}DescFontSize`] ? `${themeData.process[`processItem${num}DescFontSize`]}px` : undefined;

                            return (
                                <li key={idx} style={{ '--process-num-color': nColor, '--process-num-size': nSize }}>
                                    <span style={{ color: nColor, fontSize: nSize }}>{String(num).padStart(2, '0')}</span>
                                    <div>
                                        <h3 style={{ color: tColor, fontSize: tSize }}>
                                            {item.title}
                                        </h3>
                                        <p style={{ color: dColor, fontSize: dSize }}>
                                            {item.desc}
                                        </p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </section>
                <section className="reviews section moving-reviews" style={{ ...getSectionStyle(themeData?.reviews) }}>
                    <div className="section-heading">
                        <div>
                            <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.reviews), color: themeData?.reviews?.reviewsEyebrowColor || undefined, fontSize: themeData?.reviews?.reviewsEyebrowFontSize ? `${themeData.reviews.reviewsEyebrowFontSize}px` : undefined }}>
                                {reviews.eyebrow}
                            </p>
                            <h2 style={{ ...getHeadingStyle(themeData?.reviews), color: themeData?.reviews?.reviewsTitle1Color || undefined, fontSize: themeData?.reviews?.reviewsTitle1FontSize ? `${themeData.reviews.reviewsTitle1FontSize}px` : undefined }}>
                                {reviews.title1}
                                <em style={{ color: themeData?.reviews?.reviewsTitle2Color || undefined, fontSize: themeData?.reviews?.reviewsTitle2FontSize ? `${themeData.reviews.reviewsTitle2FontSize}px` : undefined }}>
                                    {reviews.title2}
                                </em>
                            </h2>
                        </div>
                        <button type="button" className="text-link review-pause" aria-pressed="false">
                            Mettre en pause
                        </button>
                    </div>
                    <nav className="review-platforms" aria-label="Lire les avis de nos voyageurs">
                        <a href={reviews.googleUrl} target="_blank" rel="noopener noreferrer">
                            <img src="/brand-google.svg" alt="Google" width="26" height="26" loading="lazy" />
                            <span style={{ color: themeData?.reviews?.reviewsGoogleColor || undefined, fontSize: themeData?.reviews?.reviewsGoogleFontSize ? `${themeData.reviews.reviewsGoogleFontSize}px` : undefined }}>
                                {reviews.googleText}
                            </span>
                            <span aria-hidden="true" style={{ color: themeData?.reviews?.reviewsGoogleColor || undefined }}>
                                ↗
                            </span>
                        </a>
                        <a href={reviews.trustpilotUrl} target="_blank" rel="noopener noreferrer">
                            <img src="/brand-trustpilot.svg" alt="Trustpilot" width="28" height="28" loading="lazy" />
                            <span style={{ color: themeData?.reviews?.reviewsTrustpilotColor || undefined, fontSize: themeData?.reviews?.reviewsTrustpilotFontSize ? `${themeData.reviews.reviewsTrustpilotFontSize}px` : undefined }}>
                                {reviews.trustpilotText}
                            </span>
                            <span aria-hidden="true" style={{ color: themeData?.reviews?.reviewsTrustpilotColor || undefined }}>
                                ↗
                            </span>
                        </a>
                    </nav>
                    <div className="review-window">
                        <div className="review-track">
                            <div className="review-group" role="list" aria-label={`${reviews.reviewsList.length} témoignages de voyageurs`}>
                                {reviews.reviewsList.map((review, idx) => (
                                    <article key={idx} className="traveller-review" role="listitem">
                                        <span className="review-quote-mark" aria-hidden="true" style={{ color: themeData?.reviews?.reviewsQuoteColor || undefined }}>
                                            “
                                        </span>
                                        <blockquote>
                                            <p style={{ color: themeData?.reviews?.reviewsQuoteColor || undefined, fontSize: themeData?.reviews?.reviewsQuoteFontSize ? `${themeData.reviews.reviewsQuoteFontSize}px` : undefined }}>
                                                « {review.text} »
                                            </p>
                                            <cite style={{ color: themeData?.reviews?.reviewsAuthorColor || undefined, fontSize: themeData?.reviews?.reviewsAuthorFontSize ? `${themeData.reviews.reviewsAuthorFontSize}px` : undefined }}>
                                                {review.author}
                                            </cite>
                                        </blockquote>
                                        <p className="review-detail" style={{ color: themeData?.reviews?.reviewsDetailColor || undefined, fontSize: themeData?.reviews?.reviewsDetailFontSize ? `${themeData.reviews.reviewsDetailFontSize}px` : undefined }}>
                                            {review.detail}
                                        </p>
                                        <a href={review.link} target="_blank" rel="noopener">
                                            Lire les avis publiés →
                                        </a>
                                    </article>
                                ))}
                            </div>
                            <div className="review-group" aria-hidden="true">
                                {reviews.reviewsList.map((review, idx) => (
                                    <article key={`dup-${idx}`} className="traveller-review" role="listitem">
                                        <span className="review-quote-mark" aria-hidden="true">
                                            “
                                        </span>
                                        <blockquote>
                                            <p>
                                                « {review.text} »
                                            </p>
                                            <cite>
                                                {review.author}
                                            </cite>
                                        </blockquote>
                                        <p className="review-detail">
                                            {review.detail}
                                        </p>
                                        <a href={review.link} target="_blank" rel="noopener" tabIndex="-1">
                                            Lire les avis publiés →
                                        </a>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
                <section className="numbers section" style={{ ...getSectionStyle(themeData?.numbers) }}>
                    <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.numbers), color: themeData?.numbers?.numbersEyebrowColor || undefined, fontSize: themeData?.numbers?.numbersEyebrowFontSize ? `${themeData.numbers.numbersEyebrowFontSize}px` : undefined }}>
                        {numbers.eyebrow}
                    </p>
                    <div>
                        <article>
                            <h3 style={{ color: themeData?.numbers?.numbersItem1TitleColor || undefined, fontSize: themeData?.numbers?.numbersItem1TitleFontSize ? `${themeData.numbers.numbersItem1TitleFontSize}px` : undefined }}>
                                {numbers.item1.title}
                            </h3>
                            <p style={{ color: themeData?.numbers?.numbersItem1DescColor || undefined, fontSize: themeData?.numbers?.numbersItem1DescFontSize ? `${themeData.numbers.numbersItem1DescFontSize}px` : undefined }}>
                                {numbers.item1.desc1}
                                <br />
                                {numbers.item1.desc2}
                            </p>
                        </article>
                        <article>
                            <h3 style={{ color: themeData?.numbers?.numbersItem2TitleColor || undefined, fontSize: themeData?.numbers?.numbersItem2TitleFontSize ? `${themeData.numbers.numbersItem2TitleFontSize}px` : undefined }}>
                                {numbers.item2.title}
                            </h3>
                            <p style={{ color: themeData?.numbers?.numbersItem2DescColor || undefined, fontSize: themeData?.numbers?.numbersItem2DescFontSize ? `${themeData.numbers.numbersItem2DescFontSize}px` : undefined }}>
                                {numbers.item2.desc1}
                                <br />
                                {numbers.item2.desc2}
                            </p>
                        </article>
                        <article>
                            <h3 style={{ color: themeData?.numbers?.numbersItem3TitleColor || undefined, fontSize: themeData?.numbers?.numbersItem3TitleFontSize ? `${themeData.numbers.numbersItem3TitleFontSize}px` : undefined }}>
                                {numbers.item3.title}
                            </h3>
                            <p style={{ color: themeData?.numbers?.numbersItem3DescColor || undefined, fontSize: themeData?.numbers?.numbersItem3DescFontSize ? `${themeData.numbers.numbersItem3DescFontSize}px` : undefined }}>
                                {numbers.item3.desc1}
                                <br />
                                {numbers.item3.desc2}
                            </p>
                        </article>
                        <article>
                            <h3 style={{ color: themeData?.numbers?.numbersItem4TitleColor || undefined, fontSize: themeData?.numbers?.numbersItem4TitleFontSize ? `${themeData.numbers.numbersItem4TitleFontSize}px` : undefined }}>
                                {numbers.item4.title}
                            </h3>
                            <p style={{ color: themeData?.numbers?.numbersItem4DescColor || undefined, fontSize: themeData?.numbers?.numbersItem4DescFontSize ? `${themeData.numbers.numbersItem4DescFontSize}px` : undefined }}>
                                {numbers.item4.desc1}
                                <br />
                                {numbers.item4.desc2}
                            </p>
                        </article>
                    </div>
                </section>
                <section className="contact section" id="contact" style={{ ...getSectionStyle(themeData?.contact) }}>
                    <div className="closing-note" style={{ backgroundColor: themeData?.contact?.contactNoteBgColor || undefined, borderColor: themeData?.contact?.contactNoteBorderColor || undefined }}>
                        <p style={{ color: themeData?.contact?.contactGreetingColor || undefined, fontSize: themeData?.contact?.contactGreetingFontSize ? `${themeData.contact.contactGreetingFontSize}px` : undefined }}>
                            {contact.noteGreeting}
                        </p>
                        <p>
                            <span style={{ color: themeData?.contact?.contactBody1Color || undefined, fontSize: themeData?.contact?.contactBody1FontSize ? `${themeData.contact.contactBody1FontSize}px` : undefined }}>{contact.noteBody1}</span>
                            <br />
                            <span style={{ color: themeData?.contact?.contactBody2Color || undefined, fontSize: themeData?.contact?.contactBody2FontSize ? `${themeData.contact.contactBody2FontSize}px` : undefined }}>{contact.noteBody2}</span>
                            <br />
                            <span style={{ color: themeData?.contact?.contactBody3Color || undefined, fontSize: themeData?.contact?.contactBody3FontSize ? `${themeData.contact.contactBody3FontSize}px` : undefined }}>{contact.noteBody3}</span>
                        </p>
                        <em>
                            <span style={{ color: themeData?.contact?.contactSignoff1Color || undefined, fontSize: themeData?.contact?.contactSignoff1FontSize ? `${themeData.contact.contactSignoff1FontSize}px` : undefined }}>{contact.noteSignoff1}</span>
                            <br />
                            <span style={{ color: themeData?.contact?.contactSignoff2Color || undefined, fontSize: themeData?.contact?.contactSignoff2FontSize ? `${themeData.contact.contactSignoff2FontSize}px` : undefined }}>{contact.noteSignoff2}</span>
                        </em>
                    </div>
                    <div>
                        <h2 style={{ ...getHeadingStyle(themeData?.contact), color: themeData?.contact?.contactTitle1Color || undefined, fontSize: themeData?.contact?.contactTitle1FontSize ? `${themeData.contact.contactTitle1FontSize}px` : undefined }}>
                            {contact.title1}
                            <em style={{ color: themeData?.contact?.contactTitle2Color || undefined, fontSize: themeData?.contact?.contactTitle2FontSize ? `${themeData.contact.contactTitle2FontSize}px` : undefined }}>
                                {contact.title2}
                            </em>
                        </h2>
                        <p style={{ color: themeData?.contact?.contactSubtitleColor || undefined, fontSize: themeData?.contact?.contactSubtitleFontSize ? `${themeData.contact.contactSubtitleFontSize}px` : undefined }}>
                            {contact.subtitle}
                        </p>
                        <a className="button gold" href={contact.ctaUrl} style={{ backgroundColor: themeData?.contact?.contactCtaBgColor || undefined, color: themeData?.contact?.contactCtaColor || undefined, fontSize: themeData?.contact?.contactCtaFontSize ? `${themeData.contact.contactCtaFontSize}px` : undefined }}>
                            {contact.ctaText}
                        </a>
                    </div>
                </section>
                <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora" style={{ ...getSectionStyle(themeData?.why) }}>
                    <div className="why-heading">
                        <div>
                            <p className="eyebrow" style={{ ...getEyebrowStyle(themeData?.why), color: themeData?.why?.whyEyebrowColor || undefined, fontSize: themeData?.why?.whyEyebrowFontSize ? `${themeData.why.whyEyebrowFontSize}px` : undefined }}>
                                {why.eyebrow}
                            </p>
                            <h2 style={{ ...getHeadingStyle(themeData?.why), color: themeData?.why?.whyTitle1Color || undefined, fontSize: themeData?.why?.whyTitle1FontSize ? `${themeData.why.whyTitle1FontSize}px` : undefined }}>
                                {why.title1}
                                <em style={{ color: themeData?.why?.whyTitle2Color || undefined, fontSize: themeData?.why?.whyTitle2FontSize ? `${themeData.why.whyTitle2FontSize}px` : undefined }}>
                                    {why.title2}
                                </em>
                            </h2>
                        </div>
                        <a className="text-link" href={why.ctaUrl} style={{ color: themeData?.why?.whyCtaColor || undefined, fontSize: themeData?.why?.whyCtaFontSize ? `${themeData.why.whyCtaFontSize}px` : undefined, borderColor: themeData?.why?.whyCtaColor || undefined }}>
                            {why.ctaText}
                        </a>
                    </div>
                    <div className="why-grid">
                        <article>
                            {why.item1.image ? (
                                <img src={why.item1.image} alt={why.item1.title} className="w-16 h-16 mx-auto mb-4 object-contain" />
                            ) : (
                                <span className="why-illustration why-illustration-1" aria-hidden="true"></span>
                            )}
                            <h3 style={{ color: themeData?.why?.whyItem1TitleColor || undefined, fontSize: themeData?.why?.whyItem1TitleFontSize ? `${themeData.why.whyItem1TitleFontSize}px` : undefined }}>
                                {why.item1.title}
                            </h3>
                            <p style={{ color: themeData?.why?.whyItem1DescColor || undefined, fontSize: themeData?.why?.whyItem1DescFontSize ? `${themeData.why.whyItem1DescFontSize}px` : undefined }}>
                                {why.item1.desc}
                            </p>
                        </article>
                        <article>
                            {why.item2.image ? (
                                <img src={why.item2.image} alt={why.item2.title} className="w-16 h-16 mx-auto mb-4 object-contain" />
                            ) : (
                                <span className="why-illustration why-illustration-2" aria-hidden="true"></span>
                            )}
                            <h3 style={{ color: themeData?.why?.whyItem2TitleColor || undefined, fontSize: themeData?.why?.whyItem2TitleFontSize ? `${themeData.why.whyItem2TitleFontSize}px` : undefined }}>
                                {why.item2.title}
                            </h3>
                            <p style={{ color: themeData?.why?.whyItem2DescColor || undefined, fontSize: themeData?.why?.whyItem2DescFontSize ? `${themeData.why.whyItem2DescFontSize}px` : undefined }}>
                                {why.item2.desc}
                            </p>
                        </article>
                        <article>
                            {why.item3.image ? (
                                <img src={why.item3.image} alt={why.item3.title} className="w-16 h-16 mx-auto mb-4 object-contain" />
                            ) : (
                                <span className="why-illustration why-illustration-3" aria-hidden="true"></span>
                            )}
                            <h3 style={{ color: themeData?.why?.whyItem3TitleColor || undefined, fontSize: themeData?.why?.whyItem3TitleFontSize ? `${themeData.why.whyItem3TitleFontSize}px` : undefined }}>
                                {why.item3.title}
                            </h3>
                            <p style={{ color: themeData?.why?.whyItem3DescColor || undefined, fontSize: themeData?.why?.whyItem3DescFontSize ? `${themeData.why.whyItem3DescFontSize}px` : undefined }}>
                                {why.item3.desc}
                            </p>
                        </article>
                        <article>
                            {why.item4.image ? (
                                <img src={why.item4.image} alt={why.item4.title} className="w-16 h-16 mx-auto mb-4 object-contain" />
                            ) : (
                                <span className="why-illustration why-illustration-4" aria-hidden="true"></span>
                            )}
                            <h3 style={{ color: themeData?.why?.whyItem4TitleColor || undefined, fontSize: themeData?.why?.whyItem4TitleFontSize ? `${themeData.why.whyItem4TitleFontSize}px` : undefined }}>
                                {why.item4.title}
                            </h3>
                            <p style={{ color: themeData?.why?.whyItem4DescColor || undefined, fontSize: themeData?.why?.whyItem4DescFontSize ? `${themeData.why.whyItem4DescFontSize}px` : undefined }}>
                                {why.item4.desc}
                            </p>
                        </article>
                    </div>
                </section>
           <style>{`
 @media (max-width: 700px) {
  #main-content .hero.luxury-hero {
    position: relative;
    box-sizing: border-box;
    width: 100  vw !important;
    max-width: none !important;
    height: 100vh !important;
    height: 50svh !important;
    min-height: 0 !important;
    max-height: none !important;
    margin-left: calc(50% - 50vw);
    margin-right: calc(50% - 50vw);
    padding: 0 !important;
    overflow: hidden;
  }

  #main-content .hero.luxury-hero > img {
    position: absolute !important;
    inset: 0 !important;
    display: block;
    box-sizing: border-box;
    width: 100% !important;
    max-width: none !important;
    height: 100% !important;
    min-height: 0 !important;
    max-height: none !important;
    margin: 0 !important;
    padding: 0 !important;
    object-fit: cover !important;
    object-position: center !important;
    transform: none !important;
  }
}
  }
`}</style>
            </main>
            <dialog id="journey-dialog" aria-labelledby="journey-title">
                <button className="dialog-close" aria-label="Fermer le détail du voyage">
                    {"Fermer "}
                    <span aria-hidden="true">
                        ×
                    </span>
                </button>
                <p className="eyebrow" id="journey-meta">
                </p>
                <h2 id="journey-title">
                </h2>
                <p id="journey-description">
                </p>
                <ol id="journey-stages">
                </ol>
                <p className="dialog-note">
                    Durée suggérée · Hébergements et expériences choisis avec vous.
                </p>
                <div className="dialog-actions">
                    <a className="button gold" id="journey-inquiry" href="mailto:bonjour@indeoravoyages.com">
                        IMAGINER MON VOYAGE
                    </a>
                    <a className="text-link" id="journey-full" href="/rajasthan">
                        LE PROGRAMME COMPLET
                    </a>
                </div>
            </dialog>
        </>
    );
}
