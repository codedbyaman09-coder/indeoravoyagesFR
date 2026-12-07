import pool from '../config/database.js';

class FooterModel {
  // ==========================================
  // COMMON DATABASE HELPERS
  // ==========================================
  static async getSetting(key) {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        [key]
      );

      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
    } catch (error) {
      // Graceful fallback without crashing server components or spamming logs
      return null;
    }

    return null;
  }

  static async saveSetting(key, data) {
    try {
      const val =
        typeof data === 'object' && data !== null
          ? JSON.stringify(data)
          : data;

      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );

      return true;
    } catch (error) {
      console.error(`Error saving footer setting ${key}:`, error);
      throw error;
    }
  }

  // ==========================================
  // 1. COLUMN 1: BRAND STORY / INTRO
  // ==========================================
  static async getMain() {
    return await this.getSetting('footer_main');
  }

  static async saveMain(data) {
    return await this.saveSetting('footer_main', data);
  }

  // ==========================================
  // 2. COLUMN 2: EXPLORER NAV
  // ==========================================
  static async getExplore() {
    return await this.getSetting('footer_col_explore');
  }

  static async saveExplore(data) {
    return await this.saveSetting('footer_col_explore', data);
  }

  // ==========================================
  // 3. COLUMN 3: PRÉPARER VOTRE VOYAGE NAV
  // ==========================================
  static async getPrepare() {
    return await this.getSetting('footer_col_prepare');
  }

  static async savePrepare(data) {
    return await this.saveSetting('footer_col_prepare', data);
  }

  // ==========================================
  // 4. COLUMN 4: CONTACT & TALK ABOUT PROJECT
  // ==========================================
  static async getContact() {
    return await this.getSetting('footer_col_contact');
  }

  static async saveContact(data) {
    return await this.saveSetting('footer_col_contact', data);
  }

  // ==========================================
  // 5. RECOGNITION ROW (BADGES & BACK TO TOP)
  // ==========================================
  static async getBadges() {
    return await this.getSetting('footer_badges');
  }

  static async saveBadges(data) {
    return await this.saveSetting('footer_badges', data);
  }

  // ==========================================
  // 6. BOTTOM ROW & CREDITS
  // ==========================================
  static async getBottom() {
    return await this.getSetting('footer_bottom');
  }

  static async saveBottom(data) {
    return await this.saveSetting('footer_bottom', data);
  }

  // ==========================================
  // 7. FOOTER TYPOGRAPHY & THEME
  // ==========================================
  static async getTheme() {
    return await this.getSetting('footer_theme');
  }

  static async saveTheme(data) {
    return await this.saveSetting('footer_theme', data);
  }

  // ==========================================
  // 8. COMBINED FOOTER DATA (FOR FRONTEND RENDER)
  // ==========================================
  static async getAllFooterData() {
    const [
      main,
      explore,
      prepare,
      contact,
      badges,
      bottom,
      theme
    ] = await Promise.all([
      this.getMain(),
      this.getExplore(),
      this.getPrepare(),
      this.getContact(),
      this.getBadges(),
      this.getBottom(),
      this.getTheme()
    ]);

    return {
      main: main || {
        title: "Votre passage vers l'Inde",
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
      },
      explore: explore || {
        title: "Explorer",
        links: [
          { label: "Nos destinations", url: "/destinations" },
          { label: "La collection", url: "/voyages" },
          { label: "Inspirations & festivals", url: "/inspirations" },
          { label: "Voyage sur mesure", url: "/voyage-sur-mesure" },
          { label: "Yoga & Ayurveda", url: "/yoga-ayurveda" },
          { label: "L'esprit Indeora", url: "/esprit-indeora" }
        ]
      },
      prepare: prepare || {
        title: "Préparer votre voyage",
        links: [
          { label: "Qui sommes-nous ?", url: "/a-propos" },
          { label: "Notre façon de voyager", url: "/experiences" },
          { label: "Conseils pratiques", url: "/conseils-pratiques" },
          { label: "Conditions de voyage", url: "/conditions-de-voyage" },
          { label: "Questions fréquentes", url: "/faq" },
          { label: "Toutes les pages", url: "/plan-du-site" }
        ]
      },
      contact: contact || {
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
      },
      badges: badges || {
        items: [
          { image: "/logo-tids.png", alt: "IATA TIDS", link: "" },
          { image: "/logo-msme.png", alt: "MSME", link: "" },
          { image: "/logo-startup.png", alt: "Startup India", link: "" }
        ],
        back_to_top_text: "Retour en haut"
      },
      bottom: bottom || {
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
      },
      theme: theme || {
        background_color: "#302e29",
        heading_color: "#e8c99b",
        text_color: "#d1cec7",
        link_hover_color: "#c9923b",
        font_size: "14px",
        padding: "80px 24px 40px"
      }
    };
  }
}

export default FooterModel;

