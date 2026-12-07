/**
 * ==============================================================================
 * INDEORA COMPLETE DATABASE SINGLE-FILE MASTER SEEDER
 * ==============================================================================
 * Automatically creates all tables with correct schemas and seeds all records:
 * - admins (Admin credentials)
 * - navbar_links (Navigation header structure)
 * - destination_ctas (Destination CTA sections)
 * - destination_mores (Destination Discover More sections)
 * - destination_places (Destination Highlights & Places)
 * - destination_preparations (Destination Travel Preparation)
 * - destination_questions (Destination FAQs / Questions)
 * - destination_themes (Destination Itinerary / Theme blocks)
 * - destination_whys (Why Indeora sections)
 * - settings (All CMS pages, Home, Footer, Theme, Metadata settings)
 *
 * Usage:
 *   node seed_all.mjs
 * ==============================================================================
 */

import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const config = {
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : '1234',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  database: process.env.DB_NAME || 'indeora_db',
  multipleStatements: true,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

console.log('Connecting to database:', config.database, 'on', config.host + ':' + config.port);

const schemas = [
  `CREATE TABLE IF NOT EXISTS \`admins\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`name\` varchar(100) NOT NULL,
    \`email\` varchar(255) NOT NULL,
    \`password\` varchar(255) NOT NULL,
    \`role\` varchar(50) DEFAULT 'admin',
    \`status\` varchar(20) DEFAULT 'active',
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (\`id\`),
    UNIQUE KEY \`email\` (\`email\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`navbar_links\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`label\` varchar(100) NOT NULL,
    \`url\` varchar(255) NOT NULL,
    \`position\` varchar(20) DEFAULT 'left',
    \`is_button\` tinyint(1) DEFAULT '0',
    \`order_index\` int DEFAULT '0',
    \`status\` varchar(20) DEFAULT 'active',
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    \`category\` varchar(100) DEFAULT NULL,
    PRIMARY KEY (\`id\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`destination_ctas\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`region\` varchar(255) NOT NULL,
    \`eyebrow\` varchar(255) DEFAULT NULL,
    \`title\` varchar(255) DEFAULT NULL,
    \`description\` text,
    \`button_text\` varchar(255) DEFAULT NULL,
    \`button_url\` varchar(255) DEFAULT NULL,
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (\`id\`),
    UNIQUE KEY \`region_unique\` (\`region\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`destination_mores\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`region\` varchar(255) NOT NULL,
    \`eyebrow\` varchar(255) DEFAULT NULL,
    \`title\` varchar(255) DEFAULT NULL,
    \`nav1_text\` varchar(255) DEFAULT NULL,
    \`nav1_url\` varchar(255) DEFAULT NULL,
    \`nav2_text\` varchar(255) DEFAULT NULL,
    \`nav2_url\` varchar(255) DEFAULT NULL,
    \`nav3_text\` varchar(255) DEFAULT NULL,
    \`nav3_url\` varchar(255) DEFAULT NULL,
    \`description\` text,
    \`source1_text\` varchar(255) DEFAULT NULL,
    \`source1_url\` varchar(255) DEFAULT NULL,
    \`source2_text\` varchar(255) DEFAULT NULL,
    \`source2_url\` varchar(255) DEFAULT NULL,
    \`source3_text\` varchar(255) DEFAULT NULL,
    \`source3_url\` varchar(255) DEFAULT NULL,
    \`source4_text\` varchar(255) DEFAULT NULL,
    \`source4_url\` varchar(255) DEFAULT NULL,
    \`source5_text\` varchar(255) DEFAULT NULL,
    \`source5_url\` varchar(255) DEFAULT NULL,
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (\`id\`),
    UNIQUE KEY \`region_unique\` (\`region\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`destination_places\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`region\` varchar(255) NOT NULL,
    \`place_number\` varchar(50) NOT NULL,
    \`place_name\` varchar(255) NOT NULL,
    \`description1\` text,
    \`description2\` text,
    \`link_text\` varchar(255) DEFAULT NULL,
    \`link_url\` varchar(255) DEFAULT NULL,
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (\`id\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`destination_preparations\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`region\` varchar(255) NOT NULL,
    \`eyebrow\` varchar(255) DEFAULT NULL,
    \`title\` varchar(255) DEFAULT NULL,
    \`art1_title\` varchar(255) DEFAULT NULL,
    \`art1_desc1\` text,
    \`art1_desc2\` text,
    \`art1_link_text\` varchar(255) DEFAULT NULL,
    \`art1_link_url\` varchar(255) DEFAULT NULL,
    \`art2_title\` varchar(255) DEFAULT NULL,
    \`art2_desc1\` text,
    \`art2_desc2\` text,
    \`art2_link_text\` varchar(255) DEFAULT NULL,
    \`art2_link_url\` varchar(255) DEFAULT NULL,
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (\`id\`),
    UNIQUE KEY \`region_unique\` (\`region\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`destination_questions\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`region\` varchar(255) NOT NULL,
    \`eyebrow\` varchar(255) DEFAULT NULL,
    \`title\` varchar(255) DEFAULT NULL,
    \`q1_title\` varchar(255) DEFAULT NULL,
    \`q1_desc\` text,
    \`q2_title\` varchar(255) DEFAULT NULL,
    \`q2_desc\` text,
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (\`id\`),
    UNIQUE KEY \`region_unique\` (\`region\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`destination_themes\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`region\` varchar(255) NOT NULL,
    \`theme_id\` varchar(50) NOT NULL,
    \`eyebrow\` varchar(255) DEFAULT NULL,
    \`title\` varchar(255) DEFAULT NULL,
    \`desc1\` text,
    \`desc2\` text,
    \`link_text\` varchar(255) DEFAULT NULL,
    \`link_url\` varchar(255) DEFAULT NULL,
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (\`id\`),
    UNIQUE KEY \`region_theme\` (\`region\`,\`theme_id\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`destination_whys\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`region\` varchar(255) NOT NULL,
    \`eyebrow\` varchar(255) DEFAULT NULL,
    \`title_start\` varchar(255) DEFAULT NULL,
    \`title_em\` varchar(255) DEFAULT NULL,
    \`link_text\` varchar(255) DEFAULT NULL,
    \`link_url\` varchar(255) DEFAULT NULL,
    \`box1_title\` varchar(255) DEFAULT NULL,
    \`box1_desc\` text,
    \`box2_title\` varchar(255) DEFAULT NULL,
    \`box2_desc\` text,
    \`box3_title\` varchar(255) DEFAULT NULL,
    \`box3_desc\` text,
    \`box4_title\` varchar(255) DEFAULT NULL,
    \`box4_desc\` text,
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    \`box1_img\` varchar(255) DEFAULT NULL,
    \`box2_img\` varchar(255) DEFAULT NULL,
    \`box3_img\` varchar(255) DEFAULT NULL,
    \`box4_img\` varchar(255) DEFAULT NULL,
    PRIMARY KEY (\`id\`),
    UNIQUE KEY \`region_unique\` (\`region\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`,

  `CREATE TABLE IF NOT EXISTS \`settings\` (
    \`id\` int NOT NULL AUTO_INCREMENT,
    \`setting_key\` varchar(100) NOT NULL,
    \`setting_value\` text NOT NULL,
    \`created_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    \`updated_at\` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (\`id\`),
    UNIQUE KEY \`setting_key\` (\`setting_key\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;`
];

const databaseData = {
  "admins": [
    {
      "id": 1,
      "name": "Admin",
      "email": "admin@example.com",
      "password": "$2b$10$mst.VfI2Ni2Sv/lxRuFvEuIOa0p1NppuIJJC2ybpihTZoOUd0/PKG",
      "role": "admin",
      "status": "active",
      "created_at": "2026-10-02T06:31:05.000Z",
      "updated_at": "2026-10-16T08:25:47.000Z"
    }
  ],
  "navbar_links": [
    {
      "id": 1,
      "label": "Destinations",
      "url": "/destinations",
      "position": "left",
      "is_button": 0,
      "order_index": 1,
      "status": "active",
      "created_at": "2026-10-02T06:40:41.000Z",
      "updated_at": "2026-10-02T06:59:44.000Z",
      "category": null
    },
    {
      "id": 2,
      "label": "Nos voyages",
      "url": "/voyages",
      "position": "left",
      "is_button": 0,
      "order_index": 2,
      "status": "active",
      "created_at": "2026-10-02T06:40:41.000Z",
      "updated_at": "2026-10-02T06:59:44.000Z",
      "category": null
    },
    {
      "id": 3,
      "label": "Inspirations",
      "url": "/inspirations",
      "position": "left",
      "is_button": 0,
      "order_index": 3,
      "status": "active",
      "created_at": "2026-10-02T06:40:41.000Z",
      "updated_at": "2026-10-02T06:40:41.000Z",
      "category": null
    },
    {
      "id": 4,
      "label": "Guide pratique",
      "url": "/conseils-pratiques",
      "position": "right",
      "is_button": 0,
      "order_index": 4,
      "status": "active",
      "created_at": "2026-10-02T06:40:41.000Z",
      "updated_at": "2026-10-02T06:40:41.000Z",
      "category": null
    },
    {
      "id": 5,
      "label": "Notre équipe",
      "url": "/a-propos",
      "position": "right",
      "is_button": 0,
      "order_index": 5,
      "status": "active",
      "created_at": "2026-10-02T06:40:41.000Z",
      "updated_at": "2026-10-06T10:21:37.000Z",
      "category": null
    },
    {
      "id": 6,
      "label": "Parlons de votre voyage",
      "url": "/creer-mon-voyage",
      "position": "right",
      "is_button": 1,
      "order_index": 6,
      "status": "active",
      "created_at": "2026-10-02T06:40:41.000Z",
      "updated_at": "2026-10-06T07:27:13.000Z",
      "category": null
    },
    {
      "id": 7,
      "label": "Destinations",
      "url": "/destinations",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 11,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:59:34.000Z",
      "category": "EXPLORER L'INDE"
    },
    {
      "id": 8,
      "label": "Nos voyages",
      "url": "/voyages",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 10,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:59:34.000Z",
      "category": "EXPLORER L'INDE"
    },
    {
      "id": 9,
      "label": "Inspirations & festivals",
      "url": "/inspirations",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 12,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:45:26.000Z",
      "category": "EXPLORER L'INDE"
    },
    {
      "id": 10,
      "label": "Voyage sur mesure",
      "url": "/sur-mesure",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 13,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:45:26.000Z",
      "category": "EXPLORER L'INDE"
    },
    {
      "id": 11,
      "label": "Yoga & Ayurveda",
      "url": "/yoga",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 14,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:45:26.000Z",
      "category": "EXPLORER L'INDE"
    },
    {
      "id": 12,
      "label": "Notre équipe",
      "url": "/a-propos",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 15,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-06T10:21:37.000Z",
      "category": "LA MAISON INDEORA"
    },
    {
      "id": 13,
      "label": "L'esprit Indeora",
      "url": "/esprit",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 16,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:45:26.000Z",
      "category": "LA MAISON INDEORA"
    },
    {
      "id": 14,
      "label": "Expériences en Inde",
      "url": "/experiences",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 17,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:45:26.000Z",
      "category": "LA MAISON INDEORA"
    },
    {
      "id": 15,
      "label": "Guide pratique",
      "url": "/conseils-pratiques",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 18,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:45:26.000Z",
      "category": "LA MAISON INDEORA"
    },
    {
      "id": 16,
      "label": "Questions fréquentes",
      "url": "/faq",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 19,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-02T06:45:26.000Z",
      "category": "LA MAISON INDEORA"
    },
    {
      "id": 17,
      "label": "Parlons de votre voyage",
      "url": "/creer-mon-voyage",
      "position": "dropdown",
      "is_button": 0,
      "order_index": 20,
      "status": "active",
      "created_at": "2026-10-02T06:45:26.000Z",
      "updated_at": "2026-10-06T07:27:13.000Z",
      "category": "LA MAISON INDEORA"
    }
  ],
  "destination_ctas": [
    {
      "id": 1,
      "region": "haryana",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si l’Haryana devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-12T05:59:57.000Z",
      "updated_at": "2026-10-12T07:26:39.000Z"
    },
    {
      "id": 7,
      "region": "uttar-pradesh",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si l’Uttar Pradesh devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-13T08:16:17.000Z",
      "updated_at": "2026-10-13T08:16:17.000Z"
    },
    {
      "id": 8,
      "region": "jharkhand",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Jharkhand devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-13T11:05:17.000Z",
      "updated_at": "2026-10-13T11:08:14.000Z"
    },
    {
      "id": 13,
      "region": "west-bengal",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Bengale occidental devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-13T12:27:20.000Z",
      "updated_at": "2026-10-13T12:27:20.000Z"
    },
    {
      "id": 14,
      "region": "odisha",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si l’Odisha devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T06:49:29.000Z",
      "updated_at": "2026-10-14T06:52:34.000Z"
    },
    {
      "id": 17,
      "region": "chhattisgarh",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Chhattisgarh devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T07:08:54.000Z",
      "updated_at": "2026-11-05T09:05:53.000Z"
    },
    {
      "id": 19,
      "region": "andhra-pradesh",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si l’Andhra Pradesh devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T07:35:57.000Z",
      "updated_at": "2026-10-14T08:11:00.000Z"
    },
    {
      "id": 23,
      "region": "telangana",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Telangana devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T08:26:51.000Z",
      "updated_at": "2026-10-14T08:26:51.000Z"
    },
    {
      "id": 24,
      "region": "tamil-nadu",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Tamil Nadu devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T08:52:53.000Z",
      "updated_at": "2026-10-14T08:52:53.000Z"
    },
    {
      "id": 25,
      "region": "kerala",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Kerala devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-10-14T09:16:14.000Z"
    },
    {
      "id": 26,
      "region": "karnataka",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Karnataka devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-10-14T09:33:31.000Z"
    },
    {
      "id": 27,
      "region": "maharashtra",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Maharashtra devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-10-14T09:55:46.000Z"
    },
    {
      "id": 28,
      "region": "madhya-pradesh",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Madhya Pradesh devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-10-14T10:13:11.000Z"
    },
    {
      "id": 29,
      "region": "gujarat",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Gujarat devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 72,
      "region": "nagaland",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Nagaland devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-11-05T06:31:42.000Z",
      "updated_at": "2026-11-05T06:31:42.000Z"
    },
    {
      "id": 73,
      "region": "manipur",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Manipur devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-11-05T07:26:19.000Z",
      "updated_at": "2026-11-05T08:01:15.000Z"
    },
    {
      "id": 78,
      "region": "mizoram",
      "eyebrow": "IMAGINONS LA SUITE ENSEMBLE",
      "title": "Et si le Mizoram devenait votre prochain voyage ?",
      "description": "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.",
      "button_text": "PARLONS DE VOTRE VOYAGE",
      "button_url": "/creer-mon-voyage",
      "created_at": "2026-11-05T08:11:27.000Z",
      "updated_at": "2026-11-05T08:48:58.000Z"
    }
  ],
  "destination_mores": [
    {
      "id": 1,
      "region": "haryana",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Gujarat",
      "nav1_url": "/destination-gujarat",
      "nav2_text": "Himachal Pradesh",
      "nav2_url": "/destination-himachal-pradesh",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Haryana · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/haryana",
      "source2_text": "Kurukshetra, les récits de la Bhagavad-Gita",
      "source2_url": "https://www.incredibleindia.gov.in/en/haryana/kurukshetra",
      "source3_text": "Gurugram, un autre visage de l’Haryana",
      "source3_url": "https://www.incredibleindia.gov.in/en/haryana/gurugram",
      "source4_text": "Brahma Sarovar, un paysage de pèlerinage",
      "source4_url": "https://www.incredibleindia.gov.in/en/haryana/kurukshetra/brahma-sarovar",
      "source5_text": "Le Heritage Transport Museum",
      "source5_url": "https://www.incredibleindia.gov.in/en/haryana/gurugram/heritage-transport-museum",
      "created_at": "2026-10-12T05:59:57.000Z",
      "updated_at": "2026-10-12T05:59:57.000Z"
    },
    {
      "id": 5,
      "region": "uttar-pradesh",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Tripura",
      "nav1_url": "/destination-tripura",
      "nav2_text": "Uttarakhand",
      "nav2_url": "/destination-uttarakhand",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Uttar Pradesh · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh",
      "source2_text": "Agra et le Taj Mahal",
      "source2_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/agra/taj-mahal",
      "source3_text": "Varanasi, le Gange et la vie des quartiers",
      "source3_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi",
      "source4_text": "Lucknow, la culture d’Awadh",
      "source4_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/lucknow",
      "source5_text": "Mathura et Vrindavan, les traditions de Krishna",
      "source5_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/mathura",
      "created_at": "2026-10-13T08:10:29.000Z",
      "updated_at": "2026-10-13T08:10:29.000Z"
    },
    {
      "id": 6,
      "region": "jharkhand",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Himachal Pradesh",
      "nav1_url": "/destination-himachal-pradesh",
      "nav2_text": "Karnataka",
      "nav2_url": "/destination-karnataka",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Jharkhand · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/jharkhand",
      "source2_text": "Ranchi et ses paysages de cascades",
      "source2_url": "https://www.incredibleindia.gov.in/en/jharkhand/ranchi",
      "source3_text": "Deoghar et le sanctuaire de Baidyanath",
      "source3_url": "https://www.incredibleindia.gov.in/en/jharkhand/deoghar",
      "source4_text": "Jamshedpur, histoire industrielle et espaces verts",
      "source4_url": "https://www.incredibleindia.gov.in/en/jharkhand/jamshedpur",
      "source5_text": "Dassam, les cascades de la Kanchi",
      "source5_url": "https://www.incredibleindia.gov.in/en/jharkhand/ranchi/dassam-falls",
      "created_at": "2026-10-13T10:59:26.000Z",
      "updated_at": "2026-10-13T10:59:26.000Z"
    },
    {
      "id": 7,
      "region": "west-bengal",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Uttarakhand",
      "nav1_url": "/destination-uttarakhand",
      "nav2_text": "Îles Andaman-et-Nicobar",
      "nav2_url": "/destination-andaman-and-nicobar-islands",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Bengale occidental · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/west-bengal",
      "source2_text": "Kolkata, patrimoine et création",
      "source2_url": "https://www.incredibleindia.gov.in/en/west-bengal/kolkata",
      "source3_text": "Darjeeling, le thé et le chemin de fer",
      "source3_url": "https://www.incredibleindia.gov.in/en/west-bengal/darjeeling",
      "source4_text": "Kalimpong, les cultures des collines",
      "source4_url": "https://www.incredibleindia.gov.in/en/west-bengal/kalimpong",
      "source5_text": "Le Victoria Memorial, architecture et collections",
      "source5_url": "https://www.incredibleindia.gov.in/en/west-bengal/kolkata/victoria-memorial",
      "created_at": "2026-10-13T12:23:04.000Z",
      "updated_at": "2026-10-13T12:23:04.000Z"
    },
    {
      "id": 8,
      "region": "odisha",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Nagaland",
      "nav1_url": "/destination-nagaland",
      "nav2_text": "Punjab",
      "nav2_url": "/destination-punjab",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Odisha · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/odisha",
      "source2_text": "Bhubaneswar, architecture et vie religieuse",
      "source2_url": "https://www.incredibleindia.gov.in/en/odisha/bhubaneswar",
      "source3_text": "Puri, pèlerinage et littoral",
      "source3_url": "https://www.incredibleindia.gov.in/en/odisha/puri",
      "source4_text": "Udayagiri et Khandagiri, les grottes jaïnes",
      "source4_url": "https://www.incredibleindia.gov.in/en/odisha/bhubaneswar/khandagiri-and-udayagiri-caves",
      "source5_text": "Cuttack, patrimoine et filigrane d’argent",
      "source5_url": "https://www.incredibleindia.gov.in/en/odisha/cuttack",
      "created_at": "2026-10-14T06:40:49.000Z",
      "updated_at": "2026-10-14T06:40:49.000Z"
    },
    {
      "id": 9,
      "region": "chhattisgarh",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Bihar",
      "nav1_url": "/destination-bihar",
      "nav2_text": "Goa",
      "nav2_url": "/destination-goa",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Chhattisgarh · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/chhattisgarh",
      "source2_text": "Jagdalpur, une entrée vers le Bastar",
      "source2_url": "https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur",
      "source3_text": "Raipur, entre patrimoine et ville contemporaine",
      "source3_url": "https://www.incredibleindia.gov.in/en/chhattisgarh/raipur",
      "source4_text": "La vallée de Kanger, un milieu forestier",
      "source4_url": "https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur/kanger-valley-national-park",
      "source5_text": "Bilaspur, temples et paysages de l’intérieur",
      "source5_url": "https://www.incredibleindia.gov.in/en/chhattisgarh/bilaspur",
      "created_at": "2026-10-14T07:08:54.000Z",
      "updated_at": "2026-10-14T07:08:54.000Z"
    },
    {
      "id": 11,
      "region": "andhra-pradesh",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Puducherry",
      "nav1_url": "/destination-puducherry",
      "nav2_text": "Arunachal Pradesh",
      "nav2_url": "/destination-arunachal-pradesh",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Andhra Pradesh · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh",
      "source2_text": "Amaravati, mémoire bouddhique",
      "source2_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh/amaravati",
      "source3_text": "Tirupati et les collines de Tirumala",
      "source3_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh/tirupati",
      "source4_text": "Visakhapatnam, le littoral et les reliefs",
      "source4_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh/visakhapatnam",
      "source5_text": "Anantapur, une autre histoire de l’Andhra",
      "source5_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh/anantapur",
      "created_at": "2026-10-14T07:35:57.000Z",
      "updated_at": "2026-10-14T07:35:57.000Z"
    },
    {
      "id": 12,
      "region": "telangana",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Tamil Nadu",
      "nav1_url": "/destination-tamil-nadu",
      "nav2_text": "Tripura",
      "nav2_url": "/destination-tripura",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Telangana · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/telangana",
      "source2_text": "Hyderabad, les quartiers et les héritages du Deccan",
      "source2_url": "https://www.incredibleindia.gov.in/en/telangana/hyderabad",
      "source3_text": "Golconda, comprendre une forteresse",
      "source3_url": "https://www.incredibleindia.gov.in/en/telangana/hyderabad/golconda-fort",
      "source4_text": "Ramappa, un temple de l’époque kakatiya",
      "source4_url": "https://www.incredibleindia.gov.in/en/telangana/warangal/ramappa-temple",
      "source5_text": "Warangal, les vestiges des Kakatiya",
      "source5_url": "https://www.incredibleindia.gov.in/en/telangana/warangal/warangal-fort",
      "created_at": "2026-10-14T08:26:51.000Z",
      "updated_at": "2026-10-14T08:26:51.000Z"
    },
    {
      "id": 13,
      "region": "tamil-nadu",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Sikkim",
      "nav1_url": "/destination-sikkim",
      "nav2_text": "Telangana",
      "nav2_url": "/destination-telangana",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Tamil Nadu · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/tamil-nadu",
      "source2_text": "Mamallapuram, les sculptures pallava",
      "source2_url": "https://www.incredibleindia.gov.in/en/tamil-nadu/mamallapuram",
      "source3_text": "Thanjavur, architecture et traditions artistiques",
      "source3_url": "https://www.incredibleindia.gov.in/en/tamil-nadu/thanjavur",
      "source4_text": "Madurai et le temple de Meenakshi",
      "source4_url": "https://www.incredibleindia.gov.in/en/tamil-nadu/madurai/meenakshi-amman-temple",
      "source5_text": "Ooty et les paysages des Nilgiri",
      "source5_url": "https://www.incredibleindia.gov.in/en/tamil-nadu/ooty",
      "created_at": "2026-10-14T08:52:53.000Z",
      "updated_at": "2026-10-14T08:52:53.000Z"
    },
    {
      "id": 14,
      "region": "kerala",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Karnataka",
      "nav1_url": "/destination-karnataka",
      "nav2_text": "Madhya Pradesh",
      "nav2_url": "/destination-madhya-pradesh",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Kerala · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/kerala",
      "source2_text": "Kochi, un port ouvert aux échanges",
      "source2_url": "https://www.incredibleindia.gov.in/en/kerala/kochi",
      "source3_text": "Kumarakom et le lac Vembanad",
      "source3_url": "https://www.incredibleindia.gov.in/en/kerala/kumarakom",
      "source4_text": "Munnar, collines et plantations de thé",
      "source4_url": "https://www.incredibleindia.gov.in/en/kerala/munnar",
      "source5_text": "Wayanad, collines et paysages agricoles",
      "source5_url": "https://www.incredibleindia.gov.in/en/kerala/wayanad",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-10-14T09:16:14.000Z"
    },
    {
      "id": 15,
      "region": "karnataka",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Jharkhand",
      "nav1_url": "/destination-jharkhand",
      "nav2_text": "Kerala",
      "nav2_url": "/destination-kerala",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Karnataka · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/karnataka",
      "source2_text": "Hampi, la mémoire de Vijayanagara",
      "source2_url": "https://www.incredibleindia.gov.in/en/karnataka/hampi",
      "source3_text": "Mysuru, palais et traditions urbaines",
      "source3_url": "https://www.incredibleindia.gov.in/en/karnataka/mysuru",
      "source4_text": "Badami, temples rupestres et grès rouge",
      "source4_url": "https://www.incredibleindia.gov.in/en/karnataka/badami",
      "source5_text": "Bengaluru, jardins et ville contemporaine",
      "source5_url": "https://www.incredibleindia.gov.in/en/karnataka/bengaluru",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-10-14T09:33:31.000Z"
    },
    {
      "id": 16,
      "region": "maharashtra",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Madhya Pradesh",
      "nav1_url": "/destination-madhya-pradesh",
      "nav2_text": "Manipur",
      "nav2_url": "/destination-manipur",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Maharashtra · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/maharashtra",
      "source2_text": "Ajanta, peintures et récits bouddhiques",
      "source2_url": "https://www.incredibleindia.gov.in/en/maharashtra/jalgaon/ajanta-caves",
      "source3_text": "Ellora, plusieurs traditions dans la roche",
      "source3_url": "https://www.incredibleindia.gov.in/en/maharashtra/chhatrapati-sambhaji-nagar/ellora-caves",
      "source4_text": "Mumbai, une métropole au bord de la mer",
      "source4_url": "https://www.incredibleindia.gov.in/en/maharashtra/mumbai",
      "source5_text": "Pune, histoire marathe et vie urbaine",
      "source5_url": "https://www.incredibleindia.gov.in/en/maharashtra/pune",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-10-14T09:55:46.000Z"
    },
    {
      "id": 17,
      "region": "madhya-pradesh",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Kerala",
      "nav1_url": "/destination-kerala",
      "nav2_text": "Maharashtra",
      "nav2_url": "/destination-maharashtra",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Madhya Pradesh · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh",
      "source2_text": "Bhopal, les lacs et les vieux quartiers",
      "source2_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh/bhopal",
      "source3_text": "Khajuraho, regarder les récits sculptés",
      "source3_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh/khajuraho",
      "source4_text": "Orchha, les palais et la Betwa",
      "source4_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh/orchha",
      "source5_text": "Sanchi, les récits bouddhiques dans la pierre",
      "source5_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh/bhopal/sanchi-stupa",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-10-14T10:13:11.000Z"
    },
    {
      "id": 18,
      "region": "gujarat",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Goa",
      "nav1_url": "/destination-goa",
      "nav2_text": "Haryana",
      "nav2_url": "/destination-haryana",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Gujarat · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/gujarat",
      "source2_text": "Ahmedabad, une ville historique habitée",
      "source2_url": "https://www.incredibleindia.gov.in/en/gujarat/ahmedabad",
      "source3_text": "Le Kutch, paysages salins et villages",
      "source3_url": "https://www.incredibleindia.gov.in/en/gujarat/kutch",
      "source4_text": "Dwarka, une ville de pèlerinage sur la côte",
      "source4_url": "https://www.incredibleindia.gov.in/en/gujarat/dwarka",
      "source5_text": "Vadodara, collections et héritage princier",
      "source5_url": "https://www.incredibleindia.gov.in/en/gujarat/vadodara",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 19,
      "region": "himachal-pradesh",
      "eyebrow": "POUR ALLER PLUS LOIN",
      "title": "Lectures, repères et inspirations.",
      "nav1_text": "Les récits de terrain",
      "nav1_url": "#",
      "nav2_text": "Les conseils pratiques",
      "nav2_url": "/conseils-pratiques",
      "nav3_text": "Nos voyages sur mesure",
      "nav3_url": "/creer-mon-voyage",
      "description": "Une sélection de lectures, d’articles et de documentaires pour prolonger votre découverte.",
      "source1_text": "Lonely Planet Inde du Nord",
      "source1_url": "#",
      "source2_text": "Récits d’Inde - Découverte et culture",
      "source2_url": "#",
      "source3_text": "Guides Indeora - Comprendre l’Inde",
      "source3_url": "#",
      "source4_text": "Histoire et civilisations de l’Inde",
      "source4_url": "#",
      "source5_text": "Artisanat et traditions vivantes",
      "source5_url": "#",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 20,
      "region": "bihar",
      "eyebrow": "POUR ALLER PLUS LOIN",
      "title": "Lectures, repères et inspirations.",
      "nav1_text": "Les récits de terrain",
      "nav1_url": "#",
      "nav2_text": "Les conseils pratiques",
      "nav2_url": "/conseils-pratiques",
      "nav3_text": "Nos voyages sur mesure",
      "nav3_url": "/creer-mon-voyage",
      "description": "Une sélection de lectures, d’articles et de documentaires pour prolonger votre découverte.",
      "source1_text": "Lonely Planet Inde du Nord",
      "source1_url": "#",
      "source2_text": "Récits d’Inde - Découverte et culture",
      "source2_url": "#",
      "source3_text": "Guides Indeora - Comprendre l’Inde",
      "source3_url": "#",
      "source4_text": "Histoire et civilisations de l’Inde",
      "source4_url": "#",
      "source5_text": "Artisanat et traditions vivantes",
      "source5_url": "#",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 21,
      "region": "nagaland",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Mizoram",
      "nav1_url": "/destination-mizoram",
      "nav2_text": "Odisha",
      "nav2_url": "/destination-odisha",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Nagaland · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/nagaland",
      "source2_text": "Kohima, mémoire et cultures naga",
      "source2_url": "https://www.incredibleindia.gov.in/en/nagaland/kohima",
      "source3_text": "Dimapur et les vestiges kachari",
      "source3_url": "https://www.incredibleindia.gov.in/en/nagaland/dimapur",
      "source4_text": "La vallée de Dzükou, une découverte à pied",
      "source4_url": "https://www.incredibleindia.gov.in/en/nagaland/kohima/dzukou-valley",
      "source5_text": "Khonoma, paysage et initiative communautaire",
      "source5_url": "https://www.incredibleindia.gov.in/en/nagaland/kohima/khonoma-village",
      "created_at": "2026-11-05T06:31:42.000Z",
      "updated_at": "2026-11-05T06:32:37.000Z"
    },
    {
      "id": 24,
      "region": "manipur",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Maharashtra",
      "nav1_url": "/destination-maharashtra",
      "nav2_text": "Meghalaya",
      "nav2_url": "/destination-meghalaya",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Manipur · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/manipur",
      "source2_text": "Imphal, la vallée et la vie urbaine",
      "source2_url": "https://www.incredibleindia.gov.in/en/manipur/imphal",
      "source3_text": "Kangla, mémoire des souverains meitei",
      "source3_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/kangla-fort",
      "source4_text": "Le temple de Shree Shree Govindajee",
      "source4_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/shree-govindajee-temple",
      "source5_text": "Keibul Lamjao et les paysages de Loktak",
      "source5_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/keibul-lamjao-national-park",
      "created_at": "2026-11-05T07:25:49.000Z",
      "updated_at": "2026-11-05T07:25:54.000Z"
    },
    {
      "id": 29,
      "region": "mizoram",
      "eyebrow": "POURSUIVRE LA DÉCOUVERTE",
      "title": "D’autres visages de l’Inde.",
      "nav1_text": "Meghalaya",
      "nav1_url": "/destination-meghalaya",
      "nav2_text": "Nagaland",
      "nav2_url": "/destination-nagaland",
      "nav3_text": "Revenir à la carte",
      "nav3_url": "/destinations",
      "description": "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ.",
      "source1_text": "Mizoram · vue d’ensemble",
      "source1_url": "https://www.incredibleindia.gov.in/en/mizoram",
      "source2_text": "Aizawl, la ville sur les crêtes",
      "source2_url": "https://www.incredibleindia.gov.in/en/mizoram/aizawl",
      "source3_text": "Champhai, les paysages agricoles",
      "source3_url": "https://www.incredibleindia.gov.in/en/mizoram/champhai",
      "source4_text": "Serchhip, collines et promenades",
      "source4_url": "https://www.incredibleindia.gov.in/en/mizoram/serchhip",
      "source5_text": "Lunglei, une autre perspective sur les collines",
      "source5_url": "https://www.incredibleindia.gov.in/en/mizoram/lunglei",
      "created_at": "2026-11-05T08:11:27.000Z",
      "updated_at": "2026-11-05T08:11:27.000Z"
    }
  ],
  "destination_places": [
    {
      "id": 38,
      "region": "haryana",
      "place_number": "01",
      "place_name": "Kurukshetra, les récits de la Bhagavad-Gita",
      "description1": "Kurukshetra est associé aux traditions du Mahabharata et de la Bhagavad-Gita. Les bassins sacrés, les lieux de culte et les espaces d’interprétation offrent plusieurs entrées vers ces récits. La découverte permet de comprendre un paysage de pèlerinage et la place qu’il occupe dans la culture de la région.",
      "description2": "Une visite accompagnée est utile pour distinguer les récits traditionnels, les lieux actuels et leur histoire. Choisissez cette étape pour son intérêt culturel, en lui laissant un temps d’explication suffisant.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/haryana/kurukshetra",
      "created_at": "2026-10-12T06:21:27.000Z",
      "updated_at": "2026-10-12T06:21:27.000Z"
    },
    {
      "id": 39,
      "region": "haryana",
      "place_number": "02",
      "place_name": "Gurugram, un autre visage de l’Haryana",
      "description1": "Gurugram, anciennement Gurgaon, présente un paysage urbain marqué par les entreprises et les transformations contemporaines. Ses alentours conservent aussi des traces plus anciennes, notamment vers Sohna et Farrukhnagar. Cette étape offre un contraste avec les lieux de pèlerinage et les paysages ruraux de l’Haryana.",
      "description2": "Elle convient davantage à un intérêt pour la ville contemporaine qu’à une recherche de grands monuments. Nous précisons le sujet de la visite afin qu’elle apporte quelque chose de concret au parcours.",
      "link_text": "Repères sur Incredible India",
      "link_url": "#",
      "created_at": "2026-10-12T06:21:27.000Z",
      "updated_at": "2026-10-12T06:21:27.000Z"
    },
    {
      "id": 40,
      "region": "haryana",
      "place_number": "03",
      "place_name": "Brahma Sarovar, un paysage de pèlerinage",
      "description1": "Brahma Sarovar est un grand bassin sacré de Kurukshetra, lié aux récits religieux et aux pratiques des pèlerins. Ses rives et les lieux qui l’entourent permettent d’observer les relations entre l’eau, le culte et l’espace urbain. La découverte complète une présentation de la Bhagavad-Gita et du Mahabharata.",
      "description2": "Prenez le temps de comprendre les usages avant de photographier les pratiques. Une promenade accompagnée permet de regarder le lieu avec attention et de poser des questions sans interrompre les fidèles.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/haryana/kurukshetra/brahma-sarovar",
      "created_at": "2026-10-12T06:21:27.000Z",
      "updated_at": "2026-10-12T06:21:27.000Z"
    },
    {
      "id": 41,
      "region": "haryana",
      "place_number": "04",
      "place_name": "Le Heritage Transport Museum",
      "description1": "Le Heritage Transport Museum présente l’évolution des moyens de transport en Inde, à travers véhicules, objets et représentations. Les collections donnent un sujet de visite différent des lieux de pèlerinage et de la ville contemporaine. Elles permettent de parler des déplacements, de la technique et des changements dans la vie quotidienne.",
      "description2": "Cette étape convient aux voyageurs curieux d’histoire matérielle. Choisissez quelques ensembles à approfondir et prévoyez le trajet depuis votre lieu de séjour, plutôt qu’une visite ajoutée à la dernière minute.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/haryana/gurugram/heritage-transport-museum",
      "created_at": "2026-10-12T06:21:27.000Z",
      "updated_at": "2026-10-12T06:21:27.000Z"
    },
    {
      "id": 58,
      "region": "himachal-pradesh",
      "place_number": "01",
      "place_name": "Shimla, la mémoire d’une capitale d’été",
      "description1": "Shimla conserve des bâtiments de son rôle de capitale d’été sous la domination britannique. Les promenades autour du Ridge et du Mall permettent d’observer l’architecture et le relief de la ville. Les théâtres, les lieux de mémoire et les sanctuaires ouvrent plusieurs lectures de cette étape de montagne.",
      "description2": "Prévoyez une découverte à pied adaptée aux pentes et à votre rythme. Une sélection de lieux accompagnée d’explications apporte davantage qu’une journée passée à multiplier les transferts entre points de vue.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/himachal-pradesh/shimla",
      "created_at": "2026-10-13T05:42:14.000Z",
      "updated_at": "2026-10-13T05:42:14.000Z"
    },
    {
      "id": 59,
      "region": "himachal-pradesh",
      "place_number": "02",
      "place_name": "Dharamshala et McLeod Ganj",
      "description1": "Dharamshala comprend une ville basse et un secteur plus élevé autour de McLeod Ganj. La présence de la communauté tibétaine et les lieux bouddhiques donnent un fil culturel important. Les paysages du Dhauladhar complètent l’étape, avec des promenades dont la durée dépend du terrain.",
      "description2": "Séparez le temps consacré aux traditions tibétaines de celui des excursions. Une journée culturelle peut rester calme ; une marche dans les environs demande sa propre préparation et un choix de difficulté adapté.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/himachal-pradesh/dharamshala",
      "created_at": "2026-10-13T05:42:14.000Z",
      "updated_at": "2026-10-13T05:42:14.000Z"
    },
    {
      "id": 60,
      "region": "himachal-pradesh",
      "place_number": "03",
      "place_name": "Manali, dans la vallée de Kullu",
      "description1": "Manali associe paysages de vallée, forêts et montagnes. Le temple de Hadimba Devi offre un repère culturel au milieu des arbres, tandis que les quartiers et les promenades donnent d’autres ambiances. La région permet de choisir entre une étape de séjour et un programme plus orienté vers la marche.",
      "description2": "Évitez de traiter toutes les excursions comme de courts déplacements. Nous adaptons la durée aux routes et aux activités choisies, en conservant des plages libres pour profiter de la vallée.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/himachal-pradesh/manali",
      "created_at": "2026-10-13T05:42:14.000Z",
      "updated_at": "2026-10-13T05:42:14.000Z"
    },
    {
      "id": 61,
      "region": "himachal-pradesh",
      "place_number": "04",
      "place_name": "Chamba, temples et mémoire d’une vallée",
      "description1": "Chamba conserve un patrimoine de temples et de traditions lié à l’histoire de sa vallée. Les ensembles religieux, les inscriptions et les créations artistiques permettent d’aborder une autre facette de l’Himachal. Cette étape complète Shimla, Dharamshala et Manali avec un regard davantage tourné vers les héritages locaux.",
      "description2": "Une visite commentée donne des repères sur les monuments et leur contexte. Prévoyez aussi un temps de promenade dans la ville, afin de relier le patrimoine à la vie actuelle.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/himachal-pradesh/chamba",
      "created_at": "2026-10-13T05:42:14.000Z",
      "updated_at": "2026-10-13T05:42:14.000Z"
    },
    {
      "id": 82,
      "region": "uttar-pradesh",
      "place_number": "01",
      "place_name": "Agra et le Taj Mahal",
      "description1": "Le Taj Mahal est un mausolée de marbre commandé par Shah Jahan en mémoire de Mumtaz Mahal. Inscrit au patrimoine mondial de l’UNESCO, il permet de lire les jardins, la composition architecturale et le travail décoratif. Cette visite prend davantage de sens lorsqu’elle est replacée dans l’histoire de la cour moghole.",
      "description2": "Prévoyez une étape qui laisse du temps aux explications et aux détails. Les conditions d’entrée et les horaires sont vérifiés lors de la préparation ; une visite calme vaut mieux qu’un arrêt précipité.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/agra/taj-mahal",
      "created_at": "2026-10-13T07:21:43.000Z",
      "updated_at": "2026-10-13T07:21:43.000Z"
    },
    {
      "id": 83,
      "region": "uttar-pradesh",
      "place_number": "02",
      "place_name": "Varanasi, le Gange et la vie des quartiers",
      "description1": "Varanasi, aussi appelée Kashi ou Banaras, réunit traditions religieuses, musique, artisanat et vie quotidienne. Les ghats du Gange et les ruelles donnent des lectures complémentaires de la ville. Les pratiques observées doivent être expliquées avec attention : le fleuve accueille des moments personnels et religieux qui demandent de la discrétion.",
      "description2": "Une promenade au rythme lent permet de mieux regarder et de poser des questions. Nous distinguons les temps de découverte et les espaces où il convient de rester en retrait.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi",
      "created_at": "2026-10-13T07:21:43.000Z",
      "updated_at": "2026-10-13T07:21:43.000Z"
    },
    {
      "id": 84,
      "region": "uttar-pradesh",
      "place_number": "03",
      "place_name": "Lucknow, la culture d’Awadh",
      "description1": "Lucknow conserve un patrimoine lié aux nawabs d’Awadh. Le Bara Imambara, le Rumi Darwaza et d’autres lieux de mémoire donnent des repères architecturaux et historiques. La broderie, les quartiers et la cuisine offrent d’autres entrées vers cette culture urbaine, qui mérite plus qu’un passage entre deux grandes étapes.",
      "description2": "Associez une visite patrimoniale à une rencontre ou à une dégustation. Ce rythme permet de relier les bâtiments à des pratiques encore vivantes et de donner au séjour une dimension personnelle.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/lucknow",
      "created_at": "2026-10-13T07:21:43.000Z",
      "updated_at": "2026-10-13T07:21:43.000Z"
    },
    {
      "id": 85,
      "region": "uttar-pradesh",
      "place_number": "04",
      "place_name": "Mathura et Vrindavan, les traditions de Krishna",
      "description1": "Mathura, sur la Yamuna, et Vrindavan sont étroitement associées aux récits et aux traditions de Krishna. Les temples et les rues permettent d’observer une vie de pèlerinage active. Les fêtes peuvent modifier fortement l’ambiance et l’affluence ; elles doivent être choisies comme une expérience à préparer.",
      "description2": "Une explication des récits aide à comprendre les lieux visités. Nous adaptons le parcours aux règles d’accès et à la fréquentation, en gardant du temps pour les déplacements entre les deux villes.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/uttar-pradesh/mathura",
      "created_at": "2026-10-13T07:21:43.000Z",
      "updated_at": "2026-10-13T07:21:43.000Z"
    },
    {
      "id": 90,
      "region": "bihar",
      "place_number": "01",
      "place_name": "Patna, de Pataliputra à la ville actuelle",
      "description1": "Patna occupe un territoire associé à l’ancienne Pataliputra, capitale importante de l’Inde ancienne. La ville actuelle juxtapose quartiers, bâtiments de l’époque coloniale et lieux de mémoire. Les musées et les promenades permettent de relier les grandes périodes historiques à des objets et à des espaces concrets.",
      "description2": "Cette étape est particulièrement utile en début de parcours culturel. Choisissez quelques collections et un quartier à explorer, afin de conserver du temps pour les explications et les échanges.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/bihar/patna",
      "created_at": "2026-10-13T09:08:32.000Z",
      "updated_at": "2026-10-13T09:08:32.000Z"
    },
    {
      "id": 91,
      "region": "bihar",
      "place_number": "02",
      "place_name": "Bodh Gaya et le temple de la Mahabodhi",
      "description1": "Le complexe de la Mahabodhi est lié au lieu où la tradition bouddhique situe l’Éveil du Bouddha. Son temple et les espaces qui l’entourent constituent un patrimoine inscrit à l’UNESCO et un lieu de pèlerinage actif. Les visiteurs peuvent y observer des pratiques issues de plusieurs traditions bouddhiques.",
      "description2": "Le sens de l’étape réside autant dans le contexte que dans l’architecture. Prévoyez une découverte calme, avec des explications sur les lieux et une attention aux personnes venues pratiquer.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/bihar/gaya/mahabodhi-temple",
      "created_at": "2026-10-13T09:08:32.000Z",
      "updated_at": "2026-10-13T09:08:32.000Z"
    },
    {
      "id": 92,
      "region": "bihar",
      "place_number": "03",
      "place_name": "Gaya, les traditions de la Phalgu",
      "description1": "Gaya se découvre autour de la Phalgu et de lieux de pèlerinage hindous. Le temple de Vishnupad constitue un repère important, tandis que les quartiers et les pratiques donnent une autre lecture de la ville. Cette étape complète Bodh Gaya, sans confondre les traditions et les fonctions de ces deux lieux.",
      "description2": "Une présentation des usages aide à comprendre les gestes observés. Nous précisons les espaces accessibles et gardons une approche attentive aux personnes venues accomplir des pratiques religieuses.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/bihar/gaya",
      "created_at": "2026-10-13T09:08:32.000Z",
      "updated_at": "2026-10-13T09:08:32.000Z"
    },
    {
      "id": 93,
      "region": "bihar",
      "place_number": "04",
      "place_name": "Arrah, patrimoine et mémoire",
      "description1": "Arrah offre une autre entrée vers l’histoire du Bihar, entre monuments, temples et mémoire de la résistance à la domination britannique. La ville permet d’aborder des récits différents de ceux de Patna et des grands lieux bouddhiques. Les sites se choisissent selon le thème souhaité et les possibilités de visite.",
      "description2": "Consacrez du temps au contexte et à quelques lieux identifiés. Une étape bien expliquée apporte davantage qu’une succession de monuments dont les liens avec l’histoire restent obscurs.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/bihar/arrah",
      "created_at": "2026-10-13T09:08:32.000Z",
      "updated_at": "2026-10-13T09:08:32.000Z"
    },
    {
      "id": 130,
      "region": "andhra-pradesh",
      "place_number": "01",
      "place_name": "Amaravati, mémoire bouddhique",
      "description1": "Sur les rives de la Krishna, Amaravati conserve un patrimoine lié au bouddhisme ancien. Le grand stupa et les œuvres qui lui sont associées permettent de parler des récits représentés dans la pierre, des échanges et des traditions religieuses. Cette étape intéresse particulièrement les voyageurs qui souhaitent donner un contexte historique à leurs visites.",
      "description2": "Prévoyez une découverte commentée plutôt qu’un simple arrêt photographique. Le site prend davantage de sens lorsque les fragments, les images et l’organisation ancienne du monument sont mis en relation.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh/amaravati",
      "created_at": "2026-10-14T08:10:04.000Z",
      "updated_at": "2026-10-14T08:10:04.000Z"
    },
    {
      "id": 131,
      "region": "andhra-pradesh",
      "place_number": "02",
      "place_name": "Tirupati et les collines de Tirumala",
      "description1": "Tirupati constitue la porte d’entrée vers le sanctuaire de Venkateswara à Tirumala. Le voyage permet d’aborder un grand lieu de pèlerinage hindou et les pratiques des fidèles. La fréquentation fait partie de l’expérience : il faut comprendre le fonctionnement des visites, les attentes et les usages avant d’envisager une étape.",
      "description2": "Choisissez cette découverte si la vie religieuse vous intéresse. Nous précisons les possibilités de visite et leur durée avant de l’intégrer au parcours, sans promettre une entrée immédiate.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh/tirupati",
      "created_at": "2026-10-14T08:10:04.000Z",
      "updated_at": "2026-10-14T08:10:04.000Z"
    },
    {
      "id": 132,
      "region": "andhra-pradesh",
      "place_number": "03",
      "place_name": "Visakhapatnam, le littoral et les reliefs",
      "description1": "Visakhapatnam, également appelée Vizag, associe un paysage côtier à des lieux de mémoire et à des excursions vers les reliefs de l’intérieur. Le front de mer permet une première approche de la ville. Les visites urbaines et les paysages voisins donnent des rythmes différents, à distinguer dans le programme.",
      "description2": "Gardez une vraie pause sur le littoral. Si vous souhaitez poursuivre vers les collines, prévoyez une étape dédiée plutôt qu’un aller-retour ajouté à une journée déjà remplie.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh/visakhapatnam",
      "created_at": "2026-10-14T08:10:04.000Z",
      "updated_at": "2026-10-14T08:10:04.000Z"
    },
    {
      "id": 133,
      "region": "andhra-pradesh",
      "place_number": "04",
      "place_name": "Anantapur, une autre histoire de l’Andhra",
      "description1": "Anantapur, dans l’ouest de l’État, propose une lecture du patrimoine liée notamment à Vijayanagara. Ses monuments et les sites des environs complètent les étapes de la côte et des grandes villes de pèlerinage. Le parcours peut privilégier l’architecture, les récits religieux ou une découverte plus quotidienne de la région.",
      "description2": "Prévoyez un programme ciblé et des trajets réalistes. Cette étape prend davantage de sens lorsqu’elle s’inscrit dans un fil historique, plutôt que comme un détour ajouté entre deux longues liaisons.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/andhra-pradesh/anantapur",
      "created_at": "2026-10-14T08:10:04.000Z",
      "updated_at": "2026-10-14T08:10:04.000Z"
    },
    {
      "id": 142,
      "region": "telangana",
      "place_number": "01",
      "place_name": "Hyderabad, les quartiers et les héritages du Deccan",
      "description1": "Hyderabad associe un patrimoine historique à une grande métropole contemporaine. Le Charminar et les quartiers anciens donnent une entrée vers l’histoire, les marchés et les traditions culinaires. Les autres ensembles doivent être choisis selon le thème du séjour, plutôt que réunis dans une journée de déplacements continus.",
      "description2": "Une promenade accompagnée peut associer architecture, objets et dégustation. Nous définissons un secteur et un rythme pour que les échanges gardent leur place dans la découverte.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/telangana/hyderabad",
      "created_at": "2026-10-14T08:40:51.000Z",
      "updated_at": "2026-10-14T08:40:51.000Z"
    },
    {
      "id": 143,
      "region": "telangana",
      "place_number": "02",
      "place_name": "Golconda, comprendre une forteresse",
      "description1": "Le fort de Golconda permet de lire l’histoire des pouvoirs du Deccan, notamment celle des Qutb Shahi. Ses murs, ses espaces et sa position montrent l’organisation d’une grande forteresse. L’intérêt de la visite tient autant aux fonctions des ensembles qu’aux points de vue sur les environs.",
      "description2": "Prévoyez une découverte adaptée aux pentes et aux escaliers. Un accompagnement aide à comprendre les différentes parties et à choisir un parcours cohérent avec votre énergie.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/telangana/hyderabad/golconda-fort",
      "created_at": "2026-10-14T08:40:51.000Z",
      "updated_at": "2026-10-14T08:40:51.000Z"
    },
    {
      "id": 144,
      "region": "telangana",
      "place_number": "03",
      "place_name": "Ramappa, un temple de l’époque kakatiya",
      "description1": "Le temple de Rudreshwara, couramment appelé Ramappa, se situe à Palampet et date de l’époque kakatiya. Ses piliers et ses sculptures donnent un accès particulièrement riche aux techniques et aux représentations de cette architecture. Le monument UNESCO constitue une excursion patrimoniale à organiser avec un trajet dédié.",
      "description2": "Une lecture du détail demande du temps sur place. Nous précisons les liaisons et les visites complémentaires, afin de ne pas transformer la journée en simple aller-retour pour une photographie.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/telangana/warangal/ramappa-temple",
      "created_at": "2026-10-14T08:40:51.000Z",
      "updated_at": "2026-10-14T08:40:51.000Z"
    },
    {
      "id": 145,
      "region": "telangana",
      "place_number": "04",
      "place_name": "Warangal, les vestiges des Kakatiya",
      "description1": "Le fort de Warangal permet de lire un patrimoine lié aux souverains Kakatiya. Les portes sculptées et les vestiges donnent des repères sur l’architecture et l’organisation d’un ancien centre de pouvoir. Cette étape complète le temple de Ramappa avec un regard différent sur l’histoire de la région.",
      "description2": "Une lecture accompagnée aide à replacer les fragments dans leur contexte. Nous prévoyons le temps de visite et les liaisons, afin de distinguer les découvertes plutôt que de les parcourir rapidement.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/telangana/warangal/warangal-fort",
      "created_at": "2026-10-14T08:40:51.000Z",
      "updated_at": "2026-10-14T08:40:51.000Z"
    },
    {
      "id": 158,
      "region": "tamil-nadu",
      "place_number": "01",
      "place_name": "Mamallapuram, les sculptures pallava",
      "description1": "Mamallapuram, aussi appelée Mahabalipuram, conserve un ensemble de monuments pallava inscrit à l’UNESCO. Temples rupestres, rathas monolithiques et sculptures permettent de comparer plusieurs manières de travailler la pierre. Le cadre côtier complète cette lecture, qui mérite du temps pour les détails et les récits représentés.",
      "description2": "Une visite accompagnée aide à relier les ensembles plutôt qu’à les regarder isolément. Gardez une pause sur le littoral pour donner à la journée un rythme équilibré.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/tamil-nadu/mamallapuram",
      "created_at": "2026-10-14T09:02:11.000Z",
      "updated_at": "2026-10-14T09:02:11.000Z"
    },
    {
      "id": 159,
      "region": "tamil-nadu",
      "place_number": "02",
      "place_name": "Thanjavur, architecture et traditions artistiques",
      "description1": "Thanjavur, dans le delta de la Cauvery, constitue un grand repère de l’histoire chola. Le temple de Brihadisvara permet de comprendre l’ampleur de cette architecture et sa place dans la ville. Les traditions artistiques offrent d’autres pistes pour prolonger l’étape, selon les lieux et les rencontres accessibles.",
      "description2": "Choisissez un fil entre architecture, peinture et autres savoir-faire. Prévoyez du temps pour les explications, en gardant à l’esprit que les lieux religieux possèdent leurs propres usages.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/tamil-nadu/thanjavur",
      "created_at": "2026-10-14T09:02:11.000Z",
      "updated_at": "2026-10-14T09:02:11.000Z"
    },
    {
      "id": 160,
      "region": "tamil-nadu",
      "place_number": "03",
      "place_name": "Madurai et le temple de Meenakshi",
      "description1": "Le temple de Meenakshi constitue un repère central de Madurai et de l’architecture religieuse tamoule. Ses sculptures, ses espaces et ses traditions permettent d’aborder les récits associés aux divinités. La visite demande de distinguer le patrimoine visible des pratiques qui rythment un lieu de culte actif.",
      "description2": "Nous précisons les possibilités d’accès et les règles applicables. Les explications et une promenade autour du temple complètent utilement la visite, même lorsque certains espaces ne sont pas accessibles à tous.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/tamil-nadu/madurai/meenakshi-amman-temple",
      "created_at": "2026-10-14T09:02:11.000Z",
      "updated_at": "2026-10-14T09:02:11.000Z"
    },
    {
      "id": 161,
      "region": "tamil-nadu",
      "place_number": "04",
      "place_name": "Ooty et les paysages des Nilgiri",
      "description1": "Ooty, aussi appelée Udhagamandalam, propose une autre ambiance du Tamil Nadu, autour des reliefs des Nilgiri et des plantations de thé. Les jardins, les quartiers et le patrimoine ferroviaire offrent des pistes complémentaires. Les cultures et les paysages des collines donnent un contraste avec les grands temples de la plaine.",
      "description2": "Choisissez une étape suffisamment longue pour profiter du lieu. Les routes et les activités demandent une organisation distincte ; une promenade ou une visite de plantation mérite du temps et un accueil confirmé.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/tamil-nadu/ooty",
      "created_at": "2026-10-14T09:02:11.000Z",
      "updated_at": "2026-10-14T09:02:11.000Z"
    },
    {
      "id": 178,
      "region": "kerala",
      "place_number": "01",
      "place_name": "Kochi, un port ouvert aux échanges",
      "description1": "Kochi permet de lire plusieurs histoires de commerce et de circulation culturelle. Fort Kochi et Mattancherry donnent des portes d’entrée vers les quartiers anciens, les lieux religieux et l’architecture. Les promenades montrent comment ce patrimoine côtoie la vie d’une ville contemporaine et les activités du littoral.",
      "description2": "Un parcours à pied et quelques visites choisies suffisent à composer une belle journée. Gardez du temps pour les explications et les rencontres, plutôt que de chercher à entrer partout.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/kerala/kochi",
      "created_at": "2026-10-14T09:22:29.000Z",
      "updated_at": "2026-10-14T09:22:29.000Z"
    },
    {
      "id": 179,
      "region": "kerala",
      "place_number": "02",
      "place_name": "Kumarakom et le lac Vembanad",
      "description1": "Kumarakom s’inscrit dans les paysages du lac Vembanad et des backwaters. Les voies d’eau, les villages et l’observation des oiseaux donnent plusieurs pistes de découverte. Une sortie sur l’eau et un séjour sur les rives ne produisent pas la même expérience ; il faut choisir selon le rythme recherché.",
      "description2": "Nous précisons le type de navigation et le temps souhaité à terre. Une étape calme peut privilégier les promenades et les paysages, sans devoir ajouter une nuit en bateau.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/kerala/kumarakom",
      "created_at": "2026-10-14T09:22:29.000Z",
      "updated_at": "2026-10-14T09:22:29.000Z"
    },
    {
      "id": 180,
      "region": "kerala",
      "place_number": "03",
      "place_name": "Munnar, collines et plantations de thé",
      "description1": "Munnar offre un paysage de reliefs et de plantations de thé, dont l’histoire s’est développée notamment à l’époque britannique. La région permet de relier le travail agricole, les vues sur les collines et les milieux naturels. Les excursions se choisissent selon les routes, la météo et l’intérêt pour les activités proposées.",
      "description2": "Une visite de plantation ou une marche mérite un accueil et un itinéraire précis. Prévoyez du temps pour comprendre le travail du thé, au-delà de la seule photographie des rangées de plants.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/kerala/munnar",
      "created_at": "2026-10-14T09:22:29.000Z",
      "updated_at": "2026-10-14T09:22:29.000Z"
    },
    {
      "id": 181,
      "region": "kerala",
      "place_number": "04",
      "place_name": "Wayanad, collines et paysages agricoles",
      "description1": "Wayanad se situe dans les reliefs du nord-est du Kerala. Les forêts, les cultures et les plantations de café ou d’épices donnent plusieurs pistes de découverte. Les sites et les promenades des environs doivent être choisis selon le terrain, avec un programme qui distingue les sorties nature des rencontres.",
      "description2": "Cette étape mérite du temps de séjour plutôt qu’un bref détour. Nous précisons l’accès aux lieux et la difficulté des marches, puis adaptons le programme à votre curiosité et à votre rythme.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/kerala/wayanad",
      "created_at": "2026-10-14T09:22:29.000Z",
      "updated_at": "2026-10-14T09:22:29.000Z"
    },
    {
      "id": 198,
      "region": "karnataka",
      "place_number": "01",
      "place_name": "Hampi, la mémoire de Vijayanagara",
      "description1": "Hampi conserve les monuments de l’ancienne capitale de Vijayanagara dans un paysage de rochers, au bord de la Tungabhadra. Le temple de Virupaksha et les ensembles royaux constituent des lectures complémentaires. Le site UNESCO se comprend par sa géographie autant que par ses sculptures et ses bâtiments.",
      "description2": "Répartissez les visites sur des temps distincts pour éviter la fatigue. Une lecture accompagnée aide à relier les monuments entre eux et à comprendre leurs fonctions dans l’ancienne ville.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/karnataka/hampi",
      "created_at": "2026-10-14T09:47:55.000Z",
      "updated_at": "2026-10-14T09:47:55.000Z"
    },
    {
      "id": 199,
      "region": "karnataka",
      "place_number": "02",
      "place_name": "Mysuru, palais et traditions urbaines",
      "description1": "Mysuru conserve un patrimoine lié aux traditions royales du Karnataka. Son palais et les collines de Chamundi donnent deux repères importants, tandis que les marchés et les quartiers permettent une découverte plus quotidienne. La ville offre un contraste avec les grands sites archéologiques du nord de l’État.",
      "description2": "Associez un monument à une promenade et à une pause de dégustation. Cette combinaison permet de garder un rythme agréable et de comprendre la ville comme un espace habité, au-delà de ses façades.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/karnataka/mysuru",
      "created_at": "2026-10-14T09:47:55.000Z",
      "updated_at": "2026-10-14T09:47:55.000Z"
    },
    {
      "id": 200,
      "region": "karnataka",
      "place_number": "03",
      "place_name": "Badami, temples rupestres et grès rouge",
      "description1": "Badami se distingue par ses falaises de grès rouge et ses temples creusés dans la roche. L’histoire des Chalukya donne un contexte aux sculptures et à l’organisation des ensembles. Les vues sur le bassin et les reliefs environnants complètent la lecture architecturale et rendent cette étape particulièrement visuelle.",
      "description2": "Prenez le temps de regarder les scènes sculptées et d’en comprendre les récits. Le parcours se prépare aussi selon les escaliers et votre aisance à marcher, sans précipiter la visite.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/karnataka/badami",
      "created_at": "2026-10-14T09:47:55.000Z",
      "updated_at": "2026-10-14T09:47:55.000Z"
    },
    {
      "id": 201,
      "region": "karnataka",
      "place_number": "04",
      "place_name": "Bengaluru, jardins et ville contemporaine",
      "description1": "Bengaluru associe son rôle de métropole technologique à des jardins, des marchés et des monuments. Cubbon Park et le Bangalore Palace constituent deux pistes différentes de découverte. La ville permet d’aborder les transformations contemporaines du Karnataka, en complément des patrimoines de Hampi, Mysuru et Badami.",
      "description2": "Un programme par quartier limite les déplacements et rend la journée plus agréable. Nous choisissons un fil entre patrimoine, jardins et vie quotidienne, en gardant de vraies pauses.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/karnataka/bengaluru",
      "created_at": "2026-10-14T09:47:55.000Z",
      "updated_at": "2026-10-14T09:47:55.000Z"
    },
    {
      "id": 210,
      "region": "maharashtra",
      "place_number": "01",
      "place_name": "Ajanta, peintures et récits bouddhiques",
      "description1": "Les grottes d’Ajanta conservent des peintures et des sculptures qui donnent une lecture majeure de l’art bouddhique. Creusés dans la roche, les ensembles associent architecture et récits figurés. Le site UNESCO mérite une visite centrée sur quelques scènes et sur leurs fonctions, plutôt qu’un passage rapide dans chaque salle.",
      "description2": "Une explication aide à regarder les œuvres malgré les conditions d’éclairage et les espaces parfois fréquentés. Prévoyez une journée qui laisse aussi du temps aux trajets et aux pauses.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/maharashtra/jalgaon/ajanta-caves",
      "created_at": "2026-10-14T10:06:16.000Z",
      "updated_at": "2026-10-14T10:06:16.000Z"
    },
    {
      "id": 211,
      "region": "maharashtra",
      "place_number": "02",
      "place_name": "Ellora, plusieurs traditions dans la roche",
      "description1": "Ellora réunit des monuments bouddhiques, hindous et jaïns, creusés dans un même paysage rocheux. Le temple de Kailasa constitue un repère particulièrement important pour comprendre l’ampleur du travail architectural. Le site UNESCO permet de comparer des formes et des usages, sans les confondre dans une seule histoire.",
      "description2": "Sélectionnez les ensembles en fonction de votre curiosité et de votre énergie. Une lecture de qualité demande du temps ; toutes les grottes n’ont pas besoin d’être visitées pour saisir la richesse du lieu.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/maharashtra/chhatrapati-sambhaji-nagar/ellora-caves",
      "created_at": "2026-10-14T10:06:16.000Z",
      "updated_at": "2026-10-14T10:06:16.000Z"
    },
    {
      "id": 212,
      "region": "maharashtra",
      "place_number": "03",
      "place_name": "Mumbai, une métropole au bord de la mer",
      "description1": "Mumbai associe patrimoine urbain, grands bâtiments de l’époque coloniale et vie contemporaine. Les quartiers, les marchés et le littoral donnent des ambiances différentes. Une promenade peut s’attacher à l’architecture, aux activités portuaires ou à la création, plutôt qu’essayer de résumer toute la métropole en une journée.",
      "description2": "Définissez un thème et un secteur pour limiter les déplacements. Nous organisons les visites autour de la circulation et des distances, en conservant des pauses qui permettent de profiter de la ville.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/maharashtra/mumbai",
      "created_at": "2026-10-14T10:06:16.000Z",
      "updated_at": "2026-10-14T10:06:16.000Z"
    },
    {
      "id": 213,
      "region": "maharashtra",
      "place_number": "04",
      "place_name": "Pune, histoire marathe et vie urbaine",
      "description1": "Pune conserve un patrimoine lié notamment à l’histoire marathe, tout en étant une grande ville d’enseignement et d’activités contemporaines. Shaniwar Wada et les autres lieux de mémoire donnent des repères sur les pouvoirs et les événements. Les quartiers permettent de prolonger cette lecture au-delà des monuments.",
      "description2": "Choisissez quelques sites et un secteur de promenade. Nous tenons compte de la circulation pour garder du temps à pied et éviter une journée consacrée essentiellement aux transferts.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/maharashtra/pune",
      "created_at": "2026-10-14T10:06:16.000Z",
      "updated_at": "2026-10-14T10:06:16.000Z"
    },
    {
      "id": 222,
      "region": "madhya-pradesh",
      "place_number": "01",
      "place_name": "Bhopal, les lacs et les vieux quartiers",
      "description1": "Bhopal associe ses paysages de lacs à des quartiers anciens, des mosquées et des lieux culturels. Les marchés donnent une lecture quotidienne de la ville, tandis que les collections permettent de replacer la région dans son histoire. Cette étape peut aussi servir de point de départ à un parcours patrimonial plus large.",
      "description2": "Choisissez un musée ou un thème et une promenade complémentaire. Le temps passé à comprendre les objets et les quartiers apporte une profondeur que n’offre pas une simple liste de monuments.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh/bhopal",
      "created_at": "2026-10-14T10:17:51.000Z",
      "updated_at": "2026-10-14T10:17:51.000Z"
    },
    {
      "id": 223,
      "region": "madhya-pradesh",
      "place_number": "02",
      "place_name": "Khajuraho, regarder les récits sculptés",
      "description1": "Les temples de Khajuraho sont inscrits au patrimoine mondial de l’UNESCO. Leurs sculptures évoquent de nombreux sujets de la vie et des traditions religieuses, au-delà des images les plus souvent reproduites. Une lecture accompagnée permet de comprendre l’ensemble des compositions et la place des figures dans l’architecture.",
      "description2": "Prévoyez une visite qui donne du temps au détail. Observer les scènes, les mouvements et les différents ensembles transforme cette étape en découverte artistique, plutôt qu’en succession de photographies.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh/khajuraho",
      "created_at": "2026-10-14T10:17:51.000Z",
      "updated_at": "2026-10-14T10:17:51.000Z"
    },
    {
      "id": 224,
      "region": "madhya-pradesh",
      "place_number": "03",
      "place_name": "Orchha, les palais et la Betwa",
      "description1": "Orchha conserve un ensemble de palais et de monuments lié aux souverains bundela. Le Raj Mahal et les autres bâtiments du fort permettent de lire les influences architecturales et l’organisation de l’ancienne cour. La proximité de la Betwa donne une autre dimension au paysage de cette petite ville.",
      "description2": "Une étape avec du temps libre permet de revenir vers les monuments ou de prolonger la promenade. Nous choisissons les visites selon votre intérêt pour l’architecture, la peinture ou les lieux de culte.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh/orchha",
      "created_at": "2026-10-14T10:17:51.000Z",
      "updated_at": "2026-10-14T10:17:51.000Z"
    },
    {
      "id": 225,
      "region": "madhya-pradesh",
      "place_number": "04",
      "place_name": "Sanchi, les récits bouddhiques dans la pierre",
      "description1": "Le site de Sanchi, inscrit à l’UNESCO, conserve des stupas et des portes sculptées qui permettent de lire des récits bouddhiques. Les reliefs, l’organisation des ensembles et leur histoire donnent un fil de visite particulièrement riche. Cette excursion complète Bhopal et les autres grands patrimoines de l’Inde centrale.",
      "description2": "Une lecture accompagnée aide à reconnaître les scènes et les symboles. Prévoyez du temps devant les sculptures plutôt qu’une promenade qui se limite à faire le tour des monuments.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/madhya-pradesh/bhopal/sanchi-stupa",
      "created_at": "2026-10-14T10:17:51.000Z",
      "updated_at": "2026-10-14T10:17:51.000Z"
    },
    {
      "id": 226,
      "region": "gujarat",
      "place_number": "01",
      "place_name": "Ahmedabad, une ville historique habitée",
      "description1": "Le centre historique d’Ahmedabad est inscrit au patrimoine mondial de l’UNESCO. Ses quartiers, ses maisons et ses monuments donnent une lecture de la ville qui complète celle de la métropole actuelle. L’ashram de Sabarmati permet aussi d’aborder le parcours de Gandhi et l’histoire du mouvement pour l’indépendance.",
      "description2": "Une promenade à pied et une visite de lieu de mémoire forment deux expériences complémentaires. Choisissez un quartier et laissez du temps à l’observation des usages, des façades et des espaces partagés.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/gujarat/ahmedabad",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 227,
      "region": "gujarat",
      "place_number": "02",
      "place_name": "Le Kutch, paysages salins et villages",
      "description1": "Les paysages du Kutch associent plaines salines et espaces qui changent avec les saisons. Le Grand Rann et le Petit Rann ne doivent pas être confondus : les environnements et les sorties possibles diffèrent. Les villages et les pratiques artisanales donnent d’autres fils de découverte autour de ces paysages.",
      "description2": "Décidez si votre priorité est la nature, les textiles ou les rencontres. Nous construisons ensuite les étapes autour de lieux précis, avec une vérification des conditions saisonnières et des déplacements.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/gujarat/kutch",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 228,
      "region": "gujarat",
      "place_number": "03",
      "place_name": "Dwarka, une ville de pèlerinage sur la côte",
      "description1": "Dwarka occupe une place importante dans les traditions liées à Krishna et dans les parcours de pèlerinage hindous. Le temple de Dwarkadhish donne un repère central à la découverte. Le littoral apporte une autre ambiance, qui permet de relier l’histoire religieuse à la géographie de cette ville côtière.",
      "description2": "Prévoyez des explications sur les récits et les pratiques, puis une promenade distincte. Les usages d’un sanctuaire actif demandent de suivre les indications locales et d’adapter la visite à l’affluence.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/gujarat/dwarka",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 229,
      "region": "gujarat",
      "place_number": "04",
      "place_name": "Vadodara, collections et héritage princier",
      "description1": "Vadodara associe l’histoire des Gaekwad à des palais, des collections et une vie culturelle importante. Le palais Lakshmi Vilas constitue un repère pour comprendre cette ancienne cour. La ville apporte un autre regard sur le Gujarat, en complément des quartiers d’Ahmedabad et des paysages du Kutch.",
      "description2": "Une visite patrimoniale et un temps consacré aux collections forment un parcours cohérent. Nous précisons les accès et privilégions une découverte ciblée, plutôt qu’un programme chargé de déplacements.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/gujarat/vadodara",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 250,
      "region": "arunachal-pradesh",
      "place_number": "01",
      "place_name": "Tawang, un paysage de monastères",
      "description1": "Tawang ouvre une perspective sur le bouddhisme tibétain dans l’Himalaya oriental. Le monastère constitue un repère essentiel, entouré de paysages de montagne. Les routes qui conduisent à la ville participent aussi au voyage : les cols et les vallées demandent un programme qui tient compte du relief.",
      "description2": "Consacrez du temps à la lecture des lieux et à l’observation des usages. Une visite accompagnée permet de comprendre ce qui peut être photographié et les moments où il convient de rester en retrait.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/arunachal-pradesh/tawang",
      "created_at": "2026-11-04T10:13:47.000Z",
      "updated_at": "2026-11-04T10:13:47.000Z"
    },
    {
      "id": 251,
      "region": "arunachal-pradesh",
      "place_number": "02",
      "place_name": "Mechuka, la vallée du Siyom",
      "description1": "Mechuka, aussi orthographiée Menchuka, se situe dans une vallée parcourue par le Siyom. Les montagnes, les pins et les villages composent un paysage différent de celui de Tawang. La découverte peut associer des promenades et des échanges, en laissant les habitants présenter leurs propres histoires et pratiques.",
      "description2": "Cette étape mérite plusieurs temps de découverte plutôt qu’une arrivée tardive suivie d’un départ immédiat. Choisissez-la pour son atmosphère et ses paysages, en acceptant les contraintes des déplacements de montagne.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/arunachal-pradesh/mechuka",
      "created_at": "2026-11-04T10:13:47.000Z",
      "updated_at": "2026-11-04T10:13:47.000Z"
    },
    {
      "id": 252,
      "region": "arunachal-pradesh",
      "place_number": "03",
      "place_name": "Itanagar, une porte d’entrée culturelle",
      "description1": "La capitale de l’Arunachal offre une première lecture de la région. Le fort d’Ita et les collections culturelles de la ville permettent de relier des vestiges historiques à la diversité des communautés. Itanagar donne ainsi des repères utiles avant un parcours vers les vallées, sans représenter à elle seule tout l’État.",
      "description2": "Commencer par des explications et des collections aide à mieux regarder les étapes suivantes. Nous adaptons le temps sur place à vos intérêts et à l’itinéraire retenu.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/arunachal-pradesh/itanagar",
      "created_at": "2026-11-04T10:13:47.000Z",
      "updated_at": "2026-11-04T10:13:47.000Z"
    },
    {
      "id": 253,
      "region": "arunachal-pradesh",
      "place_number": "04",
      "place_name": "Ziro, les rizières et les villages apatani",
      "description1": "La vallée de Ziro associe rizières, villages apatani et collines boisées. Son paysage permet de comprendre les relations entre agriculture et vie locale. La découverte peut porter sur les formes d’habitat, les pratiques et les récits, avec une attention aux différences entre les communautés de l’Arunachal.",
      "description2": "Une promenade accompagnée et un accueil préparé permettent des échanges plus riches. Nous choisissons les rencontres selon les possibilités réelles, sans improviser sur place.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/arunachal-pradesh/ziro",
      "created_at": "2026-11-04T10:13:47.000Z",
      "updated_at": "2026-11-04T10:13:47.000Z"
    },
    {
      "id": 254,
      "region": "nagaland",
      "place_number": "01",
      "place_name": "Kohima, mémoire et cultures naga",
      "description1": "Kohima porte la mémoire d’une importante bataille de la Seconde Guerre mondiale. Le cimetière de guerre offre un lieu de lecture et de recueillement, tandis que les quartiers et les espaces culturels donnent un autre regard sur la ville. Cette étape peut ouvrir un parcours consacré aux communautés et aux paysages du Nagaland.",
      "description2": "Distinguez le temps de mémoire du temps de rencontre. Un accompagnement aide à replacer les événements historiques et à comprendre la diversité des cultures, sans les réunir dans un récit unique.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/nagaland/kohima",
      "created_at": "2026-11-05T06:22:40.000Z",
      "updated_at": "2026-11-05T06:22:40.000Z"
    },
    {
      "id": 255,
      "region": "nagaland",
      "place_number": "02",
      "place_name": "Dimapur et les vestiges kachari",
      "description1": "Dimapur constitue une importante porte d’entrée urbaine du Nagaland. Les vestiges de l’ancien centre kachari, notamment ses structures de pierre, donnent un repère historique au milieu de la ville actuelle. Les marchés et les quartiers permettent de compléter cette visite par une lecture des activités contemporaines.",
      "description2": "Choisissez les lieux selon le thème du voyage et le temps disponible. L’étape peut être culturelle autant que pratique, à condition de lui donner un sujet précis et une durée suffisante.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/nagaland/dimapur",
      "created_at": "2026-11-05T06:22:40.000Z",
      "updated_at": "2026-11-05T06:22:40.000Z"
    },
    {
      "id": 256,
      "region": "nagaland",
      "place_number": "03",
      "place_name": "La vallée de Dzükou, une découverte à pied",
      "description1": "La vallée de Dzükou offre un paysage de reliefs ondulés et de floraisons saisonnières. La marche constitue une part essentielle de cette découverte ; elle ne se résume pas à l’arrivée sur un point de vue. Les conditions de terrain et l’effort demandé doivent être évalués avant de choisir cette excursion.",
      "description2": "Nous précisons le parcours avec un accompagnement adapté. Prévoir du temps, des pauses et un programme compatible avec vos capacités compte davantage que d’ajouter cette étape à une liste de lieux à voir.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/nagaland/kohima/dzukou-valley",
      "created_at": "2026-11-05T06:22:40.000Z",
      "updated_at": "2026-11-05T06:22:40.000Z"
    },
    {
      "id": 257,
      "region": "nagaland",
      "place_number": "04",
      "place_name": "Khonoma, paysage et initiative communautaire",
      "description1": "Khonoma permet d’aborder la vie d’un village angami et les initiatives locales de protection de l’environnement. L’habitat, les cultures et les récits donnent une lecture du paysage qui complète Kohima. La découverte repose sur les personnes qui accueillent et expliquent le lieu, plutôt que sur une simple promenade extérieure.",
      "description2": "Un accueil préparé rend les échanges plus riches et plus clairs. Nous choisissons les visites selon les possibilités réelles, en respectant les activités et les espaces de la communauté.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/nagaland/kohima/khonoma-village",
      "created_at": "2026-11-05T06:22:40.000Z",
      "updated_at": "2026-11-05T06:22:40.000Z"
    },
    {
      "id": 274,
      "region": "manipur",
      "place_number": "01",
      "place_name": "Imphal, la vallée et la vie urbaine",
      "description1": "Imphal donne une première lecture du Manipur à travers ses marchés, ses lieux de mémoire et sa situation dans la vallée. Les paysages des environs permettent des prolongements, sous réserve de conditions adaptées. Le voyage doit distinguer les expériences urbaines, les visites culturelles et les excursions vers la nature.",
      "description2": "Nous confirmons d’abord les conditions locales et les possibilités de déplacement. Le programme est ensuite construit autour de lieux accessibles et d’un accueil identifié, plutôt que d’un itinéraire supposé réalisable.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/manipur/imphal",
      "created_at": "2026-11-05T07:14:18.000Z",
      "updated_at": "2026-11-05T07:14:18.000Z"
    },
    {
      "id": 275,
      "region": "manipur",
      "place_number": "02",
      "place_name": "Kangla, mémoire des souverains meitei",
      "description1": "Kangla conserve la mémoire d’un ancien centre politique et religieux au cœur d’Imphal. Ce lieu est lié aux souverains meitei et à l’histoire du Manipur. La découverte des vestiges et des espaces permet de parler de pouvoir, de traditions et de transmission, avec une présentation qui distingue les différentes périodes.",
      "description2": "Une lecture accompagnée donne les repères nécessaires pour comprendre le site. Le temps de visite se précise selon les accès confirmés et les conditions du moment.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/kangla-fort",
      "created_at": "2026-11-05T07:14:18.000Z",
      "updated_at": "2026-11-05T07:14:18.000Z"
    },
    {
      "id": 276,
      "region": "manipur",
      "place_number": "03",
      "place_name": "Le temple de Shree Shree Govindajee",
      "description1": "À Imphal, le temple de Shree Shree Govindajee est un important lieu de tradition vishnouite. Les figures de Krishna et de Radha constituent des repères pour comprendre les pratiques et les récits associés au sanctuaire. La visite demande de considérer le bâtiment comme un lieu de culte actif.",
      "description2": "Prévoyez des explications sur les usages et suivez les indications locales. Nous adaptons le passage aux conditions d’accueil plutôt que de promettre l’accès à chaque espace ou à chaque cérémonie.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/shree-govindajee-temple",
      "created_at": "2026-11-05T07:14:18.000Z",
      "updated_at": "2026-11-05T07:14:18.000Z"
    },
    {
      "id": 277,
      "region": "manipur",
      "place_number": "04",
      "place_name": "Keibul Lamjao et les paysages de Loktak",
      "description1": "Le parc de Keibul Lamjao est lié au lac Loktak et à ses phumdis, masses flottantes formées de végétation et de matière organique. Il abrite notamment le sangai, un cerf associé à la région. Ce milieu naturel propose une découverte très différente des visites urbaines d’Imphal.",
      "description2": "Toute excursion dépend des conditions locales et des accès confirmés. Nous préparons une sortie adaptée à l’observation, avec un accompagnement identifié et sans garantie de rencontre avec un animal.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/keibul-lamjao-national-park",
      "created_at": "2026-11-05T07:14:18.000Z",
      "updated_at": "2026-11-05T07:14:18.000Z"
    },
    {
      "id": 298,
      "region": "mizoram",
      "place_number": "01",
      "place_name": "Imphal, la vallée et la vie urbaine",
      "description1": "Imphal donne une première lecture du Manipur à travers ses marchés, ses lieux de mémoire et sa situation dans la vallée. Les paysages des environs permettent des prolongements, sous réserve de conditions adaptées. Le voyage doit distinguer les expériences urbaines, les visites culturelles et les excursions vers la nature.",
      "description2": "Nous confirmons d’abord les conditions locales et les possibilités de déplacement. Le programme est ensuite construit autour de lieux accessibles et d’un accueil identifié, plutôt que d’un itinéraire supposé réalisable.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/manipur/imphal",
      "created_at": "2026-11-05T08:40:37.000Z",
      "updated_at": "2026-11-05T08:40:37.000Z"
    },
    {
      "id": 299,
      "region": "mizoram",
      "place_number": "02",
      "place_name": "Kangla, mémoire des souverains meitei",
      "description1": "Kangla conserve la mémoire d’un ancien centre politique et religieux au cœur d’Imphal. Ce lieu est lié aux souverains meitei et à l’histoire du Manipur. La découverte des vestiges et des espaces permet de parler de pouvoir, de traditions et de transmission, avec une présentation qui distingue les différentes périodes.",
      "description2": "Une lecture accompagnée donne les repères nécessaires pour comprendre le site. Le temps de visite se précise selon les accès confirmés et les conditions du moment.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/kangla-fort",
      "created_at": "2026-11-05T08:40:37.000Z",
      "updated_at": "2026-11-05T08:40:37.000Z"
    },
    {
      "id": 300,
      "region": "mizoram",
      "place_number": "03",
      "place_name": "Le temple de Shree Shree Govindajee",
      "description1": "À Imphal, le temple de Shree Shree Govindajee est un important lieu de tradition vishnouite. Les figures de Krishna et de Radha constituent des repères pour comprendre les pratiques et les récits associés au sanctuaire. La visite demande de considérer le bâtiment comme un lieu de culte actif.",
      "description2": "Prévoyez des explications sur les usages et suivez les indications locales. Nous adaptons le passage aux conditions d’accueil plutôt que de promettre l’accès à chaque espace ou à chaque cérémonie.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/shree-govindajee-temple",
      "created_at": "2026-11-05T08:40:37.000Z",
      "updated_at": "2026-11-05T08:40:37.000Z"
    },
    {
      "id": 301,
      "region": "mizoram",
      "place_number": "04",
      "place_name": "Keibul Lamjao et les paysages de Loktak",
      "description1": "Le parc de Keibul Lamjao est lié au lac Loktak et à ses phumdis, masses flottantes formées de végétation et de matière organique. Il abrite notamment le sangai, un cerf associé à la région. Ce milieu naturel propose une découverte très différente des visites urbaines d’Imphal.",
      "description2": "Toute excursion dépend des conditions locales et des accès confirmés. Nous préparons une sortie adaptée à l’observation, avec un accompagnement identifié et sans garantie de rencontre avec un animal.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/manipur/imphal/keibul-lamjao-national-park",
      "created_at": "2026-11-05T08:40:37.000Z",
      "updated_at": "2026-11-05T08:40:37.000Z"
    },
    {
      "id": 302,
      "region": "west-bengal",
      "place_number": "01",
      "place_name": "Kolkata, patrimoine et création",
      "description1": "Kolkata associe bâtiments historiques, quartiers habités, marchés et vie culturelle sur les rives de la Hooghly. La découverte peut s’attacher à l’architecture, aux livres, à la création ou aux habitudes culinaires. La ville demande un choix de secteurs et de thèmes, plutôt qu’une liste exhaustive de monuments à traverser.",
      "description2": "Une promenade accompagnée rend les détails plus lisibles. Nous organisons les journées autour des distances et de vos intérêts, en conservant des pauses qui permettent de profiter de l’atmosphère.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/west-bengal/kolkata",
      "created_at": "2026-11-05T08:51:50.000Z",
      "updated_at": "2026-11-05T08:51:50.000Z"
    },
    {
      "id": 303,
      "region": "west-bengal",
      "place_number": "02",
      "place_name": "Darjeeling, le thé et le chemin de fer",
      "description1": "Darjeeling associe paysages de plantations, patrimoine ferroviaire et traditions des collines. Le chemin de fer himalayen donne un fil historique, tandis que les domaines de thé permettent d’aborder un travail et des saveurs. Les vues sur le Kangchenjunga dépendent des conditions de visibilité et ne peuvent pas être promises.",
      "description2": "Prévoyez plusieurs temps de découverte et confirmez les activités souhaitées. Une visite de plantation, une promenade et un trajet ferroviaire demandent chacun une organisation précise et un rythme adapté.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/west-bengal/darjeeling",
      "created_at": "2026-11-05T08:51:50.000Z",
      "updated_at": "2026-11-05T08:51:50.000Z"
    },
    {
      "id": 304,
      "region": "west-bengal",
      "place_number": "03",
      "place_name": "Kalimpong, les cultures des collines",
      "description1": "Kalimpong offre une étape de collines où les traditions et les échanges donnent plusieurs pistes culturelles. Les lieux religieux, les quartiers et les jardins permettent une découverte qui complète Darjeeling. Les paysages de la Teesta et les routes de montagne font aussi partie de l’expérience du voyage.",
      "description2": "Une étape calme laisse du temps aux promenades et aux explications. Nous choisissons les visites selon votre curiosité, sans multiplier les excursions si vous souhaitez surtout profiter du lieu.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/west-bengal/kalimpong",
      "created_at": "2026-11-05T08:51:50.000Z",
      "updated_at": "2026-11-05T08:51:50.000Z"
    },
    {
      "id": 305,
      "region": "west-bengal",
      "place_number": "04",
      "place_name": "Le Victoria Memorial, architecture et collections",
      "description1": "Le Victoria Memorial, à Kolkata, permet d’aborder un monument de la période coloniale et ses collections. Les galeries et les jardins donnent des temps de visite différents, au sein d’un ensemble lié à l’histoire de la ville. Une lecture du contexte aide à comprendre ce que le bâtiment représente.",
      "description2": "Choisissez des collections à approfondir plutôt qu’un passage rapide dans toutes les salles. Cette visite se combine avec une promenade urbaine, en gardant une pause entre deux expériences culturelles.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/west-bengal/kolkata/victoria-memorial",
      "created_at": "2026-11-05T08:51:50.000Z",
      "updated_at": "2026-11-05T08:51:50.000Z"
    },
    {
      "id": 318,
      "region": "jharkhand",
      "place_number": "01",
      "place_name": "Ranchi et ses paysages de cascades",
      "description1": "Ranchi constitue un point de départ vers les reliefs et les cascades du plateau. Hundru fait partie des sites évoqués autour de la ville ; les autres sorties doivent être choisies selon les conditions et le parcours. La capitale donne aussi une lecture urbaine qui complète les paysages naturels.",
      "description2": "Choisissez quelques sites plutôt qu’une liste de chutes à enchaîner. Les accès, les marches et les conditions près de l’eau demandent une préparation spécifique pour chaque excursion.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/jharkhand/ranchi",
      "created_at": "2026-11-05T08:57:19.000Z",
      "updated_at": "2026-11-05T08:57:19.000Z"
    },
    {
      "id": 319,
      "region": "jharkhand",
      "place_number": "02",
      "place_name": "Deoghar et le sanctuaire de Baidyanath",
      "description1": "Deoghar est un lieu majeur de pèlerinage autour de Baba Baidyanath Dham, consacré à Shiva. La découverte permet de comprendre les pratiques et les récits associés au sanctuaire. La présence des fidèles fait partie de l’expérience et demande une visite attentive aux règles et au fonctionnement des lieux.",
      "description2": "Prévoyez une explication avant d’entrer dans le rythme du pèlerinage. Nous vérifions les possibilités de visite et l’affluence, afin de définir un programme réaliste plutôt qu’un arrêt chronométré.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/jharkhand/deoghar",
      "created_at": "2026-11-05T08:57:19.000Z",
      "updated_at": "2026-11-05T08:57:19.000Z"
    },
    {
      "id": 320,
      "region": "jharkhand",
      "place_number": "03",
      "place_name": "Jamshedpur, histoire industrielle et espaces verts",
      "description1": "Jamshedpur est étroitement liée à l’histoire de Tata et au développement de la sidérurgie. Son organisation urbaine et ses espaces verts offrent une autre perspective sur le Jharkhand. Cette ville permet d’aborder les transformations économiques et sociales, en complément des patrimoines religieux et des paysages forestiers.",
      "description2": "Un parcours sur ce thème doit identifier les lieux réellement accessibles. La présence d’un site industriel ne signifie pas que son intérieur se visite ; nous organisons la découverte autour des possibilités confirmées.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/jharkhand/jamshedpur",
      "created_at": "2026-11-05T08:57:19.000Z",
      "updated_at": "2026-11-05T08:57:19.000Z"
    },
    {
      "id": 321,
      "region": "jharkhand",
      "place_number": "04",
      "place_name": "Dassam, les cascades de la Kanchi",
      "description1": "Près de Ranchi, les chutes de Dassam se forment sur la rivière Kanchi, dans un paysage de roche et de végétation. L’étape permet de comprendre un autre milieu naturel du plateau. Les vues et les accès varient avec les conditions ; il faut préparer la découverte selon les possibilités du moment.",
      "description2": "Une sortie de paysage demande du temps et un parcours adapté. Nous privilégions les points d’observation accessibles et suivons les indications locales, sans présenter l’approche de l’eau comme une activité systématique.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/jharkhand/ranchi/dassam-falls",
      "created_at": "2026-11-05T08:57:19.000Z",
      "updated_at": "2026-11-05T08:57:19.000Z"
    },
    {
      "id": 334,
      "region": "chhattisgarh",
      "place_number": "01",
      "place_name": "Jagdalpur, une entrée vers le Bastar",
      "description1": "Jagdalpur permet de découvrir le Bastar à travers ses lieux de mémoire, ses paysages et ses traditions. Les cascades et les forêts des environs constituent des prolongements possibles. La ville donne surtout un point de départ pour un parcours qui doit préciser les lieux de visite et les conditions d’accueil.",
      "description2": "Nous distinguons les sorties de paysage des rencontres culturelles. Pour ces dernières, un rendez-vous organisé et une présentation du contexte rendent la découverte plus riche et plus respectueuse.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur",
      "created_at": "2026-11-05T09:02:47.000Z",
      "updated_at": "2026-11-05T09:02:47.000Z"
    },
    {
      "id": 335,
      "region": "chhattisgarh",
      "place_number": "02",
      "place_name": "Raipur, entre patrimoine et ville contemporaine",
      "description1": "Raipur associe son rôle de capitale et de centre industriel à des quartiers anciens et à des lieux culturels. Une visite des collections historiques permet d’aborder la région avant de poursuivre vers le Bastar. La ville offre une autre lecture du Chhattisgarh, qui ne se réduit pas à ses forêts.",
      "description2": "Une étape urbaine peut donner les repères nécessaires pour les rencontres suivantes. Choisissez un programme ciblé et gardez du temps pour le trajet vers la suite du voyage.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/chhattisgarh/raipur",
      "created_at": "2026-11-05T09:02:47.000Z",
      "updated_at": "2026-11-05T09:02:47.000Z"
    },
    {
      "id": 336,
      "region": "chhattisgarh",
      "place_number": "03",
      "place_name": "La vallée de Kanger, un milieu forestier",
      "description1": "Le parc national de la vallée de Kanger tient son nom de la rivière qui le traverse. Il rassemble des paysages forestiers, des grottes et une biodiversité qui donnent une autre dimension au séjour dans le Bastar. Sa découverte se prépare avec des accès et des activités confirmés.",
      "description2": "Choisissez la sortie en fonction de vos intérêts et de votre aisance à marcher. Les conditions de terrain comptent autant que la distance ; l’observation de la nature demande aussi du temps et de la patience.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/chhattisgarh/jagdalpur/kanger-valley-national-park",
      "created_at": "2026-11-05T09:02:47.000Z",
      "updated_at": "2026-11-05T09:02:47.000Z"
    },
    {
      "id": 337,
      "region": "chhattisgarh",
      "place_number": "04",
      "place_name": "Bilaspur, temples et paysages de l’intérieur",
      "description1": "Bilaspur donne accès à un patrimoine de temples et à des paysages naturels, notamment autour de Ratanpur et d’Achanakmar. Cette région apporte une autre perspective sur le Chhattisgarh, en complément du Bastar. Les visites culturelles et les excursions de nature demandent des préparations différentes.",
      "description2": "Choisissez le fil qui vous intéresse avant de fixer les étapes. Nous vérifions les accès et les temps de route, pour garder une journée qui laisse de la place aux explications et aux pauses.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/chhattisgarh/bilaspur",
      "created_at": "2026-11-05T09:02:47.000Z",
      "updated_at": "2026-11-05T09:02:47.000Z"
    },
    {
      "id": 338,
      "region": "odisha",
      "place_number": "01",
      "place_name": "Bhubaneswar, architecture et vie religieuse",
      "description1": "Bhubaneswar offre une première lecture de l’architecture religieuse de l’Odisha. Ses temples permettent d’observer les formes, les sculptures et les relations entre monuments et quartiers. La ville contemporaine donne un contexte à ces patrimoines, dont certains restent des lieux de culte avec des règles de visite particulières.",
      "description2": "Une sélection de monuments et une promenade accompagnée permettent de comprendre les différences. Les possibilités d’accès doivent être précisées pour chaque lieu, sans supposer que tous les espaces sont ouverts aux visiteurs.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/odisha/bhubaneswar",
      "created_at": "2026-11-05T09:19:10.000Z",
      "updated_at": "2026-11-05T09:19:10.000Z"
    },
    {
      "id": 339,
      "region": "odisha",
      "place_number": "02",
      "place_name": "Puri, pèlerinage et littoral",
      "description1": "Puri est un grand centre de pèlerinage autour de Jagannath. La vie religieuse, les rues et le littoral composent plusieurs ambiances qui se complètent. Le voyage permet d’observer les relations entre traditions et ville actuelle, tout en tenant compte des conditions d’accès spécifiques aux sanctuaires.",
      "description2": "Nous préparons une découverte adaptée aux espaces accessibles. Une promenade et des explications peuvent être riches même lorsque certaines parties d’un lieu de culte ne sont pas ouvertes à tous.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/odisha/puri",
      "created_at": "2026-11-05T09:19:10.000Z",
      "updated_at": "2026-11-05T09:19:10.000Z"
    },
    {
      "id": 340,
      "region": "odisha",
      "place_number": "03",
      "place_name": "Udayagiri et Khandagiri, les grottes jaïnes",
      "description1": "Près de Bhubaneswar, les grottes d’Udayagiri et de Khandagiri permettent d’aborder un patrimoine lié à la tradition jaïne. Les espaces creusés et les sculptures donnent des sujets de lecture sur les usages anciens et les représentations. Cette étape complète utilement les visites de temples de la ville.",
      "description2": "Prévoyez du temps pour observer les scènes et comprendre les fonctions des espaces. Le parcours se choisit aussi selon les escaliers et votre confort de marche, sans chercher à parcourir chaque passage.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/odisha/bhubaneswar/khandagiri-and-udayagiri-caves",
      "created_at": "2026-11-05T09:19:10.000Z",
      "updated_at": "2026-11-05T09:19:10.000Z"
    },
    {
      "id": 341,
      "region": "odisha",
      "place_number": "04",
      "place_name": "Cuttack, patrimoine et filigrane d’argent",
      "description1": "Cuttack offre un autre regard sur l’histoire urbaine de l’Odisha. Les vestiges de Barabati et les quartiers permettent de parler d’un ancien centre de pouvoir. Le travail du filigrane d’argent donne un fil artisanal à la découverte, en complément des architectures religieuses de Bhubaneswar et de Puri.",
      "description2": "Une visite patrimoniale et une rencontre autour du métal peuvent former une journée cohérente. Nous confirmons les possibilités d’accueil pour que l’explication du savoir-faire garde toute sa place.",
      "link_text": "Repères sur Incredible India",
      "link_url": "https://www.incredibleindia.gov.in/en/odisha/cuttack",
      "created_at": "2026-11-05T09:19:10.000Z",
      "updated_at": "2026-11-05T09:19:10.000Z"
    }
  ],
  "destination_preparations": [
    {
      "id": 1,
      "region": "haryana",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février pour une première traversée ; les journées et les nuits n’ont pas toujours la même température.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Intégrer une ou deux haltes cohérentes à un voyage vers le Punjab ou l’Himachal. Éviter les détours qui ajoutent une journée de route pour une seule visite.\n\n",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.\n\n\n",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-12T05:59:57.000Z",
      "updated_at": "2026-10-12T07:09:06.000Z"
    },
    {
      "id": 7,
      "region": "jharkhand",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "La saison fraîche est un point de départ pour les sorties sur les plateaux ; ajuster les visites de cascades aux accès.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Construire un parcours court autour d’une base. Organiser les rencontres artistiques avec des ateliers identifiés et demander l’accord avant de photographier.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-13T10:50:46.000Z",
      "updated_at": "2026-10-13T10:50:46.000Z"
    },
    {
      "id": 8,
      "region": "west-bengal",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "La saison fraîche pour Kolkata et le delta ; vérifier séparément la période choisie pour les collines.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Explorer Kolkata par quartiers, puis choisir Darjeeling ou les Sundarbans. Pour le delta, privilégier une petite organisation attentive aux milieux et aux habitants.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-13T12:11:29.000Z",
      "updated_at": "2026-10-13T12:15:11.000Z"
    },
    {
      "id": 11,
      "region": "odisha",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février pour un parcours culturel et côtier ; confirmer les sorties sur la lagune selon la saison.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Vérifier les règles de visite des temples, certains espaces n’étant pas accessibles à tous. Prévoir un atelier et une sortie nature sans remplir chaque journée.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T06:32:02.000Z",
      "updated_at": "2026-11-05T09:22:54.000Z"
    },
    {
      "id": 12,
      "region": "chhattisgarh",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "La saison fraîche est une base pour les visites ; choisir la période des cascades selon l’effet recherché et les accès.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Vérifier les conditions locales et les itinéraires avec un interlocuteur sur place. Privilégier les ateliers qui accueillent des visiteurs, sans visite improvisée des communautés.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T07:08:54.000Z",
      "updated_at": "2026-10-14T07:08:54.000Z"
    },
    {
      "id": 14,
      "region": "andhra-pradesh",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février pour un premier parcours côtier ; les collines demandent une préparation distincte.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Relier une ville côtière à une étape patrimoniale plutôt que parcourir tout l’État. Prévoir les réservations et les conditions de visite des grands temples.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T07:35:57.000Z",
      "updated_at": "2026-10-14T07:35:57.000Z"
    },
    {
      "id": 15,
      "region": "telangana",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février pour les visites de ville et les sites de l’intérieur.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Réserver des demi-journées distinctes à la vieille ville et à Golconda. Ajouter Warangal si le temps permet une étape complète, avec les visites réparties sans précipitation.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T08:26:51.000Z",
      "updated_at": "2026-10-14T08:26:51.000Z"
    },
    {
      "id": 16,
      "region": "tamil-nadu",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De janvier à mars comme première piste ; la côte reçoit aussi des pluies en fin d’année.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Choisir un axe côtier puis quelques villes de temple. Respecter les règles de chaque sanctuaire et prévoir du temps pour un atelier de bronze ou un marché.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T08:52:53.000Z",
      "updated_at": "2026-10-14T09:04:09.000Z"
    },
    {
      "id": 19,
      "region": "kerala",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février pour une première combinaison côte–collines ; la mousson demande un programme différent.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Prévoir Kochi, une zone de backwaters et une seule base dans les collines. Discuter précisément du type de bateau et de la durée de navigation.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-10-14T09:16:14.000Z"
    },
    {
      "id": 20,
      "region": "karnataka",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février pour un premier parcours patrimonial ; ajuster les collines et le littoral séparément.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Choisir une boucle autour de Mysuru et des temples, ou un axe vers Hampi. Ajouter le Coorg si vous souhaitez ralentir, plutôt que cumuler tous les sites.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-10-14T09:33:31.000Z"
    },
    {
      "id": 21,
      "region": "maharashtra",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février pour un parcours associant villes et patrimoine ; le littoral se prépare selon la météo.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Réserver plusieurs moments à Mumbai, puis choisir les grottes ou la côte. Pour Ajanta et Ellora, vérifier les jours d’ouverture et éviter une visite précipitée des deux sites.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-10-14T09:55:46.000Z"
    },
    {
      "id": 22,
      "region": "madhya-pradesh",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février pour les visites culturelles ; confirmer les périodes et réservations des parcs séparément.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Associer deux pôles patrimoniaux et, si souhaité, un seul parc. Prévoir du temps sur place et ne jamais bâtir une étape sur la promesse de voir un tigre.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-10-14T10:13:11.000Z"
    },
    {
      "id": 23,
      "region": "gujarat",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "De novembre à février est une première base pour un parcours culturel et le Kutch.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Choisir entre une boucle Ahmedabad–Kutch et un parcours dans la péninsule, ou prévoir davantage de temps pour combiner les deux. Confirmer les sorties en réserve.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 24,
      "region": "himachal-pradesh",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Quand partir et comment organiser",
      "art1_desc1": "Le climat varie selon les saisons et les reliefs.",
      "art1_desc2": "Nous vous aidons à choisir la meilleure période.",
      "art1_link_text": "Consulter nos conseils pratiques",
      "art1_link_url": "/conseils-pratiques",
      "art2_title": "Rythme et temps de transport",
      "art2_desc1": "Les distances s’apprécient en heures de route plutôt qu’en kilomètres.",
      "art2_desc2": "Prendre le temps de savourer chaque étape fait toute la différence.",
      "art2_link_text": "Imaginer un itinéraire sur mesure",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 25,
      "region": "uttar-pradesh",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Quand partir et comment organiser",
      "art1_desc1": "Le climat varie selon les saisons et les reliefs.",
      "art1_desc2": "Nous vous aidons à choisir la meilleure période.",
      "art1_link_text": "Consulter nos conseils pratiques",
      "art1_link_url": "/conseils-pratiques",
      "art2_title": "Rythme et temps de transport",
      "art2_desc1": "Les distances s’apprécient en heures de route plutôt qu’en kilomètres.",
      "art2_desc2": "Prendre le temps de savourer chaque étape fait toute la différence.",
      "art2_link_text": "Imaginer un itinéraire sur mesure",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 26,
      "region": "bihar",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Quand partir et comment organiser",
      "art1_desc1": "Le climat varie selon les saisons et les reliefs.",
      "art1_desc2": "Nous vous aidons à choisir la meilleure période.",
      "art1_link_text": "Consulter nos conseils pratiques",
      "art1_link_url": "/conseils-pratiques",
      "art2_title": "Rythme et temps de transport",
      "art2_desc1": "Les distances s’apprécient en heures de route plutôt qu’en kilomètres.",
      "art2_desc2": "Prendre le temps de savourer chaque étape fait toute la différence.",
      "art2_link_text": "Imaginer un itinéraire sur mesure",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 27,
      "region": "nagaland",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "La saison fraîche est une piste ; vérifier les dates et réservations si le voyage vise le festival Hornbill.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Choisir quelques villages avec un accompagnateur qui y possède de vrais contacts. Confirmer les formalités d’accès et demander l’accord avant toute photographie.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-11-05T06:31:42.000Z",
      "updated_at": "2026-11-05T06:31:42.000Z"
    },
    {
      "id": 30,
      "region": "manipur",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "Le calendrier doit d’abord tenir compte des conditions locales et des possibilités d’accès confirmées.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Ne pas réserver un parcours sur la seule base de cette présentation. Faire vérifier les conseils officiels, les liaisons et la possibilité d’un accompagnement avant de décider.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-11-05T07:24:10.000Z",
      "updated_at": "2026-11-05T07:24:10.000Z"
    },
    {
      "id": 34,
      "region": "mizoram",
      "eyebrow": "VOTRE VOYAGE, À VOTRE RYTHME",
      "title": "Les repères pour préparer.",
      "art1_title": "Choisir la période",
      "art1_desc1": "Le calendrier doit d’abord tenir compte des conditions locales et des possibilités d’accès confirmées.",
      "art1_desc2": "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme.",
      "art1_link_text": "Comprendre les saisons",
      "art1_link_url": "/quand-partir-inde",
      "art2_title": "Dessiner le parcours",
      "art2_desc1": "Ne pas réserver un parcours sur la seule base de cette présentation. Faire vérifier les conseils officiels, les liaisons et la possibilité d’un accompagnement avant de décider.",
      "art2_desc2": "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme.",
      "art2_link_text": "Parlons de votre voyage",
      "art2_link_url": "/creer-mon-voyage",
      "created_at": "2026-11-05T08:46:19.000Z",
      "updated_at": "2026-11-05T08:46:19.000Z"
    }
  ],
  "destination_questions": [
    {
      "id": 1,
      "region": "haryana",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Kurukshetra et Gurugram proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-12T05:59:57.000Z",
      "updated_at": "2026-10-12T05:59:57.000Z"
    },
    {
      "id": 3,
      "region": "uttar-pradesh",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Agra et le Taj Mahal et Mathura et Vrindavan proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-13T08:05:27.000Z",
      "updated_at": "2026-10-13T08:05:27.000Z"
    },
    {
      "id": 4,
      "region": "jharkhand",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Ranchi et ses paysages de cascades et Jamshedpur proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-13T10:55:20.000Z",
      "updated_at": "2026-10-13T10:57:55.000Z"
    },
    {
      "id": 7,
      "region": "west-bengal",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Kolkata et Kalimpong proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-13T12:18:01.000Z",
      "updated_at": "2026-10-13T12:18:01.000Z"
    },
    {
      "id": 8,
      "region": "odisha",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Bhubaneswar et Udayagiri et Khandagiri proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T06:36:58.000Z",
      "updated_at": "2026-10-14T06:36:58.000Z"
    },
    {
      "id": 9,
      "region": "chhattisgarh",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Jagdalpur et La vallée de Kanger proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T07:08:54.000Z",
      "updated_at": "2026-10-14T07:08:54.000Z"
    },
    {
      "id": 11,
      "region": "andhra-pradesh",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Amaravati et Visakhapatnam proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T07:35:57.000Z",
      "updated_at": "2026-10-14T07:35:57.000Z"
    },
    {
      "id": 12,
      "region": "telangana",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Hyderabad et Ramappa proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T08:26:51.000Z",
      "updated_at": "2026-10-14T08:26:51.000Z"
    },
    {
      "id": 13,
      "region": "tamil-nadu",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Mamallapuram et Madurai et le temple de Meenakshi proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T08:52:53.000Z",
      "updated_at": "2026-10-14T08:52:53.000Z"
    },
    {
      "id": 14,
      "region": "kerala",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Kochi et Munnar proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-10-14T09:16:14.000Z"
    },
    {
      "id": 15,
      "region": "karnataka",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Hampi et Badami proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-10-14T09:33:31.000Z"
    },
    {
      "id": 16,
      "region": "maharashtra",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Ajanta et Mumbai proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-10-14T09:55:46.000Z"
    },
    {
      "id": 17,
      "region": "madhya-pradesh",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Bhopal et Orchha proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-10-14T10:13:11.000Z"
    },
    {
      "id": 18,
      "region": "gujarat",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Ahmedabad et Dwarka proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 19,
      "region": "himachal-pradesh",
      "eyebrow": "QUESTIONS FRÉQUENTES",
      "title": "Les interrogations les plus courantes.",
      "q1_title": "Quelle est la durée idéale pour découvrir cette région ?",
      "q1_desc": "Nous conseillons généralement un minimum de 7 à 10 jours pour apprécier la région sans précipitation.",
      "q2_title": "Comment se déroulent les déplacements ?",
      "q2_desc": "Avec un chauffeur privé expérimenté et un suivi permanent de notre équipe francophone.",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 20,
      "region": "bihar",
      "eyebrow": "QUESTIONS FRÉQUENTES",
      "title": "Les interrogations les plus courantes.",
      "q1_title": "Quelle est la durée idéale pour découvrir cette région ?",
      "q1_desc": "Nous conseillons généralement un minimum de 7 à 10 jours pour apprécier la région sans précipitation.",
      "q2_title": "Comment se déroulent les déplacements ?",
      "q2_desc": "Avec un chauffeur privé expérimenté et un suivi permanent de notre équipe francophone.",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 21,
      "region": "nagaland",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Kohima et La vallée de Dzükou proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-11-05T06:31:42.000Z",
      "updated_at": "2026-11-05T06:31:42.000Z"
    },
    {
      "id": 22,
      "region": "manipur",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Imphal et Le temple de Shree Shree Govindajee proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-11-05T07:24:10.000Z",
      "updated_at": "2026-11-05T07:24:10.000Z"
    },
    {
      "id": 26,
      "region": "mizoram",
      "eyebrow": "POUR PRÉCISER VOS ENVIES",
      "title": "Deux questions avant de partir.",
      "q1_title": "Quelles étapes choisir pour une première découverte ?",
      "q1_desc": "Imphal et Le temple de Shree Shree Govindajee proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes.",
      "q2_title": "Faut-il suivre exactement les lieux de ce guide ?",
      "q2_desc": "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place.",
      "created_at": "2026-11-05T08:46:19.000Z",
      "updated_at": "2026-11-05T08:46:19.000Z"
    }
  ],
  "destination_themes": [
    {
      "id": 37,
      "region": "haryana",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "La foire de Surajkund rassemble des expressions artisanales et textiles. Elle peut devenir une porte d’entrée vers des savoir-faire variés, à condition de distinguer les créations locales de celles présentées par les autres régions invitées.\n\n\n",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.\n\n",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-12T06:38:36.000Z",
      "updated_at": "2026-10-12T06:38:36.000Z"
    },
    {
      "id": 38,
      "region": "haryana",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "La cuisine rurale fait une place aux céréales et aux produits laitiers. Un repas simple, choisi selon vos préférences, permet d’aborder les habitudes familiales ; la restauration urbaine propose un éventail différent autour de Gurugram.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-12T06:38:36.000Z",
      "updated_at": "2026-10-12T06:38:36.000Z"
    },
    {
      "id": 39,
      "region": "haryana",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Gita Jayanti et Teej font partie des célébrations évoquées pour l’Haryana. Un événement culturel et une visite de pèlerinage impliquent des rythmes distincts : précisez ce que vous souhaitez observer avant de fixer le parcours.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-12T06:38:36.000Z",
      "updated_at": "2026-10-12T06:38:36.000Z"
    },
    {
      "id": 43,
      "region": "punjab",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Les musiques, les danses et les vêtements donnent accès à des traditions vivantes. Le partage du langar, repas communautaire dans un gurdwara, permet aussi de comprendre une pratique d’accueil, en suivant les indications données sur place.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-12T11:15:11.000Z",
      "updated_at": "2026-10-12T11:15:11.000Z"
    },
    {
      "id": 44,
      "region": "punjab",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Makki di roti et sarson da saag associent pain de maïs et préparation de feuilles. Dal makhani, plats tandoori et douceurs complètent la découverte ; un repas devient plus riche lorsqu’on vous explique les gestes et les ingrédients.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-12T11:15:11.000Z",
      "updated_at": "2026-10-12T11:15:11.000Z"
    },
    {
      "id": 45,
      "region": "punjab",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Baisakhi relie notamment les récoltes et les traditions sikhes. Lohri est associé aux feux et aux célébrations hivernales. Un séjour peut s’organiser autour de l’un de ces moments, avec du temps pour comprendre son contexte.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-12T11:15:11.000Z",
      "updated_at": "2026-10-12T11:15:11.000Z"
    },
    {
      "id": 49,
      "region": "uttar-pradesh",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "La broderie chikankari de Lucknow et les soieries de Varanasi constituent deux pistes de rencontre. Le travail du métal à Moradabad et la poterie de Khurja montrent encore d’autres gestes et matières.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-13T07:58:05.000Z",
      "updated_at": "2026-10-13T07:58:05.000Z"
    },
    {
      "id": 50,
      "region": "uttar-pradesh",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Biryani, dum gosht et nihari illustrent les traditions d’Awadh. Kachori et aloo apportent d’autres saveurs ; à Agra, le petha est une douceur connue. Une dégustation peut suivre les étapes du voyage.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-13T07:58:05.000Z",
      "updated_at": "2026-10-13T07:58:05.000Z"
    },
    {
      "id": 51,
      "region": "uttar-pradesh",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Holi, Chhath et les rassemblements de Prayagraj donnent des rythmes différents au calendrier. Les dates et l’ampleur des événements doivent être confirmées : une fête peut justifier une étape entière plutôt qu’une visite ajoutée entre deux trains.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-13T07:58:05.000Z",
      "updated_at": "2026-10-13T07:58:05.000Z"
    },
    {
      "id": 52,
      "region": "bihar",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Les peintures de Madhubani, la broderie sujini et les objets en fibres sikki montrent plusieurs manières de transmettre des récits. Une rencontre peut porter sur le choix d’un motif, la matière ou l’évolution d’une pratique familiale.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-13T09:13:54.000Z",
      "updated_at": "2026-10-13T09:13:54.000Z"
    },
    {
      "id": 53,
      "region": "bihar",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le litti chokha associe une préparation de farine fourrée et des légumes. Le sattu, à base de grains grillés, tient aussi une place dans l’alimentation. Ces saveurs donnent une entrée concrète dans le quotidien du Bihar.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-13T09:13:54.000Z",
      "updated_at": "2026-10-13T09:13:54.000Z"
    },
    {
      "id": 54,
      "region": "bihar",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Chhath est dédié au Soleil et se déroule notamment au bord de l’eau. Il faut en comprendre les gestes et laisser de l’espace aux pratiquants. Une visite accompagnée permet de poser les bonnes questions sans interrompre les cérémonies.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-13T09:13:54.000Z",
      "updated_at": "2026-10-13T09:13:54.000Z"
    },
    {
      "id": 55,
      "region": "west-bengal",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Le théâtre jatra, les chants baul et les traditions de peinture montrent la diversité des expressions bengalies. Librairies, ateliers et lieux de spectacle peuvent donner au séjour un fil culturel qui complète les visites architecturales.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-13T12:05:58.000Z",
      "updated_at": "2026-10-13T12:05:58.000Z"
    },
    {
      "id": 56,
      "region": "west-bengal",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Poisson, riz et préparations à base de lait occupent une place importante. Sandesh, rasogolla et pitha offrent des repères sucrés ; les habitudes culinaires des collines complètent celles de la plaine sans se confondre avec elles.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-13T12:05:58.000Z",
      "updated_at": "2026-10-13T12:05:58.000Z"
    },
    {
      "id": 57,
      "region": "west-bengal",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Durga Puja transforme les quartiers autour des pandals, installations temporaires consacrées à la déesse. La visite gagne à être accompagnée et préparée, pour comprendre les créations et les pratiques tout en tenant compte de l’affluence.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-13T12:05:58.000Z",
      "updated_at": "2026-10-13T12:05:58.000Z"
    },
    {
      "id": 73,
      "region": "andhra-pradesh",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Le Kuchipudi associe danse et récit. Les textiles Kalamkari permettent d’aborder le dessin, les motifs et les teintures. Une rencontre autour de ces pratiques complète utilement la visite des monuments.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-14T07:35:57.000Z",
      "updated_at": "2026-10-14T07:35:57.000Z"
    },
    {
      "id": 74,
      "region": "andhra-pradesh",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le riz occupe une place importante dans la cuisine de l’Andhra. Les préparations varient entre le littoral et l’intérieur : demandez quelles recettes sont locales et précisez votre préférence pour les plats peu ou très pimentés.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-14T07:35:57.000Z",
      "updated_at": "2026-10-14T07:35:57.000Z"
    },
    {
      "id": 75,
      "region": "andhra-pradesh",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Les célébrations des temples donnent un autre rythme aux villes de pèlerinage. Pour les découvrir, construisez le voyage autour d’un lieu et d’une cérémonie identifiés, en laissant du temps pour les déplacements et l’attente.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-14T07:35:57.000Z",
      "updated_at": "2026-10-14T07:35:57.000Z"
    },
    {
      "id": 76,
      "region": "telangana",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Les tissages de Pochampalli, Gadwal et Narayanapet montrent la place des textiles dans la région. Une rencontre peut porter sur le dessin, la préparation des fils et les étapes du travail, en privilégiant une explication par les artisans.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-14T08:26:51.000Z",
      "updated_at": "2026-10-14T08:26:51.000Z"
    },
    {
      "id": 77,
      "region": "telangana",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le biryani d’Hyderabad, l’Irani chai et le qubani ka meetha donnent plusieurs repères gustatifs. Les préparations du reste du Telangana ouvrent d’autres pistes : une étape culinaire peut ainsi dépasser les spécialités les plus connues de la capitale.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-14T08:26:51.000Z",
      "updated_at": "2026-10-14T08:26:51.000Z"
    },
    {
      "id": 78,
      "region": "telangana",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Bathukamma met notamment les compositions florales au cœur de la célébration. Bonalu relève d’une autre tradition dévotionnelle. Le calendrier et le lieu doivent être précisés avant de réserver une étape consacrée à ces rassemblements.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-14T08:26:51.000Z",
      "updated_at": "2026-10-14T08:26:51.000Z"
    },
    {
      "id": 85,
      "region": "tamil-nadu",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Le Bharatanatyam et la musique carnatique constituent deux fils majeurs de découverte. Les kolam, dessins réalisés au sol, donnent accès à une autre expression du quotidien. Une présentation expliquée permet de dépasser la simple observation.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-14T09:03:39.000Z",
      "updated_at": "2026-10-14T09:03:39.000Z"
    },
    {
      "id": 86,
      "region": "tamil-nadu",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Riz, lentilles et légumes structurent de nombreux repas, parfois servis sur une feuille de bananier. Le sambar et les chutneys accompagnent différentes préparations ; les cuisines végétariennes et non végétariennes varient selon les régions.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-14T09:03:39.000Z",
      "updated_at": "2026-10-14T09:03:39.000Z"
    },
    {
      "id": 87,
      "region": "tamil-nadu",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Pongal est lié aux récoltes ; Puthandu marque le Nouvel An tamoul. Natyanjali met la danse à l’honneur. Choisir l’un de ces rendez-vous permet de donner un fil culturel précis au séjour et de préparer les visites en conséquence.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-14T09:03:39.000Z",
      "updated_at": "2026-10-14T09:03:39.000Z"
    },
    {
      "id": 88,
      "region": "kerala",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Kathakali, Mohiniyattam et Kalaripayattu donnent accès à des formes d’expression très différentes. Une présentation expliquée aide à comprendre les gestes, les costumes et la préparation, au-delà de la seule beauté du spectacle.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-10-14T09:16:14.000Z"
    },
    {
      "id": 89,
      "region": "kerala",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "La noix de coco, le riz et les épices traversent les cuisines du Kerala. Le sadya réunit plusieurs préparations dans un repas ; l’appam permet une autre découverte. Les habitudes du littoral et de l’intérieur enrichissent le parcours.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-10-14T09:16:14.000Z"
    },
    {
      "id": 90,
      "region": "kerala",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Onam et Thrissur Pooram occupent des places distinctes dans le calendrier culturel. Les foules, les déplacements et le déroulement des manifestations doivent être intégrés au programme si vous souhaitez consacrer une étape à une célébration.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-10-14T09:16:14.000Z"
    },
    {
      "id": 91,
      "region": "karnataka",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Le Yakshagana associe récit, musique, costumes et jeu scénique. Les sculptures des temples et les objets artisanaux ouvrent d’autres pistes : choisissez une représentation ou une rencontre en fonction de ce que vous voulez comprendre.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-10-14T09:33:31.000Z"
    },
    {
      "id": 92,
      "region": "karnataka",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Bisi bele bath, ragi mudde et dosa montrent la variété des préparations de céréales. Les cuisines changent entre les villes, les plateaux et le littoral ; une découverte gustative peut donc accompagner le parcours géographique.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-10-14T09:33:31.000Z"
    },
    {
      "id": 93,
      "region": "karnataka",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Mysuru Dasara transforme la ville autour de ses traditions royales et religieuses. Ugadi marque un autre temps du calendrier. Si une fête motive le voyage, commencez par elle et adaptez ensuite les autres étapes.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-10-14T09:33:31.000Z"
    },
    {
      "id": 94,
      "region": "maharashtra",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "L’art Warli représente notamment la vie et les rituels des communautés. Lavani et Tamasha associent musique, danse et narration. Une rencontre ou une représentation peut compléter les visites architecturales sans confondre ces expressions différentes.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-10-14T09:55:46.000Z"
    },
    {
      "id": 95,
      "region": "maharashtra",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Mumbai offre de nombreuses possibilités de découverte culinaire. Une promenade autour de quelques préparations, plutôt qu’une succession rapide d’adresses, permet d’échanger sur les ingrédients et de garder une expérience adaptée à vos goûts.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-10-14T09:55:46.000Z"
    },
    {
      "id": 96,
      "region": "maharashtra",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Les fêtes et les représentations culturelles peuvent orienter une étape urbaine ou rurale. Nous confirmons le calendrier lié au parcours choisi et prévoyons un programme qui laisse de la place aux temps d’attente et aux déplacements.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-10-14T09:55:46.000Z"
    },
    {
      "id": 97,
      "region": "madhya-pradesh",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Le dhokra, travail du métal à cire perdue, fait partie des pratiques artisanales évoquées pour la région. Les objets permettent d’aborder les représentations et les usages des communautés, avec une lecture qui respecte leurs différences.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-10-14T10:13:11.000Z"
    },
    {
      "id": 98,
      "region": "madhya-pradesh",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Pour découvrir la cuisine, gardez du temps dans les marchés et autour d’un repas local. À Bhopal, la promenade dans les vieux quartiers peut se prolonger par une dégustation choisie selon vos envies et vos préférences alimentaires.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-10-14T10:13:11.000Z"
    },
    {
      "id": 99,
      "region": "madhya-pradesh",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Les temples, les villes et les villages n’ont pas tous le même calendrier. Nous précisons les manifestations correspondant à vos étapes avant de proposer une rencontre ou une soirée culturelle, afin de donner à l’expérience un contexte réel.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-10-14T10:13:11.000Z"
    },
    {
      "id": 100,
      "region": "gujarat",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Les danses garba et dandiya occupent une place importante lors de Navratri. Dans le Kutch, la découverte des objets et des textiles mérite du temps : comprendre une technique apporte davantage qu’un simple passage dans une boutique.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 101,
      "region": "gujarat",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Un thali gujarati permet de goûter plusieurs préparations végétariennes au même repas. Dhokla, khandvi et undhiyu donnent un aperçu de cette cuisine, dont les associations de goûts varient selon les lieux et les familles.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 102,
      "region": "gujarat",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Navratri et le Rann Utsav constituent deux pistes très différentes : l’une met l’accent sur la danse et la dévotion, l’autre sur le paysage et les expressions culturelles du Kutch. Le choix dépend de votre curiosité.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z"
    },
    {
      "id": 106,
      "region": "himachal-pradesh",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Découvrez les savoir-faire ancestraux et les traditions vivantes.",
      "desc2": "Rencontrez des artisans et des habitants fiers de partager leur culture.",
      "link_text": "Explorer nos circuits culturels",
      "link_url": "/voyages",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 107,
      "region": "himachal-pradesh",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Chaque terroir possède ses épices, ses spécialités et ses secrets culinaires.",
      "desc2": "Des marchés animés aux repas préparés chez l’habitant.",
      "link_text": "Découvrir nos expériences gastronomiques",
      "link_url": "/voyages",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 108,
      "region": "himachal-pradesh",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Vivez l’effervescence des célébrations et festivals traditionnels.",
      "desc2": "Des moments uniques d’émotion et de partage au cœur de la vie indienne.",
      "link_text": "Voir les fêtes et inspirations",
      "link_url": "/inspirations",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z"
    },
    {
      "id": 250,
      "region": "arunachal-pradesh",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Le tissage, le travail du bambou, la sculpture sur bois et les tapis font partie de ses expressions artisanales. Les motifs se comprennent mieux lorsque leur créateur explique les usages de l’objet et son ancrage dans une communauté.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-11-04T10:14:42.000Z",
      "updated_at": "2026-11-04T10:14:42.000Z"
    },
    {
      "id": 251,
      "region": "arunachal-pradesh",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le riz, les légumes, le poisson et les pousses de bambou reviennent dans les cuisines locales. Dans certains secteurs himalayens, les momos et la thukpa offrent d’autres saveurs : les habitudes changent sensiblement d’une vallée à l’autre.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-11-04T10:14:42.000Z",
      "updated_at": "2026-11-04T10:14:42.000Z"
    },
    {
      "id": 252,
      "region": "arunachal-pradesh",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Losar, Dree, Mopin et Solung appartiennent à des traditions distinctes. Choisir une fête suppose donc de choisir aussi une vallée et une communauté. Les dates et les conditions d’accueil doivent être confirmées avant d’organiser une visite.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-11-04T10:14:42.000Z",
      "updated_at": "2026-11-04T10:14:42.000Z"
    },
    {
      "id": 253,
      "region": "nagaland",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "La musique contemporaine et les traditions chantées se côtoient au Nagaland. Les lieux culturels et les rencontres avec des créateurs permettent de comprendre une région qui continue de faire évoluer ses expressions artistiques.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-11-05T06:28:29.000Z",
      "updated_at": "2026-11-05T06:28:29.000Z"
    },
    {
      "id": 254,
      "region": "nagaland",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le riz accompagne des légumes, des feuilles et des herbes locales. Les recettes changent selon les communautés et les foyers ; une découverte culinaire gagne à être commentée plutôt qu’à être présentée comme une seule cuisine uniforme.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-11-05T06:28:29.000Z",
      "updated_at": "2026-11-05T06:28:29.000Z"
    },
    {
      "id": 255,
      "region": "nagaland",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Le festival Hornbill réunit plusieurs expressions culturelles. Il offre une porte d’entrée, qui mérite d’être complétée par des échanges plus calmes. Les traditions propres à chaque communauté ne se résument pas à une représentation collective.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-11-05T06:28:29.000Z",
      "updated_at": "2026-11-05T06:28:29.000Z"
    },
    {
      "id": 277,
      "region": "manipur",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "La danse classique Manipuri associe mouvement, musique et récit. Le tissage, la poterie et le bambou constituent d’autres pistes de rencontre, à organiser avec des personnes qui peuvent expliquer leur pratique et son contexte.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-11-05T07:19:19.000Z",
      "updated_at": "2026-11-05T07:19:19.000Z"
    },
    {
      "id": 278,
      "region": "manipur",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le singju, salade relevée, et le chamthong, préparation de légumes, illustrent certaines saveurs locales. Le chak-hao kheer utilise du riz noir ; le ngari, poisson fermenté, apporte une autre note à plusieurs préparations.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-11-05T07:19:19.000Z",
      "updated_at": "2026-11-05T07:19:19.000Z"
    },
    {
      "id": 279,
      "region": "manipur",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Lai Haraoba et le festival Sangai offrent des regards différents sur la culture locale. Toute proposition reste soumise à la vérification des conditions du moment : un événement annoncé ne suffit pas à confirmer la faisabilité d’un voyage.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations-culturelles",
      "created_at": "2026-11-05T07:19:19.000Z",
      "updated_at": "2026-11-05T07:19:19.000Z"
    },
    {
      "id": 295,
      "region": "mizoram",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "La danse classique Manipuri associe mouvement, musique et récit. Le tissage, la poterie et le bambou constituent d’autres pistes de rencontre, à organiser avec des personnes qui peuvent expliquer leur pratique et son contexte.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-11-05T08:45:09.000Z",
      "updated_at": "2026-11-05T08:45:09.000Z"
    },
    {
      "id": 296,
      "region": "mizoram",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le singju, salade relevée, et le chamthong, préparation de légumes, illustrent certaines saveurs locales. Le chak-hao kheer utilise du riz noir ; le ngari, poisson fermenté, apporte une autre note à plusieurs préparations.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-11-05T08:45:09.000Z",
      "updated_at": "2026-11-05T08:45:09.000Z"
    },
    {
      "id": 297,
      "region": "mizoram",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Lai Haraoba et le festival Sangai offrent des regards différents sur la culture locale. Toute proposition reste soumise à la vérification des conditions du moment : un événement annoncé ne suffit pas à confirmer la faisabilité d’un voyage.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations-culturelles",
      "created_at": "2026-11-05T08:45:09.000Z",
      "updated_at": "2026-11-05T08:45:09.000Z"
    },
    {
      "id": 307,
      "region": "jharkhand",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Sohrai et Khovar sont des traditions picturales liées à la vie des communautés. La découverte des formes et des matières peut se prolonger par les danses et les pratiques musicales, sans réduire la région à une seule identité.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-11-05T08:59:22.000Z",
      "updated_at": "2026-11-05T08:59:22.000Z"
    },
    {
      "id": 308,
      "region": "jharkhand",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Dhuska, pitha et arsa figurent parmi les spécialités évoquées pour le Jharkhand. Le repas est l’occasion de demander comment elles sont préparées, avec quels ingrédients et dans quels moments de la vie familiale.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-11-05T08:59:22.000Z",
      "updated_at": "2026-11-05T08:59:22.000Z"
    },
    {
      "id": 309,
      "region": "jharkhand",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Sarhul accompagne notamment la floraison du sal. Les célébrations agricoles et les pèlerinages de Deoghar n’ont pas le même contexte ; une approche attentive consiste à choisir un événement et à en comprendre le sens avec un accompagnateur local.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-11-05T08:59:22.000Z",
      "updated_at": "2026-11-05T08:59:22.000Z"
    },
    {
      "id": 316,
      "region": "chhattisgarh",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "La fonte à cire perdue, souvent désignée par le terme dhokra, transforme le métal en objets aux silhouettes expressives. Le bois, le bambou et les textiles complètent cette découverte des matières et des gestes.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-11-05T09:03:20.000Z",
      "updated_at": "2026-11-05T09:03:20.000Z"
    },
    {
      "id": 317,
      "region": "chhattisgarh",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le riz est un repère important de la cuisine régionale. Pour une expérience plus personnelle, choisissez un repas commenté : les ingrédients, leur disponibilité et les habitudes de préparation en disent davantage qu’une longue liste de spécialités.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-11-05T09:03:20.000Z",
      "updated_at": "2026-11-05T09:03:20.000Z"
    },
    {
      "id": 318,
      "region": "chhattisgarh",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Les fêtes du Bastar sont liées aux traditions locales et à leurs lieux de culte. Nous privilégions une célébration dont le contexte peut être expliqué, avec un accueil organisé et un programme adapté aux usages des participants.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-11-05T09:03:20.000Z",
      "updated_at": "2026-11-05T09:03:20.000Z"
    },
    {
      "id": 325,
      "region": "odisha",
      "theme_id": "culture",
      "eyebrow": "LES GESTES ET LES RÉCITS",
      "title": "Arts, métiers et rencontres.",
      "desc1": "Les expressions de danse et les objets artisanaux prolongent la visite des monuments. Un programme peut associer la lecture des sculptures à une représentation expliquée, pour comprendre comment les récits passent d’un support à l’autre.",
      "desc2": "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent.",
      "link_text": "Découvrir les rencontres d’artisans",
      "link_url": "/rencontres-artisans",
      "created_at": "2026-11-05T09:19:34.000Z",
      "updated_at": "2026-11-05T09:19:34.000Z"
    },
    {
      "id": 326,
      "region": "odisha",
      "theme_id": "saveurs",
      "eyebrow": "DÉCOUVRIR AUSSI PAR LE GOÛT",
      "title": "À table, un autre récit du lieu.",
      "desc1": "Le dalma et le chhena poda donnent deux repères de la cuisine odia. Une promenade de marché peut aussi introduire les préparations de rue, avec des dégustations choisies en fonction de vos goûts et de votre rythme.",
      "desc2": "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage.",
      "link_text": "",
      "link_url": "",
      "created_at": "2026-11-05T09:19:34.000Z",
      "updated_at": "2026-11-05T09:19:34.000Z"
    },
    {
      "id": 327,
      "region": "odisha",
      "theme_id": "fetes",
      "eyebrow": "LES TEMPS FORTS DU CALENDRIER",
      "title": "Fêtes et traditions vivantes.",
      "desc1": "Le Rath Yatra de Puri met à l’honneur Jagannath, Balabhadra et Subhadra sur leurs chars. Le festival de danse de Konark propose une autre expérience culturelle. Ces événements nécessitent des préparations différentes et un calendrier confirmé.",
      "desc2": "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière.",
      "link_text": "Explorer les inspirations culturelles",
      "link_url": "/inspirations",
      "created_at": "2026-11-05T09:19:34.000Z",
      "updated_at": "2026-11-05T09:19:34.000Z"
    }
  ],
  "destination_whys": [
    {
      "id": 1,
      "region": "haryana",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-12T07:33:07.000Z",
      "updated_at": "2026-11-23T07:32:38.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 2,
      "region": "uttar-pradesh",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-13T08:19:57.000Z",
      "updated_at": "2026-11-23T07:32:38.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 3,
      "region": "jharkhand",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-13T11:10:12.000Z",
      "updated_at": "2026-11-23T07:32:38.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 4,
      "region": "west-bengal",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T05:30:08.000Z",
      "updated_at": "2026-11-23T07:32:38.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 5,
      "region": "odisha",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T06:54:19.000Z",
      "updated_at": "2026-11-23T07:32:38.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 6,
      "region": "chhattisgarh",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T07:09:15.000Z",
      "updated_at": "2026-11-23T07:32:38.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 7,
      "region": "andhra-pradesh",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T07:36:19.000Z",
      "updated_at": "2026-11-23T07:32:38.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 8,
      "region": "telangana",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T08:26:51.000Z",
      "updated_at": "2026-10-14T08:26:51.000Z",
      "box1_img": "/why-icon-experts.svg",
      "box2_img": "/why-icon-bespoke.svg",
      "box3_img": "/why-icon-guides.svg",
      "box4_img": "/why-icon-assistance.svg"
    },
    {
      "id": 9,
      "region": "tamil-nadu",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T08:52:53.000Z",
      "updated_at": "2026-10-14T08:52:53.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 10,
      "region": "kerala",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-10-14T09:16:14.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 11,
      "region": "karnataka",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-10-14T09:33:31.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 12,
      "region": "maharashtra",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-10-14T09:55:46.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 13,
      "region": "madhya-pradesh",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-10-14T10:13:11.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 14,
      "region": "gujarat",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-10-14T10:23:19.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 15,
      "region": "himachal-pradesh",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec nous",
      "link_text": "En savoir plus sur notre démarche",
      "link_url": "/a-propos",
      "box1_title": "Une présence sur le terrain",
      "box1_desc": "Une équipe francophone installée en Inde qui suit personnellement chaque étape.",
      "box2_title": "Un rythme respecté",
      "box2_desc": "Nous privilégions le temps passé sur place à la course aux kilomètres.",
      "box3_title": "Des hébergements choisis",
      "box3_desc": "Des adresses de caractère, souvent tenues par des familles passionnées.",
      "box4_title": "La liberté d’adapter",
      "box4_desc": "Votre voyage évolue selon vos envies et les réalités du moment.",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 16,
      "region": "bihar",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec nous",
      "link_text": "En savoir plus sur notre démarche",
      "link_url": "/a-propos",
      "box1_title": "Une présence sur le terrain",
      "box1_desc": "Une équipe francophone installée en Inde qui suit personnellement chaque étape.",
      "box2_title": "Un rythme respecté",
      "box2_desc": "Nous privilégions le temps passé sur place à la course aux kilomètres.",
      "box3_title": "Des hébergements choisis",
      "box3_desc": "Des adresses de caractère, souvent tenues par des familles passionnées.",
      "box4_title": "La liberté d’adapter",
      "box4_desc": "Votre voyage évolue selon vos envies et les réalités du moment.",
      "created_at": "2026-10-30T05:33:19.000Z",
      "updated_at": "2026-10-30T05:33:19.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    },
    {
      "id": 17,
      "region": "manipur",
      "eyebrow": "L’ATTENTION INDEORA",
      "title_start": "Pourquoi voyager ",
      "title_em": "avec Indeora ?",
      "link_text": "Rencontrer notre équipe →",
      "link_url": "/a-propos",
      "box1_title": "Experts locaux",
      "box1_desc": "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.",
      "box2_title": "Voyages sur mesure",
      "box2_desc": "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.",
      "box3_title": "Guides privés",
      "box3_desc": "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.",
      "box4_title": "Assistance voyage 24h/24 et 7j/7",
      "box4_desc": "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.",
      "created_at": "2026-11-05T08:01:21.000Z",
      "updated_at": "2026-11-23T07:32:38.000Z",
      "box1_img": null,
      "box2_img": null,
      "box3_img": null,
      "box4_img": null
    }
  ],
  "settings": [
    {
      "id": 1,
      "setting_key": "navbar_logo",
      "setting_value": "/uploads/logo-1795412375160.png",
      "created_at": "2026-10-02T06:42:55.000Z",
      "updated_at": "2026-11-23T05:39:35.000Z"
    },
    {
      "id": 2,
      "setting_key": "home_hero",
      "setting_value": "{\"eyebrow\":\"INDEORA VOYAGES · AGENCE LOCALE FRANCOPHONE\",\"title1\":\"L'Inde,\",\"title2\":\"intensément vôtre.\",\"desc1\":\"Des palais à l'intimité d'un village.\",\"desc2\":\"L'exception se vit, elle ne se ressemble pas.\",\"btnText\":\"Explorer les itinéraires\",\"btnLink\":\"/voyages\",\"bgImage\":\"/hero-reference-opt-1600.webp\"}",
      "created_at": "2026-10-03T08:31:20.000Z",
      "updated_at": "2026-10-03T08:31:33.000Z"
    },
    {
      "id": 4,
      "setting_key": "home_welcome",
      "setting_value": "{\"postcardImg\":\"/postcard-natural.webp\",\"promise1Img\":\"/promise-compass-sketch.png\",\"promise1Title\":\"Où vous voulez\",\"promise1Desc\":\"Des régions iconiques aux trésors méconnus, nous créons votre itinéraire idéal.\",\"promise2Img\":\"/promise-calendar-sketch.png\",\"promise2Title\":\"Quand vous voulez\",\"promise2Desc\":\"Nous adaptons votre voyage au bon moment, selon vos envies.\",\"promise3Img\":\"/promise-notebook-sketch.png\",\"promise3Title\":\"Comme vous aimez voyager\",\"promise3Desc\":\"Aventure, culture, nature ou bien-être : un voyage à votre image.\"}",
      "created_at": "2026-10-03T08:34:41.000Z",
      "updated_at": "2026-10-03T08:34:53.000Z"
    },
    {
      "id": 6,
      "setting_key": "home_intro",
      "setting_value": "{\"title\":\"L'Inde, au-delà du premier regard.\",\"paragraph1\":\"L'Inde attire par ses palais, ses paysages et ses traditions. Elle se découvre aussi dans un atelier, autour d'un thé, dans les rues d'une petite ville. Pour comprendre un lieu, il faut parfois ralentir, écouter et laisser une rencontre prendre sa place.\",\"paragraph2\":\"Depuis 2012, j'accompagne des voyageurs francophones à travers l'Inde. Avec l'équipe Indeora, nous partageons notre connaissance du terrain pour vous aider à choisir vos régions, comprendre les étapes et préparer un voyage qui respecte votre curiosité et votre rythme.\",\"authorText\":\"Vishnu Swami · Fondateur et guide francophone\",\"authorLink\":\"/a-propos\"}",
      "created_at": "2026-10-03T08:36:22.000Z",
      "updated_at": "2026-10-03T08:36:45.000Z"
    },
    {
      "id": 8,
      "setting_key": "destinations_hero",
      "setting_value": "{\"eyebrow\":\"DESTINATIONS EN INDE\",\"title1\":\"Une terre.\",\"title2\":\"Mille façons de voyager.\",\"desc\":\"Du Rajasthan aux backwaters, des ghats du Gange aux horizons du Ladakh. Le bon voyage commence par l’Inde qui vous attire.\",\"bgImage\":\"/hero-reference-opt-1600.webp\",\"styles\":{\"section\":{\"backgroundColor\":\"transparent\",\"margin\":\"-102px 0 0 0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"100%\",\"height\":\"710px\",\"gap\":\"0\"},\"bgImage\":{\"margin\":\"0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"transparent\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 25px\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"},\"title1\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"transparent\",\"fontSize\":\"clamp(43px, 4.6vw, 68px)\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"},\"title2\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"transparent\",\"fontSize\":\"clamp(43px, 4.6vw, 68px)\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"transparent\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"25px 0 0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"}}}",
      "created_at": "2026-10-05T09:56:32.000Z",
      "updated_at": "2026-11-04T06:17:29.000Z"
    },
    {
      "id": 18,
      "setting_key": "destinations_banner",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\",\"image\":\"\",\"styles\":{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"height\":\"\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"height\":\"\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"height\":\"\"},\"image\":{\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\",\"objectFit\":\"\",\"objectPosition\":\"\"}}}",
      "created_at": "2026-10-05T10:19:57.000Z",
      "updated_at": "2026-10-29T08:34:22.000Z"
    },
    {
      "id": 24,
      "setting_key": "destinations_chapters",
      "setting_value": "[{\"id\":\"inde-du-nord\",\"eyebrow\":\"Forteresses, villes peintes et routes du désert.\",\"title\":\"Le Rajasthan, mémoire des royaumes.\",\"desc\":\"Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien.\",\"link\":\"/inde-du-nord\",\"linkText\":\"Découvrir cette région\",\"image\":\"/jaipur-opt-960.webp\",\"cards\":[{\"link\":\"/rajasthan\",\"image\":\"/jaipur-opt-960.webp\",\"eyebrow\":\"15 jours suggérés\",\"title\":\"De palais en villages\",\"desc\":\"Le Rajasthan emblématique, à votre rythme.\",\"linkText\":\"Découvrir ce voyage\"},{\"link\":\"/rajasthan-rural\",\"image\":\"/guide-reference-opt-942.webp\",\"eyebrow\":\"Voyage à personnaliser\",\"title\":\"Le Rajasthan rural\",\"desc\":\"Désert, villages et paysages sauvages.\",\"linkText\":\"Découvrir ce voyage\"}]},{\"id\":\"inde-du-sud\",\"eyebrow\":\"Tamil Nadu · Kerala · Karnataka\",\"title\":\"L’Inde des eaux et des temples.\",\"desc\":\"Un rythme différent, souvent plus doux. On traverse des paysages luxuriants, du Tamil Nadu aux eaux tranquilles du Kerala.\",\"link\":\"/inde-du-sud\",\"linkText\":\"Découvrir cette région\",\"image\":\"/kerala-opt-960.webp\",\"cards\":[{\"link\":\"/parfums-du-sud\",\"image\":\"/kerala-opt-960.webp\",\"eyebrow\":\"12 jours suggérés\",\"title\":\"Du Tamil Nadu au Kerala\",\"desc\":\"Des temples aux backwaters, entre culture et douceur.\",\"linkText\":\"Découvrir ce voyage\"},{\"link\":\"/karnataka\",\"image\":\"/artisan-reference-opt-946.webp\",\"eyebrow\":\"Voyage à personnaliser\",\"title\":\"Le Karnataka, terres de royaumes\",\"desc\":\"Mysore, Coorg et Hampi, avant Goa.\",\"linkText\":\"Découvrir ce voyage\"}]},{\"id\":\"himalaya-ladakh\",\"eyebrow\":\"Monastères, vallées et hautes altitudes.\",\"title\":\"L’horizon prend de la hauteur.\",\"desc\":\"Le Ladakh offre des horizons minéraux grandioses et une culture bouddhiste vivante, accessible principalement en été.\",\"link\":\"/himalaya-ladakh\",\"linkText\":\"Découvrir cette région\",\"image\":\"/himalaya-opt-960.webp\",\"cards\":[{\"link\":\"/ladakh-route\",\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"Route de montagne\",\"title\":\"Vers le Ladakh, par la route\",\"desc\":\"Amritsar, Manali et Jispa jusqu’à Leh.\",\"linkText\":\"Découvrir ce voyage\"},{\"link\":\"/ladakh-essentiel\",\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"Vallées & monastères\",\"title\":\"Le Ladakh, l’essentiel\",\"desc\":\"Leh, Nubra et Pangong, selon les conditions.\",\"linkText\":\"Découvrir ce voyage\"}]},{\"id\":\"gange-spiritualite\",\"eyebrow\":\"Rishikesh · Varanasi · Bengale\",\"title\":\"Suivre le courant. Écouter une ville.\",\"desc\":\"De l’effervescence des pèlerinages de Varanasi à l’atmosphère littéraire et coloniale de Kolkata. Une Inde plus intense.\",\"link\":\"/gange-spiritualite\",\"linkText\":\"Découvrir cette région\",\"image\":\"/varanasi-opt-960.webp\",\"cards\":[{\"link\":\"/sources-gange\",\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"Culture & spiritualité\",\"title\":\"Aux sources du Gange\",\"desc\":\"Rishikesh, Haridwar et Varanasi.\",\"linkText\":\"Découvrir ce voyage\"},{\"link\":\"/gange-bengale\",\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"Voyage culturel\",\"title\":\"Du Gange au Bengale\",\"desc\":\"Varanasi, Patna et Kolkata.\",\"linkText\":\"Découvrir ce voyage\"}]}]",
      "created_at": "2026-10-05T10:34:44.000Z",
      "updated_at": "2026-11-06T11:06:43.000Z"
    },
    {
      "id": 28,
      "setting_key": "page_rajasthan_hero",
      "setting_value": "{\"eyebrow\":\"RAJASTHAN\",\"caption\":\"Le fort d’Amber, près de Jaipur\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-rajasthan-1600.webp\"}",
      "created_at": "2026-10-08T12:04:29.000Z",
      "updated_at": "2026-11-04T06:51:34.000Z"
    },
    {
      "id": 30,
      "setting_key": "page_rajasthan_guide",
      "setting_value": "{\"title\":\"Rajasthan\",\"tagline\":\"Palais, villes peintes et routes du désert.\",\"description\":\"Le Rajasthan attire par ses palais, mais son intérêt se prolonge dans les marchés, les ateliers et les campagnes. Les grandes villes peuvent former l’ossature du voyage ; les étapes intermédiaires lui donnent une dimension plus personnelle.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l'Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-rajasthan-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Rajasthan relie les anciennes cours rajputes aux paysages du Thar et des Aravalli. Les forts et les palais racontent l’organisation du pouvoir, mais les villes habitées, les marchés et les villages donnent au patrimoine sa dimension quotidienne.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-rajasthan-960.webp\",\"storyImageCaption\":\"Le fort de Mehrangarh, à Jodhpur\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-08T12:16:02.000Z",
      "updated_at": "2026-11-04T07:11:19.000Z"
    },
    {
      "id": 47,
      "setting_key": "page_haryana_hero",
      "setting_value": "{\"eyebrow\":\"HARYANA\",\"caption\":\"Brahma Sarovar, à Kurukshetra\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-haryana-1600.webp\"}",
      "created_at": "2026-10-10T10:39:59.000Z",
      "updated_at": "2026-10-23T11:37:25.000Z"
    },
    {
      "id": 53,
      "setting_key": "page_haryana_guide",
      "setting_value": "{\"title\":\"Haryana\",\"tagline\":\"Entre mémoire sacrée et campagne du Nord.\",\"description\":\"Souvent traversé depuis Delhi, l’Haryana peut aussi devenir une étape de voyage. Son intérêt se trouve dans les récits de Kurukshetra, ses jardins et les paysages agricoles plutôt que dans une succession de grandes villes touristiques.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l'Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"L’Haryana permet de relier les récits de Kurukshetra, les grandes batailles de Panipat et des traces archéologiques plus anciennes. La région offre une lecture du nord de l’Inde qui complète utilement un séjour à Delhi.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-haryana-960.webp\",\"storyImageCaption\":\"Gurugram à la nuit tombée\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-10T10:54:23.000Z",
      "updated_at": "2026-10-12T05:59:13.000Z"
    },
    {
      "id": 56,
      "setting_key": "test_json",
      "setting_value": "{\"hello\":\"world\"}",
      "created_at": "2026-10-12T05:40:33.000Z",
      "updated_at": "2026-10-12T05:40:33.000Z"
    },
    {
      "id": 77,
      "setting_key": "page_punjab_hero",
      "setting_value": "{\"eyebrow\":\"PUNJAB\",\"caption\":\"Le Temple d’Or d’Amritsar\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-punjab-1600.webp\"}",
      "created_at": "2026-10-12T09:13:43.000Z",
      "updated_at": "2026-11-04T07:15:38.000Z"
    },
    {
      "id": 79,
      "setting_key": "page_punjab_guide",
      "setting_value": "{\"title\":\"Punjab\",\"tagline\":\"L’hospitalité, les récoltes et la mémoire du Nord.\",\"description\":\"Le Punjab est une terre de grandes plaines où la vie religieuse, l’agriculture et l’histoire récente se croisent. Amritsar mérite du temps pour une découverte attentive, au-delà d’une seule visite du Temple d’Or.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-punjab-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Temple d’Or d’Amritsar permet d’aborder la tradition sikh ; Jallianwala Bagh rappelle un épisode douloureux de la période coloniale. Les palais de Patiala et de Kapurthala offrent d’autres perspectives sur l’histoire du Punjab.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-punjab-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Qila Mubarak, à Patiala\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-12T09:14:24.000Z",
      "updated_at": "2026-11-04T07:16:51.000Z"
    },
    {
      "id": 92,
      "setting_key": "page_himachal-pradesh_guide",
      "setting_value": "{\"title\":\"Himachal Pradesh\",\"tagline\":\"Vallées himalayennes et maisons de montagne.\",\"description\":\"L’Himachal change fortement d’une vallée à l’autre. Shimla, Dharamshala et le Spiti ne sont pas des étapes interchangeables : altitude, routes et saisons doivent guider le choix du parcours.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-himachal-pradesh-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Les vallées de l’Himachal possèdent des patrimoines différents. Shimla conserve des bâtiments de l’époque coloniale, Naggar associe le bois et la pierre, et Dharamshala ouvre une autre perspective sur les traditions bouddhiques tibétaines.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-himachal-pradesh-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Le Ridge, à Shimla\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-13T05:33:53.000Z",
      "updated_at": "2026-11-04T08:26:53.000Z"
    },
    {
      "id": 96,
      "setting_key": "page_himachal-pradesh_hero",
      "setting_value": "{\"eyebrow\":\"HIMACHAL PRADESH\",\"caption\":\"Les paysages himalayens sur la route de Manali\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-himachal-pradesh-1600.webp\"}",
      "created_at": "2026-10-13T05:36:24.000Z",
      "updated_at": "2026-11-04T08:23:29.000Z"
    },
    {
      "id": 114,
      "setting_key": "page_uttarakhand_hero",
      "setting_value": "{\"eyebrow\":\"UTTARAKHAND\",\"caption\":\"Le Gange à Rishikesh\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-uttarakhand-1600.webp\"}",
      "created_at": "2026-10-13T05:45:50.000Z",
      "updated_at": "2026-11-04T08:28:30.000Z"
    },
    {
      "id": 119,
      "setting_key": "page_uttar-pradesh_hero",
      "setting_value": "{\"eyebrow\":\"UTTAR PRADESH\",\"caption\":\"Le Taj Mahal à Agra\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-uttar-pradesh-1600.webp\"}",
      "created_at": "2026-10-13T06:56:33.000Z",
      "updated_at": "2026-11-04T08:38:50.000Z"
    },
    {
      "id": 121,
      "setting_key": "page_uttar-pradesh_guide",
      "setting_value": "{\"title\":\"Uttar Pradesh\",\"tagline\":\"Le Gange, les villes mogholes et les chemins sacrés.\",\"description\":\"L’Uttar Pradesh réunit des lieux célèbres dont les expériences sont très différentes. Agra n’a pas le rythme de Varanasi ; les distances et les liaisons doivent permettre de vivre chaque ville au-delà d’une visite rapide.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-uttar-pradesh-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le patrimoine moghol d’Agra, la culture d’Awadh à Lucknow et les traditions religieuses de la vallée du Gange donnent plusieurs fils de lecture. Ayodhya, Sarnath et les autres lieux de pèlerinage demandent aussi une présentation de leurs récits et de leurs pratiques.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-uttar-pradesh-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Les ghats de Varanasi\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-13T06:56:54.000Z",
      "updated_at": "2026-11-04T08:46:27.000Z"
    },
    {
      "id": 151,
      "setting_key": "page_uttar-pradesh_theme_hero",
      "setting_value": "",
      "created_at": "2026-10-13T08:27:07.000Z",
      "updated_at": "2026-10-13T08:27:08.000Z"
    },
    {
      "id": 153,
      "setting_key": "page_bihar_hero",
      "setting_value": "{\"eyebrow\":\"BIHAR\",\"caption\":\"Le temple de la Mahabodhi à Bodh Gaya\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-bihar-1600.webp\"}",
      "created_at": "2026-10-13T08:38:31.000Z",
      "updated_at": "2026-11-04T08:47:40.000Z"
    },
    {
      "id": 154,
      "setting_key": "page_bihar_guide",
      "setting_value": "{\"title\":\"Bihar\",\"tagline\":\"Sur les chemins du Bouddha et des savoirs anciens.\",\"description\":\"Le Bihar associe l’histoire du bouddhisme, les traces des royaumes anciens et la vie quotidienne de la plaine du Gange. Les sites gagnent à être accompagnés d’explications plutôt qu’enchaînés comme une liste de monuments.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-bihar-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le bouddhisme, le jaïnisme et les grands centres d’enseignement comme Nalanda donnent au Bihar une place singulière. Les étapes se comprennent mieux lorsqu’on prend le temps de relier chaque lieu aux textes, aux maîtres et aux communautés qui l’ont façonné.\",\"storyDesc2\":\"Prendre le temps d’écouter et d’observer permet de dépasser les premières impressions. Nous vous aidons à trouver le bon rythme entre les sites majeurs et les rencontres de village.\",\"storyImage\":\"/state-editorial-bihar-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Golghar, à Patna\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-13T08:45:03.000Z",
      "updated_at": "2026-11-04T08:51:00.000Z"
    },
    {
      "id": 164,
      "setting_key": "page_jharkhand_hero",
      "setting_value": "{\"eyebrow\":\"JHARKHAND\",\"caption\":\"Les chutes de Hundru\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-jharkhand-1600.webp\"}",
      "created_at": "2026-10-13T09:56:57.000Z",
      "updated_at": "2026-11-05T08:55:45.000Z"
    },
    {
      "id": 166,
      "setting_key": "page_jharkhand_guide",
      "setting_value": "{\"title\":\"Jharkhand\",\"tagline\":\"Plateaux, cascades et traditions des villages.\",\"description\":\"Le Jharkhand propose un voyage tourné vers les reliefs, la forêt et les cultures locales. Ses sites religieux et ses traditions artistiques ajoutent une profondeur qui mérite un accompagnement attentif.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-jharkhand-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Les reliefs, les forêts et les cascades du Jharkhand côtoient des villes de pèlerinage et des centres industriels. Les temples en terre cuite de Maluti apportent encore un autre regard sur le patrimoine régional.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-jharkhand-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Les chutes de Dassam\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-13T10:05:13.000Z",
      "updated_at": "2026-11-05T08:56:52.000Z"
    },
    {
      "id": 178,
      "setting_key": "page_west-bengal_hero",
      "setting_value": "{\"eyebrow\":\"BENGALE OCCIDENTAL\",\"caption\":\"Le Kangchenjunga depuis Darjeeling\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-west-bengal-1600.webp\"}",
      "created_at": "2026-10-13T11:19:15.000Z",
      "updated_at": "2026-11-05T08:50:52.000Z"
    },
    {
      "id": 181,
      "setting_key": "page_west-bengal_guide",
      "setting_value": "{\"title\":\"Bengale occidental\",\"tagline\":\"Kolkata, les arts et les paysages du delta.\",\"description\":\"Le Bengale occidental relie une grande ville culturelle, les collines du nord et les paysages du delta. Ces trois mondes sont éloignés : mieux vaut en choisir deux ou disposer d’un temps suffisant pour les réunir.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-west-bengal-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Bengale-Occidental relie le patrimoine urbain de Kolkata, les temples en terre cuite de Bishnupur et les paysages de thé de Darjeeling. Les mangroves des Sundarbans ouvrent encore un autre univers, à envisager comme un parcours spécifique.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-west-bengal-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Le Victoria Memorial, à Kolkata\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-13T11:32:36.000Z",
      "updated_at": "2026-11-04T08:55:30.000Z"
    },
    {
      "id": 194,
      "setting_key": "page_odisha_hero",
      "setting_value": "{\"eyebrow\":\"ODISHA\",\"caption\":\"Le temple du Soleil à Konark\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-odisha-1600.webp\"}",
      "created_at": "2026-10-14T05:38:43.000Z",
      "updated_at": "2026-11-05T09:06:59.000Z"
    },
    {
      "id": 197,
      "setting_key": "page_odisha_guide",
      "setting_value": "{\"title\":\"Odisha\",\"tagline\":\"Temples, ateliers et lagunes de la côte orientale.\",\"description\":\"L’Odisha associe un patrimoine de temples exceptionnel, une côte vivante et des traditions artistiques fortes. Un parcours peut rester compact autour de Bhubaneswar, Puri et Konark, avec du temps pour les ateliers.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-odisha-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Les temples, les anciens sites jaïns et le littoral dessinent plusieurs facettes de l’Odisha. Bhubaneswar et Puri permettent d’aborder l’architecture et la vie religieuse, tandis que les paysages côtiers donnent au séjour un autre rythme.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-odisha-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Les grottes d’Udayagiri et de Khandagiri\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T05:43:26.000Z",
      "updated_at": "2026-11-05T09:18:43.000Z"
    },
    {
      "id": 208,
      "setting_key": "page_chhattisgarh_guide",
      "setting_value": "{\"title\":\"Chhattisgarh\",\"tagline\":\"Forêts, cascades et métiers de la matière.\",\"description\":\"Le Chhattisgarh propose un voyage de proximité, entre patrimoine, paysages forestiers et savoir-faire. Le Bastar possède sa propre profondeur culturelle ; les rencontres doivent être organisées avec des personnes qui connaissent réellement le terrain.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-chhattisgarh-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Les paysages forestiers et les traditions du Bastar donnent au Chhattisgarh une identité singulière. Le patrimoine ne se limite pas aux monuments : il se lit aussi dans les objets, les marchés et les relations des communautés à leur environnement.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-chhattisgarh-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Les chutes de Tirathgarh\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T07:08:54.000Z",
      "updated_at": "2026-11-05T09:02:27.000Z"
    },
    {
      "id": 209,
      "setting_key": "page_chhattisgarh_hero",
      "setting_value": "{\"eyebrow\":\"CHHATTISGARH\",\"caption\":\"Les chutes de Chitrakote\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-chhattisgarh-1600.webp\"}",
      "created_at": "2026-10-14T07:08:54.000Z",
      "updated_at": "2026-11-05T09:01:40.000Z"
    },
    {
      "id": 210,
      "setting_key": "page_andhra-pradesh_guide",
      "setting_value": "{\"title\":\"Andhra Pradesh\",\"tagline\":\"Temples, rivages et vallées de l’Est.\",\"description\":\"Le littoral du golfe du Bengale et les collines de l’intérieur offrent deux lectures complémentaires de cet État de langue télougoue. Le patrimoine religieux y occupe une place forte, mais les paysages côtiers permettent aussi des étapes plus lentes.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-andhra-pradesh-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Les vallées de la Krishna et de la Godavari relient l’agriculture, les villes et les sanctuaires. Amaravati conserve une mémoire bouddhique, tandis que Lepakshi témoigne de l’architecture de Vijayanagara. Cette diversité invite à choisir un fil conducteur plutôt qu’à multiplier les étapes.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-andhra-pradesh-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Visakhapatnam et le golfe du Bengale\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T07:34:27.000Z",
      "updated_at": "2026-11-05T09:26:00.000Z"
    },
    {
      "id": 211,
      "setting_key": "page_andhra-pradesh_hero",
      "setting_value": "{\"eyebrow\":\"ANDHRA PRADESH\",\"caption\":\"Le sanctuaire de Tirumala\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-andhra-pradesh-1600.webp\"}",
      "created_at": "2026-10-14T07:34:27.000Z",
      "updated_at": "2026-11-05T09:24:01.000Z"
    },
    {
      "id": 234,
      "setting_key": "page_telangana_guide",
      "setting_value": "{\"title\":\"Telangana\",\"tagline\":\"Hyderabad et les héritages du Deccan.\",\"description\":\"Le Telangana associe la vie urbaine de Hyderabad aux héritages du Deccan et des Kakatiya. Quelques jours dans la capitale peuvent être prolongés par un parcours culturel sans multiplier les déplacements.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-telangana-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Telangana réunit l’héritage des Kakatiya autour de Warangal et celui des souverains Qutb Shahi à Hyderabad. Forts, temples et quartiers anciens permettent de lire ces périodes sans oublier les usages contemporains des villes.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-telangana-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Le fort de Golconda\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T08:26:09.000Z",
      "updated_at": "2026-11-05T09:29:36.000Z"
    },
    {
      "id": 235,
      "setting_key": "page_telangana_hero",
      "setting_value": "{\"eyebrow\":\"TELANGANA\",\"caption\":\"Le Charminar à Hyderabad\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-telangana-1600.webp\"}",
      "created_at": "2026-10-14T08:26:09.000Z",
      "updated_at": "2026-11-05T09:28:25.000Z"
    },
    {
      "id": 252,
      "setting_key": "page_tamil-nadu_hero",
      "setting_value": "{\"eyebrow\":\"TAMIL NADU\",\"caption\":\"Le temple de Brihadisvara à Thanjavur\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-tamil-nadu-1600.webp\"}",
      "created_at": "2026-10-14T08:52:01.000Z",
      "updated_at": "2026-11-05T09:32:15.000Z"
    },
    {
      "id": 253,
      "setting_key": "page_tamil-nadu_guide",
      "setting_value": "{\"title\":\"Tamil Nadu\",\"tagline\":\"Temples vivants et mémoire de la côte tamoule.\",\"description\":\"Le Tamil Nadu se comprend à travers des temples qui restent des lieux de vie, une langue et des arts aux traditions fortes. Un parcours gagne à alterner monuments, ateliers et moments dans les rues plutôt que répéter les visites religieuses.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-tamil-nadu-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Les monuments pallava de Mamallapuram et les temples chola de Thanjavur ouvrent des chapitres différents de l’histoire tamoule. Les sanctuaires restent aussi des lieux de pratique, où l’architecture et les usages doivent se comprendre ensemble.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-tamil-nadu-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Le temple du Rivage, à Mamallapuram\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T08:52:01.000Z",
      "updated_at": "2026-11-05T09:33:22.000Z"
    },
    {
      "id": 272,
      "setting_key": "page_tamil-nadu_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-14T09:06:55.000Z",
      "updated_at": "2026-10-14T09:06:57.000Z"
    },
    {
      "id": 274,
      "setting_key": "page_kerala_hero",
      "setting_value": "{\"eyebrow\":\"KERALA\",\"caption\":\"Les canaux et les palmiers des backwaters\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-kerala-1600.webp\"}",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-11-05T09:36:51.000Z"
    },
    {
      "id": 275,
      "setting_key": "page_kerala_guide",
      "setting_value": "{\"title\":\"Kerala\",\"tagline\":\"Les eaux lentes et les collines des épices.\",\"description\":\"Le Kerala se prête à un voyage qui alterne eau, ville et montagne. Une traversée gagne en qualité quand elle garde du temps pour regarder le quotidien, plutôt que multiplier bateaux, plages et changements d’hôtel.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-kerala-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Kerala se découvre à travers ses ports, ses voies d’eau et ses reliefs. Les échanges anciens de Kochi, les paysages du lac Vembanad et les plantations de Munnar permettent de construire un séjour aux ambiances complémentaires.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-kerala-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Les plantations de thé de Munnar\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T09:16:14.000Z",
      "updated_at": "2026-11-05T09:38:31.000Z"
    },
    {
      "id": 276,
      "setting_key": "page_kerala_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-14T09:18:46.000Z",
      "updated_at": "2026-10-14T09:18:46.000Z"
    },
    {
      "id": 292,
      "setting_key": "page_karnataka_hero",
      "setting_value": "{\"eyebrow\":\"KARNATAKA\",\"caption\":\"Le char de pierre de Hampi\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-karnataka-1024.webp\"}",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-11-05T09:40:48.000Z"
    },
    {
      "id": 293,
      "setting_key": "page_karnataka_guide",
      "setting_value": "{\"title\":\"Karnataka\",\"tagline\":\"Royaumes de pierre, café et villes vivantes.\",\"description\":\"Le Karnataka relie des patrimoines monumentaux très différents, des grandes villes et les paysages des Ghâts occidentaux. Hampi gagne à avoir sa propre étape plutôt qu’être un simple détour entre deux villes.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-karnataka-1024.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Karnataka permet de lire plusieurs périodes de l’histoire du sud de l’Inde : les Chalukya autour de Badami, Vijayanagara à Hampi et les traditions royales de Mysuru. Ces ensembles gagnent à être visités avec du temps entre les étapes.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-karnataka-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Le palais de Mysuru\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T09:33:31.000Z",
      "updated_at": "2026-11-05T09:42:39.000Z"
    },
    {
      "id": 294,
      "setting_key": "page_karnataka_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-14T09:40:09.000Z",
      "updated_at": "2026-10-14T09:40:10.000Z"
    },
    {
      "id": 312,
      "setting_key": "page_maharashtra_hero",
      "setting_value": "{\"eyebrow\":\"MAHARASHTRA\",\"caption\":\"Mumbai, la Porte de l’Inde et le front de mer\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-maharashtra-1600.webp\"}",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-11-05T09:44:49.000Z"
    },
    {
      "id": 313,
      "setting_key": "page_maharashtra_guide",
      "setting_value": "{\"title\":\"Maharashtra\",\"tagline\":\"La ville, les grottes et les reliefs du Deccan.\",\"description\":\"Le Maharashtra réunit l’énergie de Mumbai, les patrimoines rupestres de l’intérieur et la côte du Konkan. Un séjour convaincant choisit entre ces grandes directions, ou prévoit des liaisons adaptées pour les réunir.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-maharashtra-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Des empires anciens aux pouvoirs du Deccan et à l’histoire marathe, le Maharashtra réunit plusieurs strates historiques. Les grottes d’Ajanta et d’Ellora offrent une lecture monumentale ; les villes et les forteresses racontent d’autres trajectoires.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-maharashtra-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Le temple de Kailasa, à Ellora\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T09:55:46.000Z",
      "updated_at": "2026-11-05T09:45:46.000Z"
    },
    {
      "id": 328,
      "setting_key": "page_madhya-pradesh_hero",
      "setting_value": "{\"eyebrow\":\"Madhya Pradesh\",\"caption\":\"Le temple Dulhadeo à Khajuraho\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-madhya-pradesh-1600.webp\"}",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-11-05T09:48:05.000Z"
    },
    {
      "id": 329,
      "setting_key": "page_madhya-pradesh_guide",
      "setting_value": "{\"title\":\"Madhya Pradesh\",\"tagline\":\"Au cœur de l’Inde, monuments et paysages sauvages.\",\"description\":\"Le Madhya Pradesh occupe le centre géographique du voyage autant que celui de l’Inde. Ses monuments, ses villes historiques et ses parcs sont éloignés les uns des autres : le parcours doit choisir un fil conducteur.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-madhya-pradesh-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Les temples de Khajuraho, les abris peints de Bhimbetka et les palais d’Orchha montrent la profondeur historique de l’Inde centrale. Gwalior ajoute un autre chapitre à cette découverte des pouvoirs, des architectures et des récits.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-madhya-pradesh-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Le grand stupa de Sanchi\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T10:13:11.000Z",
      "updated_at": "2026-11-05T09:49:41.000Z"
    },
    {
      "id": 344,
      "setting_key": "page_gujarat_hero",
      "setting_value": "{\"eyebrow\":\"Gujarat\",\"caption\":\"Rani ki Vav, le puits à degrés de Patan\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-gujarat-1600.webp\"}",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-11-05T09:56:27.000Z"
    },
    {
      "id": 345,
      "setting_key": "page_gujarat_guide",
      "setting_value": "{\"title\":\"Gujarat\",\"tagline\":\"Textiles, villes anciennes et horizons salés.\",\"description\":\"Le Gujarat relie une histoire marchande, des patrimoines religieux et des savoir-faire textiles très divers. Ahmedabad, le Kutch et la péninsule ne se visitent pas au même rythme : les réunir suppose de respecter les distances.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-gujarat-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Gujarat rassemble des villes historiques, des sanctuaires côtiers et de grands paysages salins. Rani ki Vav à Patan et le temple du Soleil de Modhera complètent les étapes d’Ahmedabad et rappellent la richesse du patrimoine architectural.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-gujarat-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Les paysages salins du Rann de Kutch\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-14T10:23:19.000Z",
      "updated_at": "2026-11-05T09:57:40.000Z"
    },
    {
      "id": 361,
      "setting_key": "page_inde_du_nord_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Destinations\",\"breadcrumbText\":\"Rajasthan & Inde du Nord\",\"image\":\"/jaipur-opt-1600.webp\",\"imageAlt\":\"Le Rajasthan, mémoire des royaumes.\",\"eyebrow\":\"DESTINATION · Forteresses, villes peintes et routes du désert.\",\"title\":\"Le Rajasthan, mémoire des royaumes.\",\"desc\":\"Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien.\"}",
      "created_at": "2026-10-15T06:46:44.000Z",
      "updated_at": "2026-11-05T10:08:58.000Z"
    },
    {
      "id": 367,
      "setting_key": "page_inde_du_nord_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-15T06:57:40.000Z",
      "updated_at": "2026-10-23T11:58:36.000Z"
    },
    {
      "id": 373,
      "setting_key": "page_inde_du_nord_nav",
      "setting_value": "[{\"label\":\"La région\",\"url\":\"#comprendre\"},{\"label\":\"Géographie\",\"url\":\"#geographie\"},{\"label\":\"Histoire\",\"url\":\"#histoire\"},{\"label\":\"Lieux à visiter\",\"url\":\"#lieux\"},{\"label\":\"Saveurs\",\"url\":\"#saveurs\"},{\"label\":\"Vie locale\",\"url\":\"#vie-locale\"},{\"label\":\"Préparer le voyage\",\"url\":\"#preparer\"},{\"label\":\"Idées de voyage\",\"url\":\"#idees-voyage\"}]",
      "created_at": "2026-10-15T07:01:16.000Z",
      "updated_at": "2026-10-15T07:20:03.000Z"
    },
    {
      "id": 380,
      "setting_key": "page_inde_du_nord_region",
      "setting_value": "{\"title\":\"Qu’est-ce que le Rajasthan ?\",\"image\":\"/guide-reference-opt-942.webp\",\"imageAlt\":\"Une rencontre accompagnée au Rajasthan.\",\"caption\":\"Une rencontre accompagnée au Rajasthan.\",\"desc1\":\"Le Rajasthan se situe dans le nord-ouest de l’Inde. Son nom évoque le « pays des rois », mais ses palais ne racontent qu’une partie de son histoire : marchands, artisans, agriculteurs, musiciens et communautés rurales ont aussi façonné cette région. On vient pour ses forteresses et ses villes anciennes ; on y reste volontiers pour les ruelles, les marchés et les paysages entre deux étapes.\",\"desc2\":\"C’est une bonne porte d’entrée pour une première découverte culturelle de l’Inde. L’architecture se lit facilement, les villes ont chacune leur caractère et les expériences peuvent varier : un musée le matin, un atelier de textile l’après-midi, puis une promenade au calme. Un parcours équilibré laisse le temps de comprendre les lieux plutôt que d’enchaîner les monuments.\"}",
      "created_at": "2026-10-15T07:20:50.000Z",
      "updated_at": "2026-11-05T10:09:58.000Z"
    },
    {
      "id": 382,
      "setting_key": "page_inde_du_nord_trips_header",
      "setting_value": "{\"eyebrow\":\"POUR IMAGINER VOTRE PARCOURS\",\"title\":\"Deux idées de voyage dans cette région.\"}",
      "created_at": "2026-10-15T09:19:15.000Z",
      "updated_at": "2026-10-15T09:19:23.000Z"
    },
    {
      "id": 384,
      "setting_key": "page_inde_du_nord_saveurs",
      "setting_value": "{\"title\":\"Ce que l’on peut goûter.\",\"image\":\"/meal-inde-du-nord-1200.webp\",\"imageAlt\":\"Dal baati churma du Rajasthan, servi avec chaach et sauce à l’ail.\",\"caption\":\"Dal baati churma du Rajasthan, servi avec chaach et sauce à l’ail.\",\"creditText\":\"Photo : Rishabhbenganijain · CC BY-SA 4.0 · format WebP\",\"creditLink\":\"https://commons.wikimedia.org/wiki/File:Dal-Batti-Churma.jpg\",\"desc1\":\"La cuisine reflète notamment la disponibilité limitée de l’eau dans l’ouest et les traditions des différentes communautés. Le dal baati churma associe lentilles, pains cuits et préparation sucrée. Les gatte sont faits de farine de pois chiche ; le ker sangri utilise des produits du désert. Les pains de millet, les kachoris et les préparations à base de lait offrent d’autres découvertes.\",\"desc2\":\"Le laal maas est un plat de viande relevé, mais toute la cuisine du Rajasthan n’est pas très pimentée. Les tables végétariennes sont nombreuses. À Bikaner, les bhujias font partie des spécialités locales ; le ghevar accompagne certaines fêtes. Nous pouvons prévoir une découverte culinaire ou un repas chez l’habitant lorsqu’un accueil est organisé. Indiquez vos allergies et demandez une préparation adaptée à votre tolérance au piment.\"}",
      "created_at": "2026-10-15T09:24:37.000Z",
      "updated_at": "2026-10-15T09:24:45.000Z"
    },
    {
      "id": 387,
      "setting_key": "page_inde_du_nord_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title_start\":\"Pourquoi voyager \",\"title_em\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"box1_title\":\"Experts locaux\",\"box1_desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"box2_title\":\"Voyages sur mesure\",\"box2_desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"box3_title\":\"Guides privés\",\"box3_desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"box4_title\":\"Assistance voyage 24h/24 et 7j/7\",\"box4_desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\"}",
      "created_at": "2026-10-15T09:37:54.000Z",
      "updated_at": "2026-10-15T09:38:00.000Z"
    },
    {
      "id": 390,
      "setting_key": "page_inde_du_nord_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"-102px 0 0 0\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"620px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"0px\",\"padding\":\"0px\"},\"breadcrumbs\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"\",\"maxWidth\":\"900px\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"68px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T09:49:28.000Z",
      "updated_at": "2026-10-15T09:49:28.000Z"
    },
    {
      "id": 391,
      "setting_key": "page_inde_du_nord_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-15T09:56:46.000Z",
      "updated_at": "2026-10-15T09:56:46.000Z"
    },
    {
      "id": 392,
      "setting_key": "page_inde_du_nord_theme_nav",
      "setting_value": "{\"nav\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"16px 7%\",\"border\":\"1px solid #ddd8ce\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"4px 28px\"},\"link\":{\"color\":\"#393e3a\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.5\",\"margin\":\"0px\",\"padding\":\"10px 0\"}}",
      "created_at": "2026-10-15T10:07:29.000Z",
      "updated_at": "2026-10-15T10:07:29.000Z"
    },
    {
      "id": 393,
      "setting_key": "page_inde_du_nord_theme_region",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:10:21.000Z",
      "updated_at": "2026-10-15T10:10:21.000Z"
    },
    {
      "id": 394,
      "setting_key": "page_inde_du_nord_theme_geographie",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc3\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:12:27.000Z",
      "updated_at": "2026-10-15T10:12:27.000Z"
    },
    {
      "id": 395,
      "setting_key": "page_inde_du_nord_theme_histoire",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc3\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:15:33.000Z",
      "updated_at": "2026-10-15T10:15:33.000Z"
    },
    {
      "id": 396,
      "setting_key": "page_inde_du_nord_theme_lieux",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"article\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"24px 0\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"articleTitle\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.2px\",\"lineHeight\":\"1.35\",\"margin\":\"0 0 14px\",\"padding\":\"0px\"},\"articleDesc\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:18:52.000Z",
      "updated_at": "2026-11-05T11:31:05.000Z"
    },
    {
      "id": 397,
      "setting_key": "page_inde_du_nord_theme_lecture1",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T10:32:17.000Z"
    },
    {
      "id": 398,
      "setting_key": "page_inde_du_nord_theme_trips_header",
      "setting_value": "{\"section\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"0px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0 0 30px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2.5px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"43px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.16\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T10:32:17.000Z"
    },
    {
      "id": 399,
      "setting_key": "page_inde_du_nord_theme_cards",
      "setting_value": "[{\"card\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\",\"height\":\"auto\"},\"image\":{\"width\":\"100%\",\"height\":\"350px\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"19px 0 23px\",\"borderBottom\":\"1px solid #d8d5c9\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 11px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"29px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 14px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.75\",\"margin\":\"14px 0 18px\",\"padding\":\"0px\"},\"link\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0 0 8px\"}},{\"card\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\",\"height\":\"auto\"},\"image\":{\"width\":\"100%\",\"height\":\"350px\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"19px 0 23px\",\"borderBottom\":\"1px solid #d8d5c9\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 11px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"29px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 14px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.75\",\"margin\":\"14px 0 18px\",\"padding\":\"0px\"},\"link\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0 0 8px\"}}]",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-11-05T10:46:07.000Z"
    },
    {
      "id": 400,
      "setting_key": "page_inde_du_nord_theme_saveurs",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"creditLink\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"5px 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T10:32:17.000Z"
    },
    {
      "id": 401,
      "setting_key": "page_inde_du_nord_theme_vie_locale",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo1\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"image1\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption1\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"photo2\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"image2\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption2\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T10:32:17.000Z"
    },
    {
      "id": 402,
      "setting_key": "page_inde_du_nord_theme_preparer",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T10:32:17.000Z"
    },
    {
      "id": 403,
      "setting_key": "page_inde_du_nord_theme_reperes",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f5f6f3\",\"margin\":\"0px\",\"padding\":\"30px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"28px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"nav\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"gap\":\"8px 20px\"},\"link\":{\"color\":\"#4d5754\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"10px 0\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T10:32:17.000Z"
    },
    {
      "id": 404,
      "setting_key": "page_inde_du_nord_theme_lecture2",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T10:32:17.000Z"
    },
    {
      "id": 405,
      "setting_key": "page_inde_du_nord_theme_cta",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"70px 7% 80px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"0px\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"center\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2.5px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#193e35\",\"backgroundColor\":\"\",\"fontSize\":\"48px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.5px\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.75\",\"margin\":\"18px 0 25px\",\"padding\":\"0px\"},\"button\":{\"color\":\"#193e35\",\"backgroundColor\":\"#c5a059\",\"fontSize\":\"13px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"14px 28px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"auto\",\"height\":\"auto\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T11:26:36.000Z"
    },
    {
      "id": 406,
      "setting_key": "page_inde_du_nord_theme_why",
      "setting_value": "{\"section\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"0px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0 0 30px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2.5px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"43px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.16\",\"margin\":\"0px\",\"padding\":\"0px\"},\"titleEm\":{\"color\":\"#123f35\",\"fontStyle\":\"italic\",\"fontWeight\":\"400\"},\"link\":{\"color\":\"#99533f\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0 0 8px\"},\"grid\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"gap\":\"22px\"},\"article\":{\"backgroundColor\":\"#303637\",\"margin\":\"0px\",\"padding\":\"28px 24px 32px\",\"border\":\"1px solid #4a5051\",\"borderRadius\":\"16px\"},\"illustration\":{\"width\":\"80px\",\"height\":\"74px\",\"margin\":\"0 auto 16px\",\"padding\":\"0px\",\"borderRadius\":\"0px\"},\"boxTitle\":{\"color\":\"#ffffff\",\"backgroundColor\":\"\",\"fontSize\":\"22px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 12px\",\"padding\":\"0px\"},\"boxDesc\":{\"color\":\"#e2ded6\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.75\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-15T10:32:17.000Z",
      "updated_at": "2026-10-15T11:33:02.000Z"
    },
    {
      "id": 412,
      "setting_key": "circuit_rajasthan_hero",
      "setting_value": "{\"eyebrow\":\"RAJASTHAN · CULTURE & RENCONTRES\",\"title\":\"De palais\\nen villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"image\":\"/jaipur-opt-1600.webp\",\"imageAlt\":\"Le Hawa Mahal à Jaipur, au Rajasthan\"}",
      "created_at": "2026-10-15T12:03:17.000Z",
      "updated_at": "2026-11-05T11:10:44.000Z"
    },
    {
      "id": 420,
      "setting_key": "circuit_rajasthan_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-16T05:51:06.000Z",
      "updated_at": "2026-10-16T05:52:09.000Z"
    },
    {
      "id": 425,
      "setting_key": "circuit_rajasthan_facts",
      "setting_value": "{\"dureeLabel\":\"DURÉE SUGGÉRÉE\",\"dureeValue\":\"15 jours / 14 nuits\",\"faconLabel\":\"LA FAÇON DE VOYAGER\",\"faconValue\":\"Privé · Sur mesure\",\"equipeLabel\":\"VOTRE ÉQUIPE\",\"equipeValue\":\"Accompagnement francophone\"}",
      "created_at": "2026-10-16T05:58:02.000Z",
      "updated_at": "2026-10-16T05:58:32.000Z"
    },
    {
      "id": 427,
      "setting_key": "circuit_rajasthan_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-10-16T06:03:30.000Z",
      "updated_at": "2026-10-16T06:04:05.000Z"
    },
    {
      "id": 429,
      "setting_key": "circuit_rajasthan_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne son caractère au parcours.\",\"item1Number\":\"01\",\"item1Text\":\"Les havelis du Shekhawati\",\"item2Number\":\"02\",\"item2Text\":\"Les lacs et les ruelles d’Udaipur\",\"item3Number\":\"03\",\"item3Text\":\"L’architecture de Jaipur et le Taj Mahal\"}",
      "created_at": "2026-10-16T06:09:07.000Z",
      "updated_at": "2026-10-16T06:09:38.000Z"
    },
    {
      "id": 431,
      "setting_key": "circuit_rajasthan_fil_voyage",
      "setting_value": "{\"title\":\"Le fil du voyage.\",\"route\":\"Delhi · Mandawa · Bikaner · Bikaner ou environs · Jodhpur · Ranakpur · Udaipur · Jaipur · Agra\",\"desc\":\"Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation.\"}",
      "created_at": "2026-10-16T06:17:46.000Z",
      "updated_at": "2026-10-16T06:18:18.000Z"
    },
    {
      "id": 433,
      "setting_key": "circuit_rajasthan_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Les palais, les villes et les villages\",\"desc1\":\"Privilégier les visites aux heures les plus agréables et équilibrer les étapes culturelles avec des pauses. Le Rajasthan se découvre aussi entre deux monuments.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-16T06:24:08.000Z",
      "updated_at": "2026-10-16T06:24:38.000Z"
    },
    {
      "id": 435,
      "setting_key": "circuit_rajasthan_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link2Text\":\"Comprendre l’accompagnement\",\"link3Text\":\"Préparer le départ\"}",
      "created_at": "2026-10-16T06:37:46.000Z",
      "updated_at": "2026-10-16T06:37:57.000Z"
    },
    {
      "id": 438,
      "setting_key": "circuit_rajasthan_programme",
      "setting_value": "{\"eyebrow\":\"VOTRE VOYAGE, JOUR APRÈS JOUR\",\"title\":\"Le programme, jour par jour.\",\"ctaText\":\"PERSONNALISER CE PARCOURS\",\"ctaLink\":\"/creer-mon-voyage\",\"days\":[{\"dayNumber\":\"01\",\"title\":\"Arrivée à Delhi\",\"desc\":\"Accueil à l’aéroport, transfert et installation. Une première promenade peut être prévue selon l’heure d’arrivée.\",\"night\":\"Nuit : Delhi\"},{\"dayNumber\":\"02\",\"title\":\"Les visages de Delhi\",\"desc\":\"Découvrez Old Delhi et les grands monuments de la capitale, avec des pauses pour prendre vos premiers repères.\",\"night\":\"Nuit : Delhi\"},{\"dayNumber\":\"03\",\"title\":\"Delhi  Mandawa\",\"desc\":\"Route vers le Shekhawati et découverte des anciennes demeures marchandes de Mandawa, de leurs fresques et de leurs cours.\",\"night\":\"Nuit : Mandawa\"},{\"dayNumber\":\"04\",\"title\":\"Mandawa  Bikaner\",\"desc\":\"Rejoignez Bikaner. Une première découverte de la vieille ville laisse place à la vie locale et aux marchés.\",\"night\":\"Nuit : Bikaner\"},{\"dayNumber\":\"05\",\"title\":\"Bikaner et ses environs\",\"desc\":\"Visite du fort Junagarh puis découverte des paysages et villages des environs. Une soirée dans le désert peut être ajoutée.\",\"night\":\"Nuit : Bikaner ou environs\"},{\"dayNumber\":\"06\",\"title\":\"Bikaner  Jodhpur\",\"desc\":\"Route vers Jodhpur. Installation et premières impressions de la ville bleue, au rythme de votre arrivée.\",\"night\":\"Nuit : Jodhpur\"},{\"dayNumber\":\"07\",\"title\":\"Jodhpur\",\"desc\":\"Découvrez Mehrangarh et les ruelles de la vieille ville. Une rencontre dans les environs peut compléter la journée.\",\"night\":\"Nuit : Jodhpur\"},{\"dayNumber\":\"08\",\"title\":\"Jodhpur  Ranakpur\",\"desc\":\"Traversez les paysages des Aravalli et découvrez le temple jaïn de Ranakpur selon ses horaires d’accès.\",\"night\":\"Nuit : Ranakpur\"},{\"dayNumber\":\"09\",\"title\":\"Ranakpur  Udaipur\",\"desc\":\"Route vers Udaipur, installation puis promenade dans les rues qui bordent le lac Pichola.\",\"night\":\"Nuit : Udaipur\"},{\"dayNumber\":\"10\",\"title\":\"Udaipur\",\"desc\":\"City Palace, ateliers et temps libre. Une balade sur le lac peut être organisée lorsque les conditions le permettent.\",\"night\":\"Nuit : Udaipur\"},{\"dayNumber\":\"11\",\"title\":\"Udaipur  Jaipur\",\"desc\":\"Journée de route avec des pauses adaptées. Installation à Jaipur et soirée libre.\",\"night\":\"Nuit : Jaipur\"},{\"dayNumber\":\"12\",\"title\":\"Jaipur\",\"desc\":\"Fort d’Amber, palais, bazars et façade du Hawa Mahal. Découvrez un savoir-faire local selon vos envies.\",\"night\":\"Nuit : Jaipur\"},{\"dayNumber\":\"13\",\"title\":\"Jaipur  Agra\",\"desc\":\"Route vers Agra. Une visite de Fatehpur Sikri peut être intégrée selon le rythme choisi.\",\"night\":\"Nuit : Agra\"},{\"dayNumber\":\"14\",\"title\":\"Le Taj Mahal  Delhi\",\"desc\":\"Découvrez le Taj Mahal, hors vendredi, puis retour vers Delhi. Dernière soirée dans la capitale.\",\"night\":\"Nuit : Delhi\"},{\"dayNumber\":\"15\",\"title\":\"Départ de Delhi\",\"desc\":\"Transfert vers l’aéroport en fonction de vos horaires.\",\"night\":\"Fin du voyage\"}]}",
      "created_at": "2026-10-16T07:07:39.000Z",
      "updated_at": "2026-10-16T07:07:52.000Z"
    },
    {
      "id": 444,
      "setting_key": "circuit_rajasthan_theme_advice",
      "setting_value": "{}",
      "created_at": "2026-10-16T10:34:08.000Z",
      "updated_at": "2026-10-16T10:35:05.000Z"
    },
    {
      "id": 447,
      "setting_key": "circuit_rajasthan_theme_programme",
      "setting_value": "{}",
      "created_at": "2026-10-16T10:41:33.000Z",
      "updated_at": "2026-10-16T10:41:33.000Z"
    },
    {
      "id": 449,
      "setting_key": "circuit_rajasthan_theme_organisation",
      "setting_value": "{}",
      "created_at": "2026-10-16T10:48:18.000Z",
      "updated_at": "2026-10-16T10:48:18.000Z"
    },
    {
      "id": 454,
      "setting_key": "circuit_rajasthan_theme_cta",
      "setting_value": "{}",
      "created_at": "2026-10-16T11:38:38.000Z",
      "updated_at": "2026-10-16T11:38:38.000Z"
    },
    {
      "id": 455,
      "setting_key": "circuit_rajasthan_theme_why_indeora",
      "setting_value": "{}",
      "created_at": "2026-10-16T11:46:40.000Z",
      "updated_at": "2026-10-16T11:46:40.000Z"
    },
    {
      "id": 456,
      "setting_key": "circuit_rajasthan_rural_hero",
      "setting_value": "{\"eyebrow\":\"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE\",\"title\":\"Le Rajasthan, à hauteur de village\",\"desc\":\"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.\",\"image\":\"/jaipur-opt-1600.webp\",\"imageAlt\":\"Le Rajasthan, à hauteur de village\"}",
      "created_at": "2026-10-16T12:06:54.000Z",
      "updated_at": "2026-11-07T09:04:48.000Z"
    },
    {
      "id": 458,
      "setting_key": "circuit_rajasthan_rural_facts",
      "setting_value": "{\"dureeLabel\":\"RYTHME\",\"dureeValue\":\"18 jours suggérés\",\"faconLabel\":\"PARCOURS\",\"faconValue\":\"Delhi · Mandawa · Raisar · Phalodi · Bishnoi · Ranakpur · Udaipur · Bundi · Ranthambore · Jaipur · Agra\",\"equipeLabel\":\"FORMULE\",\"equipeValue\":\"Sur mesure · devis personnalisé\"}",
      "created_at": "2026-10-17T05:30:37.000Z",
      "updated_at": "2026-10-22T06:53:40.000Z"
    },
    {
      "id": 463,
      "setting_key": "page_inde_du_sud_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Destinations\",\"breadcrumbText\":\"Inde du Sud\",\"image\":\"/kerala-opt-1600.webp\",\"imageAlt\":\"L’Inde des eaux et des temples.\",\"eyebrow\":\"DESTINATION · Tamil Nadu · Kerala · Karnataka\",\"title\":\"L’Inde des eaux et des temples.\",\"desc\":\"Au Sud, les cultures et les paysages changent d’une étape à l’autre. Temples vivants, maisons de caractère, collines et backwaters invitent à varier les découvertes.\"}",
      "created_at": "2026-10-17T06:32:37.000Z",
      "updated_at": "2026-11-06T08:41:25.000Z"
    },
    {
      "id": 468,
      "setting_key": "page_inde_du_sud_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-17T06:40:55.000Z",
      "updated_at": "2026-10-17T06:41:02.000Z"
    },
    {
      "id": 471,
      "setting_key": "page_inde_du_sud_region",
      "setting_value": "{\"title\":\"Plusieurs cultures, une péninsule à explorer.\",\"image\":\"\",\"imageAlt\":\"\",\"caption\":\"\",\"desc1\":\"L’Inde du Sud n’est pas un seul État ni une culture uniforme. Elle comprend notamment le Tamil Nadu, le Kerala, le Karnataka, l’Andhra Pradesh et le Telangana, ainsi que des territoires comme Puducherry. Nos deux idées de voyage se concentrent sur le Tamil Nadu, le Kerala et le Karnataka : trois ensembles qui se complètent, mais demandent de faire des choix.\",\"desc2\":\"On vient y découvrir des temples encore fréquentés, des villes marchandes, des paysages tropicaux et des traditions artistiques. Le voyage peut associer patrimoine et repos : une visite de temple, un marché de fleurs, une promenade dans les collines, puis quelques jours au bord des eaux. Cette diversité convient à ceux qui veulent comprendre la vie quotidienne autant que voir de grands monuments.\"}",
      "created_at": "2026-10-17T06:41:24.000Z",
      "updated_at": "2026-11-06T08:42:31.000Z"
    },
    {
      "id": 474,
      "setting_key": "page_inde_du_sud_geographie",
      "setting_value": "{\"title\":\"Situer le Tamil Nadu, le Kerala et le Karnataka.\",\"image\":\"/south-reference-opt-942.webp\",\"imageAlt\":\"Canaux et végétation tropicale dans les backwaters du Kerala.\",\"caption\":\"Canaux et végétation tropicale dans les backwaters du Kerala.\",\"desc1\":\"Le Tamil Nadu couvre environ 130 058 km² et a pour capitale Chennai. Il est voisin de l’Andhra Pradesh, du Karnataka et du Kerala. Son littoral s’ouvre sur le golfe du Bengale ; plusieurs enclaves du territoire de Puducherry se trouvent le long de cette côte. Plaines agricoles, villes de temples et reliefs des Ghats occidentaux composent des paysages contrastés.\",\"desc2\":\"Le Kerala, dont la capitale est Thiruvananthapuram, couvre environ 38 863 km². Il s’étire entre la mer d’Arabie et les Ghats occidentaux, à côté du Karnataka et du Tamil Nadu ; l’enclave de Mahé appartient à Puducherry. Les backwaters sont un réseau de lacs, lagunes et canaux, et non une rivière unique. Les collines intérieures offrent une ambiance différente de celle du littoral.\",\"desc3\":\"Le Karnataka s’étend sur environ 191 791 km², avec Bengaluru pour capitale. Il touche le Maharashtra, Goa, le Telangana, l’Andhra Pradesh, le Tamil Nadu et le Kerala. Son territoire relie le plateau du Deccan aux Ghats occidentaux et à la mer d’Arabie. Goa peut prolonger un itinéraire, mais c’est un autre État. Les distances entre Chennai, Kochi, Mysuru et Hampi demandent un parcours réaliste.\"}",
      "created_at": "2026-10-17T06:42:17.000Z",
      "updated_at": "2026-10-17T07:32:55.000Z"
    },
    {
      "id": 478,
      "setting_key": "page_inde_du_sud_reperes",
      "setting_value": "{\"title\":\"Pour approfondir votre découverte.\",\"desc\":\"Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours.\",\"links\":[{\"label\":\"Tamil Nadu : géographie\",\"url\":\"https://www.tamilnadutourism.tn.gov.in/plan-your-trip/tamil-nadu-at-a-glance\",\"external\":true},{\"label\":\"Kerala : repères géographiques\",\"url\":\"https://keralahouse.kerala.gov.in/about-the-state-of-kerala\",\"external\":true},{\"label\":\"Karnataka : territoire\",\"url\":\"https://kla.kar.nic.in/council/karnataka.htm\",\"external\":true},{\"label\":\"Tamil Nadu : patrimoine\",\"url\":\"https://www.incredibleindia.gov.in/en/tamil-nadu\",\"external\":true},{\"label\":\"Kerala : découvertes\",\"url\":\"https://www.incredibleindia.gov.in/en/kerala\",\"external\":true},{\"label\":\"Karnataka : découvertes\",\"url\":\"https://www.incredibleindia.gov.in/en/karnataka\",\"external\":true},{\"label\":\"Quand partir en Inde ?\",\"url\":\"/quand-partir-inde\",\"external\":false},{\"label\":\"Conseils pratiques pour votre voyage\",\"url\":\"/conseils-pratiques\",\"external\":false}]}",
      "created_at": "2026-10-17T07:19:29.000Z",
      "updated_at": "2026-10-17T08:12:17.000Z"
    },
    {
      "id": 480,
      "setting_key": "page_inde_du_sud_histoire",
      "setting_value": "{\"title\":\"Des royaumes, des ports et des échanges.\",\"image\":\"/destination-hampi-1200.webp\",\"imageAlt\":\"Le patrimoine de Vijayanagara à Hampi, au Karnataka.\",\"caption\":\"Le patrimoine de Vijayanagara à Hampi, au Karnataka.\",\"creditText\":\"Photo : Apadegal · CC BY-SA 3.0 · recadrage à l’affichage\",\"creditLink\":\"https://commons.wikimedia.org/wiki/File:Hampi_chariot.jpg\",\"desc1\":\"Les anciens royaumes tamouls, notamment les Chera, Chola et Pandya, ont développé commerce, littérature et traditions religieuses. Les Pallava ont laissé à Mamallapuram des monuments sculptés ; les Chola ont édifié de grands temples, dont celui de Brihadishvara à Thanjavur. Ces lieux ne sont pas seulement des vestiges : plusieurs restent au cœur de pratiques vivantes.\",\"desc2\":\"Au Karnataka, les Chalukya et les Hoysala ont marqué l’architecture de temples. Plus tard, Vijayanagara développe une capitale dont Hampi conserve des vestiges spectaculaires. Mysuru raconte une autre histoire, liée à la dynastie Wodeyar et aux transformations politiques du sud du Deccan. Ces périodes expliquent pourquoi les monuments changent autant d’une région à l’autre.\",\"desc3\":\"Sur la côte du Kerala, le commerce des épices a relié depuis longtemps l’Inde à des partenaires de l’océan Indien. Les présences juive, chrétienne et musulmane, puis les puissances européennes, ont laissé des traces dans les ports et les quartiers de Kochi. Puducherry porte un héritage français, au sein d’une ville profondément tamoule. Le voyage gagne à croiser ces histoires plutôt qu’à considérer le Sud comme un simple paysage exotique.\"}",
      "created_at": "2026-10-17T08:02:18.000Z",
      "updated_at": "2026-10-17T08:02:18.000Z"
    },
    {
      "id": 481,
      "setting_key": "page_inde_du_sud_lieux",
      "setting_value": "{\"title\":\"Que voir, ville par ville ?\",\"image\":\"\",\"imageAlt\":\"\",\"caption\":\"\",\"city1_title\":\"Chennai et Mamallapuram : une première lecture du pays tamoul.\",\"city1_desc\":\"Chennai permet d’approcher les quartiers anciens, le temple Kapaleeshwarar et la vie culturelle de la capitale. À Mamallapuram, le temple du Rivage, les rathas et les reliefs sculptés illustrent l’art pallava. Les ateliers de sculpture rappellent que le travail de la pierre se poursuit. Une étape calme facilite un début de voyage plus doux après l’arrivée.\",\"city2_title\":\"Puducherry : deux héritages dans une même ville.\",\"city2_desc\":\"Les rues de l’ancien quartier français contrastent avec les marchés et les maisons du quartier tamoul. On peut parcourir le bord de mer, visiter des lieux liés à Sri Aurobindo et découvrir la cuisine locale. Auroville est une communauté distincte, située à proximité : ses modalités de visite se préparent. Il vaut mieux garder du temps pour marcher que réduire l’étape à quelques façades.\",\"city3_title\":\"Thanjavur, Darasuram et Kumbakonam : les temples chola.\",\"city3_desc\":\"Le temple Brihadishvara à Thanjavur aide à comprendre l’ampleur des constructions chola. Darasuram permet une lecture plus intime des sculptures. Kumbakonam et ses environs mêlent temples, rues commerçantes et artisanat ; Swamimalai est connu pour la fonte de bronzes à la cire perdue. Un guide donne des clés sur les images et les usages, sans demander de tout retenir.\",\"city4_title\":\"Chettinad et Madurai : maisons marchandes et ville de pèlerinage.\",\"city4_desc\":\"Le Chettinad conserve de grandes demeures liées aux familles commerçantes chettiars et une cuisine particulière. À Madurai, le temple Meenakshi structure la ville et la vie de ses quartiers. Les marchés, les fleurs et les repas du matin complètent la visite. Certains espaces religieux sont réservés ; les conditions d’accès et les règles de photographie se respectent.\",\"city5_title\":\"Kochi : un port, plusieurs mémoires.\",\"city5_desc\":\"Fort Kochi et Mattancherry permettent de relier commerce, architecture et traditions religieuses. Les filets de pêche, le palais de Mattancherry et le quartier de la synagogue constituent des repères. Une représentation de kathakali peut faire découvrir gestes, maquillage et récit, à condition de choisir un format expliqué. Les cafés et les petites galeries ajoutent une lecture contemporaine de la ville.\",\"city6_title\":\"Munnar, Thekkady et les backwaters : changer de rythme.\",\"city6_desc\":\"Munnar ouvre sur les plantations de thé et les reliefs. Thekkady permet d’approcher les épices et, selon les activités ouvertes, les milieux naturels de Periyar. Alappuzha et Kumarakom donnent accès aux backwaters : une petite embarcation ou une nuit sur un bateau proposent des expériences différentes. Marari convient à une pause côtière ; la mer et les courants déterminent les possibilités de baignade.\",\"city7_title\":\"Bengaluru, Mysuru, Coorg et Hampi : le Karnataka en plusieurs temps.\",\"city7_desc\":\"Bengaluru associe jardins, marchés et vie urbaine. Mysuru est connue pour son palais et le marché Devaraja ; Coorg pour ses paysages et ses plantations de café. Hampi révèle l’ancienne capitale de Vijayanagara, au milieu des rochers et des cultures. Belur et Halebidu peuvent compléter un parcours d’architecture. L’ensemble demande plusieurs étapes : une carte ne montre pas toujours le temps de route.\",\"city8_title\":\"\",\"city8_desc\":\"\"}",
      "created_at": "2026-10-17T08:04:49.000Z",
      "updated_at": "2026-10-17T08:04:49.000Z"
    },
    {
      "id": 482,
      "setting_key": "page_inde_du_sud_saveurs",
      "setting_value": "{\"title\":\"Goûter le Sud, sans le réduire au dosa.\",\"image\":\"/uploads/1793956072702-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png\",\"imageAlt\":\"Sadya végétarien du Kerala, servi sur une feuille de bananier.\",\"caption\":\"Sadya végétarien du Kerala, servi sur une feuille de bananier.\",\"creditText\":\"Photo : Joelgeorge181 · CC BY-SA 4.0 · format WebP\",\"creditLink\":\"https://commons.wikimedia.org/wiki/File:Kerala_sadhya.jpg\",\"desc1\":\"Les idlis, dosas, sambars et chutneys constituent de bons premiers repères, mais les recettes changent d’un État à l’autre. Au Tamil Nadu, découvrez un repas de riz et de légumes, le café filtre et les épices du Chettinad. Au Kerala, noix de coco, poissons et épices occupent une place importante ; les appams, le puttu ou une sadya végétarienne montrent d’autres textures et manières de servir.\",\"desc2\":\"Au Karnataka, les cuisines de Mysuru, de la côte et de Coorg diffèrent. Le bisi bele bath, les dosas et le Mysore pak peuvent ouvrir la découverte. Un marché ou un atelier de cuisine aide à comprendre les ingrédients. Un repas sur feuille de bananier est une expérience à expliquer, pas une obligation de manger à la main. Les choix végétariens sont nombreux ; les allergies se signalent à l’avance.\"}",
      "created_at": "2026-10-17T08:11:41.000Z",
      "updated_at": "2026-11-06T09:07:53.000Z"
    },
    {
      "id": 483,
      "setting_key": "page_inde_du_sud_vie_locale",
      "setting_value": "{\"title\":\"Observer, apprendre et rencontrer..\",\"image1\":\"/artisan-reference-opt-946.webp\",\"image1Alt\":\"L’impression au tampon : comprendre un savoir-faire par le geste.\",\"caption1\":\"L’impression au tampon : comprendre un savoir-faire par le geste.\",\"image2\":\"/holi-opt-1600.webp\",\"image2Alt\":\"Holi : un moment de fête, de couleurs et de rencontres.\",\"caption2\":\"Holi : un moment de fête, de couleurs et de rencontres.\",\"desc1\":\"Le bharatanatyam et la musique carnatique appartiennent à de riches traditions du pays tamoul ; le kathakali est associé au Kerala. Les bronziers, tisserands, sculpteurs et fabricants de carreaux transmettent aussi des savoir-faire. Un atelier doit laisser les artisans travailler et rémunérer correctement leur temps. Dans les villages des backwaters, la pêche, les déplacements et l’agriculture font partie d’une vie quotidienne réelle.\",\"desc2\":\"Le tamoul, le malayalam et le kannada sont trois langues différentes. Les usages religieux et les cuisines le sont également. Dans les temples, prévoyez une tenue couvrante, retirez vos chaussures lorsque c’est demandé et suivez les règles propres à chaque lieu. Pongal et Onam permettent d’approcher des traditions de récolte et de célébration, si les dates de votre séjour correspondent.\"}",
      "created_at": "2026-10-17T08:11:50.000Z",
      "updated_at": "2026-11-06T09:12:33.000Z"
    },
    {
      "id": 484,
      "setting_key": "page_inde_du_sud_preparer",
      "setting_value": "{\"title\":\"Quelle saison, quelle durée ?\",\"desc1\":\"Le Sud a plusieurs régimes de pluie. Le Kerala et la côte occidentale reçoivent une grande partie de la mousson du sud-ouest entre juin et septembre. Le Tamil Nadu peut connaître de fortes pluies pendant la mousson du nord-est, surtout en octobre et novembre. Décembre à mars est souvent adapté à de nombreux parcours, avec des nuances selon les côtes, les reliefs et les activités.\",\"desc2\":\"Pour environ douze jours, choisissez un fil conducteur : du Tamil Nadu au Kerala, ou un parcours au Karnataka. Pour combiner les trois États sans multiplier les longues journées, davantage de temps est préférable. Un séjour ayurvédique demande une organisation spécifique et ne se confond pas avec une simple pause de bien-être. Nous ajustons les étapes aux distances, à la chaleur et au temps que vous souhaitez consacrer aux rencontres.\"}",
      "created_at": "2026-10-17T08:12:08.000Z",
      "updated_at": "2026-10-17T08:12:08.000Z"
    },
    {
      "id": 488,
      "setting_key": "circuit_parfums_sud_hero",
      "setting_value": "{\"eyebrow\":\"TAMIL NADU & KERALA · NATURE & CULTURE\",\"title\":\"Les parfums\\ndu Sud.\",\"desc\":\"Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.\",\"image\":\"/south-reference-opt-942.webp\",\"imageAlt\":\"Paysages et patrimoine de l’Inde\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-11-07T09:03:16.000Z"
    },
    {
      "id": 489,
      "setting_key": "circuit_parfums_sud_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:40:57.000Z"
    },
    {
      "id": 490,
      "setting_key": "circuit_parfums_sud_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 491,
      "setting_key": "circuit_parfums_sud_theme_postage",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:42:05.000Z"
    },
    {
      "id": 492,
      "setting_key": "circuit_parfums_sud_facts",
      "setting_value": "{\"dureeLabel\":\"DURÉE SUGGÉRÉE\",\"dureeValue\":\"12 jours / 11 nuits\",\"faconLabel\":\"LA FAÇON DE VOYAGER\",\"faconValue\":\"Privé · Sur mesure\",\"equipeLabel\":\"VOTRE ÉQUIPE\",\"equipeValue\":\"Accompagnement francophone\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 493,
      "setting_key": "circuit_parfums_sud_theme_facts",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:43:55.000Z"
    },
    {
      "id": 494,
      "setting_key": "circuit_parfums_sud_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 495,
      "setting_key": "circuit_parfums_sud_theme_chapters",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:45:17.000Z"
    },
    {
      "id": 496,
      "setting_key": "circuit_parfums_sud_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne son caractère au parcours.\",\"item1Number\":\"01\",\"item1Text\":\"Les temples et les rues du Tamil Nadu\",\"item2Number\":\"02\",\"item2Text\":\"Les maisons du Chettinad\",\"item3Number\":\"03\",\"item3Text\":\"Les collines de Thekkady et les backwaters\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 497,
      "setting_key": "circuit_parfums_sud_theme_highlights",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:47:04.000Z"
    },
    {
      "id": 498,
      "setting_key": "circuit_parfums_sud_fil_voyage",
      "setting_value": "{\"title\":\"Le fil du voyage.\",\"route\":\"Mahabalipuram · Pondichéry · Swamimalai · Chettinad · Madurai · Thekkady · Houseboat · Kochi\",\"desc\":\"Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation.\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 499,
      "setting_key": "circuit_parfums_sud_theme_fil_voyage",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:48:22.000Z"
    },
    {
      "id": 500,
      "setting_key": "circuit_parfums_sud_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Le pays tamoul et les backwaters\",\"desc1\":\"Prévoir des tenues adaptées aux lieux de culte et laisser de la place à la chaleur, aux marchés et aux pauses. La navigation est organisée selon les prestations retenues.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 501,
      "setting_key": "circuit_parfums_sud_theme_rythme",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:49:51.000Z"
    },
    {
      "id": 502,
      "setting_key": "circuit_parfums_sud_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link2Text\":\"Comprendre l’accompagnement\",\"link3Text\":\"Préparer le départ\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 503,
      "setting_key": "circuit_parfums_sud_theme_reading_advice",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 504,
      "setting_key": "circuit_parfums_sud_programme",
      "setting_value": "{\"eyebrow\":\"VOTRE VOYAGE, JOUR APRÈS JOUR\",\"title\":\"Le programme, jour par jour.\",\"ctaText\":\"PERSONNALISER CE PARCOURS\",\"ctaLink\":\"/creer-mon-voyage\",\"days\":[{\"dayNumber\":\"01\",\"title\":\"Chennai  Mahabalipuram\",\"desc\":\"Accueil puis route vers Mahabalipuram. Installation et découverte du littoral selon votre arrivée.\",\"night\":\"Nuit : Mahabalipuram\"},{\"dayNumber\":\"02\",\"title\":\"Mahabalipuram  Pondichéry\",\"desc\":\"Découvrez les monuments sculptés puis rejoignez Pondichéry pour une première promenade.\",\"night\":\"Nuit : Pondichéry\"},{\"dayNumber\":\"03\",\"title\":\"Pondichéry & Auroville\",\"desc\":\"Promenade dans les quartiers de la ville. Une découverte d’Auroville peut être organisée selon les modalités de visite.\",\"night\":\"Nuit : Pondichéry\"},{\"dayNumber\":\"04\",\"title\":\"Pondichéry  Swamimalai\",\"desc\":\"Rejoignez la région de Kumbakonam. Découvrez Darasuram et un atelier selon les disponibilités.\",\"night\":\"Nuit : Swamimalai\"},{\"dayNumber\":\"05\",\"title\":\"Tanjore  Chettinad\",\"desc\":\"Visite à Tanjore, puis route vers le Chettinad et ses maisons de caractère.\",\"night\":\"Nuit : Chettinad\"},{\"dayNumber\":\"06\",\"title\":\"Chettinad  Madurai\",\"desc\":\"Prenez le temps d’une découverte locale avant de rejoindre Madurai.\",\"night\":\"Nuit : Madurai\"},{\"dayNumber\":\"07\",\"title\":\"Madurai  Thekkady\",\"desc\":\"Découvrez Madurai selon les conditions d’accès, puis traversez les paysages des Ghâts occidentaux.\",\"night\":\"Nuit : Thekkady\"},{\"dayNumber\":\"08\",\"title\":\"Thekkady\",\"desc\":\"Une journée pour une promenade, une découverte des épices ou une activité à choisir ensemble.\",\"night\":\"Nuit : Thekkady\"},{\"dayNumber\":\"09\",\"title\":\"Thekkady  Backwaters\",\"desc\":\"Descente vers les backwaters. Installation sur un houseboat privé, avec navigation selon les conditions locales.\",\"night\":\"Nuit : Houseboat\"},{\"dayNumber\":\"10\",\"title\":\"Backwaters  Kochi\",\"desc\":\"Débarquement et route vers Kochi. Première promenade dans les quartiers historiques.\",\"night\":\"Nuit : Kochi\"},{\"dayNumber\":\"11\",\"title\":\"Kochi\",\"desc\":\"Découvrez les héritages de la ville, ses rues et ses ateliers. Gardez du temps pour une pause au bord de l’eau.\",\"night\":\"Nuit : Kochi\"},{\"dayNumber\":\"12\",\"title\":\"Départ de Kochi\",\"desc\":\"Transfert à l’aéroport selon votre vol.\",\"night\":\"Fin du voyage\"}]}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 505,
      "setting_key": "circuit_parfums_sud_theme_programme",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:53:36.000Z"
    },
    {
      "id": 506,
      "setting_key": "circuit_parfums_sud_organisation",
      "setting_value": "{\"title\":\"Hébergements, visites et organisation.\",\"desc1\":\"Hôtels de caractère, véhicule privé, guides et activités : nous composons la formule selon vos goûts et votre budget. Les repas, les entrées et les prestations incluses seront détaillés dans le devis.\",\"desc2\":\"Les journées peuvent être allégées, prolongées ou réorganisées. Nous tenons compte des contraintes de visite et des temps de trajet avant de finaliser le parcours.\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 507,
      "setting_key": "circuit_parfums_sud_theme_organisation",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:54:24.000Z"
    },
    {
      "id": 508,
      "setting_key": "circuit_parfums_sud_logistics",
      "setting_value": "{\"card1Eyebrow\":\"HÉBERGEMENTS\",\"card1Title\":\"Des adresses à votre image.\",\"card1Desc\":\"Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.\",\"card2Eyebrow\":\"ACCOMPAGNEMENT\",\"card2Title\":\"La bonne présence.\",\"card2Desc\":\"Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.\",\"card3Eyebrow\":\"BUDGET & PRESTATIONS\",\"card3Title\":\"Une proposition détaillée.\",\"card3Desc\":\"Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation.\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 509,
      "setting_key": "circuit_parfums_sud_theme_logistics",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#30332f\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"gap\":\"27px\",\"width\":\"100%\"},\"card\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\"},\"eyebrow\":{\"color\":\"#ecc68d\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 14px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff7e8\",\"backgroundColor\":\"\",\"fontSize\":\"27px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.25\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4ebe5\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.8\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-11-06T06:54:16.000Z"
    },
    {
      "id": 510,
      "setting_key": "circuit_parfums_sud_faq",
      "setting_value": "{\"eyebrow\":\"AVANT DE CHOISIR\",\"title\":\"Questions pour préparer ce voyage.\",\"bottomLinkText\":\"Toutes les questions fréquentes →\",\"bottomLinkUrl\":\"/faq\",\"items\":[{\"question\":\"Peut-on modifier les étapes et la durée ?\",\"answer\":\"Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.\"},{\"question\":\"Comment choisir nos hébergements ?\",\"answer\":\"Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.\"},{\"question\":\"Comment connaître le prix et les prestations ?\",\"answer\":\"Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.\"}]}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 511,
      "setting_key": "circuit_parfums_sud_theme_faq",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"eyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.6px\",\"lineHeight\":\"1.75\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"40px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"18px 0\",\"border\":\"0px\",\"borderBottom\":\"1px solid #d8d5c9\",\"borderRadius\":\"0px\"},\"question\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"answer\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"18px 0 0\",\"padding\":\"0px\"},\"linkWrap\":{\"backgroundColor\":\"transparent\",\"margin\":\"25px 0 0\",\"padding\":\"0px\",\"textAlign\":\"left\"},\"bottomLink\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-11-06T07:16:40.000Z"
    },
    {
      "id": 512,
      "setting_key": "circuit_parfums_sud_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Karnataka, terres de royaumes\",\"desc\":\"Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.\",\"image\":\"/artisan-reference-opt-946.webp\",\"link\":\"/karnataka\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Kerala, prendre soin autrement\",\"desc\":\"Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.\",\"image\":\"/kerala-original-opt-770.webp\",\"link\":\"/kerala-bien-etre\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"image\":\"/jaipur-opt-960.webp\",\"link\":\"/rajasthan\",\"linkText\":\"Découvrir le parcours →\"}]}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-11-06T07:17:44.000Z"
    },
    {
      "id": 513,
      "setting_key": "circuit_parfums_sud_theme_related_journeys",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#fbfaf7\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0 0 30px\",\"padding\":\"0px\",\"gap\":\"20px\"},\"headerEyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.6px\",\"lineHeight\":\"1.75\",\"margin\":\"0px\",\"padding\":\"0px\"},\"headerTitle\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"40px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0px\",\"padding\":\"0px\"},\"headerLink\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"grid\":{\"gap\":\"28px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"card\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\"},\"image\":{\"width\":\"100%\",\"height\":\"240px\",\"objectFit\":\"cover\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"cardContent\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"22px 0 28px\"},\"cardEyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.3px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"cardTitle\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"29px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"15px 0\",\"padding\":\"0px\"},\"cardDesc\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.8\",\"margin\":\"0 0 12px\",\"padding\":\"0px\"},\"cardLink\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-11-06T07:13:30.000Z"
    },
    {
      "id": 514,
      "setting_key": "circuit_parfums_sud_cta",
      "setting_value": "{\"eyebrow\":\"IMAGINONS LA SUITE ENSEMBLE\",\"title\":\"Ce voyage peut devenir le vôtre.\",\"desc\":\"Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.\",\"buttonText\":\"PARLONS DE VOTRE VOYAGE\",\"buttonLink\":\"/creer-mon-voyage\"}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 515,
      "setting_key": "circuit_parfums_sud_theme_cta",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"70px 7% 80px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"textAlign\":\"center\"},\"eyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"center\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#292d2b\",\"backgroundColor\":\"\",\"fontSize\":\"48px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"center\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 auto 30px\",\"padding\":\"0px\"},\"button\":{\"color\":\"#ffffff\",\"backgroundColor\":\"#c09b65\",\"fontSize\":\"13px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"letterSpacing\":\"0.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0 auto\",\"padding\":\"14px 34px\",\"border\":\"0px\",\"borderRadius\":\"0px\"}}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-11-06T07:12:20.000Z"
    },
    {
      "id": 516,
      "setting_key": "circuit_parfums_sud_why_indeora",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleHighlight\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"features\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"illustrationClass\":\"why-illustration-1\",\"icon\":\"/why-icon-local.svg\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"illustrationClass\":\"why-illustration-2\",\"icon\":\"/why-icon-tailored.svg\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"illustrationClass\":\"why-illustration-3\",\"icon\":\"/why-icon-guides.svg\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"illustrationClass\":\"why-illustration-4\",\"icon\":\"/why-icon-assistance.svg\"}]}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 517,
      "setting_key": "circuit_parfums_sud_theme_why_indeora",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:27:49.000Z",
      "updated_at": "2026-10-17T08:27:49.000Z"
    },
    {
      "id": 535,
      "setting_key": "circuit_parfums_sud_theme_advice",
      "setting_value": "{}",
      "created_at": "2026-10-17T08:51:35.000Z",
      "updated_at": "2026-10-17T08:51:35.000Z"
    },
    {
      "id": 545,
      "setting_key": "circuit_karnataka_hero",
      "setting_value": "{\"eyebrow\":\"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE\",\"title\":\"Le Karnataka,\\nterres de royaumes\",\"desc\":\"Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.\",\"image\":\"/hero-reference-opt-1600.webp\",\"imageAlt\":\"Paysages et patrimoine de l’Inde\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-11-07T09:06:23.000Z"
    },
    {
      "id": 546,
      "setting_key": "circuit_karnataka_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 547,
      "setting_key": "circuit_karnataka_facts",
      "setting_value": "{\"dureeLabel\":\"RYTHME\",\"dureeValue\":\"Durée à ajuster\",\"faconLabel\":\"PARCOURS\",\"faconValue\":\"Bengaluru · Mysore · Coorg · Hampi · Goa\",\"equipeLabel\":\"FORMULE\",\"equipeValue\":\"Sur mesure · devis personnalisé\",\"item1Label\":\"RYTHME\",\"item1Value\":\"Durée à ajuster\",\"item2Label\":\"PARCOURS\",\"item2Value\":\"Bengaluru · Mysore · Coorg · Hampi · Goa\",\"item3Label\":\"FORMULE\",\"item3Value\":\"Sur mesure · devis personnalisé\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T10:05:32.000Z"
    },
    {
      "id": 548,
      "setting_key": "circuit_karnataka_chapters",
      "setting_value": "{\"link1Text\":\"L’essentiel\",\"link1Url\":\"#moments\",\"link2Text\":\"Le parcours détaillé\",\"link2Url\":\"#programme\",\"link3Text\":\"Votre confort\",\"link3Url\":\"#organisation\",\"link4Text\":\"D’autres idées de voyage\",\"link4Url\":\"#autres-voyages\",\"link5Text\":\"Personnaliser ce voyage\",\"link5Url\":\"/creer-mon-voyage?envie=karnataka\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 549,
      "setting_key": "circuit_karnataka_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne \\nson caractère au parcours.\",\"highlight1Num\":\"01\",\"highlight1Title\":\"Les marchés et le patrimoine de Mysore\",\"highlight2Num\":\"02\",\"highlight2Title\":\"Les caféiers de Coorg\",\"highlight3Num\":\"03\",\"highlight3Title\":\"Les paysages de granit de Hampi\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T10:13:47.000Z"
    },
    {
      "id": 550,
      "setting_key": "circuit_karnataka_fil_voyage",
      "setting_value": "{\"title\":\"L’esprit du voyage.\",\"desc1\":\"Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\",\"desc2\":\"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 551,
      "setting_key": "circuit_karnataka_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Des royaumes aux rivages\",\"desc1\":\"Mysore, Coorg et Hampi méritent du temps. Nous discutons des longues liaisons pour éviter de réduire le voyage à une succession de routes ; une étape intermédiaire peut être proposée.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 552,
      "setting_key": "circuit_karnataka_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link1Url\":\"/quand-partir-inde\",\"link2Text\":\"Comprendre l’accompagnement\",\"link2Url\":\"/voyage-chauffeur\",\"link3Text\":\"Préparer le départ\",\"link3Url\":\"/conseils-pratiques\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 553,
      "setting_key": "circuit_karnataka_programme",
      "setting_value": "{\"eyebrow\":\"LES GRANDES ÉTAPES\",\"title\":\"Un fil conducteur. Votre liberté.\",\"description\":\"Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.\",\"ctaText\":\"\",\"ctaLink\":\"\",\"days\":[{\"dayNumber\":\"01\",\"title\":\"Bengaluru & Mysore\",\"desc\":\"Commencer à Bengaluru et rejoindre Mysore, ses marchés et son patrimoine royal.\"},{\"dayNumber\":\"02\",\"title\":\"Les collines de Coorg\",\"desc\":\"Prévoir une halte dans les plantations et adapter les promenades au climat et à vos envies.\"},{\"dayNumber\":\"03\",\"title\":\"Hampi\",\"desc\":\"Consacrer du temps aux vestiges et aux paysages de l’ancienne capitale. Les distances depuis Coorg demandent une étape de liaison ou un programme allongé.\"},{\"dayNumber\":\"04\",\"title\":\"Vers Goa\",\"desc\":\"Rejoindre Goa pour le départ ou quelques jours au bord de la mer. Nous précisons le transport et les temps de route avant validation.\"}]}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T10:17:50.000Z"
    },
    {
      "id": 554,
      "setting_key": "circuit_karnataka_organisation",
      "setting_value": "{\"title\":\"Ce que nous choisissons ensemble.\",\"desc1\":\"Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.\",\"desc2\":\"Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite.\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 555,
      "setting_key": "circuit_karnataka_logistics",
      "setting_value": "{\"card1Eyebrow\":\"HÉBERGEMENTS\",\"card1Title\":\"Des adresses à votre image.\",\"card1Desc\":\"Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.\",\"card2Eyebrow\":\"ACCOMPAGNEMENT\",\"card2Title\":\"La bonne présence.\",\"card2Desc\":\"Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.\",\"card3Eyebrow\":\"BUDGET & PRESTATIONS\",\"card3Title\":\"Une proposition détaillée.\",\"card3Desc\":\"Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation.\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 556,
      "setting_key": "circuit_karnataka_faq",
      "setting_value": "{\"eyebrow\":\"AVANT DE CHOISIR\",\"title\":\"Questions pour préparer ce voyage.\",\"bottomLinkText\":\"Toutes les questions fréquentes →\",\"bottomLinkUrl\":\"/faq\",\"items\":[{\"question\":\"Peut-on modifier les étapes et la durée ?\",\"answer\":\"Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.\"},{\"question\":\"Comment choisir nos hébergements ?\",\"answer\":\"Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.\"},{\"question\":\"Comment connaître le prix et les prestations ?\",\"answer\":\"Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.\"}]}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 557,
      "setting_key": "circuit_karnataka_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Karnataka, terres de royaumes\",\"desc\":\"Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.\",\"image\":\"/artisan-reference-opt-946.webp\",\"link\":\"/karnataka\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Kerala, prendre soin autrement\",\"desc\":\"Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.\",\"image\":\"/kerala-original-opt-770.webp\",\"link\":\"/kerala-bien-etre\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"image\":\"/jaipur-opt-960.webp\",\"link\":\"/rajasthan\",\"linkText\":\"Découvrir le parcours →\"}]}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-11-07T09:06:58.000Z"
    },
    {
      "id": 558,
      "setting_key": "circuit_karnataka_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Le%20Karnataka,%20terres%20de%20royaumes\"}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 559,
      "setting_key": "circuit_karnataka_why_indeora",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager avec Indeora ?\",\"titleHighlight\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"features\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"illustrationClass\":\"why-illustration-1\",\"icon\":\"/why-icon-local.svg\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"illustrationClass\":\"why-illustration-2\",\"icon\":\"/why-icon-tailored.svg\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"illustrationClass\":\"why-illustration-3\",\"icon\":\"/why-icon-guides.svg\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"illustrationClass\":\"why-illustration-4\",\"icon\":\"/why-icon-assistance.svg\"}]}",
      "created_at": "2026-10-17T09:21:09.000Z",
      "updated_at": "2026-10-17T09:21:09.000Z"
    },
    {
      "id": 560,
      "setting_key": "circuit_karnataka_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:25:59.000Z",
      "updated_at": "2026-10-17T09:26:08.000Z"
    },
    {
      "id": 562,
      "setting_key": "circuit_karnataka_theme_postage",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:27:20.000Z",
      "updated_at": "2026-10-17T10:00:14.000Z"
    },
    {
      "id": 563,
      "setting_key": "circuit_karnataka_theme_facts",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:28:35.000Z",
      "updated_at": "2026-10-17T10:02:02.000Z"
    },
    {
      "id": 564,
      "setting_key": "circuit_karnataka_theme_chapters",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:29:45.000Z",
      "updated_at": "2026-10-17T10:12:57.000Z"
    },
    {
      "id": 565,
      "setting_key": "circuit_karnataka_theme_highlights",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:31:12.000Z",
      "updated_at": "2026-10-17T10:12:57.000Z"
    },
    {
      "id": 566,
      "setting_key": "circuit_karnataka_theme_fil_voyage",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:32:31.000Z",
      "updated_at": "2026-10-17T10:12:57.000Z"
    },
    {
      "id": 567,
      "setting_key": "circuit_karnataka_theme_rythme",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:33:56.000Z",
      "updated_at": "2026-10-17T10:12:57.000Z"
    },
    {
      "id": 568,
      "setting_key": "circuit_karnataka_theme_advice",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:35:00.000Z",
      "updated_at": "2026-10-17T10:12:58.000Z"
    },
    {
      "id": 569,
      "setting_key": "circuit_karnataka_theme_programme",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:35:59.000Z",
      "updated_at": "2026-10-17T10:12:58.000Z"
    },
    {
      "id": 570,
      "setting_key": "circuit_karnataka_theme_organisation",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:37:25.000Z",
      "updated_at": "2026-10-17T10:12:58.000Z"
    },
    {
      "id": 571,
      "setting_key": "circuit_karnataka_theme_logistics",
      "setting_value": "{}",
      "created_at": "2026-10-17T09:38:16.000Z",
      "updated_at": "2026-10-17T10:12:58.000Z"
    },
    {
      "id": 576,
      "setting_key": "page_himalaya_ladakh_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Destinations\",\"breadcrumbText\":\"Himalaya & Ladakh\",\"image\":\"/ladakh-opt-1600.webp\",\"imageAlt\":\"L’horizon prend de la hauteur.\",\"eyebrow\":\"DESTINATION · Ladakh · Himalaya\",\"title\":\"L’horizon\\nprend de la hauteur.\",\"desc\":\"Grands espaces et monastères invitent à ralentir. Un voyage d’altitude demande du temps, une préparation individuelle et un programme adapté aux conditions.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-11-06T11:07:00.000Z"
    },
    {
      "id": 577,
      "setting_key": "page_himalaya_ladakh_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-10-17T10:40:46.000Z"
    },
    {
      "id": 578,
      "setting_key": "page_himalaya_ladakh_nav",
      "setting_value": "[{\"label\":\"La région\",\"url\":\"#comprendre\"},{\"label\":\"Géographie\",\"url\":\"#geographie\"},{\"label\":\"Histoire\",\"url\":\"#histoire\"},{\"label\":\"Lieux à visiter\",\"url\":\"#lieux\"},{\"label\":\"Saveurs\",\"url\":\"#saveurs\"},{\"label\":\"Vie locale\",\"url\":\"#vie-locale\"},{\"label\":\"Préparer le voyage\",\"url\":\"#preparer\"},{\"label\":\"Idées de voyage\",\"url\":\"#idees-voyage\"}]",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-10-17T10:40:46.000Z"
    },
    {
      "id": 579,
      "setting_key": "page_himalaya_ladakh_region",
      "setting_value": "{\"title\":\"Le Ladakh, une autre manière d’habiter la montagne.\",\"image\":\"/ladakh-opt-1600.webp\",\"imageAlt\":\"Le monastère de Thiksey et les montagnes du Ladakh.\",\"caption\":\"Le monastère de Thiksey et les montagnes du Ladakh.\",\"desc1\":\"Le Ladakh est un territoire de haute altitude du nord de l’Inde. Des vallées cultivées, des montagnes minérales et des monastères composent un paysage qui surprend souvent après les villes du pays. L’eau, les saisons et les distances y déterminent fortement la vie quotidienne. Ce voyage convient aux amateurs de grands espaces, d’histoire et de rencontres, prêts à avancer lentement.\",\"desc2\":\"L’Himalaya est une vaste chaîne qui traverse plusieurs pays ; le Ladakh n’en représente qu’une partie. Dans nos propositions, une arrivée par la route peut aussi faire découvrir le Punjab et l’Himachal Pradesh avant Leh. Amritsar n’est pas au Ladakh, et Manali se trouve dans l’Himachal Pradesh. Comprendre ces différences aide à choisir entre une traversée et un séjour centré sur les vallées ladakhies.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-11-06T11:07:18.000Z"
    },
    {
      "id": 580,
      "setting_key": "page_himalaya_ladakh_geographie",
      "setting_value": "{\"title\":\"Situer les vallées, l’Indus et les hauts plateaux.\",\"image\":\"/destination-nubra-1200.webp\",\"imageAlt\":\"La vallée de Nubra : reliefs minéraux et terres habitées.\",\"caption\":\"La vallée de Nubra : reliefs minéraux et terres habitées.\",\"creditText\":\"Photo : Shri 4545 · CC BY-SA 4.0 · recadrage à l’affichage\",\"creditLink\":\"https://commons.wikimedia.org/wiki/File:Nubra_Valley_Landscape.jpg\",\"desc1\":\"L’administration du Ladakh indique une superficie d’environ 59 146 km² pour le territoire qu’elle administre. Le Ladakh est un territoire de l’Union depuis le 31 octobre 2019, séparé de l’ancien État du Jammu-et-Cachemire. Il est voisin de l’Himachal Pradesh au sud et du Jammu-et-Cachemire à l’ouest ; ses zones frontalières au nord et à l’est sont sensibles et certaines limites sont disputées.\",\"desc2\":\"Les reliefs associent Himalaya, chaîne du Ladakh et Karakoram. L’Indus traverse le territoire et nourrit des vallées où se concentrent villages et cultures. La faible pluviométrie explique l’aspect de désert d’altitude. Les torrents issus de la fonte des neiges et les systèmes d’irrigation rendent possibles champs, vergers et jardins dans les endroits habités.\",\"desc3\":\"Leh se situe autour de 3 500 mètres d’altitude. La vallée de Nubra, les hauts plateaux du Changthang et le Zanskar ont chacun leurs caractéristiques. Un col élevé n’est pas une attraction à collectionner : son franchissement doit être cohérent avec l’acclimatation, les conditions et le programme. Les kilomètres donnent une idée incomplète des temps de déplacement.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-11-06T11:08:20.000Z"
    },
    {
      "id": 581,
      "setting_key": "page_himalaya_ladakh_histoire",
      "setting_value": "{\"title\":\"Un carrefour entre vallées et routes caravanières.\",\"image\":\"\",\"imageAlt\":\"\",\"caption\":\"\",\"creditText\":\"\",\"creditLink\":\"\",\"desc1\":\"L’histoire du Ladakh s’est construite dans les échanges entre le Tibet, le Cachemire, l’Asie centrale et les régions du nord de l’Inde. Marchands, voyageurs et populations des vallées ont fait circuler marchandises, langues et pratiques religieuses. Les influences tibétaines ont profondément marqué les arts et les traditions bouddhiques, sans effacer les autres héritages locaux.\",\"desc2\":\"Les dynasties royales, notamment les Namgyal, ont développé palais et monastères. Le palais de Leh rappelle le rôle politique de la ville ; les grands ensembles monastiques montrent l’importance des communautés religieuses. Au XIXe siècle, la région est intégrée au royaume dogra du Jammu-et-Cachemire. L’ouverture au tourisme international en 1974 constitue ensuite une étape importante des transformations contemporaines.\",\"desc3\":\"Le Ladakh n’est pas exclusivement bouddhiste. Il accueille aussi d’importantes communautés musulmanes et d’autres traditions, particulièrement dans l’ouest. Leh, Kargil et les villages n’ont pas tous la même histoire ni la même vie culturelle. Une découverte attentive laisse une place à cette diversité et aux enjeux actuels : eau, agriculture, travail saisonnier et évolution du tourisme.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-11-06T09:56:11.000Z"
    },
    {
      "id": 582,
      "setting_key": "page_himalaya_ladakh_lieux",
      "setting_value": "{\"title\":\"Les lieux qui donnent du sens au parcours.\",\"image\":\"\",\"imageAlt\":\"\",\"caption\":\"\",\"city1_title\":\"Leh : commencer doucement, puis comprendre la ville.\",\"city1_desc\":\"Le bazar, les ruelles anciennes et le palais permettent de prendre ses repères. On peut découvrir le patrimoine local avec un guide plutôt que multiplier les excursions dès l’arrivée. Le Shanti Stupa offre un panorama, mais les marches et l’effort s’adaptent à votre état et à votre acclimatation. Quelques jours dans la vallée de Leh donnent une meilleure entrée dans le voyage.\",\"city2_title\":\"Shey, Thiksey et Hemis : trois lectures du patrimoine bouddhique.\",\"city2_desc\":\"Shey évoque l’histoire royale ; Thiksey permet d’approcher architecture, images et organisation monastique ; Hemis est associé à une importante tradition religieuse et à un festival connu. Ces lieux abritent des communautés : les prières, les accès et la photographie obéissent à des règles. Une explication des peintures et des symboles enrichit davantage la visite qu’un passage rapide.\",\"city3_title\":\"Alchi, Basgo et Lamayuru : regarder les détails.\",\"city3_desc\":\"Alchi est particulièrement apprécié pour ses peintures anciennes et son art religieux. Basgo mêle vestiges fortifiés et patrimoine ; Lamayuru associe monastère et reliefs érodés. La vallée de l’Indus offre aussi des villages et des cultures qui permettent de comprendre l’environnement. Ces étapes peuvent constituer une découverte plus progressive avant des déplacements vers des secteurs plus élevés.\",\"city4_title\":\"Nubra : villages, dunes et vie agricole.\",\"city4_desc\":\"La vallée associe oasis, rivières, reliefs et, près de Hunder, des dunes et des chameaux de Bactriane. Diskit est un repère monastique majeur. Turtuk offre une autre approche des cultures de la vallée, lorsque l’accès est autorisé. Un séjour prend son sens dans les promenades et les échanges, avec l’accord des habitants ; il ne se résume pas à une photographie dans les dunes.\",\"city5_title\":\"Pangong et Tso Moriri : des lacs dans des milieux fragiles.\",\"city5_desc\":\"Pangong est un lac de haute altitude qui s’étend au-delà de la partie accessible côté indien. Tso Moriri se situe dans le Changthang. Lumière et couleurs changent avec la météo, mais ces étapes restent exigeantes en altitude et en distance. Hébergements, eau et gestion des déchets demandent de l’attention. L’accès dépend des autorisations et des conditions ; les deux lacs ne sont pas à ajouter systématiquement.\",\"city6_title\":\"Kargil et Zanskar : une autre profondeur de voyage.\",\"city6_desc\":\"Kargil ouvre une lecture différente du Ladakh, de ses communautés et de ses échanges. Le Zanskar propose vallées, villages et monastères, mais nécessite un programme spécifique. Les routes, les saisons et les distances peuvent rendre un court séjour trop serré. Ces régions se découvrent mieux comme un choix central que comme une extension improvisée.\",\"city7_title\":\"Manali et Jispa : la route est déjà un voyage.\",\"city7_desc\":\"Une approche depuis Manali traverse l’Himachal Pradesh et des paysages de haute montagne avant de rejoindre le Ladakh. Les nuits et les étapes doivent être étudiées avec soin. Cette liaison est saisonnière et peut subir fermetures ou retards. Une arrivée par avion à Leh constitue une autre formule ; aucune des deux ne dispense d’un temps d’acclimatation adapté.\",\"city8_title\":\"\",\"city8_desc\":\"\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-11-07T06:02:48.000Z"
    },
    {
      "id": 583,
      "setting_key": "page_himalaya_ladakh_trips_header",
      "setting_value": "{\"eyebrow\":\"POUR IMAGINER VOTRE PARCOURS\",\"title\":\"Deux idées de voyage dans cette région.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-10-17T10:40:46.000Z"
    },
    {
      "id": 584,
      "setting_key": "page_himalaya_ladakh_cards",
      "setting_value": "[{\"link\":\"/ladakh-route\",\"image\":\"/ladakh-opt-960.webp\",\"alt\":\"Vers le Ladakh, par la route\",\"eyebrow\":\"Route de montagne\",\"title\":\"Vers le Ladakh, par la route\",\"desc\":\"Amritsar, Manali et Jispa jusqu’à Leh.\",\"linkText\":\"Découvrir ce voyage\"},{\"link\":\"/ladakh-essentiel\",\"image\":\"/ladakh-opt-960.webp\",\"alt\":\"Le Ladakh, l’essentiel\",\"eyebrow\":\"Vallées & monastères\",\"title\":\"Le Ladakh, l’essentiel\",\"desc\":\"Leh, Nubra et Pangong, selon les conditions.\",\"linkText\":\"Découvrir ce voyage\"}]",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-11-07T06:03:20.000Z"
    },
    {
      "id": 585,
      "setting_key": "page_himalaya_ladakh_saveurs",
      "setting_value": "{\"title\":\"Les saveurs des vallées.\",\"image\":\"/meal-himalaya-ladakh-1200.webp\",\"imageAlt\":\"Thukpa photographié à Leh, au Ladakh : une soupe de nouilles tibétaine partagée par les cuisines de l’Himalaya.\",\"caption\":\"Thukpa photographié à Leh, au Ladakh : une soupe de nouilles tibétaine partagée par les cuisines de l’Himalaya.\",\"creditText\":\"Photo : Ashwin Kumar · CC BY-SA 2.0 · format WebP\",\"creditLink\":\"https://commons.wikimedia.org/wiki/File:Thukpa_(27989841733).jpg\",\"desc1\":\"La thukpa, soupe de nouilles, et les momos font partie des plats que les voyageurs rencontrent souvent. Les skyu, à base de pâte et de légumes, donnent une autre approche de la cuisine ladakhie. L’orge et la tsampa rappellent les cultures adaptées au milieu ; abricots et produits des vergers sont présents dans plusieurs vallées. Les recettes et les pratiques varient entre familles et communautés.\",\"desc2\":\"Un thé, un repas préparé dans une maison ou une visite de ferme, lorsqu’ils sont organisés avec les habitants, permettent de comprendre le lien entre cuisine et saisons. Demandez ce qui est cultivé sur place plutôt que de chercher seulement un plat « typique ». La disponibilité de certains ingrédients et le confort des adresses changent selon les secteurs et la période.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-11-07T06:28:49.000Z"
    },
    {
      "id": 586,
      "setting_key": "page_himalaya_ladakh_vie_locale",
      "setting_value": "{\"title\":\"Une culture vivante, au-delà des monastères.\",\"image\":\"/culture-himalaya-ladakh-1200.webp\",\"imageAlt\":\"Danses masquées au festival de Hemis, au Ladakh.\",\"caption\":\"Danses masquées au festival de Hemis, au Ladakh.\",\"creditText\":\"Photo : Sdesh (Sarang Deshpande) · CC BY-SA 4.0 · format WebP\",\"creditLink\":\"https://commons.wikimedia.org/wiki/File:Reverie_-_Sarang_Deshpande.jpg\",\"desc1\":\"Les moulins à prières, les stupas et les murs de mani font partie du paysage religieux. Leurs usages s’expliquent avec respect ; on suit les consignes locales plutôt que de les traiter comme des accessoires. Les festivals peuvent inclure danses et cérémonies, mais ils sont d’abord des événements pour les communautés. Les dates se vérifient chaque année.\",\"desc2\":\"L’agriculture irriguée, l’élevage, le travail de la laine et les échanges entre villages racontent une autre dimension du Ladakh. Une promenade accompagnée dans un village peut permettre de voir l’organisation des champs et de l’eau. Demandez avant toute photographie et choisissez des rencontres consenties. Limiter les déchets et utiliser l’eau avec mesure a ici un effet concret.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-11-06T10:03:07.000Z"
    },
    {
      "id": 587,
      "setting_key": "page_himalaya_ladakh_preparer",
      "setting_value": "{\"title\":\"Préparer l’altitude et choisir la saison.\",\"desc1\":\"L’été, souvent de juin à septembre, est la période la plus simple pour de nombreux circuits, mais la route depuis Manali et chaque secteur suivent leurs propres conditions. Mai et octobre peuvent convenir à certaines découvertes avec davantage de froid et de contraintes. L’hiver nécessite une proposition spécifique : hébergements, routes et activités ne fonctionnent pas comme en été.\",\"desc2\":\"Un séjour d’environ dix à quatorze jours laisse plus de place à la vallée de Leh et à une sélection d’autres secteurs. À l’arrivée à Leh, prévoyez au moins 48 heures de repos complet avant de partir vers des secteurs plus élevés, conformément à l’avis du tourisme local. Demandez aussi un avis médical individualisé avant un voyage d’altitude. Notre programme tient compte de l’acclimatation, sans promettre qu’elle supprime tous les risques. Autorisations, accès, météo et liaisons sont vérifiés avant confirmation ; des étapes peuvent être adaptées sur place.\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-10-17T10:40:46.000Z"
    },
    {
      "id": 588,
      "setting_key": "page_himalaya_ladakh_reperes",
      "setting_value": "{\"title\":\"Pour approfondir votre découverte.\",\"desc\":\"Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours.\",\"links\":[{\"label\":\"Ladakh : territoire et superficie\",\"url\":\"https://ladakh.gov.in/public-works-department/\"},{\"label\":\"Leh : histoire\",\"url\":\"https://leh.nic.in/about-district/history/\"},{\"label\":\"Tourisme et accès\",\"url\":\"https://ladakh.gov.in/tourism/\"},{\"label\":\"Patrimoine ladakhi\",\"url\":\"https://heritage.ladakh.gov.in/\"},{\"label\":\"Quand partir en Inde ?\",\"url\":\"/quand-partir-inde\"},{\"label\":\"Conseils pratiques pour votre voyage\",\"url\":\"/conseils-pratiques\"}]}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-10-17T10:40:46.000Z"
    },
    {
      "id": 589,
      "setting_key": "page_himalaya_ladakh_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Ladakh%20%C2%B7%20Himalaya\"}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-10-17T10:40:46.000Z"
    },
    {
      "id": 590,
      "setting_key": "page_himalaya_ladakh_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleHighlight\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"features\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"illustrationClass\":\"why-illustration-1\",\"icon\":\"/why-icon-local.svg\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"illustrationClass\":\"why-illustration-2\",\"icon\":\"/why-icon-tailored.svg\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"illustrationClass\":\"why-illustration-3\",\"icon\":\"/why-icon-guides.svg\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"illustrationClass\":\"why-illustration-4\",\"icon\":\"/why-icon-assistance.svg\"}]}",
      "created_at": "2026-10-17T10:40:46.000Z",
      "updated_at": "2026-10-17T10:40:46.000Z"
    },
    {
      "id": 593,
      "setting_key": "page_himalaya_ladakh_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:12:32.000Z",
      "updated_at": "2026-10-17T11:14:59.000Z"
    },
    {
      "id": 595,
      "setting_key": "page_himalaya_ladakh_theme_postage",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:19:37.000Z",
      "updated_at": "2026-10-17T11:20:49.000Z"
    },
    {
      "id": 597,
      "setting_key": "page_himalaya_ladakh_theme_nav",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:29:32.000Z",
      "updated_at": "2026-10-17T11:30:18.000Z"
    },
    {
      "id": 599,
      "setting_key": "page_himalaya_ladakh_theme_region",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:33:51.000Z",
      "updated_at": "2026-10-17T11:34:26.000Z"
    },
    {
      "id": 601,
      "setting_key": "page_himalaya_ladakh_theme_geographie",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:37:01.000Z",
      "updated_at": "2026-10-17T11:37:35.000Z"
    },
    {
      "id": 603,
      "setting_key": "page_himalaya_ladakh_theme_histoire",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:44:52.000Z",
      "updated_at": "2026-10-17T11:45:19.000Z"
    },
    {
      "id": 605,
      "setting_key": "page_himalaya_ladakh_theme_lieux",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:47:14.000Z",
      "updated_at": "2026-10-17T11:47:40.000Z"
    },
    {
      "id": 607,
      "setting_key": "page_himalaya_ladakh_theme_trips_header",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:48:47.000Z",
      "updated_at": "2026-10-17T11:49:13.000Z"
    },
    {
      "id": 609,
      "setting_key": "page_himalaya_ladakh_theme_cards",
      "setting_value": "[]",
      "created_at": "2026-10-17T11:50:28.000Z",
      "updated_at": "2026-10-17T11:52:06.000Z"
    },
    {
      "id": 613,
      "setting_key": "page_himalaya_ladakh_theme_saveurs",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:53:02.000Z",
      "updated_at": "2026-10-17T11:53:32.000Z"
    },
    {
      "id": 615,
      "setting_key": "page_himalaya_ladakh_theme_vie_locale",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:55:31.000Z",
      "updated_at": "2026-10-17T11:57:01.000Z"
    },
    {
      "id": 617,
      "setting_key": "page_himalaya_ladakh_theme_preparer",
      "setting_value": "{}",
      "created_at": "2026-10-17T11:59:48.000Z",
      "updated_at": "2026-10-17T12:00:37.000Z"
    },
    {
      "id": 619,
      "setting_key": "page_himalaya_ladakh_theme_reperes",
      "setting_value": "{}",
      "created_at": "2026-10-19T05:21:45.000Z",
      "updated_at": "2026-10-19T05:22:13.000Z"
    },
    {
      "id": 621,
      "setting_key": "page_himalaya_ladakh_theme_cta",
      "setting_value": "{}",
      "created_at": "2026-10-19T05:23:20.000Z",
      "updated_at": "2026-10-19T05:23:57.000Z"
    },
    {
      "id": 623,
      "setting_key": "page_himalaya_ladakh_theme_why",
      "setting_value": "{}",
      "created_at": "2026-10-19T05:25:26.000Z",
      "updated_at": "2026-10-19T05:26:04.000Z"
    },
    {
      "id": 625,
      "setting_key": "circuit_ladakh_route_hero",
      "setting_value": "{\"eyebrow\":\"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE\",\"title\":\"Vers le Ladakh, par la route\",\"desc\":\"Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.\",\"image\":\"/ladakh-opt-1600.webp\",\"imageAlt\":\"Vers le Ladakh, par la route\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-11-07T09:07:35.000Z"
    },
    {
      "id": 626,
      "setting_key": "circuit_ladakh_route_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:54:29.000Z"
    },
    {
      "id": 627,
      "setting_key": "circuit_ladakh_route_facts",
      "setting_value": "{\"dureeLabel\":\"RYTHME\",\"dureeValue\":\"Un voyage d’altitude\",\"faconLabel\":\"PARCOURS\",\"faconValue\":\"Delhi · Amritsar · Manali · Jispa · Leh\",\"equipeLabel\":\"FORMULE\",\"equipeValue\":\"Sur mesure · devis personnalisé\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 628,
      "setting_key": "circuit_ladakh_route_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 629,
      "setting_key": "circuit_ladakh_route_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne son caractère au parcours.\",\"item1Number\":\"01\",\"item1Text\":\"Le Temple d’Or à Amritsar\",\"item2Number\":\"02\",\"item2Text\":\"Les vallées autour de Manali et Jispa\",\"item3Number\":\"03\",\"item3Text\":\"La montée vers Leh, avec des haltes adaptées\",\"items\":[{\"number\":\"01\",\"title\":\"Le Temple d’Or à Amritsar\"},{\"number\":\"02\",\"title\":\"Les vallées autour de Manali et Jispa\"},{\"number\":\"03\",\"title\":\"La montée vers Leh, avec des haltes adaptées\"}]}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T06:23:14.000Z"
    },
    {
      "id": 630,
      "setting_key": "circuit_ladakh_route_fil_voyage",
      "setting_value": "{\"title\":\"L’esprit du voyage.\",\"route\":\"Delhi · Amritsar · Manali · Jispa · Leh\",\"desc\":\"Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-11-06T10:12:26.000Z"
    },
    {
      "id": 631,
      "setting_key": "circuit_ladakh_route_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"La route et l’altitude\",\"desc1\":\"La progression en altitude, les pauses et les conditions des cols guident le programme. Des nuits d’acclimatation et une marge pour les accès sont discutées avant validation.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 632,
      "setting_key": "circuit_ladakh_route_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link1Url\":\"/quand-partir-inde\",\"link2Text\":\"Comprendre l’accompagnement\",\"link2Url\":\"/voyage-chauffeur\",\"link3Text\":\"Préparer le départ\",\"link3Url\":\"/conseils-pratiques\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 633,
      "setting_key": "circuit_ladakh_route_programme",
      "setting_value": "{\"eyebrow\":\"LES GRANDES ÉTAPES\",\"title\":\"Un fil conducteur. \",\"titleEm\":\"Votre liberté.\",\"desc\":\"Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.\",\"steps\":[{\"num\":\"01\",\"title\":\"Delhi & Amritsar\",\"desc\":\"Découvrir Amritsar et le Temple d’Or, dans le respect des usages du lieu.\"},{\"num\":\"02\",\"title\":\"Manali\",\"desc\":\"Rejoindre la montagne et prévoir une halte avant de poursuivre vers les hautes vallées.\"},{\"num\":\"03\",\"title\":\"Jispa\",\"desc\":\"Faire étape sur la route de Leh. L’ouverture des cols et les conditions météo peuvent modifier le programme.\"},{\"num\":\"04\",\"title\":\"Leh\",\"desc\":\"Accorder du temps au repos et à l’acclimatation avant les visites. Le trajet, les nuits et l’altitude se préparent individuellement.\"}],\"days\":[{\"dayNumber\":\"01\",\"title\":\"Delhi & Amritsar\",\"desc\":\"Découvrir Amritsar et le Temple d’Or, dans le respect des usages du lieu.\"},{\"dayNumber\":\"02\",\"title\":\"Manali\",\"desc\":\"Rejoindre la montagne et prévoir une halte avant de poursuivre vers les hautes vallées.\"},{\"dayNumber\":\"03\",\"title\":\"Jispa\",\"desc\":\"Faire étape sur la route de Leh. L’ouverture des cols et les conditions météo peuvent modifier le programme.\"},{\"dayNumber\":\"04\",\"title\":\"Leh\",\"desc\":\"Accorder du temps au repos et à l’acclimatation avant les visites. Le trajet, les nuits et l’altitude se préparent individuellement.\"}]}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T06:35:05.000Z"
    },
    {
      "id": 634,
      "setting_key": "circuit_ladakh_route_organisation",
      "setting_value": "{\"title\":\"Ce que nous choisissons ensemble.\",\"desc1\":\"Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.\",\"desc2\":\"Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite.\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 635,
      "setting_key": "circuit_ladakh_route_logistics",
      "setting_value": "{\"item1_eyebrow\":\"HÉBERGEMENTS\",\"item1_title\":\"Des adresses à votre image.\",\"item1_desc\":\"Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.\",\"item2_eyebrow\":\"ACCOMPAGNEMENT\",\"item2_title\":\"La bonne présence.\",\"item2_desc\":\"Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.\",\"item3_eyebrow\":\"BUDGET & PRESTATIONS\",\"item3_title\":\"Une proposition détaillée.\",\"item3_desc\":\"Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation.\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 636,
      "setting_key": "circuit_ladakh_route_faq",
      "setting_value": "{\"eyebrow\":\"AVANT DE CHOISIR\",\"title\":\"Questions pour préparer ce voyage.\",\"bottomLinkText\":\"Toutes les questions fréquentes →\",\"bottomLinkUrl\":\"/faq\",\"items\":[{\"question\":\"Peut-on modifier les étapes et la durée ?\",\"answer\":\"Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.\"},{\"question\":\"Comment choisir nos hébergements ?\",\"answer\":\"Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.\"},{\"question\":\"Comment connaître le prix et les prestations ?\",\"answer\":\"Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.\"}]}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 637,
      "setting_key": "circuit_ladakh_route_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Ladakh, l’essentiel\",\"desc\":\"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.\",\"image\":\"/ladakh-opt-960.webp\",\"link\":\"/ladakh-essentiel\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Aux sources du Gange\",\"desc\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\",\"image\":\"/varanasi-opt-960.webp\",\"link\":\"/sources-gange\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"image\":\"/jaipur-opt-960.webp\",\"link\":\"/rajasthan\",\"linkText\":\"Découvrir le parcours →\"}]}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-11-07T09:21:15.000Z"
    },
    {
      "id": 638,
      "setting_key": "circuit_ladakh_route_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Vers%20le%20Ladakh,%20par%20la%20route\"}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 639,
      "setting_key": "circuit_ladakh_route_why_indeora",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleHighlight\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"features\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"illustrationClass\":\"why-illustration-1\",\"icon\":\"/why-icon-local.svg\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"illustrationClass\":\"why-illustration-2\",\"icon\":\"/why-icon-tailored.svg\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"illustrationClass\":\"why-illustration-3\",\"icon\":\"/why-icon-guides.svg\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"illustrationClass\":\"why-illustration-4\",\"icon\":\"/why-icon-assistance.svg\"}]}",
      "created_at": "2026-10-19T05:47:01.000Z",
      "updated_at": "2026-10-19T05:47:01.000Z"
    },
    {
      "id": 644,
      "setting_key": "circuit_ladakh_route_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-19T05:53:00.000Z",
      "updated_at": "2026-10-19T05:53:31.000Z"
    },
    {
      "id": 648,
      "setting_key": "circuit_ladakh_route_theme_postage",
      "setting_value": "{}",
      "created_at": "2026-10-19T05:55:14.000Z",
      "updated_at": "2026-10-19T05:55:46.000Z"
    },
    {
      "id": 650,
      "setting_key": "circuit_ladakh_route_theme_facts",
      "setting_value": "{}",
      "created_at": "2026-10-19T05:56:52.000Z",
      "updated_at": "2026-10-19T05:57:23.000Z"
    },
    {
      "id": 652,
      "setting_key": "circuit_ladakh_route_theme_chapters",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:11:36.000Z",
      "updated_at": "2026-10-19T06:12:03.000Z"
    },
    {
      "id": 654,
      "setting_key": "circuit_ladakh_route_theme_highlights",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:14:47.000Z",
      "updated_at": "2026-10-19T06:14:48.000Z"
    },
    {
      "id": 656,
      "setting_key": "circuit_ladakh_route_theme_fil_voyage",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:16:46.000Z",
      "updated_at": "2026-10-19T06:16:47.000Z"
    },
    {
      "id": 664,
      "setting_key": "circuit_ladakh_route_theme_rythme",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:24:47.000Z",
      "updated_at": "2026-10-19T06:24:47.000Z"
    },
    {
      "id": 666,
      "setting_key": "circuit_ladakh_route_theme_advice",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:27:34.000Z",
      "updated_at": "2026-10-19T06:27:34.000Z"
    },
    {
      "id": 668,
      "setting_key": "circuit_ladakh_route_theme_programme",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:29:51.000Z",
      "updated_at": "2026-10-19T06:29:51.000Z"
    },
    {
      "id": 671,
      "setting_key": "circuit_ladakh_route_theme_organisation",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:39:50.000Z",
      "updated_at": "2026-10-19T06:39:51.000Z"
    },
    {
      "id": 673,
      "setting_key": "circuit_ladakh_route_theme_logistics",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:43:14.000Z",
      "updated_at": "2026-10-19T06:43:15.000Z"
    },
    {
      "id": 675,
      "setting_key": "circuit_ladakh_route_theme_faq",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:46:12.000Z",
      "updated_at": "2026-10-19T06:46:12.000Z"
    },
    {
      "id": 677,
      "setting_key": "circuit_ladakh_route_theme_related_journeys",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:48:55.000Z",
      "updated_at": "2026-10-19T06:48:55.000Z"
    },
    {
      "id": 679,
      "setting_key": "circuit_ladakh_route_theme_cta",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:51:59.000Z",
      "updated_at": "2026-10-19T06:52:25.000Z"
    },
    {
      "id": 681,
      "setting_key": "circuit_ladakh_route_theme_why_indeora",
      "setting_value": "{}",
      "created_at": "2026-10-19T06:53:41.000Z",
      "updated_at": "2026-10-19T06:53:42.000Z"
    },
    {
      "id": 686,
      "setting_key": "circuit_ladakh_essentiel_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-19T07:38:01.000Z",
      "updated_at": "2026-10-19T07:38:10.000Z"
    },
    {
      "id": 690,
      "setting_key": "circuit_ladakh_essentiel_facts",
      "setting_value": "{\"dureeLabel\":\"RYTHME\",\"dureeValue\":\"Lentement, en altitude\",\"faconLabel\":\"PARCOURS\",\"faconValue\":\"Delhi · Leh · Nubra · Pangong\",\"equipeLabel\":\"FORMULE\",\"equipeValue\":\"Sur mesure · devis personnalisé\"}",
      "created_at": "2026-10-19T07:44:09.000Z",
      "updated_at": "2026-10-19T07:44:09.000Z"
    },
    {
      "id": 692,
      "setting_key": "circuit_ladakh_essentiel_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne son caractère au parcours.\",\"item1Number\":\"01\",\"item1Text\":\"Les monastères autour de Leh\",\"item2Number\":\"02\",\"item2Text\":\"Les paysages de la vallée de Nubra\",\"item3Number\":\"03\",\"item3Text\":\"Les horizons de Pangong, selon les conditions\"}",
      "created_at": "2026-10-19T07:50:40.000Z",
      "updated_at": "2026-10-19T07:50:58.000Z"
    },
    {
      "id": 697,
      "setting_key": "circuit_ladakh_essentiel_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Le temps de s’acclimater\",\"desc1\":\"Les premières journées à Leh se préparent avec un rythme adapté. Les excursions vers Nubra et Pangong se choisissent ensuite selon les conditions, les autorisations et vos besoins.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-19T07:59:55.000Z",
      "updated_at": "2026-10-19T07:59:55.000Z"
    },
    {
      "id": 701,
      "setting_key": "circuit_ladakh_essentiel_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link1Url\":\"/quand-partir-inde\",\"link2Text\":\"Comprendre l’accompagnement\",\"link2Url\":\"/voyage-chauffeur\",\"link3Text\":\"Préparer le départ\",\"link3Url\":\"/conseils-pratiques\"}",
      "created_at": "2026-10-19T08:04:29.000Z",
      "updated_at": "2026-10-19T08:04:29.000Z"
    },
    {
      "id": 702,
      "setting_key": "circuit_ladakh_essentiel_theme_programme",
      "setting_value": "{}",
      "created_at": "2026-10-19T08:07:23.000Z",
      "updated_at": "2026-10-19T08:07:23.000Z"
    },
    {
      "id": 704,
      "setting_key": "circuit_ladakh_essentiel_theme_organisation",
      "setting_value": "{}",
      "created_at": "2026-10-19T08:10:06.000Z",
      "updated_at": "2026-10-19T08:15:23.000Z"
    },
    {
      "id": 706,
      "setting_key": "circuit_ladakh_essentiel_organisation",
      "setting_value": "{\"title\":\"Ce que nous choisissons ensemble.\",\"desc1\":\"Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.\",\"desc2\":\"Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite.\"}",
      "created_at": "2026-10-19T08:10:24.000Z",
      "updated_at": "2026-10-19T08:12:48.000Z"
    },
    {
      "id": 711,
      "setting_key": "circuit_ladakh_essentiel_theme_logistics",
      "setting_value": "{}",
      "created_at": "2026-10-19T08:16:43.000Z",
      "updated_at": "2026-10-19T08:16:43.000Z"
    },
    {
      "id": 713,
      "setting_key": "circuit_ladakh_essentiel_theme_faq",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"eyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.6px\",\"lineHeight\":\"1.75\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"40px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"18px 0\",\"border\":\"0px\",\"borderRadius\":\"0px\"},\"question\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"answer\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"18px 0 0\",\"padding\":\"0px\"},\"linkWrap\":{\"backgroundColor\":\"transparent\",\"margin\":\"25px 0 0\",\"padding\":\"0px\",\"textAlign\":\"left\"},\"bottomLink\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T08:18:03.000Z",
      "updated_at": "2026-11-06T10:58:34.000Z"
    },
    {
      "id": 715,
      "setting_key": "circuit_ladakh_essentiel_theme_related_journeys",
      "setting_value": "{}",
      "created_at": "2026-10-19T08:19:34.000Z",
      "updated_at": "2026-10-19T08:25:04.000Z"
    },
    {
      "id": 717,
      "setting_key": "circuit_ladakh_essentiel_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Vers le Ladakh, par la route\",\"desc\":\"Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.\",\"image\":\"/ladakh-opt-960.webp\",\"link\":\"/ladakh-route\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Aux sources du Gange\",\"desc\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\",\"image\":\"/varanasi-opt-960.webp\",\"link\":\"/sources-gange\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"image\":\"/jaipur-opt-960.webp\",\"link\":\"/rajasthan\",\"linkText\":\"Découvrir le parcours →\"}]}",
      "created_at": "2026-10-19T08:20:00.000Z",
      "updated_at": "2026-11-07T09:26:48.000Z"
    },
    {
      "id": 723,
      "setting_key": "circuit_ladakh_essentiel_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Le%20Rajasthan,%20%C3%A0%20hauteur%20de%20village\"}",
      "created_at": "2026-10-19T08:26:06.000Z",
      "updated_at": "2026-10-19T08:26:06.000Z"
    },
    {
      "id": 724,
      "setting_key": "circuit_ladakh_essentiel_theme_cta",
      "setting_value": "{}",
      "created_at": "2026-10-19T08:26:37.000Z",
      "updated_at": "2026-10-19T08:26:37.000Z"
    },
    {
      "id": 728,
      "setting_key": "circuit_ladakh_essentiel_theme_why_indeora",
      "setting_value": "{}",
      "created_at": "2026-10-19T08:29:13.000Z",
      "updated_at": "2026-10-19T08:29:13.000Z"
    },
    {
      "id": 730,
      "setting_key": "circuit_gange_bengale_hero",
      "setting_value": "{\"eyebrow\":\"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE\",\"title\":\"Du Gange au Bengale\",\"subtitle\":\"Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.\",\"desc\":\"Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.\",\"image\":\"/varanasi-opt-1600.webp\"}",
      "created_at": "2026-10-19T09:01:43.000Z",
      "updated_at": "2026-11-07T09:40:24.000Z"
    },
    {
      "id": 731,
      "setting_key": "circuit_gange_bengale_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"-102px 0 0 0\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"620px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"0px\",\"padding\":\"0px\",\"borderRadius\":\"\"},\"breadcrumbs\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"\",\"maxWidth\":\"900px\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"68px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T09:01:43.000Z",
      "updated_at": "2026-10-20T06:21:26.000Z"
    },
    {
      "id": 732,
      "setting_key": "page_gange_spiritualite_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Destinations\",\"breadcrumbText\":\"Vallée du Gange & Bengale\",\"image\":\"/varanasi-opt-1600.webp\",\"imageAlt\":\"Suivre le courant. Écouter une ville.\",\"eyebrow\":\"DESTINATION · Rishikesh · Varanasi · Bengale\",\"title\":\"Suivre le courant.\\nÉcouter une ville.\",\"desc\":\"Le Gange traverse des paysages et des traditions vivantes. Nous proposons de les découvrir sans transformer les lieux de pratique en spectacles.\"}",
      "created_at": "2026-10-19T09:27:41.000Z",
      "updated_at": "2026-11-07T06:59:51.000Z"
    },
    {
      "id": 733,
      "setting_key": "page_gange_spiritualite_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"710px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"\",\"padding\":\"\",\"borderRadius\":\"\"},\"breadcrumbs\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"width\":\"\",\"maxWidth\":\"\"},\"eyebrow\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"title\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"desc\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"}}",
      "created_at": "2026-10-19T09:27:41.000Z",
      "updated_at": "2026-10-19T09:27:41.000Z"
    },
    {
      "id": 736,
      "setting_key": "page_gange_spiritualite_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-19T09:38:37.000Z",
      "updated_at": "2026-10-19T09:38:37.000Z"
    },
    {
      "id": 737,
      "setting_key": "page_gange_spiritualite_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-19T09:38:37.000Z",
      "updated_at": "2026-10-19T09:38:37.000Z"
    },
    {
      "id": 738,
      "setting_key": "page_gange_spiritualite_nav",
      "setting_value": "[{\"label\":\"La région\",\"url\":\"#comprendre\"},{\"label\":\"Géographie\",\"url\":\"#geographie\"},{\"label\":\"Histoire\",\"url\":\"#histoire\"},{\"label\":\"Lieux à visiter\",\"url\":\"#lieux\"},{\"label\":\"Saveurs\",\"url\":\"#saveurs\"},{\"label\":\"Vie locale\",\"url\":\"#vie-locale\"},{\"label\":\"Préparer le voyage\",\"url\":\"#preparer\"},{\"label\":\"Idées de voyage\",\"url\":\"#idees-voyage\"}]",
      "created_at": "2026-10-19T09:49:36.000Z",
      "updated_at": "2026-10-19T09:49:36.000Z"
    },
    {
      "id": 739,
      "setting_key": "page_gange_spiritualite_theme_nav",
      "setting_value": "{\"nav\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"16px 7%\",\"border\":\"1px solid #ddd8ce\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"4px 28px\"},\"link\":{\"color\":\"#393e3a\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.5\",\"margin\":\"0px\",\"padding\":\"10px 0\"}}",
      "created_at": "2026-10-19T09:49:36.000Z",
      "updated_at": "2026-10-19T09:49:36.000Z"
    },
    {
      "id": 740,
      "setting_key": "page_gange_spiritualite_region",
      "setting_value": "{\"title\":\"Le Gange, un fleuve et plusieurs mondes.\",\"image\":\"/rishikesh-source-opt-1200.webp\",\"imageAlt\":\"Le yoga au bord du Gange, à Rishikesh.\",\"caption\":\"Le yoga au bord du Gange, à Rishikesh.\",\"desc1\":\"Le Gange relie montagnes, plaines agricoles et grandes villes. Pour de nombreux hindous, il est aussi une présence sacrée, associée aux pèlerinages et aux rites. Mais sa vallée ne se réduit pas à la spiritualité : elle raconte les échanges commerciaux, les arts, la cuisine, l’agriculture et la vie de millions de personnes.\",\"desc2\":\"Nos deux idées de voyage proposent des regards différents. Rishikesh et Haridwar permettent d’approcher les premières grandes villes du fleuve au pied de l’Himalaya. Varanasi offre une immersion dans une cité religieuse et artisanale ; Patna et Kolkata prolongent la découverte vers l’est. On peut apprécier ce voyage sans pratique religieuse, avec curiosité et respect pour les usages des lieux.\"}",
      "created_at": "2026-10-19T09:53:15.000Z",
      "updated_at": "2026-11-07T07:00:26.000Z"
    },
    {
      "id": 741,
      "setting_key": "page_gange_spiritualite_theme_region",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T09:53:15.000Z",
      "updated_at": "2026-10-19T09:53:15.000Z"
    },
    {
      "id": 742,
      "setting_key": "page_gange_spiritualite_geographie",
      "setting_value": "{\"title\":\"D’où vient le Gange et où va-t-il ?\",\"image\":\"\",\"imageAlt\":\"\",\"caption\":\"\",\"creditText\":\"\",\"creditLink\":\"\",\"desc1\":\"La Bhagirathi prend naissance dans le secteur du glacier de Gangotri. À Devprayag, elle rejoint l’Alaknanda : le fleuve porte alors le nom de Ganga. Son cours est généralement donné à environ 2 525 km jusqu’au golfe du Bengale. Ses nombreux affluents et les différentes branches du delta composent un système beaucoup plus vaste que le seul parcours touristique.\",\"desc2\":\"Il traverse notamment l’Uttarakhand, l’Uttar Pradesh, le Bihar et le Bengale occidental, avec une portion qui borde le Jharkhand. Ce n’est donc pas un État unique, et lui attribuer une superficie d’État n’aurait pas de sens. Rishikesh et Haridwar sont en Uttarakhand ; Varanasi en Uttar Pradesh ; Patna au Bihar ; Kolkata au Bengale occidental.\",\"desc3\":\"Kolkata se trouve sur le Hooghly, une branche du système du Gange. Plus à l’est, le cours principal poursuit son chemin vers le Bangladesh, où il est appelé Padma. Entre Rishikesh et Kolkata, les distances sont considérables. Train, avion et route peuvent se combiner : « suivre le Gange » ne signifie pas naviguer sans interruption de ville en ville.\"}",
      "created_at": "2026-10-19T09:56:50.000Z",
      "updated_at": "2026-11-07T07:00:48.000Z"
    },
    {
      "id": 743,
      "setting_key": "page_gange_spiritualite_theme_geographie",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc3\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T09:56:50.000Z",
      "updated_at": "2026-10-19T09:56:50.000Z"
    },
    {
      "id": 744,
      "setting_key": "page_gange_spiritualite_histoire",
      "setting_value": "{\"title\":\"Une histoire de savoirs, de villes et de croyances.\",\"image\":\"/varanasi-opt-1600.webp\",\"imageAlt\":\"Les ghats de Varanasi, entre histoire et vie quotidienne.\",\"caption\":\"Les ghats de Varanasi, entre histoire et vie quotidienne.\",\"creditText\":\"\",\"creditLink\":\"\",\"desc1\":\"Les plaines du Gange ont favorisé agriculture, échanges et développement de grands centres politiques. Le Magadha, dans l’actuel Bihar et les régions voisines, occupe une place importante dans l’histoire des royaumes et empires anciens. Pataliputra, dont Patna est l’héritière, a notamment été une capitale des Maurya puis des Gupta.\",\"desc2\":\"Varanasi, également appelée Bénarès ou Kashi, est une ancienne cité de pèlerinage liée à Shiva et un centre de savoirs et d’arts. À proximité, Sarnath est associé au premier enseignement du Bouddha après son éveil. Ces traditions coexistent avec des histoires musulmanes, sikhes et d’autres communautés : les rives du fleuve sont culturellement diverses.\",\"desc3\":\"À l’époque coloniale, Calcutta devient un centre politique et commercial majeur, puis un foyer de vie intellectuelle et artistique bengalie. Son patrimoine porte à la fois cette période et les transformations de l’Inde moderne. Comprendre le voyage demande de passer des monuments aux habitants : musiciens, tisserands, étudiants, commerçants et artistes continuent d’écrire l’histoire des villes.\"}",
      "created_at": "2026-10-19T10:01:12.000Z",
      "updated_at": "2026-11-07T07:01:09.000Z"
    },
    {
      "id": 745,
      "setting_key": "page_gange_spiritualite_theme_histoire",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc3\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T10:01:12.000Z",
      "updated_at": "2026-10-19T10:01:12.000Z"
    },
    {
      "id": 747,
      "setting_key": "page_gange_spiritualite_lieux",
      "setting_value": "{\"title\":\"Les étapes et ce qu’elles permettent de découvrir.\",\"image\":\"/destination-kolkata-1200.webp\",\"imageAlt\":\"Kolkata : découvrir une autre histoire du Bengale.\",\"caption\":\"Kolkata : découvrir une autre histoire du Bengale.\",\"city1_title\":\"Rishikesh : yoga, rives et pied de l’Himalaya.\",\"city1_desc\":\"Ashrams, promenades et cérémonies du soir côtoient une ville animée. Une séance de yoga avec un enseignant choisi peut convenir aux débutants, sans transformer quelques heures de découverte en retraite. Le site lié au séjour des Beatles raconte une autre période de son histoire. Les activités sur le fleuve dépendent de la saison et des opérateurs autorisés.\",\"city2_title\":\"Haridwar : une ville de pèlerinage à comprendre.\",\"city2_desc\":\"Les ghats, notamment Har Ki Pauri, accueillent bains rituels et cérémonies. La visite gagne à être accompagnée pour comprendre les gestes et savoir où se placer. Marchés, offrandes et petites échoppes complètent la découverte. Les grandes fêtes peuvent attirer beaucoup de monde : dates, circulation et confort sont à anticiper plutôt qu’à découvrir le jour de l’arrivée.\",\"city3_title\":\"Varanasi : marcher, observer et écouter.\",\"city3_desc\":\"Les ghats se découvrent à pied et, lorsque les conditions le permettent, en bateau au début du jour. Les ruelles, le temple Kashi Vishwanath selon ses conditions d’accès et les marchés donnent plusieurs lectures de la cité. L’aarti du soir est un rite religieux très fréquenté. Il est préférable d’alterner cette intensité avec des moments calmes, un atelier ou une rencontre musicale.\",\"city4_title\":\"Sarnath : une autre relation au silence.\",\"city4_desc\":\"À quelques kilomètres de Varanasi, Sarnath présente vestiges, stupas et lieux de pratique bouddhique. Le musée archéologique, lorsqu’il est ouvert, donne des repères sur les sculptures et les périodes. Une visite explique le contexte du premier enseignement du Bouddha et l’évolution du site. Sarnath complète Varanasi ; ce n’est pas un simple arrêt photographique.\",\"city5_title\":\"Patna, Nalanda et le Bihar : retrouver les centres de savoir.\",\"city5_desc\":\"Patna permet d’approcher l’histoire de Pataliputra, ses musées et le patrimoine sikh de Takht Sri Patna Sahib. Nalanda et Rajgir peuvent constituer des excursions ou des étapes complémentaires, avec des temps de route à prévoir. Bodhgaya se situe aussi au Bihar, mais n’est pas sur le Gange : son intérêt bouddhique justifie un détour spécifique, pas une confusion géographique.\",\"city6_title\":\"Kolkata : architecture, littérature et ateliers.\",\"city6_desc\":\"Le Victoria Memorial, les quartiers anciens, le marché aux fleurs et les rues autour de College Street offrent des regards différents sur la ville. À Kumartuli, les ateliers de statues se visitent avec tact et en respectant le travail en cours. Durga Puja peut transformer la ville en période de fête ; les dates et les conditions d’un séjour se préparent longtemps à l’avance.\",\"city7_title\":\"Le Bengale au-delà de Kolkata.\",\"city7_desc\":\"Chandannagar permet de découvrir un héritage français sur le Hooghly ; Serampore conserve d’autres traces européennes. Les Sundarbans proposent un milieu de mangrove et une approche naturaliste distincte, avec une organisation dédiée et sans promesse d’observer un tigre. Ces extensions ne se ressemblent pas : l’histoire des villes, les villages et la nature demandent des choix et du temps.\",\"city8_title\":\"\",\"city8_desc\":\"\"}",
      "created_at": "2026-10-19T10:06:21.000Z",
      "updated_at": "2026-11-07T07:01:28.000Z"
    },
    {
      "id": 748,
      "setting_key": "page_gange_spiritualite_theme_lieux",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"article\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"24px 0\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"articleTitle\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.2px\",\"lineHeight\":\"1.35\",\"margin\":\"0 0 14px\",\"padding\":\"0px\"},\"articleDesc\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T10:06:21.000Z",
      "updated_at": "2026-10-19T10:06:21.000Z"
    },
    {
      "id": 749,
      "setting_key": "page_gange_spiritualite_trips_header",
      "setting_value": "{\"eyebrow\":\"POUR IMAGINER VOTRE PARCOURS\",\"title\":\"Deux idées de voyage dans cette région.\"}",
      "created_at": "2026-10-19T10:09:39.000Z",
      "updated_at": "2026-10-19T10:09:39.000Z"
    },
    {
      "id": 750,
      "setting_key": "page_gange_spiritualite_theme_trips_header",
      "setting_value": "{\"section\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"0px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0 0 30px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2.5px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"43px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.16\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T10:09:39.000Z",
      "updated_at": "2026-10-19T10:09:39.000Z"
    },
    {
      "id": 751,
      "setting_key": "page_gange_spiritualite_cards",
      "setting_value": "[{\"link\":\"/sources-gange\",\"image\":\"/varanasi-opt-960.webp\",\"alt\":\"Aux sources du Gange\",\"eyebrow\":\"Culture & spiritualité\",\"title\":\"Aux sources du Gange\",\"desc\":\"Rishikesh, Haridwar et Varanasi.\",\"linkText\":\"Découvrir ce voyage\"},{\"link\":\"/gange-bengale\",\"image\":\"/varanasi-opt-960.webp\",\"alt\":\"Du Gange au Bengale\",\"eyebrow\":\"Voyage culturel\",\"title\":\"Du Gange au Bengale\",\"desc\":\"Varanasi, Patna et Kolkata.\",\"linkText\":\"Découvrir ce voyage\"}]",
      "created_at": "2026-10-19T10:20:07.000Z",
      "updated_at": "2026-11-07T07:52:20.000Z"
    },
    {
      "id": 752,
      "setting_key": "page_gange_spiritualite_theme_cards",
      "setting_value": "[{\"card\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"20px 0\",\"width\":\"100%\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"24px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.25\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"link\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"13px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"normal\",\"margin\":\"0px\",\"padding\":\"0px\"}},{\"card\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"20px 0\",\"width\":\"100%\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"24px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.25\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"link\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"13px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"normal\",\"margin\":\"0px\",\"padding\":\"0px\"}}]",
      "created_at": "2026-10-19T10:20:07.000Z",
      "updated_at": "2026-10-19T10:20:07.000Z"
    },
    {
      "id": 754,
      "setting_key": "page_gange_spiritualite_saveurs",
      "setting_value": "{\"title\":\"Des goûts qui changent avec le fleuve.\",\"image\":\"/meal-gange-spiritualite-1200.webp\",\"imageAlt\":\"Khasta kachori et aloo sabzi, une spécialité végétarienne de l’Uttar Pradesh.\",\"caption\":\"Khasta kachori et aloo sabzi, une spécialité végétarienne de l’Uttar Pradesh.\",\"creditText\":\"Photo : Shobhit Dwivedi · CC BY-SA 4.0 · format WebP\",\"creditLink\":\"https://commons.wikimedia.org/wiki/File:Aloo_ki_sabji_with_Kachori.JPG\",\"desc1\":\"À Rishikesh et dans les secteurs de pèlerinage, la cuisine végétarienne tient une place importante : thalis, lentilles, pains et petites préparations sucrées donnent des premiers repères. À Varanasi, les kachoris, le sabzi, les douceurs et certaines préparations saisonnières racontent une culture culinaire urbaine. Un parcours de dégustation choisi avec soin est plus utile qu’une succession d’échoppes.\",\"desc2\":\"Au Bihar, le litti chokha associe boules de pâte farcies et légumes préparés. Au Bengale, poissons, riz, moutarde et douceurs offrent d’autres saveurs ; le mishti doi et les pâtisseries au lait sont des découvertes possibles. Les tables végétariennes restent accessibles. Nous tenons compte des allergies et sélectionnons des lieux adaptés : l’envie de goûter n’impose ni piment fort ni alimentation inhabituelle à chaque repas.\"}",
      "created_at": "2026-10-19T10:22:39.000Z",
      "updated_at": "2026-10-19T10:25:42.000Z"
    },
    {
      "id": 756,
      "setting_key": "page_gange_spiritualite_theme_saveurs",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"creditLink\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"5px 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T10:25:42.000Z",
      "updated_at": "2026-10-19T10:25:42.000Z"
    },
    {
      "id": 759,
      "setting_key": "page_gange_spiritualite_vie_locale",
      "setting_value": "{\"title\":\"Approcher les rites et la vie des quartiers.\",\"image1\":\"/culture-gange-spiritualite-1200.webp\",\"image1Alt\":\"Un artisan de Kumartuli prépare les statues de Durga à Kolkata.\",\"caption1\":\"Un artisan de Kumartuli prépare les statues de Durga à Kolkata.\",\"creditText1\":\"Photo : Mike Prince · CC BY 2.0 · format WebP\",\"creditLink1\":\"https://commons.wikimedia.org/wiki/File:Durga_Idols_at_Kumartuli_(16372138401).jpg\",\"image2\":\"\",\"image2Alt\":\"\",\"caption2\":\"\",\"desc1\":\"Varanasi est connue pour ses soieries et ses traditions musicales. Une visite d’atelier aide à comprendre les techniques, les temps de fabrication et les conditions du travail. À Kolkata, littérature, cafés, ateliers et quartiers commerçants permettent de voir une ville actuelle autant qu’un patrimoine colonial. Les rencontres sont choisies en fonction de vos intérêts et de l’accord de ceux qui accueillent.\",\"desc2\":\"Sur les ghats, certains gestes relèvent de la prière, d’autres du deuil ou de la vie quotidienne. Les crémations ne sont pas un spectacle ; ne photographiez pas les personnes endeuillées ni les rites funéraires. Demandez l’autorisation pour les portraits et suivez les règles des temples. Notre rôle est de donner des clés de compréhension sans vous imposer une croyance ou mettre en scène l’intimité des habitants.\"}",
      "created_at": "2026-10-19T10:29:54.000Z",
      "updated_at": "2026-11-07T07:52:46.000Z"
    },
    {
      "id": 760,
      "setting_key": "page_gange_spiritualite_theme_vie_locale",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo1\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"image1\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption1\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"photo2\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"image2\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption2\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T10:29:54.000Z",
      "updated_at": "2026-10-19T10:29:54.000Z"
    },
    {
      "id": 763,
      "setting_key": "page_gange_spiritualite_preparer",
      "setting_value": "{\"title\":\"Composer un voyage cohérent.\",\"desc1\":\"Octobre à mars est souvent adapté aux villes des plaines, tandis que Rishikesh demande aussi de tenir compte des conditions de l’Uttarakhand. Les mois d’été peuvent être très chauds ; la mousson change le niveau du fleuve et les possibilités de navigation. Brouillard hivernal, grands rassemblements et fêtes peuvent modifier déplacements et visites. Chaque étape a ses contraintes propres.\",\"desc2\":\"Une semaine à une dizaine de jours peut se concentrer sur Rishikesh, Haridwar et Varanasi, selon les liaisons. Pour aller jusqu’à Patna et Kolkata, une durée plus généreuse permet de garder des journées de découverte. Le programme « Aux sources du Gange » est une introduction aux villes du haut cours : il ne comprend pas automatiquement le glacier de Gaumukh. Une vraie approche des sources en montagne demande une proposition distincte.\"}",
      "created_at": "2026-10-19T10:32:49.000Z",
      "updated_at": "2026-10-19T10:32:49.000Z"
    },
    {
      "id": 764,
      "setting_key": "page_gange_spiritualite_theme_preparer",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T10:32:49.000Z",
      "updated_at": "2026-10-19T10:32:49.000Z"
    },
    {
      "id": 767,
      "setting_key": "page_gange_spiritualite_reperes",
      "setting_value": "{\"title\":\"Pour approfondir votre découverte.\",\"desc\":\"Ces repères s’appuient notamment sur les organismes publics du tourisme et du patrimoine. Les accès, les horaires et les conditions saisonnières sont vérifiés pour votre parcours.\",\"links\":[{\"label\":\"Le cours du Gange\",\"url\":\"https://nmcg.nic.in/courseofganga.aspx\",\"external\":true},{\"label\":\"Rishikesh\",\"url\":\"https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh\",\"external\":true},{\"label\":\"Varanasi\",\"url\":\"https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi\",\"external\":true},{\"label\":\"Kolkata\",\"url\":\"https://www.incredibleindia.gov.in/en/west-bengal/kolkata\",\"external\":true},{\"label\":\"Quand partir en Inde ?\",\"url\":\"/quand-partir-inde\",\"external\":false},{\"label\":\"Conseils pratiques pour votre voyage\",\"url\":\"/conseils-pratiques\",\"external\":false}]}",
      "created_at": "2026-10-19T10:35:36.000Z",
      "updated_at": "2026-10-19T10:35:36.000Z"
    },
    {
      "id": 768,
      "setting_key": "page_gange_spiritualite_theme_reperes",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f5f6f3\",\"margin\":\"0px\",\"padding\":\"30px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"28px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"nav\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"gap\":\"8px 20px\"},\"link\":{\"color\":\"#4d5754\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"10px 0\"}}",
      "created_at": "2026-10-19T10:35:36.000Z",
      "updated_at": "2026-10-19T10:35:36.000Z"
    },
    {
      "id": 769,
      "setting_key": "page_gange_spiritualite_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Rishikesh%20%C2%B7%20Varanasi%20%C2%B7%20Bengale\"}",
      "created_at": "2026-10-19T10:38:27.000Z",
      "updated_at": "2026-10-19T10:38:27.000Z"
    },
    {
      "id": 770,
      "setting_key": "page_gange_spiritualite_theme_cta",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"70px 7% 80px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"0px\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"center\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2.5px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#193e35\",\"backgroundColor\":\"\",\"fontSize\":\"48px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.5px\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.75\",\"margin\":\"18px 0 25px\",\"padding\":\"0px\"},\"button\":{\"color\":\"#193e35\",\"backgroundColor\":\"#c5a059\",\"fontSize\":\"13px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"14px 28px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"auto\",\"height\":\"auto\"}}",
      "created_at": "2026-10-19T10:38:27.000Z",
      "updated_at": "2026-10-19T10:40:52.000Z"
    },
    {
      "id": 774,
      "setting_key": "page_gange_spiritualite_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title_start\":\"Pourquoi voyager \",\"title_em\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"box1_title\":\"Experts locaux\",\"box1_desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"box2_title\":\"Voyages sur mesure\",\"box2_desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"box3_title\":\"Guides privés\",\"box3_desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"box4_title\":\"Assistance voyage 24h/24 et 7j/7\",\"box4_desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\"}",
      "created_at": "2026-10-19T10:42:49.000Z",
      "updated_at": "2026-10-19T10:42:49.000Z"
    },
    {
      "id": 775,
      "setting_key": "page_gange_spiritualite_theme_why",
      "setting_value": "{\"section\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"0px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0 0 30px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"eyebrow\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2.5px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"43px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.16\",\"margin\":\"0px\",\"padding\":\"0px\"},\"titleEm\":{\"color\":\"#123f35\",\"fontStyle\":\"italic\",\"fontWeight\":\"400\"},\"link\":{\"color\":\"#99533f\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0 0 8px\"},\"grid\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"gap\":\"22px\"},\"article\":{\"backgroundColor\":\"#303637\",\"margin\":\"0px\",\"padding\":\"28px 24px 32px\",\"border\":\"1px solid #4a5051\",\"borderRadius\":\"16px\"},\"illustration\":{\"width\":\"80px\",\"height\":\"74px\",\"margin\":\"0 auto 16px\",\"padding\":\"0px\",\"borderRadius\":\"0px\"},\"boxTitle\":{\"color\":\"#ffffff\",\"backgroundColor\":\"\",\"fontSize\":\"22px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 12px\",\"padding\":\"0px\"},\"boxDesc\":{\"color\":\"#e2ded6\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"center\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.75\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T10:42:50.000Z",
      "updated_at": "2026-10-19T10:43:22.000Z"
    },
    {
      "id": 777,
      "setting_key": "circuit_sources_gange_hero",
      "setting_value": "{\"eyebrow\":\"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE\",\"title\":\"Aux sources du Gange\",\"desc\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\",\"subtitle\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\",\"image\":\"/varanasi-opt-1600.webp\"}",
      "created_at": "2026-10-19T11:06:24.000Z",
      "updated_at": "2026-11-07T09:27:54.000Z"
    },
    {
      "id": 778,
      "setting_key": "circuit_sources_gange_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"-102px 0 0 0\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"620px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"0px\",\"padding\":\"0px\"},\"breadcrumbs\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"\",\"maxWidth\":\"900px\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"68px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-19T11:06:24.000Z",
      "updated_at": "2026-10-19T11:06:24.000Z"
    },
    {
      "id": 783,
      "setting_key": "circuit_sources_gange_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-19T11:16:45.000Z",
      "updated_at": "2026-10-19T11:16:45.000Z"
    },
    {
      "id": 784,
      "setting_key": "circuit_sources_gange_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-19T11:16:45.000Z",
      "updated_at": "2026-10-19T11:16:45.000Z"
    },
    {
      "id": 785,
      "setting_key": "circuit_sources_gange_facts",
      "setting_value": "{\"label1\":\"RYTHME\",\"value1\":\"Culture & spiritualité\",\"label2\":\"PARCOURS\",\"value2\":\"Delhi · Rishikesh · Haridwar · Varanasi\",\"label3\":\"FORMULE\",\"value3\":\"Sur mesure · devis personnalisé\"}",
      "created_at": "2026-10-19T11:19:17.000Z",
      "updated_at": "2026-10-19T11:31:03.000Z"
    },
    {
      "id": 786,
      "setting_key": "circuit_sources_gange_theme_facts",
      "setting_value": "{\"section\":{\"backgroundColor\":\"##303637\",\"margin\":\"0px\",\"padding\":\"24px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"gap\":\"30px\",\"width\":\"100%\"},\"item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"textAlign\":\"left\"},\"label\":{\"color\":\"#e8c28a\",\"fontSize\":\"9px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"1.4px\",\"lineHeight\":\"1.6\",\"textTransform\":\"uppercase\",\"margin\":\"0 0 4px\"},\"value\":{\"color\":\"#fff8e9\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\"},\"icon\":{\"color\":\"#e8c28a\",\"width\":\"20px\",\"height\":\"20px\"}}",
      "created_at": "2026-10-19T11:19:17.000Z",
      "updated_at": "2026-10-19T11:32:14.000Z"
    },
    {
      "id": 795,
      "setting_key": "circuit_sources_gange_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-10-19T11:35:33.000Z",
      "updated_at": "2026-10-19T11:35:33.000Z"
    },
    {
      "id": 796,
      "setting_key": "circuit_sources_gange_theme_chapters",
      "setting_value": "{\"nav\":{},\"link\":{},\"ctaLink\":{}}",
      "created_at": "2026-10-19T11:35:33.000Z",
      "updated_at": "2026-10-19T11:45:35.000Z"
    },
    {
      "id": 801,
      "setting_key": "circuit_sources_gange_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne son caractère au parcours.\",\"item1Number\":\"01\",\"item1Text\":\"Les rives du Gange à Rishikesh\",\"item2Number\":\"02\",\"item2Text\":\"Les traditions vivantes de Haridwar\",\"item3Number\":\"03\",\"item3Text\":\"Les ghats et les ruelles de Varanasi\",\"items\":[{\"num\":\"01\",\"title\":\"Les rives du Gange à Rishikesh\",\"desc\":\"\"},{\"num\":\"02\",\"title\":\"Les traditions vivantes de Haridwar\",\"desc\":\"\"},{\"num\":\"03\",\"title\":\"Les traditions vivantes de Haridwar\",\"desc\":\"\"}]}",
      "created_at": "2026-10-19T11:51:04.000Z",
      "updated_at": "2026-10-19T11:51:04.000Z"
    },
    {
      "id": 802,
      "setting_key": "circuit_sources_gange_theme_highlights",
      "setting_value": "{\"section\":{},\"leftCol\":{},\"eyebrow\":{},\"title\":{},\"list\":{},\"item\":{},\"itemNumber\":{},\"itemTitle\":{}}",
      "created_at": "2026-10-19T11:51:04.000Z",
      "updated_at": "2026-10-19T11:57:41.000Z"
    },
    {
      "id": 803,
      "setting_key": "circuit_sources_gange_fil_voyage",
      "setting_value": "{\"title\":\"L’esprit du voyage.\",\"desc1\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\",\"desc2\":\"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.\",\"route\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\",\"desc\":\"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.\"}",
      "created_at": "2026-10-19T11:54:59.000Z",
      "updated_at": "2026-10-19T11:54:59.000Z"
    },
    {
      "id": 804,
      "setting_key": "circuit_sources_gange_theme_fil_voyage",
      "setting_value": "{\"section\":{},\"title\":{},\"contentCol\":{},\"route\":{},\"desc\":{}}",
      "created_at": "2026-10-19T11:54:59.000Z",
      "updated_at": "2026-10-19T11:57:41.000Z"
    },
    {
      "id": 807,
      "setting_key": "circuit_sources_gange_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Les villes sacrées au rythme du fleuve\",\"desc1\":\"Les temps de découverte sont adaptés aux usages des lieux de culte. Les cérémonies se vivent avec respect ; leur déroulement dépend de la vie locale.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-19T12:12:47.000Z",
      "updated_at": "2026-10-19T12:13:31.000Z"
    },
    {
      "id": 808,
      "setting_key": "circuit_sources_gange_theme_rythme",
      "setting_value": "{\"section\":{},\"leftCol\":{},\"eyebrow\":{},\"title\":{},\"contentCol\":{},\"desc1\":{},\"desc2\":{}}",
      "created_at": "2026-10-19T12:12:47.000Z",
      "updated_at": "2026-10-19T12:12:47.000Z"
    },
    {
      "id": 810,
      "setting_key": "circuit_sources_gange_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link1Url\":\"/quand-partir-inde\",\"link2Text\":\"Comprendre l’accompagnement\",\"link2Url\":\"/voyage-chauffeur\",\"link3Text\":\"Préparer le départ\",\"link3Url\":\"/conseils-pratiques\"}",
      "created_at": "2026-10-19T12:17:23.000Z",
      "updated_at": "2026-10-19T12:17:23.000Z"
    },
    {
      "id": 811,
      "setting_key": "circuit_sources_gange_theme_advice",
      "setting_value": "{\"section\":{},\"eyebrow\":{},\"desc\":{},\"nav\":{},\"link\":{}}",
      "created_at": "2026-10-19T12:17:23.000Z",
      "updated_at": "2026-10-19T12:17:23.000Z"
    },
    {
      "id": 814,
      "setting_key": "circuit_sources_gange_programme",
      "setting_value": "{\"eyebrow\":\"LES GRANDES ÉTAPES\",\"title\":\"Un fil conducteur. \",\"titleEm\":\"Votre liberté.\",\"desc\":\"Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.\",\"ctaText\":\"\",\"ctaLink\":\"\",\"days\":[{\"dayNumber\":\"01\",\"title\":\"Delhi\",\"desc\":\"Une arrivée accompagnée et une première découverte de la capitale.\",\"night\":\"\"},{\"dayNumber\":\"02\",\"title\":\"Rishikesh\",\"desc\":\"Promenades sur les rives du Gange, temps libre et rencontres autour des traditions du yoga.\",\"night\":\"\"},{\"dayNumber\":\"03\",\"title\":\"Haridwar\",\"desc\":\"Observer les rituels publics avec un accompagnateur et respecter les espaces réservés aux pratiquants.\",\"night\":\"\"},{\"dayNumber\":\"04\",\"title\":\"Varanasi\",\"desc\":\"Découvrir la ville au lever du jour, ses ruelles et ses ghats. Les déplacements entre régions sont choisis avec vous.\",\"night\":\"\"}],\"steps\":[{\"num\":\"01\",\"title\":\"Delhi\",\"desc\":\"Une arrivée accompagnée et une première découverte de la capitale.\"},{\"num\":\"02\",\"title\":\"Rishikesh\",\"desc\":\"Promenades sur les rives du Gange, temps libre et rencontres autour des traditions du yoga.\"},{\"num\":\"03\",\"title\":\"Haridwar\",\"desc\":\"Observer les rituels publics avec un accompagnateur et respecter les espaces réservés aux pratiquants.\"},{\"num\":\"04\",\"title\":\"Varanasi\",\"desc\":\"Découvrir la ville au lever du jour, ses ruelles et ses ghats. Les déplacements entre régions sont choisis avec vous.\"}]}",
      "created_at": "2026-10-19T12:22:50.000Z",
      "updated_at": "2026-10-19T12:22:50.000Z"
    },
    {
      "id": 815,
      "setting_key": "circuit_sources_gange_theme_programme",
      "setting_value": "{\"section\":{},\"leftCol\":{},\"eyebrow\":{},\"title\":{},\"cta\":{},\"nav\":{},\"navItem\":{},\"navItemNumber\":{},\"rightCol\":{},\"dayItem\":{},\"daySummary\":{},\"dayNumber\":{},\"dayTitle\":{},\"dayToggle\":{},\"dayDesc\":{},\"dayNight\":{}}",
      "created_at": "2026-10-19T12:22:50.000Z",
      "updated_at": "2026-10-19T12:22:50.000Z"
    },
    {
      "id": 816,
      "setting_key": "circuit_sources_gange_organisation",
      "setting_value": "{\"title\":\"Ce que nous choisissons ensemble.\",\"desc1\":\"Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.\",\"desc2\":\"Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite.\"}",
      "created_at": "2026-10-20T05:33:16.000Z",
      "updated_at": "2026-10-20T05:33:16.000Z"
    },
    {
      "id": 817,
      "setting_key": "circuit_sources_gange_theme_organisation",
      "setting_value": "{\"section\":{},\"title\":{},\"contentCol\":{},\"desc1\":{},\"desc2\":{}}",
      "created_at": "2026-10-20T05:33:16.000Z",
      "updated_at": "2026-10-20T05:33:16.000Z"
    },
    {
      "id": 818,
      "setting_key": "circuit_sources_gange_logistics",
      "setting_value": "{\"block1_eyebrow\":\"HÉBERGEMENTS\",\"block1_title\":\"Des adresses à votre image.\",\"block1_desc\":\"Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.\",\"block2_eyebrow\":\"ACCOMPAGNEMENT\",\"block2_title\":\"La bonne présence.\",\"block2_desc\":\"Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.\",\"block3_eyebrow\":\"BUDGET & PRESTATIONS\",\"block3_title\":\"Une proposition détaillée.\",\"block3_desc\":\"Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation.\"}",
      "created_at": "2026-10-20T05:37:41.000Z",
      "updated_at": "2026-10-20T05:39:37.000Z"
    },
    {
      "id": 819,
      "setting_key": "circuit_sources_gange_theme_logistics",
      "setting_value": "{\"section\":{},\"card\":{},\"eyebrow\":{},\"title\":{},\"desc\":{}}",
      "created_at": "2026-10-20T05:37:41.000Z",
      "updated_at": "2026-10-20T05:37:41.000Z"
    },
    {
      "id": 823,
      "setting_key": "circuit_sources_gange_faq",
      "setting_value": "{\"eyebrow\":\"AVANT DE CHOISIR\",\"title\":\"Questions pour préparer ce voyage.\",\"bottomLinkText\":\"Toutes les questions fréquentes →\",\"bottomLinkUrl\":\"/faq\",\"items\":[{\"question\":\"Peut-on modifier les étapes et la durée ?\",\"answer\":\"Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.\",\"q\":\"Peut-on modifier les étapes et la durée ?\",\"a\":\"Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.\"},{\"question\":\"Comment choisir nos hébergements ?\",\"answer\":\"Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.\",\"q\":\"Comment choisir nos hébergements ?\",\"a\":\"Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.\"},{\"question\":\"Comment connaître le prix et les prestations ?\",\"answer\":\"Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.\",\"q\":\"Comment connaître le prix et les prestations ?\",\"a\":\"Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.\"}]}",
      "created_at": "2026-10-20T05:45:29.000Z",
      "updated_at": "2026-10-20T05:45:29.000Z"
    },
    {
      "id": 824,
      "setting_key": "circuit_sources_gange_theme_faq",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"eyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.6px\",\"lineHeight\":\"1.75\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"40px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 25px\",\"padding\":\"0px\"},\"item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"18px 0\",\"border\":\"\",\"borderRadius\":\"0px\"},\"question\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"answer\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"18px 0 0\",\"padding\":\"0px\"},\"linkWrap\":{\"backgroundColor\":\"transparent\",\"margin\":\"25px 0 0\",\"padding\":\"0px\",\"textAlign\":\"left\"},\"bottomLink\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-20T05:45:29.000Z",
      "updated_at": "2026-11-07T09:37:50.000Z"
    },
    {
      "id": 825,
      "setting_key": "circuit_sources_gange_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"linkText\":\"Toute notre collection →\",\"linkUrl\":\"/voyages\",\"journeys\":[{\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Vers le Ladakh, par la route\",\"desc\":\"Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/ladakh-route\",\"linkUrl\":\"/ladakh-route\"},{\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Ladakh, l’essentiel\",\"desc\":\"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/ladakh-essentiel\",\"linkUrl\":\"/ladakh-essentiel\"},{\"image\":\"/jaipur-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/rajasthan\",\"linkUrl\":\"/rajasthan\"}],\"items\":[{\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Vers le Ladakh, par la route\",\"desc\":\"Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/ladakh-route\",\"linkUrl\":\"/ladakh-route\"},{\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Ladakh, l’essentiel\",\"desc\":\"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/ladakh-essentiel\",\"linkUrl\":\"/ladakh-essentiel\"},{\"image\":\"/jaipur-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/rajasthan\",\"linkUrl\":\"/rajasthan\"}]}",
      "created_at": "2026-10-20T05:54:00.000Z",
      "updated_at": "2026-11-07T09:38:12.000Z"
    },
    {
      "id": 826,
      "setting_key": "circuit_sources_gange_theme_related_journeys",
      "setting_value": "{\"section\":{},\"heading\":{},\"headerEyebrow\":{},\"headerTitle\":{},\"headerLink\":{},\"grid\":{},\"card\":{},\"image\":{},\"cardContent\":{},\"cardEyebrow\":{},\"cardTitle\":{},\"cardDesc\":{},\"cardLink\":{}}",
      "created_at": "2026-10-20T05:54:00.000Z",
      "updated_at": "2026-10-20T05:54:00.000Z"
    },
    {
      "id": 827,
      "setting_key": "circuit_sources_gange_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Aux%20sources%20du%20Gange\"}",
      "created_at": "2026-10-20T05:57:30.000Z",
      "updated_at": "2026-10-20T05:57:30.000Z"
    },
    {
      "id": 828,
      "setting_key": "circuit_sources_gange_theme_cta",
      "setting_value": "{\"section\":{},\"eyebrow\":{},\"title\":{},\"desc\":{},\"button\":{}}",
      "created_at": "2026-10-20T05:57:30.000Z",
      "updated_at": "2026-10-20T05:57:30.000Z"
    },
    {
      "id": 829,
      "setting_key": "circuit_sources_gange_why_indeora",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleHighlight\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"features\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"illustrationClass\":\"why-illustration-1\",\"icon\":\"/why-icon-local.svg\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"illustrationClass\":\"why-illustration-2\",\"icon\":\"/why-icon-tailored.svg\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"illustrationClass\":\"why-illustration-3\",\"icon\":\"/why-icon-guides.svg\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"illustrationClass\":\"why-illustration-4\",\"icon\":\"/why-icon-assistance.svg\"}]}",
      "created_at": "2026-10-20T06:00:43.000Z",
      "updated_at": "2026-10-20T06:00:43.000Z"
    },
    {
      "id": 830,
      "setting_key": "circuit_sources_gange_theme_why_indeora",
      "setting_value": "{\"section\":{},\"heading\":{},\"headerEyebrow\":{},\"headerTitle\":{},\"headerLink\":{},\"grid\":{},\"card\":{},\"icon\":{},\"cardTitle\":{},\"cardDesc\":{}}",
      "created_at": "2026-10-20T06:00:43.000Z",
      "updated_at": "2026-10-20T06:00:43.000Z"
    },
    {
      "id": 834,
      "setting_key": "circuit_gange_bengale_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-20T06:28:28.000Z",
      "updated_at": "2026-10-20T06:28:28.000Z"
    },
    {
      "id": 835,
      "setting_key": "circuit_gange_bengale_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-20T06:28:29.000Z",
      "updated_at": "2026-10-20T06:29:04.000Z"
    },
    {
      "id": 838,
      "setting_key": "circuit_gange_bengale_facts",
      "setting_value": "{\"label1\":\"RYTHME\",\"value1\":\"Un fil culturel\",\"label2\":\"PARCOURS\",\"value2\":\"Varanasi · Patna · Kolkata\",\"label3\":\"FORMULE\",\"value3\":\"Sur mesure · devis personnalisé\"}",
      "created_at": "2026-10-20T06:33:21.000Z",
      "updated_at": "2026-10-20T06:33:21.000Z"
    },
    {
      "id": 839,
      "setting_key": "circuit_gange_bengale_theme_facts",
      "setting_value": "{\"section\":{},\"item\":{},\"label\":{},\"value\":{},\"icon\":{}}",
      "created_at": "2026-10-20T06:33:21.000Z",
      "updated_at": "2026-10-24T06:03:30.000Z"
    },
    {
      "id": 840,
      "setting_key": "circuit_gange_bengale_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne son caractère au parcours.\",\"items\":[{\"num\":\"01\",\"title\":\"Varanasi au lever du jour\",\"desc\":\"\"},{\"num\":\"02\",\"title\":\"Les étapes culturelles du Bihar\",\"desc\":\"\"},{\"num\":\"03\",\"title\":\"Les quartiers et les saveurs de Kolkata\",\"desc\":\"\"}]}",
      "created_at": "2026-10-20T06:33:47.000Z",
      "updated_at": "2026-10-20T06:33:47.000Z"
    },
    {
      "id": 844,
      "setting_key": "circuit_gange_bengale_fil_voyage",
      "setting_value": "{\"title\":\"L’esprit du voyage.\",\"desc1\":\"Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\",\"desc2\":\"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.\"}",
      "created_at": "2026-10-20T06:47:04.000Z",
      "updated_at": "2026-10-20T06:47:04.000Z"
    },
    {
      "id": 845,
      "setting_key": "circuit_gange_bengale_theme_fil_voyage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"38px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"gap\":\"7%\",\"width\":\"100%\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"40px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0px\",\"padding\":\"0px\"},\"contentCol\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\"},\"route\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 18px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-20T06:47:04.000Z",
      "updated_at": "2026-10-20T06:48:58.000Z"
    },
    {
      "id": 852,
      "setting_key": "circuit_gange_bengale_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Suivre un fleuve, traverser des cultures\",\"desc1\":\"Les liaisons entre Varanasi, Patna et Kolkata se définissent avec soin. Nous distinguons le temps consacré aux villes de celui nécessaire aux transports.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-20T06:53:51.000Z",
      "updated_at": "2026-10-20T06:53:51.000Z"
    },
    {
      "id": 853,
      "setting_key": "circuit_gange_bengale_theme_rythme",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffff\",\"margin\":\"0px\",\"padding\":\"45px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"gap\":\"7%\",\"width\":\"100%\"},\"leftCol\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\"},\"eyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.3px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"39px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0px\",\"padding\":\"0px\"},\"contentCol\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\"},\"desc1\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 18px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-20T06:53:51.000Z",
      "updated_at": "2026-10-20T06:56:29.000Z"
    },
    {
      "id": 859,
      "setting_key": "circuit_gange_bengale_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link1Url\":\"/quand-partir-inde\",\"link2Text\":\"Comprendre l’accompagnement\",\"link2Url\":\"/voyage-chauffeur\",\"link3Text\":\"Préparer le départ\",\"link3Url\":\"/conseils-pratiques\"}",
      "created_at": "2026-10-20T06:58:02.000Z",
      "updated_at": "2026-10-20T06:58:02.000Z"
    },
    {
      "id": 860,
      "setting_key": "circuit_gange_bengale_theme_advice",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"28px 7%\",\"border\":\"1px solid #d1c8b9\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"eyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.3px\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"12px 0\",\"padding\":\"0px\",\"maxWidth\":\"78ch\"},\"nav\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"gap\":\"12px 28px\"},\"link\":{\"color\":\"#7e6037\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.5\",\"margin\":\"0px\",\"padding\":\"8px 0\"}}",
      "created_at": "2026-10-20T06:58:02.000Z",
      "updated_at": "2026-10-20T06:58:02.000Z"
    },
    {
      "id": 862,
      "setting_key": "circuit_gange_bengale_programme",
      "setting_value": "{\"eyebrow\":\"LES GRANDES ÉTAPES\",\"title\":\"Un fil conducteur. \",\"titleEm\":\"Votre liberté.\",\"ctaText\":\"\",\"ctaLink\":\"\",\"desc\":\"Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.\",\"days\":[{\"dayNumber\":\"01\",\"title\":\"Varanasi\",\"desc\":\"Commencer par les ghats et les quartiers anciens, avec du temps pour regarder la ville vivre.\"},{\"dayNumber\":\"02\",\"title\":\"Patna & le Bihar\",\"desc\":\"Organiser les étapes selon vos intérêts pour l’histoire, les musées et les sites bouddhiques.\"},{\"dayNumber\":\"03\",\"title\":\"Kolkata\",\"desc\":\"Découvrir le patrimoine, les marchés et la cuisine bengalie avec un accompagnement local. Les trajets se répartissent entre route, train et avion selon le programme.\"}]}",
      "created_at": "2026-10-20T07:01:36.000Z",
      "updated_at": "2026-11-07T08:20:32.000Z"
    },
    {
      "id": 863,
      "setting_key": "circuit_gange_bengale_theme_programme",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"gap\":\"\",\"width\":\"\"},\"leftCol\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\"},\"eyebrow\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"title\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"cta\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"nav\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\"},\"navItem\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"margin\":\"\",\"padding\":\"\"},\"navItemNumber\":{\"color\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\"},\"rightCol\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\"},\"dayItem\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\"},\"daySummary\":{\"backgroundColor\":\"\",\"padding\":\"\",\"margin\":\"\",\"gap\":\"\"},\"dayNumber\":{\"color\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\"},\"dayTitle\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"dayToggle\":{\"color\":\"\",\"fontSize\":\"\"},\"dayDesc\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"dayNight\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"margin\":\"\",\"padding\":\"\"}}",
      "created_at": "2026-10-20T07:01:36.000Z",
      "updated_at": "2026-10-20T07:07:05.000Z"
    },
    {
      "id": 868,
      "setting_key": "circuit_gange_bengale_organisation",
      "setting_value": "{\"title\":\"Ce que nous choisissons ensemble.\",\"desc1\":\"Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.\",\"desc2\":\"Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite.\"}",
      "created_at": "2026-10-20T07:10:24.000Z",
      "updated_at": "2026-10-20T07:10:24.000Z"
    },
    {
      "id": 869,
      "setting_key": "circuit_gange_bengale_theme_organisation",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"padding\":\"\",\"margin\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"gap\":\"\",\"width\":\"\"},\"title\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"contentCol\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\"},\"desc1\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"desc2\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"}}",
      "created_at": "2026-10-20T07:10:24.000Z",
      "updated_at": "2026-10-20T07:10:24.000Z"
    },
    {
      "id": 870,
      "setting_key": "circuit_gange_bengale_logistics",
      "setting_value": "{\"card1Eyebrow\":\"HÉBERGEMENTS\",\"card1Title\":\"Des adresses à votre image.\",\"card1Desc\":\"Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.\",\"card2Eyebrow\":\"ACCOMPAGNEMENT\",\"card2Title\":\"La bonne présence.\",\"card2Desc\":\"Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.\",\"card3Eyebrow\":\"BUDGET & PRESTATIONS\",\"card3Title\":\"Une proposition détaillée.\",\"card3Desc\":\"Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation.\"}",
      "created_at": "2026-10-20T07:15:18.000Z",
      "updated_at": "2026-10-20T07:15:18.000Z"
    },
    {
      "id": 871,
      "setting_key": "circuit_gange_bengale_theme_logistics",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#30332f\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"gap\":\"27px\",\"width\":\"100%\"},\"card\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\"},\"eyebrow\":{\"color\":\"#ecc68d\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 14px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff7e8\",\"backgroundColor\":\"\",\"fontSize\":\"27px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.25\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4ebe5\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.8\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-20T07:15:18.000Z",
      "updated_at": "2026-11-07T08:25:14.000Z"
    },
    {
      "id": 873,
      "setting_key": "circuit_gange_bengale_faq",
      "setting_value": "{\"eyebrow\":\"AVANT DE CHOISIR\",\"title\":\"Questions pour préparer ce voyage.\",\"bottomLinkText\":\"Toutes les questions fréquentes →\",\"bottomLinkUrl\":\"/faq\",\"items\":[{\"question\":\"Peut-on modifier les étapes et la durée ?\",\"answer\":\"Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.\"},{\"question\":\"Comment choisir nos hébergements ?\",\"answer\":\"Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.\"},{\"question\":\"Comment connaître le prix et les prestations ?\",\"answer\":\"Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.\"}]}",
      "created_at": "2026-10-20T07:18:38.000Z",
      "updated_at": "2026-10-20T07:18:38.000Z"
    },
    {
      "id": 874,
      "setting_key": "circuit_gange_bengale_theme_faq",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"padding\":\"\",\"margin\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\"},\"eyebrow\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"title\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"item\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\"},\"question\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"lineHeight\":\"\",\"letterSpacing\":\"\",\"margin\":\"\",\"padding\":\"\"},\"answer\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"linkWrap\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"textAlign\":\"\"},\"bottomLink\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"}}",
      "created_at": "2026-10-20T07:18:38.000Z",
      "updated_at": "2026-10-20T07:18:38.000Z"
    },
    {
      "id": 876,
      "setting_key": "circuit_gange_bengale_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Aux sources du Gange\",\"desc\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\",\"image\":\"/varanasi-opt-960.webp\",\"link\":\"/sources-gange\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Sur les pas du Bouddha\",\"desc\":\"Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.\",\"image\":\"/varanasi-opt-960.webp\",\"link\":\"/sur-les-pas-bouddha\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"image\":\"/jaipur-opt-960.webp\",\"link\":\"/rajasthan\",\"linkText\":\"Découvrir le parcours →\"}]}",
      "created_at": "2026-10-20T07:21:57.000Z",
      "updated_at": "2026-11-07T08:30:50.000Z"
    },
    {
      "id": 877,
      "setting_key": "circuit_gange_bengale_theme_related_journeys",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#fbfaf7\",\"margin\":\"0px\",\"padding\":\"48px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0 0 30px\",\"padding\":\"0px\",\"gap\":\"20px\"},\"headerEyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.6px\",\"lineHeight\":\"1.75\",\"margin\":\"0px\",\"padding\":\"0px\"},\"headerTitle\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"40px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0px\",\"padding\":\"0px\"},\"headerLink\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"grid\":{\"gap\":\"28px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"card\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\"},\"image\":{\"width\":\"100%\",\"height\":\"240px\",\"objectFit\":\"cover\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"cardContent\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"22px 0 28px\"},\"cardEyebrow\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.3px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 10px\",\"padding\":\"0px\"},\"cardTitle\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"29px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"15px 0\",\"padding\":\"0px\"},\"cardDesc\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.8\",\"margin\":\"0 0 12px\",\"padding\":\"0px\"},\"cardLink\":{\"color\":\"#a64e37\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"500\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-20T07:21:57.000Z",
      "updated_at": "2026-10-20T07:22:07.000Z"
    },
    {
      "id": 880,
      "setting_key": "circuit_gange_bengale_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Du%20Gange%20au%20Bengale\"}",
      "created_at": "2026-10-20T07:24:57.000Z",
      "updated_at": "2026-10-20T07:24:57.000Z"
    },
    {
      "id": 881,
      "setting_key": "circuit_gange_bengale_theme_cta",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"padding\":\"\",\"margin\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"textAlign\":\"\"},\"eyebrow\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"title\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"desc\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"button\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\"}}",
      "created_at": "2026-10-20T07:24:57.000Z",
      "updated_at": "2026-10-20T07:24:57.000Z"
    },
    {
      "id": 884,
      "setting_key": "circuit_gange_bengale_why_indeora",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleHighlight\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"features\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"illustrationClass\":\"why-illustration-1\",\"icon\":\"/why-icon-local.svg\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"illustrationClass\":\"why-illustration-2\",\"icon\":\"/why-icon-tailored.svg\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"illustrationClass\":\"why-illustration-3\",\"icon\":\"/why-icon-guides.svg\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"illustrationClass\":\"why-illustration-4\",\"icon\":\"/why-icon-assistance.svg\"}]}",
      "created_at": "2026-10-20T07:28:08.000Z",
      "updated_at": "2026-10-20T07:28:08.000Z"
    },
    {
      "id": 885,
      "setting_key": "circuit_gange_bengale_theme_why_indeora",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"padding\":\"\",\"margin\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\"},\"heading\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"gap\":\"\"},\"headerEyebrow\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"headerTitle\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"headerLink\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"grid\":{\"gap\":\"\",\"margin\":\"\",\"padding\":\"\"},\"card\":{\"backgroundColor\":\"\",\"padding\":\"\",\"margin\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"textAlign\":\"\"},\"icon\":{\"width\":\"\",\"height\":\"\",\"borderRadius\":\"\",\"margin\":\"\",\"padding\":\"\",\"backgroundColor\":\"\"},\"cardTitle\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"cardDesc\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"}}",
      "created_at": "2026-10-20T07:28:08.000Z",
      "updated_at": "2026-10-20T08:03:54.000Z"
    },
    {
      "id": 907,
      "setting_key": "page_voyages_hero",
      "setting_value": "{\"eyebrow\":\"LA COLLECTION INDEORA\",\"title\":\"Des voyages.\",\"description\":\"Nos itinéraires sont des points de départ. Nous pouvons ajuster la durée, les étapes, les hébergements et les expériences.\",\"image\":\"/jaipur-opt-1600.webp\",\"imageAlt\":\"Le Hawa Mahal, façade du palais des Vents à Jaipur\",\"caption\":\"JAIPUR · RAJASTHAN\",\"breadcrumbHome\":\"Accueil\",\"breadcrumbCurrent\":\"Nos voyages\",\"titleItalic\":\"Votre façon de les vivre.\",\"desc\":\"Nos itinéraires sont des points de départ. Nous pouvons ajuster la durée, les étapes, les hébergements et les expériences.\"}",
      "created_at": "2026-10-20T09:42:53.000Z",
      "updated_at": "2026-11-23T05:40:27.000Z"
    },
    {
      "id": 910,
      "setting_key": "page_voyages_theme_regions",
      "setting_value": "{\"north\":{}}",
      "created_at": "2026-10-21T07:47:44.000Z",
      "updated_at": "2026-10-21T07:47:44.000Z"
    },
    {
      "id": 911,
      "setting_key": "page_voyages_cta",
      "setting_value": "{\"eyebrow\":\"IMAGINONS LA SUITE ENSEMBLE\",\"title\":\"Votre histoire reste à écrire.\",\"description\":\"Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.\",\"buttonText\":\"PARLONS DE VOTRE VOYAGE\",\"buttonLink\":\"/creer-mon-voyage\",\"theme\":{}}",
      "created_at": "2026-10-21T08:02:43.000Z",
      "updated_at": "2026-10-21T08:03:45.000Z"
    },
    {
      "id": 914,
      "setting_key": "page_voyages_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleHighlight\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"cards\":[{\"title\":\"Experts locaux\",\"description\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"icon\":\"/why-icon-local.svg\"},{\"title\":\"Voyages sur mesure\",\"description\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"icon\":\"/why-icon-tailored.svg\"},{\"title\":\"Guides privés\",\"description\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"icon\":\"/why-icon-guides.svg\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"description\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"icon\":\"/why-icon-assistance.svg\"}],\"theme\":{}}",
      "created_at": "2026-10-21T08:21:13.000Z",
      "updated_at": "2026-10-21T08:35:05.000Z"
    },
    {
      "id": 918,
      "setting_key": "page_voyages_showcase",
      "setting_value": "{\"filterCaption\":\"Nos voyages personnalisés pour vous\",\"eyebrow\":\"L’INDE, À VOTRE RYTHME\",\"title\":\"Une collection.\\nMille façons de voyager.\",\"description\":\"Choisissez un itinéraire, puis imaginons ensemble la façon de le vivre.\",\"trips\":[{\"href\":\"/rajasthan\",\"category\":\"north\",\"image\":\"/jaipur-opt-960.webp\",\"eyebrow\":\"15 jours · Rajasthan\",\"title\":\"De palais en villages\",\"description\":\"Une première traversée des palais, lacs et villages.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/parfums-du-sud\",\"category\":\"south\",\"image\":\"/kerala-opt-960.webp\",\"eyebrow\":\"12 jours · Sud\",\"title\":\"Les parfums du Sud\",\"description\":\"Du Tamil Nadu aux backwaters.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/triangle-or-tigres\",\"category\":\"north\",\"image\":\"/taj-opt-960.webp\",\"eyebrow\":\"9 jours · Nord\",\"title\":\"Le Taj Mahal & les tigres\",\"description\":\"Patrimoine, safari et Rajasthan rural.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/rajasthan-rural\",\"category\":\"north\",\"image\":\"/jaipur-opt-960.webp\",\"eyebrow\":\"18 jours suggérés\",\"title\":\"Le Rajasthan, à hauteur de village\",\"description\":\"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/karnataka\",\"category\":\"south\",\"image\":\"/artisan-reference-opt-946.webp\",\"eyebrow\":\"Durée à ajuster\",\"title\":\"Le Karnataka, terres de royaumes\",\"description\":\"Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/ladakh-route\",\"category\":\"mountain\",\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"Un voyage d’altitude\",\"title\":\"Vers le Ladakh, par la route\",\"description\":\"Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/ladakh-essentiel\",\"category\":\"mountain\",\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"Lentement, en altitude\",\"title\":\"Le Ladakh, l’essentiel\",\"description\":\"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/sources-gange\",\"category\":\"culture\",\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"Culture & spiritualité\",\"title\":\"Aux sources du Gange\",\"description\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/gange-bengale\",\"category\":\"culture\",\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"Un fil culturel\",\"title\":\"Du Gange au Bengale\",\"description\":\"Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/kerala-bien-etre\",\"category\":\"south\",\"image\":\"/kerala-opt-960.webp\",\"eyebrow\":\"Nature & bien-être\",\"title\":\"Le Kerala, prendre soin autrement\",\"description\":\"Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/sur-les-pas-bouddha\",\"category\":\"culture\",\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"Patrimoine & contemplation\",\"title\":\"Sur les pas du Bouddha\",\"description\":\"Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.\",\"link\":\"Découvrir ce voyage\"}]}",
      "created_at": "2026-10-21T08:23:53.000Z",
      "updated_at": "2026-11-23T05:41:49.000Z"
    },
    {
      "id": 922,
      "setting_key": "page_voyages_regions",
      "setting_value": "{\"northTitle\":\"Nord & Rajasthan\",\"northDesc\":\"Forteresses, cités royales et villages intemporels, un Rajasthan aux multiples visages.\",\"southTitle\":\"Inde du Sud\",\"southDesc\":\"Temples millénaires, paysages luxuriants et art de vivre, une Inde tout en douceur.\",\"mountainTitle\":\"Himalaya & Ladakh\",\"mountainDesc\":\"Grands espaces, monastères et lacs d’altitude, une autre idée du temps.\",\"cultureTitle\":\"Gange & cultures\",\"cultureDesc\":\"Villes sacrées, traditions vivantes et rencontres inspirantes, au fil du fleuve.\",\"trips\":[{\"href\":\"/rajasthan\",\"category\":\"north\",\"image\":\"/jaipur-opt-960.webp\",\"eyebrow\":\"15 jours · Rajasthan\",\"title\":\"De palais en villages\",\"description\":\"Une première traversée des palais, lacs et villages.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/parfums-du-sud\",\"category\":\"south\",\"image\":\"/kerala-opt-960.webp\",\"eyebrow\":\"12 jours · Sud\",\"title\":\"Les parfums du Sud\",\"description\":\"Du Tamil Nadu aux backwaters.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/triangle-or-tigres\",\"category\":\"north\",\"image\":\"/taj-opt-960.webp\",\"eyebrow\":\"9 jours · Nord\",\"title\":\"Le Taj Mahal & les tigres\",\"description\":\"Patrimoine, safari et Rajasthan rural.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/rajasthan-rural\",\"category\":\"north\",\"image\":\"/jaipur-opt-960.webp\",\"eyebrow\":\"18 jours suggérés\",\"title\":\"Le Rajasthan, à hauteur de village\",\"description\":\"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/karnataka\",\"category\":\"south\",\"image\":\"/artisan-reference-opt-946.webp\",\"eyebrow\":\"Durée à ajuster\",\"title\":\"Le Karnataka, terres de royaumes\",\"description\":\"Palais, caféiers et paysages de granit : un voyage du Karnataka jusqu’aux rivages de Goa.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/ladakh-route\",\"category\":\"mountain\",\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"Un voyage d’altitude\",\"title\":\"Vers le Ladakh, par la route\",\"description\":\"Une montée progressive vers les paysages himalayens, lorsque les routes sont ouvertes.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/ladakh-essentiel\",\"category\":\"mountain\",\"image\":\"/ladakh-opt-960.webp\",\"eyebrow\":\"Lentement, en altitude\",\"title\":\"Le Ladakh, l’essentiel\",\"description\":\"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/sources-gange\",\"category\":\"culture\",\"image\":\"/uploads/1795413293945-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png\",\"eyebrow\":\"Culture & spiritualité\",\"title\":\"Aux sources du Gange\",\"description\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/gange-bengale\",\"category\":\"culture\",\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"Un fil culturel\",\"title\":\"Du Gange au Bengale\",\"description\":\"Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/kerala-bien-etre\",\"category\":\"south\",\"image\":\"/kerala-opt-960.webp\",\"eyebrow\":\"Nature & bien-être\",\"title\":\"Le Kerala, prendre soin autrement\",\"description\":\"Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer.\",\"link\":\"Découvrir ce voyage\"},{\"href\":\"/sur-les-pas-bouddha\",\"category\":\"culture\",\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"Patrimoine & contemplation\",\"title\":\"Sur les pas du Bouddha\",\"description\":\"Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.\",\"link\":\"Découvrir ce voyage\"}]}",
      "created_at": "2026-10-21T08:24:56.000Z",
      "updated_at": "2026-11-23T05:54:55.000Z"
    },
    {
      "id": 934,
      "setting_key": "circuit_kerala_bien_etre_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-21T11:03:43.000Z",
      "updated_at": "2026-10-21T11:03:49.000Z"
    },
    {
      "id": 936,
      "setting_key": "circuit_kerala_bien_etre_facts",
      "setting_value": "{\"label1\":\"RYTHME\",\"value1\":\"Nature & bien-être\",\"label2\":\"PARCOURS\",\"value2\":\"Kochi · Backwaters · Marari\",\"label3\":\"FORMULE\",\"value3\":\"Sur mesure · devis personnalisé\"}",
      "created_at": "2026-10-21T11:05:15.000Z",
      "updated_at": "2026-10-21T11:05:22.000Z"
    },
    {
      "id": 939,
      "setting_key": "circuit_kerala_bien_etre_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-10-21T11:07:40.000Z",
      "updated_at": "2026-10-21T11:07:48.000Z"
    },
    {
      "id": 941,
      "setting_key": "circuit_kerala_bien_etre_fil_voyage",
      "setting_value": "{\"title\":\"L’esprit du voyage.\",\"desc1\":\"Un séjour paisible au Kerala, entre patrimoine, eau et bord de mer. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\",\"desc2\":\"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.\"}",
      "created_at": "2026-10-21T11:13:41.000Z",
      "updated_at": "2026-10-21T11:13:41.000Z"
    },
    {
      "id": 943,
      "setting_key": "circuit_kerala_bien_etre_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Faire une place au repos\",\"desc1\":\"Les journées libres et les déplacements courts donnent le ton du séjour. Tout programme de soins est défini avec l’établissement retenu, selon vos besoins et ses disponibilités.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-21T11:16:25.000Z",
      "updated_at": "2026-10-21T11:16:25.000Z"
    },
    {
      "id": 945,
      "setting_key": "circuit_kerala_bien_etre_programme",
      "setting_value": "{\"eyebrow\":\"LES GRANDES ÉTAPES\",\"title\":\"Un fil conducteur. \",\"titleEm\":\"Votre liberté.\",\"ctaText\":\"\",\"ctaLink\":\"\",\"desc\":\"Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.\",\"days\":[{\"dayNumber\":\"01\",\"title\":\"Kochi\",\"desc\":\"S’installer, explorer Fort Kochi et prendre le temps de découvrir ses quartiers.\"},{\"dayNumber\":\"02\",\"title\":\"Backwaters\",\"desc\":\"Choisir entre une navigation et une adresse au bord de l’eau. Le confort, la durée et les prestations sont précisés avant réservation.\"},{\"dayNumber\":\"03\",\"title\":\"Marari\",\"desc\":\"Terminer par quelques jours de repos. Les séances de yoga ou un séjour ayurvédique se discutent avec des professionnels qualifiés et ne constituent pas une promesse de traitement.\"}]}",
      "created_at": "2026-10-21T11:21:49.000Z",
      "updated_at": "2026-10-21T11:21:49.000Z"
    },
    {
      "id": 946,
      "setting_key": "circuit_sur_les_pas_bouddha_hero",
      "setting_value": "{\"eyebrow\":\"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE\",\"title\":\"Sur les pas du Bouddha\",\"subtitle\":\"Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.\",\"desc\":\"Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle.\",\"image\":\"/varanasi-opt-1600.webp\"}",
      "created_at": "2026-10-21T11:50:47.000Z",
      "updated_at": "2026-10-22T10:33:32.000Z"
    },
    {
      "id": 948,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"-102px 0 0 0\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"620px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"0px\",\"padding\":\"0px\",\"borderRadius\":\"\"},\"breadcrumbs\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"\",\"maxWidth\":\"900px\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"68px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-21T11:54:18.000Z",
      "updated_at": "2026-10-22T10:34:28.000Z"
    },
    {
      "id": 950,
      "setting_key": "circuit_sur_les_pas_bouddha_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-21T12:06:07.000Z",
      "updated_at": "2026-10-22T10:35:41.000Z"
    },
    {
      "id": 951,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-21T12:06:07.000Z",
      "updated_at": "2026-10-22T10:37:28.000Z"
    },
    {
      "id": 954,
      "setting_key": "circuit_sur_les_pas_bouddha_facts",
      "setting_value": "{\"label1\":\"RYTHME\",\"value1\":\"Patrimoine & contemplation\",\"label2\":\"PARCOURS\",\"value2\":\"Delhi · Bodhgaya · Varanasi · Sarnath · Agra · Delhi\",\"label3\":\"FORMULE\",\"value3\":\"Sur mesure · devis personnalisé\"}",
      "created_at": "2026-10-21T12:17:28.000Z",
      "updated_at": "2026-10-22T05:43:24.000Z"
    },
    {
      "id": 955,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_facts",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#303637\",\"margin\":\"0px\",\"padding\":\"24px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"gap\":\"30px\",\"width\":\"100%\"},\"item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"textAlign\":\"left\"},\"label\":{\"color\":\"#e8c28a\",\"fontSize\":\"9px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"1.4px\",\"lineHeight\":\"1.6\",\"textTransform\":\"uppercase\",\"margin\":\"0 0 4px\"},\"value\":{\"color\":\"#fff8e9\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\"},\"icon\":{\"color\":\"#e8c28a\",\"width\":\"20px\",\"height\":\"20px\"}}",
      "created_at": "2026-10-21T12:17:28.000Z",
      "updated_at": "2026-10-22T05:46:57.000Z"
    },
    {
      "id": 960,
      "setting_key": "circuit_sur_les_pas_bouddha_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-10-22T05:47:15.000Z",
      "updated_at": "2026-10-22T05:47:38.000Z"
    },
    {
      "id": 961,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_chapters",
      "setting_value": "{}",
      "created_at": "2026-10-22T05:47:15.000Z",
      "updated_at": "2026-10-22T06:03:47.000Z"
    },
    {
      "id": 964,
      "setting_key": "circuit_sur_les_pas_bouddha_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne \\nson caractère au parcours.\",\"item1Number\":\"01\",\"item1Text\":\"Les lieux de pèlerinage de Bodhgaya\",\"item2Number\":\"02\",\"item2Text\":\"Le patrimoine de Sarnath\",\"item3Number\":\"03\",\"item3Text\":\"Varanasi et une étape au Taj Mahal\"}",
      "created_at": "2026-10-22T05:54:53.000Z",
      "updated_at": "2026-10-22T06:04:17.000Z"
    },
    {
      "id": 966,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_highlights",
      "setting_value": "{}",
      "created_at": "2026-10-22T05:59:36.000Z",
      "updated_at": "2026-10-22T06:03:47.000Z"
    },
    {
      "id": 974,
      "setting_key": "circuit_sur_les_pas_bouddha_fil_voyage",
      "setting_value": "{\"title\":\"L’esprit du voyage.\",\"desc1\":\"Une traversée de lieux majeurs de la tradition bouddhique, ouverte à la découverte culturelle. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\",\"desc2\":\"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.\"}",
      "created_at": "2026-10-22T06:06:00.000Z",
      "updated_at": "2026-10-22T06:06:31.000Z"
    },
    {
      "id": 975,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_fil_voyage",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:06:00.000Z",
      "updated_at": "2026-10-22T06:06:31.000Z"
    },
    {
      "id": 980,
      "setting_key": "circuit_sur_les_pas_bouddha_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Un voyage de transmission\",\"desc1\":\"Donner du temps à Bodhgaya et Sarnath permet de découvrir les lieux au-delà d’une simple visite. Les moments de recueillement restent libres et respectent les usages locaux.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-22T06:08:55.000Z",
      "updated_at": "2026-10-22T06:09:36.000Z"
    },
    {
      "id": 982,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_rythme",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:09:07.000Z",
      "updated_at": "2026-10-22T06:09:36.000Z"
    },
    {
      "id": 985,
      "setting_key": "circuit_sur_les_pas_bouddha_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link1Url\":\"/quand-partir-inde\",\"link2Text\":\"Comprendre l’accompagnement\",\"link2Url\":\"/voyage-chauffeur\",\"link3Text\":\"Préparer le départ\",\"link3Url\":\"/conseils-pratiques\"}",
      "created_at": "2026-10-22T06:11:00.000Z",
      "updated_at": "2026-10-22T06:11:28.000Z"
    },
    {
      "id": 986,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_advice",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:11:00.000Z",
      "updated_at": "2026-10-22T06:11:28.000Z"
    },
    {
      "id": 989,
      "setting_key": "circuit_sur_les_pas_bouddha_programme",
      "setting_value": "{\"eyebrow\":\"LES GRANDES ÉTAPES\",\"title\":\"Un fil conducteur. \",\"titleEm\":\"Votre liberté.\",\"desc\":\"Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.\",\"days\":[{\"dayNumber\":\"01\",\"title\":\"Delhi & Bodhgaya\",\"desc\":\"Rejoindre Bodhgaya et découvrir les lieux de pèlerinage avec un guide.\"},{\"dayNumber\":\"02\",\"title\":\"Varanasi & Sarnath\",\"desc\":\"Relier la vie du Gange au patrimoine bouddhique de Sarnath, en conservant des temps de pause.\"},{\"dayNumber\":\"03\",\"title\":\"Agra & Delhi\",\"desc\":\"Ajouter une étape au Taj Mahal si vous souhaitez associer cette découverte au patrimoine moghol. Les vols et les trains se définissent selon vos dates.\"}]}",
      "created_at": "2026-10-22T06:12:59.000Z",
      "updated_at": "2026-10-22T06:13:59.000Z"
    },
    {
      "id": 990,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_programme",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:12:59.000Z",
      "updated_at": "2026-10-22T06:13:59.000Z"
    },
    {
      "id": 993,
      "setting_key": "circuit_sur_les_pas_bouddha_organisation",
      "setting_value": "{\"title\":\"Ce que nous choisissons ensemble.\",\"desc1\":\"Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.\",\"desc2\":\"Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite.\"}",
      "created_at": "2026-10-22T06:15:10.000Z",
      "updated_at": "2026-10-22T06:15:33.000Z"
    },
    {
      "id": 994,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_organisation",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:15:10.000Z",
      "updated_at": "2026-10-22T06:15:33.000Z"
    },
    {
      "id": 997,
      "setting_key": "circuit_sur_les_pas_bouddha_logistics",
      "setting_value": "{\"card1Eyebrow\":\"HÉBERGEMENTS\",\"card1Title\":\"Des adresses à votre image.\",\"card1Desc\":\"Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.\",\"card2Eyebrow\":\"ACCOMPAGNEMENT\",\"card2Title\":\"La bonne présence.\",\"card2Desc\":\"Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.\",\"card3Eyebrow\":\"BUDGET & PRESTATIONS\",\"card3Title\":\"Une proposition détaillée.\",\"card3Desc\":\"Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation.\"}",
      "created_at": "2026-10-22T06:16:51.000Z",
      "updated_at": "2026-10-22T06:17:33.000Z"
    },
    {
      "id": 998,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_logistics",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:16:51.000Z",
      "updated_at": "2026-10-22T06:17:33.000Z"
    },
    {
      "id": 1001,
      "setting_key": "circuit_sur_les_pas_bouddha_faq",
      "setting_value": "{\"eyebrow\":\"AVANT DE CHOISIR\",\"title\":\"Questions pour préparer ce voyage.\",\"items\":[{\"question\":\"Peut-on modifier les étapes et la durée ?\",\"answer\":\"Oui. Vous pouvez ajouter une nuit, réduire les étapes ou prévoir davantage de temps libre. Nous vérifions la cohérence des distances et des liaisons avant de vous proposer le nouveau parcours.\"},{\"question\":\"Comment choisir nos hébergements ?\",\"answer\":\"Nous parlons du style, du confort et de l’emplacement que vous recherchez. Les noms des établissements et les catégories de chambres retenues figurent dans la proposition, avec leurs disponibilités au moment de la réservation.\"},{\"question\":\"Comment connaître le prix et les prestations ?\",\"answer\":\"Partagez vos dates, le nombre de voyageurs et vos préférences. Votre devis détaille les transports, les visites, les accompagnements et les repas inclus, ainsi que les prestations à prévoir séparément.\"}],\"bottomLinkText\":\"Toutes les questions fréquentes →\",\"bottomLinkUrl\":\"/faq\"}",
      "created_at": "2026-10-22T06:19:00.000Z",
      "updated_at": "2026-10-22T06:19:22.000Z"
    },
    {
      "id": 1002,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_faq",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:19:00.000Z",
      "updated_at": "2026-10-22T06:19:22.000Z"
    },
    {
      "id": 1005,
      "setting_key": "circuit_sur_les_pas_bouddha_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires\\nà découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Aux sources du Gange\",\"desc\":\"Des contreforts de l’Himalaya aux ghats de Varanasi, un voyage pour observer et comprendre.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/sources-gange\"},{\"image\":\"/varanasi-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Du Gange au Bengale\",\"desc\":\"Suivre un fleuve de récits, de villes et de cultures jusqu’au Bengale.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/gange-bengale\"},{\"image\":\"/jaipur-opt-960.webp\",\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"linkText\":\"Découvrir le parcours →\",\"link\":\"/rajasthan\"}]}",
      "created_at": "2026-10-22T06:20:40.000Z",
      "updated_at": "2026-10-22T06:25:32.000Z"
    },
    {
      "id": 1006,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_related_journeys",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:20:40.000Z",
      "updated_at": "2026-10-22T06:21:02.000Z"
    },
    {
      "id": 1009,
      "setting_key": "circuit_sur_les_pas_bouddha_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Sur%20les%20pas%20du%20Bouddha\"}",
      "created_at": "2026-10-22T06:22:38.000Z",
      "updated_at": "2026-10-22T06:27:06.000Z"
    },
    {
      "id": 1010,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_cta",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:22:38.000Z",
      "updated_at": "2026-10-22T06:22:59.000Z"
    },
    {
      "id": 1018,
      "setting_key": "circuit_sur_les_pas_bouddha_why_indeora",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleHighlight\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"features\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"illustrationClass\":\"why-illustration-1\",\"icon\":\"/why-icon-local.svg\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"illustrationClass\":\"why-illustration-2\",\"icon\":\"/why-icon-tailored.svg\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"illustrationClass\":\"why-illustration-3\",\"icon\":\"/why-icon-guides.svg\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"illustrationClass\":\"why-illustration-4\",\"icon\":\"/why-icon-assistance.svg\"}]}",
      "created_at": "2026-10-22T06:28:54.000Z",
      "updated_at": "2026-10-22T06:29:17.000Z"
    },
    {
      "id": 1019,
      "setting_key": "circuit_sur_les_pas_bouddha_theme_why_indeora",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:28:54.000Z",
      "updated_at": "2026-10-22T06:29:17.000Z"
    },
    {
      "id": 1023,
      "setting_key": "circuit_rajasthan_rural_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"710px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"\",\"padding\":\"\",\"borderRadius\":\"\"},\"breadcrumbs\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"width\":\"\",\"maxWidth\":\"\"},\"eyebrow\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"title\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"},\"desc\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"textTransform\":\"\",\"letterSpacing\":\"\",\"lineHeight\":\"\",\"margin\":\"\",\"padding\":\"\"}}",
      "created_at": "2026-10-22T06:43:47.000Z",
      "updated_at": "2026-10-22T06:44:42.000Z"
    },
    {
      "id": 1027,
      "setting_key": "circuit_rajasthan_rural_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-22T06:51:10.000Z",
      "updated_at": "2026-10-22T06:51:39.000Z"
    },
    {
      "id": 1028,
      "setting_key": "circuit_rajasthan_rural_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-22T06:51:10.000Z",
      "updated_at": "2026-10-22T06:51:39.000Z"
    },
    {
      "id": 1032,
      "setting_key": "circuit_rajasthan_rural_theme_facts",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#303637\",\"margin\":\"0px\",\"padding\":\"24px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"gap\":\"30px\",\"width\":\"100%\"},\"item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"textAlign\":\"left\"},\"label\":{\"color\":\"#e8c28a\",\"fontSize\":\"9px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"1.4px\",\"lineHeight\":\"1.6\",\"textTransform\":\"uppercase\",\"margin\":\"0 0 4px\"},\"value\":{\"color\":\"#fff8e9\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\"},\"icon\":{\"color\":\"#e8c28a\",\"width\":\"20px\",\"height\":\"20px\"}}",
      "created_at": "2026-10-22T06:53:23.000Z",
      "updated_at": "2026-10-22T06:54:36.000Z"
    },
    {
      "id": 1036,
      "setting_key": "circuit_rajasthan_rural_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-10-22T06:55:41.000Z",
      "updated_at": "2026-10-22T06:55:59.000Z"
    },
    {
      "id": 1037,
      "setting_key": "circuit_rajasthan_rural_theme_chapters",
      "setting_value": "{\"nav\":{\"backgroundColor\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"gap\":\"\",\"width\":\"\"},\"link\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\"},\"ctaLink\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"letterSpacing\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\"}}",
      "created_at": "2026-10-22T06:55:41.000Z",
      "updated_at": "2026-10-22T07:07:56.000Z"
    },
    {
      "id": 1040,
      "setting_key": "circuit_rajasthan_rural_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne son caractère au parcours.\",\"item1Number\":\"01\",\"item1Text\":\"Le désert de Raisar et les villages\",\"item2Number\":\"02\",\"item2Text\":\"Les paysages de l’Aravalli\",\"item3Number\":\"03\",\"item3Text\":\"Bundi, les parcs et le Rajasthan rural\",\"items\":[{\"number\":\"01\",\"title\":\"Le désert de Raisar et les villages\"},{\"number\":\"02\",\"title\":\"Les paysages de l’Aravalli\"},{\"number\":\"03\",\"title\":\"Bundi, les parcs et le Rajasthan rural\"}]}",
      "created_at": "2026-10-22T06:57:45.000Z",
      "updated_at": "2026-10-22T07:12:04.000Z"
    },
    {
      "id": 1041,
      "setting_key": "circuit_rajasthan_rural_theme_highlights",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:57:45.000Z",
      "updated_at": "2026-10-22T07:05:04.000Z"
    },
    {
      "id": 1044,
      "setting_key": "circuit_rajasthan_rural_fil_voyage",
      "setting_value": "{\"title\":\"L’esprit du voyage.\",\"desc1\":\"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\",\"desc2\":\"Ce parcours est une idée de voyage privé en Inde, sans départ fixe. Hébergements, guides francophones, visites et transport sont définis dans votre proposition. Le prix dépend de vos dates, du nombre de voyageurs et des prestations retenues.\"}",
      "created_at": "2026-10-22T06:59:43.000Z",
      "updated_at": "2026-10-22T07:43:27.000Z"
    },
    {
      "id": 1045,
      "setting_key": "circuit_rajasthan_rural_theme_fil_voyage",
      "setting_value": "{}",
      "created_at": "2026-10-22T06:59:43.000Z",
      "updated_at": "2026-10-22T07:05:04.000Z"
    },
    {
      "id": 1050,
      "setting_key": "circuit_rajasthan_rural_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Les rencontres et la nature\",\"desc1\":\"Donner du temps aux villages et aux paysages. Les observations d’animaux dépendent des conditions et des possibilités locales ; elles ne sont jamais garanties.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-10-22T07:03:02.000Z",
      "updated_at": "2026-10-22T07:17:25.000Z"
    },
    {
      "id": 1059,
      "setting_key": "circuit_rajasthan_rural_theme_rythme",
      "setting_value": "{}",
      "created_at": "2026-10-22T07:05:04.000Z",
      "updated_at": "2026-10-22T07:17:25.000Z"
    },
    {
      "id": 1068,
      "setting_key": "circuit_rajasthan_rural_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link1Url\":\"/quand-partir-inde\",\"link2Text\":\"Comprendre l’accompagnement\",\"link2Url\":\"/voyage-chauffeur\",\"link3Text\":\"Préparer le départ\",\"link3Url\":\"/conseils-pratiques\"}",
      "created_at": "2026-10-22T07:19:10.000Z",
      "updated_at": "2026-10-22T07:19:30.000Z"
    },
    {
      "id": 1069,
      "setting_key": "circuit_rajasthan_rural_theme_advice",
      "setting_value": "{}",
      "created_at": "2026-10-22T07:19:10.000Z",
      "updated_at": "2026-10-22T07:19:30.000Z"
    },
    {
      "id": 1072,
      "setting_key": "circuit_rajasthan_rural_programme",
      "setting_value": "{\"eyebrow\":\"LES GRANDES ÉTAPES\",\"title\":\"Un fil conducteur. \",\"titleHighlight\":\"Votre liberte.\",\"desc\":\"Les nuits, les liaisons et le programme quotidien seront precises dans votre devis.\",\"ctaText\":\"\",\"ctaLink\":\"\",\"days\":[{\"number\":\"01\",\"title\":\"Delhi & Mandawa\",\"desc\":\"Arriver doucement puis rejoindre le Shekhawati et ses havelis peintes.\"},{\"number\":\"02\",\"title\":\"Raisar, Phalodi & Kheechan\",\"desc\":\"Traverser le désert, découvrir les villages et observer les oiseaux lorsque la saison s’y prête.\"},{\"number\":\"03\",\"title\":\"Bishnoi & Ranakpur\",\"desc\":\"Rencontrer les communautés locales avec un accompagnateur, puis rejoindre les collines de l’Aravalli. Une sortie nature se prépare selon les conditions et les disponibilités.\"},{\"number\":\"04\",\"title\":\"Udaipur, Chittorgarh & Menal\",\"desc\":\"Alterner les rives du lac, les forteresses et une halte à Menal pour donner de l’espace au voyage.\"},{\"number\":\"05\",\"title\":\"Bundi, Ranthambore & Pachewar\",\"desc\":\"Explorer Bundi, prévoir des safaris réservés à l’avance et retrouver le Rajasthan rural. L’observation des animaux reste aléatoire.\"},{\"number\":\"06\",\"title\":\"Jaipur, Bharatpur & Agra\",\"desc\":\"Terminer par Jaipur, une étape nature à Bharatpur selon la saison et le Taj Mahal, avant le retour à Delhi.\"}]}",
      "created_at": "2026-10-22T07:20:59.000Z",
      "updated_at": "2026-10-22T08:15:06.000Z"
    },
    {
      "id": 1073,
      "setting_key": "circuit_rajasthan_rural_theme_programme",
      "setting_value": "{}",
      "created_at": "2026-10-22T07:20:59.000Z",
      "updated_at": "2026-10-22T07:21:27.000Z"
    },
    {
      "id": 1076,
      "setting_key": "circuit_rajasthan_rural_organisation",
      "setting_value": "{\"title\":\"Ce que nous choisissons ensemble.\",\"desc1\":\"Votre catégorie d’hébergement, la place des visites guidées et les journées libres se construisent autour de vos habitudes. Vous pouvez privilégier les maisons de caractère, le confort contemporain ou une combinaison des deux.\",\"desc2\":\"Nous discutons aussi des distances, de la saison et des contraintes personnelles avant de confirmer le parcours. Les transports, repas, entrées, assurances et éventuels vols inclus seront détaillés dans la proposition écrite.\"}",
      "created_at": "2026-10-22T07:23:32.000Z",
      "updated_at": "2026-10-22T08:22:16.000Z"
    },
    {
      "id": 1077,
      "setting_key": "circuit_rajasthan_rural_theme_organisation",
      "setting_value": "{}",
      "created_at": "2026-10-22T07:23:32.000Z",
      "updated_at": "2026-10-22T07:23:53.000Z"
    },
    {
      "id": 1105,
      "setting_key": "circuit_rajasthan_rural_logistics",
      "setting_value": "{\"card1Eyebrow\":\"HÉBERGEMENTS\",\"card1Title\":\"Des adresses à votre image.\",\"card1Desc\":\"Le niveau de confort, le style et l’emplacement sont choisis avec vous. Les établissements retenus figurent dans votre proposition, sous réserve de disponibilité jusqu’à confirmation.\",\"card2Eyebrow\":\"ACCOMPAGNEMENT\",\"card2Title\":\"La bonne présence.\",\"card2Desc\":\"Chauffeur privé, guides pour les visites choisies et échanges en français avec notre équipe. Chaque rôle, la langue et les étapes accompagnées sont précisés au devis.\",\"card3Eyebrow\":\"BUDGET & PRESTATIONS\",\"card3Title\":\"Une proposition détaillée.\",\"card3Desc\":\"Le prix dépend de vos dates, du nombre de voyageurs et des prestations. Transports, repas, entrées et éventuels vols inclus sont identifiés avant validation.\"}",
      "created_at": "2026-10-22T08:21:58.000Z",
      "updated_at": "2026-10-22T08:54:18.000Z"
    },
    {
      "id": 1109,
      "setting_key": "circuit_rajasthan_rural_faq",
      "setting_value": "{\"eyebrow\":\"AVANT DE CHOISIR\",\"title\":\"Questions pour pr??parer ce voyage.\",\"bottomLinkText\":\"Toutes les questions fr??quentes ???\",\"bottomLinkUrl\":\"/faq\",\"items\":[{\"question\":\"Peut-on modifier les ??tapes et la dur??e ?\",\"answer\":\"Oui. Vous pouvez ajouter une nuit, r??duire les ??tapes ou pr??voir davantage de temps libre. Nous v??rifions la coh??rence des distances et des liaisons avant de vous proposer le nouveau parcours.\"},{\"question\":\"Quelle est la meilleure saison pour ce circuit ?\",\"answer\":\"Le circuit est con??u pour ??tre r??alis?? d'octobre ?? mars, lorsque les temp??ratures sont agr??ables. En ??t??, la chaleur peut ??tre intense. La mousson, de juillet ?? septembre, est d??conseill??e pour les zones d??sertiques.\"},{\"question\":\"Les safaris ?? Ranthambore sont-ils garantis ?\",\"answer\":\"Non. Les safaris en zone c??ur de parc sont soumis ?? tirage au sort et doivent ??tre r??serv??s des mois ?? l'avance. Nous vous conseillons sur les meilleures options et zones tampons disponibles.\"},{\"question\":\"Ce circuit convient-il aux familles avec enfants ?\",\"answer\":\"Oui, sous r??serve d'adapter le rythme. Nous pouvons all??ger les journ??es de trajet, privil??gier des h??bergements adapt??s et ajouter des activit??s adapt??es aux plus jeunes.\"}]}",
      "created_at": "2026-10-22T09:04:16.000Z",
      "updated_at": "2026-10-22T09:04:16.000Z"
    },
    {
      "id": 1110,
      "setting_key": "circuit_rajasthan_rural_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"De palais en villages.\",\"desc\":\"Quinze jours pour relier les grandes villes du Rajasthan à des étapes plus intimes.\",\"image\":\"/jaipur-opt-960.webp\",\"link\":\"/rajasthan-rural\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Taj Mahal & les tigres.\",\"desc\":\"Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.\",\"image\":\"/taj-opt-960.webp\",\"link\":\"/triangle-or-tigres\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Les parfums du Sud.\",\"desc\":\"Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.\",\"image\":\"/south-reference-opt-942.webp\",\"link\":\"/parfums-du-sud\",\"linkText\":\"Découvrir le parcours →\"}]}",
      "created_at": "2026-10-22T09:06:33.000Z",
      "updated_at": "2026-11-06T06:06:51.000Z"
    },
    {
      "id": 1123,
      "setting_key": "inspirations_hero",
      "setting_value": "{\"eyebrow\":\"INSPIRATIONS DE VOYAGE EN INDE\",\"title\":\"L'Inde se vit aussi\\nau rythme de ses fêtes.\",\"subtitle\":\"Des couleurs du printemps aux lumières de l'automne : trouvez une émotion, nous imaginons le voyage autour.\",\"desc\":\"Des couleurs du printemps aux lumières de l'automne : trouvez une émotion, nous imaginons le voyage autour.\",\"image\":\"/varanasi-opt-1600.webp\",\"imageAlt\":\"L'Inde se vit aussi au rythme de ses fêtes.\",\"breadcrumbs\":\"Festivals en Inde — inspirations de voyage\"}",
      "created_at": "2026-10-22T11:36:07.000Z",
      "updated_at": "2026-11-23T06:00:12.000Z"
    },
    {
      "id": 1130,
      "setting_key": "inspirations_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L'Inde commence là où les itinéraires s'arrêtent.\",\"text\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-23T05:47:11.000Z",
      "updated_at": "2026-10-23T05:47:37.000Z"
    },
    {
      "id": 1135,
      "setting_key": "inspirations_festival_intro",
      "setting_value": "{\"eyebrow\":\"FESTIVALS DE L'INDE · HISTOIRE ET VIE LOCALE\",\"title\":\"Comprendre une fête, c'est\\nentrer dans une culture.\",\"para1\":\"En Inde, une fête peut réunir plusieurs histoires : un récit religieux, le retour d'une saison, un moment de l'histoire d'une communauté et les habitudes d'une famille. Les lumières de Diwali, les fleurs d'Onam ou les couleurs de Holi sont des signes visibles. Derrière eux, il y a des préparatifs, des savoir-faire, des repas et des gestes transmis. Les comprendre rend le voyage plus intéressant que la seule recherche d'une belle photographie.\",\"para2\":\"Nos guides présentent dix célébrations, avec leur nom, leur sens, leurs origines et leurs façons d'être vécues. Ils distinguent les récits traditionnels des événements historiques et les pratiques religieuses des manifestations organisées. Les régions ne célèbrent pas toutes une fête de la même manière : choisir une ville, un quartier ou une rencontre familiale change l'expérience.\",\"items\":[{\"title\":\"Les saisons et les récoltes\",\"text\":\"Uttarayan, Baisakhi et Onam relient la fête aux cycles de la nature et à la vie agricole. Le calendrier, la cuisine et les retrouvailles permettent de lire ces liens, même lors d'une célébration en ville.\"},{\"title\":\"Les récits et la foi\",\"text\":\"Holi, Diwali, Durga Puja et Buddha Purnima donnent une place aux récits et à la dévotion. Les temples, les maisons et les lieux de pèlerinage proposent des expériences différentes, avec leurs règles propres.\"},{\"title\":\"Les arts et les rencontres\",\"text\":\"Le Festival du désert, la foire de Pushkar et la Journée du yoga font découvrir des pratiques dans des cadres très différents. Un événement culturel, une foire et une journée internationale n'ont pas la même origine.\"}]}",
      "created_at": "2026-10-23T05:55:26.000Z",
      "updated_at": "2026-10-23T05:55:26.000Z"
    },
    {
      "id": 1136,
      "setting_key": "page_holi_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Holi, le printemps en couleurs\",\"image\":\"/holi-opt-1600.webp\",\"imageAlt\":\"Holi, le printemps en couleurs\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Holi, le printemps\\nen couleurs\",\"desc\":\"La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.\"}",
      "created_at": "2026-10-23T10:23:39.000Z",
      "updated_at": "2026-11-23T06:12:06.000Z"
    },
    {
      "id": 1153,
      "setting_key": "page_uttarakhand_guide",
      "setting_value": "{\"title\":\"Uttarakhand\",\"tagline\":\"Des rives du Gange aux vallées himalayennes.\",\"description\":\"L’Uttarakhand comprend des basses vallées, des villes de pèlerinage et des reliefs de haute montagne. Un séjour doit choisir son altitude et son rythme avant de choisir une longue liste de lieux.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-uttarakhand-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Garhwal et le Kumaon proposent deux grandes portes d’entrée vers l’Uttarakhand. Sanctuaires, confluences et paysages de montagne relient les récits de pèlerinage aux modes de vie, avec des parcours qui ne se construisent pas tous de la même manière.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-uttarakhand-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Har ki Pauri, à Haridwar\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-10-23T11:45:33.000Z",
      "updated_at": "2026-11-04T08:37:28.000Z"
    },
    {
      "id": 1163,
      "setting_key": "page_holi_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-24T05:35:10.000Z",
      "updated_at": "2026-10-24T05:35:16.000Z"
    },
    {
      "id": 1165,
      "setting_key": "page_holi_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-24T05:44:50.000Z",
      "updated_at": "2026-10-24T08:45:16.000Z"
    },
    {
      "id": 1166,
      "setting_key": "page_holi_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"-102px 0 0 0\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"620px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"0px\",\"padding\":\"0px\"},\"breadcrumbs\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"\",\"maxWidth\":\"900px\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"68px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-24T05:45:02.000Z",
      "updated_at": "2026-10-24T08:39:18.000Z"
    },
    {
      "id": 1167,
      "setting_key": "page_holi_nav",
      "setting_value": "[{\"label\":\"Origines\",\"url\":\"#origines\"},{\"label\":\"Quand\",\"url\":\"#quand\"},{\"label\":\"Traditions\",\"url\":\"#traditions\"},{\"label\":\"Importance\",\"url\":\"#importance\"},{\"label\":\"Saveurs\",\"url\":\"#saveurs\"},{\"label\":\"Le déroulement\",\"url\":\"#le-deroulement\"},{\"label\":\"Les lieux\",\"url\":\"#les-lieux\"},{\"label\":\"Repères pratiques\",\"url\":\"#reperes-pratiques\"},{\"label\":\"Votre visite\",\"url\":\"#votre-visite\"},{\"label\":\"Sources officielles\",\"url\":\"#sources-officielles\"}]",
      "created_at": "2026-10-24T05:46:24.000Z",
      "updated_at": "2026-10-24T09:00:04.000Z"
    },
    {
      "id": 1168,
      "setting_key": "page_holi_theme_nav",
      "setting_value": "{\"nav\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"20px 24px\"},\"link\":{\"color\":\"#555d55\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.5\",\"margin\":\"0px\",\"padding\":\"0px 0 2px\"}}",
      "created_at": "2026-10-24T05:46:24.000Z",
      "updated_at": "2026-10-24T09:03:02.000Z"
    },
    {
      "id": 1171,
      "setting_key": "page_baisakhi_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Baisakhi, le Punjab en fête — voyage autour des festivals en Inde\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Artisan imprimant un tissu, illustration des savoir-faire indiens\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Baisakhi, le Punjab en fête\",\"desc\":\"Une fête liée aux récoltes et à l’histoire sikhe, qui invite à découvrir le Punjab et Amritsar avec un regard attentif.\"}",
      "created_at": "2026-10-24T07:05:17.000Z",
      "updated_at": "2026-11-23T06:23:06.000Z"
    },
    {
      "id": 1173,
      "setting_key": "page_yoga_day_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Le yoga au bord du Gange — voyage autour des festivals en Inde\",\"image\":\"/rishikesh-source-opt-1200.webp\",\"imageAlt\":\"Pratique du yoga face au Gange et au pont de Rishikesh\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Le yoga au bord du Gange\",\"desc\":\"Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d’une simple séance.\"}",
      "created_at": "2026-10-24T07:22:07.000Z",
      "updated_at": "2026-11-23T06:29:00.000Z"
    },
    {
      "id": 1179,
      "setting_key": "page_diwali_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Diwali, une Inde de lumière — voyage autour des festivals en Inde\",\"image\":\"/varanasi-opt-1600.webp\",\"imageAlt\":\"Diwali, une Inde de lumière\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Diwali, une Inde de lumière\",\"desc\":\"La fête des lumières se déploie dans les maisons, les rues et les lieux de pratique. Ses traditions varient selon les régions.\"}",
      "created_at": "2026-10-24T07:49:22.000Z",
      "updated_at": "2026-11-23T06:35:59.000Z"
    },
    {
      "id": 1187,
      "setting_key": "page_pushkar_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde\",\"image\":\"/indeora-history-original-opt-1200.webp\",\"imageAlt\":\"Un chamelier au bord de l’eau au coucher du soleil, photographie du site Indeora\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Pushkar, le Rajasthan se rassemble\",\"desc\":\"La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux.\"}",
      "created_at": "2026-10-24T08:16:11.000Z",
      "updated_at": "2026-11-23T06:38:46.000Z"
    },
    {
      "id": 1197,
      "setting_key": "page_holi_theme_guide_intro",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"80px 5vw 40px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"0px\"},\"container\":{\"backgroundColor\":\"transparent\",\"margin\":\"0 auto\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"1200px\"},\"eyebrow\":{\"color\":\"#767676\",\"backgroundColor\":\"\",\"fontSize\":\"13px\",\"fontWeight\":\"600\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.5px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#242727\",\"backgroundColor\":\"\",\"fontSize\":\"42px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#555d55\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.8\",\"margin\":\"0 0 48px\",\"padding\":\"0px\"},\"factsContainer\":{\"backgroundColor\":\"transparent\",\"margin\":\"0 0 48px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"gap\":\"40px\"},\"factItem\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\"},\"factLabel\":{\"color\":\"#767676\",\"backgroundColor\":\"\",\"fontSize\":\"13px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"factValue\":{\"color\":\"#555d55\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-24T08:55:08.000Z",
      "updated_at": "2026-10-24T08:55:11.000Z"
    },
    {
      "id": 1203,
      "setting_key": "page_holi_theme_region",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"36px 7%\",\"border\":\"1px solid #e0e2de\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"48px\"},\"heading\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"title\":{\"color\":\"#303637\",\"backgroundColor\":\"\",\"fontSize\":\"36px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-0.3px\",\"lineHeight\":\"1.28\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"photo\":{\"margin\":\"22px 0 0\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"none\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"borderRadius\":\"0px\",\"margin\":\"0px\",\"padding\":\"0px\"},\"caption\":{\"color\":\"#69716b\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.65\",\"margin\":\"0px\",\"padding\":\"10px 0 0\"},\"content\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"100%\",\"maxWidth\":\"\"},\"desc1\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"desc2\":{\"color\":\"#424a46\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-24T09:14:57.000Z",
      "updated_at": "2026-10-24T09:15:15.000Z"
    },
    {
      "id": 1208,
      "setting_key": "page_holi_region",
      "setting_value": "{\"title\":\"Holi, le printemps en couleurs.\",\"image\":\"/holi-opt-1600.webp\",\"imageAlt\":\"Holi, le printemps en couleurs\",\"caption\":\"\",\"desc1\":\"La fête des couleurs marque le printemps. Elle se vit différemment d’une ville à l’autre, entre rencontres, musique et célébrations.\",\"desc2\":\"Les dates de l’année, les lieux de célébration et les disponibilités sont vérifiés avant de construire le parcours.\"}",
      "created_at": "2026-10-24T09:26:40.000Z",
      "updated_at": "2026-10-24T09:26:40.000Z"
    },
    {
      "id": 1209,
      "setting_key": "page_holi_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"HOLI\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Holi est une fête hindoue du printemps, connue pour les poudres colorées échangées entre proches. Son nom est traditionnellement rapproché de Holika. Dans un récit largement transmis, le roi Hiranyakashipu exige que son fils Prahlad renonce à sa dévotion envers Vishnu. Holika tente de le détruire dans un feu : Prahlad survit, tandis qu'elle périt. Ce récit religieux exprime la victoire de la foi et du bien sur l'abus de pouvoir ; ce n'est pas un événement historique daté.\",\"desc2\":\"Dans le Braj, autour de Mathura et de Vrindavan, les célébrations évoquent aussi Krishna et Radha. Les jeux de couleurs y prennent une dimension affective et dévotionnelle. Plusieurs traditions se rencontrent donc sous un même nom : raconter Holi uniquement comme une bataille de poudre ferait oublier ses récits, son caractère saisonnier et ses liens familiaux.\"},\"quand\":{\"eyebrow\":\"HOLI\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"Holi suit le calendrier lunaire, autour de la pleine lune du mois de Phalguna, généralement en février ou mars. Le feu de Holika Dahan précède le jour principal des couleurs. Dans le Braj, certains événements commencent bien avant celui-ci et possèdent leur propre calendrier. Il faut choisir la date d'une célébration précise, et pas seulement celle du jour férié national.\"},\"traditions\":{\"eyebrow\":\"HOLI\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/holi-opt-960.webp\",\"imageAlt\":\"Holi : une célébration de couleurs et de rencontres\",\"captionText\":\"Holi : une célébration de couleurs et de rencontres.\",\"authorName\":\"Imghosh anjan\",\"authorLink\":\"#\",\"licenseName\":\"CC BY-SA 4.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"La veille, les feux rassemblent les habitants autour de Holika Dahan. Le lendemain, le gulal, poudre colorée, les jeux d'eau et la musique donnent à la fête une autre énergie. Selon le lieu, on observe des chants de temple, des rencontres de voisinage ou des rassemblements publics. Les coutumes du Braj diffèrent d'une célébration dans une famille du Rajasthan : on ne retrouve pas tous les rites partout.\"},\"importance\":{\"eyebrow\":\"HOLI\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"Le renouveau du printemps rejoint l'idée de se retrouver et de laisser derrière soi les tensions du passé. Pour le visiteur, l'intérêt est de comprendre à qui les gestes s'adressent : une couleur sur le visage peut accompagner une salutation, un jeu entre amis ou un moment de dévotion. La fête permet de découvrir une sociabilité, au-delà des images spectaculaires.\"},\"saveurs\":{\"eyebrow\":\"HOLI\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"Les gujiyas, petits chaussons sucrés, et le thandai, boisson aux fruits secs et aux épices, font partie des saveurs associées à Holi dans le Nord. Les recettes changent selon les familles. Demandez la composition du thandai : certaines versions contiennent du bhang, une préparation à base de cannabis. Un atelier de pâtisserie ou une dégustation sans bhang permet de découvrir la fête autrement.\"},\"deroulement\":{\"eyebrow\":\"HOLI\",\"title\":\"Les deux temps de Holi\",\"sub1_title\":\"Avant les couleurs : Holika Dahan\",\"sub1_desc\":\"Le feu de la veille donne un sens au lendemain. Il renvoie au récit de Prahlad, enfant fidèle à Vishnu malgré les menaces de son père, et de Holika, dont la protection contre le feu ne la sauve pas. Dans cette tradition, la dévotion triomphe de l'arrogance. Observer le rassemblement avec un guide permet de comprendre les offrandes et les gestes, sans se placer au milieu du rite.\",\"sub2_title\":\"Le lendemain : se retrouver\",\"sub2_desc\":\"Le jour des couleurs, l'espace ordinaire change : voisins, proches et amis se saluent autrement. Il est possible de partager la fête sans entrer dans un grand rassemblement. Une cour, un jardin ou une rencontre préparée conviennent mieux aux personnes qui souhaitent comprendre les coutumes et garder un moment calme. La participation reste un choix : on demande avant de toucher le visage ou de lancer de l'eau.\",\"sub3_title\":\"Après la fête : retrouver la ville\",\"sub3_desc\":\"Ne prévoyez pas une succession de visites de monuments immédiatement après les couleurs. Laissez un temps pour vous laver, vous reposer et changer de vêtements. Les circulations et les ouvertures peuvent être différentes ce jour-là. Le voyage gagne à inclure la préparation et le lendemain : les conversations sur la fête éclairent souvent ce que l'on vient de voir.\"},\"lieux\":{\"eyebrow\":\"HOLI\",\"title\":\"Une fête, plusieurs régions\",\"sub1_title\":\"Mathura et Vrindavan\",\"sub1_desc\":\"Le Braj est associé à l'enfance et aux récits de Krishna. Les temples et les villages ont leurs propres célébrations : chants, fleurs, couleurs et rassemblements peuvent se succéder sur plusieurs jours. Barsana est connue pour Lathmar Holi, une tradition de jeu rituel qui ne ressemble pas à une simple fête de rue. Les foules y sont importantes ; choisir le lieu exact compte autant que choisir la date.\",\"sub2_title\":\"Rajasthan et Bengale\",\"sub2_desc\":\"Au Rajasthan, une expérience avec des habitants permet de découvrir les préparatifs et les salutations sans réduire Holi à la photographie. Au Bengale, Dol et certaines fêtes du printemps donnent une place particulière aux chants et à la dévotion. Ces variantes ne sont pas interchangeables : demandez quel événement sera réellement accessible, à quel moment et avec quel accompagnement.\"},\"reperes\":{\"eyebrow\":\"HOLI\",\"title\":\"Les mots et les questions de la fête\",\"sub1_title\":\"Gulal, gujiya, thandai\",\"sub1_desc\":\"Gulal désigne la poudre colorée ; gujiya, un chausson sucré fréquent dans les célébrations du Nord ; thandai, une boisson à base de lait, de fruits à coque et d'épices. Demandez une version sans bhang, car certaines préparations en contiennent. Les recettes varient et les produits laitiers nécessitent les mêmes précautions alimentaires que durant le reste du voyage.\",\"sub2_title\":\"Peut-on venir avec des enfants ?\",\"sub2_desc\":\"Une rencontre privée ou un petit événement organisé est généralement plus facile à adapter qu'une foule dense. Avant de choisir, précisez les âges, la tolérance au bruit et le souhait de participer ou seulement regarder. Prévoyez un lieu où se retirer, protégez les yeux et les appareils, et évitez de tester des poudres dont la composition est inconnue.\"},\"visite\":{\"eyebrow\":\"HOLI\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"Choisissez entre un petit groupe, une rencontre préparée et un événement public selon votre aisance avec les couleurs, l'eau et la foule. Le Rajasthan permet d'associer la fête à Jaipur, aux villages et aux ateliers ; Mathura et Vrindavan conviennent surtout à un voyage centré sur les traditions du Braj. Une invitation dans une maison se prépare avec l'accord de ses habitants : elle ne constitue pas un accès automatique.\",\"desc2\":\"Prévoyez une tenue que les pigments peuvent marquer, protégez votre téléphone et demandez avant de colorer ou de photographier quelqu'un. Gardez une possibilité de rester à l'écart. Le plus agréable est souvent d'observer les préparatifs, de comprendre le feu de la veille, puis de choisir une célébration accompagnée plutôt que de multiplier les lieux dans la même journée.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Incredible India · traditions de Holi\",\"link1_url\":\"#\",\"link2_label\":\"Rajasthan Tourism · fêtes et festivals\",\"link2_url\":\"#\"}}",
      "created_at": "2026-10-24T09:50:21.000Z",
      "updated_at": "2026-11-23T06:17:22.000Z"
    },
    {
      "id": 1212,
      "setting_key": "page_holi_regard",
      "setting_value": "{\"topLinkText\":\"Retrouver les inspirations de la saison\",\"topLinkUrl\":\"/inspirations#janvier\",\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Choisir sa façon de célébrer.\",\"desc\":\"Dans une ville, en petit comité ou avec une rencontre préparée : la même fête peut se vivre de plusieurs façons. Nous discutons de votre aisance avec les couleurs, l’eau et l’affluence avant de choisir le cadre.\",\"asideEyebrow\":\"POUR BIEN LE VIVRE\",\"asideDesc\":\"Prévoir une tenue que les couleurs peuvent marquer, protéger le matériel photographique et conserver la possibilité de rester à l’écart. Le programme privilégie un accompagnement et des temps de pause.\",\"asideLinkText\":\"Imaginer mon voyage autour de cette fête\",\"asideLinkUrl\":\"/creer-mon-voyage?envie=holi\"}",
      "created_at": "2026-10-24T11:09:39.000Z",
      "updated_at": "2026-10-24T11:09:55.000Z"
    },
    {
      "id": 1221,
      "setting_key": "page_cerfs_volants_guide_intro",
      "setting_value": "{\"eyebrow\":\"COMPRENDRE AVANT DE PARTIR\",\"title\":\"Uttarayan : les repères essentiels\",\"desc\":\"Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.\",\"fact1_label\":\"PÉRIODE HABITUELLE\",\"fact1_value\":\"Janvier\",\"fact2_label\":\"OÙ VOYAGER\",\"fact2_value\":\"Gujarat\",\"fact3_label\":\"À PRÉVOIR\",\"fact3_value\":\"Dates à confirmer pour votre année\"}",
      "created_at": "2026-10-24T11:40:43.000Z",
      "updated_at": "2026-10-27T08:57:58.000Z"
    },
    {
      "id": 1222,
      "setting_key": "page_cerfs_volants_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Ahmedabad, le ciel en fête — voyage autour des festivals en Inde\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Travail d’impression textile, illustration des couleurs et savoir-faire indiens\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Ahmedabad, le ciel en fête\",\"desc\":\"Les cerfs-volants transforment le ciel d’Ahmedabad autour d’Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête.\"}",
      "created_at": "2026-10-26T05:17:42.000Z",
      "updated_at": "2026-11-23T06:18:18.000Z"
    },
    {
      "id": 1224,
      "setting_key": "page_cerfs_volants_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-26T05:18:00.000Z",
      "updated_at": "2026-10-26T05:18:04.000Z"
    },
    {
      "id": 1229,
      "setting_key": "page_cerfs_volants_region",
      "setting_value": "{\"title\":\"Ahmedabad, le ciel en fête.\",\"image\":\"\",\"imageAlt\":\"Ahmedabad, le ciel en fête\",\"caption\":\"\",\"desc1\":\"Les cerfs-volants transforment le ciel d’Ahmedabad autour d’Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête.\",\"desc2\":\"Les dates de l’année, les lieux de célébration et les disponibilités sont vérifiés avant de construire le parcours.\"}",
      "created_at": "2026-10-26T06:06:38.000Z",
      "updated_at": "2026-10-26T06:06:38.000Z"
    },
    {
      "id": 1230,
      "setting_key": "page_cerfs_volants_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Uttarayan renvoie au mouvement apparent du Soleil vers le nord dans la tradition du calendrier indien. Au Gujarat, la fête est liée à Makar Sankranti, le passage du Soleil dans le signe de Makara. Ce repère saisonnier accompagne le temps des récoltes et le retour de journées plus lumineuses. Il ne faut pas le confondre avec la date astronomique actuelle du solstice d'hiver.\",\"desc2\":\"La coutume des cerfs-volants transforme cette transition en une fête collective. L'International Kite Festival d'Ahmedabad, organisé depuis 1989, est un événement contemporain qui donne une dimension internationale à la tradition. Les jeux sur les toits, la fête familiale d'Uttarayan et le programme officiel du festival sont liés, mais ne constituent pas un seul et même événement.\"},\"quand\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"Uttarayan se célèbre habituellement autour du 14 janvier ; les festivités peuvent se prolonger le lendemain. Contrairement aux fêtes de pleine lune, ce repère solaire varie peu dans le calendrier civil. Le festival international dispose toutefois de dates et de sites propres, annoncés chaque année par Gujarat Tourism. Vérifiez cette programmation avant d'organiser un déplacement.\"},\"traditions\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/festival-uttarayan-960.webp\",\"imageAlt\":\"Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad.\",\"captionText\":\"Cerfs-volants au festival international de 2012, sur les rives de la Sabarmati à Ahmedabad.\",\"authorName\":\"wedstories.studio\",\"authorLink\":\"#\",\"licenseName\":\"CC BY-SA 2.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"On peut découvrir des ateliers de fabrication, des marchés de papier et de bobines, puis des cerfs-volants traditionnels ou de grandes créations internationales. Sur les toits, des groupes cherchent à maintenir leurs cerfs-volants en vol et, dans certains jeux, à couper le fil adverse. Le festival officiel présente aussi des démonstrations et des stands. La visite d'une terrasse privée exige une invitation et un accès sûr.\"},\"importance\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"La fête donne à voir la relation entre espace urbain, artisanat et vie familiale. Les toits deviennent des lieux de rencontre ; la préparation est parfois aussi intéressante que le jour principal. Comprendre comment le papier est équilibré, comment le vent est lu et comment un geste s'apprend rend l'expérience plus riche qu'une simple photographie du ciel.\"},\"saveurs\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"L'undhiyu, mélange de légumes de saison, et les jalebis sont souvent associés à Uttarayan au Gujarat. Une pause gourmande aide à découvrir les habitudes hivernales de la région. Les repas sur les terrasses appartiennent à la vie des familles : on peut les partager si l'on est invité, sans traiter une maison comme une attraction publique.\"},\"deroulement\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Du calendrier solaire au ciel des villes\",\"sub1_title\":\"Uttarayan et Makar Sankranti\",\"sub1_desc\":\"Uttarayan renvoie au mouvement du soleil vers le nord dans la tradition indienne. La célébration gujaratie est liée à Makar Sankranti, repère du calendrier solaire autour du 14 janvier. Elle appartient à une famille de fêtes saisonnières : ailleurs, Pongal ou d'autres célébrations des récoltes ont des rites et des cuisines différents. Le même moment de l'année n'implique donc pas une fête identique dans tous les États.\",\"sub2_title\":\"Une fête populaire et un événement organisé\",\"sub2_desc\":\"Les cerfs-volants des habitants et l'International Kite Festival constituent deux expériences distinctes. Les premiers animent les terrasses et les quartiers ; le second réunit des créations et des participants dans un cadre programmé. Le calendrier officiel peut couvrir plusieurs jours et plusieurs lieux. Vérifiez le programme de l'édition choisie plutôt que de supposer que tout se déroule le 14 janvier.\",\"sub3_title\":\"Avant le décollage\",\"sub3_desc\":\"Le voyage peut commencer par les marchés de cerfs-volants : couleurs du papier, baguettes légères, bobines et choix des modèles. S'arrêter devant un atelier donne du sens aux formes vues ensuite dans le ciel. Il ne s'agit pas seulement d'un objet décoratif : son équilibre et sa légèreté déterminent sa façon de voler. Demandez avant de photographier un artisan ou d'entrer dans son espace de travail.\"},\"lieux\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Comment vivre la journée à Ahmedabad\",\"sub1_title\":\"Choisir son point de vue\",\"sub1_desc\":\"Un espace officiel permet de regarder les grands modèles sans monter sur un toit. Une terrasse privée donne un aperçu plus intime, mais nécessite une invitation, un accès sûr et des rebords protégés. Elle ne doit jamais être considérée comme ouverte au public. Avec des enfants ou une mobilité réduite, privilégiez un lieu accessible et vérifiez la possibilité de s'asseoir et de sortir facilement.\",\"sub2_title\":\"Garder du temps pour la vieille ville\",\"sub2_desc\":\"Associer la fête à une promenade dans les quartiers anciens aide à comprendre Ahmedabad au-delà de l'événement. Les maisons, les ruelles et les activités quotidiennes restent le cadre réel de la célébration. Préparez une balade courte avec un guide local, puis une pause à l'écart du bruit. La lumière, le vent et l'affluence influencent ce que l'on peut observer.\"},\"reperes\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Saveurs et gestes à connaître\",\"sub1_title\":\"Un repas d'hiver\",\"sub1_desc\":\"L'undhiyu, préparation gujaratie de légumes d'hiver, et les jalebi figurent parmi les saveurs associées à cette période. Les douceurs au sésame et au jaggery rappellent également les fêtes de janvier. Plutôt que de chercher un menu prétendument unique, demandez à votre hôte ce qu'il prépare habituellement et pourquoi : les habitudes familiales font partie de l'intérêt de la visite.\",\"sub2_title\":\"Peut-on essayer de faire voler un cerf-volant ?\",\"sub2_desc\":\"Oui, dans un espace adapté et avec du matériel sûr. Évitez les fils métalliques ou coupants : ils peuvent blesser les personnes et les oiseaux. Ne courez pas après un cerf-volant tombé dans la circulation et ne vous approchez pas du bord d'un toit pour récupérer un fil. Le plaisir de participer ne dépend pas d'une compétition ; apprendre un geste avec un habitant suffit souvent.\"},\"visite\":{\"eyebrow\":\"UTTARAYAN\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"À Ahmedabad, combinez une visite de marché ou d'atelier avec un temps d'observation au site officiel. Réservez une autre demi-journée pour la vieille ville, afin de ne pas réduire votre séjour à l'événement. Un cadre public aménagé convient mieux qu'un toit non protégé pour les enfants ou les personnes peu à l&apos;aise avec la hauteur.\",\"desc2\":\"Évitez les fils métalliques et les fils synthétiques abrasifs, dangereux pour les personnes et les oiseaux. Ne ramassez pas un fil près d'une route ou d'un câble électrique. L'accès à une zone de vol ou à une terrasse n'est pas garanti par la présence au festival : choisissez un point de vue autorisé, demandez avant de photographier les familles et conservez du temps pour les déplacements.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Gujarat Tourism · International Kite Festival\",\"link1_url\":\"#\",\"link2_label\":\"Site officiel · programme du festival\",\"link2_url\":\"#\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Regarder aussi les coulisses.\",\"desc\":\"Les ateliers et les marchés racontent autant la fête que le ciel d’Ahmedabad. Une promenade dans les quartiers anciens permet de comprendre cette préparation.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"Une découverte depuis une terrasse ou une rencontre dans un atelier se confirme avec les personnes concernées. Nous ne présentons pas les espaces privés comme des accès acquis.\",\"aside_link_text\":\"Imaginer mon voyage autour de cette fête\",\"aside_link_url\":\"/creer-mon-voyage?envie=cerfs-volants\"}}",
      "created_at": "2026-10-26T06:10:16.000Z",
      "updated_at": "2026-10-26T06:10:16.000Z"
    },
    {
      "id": 1231,
      "setting_key": "page_desert_festival_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Le Festival du désert, aussi appelé Maru Mahotsav, célèbre les arts et les cultures du Thar. Maru désigne le désert et mahotsav une grande fête. C'est un rendez-vous culturel organisé par Rajasthan Tourism, avec des artistes et des traditions régionales. Il n'est pas nécessaire de lui attribuer une légende religieuse fondatrice : son rôle est de mettre en valeur un patrimoine vivant.\",\"desc2\":\"Les chants, les instruments, les costumes et les danses présentés viennent de pratiques transmises dans les communautés du désert. Le festival leur offre une scène publique. Il faut distinguer cette programmation d'une cérémonie de village ou d'une rencontre avec des musiciens chez eux : le spectacle rassemble plusieurs expressions du Rajasthan, sans résumer toute la vie du Thar.\"},\"quand\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"Le rendez-vous se tient en hiver, généralement en janvier ou février, autour de la pleine lune de Magh selon la tradition du calendrier de l'événement. La durée est habituellement de trois jours. Les dates, les lieux et les horaires doivent être vérifiés dans le programme de l'édition choisie : les activités en ville et celles des dunes ne se déroulent pas nécessairement le même jour.\"},\"traditions\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/festival-jaisalmer-960.webp\",\"imageAlt\":\"Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009.\",\"captionText\":\"Festival du désert aux dunes de Sam, près de Jaisalmer, le 9 février 2009.\",\"authorName\":\"Yogesh Mankar\",\"authorLink\":\"#\",\"licenseName\":\"Domaine public\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"La programmation peut réunir processions, musiques populaires, danses, concours de turbans ou de moustaches, ainsi que des activités autour des dromadaires. Certains spectacles ont lieu dans le cadre de Jaisalmer, d'autres près de Sam. Tous les numéros ne sont pas proposés à chaque édition. Un guide peut expliquer les instruments, les costumes et l'origine des interprètes au lieu de laisser les spectacles sans contexte.\"},\"importance\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"Ce rendez-vous aide à percevoir le désert comme une région habitée, avec des métiers, des mémoires et des savoir-faire. Pour les artistes, il constitue une occasion de présenter leur travail à un public plus large. Pour le voyageur, sa valeur tient à la qualité de l'écoute et de la rencontre : le Thar possède une culture qui dépasse largement l'image des dunes.\"},\"saveurs\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"Le séjour permet de découvrir les cuisines du Rajasthan occidental, avec des préparations adaptées à un milieu sec. Une dégustation locale peut compléter la visite, mais aucun plat unique ne définit le programme du festival. Demandez les ingrédients, le niveau d'épices et les options végétariennes ; privilégiez un repas préparé à votre rythme plutôt qu'une succession de stands.\"},\"deroulement\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Le désert comme scène culturelle\",\"sub1_title\":\"Une manifestation culturelle, pas un rite ancien unique\",\"sub1_desc\":\"Le Festival du désert de Jaisalmer présente des traditions régionales dans un événement organisé. Son programme rassemble des artistes et des animations ; il ne faut pas confondre l'âge de ces pratiques avec celui du festival. Le mot « désert » renvoie ici au Thar, à ses paysages et aux communautés qui y vivent, plutôt qu'à un espace vide ou inhabité.\",\"sub2_title\":\"Écouter avant de photographier\",\"sub2_desc\":\"Les chants, les instruments et les styles de jeu expriment des histoires locales. Un concert devient plus intéressant quand on connaît le nom des artistes et celui des instruments. Demandez au guide de présenter les interprètes, quand ces informations sont disponibles, et d'expliquer les paroles ou le contexte. Les traditions musicales ne se résument pas à un accompagnement sonore pour une soirée sur les dunes.\",\"sub3_title\":\"Des costumes aux savoir-faire\",\"sub3_desc\":\"Turbans, textiles, bijoux et broderies témoignent de gestes et de codes régionaux. Les démonstrations publiques n'expliquent pas toute la vie quotidienne : les personnes présentes ne portent pas nécessairement une tenue de fête tous les jours. Une visite chez un artisan, indépendante du programme, permet de comprendre les matières, le temps de fabrication et les usages des objets.\"},\"lieux\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Composer une visite à Jaisalmer\",\"sub1_title\":\"Le programme en ville\",\"sub1_desc\":\"Consultez les lieux, horaires et conditions d'accès de l'édition choisie. Les représentations et les animations peuvent être réparties entre plusieurs espaces. Évitez de multiplier les transferts pour voir chaque numéro : un programme bien choisi avec du temps pour écouter vaut mieux qu'une suite de passages rapides. L'affluence peut changer les temps de trajet et la disponibilité des hébergements.\",\"sub2_title\":\"Le fort, les havelis et les environs\",\"sub2_desc\":\"Gardez une demi-journée pour lire la ville : architecture de grès, maisons de marchands et rues habitées racontent une autre histoire du désert. Une sortie dans les environs peut compléter la visite, sans promettre le silence absolu sur les sites très fréquentés. Demandez quels villages, quelles dunes et quels temps de route sont prévus, et si la sortie correspond réellement à votre rythme.\"},\"reperes\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Le voyage derrière les images\",\"sub1_title\":\"Chameaux et vie pastorale\",\"sub1_desc\":\"Le chameau a joué un rôle important dans les déplacements et les économies du désert. Les concours ou défilés éventuels montrent une facette festive de cette relation. Ils ne sont pas une obligation pour le visiteur. Avant une activité avec un animal, observez les conditions de soin et choisissez librement de rester spectateur ; le programme culturel offre d'autres façons de découvrir la région.\",\"sub2_title\":\"Qu'emporter pour une soirée ?\",\"sub2_desc\":\"Même après une journée ensoleillée, les soirées d'hiver peuvent être fraîches. Prévoyez une couche chaude, de l'eau et des chaussures fermées pour les sols irréguliers. Le sable et le vent demandent aussi de protéger le matériel. Pour les personnes sensibles au bruit ou à la foule, choisissez une représentation plus courte et organisez un point de retour précis avec le chauffeur.\"},\"visite\":{\"eyebrow\":\"LE FESTIVAL DU DÉSERT DE JAISALMER\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"Prévoyez du temps pour la ville de Jaisalmer et pour les déplacements vers les dunes. Une matinée culturelle, une pause et un spectacle en fin de journée forment un parcours plus lisible qu'une course entre tous les événements. Les places, accès et éventuels billets dépendent du programme annoncé. Une soirée musicale privée ne doit pas être présentée comme faisant automatiquement partie du festival.\",\"desc2\":\"Les soirées d'hiver peuvent être fraîches : emportez une couche chaude et protégez le matériel de la poussière. Demandez l'autorisation pour les portraits, rémunérez correctement une rencontre organisée et choisissez des activités qui respectent les animaux. Le lendemain, une promenade guidée dans la ville aide à relier ce que vous avez vu sur scène à l'histoire des lieux.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Rajasthan Tourism · Festival du désert et autres fêtes\",\"link1_url\":\"#\",\"link2_label\":\"Festival du désert · site officiel de Jaisalmer\",\"link2_url\":\"#\",\"link3_label\":\"Rajasthan Tourism · découvrir Jaisalmer\",\"link3_url\":\"#\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Le désert, au-delà de l'événement.\",\"desc\":\"La rencontre peut se prolonger dans les villages et les paysages autour de Jaisalmer. Nous gardons du temps pour la ville et ses patrimoines.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"Le programme officiel, la fréquentation et les disponibilités guident les réservations. Le type de nuit dans le désert, les sanitaires et les transports doivent être clairement précisés.\",\"aside_link_text\":\"Imaginer mon voyage autour de cette fête\",\"aside_link_url\":\"/creer-mon-voyage?envie=desert-festival\"}}",
      "created_at": "2026-10-26T06:18:25.000Z",
      "updated_at": "2026-11-23T06:22:24.000Z"
    },
    {
      "id": 1234,
      "setting_key": "page_baisakhi_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Baisakhi, également écrit Vaisakhi, porte le nom du mois de Vaisakh. La fête accompagne la récolte du blé au Punjab et possède une importance majeure dans l'histoire sikhe. Ces deux dimensions, agricole et religieuse, se croisent sans se confondre : les rassemblements ruraux et les cérémonies d'un gurdwara ne se visitent pas de la même manière.\",\"desc2\":\"À Vaisakhi en 1699, Guru Gobind Singh fonde le Khalsa à Anandpur Sahib. Les Panj Pyare, les « cinq bien-aimés », occupent une place centrale dans le récit de cette institution. Le Khalsa affirme un engagement spirituel et communautaire, associé au service et à la défense de ceux qui subissent l'injustice. Cet événement historique donne à la fête une portée particulière pour les Sikhs.\"},\"quand\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"Vaisakhi se célèbre autour du 13 ou du 14 avril. Les foires, processions et rencontres peuvent s'étendre sur plusieurs jours. Anandpur Sahib, Amritsar et Talwandi Sabo ont chacun leurs usages et leur programme. La date d'une procession locale doit être confirmée séparément de la date principale de la fête.\"},\"traditions\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/festival-baisakhi-960.webp\",\"imageAlt\":\"Danse gidha au Punjab\",\"captionText\":\"Danse gidha au Punjab, tradition associée aux célébrations de Baisakhi.\",\"authorName\":\"Dinesh Kumar bharadwaj\",\"authorLink\":\"#\",\"licenseName\":\"CC BY-SA 4.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"Dans les gurdwaras, les visiteurs peuvent entendre le kirtan, chant dévotionnel, et découvrir le langar, repas communautaire. Des Nagar Kirtan, processions accompagnées de chants, peuvent parcourir les rues. Les foires du Punjab présentent aussi des danses comme le bhangra ou le giddha, des marchés et des rencontres rurales. Les activités culturelles varient selon le lieu et ne remplacent pas la signification des cérémonies.\"},\"importance\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"La fête relie la gratitude pour la récolte à la mémoire d'une communauté. L'égalité, l'entraide et le seva, service désintéressé, se comprennent notamment à travers les cuisines collectives. Pour un voyageur, observer comment un repas est préparé et servi peut être aussi éclairant qu'une grande procession. Le lieu de culte reste avant tout un espace de pratique.\"},\"saveurs\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"Le langar est un repas végétarien partagé, pas une prestation touristique. On y participe dans le respect des consignes, avec simplicité et sans gaspillage. Une découverte culinaire du Punjab peut se poursuivre ailleurs avec des pains, des légumineuses et des préparations locales. Les recettes et les menus changent : aucune spécialité ne doit être promise pour tous les gurdwaras.\"},\"deroulement\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Deux histoires se rencontrent au Punjab\",\"sub1_title\":\"Le temps des récoltes\",\"sub1_desc\":\"Baisakhi, également écrit Vaisakhi, est lié au mois de Vaisakh et au cycle agricole du Punjab. Pour les familles rurales, les récoltes donnent à la fête une dimension de travail accompli et de partage. Cette signification saisonnière existe à côté de l'importance religieuse : on ne comprend pas la journée si l'on regarde seulement les spectacles ou seulement les cérémonies.\",\"sub2_title\":\"1699 : la formation du Khalsa\",\"sub2_desc\":\"À Anandpur Sahib, Guru Gobind Singh institua le Khalsa lors de Baisakhi en 1699. La tradition raconte l'appel aux cinq volontaires devenus les Panj Pyare, les « cinq bien-aimés », puis leur initiation. Ce moment est central dans la mémoire sikhe. Il exprime un engagement spirituel et moral, dont l'égalité et le service sont des valeurs essentielles.\",\"sub3_title\":\"Un lieu de foi vivant\",\"sub3_desc\":\"Un gurdwara est un lieu de rassemblement et de prière où la lecture et le chant des textes sacrés occupent une place importante. Le visiteur peut écouter sans comprendre chaque mot ; quelques explications sur le déroulement rendent la présence plus attentive. Une cérémonie ne se visite pas comme une salle de musée : on laisse la priorité aux pratiquants et l'on respecte les consignes du lieu.\"},\"lieux\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Amritsar, Anandpur Sahib et le Punjab rural\",\"sub1_title\":\"Amritsar et le Harmandir Sahib\",\"sub1_desc\":\"Le Temple d'Or est le nom courant du Harmandir Sahib. Le lieu reste actif tout au long de l'année ; Baisakhi y apporte une affluence particulière. Prévoyez du temps pour l'attente, les espaces de circulation et une observation calme. La découverte peut être complétée par l'histoire de la ville, sans essayer de réunir toutes les visites le jour de la fête.\",\"sub2_title\":\"Anandpur Sahib et les villages\",\"sub2_desc\":\"Anandpur Sahib a une place spécifique dans le récit du Khalsa. Il ne faut pas confondre Baisakhi avec Hola Mohalla, autre célébration sikhe dont le calendrier et les activités diffèrent. Dans les campagnes, une rencontre préparée permet d'aborder les récoltes et les habitudes de table. Les danses ou foires locales ne sont pas garanties partout ; demandez le programme exact.\"},\"reperes\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Partager sans transformer le rite en spectacle\",\"sub1_title\":\"Le langar et la seva\",\"sub1_desc\":\"Le langar est le repas communautaire servi dans les gurdwaras. La seva désigne le service accompli pour les autres. S'asseoir pour un repas, lorsque l'accueil et les conditions le permettent, aide à saisir la dimension concrète de l'égalité. Suivez les indications des bénévoles et ne photographiez pas les convives sans leur accord. Il ne s'agit pas d'un restaurant touristique.\",\"sub2_title\":\"Comment s'habiller ?\",\"sub2_desc\":\"Couvrez la tête, retirez vos chaussures et suivez les règles de propreté à l'entrée. Choisissez des vêtements qui permettent de vous asseoir confortablement et restent respectueux du lieu. Le tabac et l'alcool n'y ont pas leur place. Un accompagnateur peut expliquer les gestes avant l'arrivée pour que la visite reste simple, sans interrompre les prières par des questions répétées.\"},\"visite\":{\"eyebrow\":\"BAISAKHI / VAISAKHI\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"Pour une première découverte, choisissez un lieu principal et demandez à un guide d'expliquer les usages avant d'entrer. Amritsar peut être une étape d'un circuit dans le Punjab ; Anandpur Sahib convient à un parcours davantage centré sur l'histoire du Khalsa. Les trajets entre ces lieux exigent de vraies étapes : on ne les assemble pas comme des visites voisines.\",\"desc2\":\"Couvrez votre tête, retirez vos chaussures et suivez les règles d'hygiène et de photographie indiquées. Évitez d'interrompre les fidèles ou le service du repas. Prévoyez du temps, de l'eau et une possibilité de pause en dehors des foules ; ne construisez pas une journée uniquement autour de l'arrivée supposée d'une procession dont le parcours peut évoluer.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Incredible India · Vaisakhi Mela au Punjab\",\"link1_url\":\"#\",\"link2_label\":\"SGPC · Guru Gobind Singh et la formation du Khalsa\",\"link2_url\":\"#\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Découvrir un Punjab vivant.\",\"desc\":\"La visite ne se limite pas à un rassemblement. La ville d’Amritsar, ses quartiers et les traditions sikhes donnent du contexte à la fête.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"Pour les lieux de pratique, nous préparons les visites dans le respect des usages. La tenue, les accès et les conditions de photographie sont abordés avec l’accompagnateur.\",\"aside_link_text\":\"Imaginer mon voyage autour de cette fête\",\"aside_link_url\":\"/creer-mon-voyage?envie=baisakhi\"}}",
      "created_at": "2026-10-26T06:32:06.000Z",
      "updated_at": "2026-10-28T05:17:27.000Z"
    },
    {
      "id": 1237,
      "setting_key": "page_buddha_purnima_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Purnima signifie « pleine lune ». Buddha Purnima est liée à la pleine lune de Vaisakha ; le nom Vesak est également employé dans de nombreux pays. Selon les traditions bouddhiques, cette période commémore la naissance de Siddhartha Gautama, son éveil et son entrée dans le parinirvana. Les calendriers et la manière de commémorer ces événements peuvent différer entre communautés.\",\"desc2\":\"Le parcours du Bouddha relie des lieux distincts : Lumbini, aujourd'hui au Népal, pour sa naissance ; Bodhgaya pour l'éveil ; Sarnath pour le premier enseignement ; Kushinagar pour le parinirvana. La fête ne les rassemble pas géographiquement. Elle invite à lire cette trajectoire spirituelle, de la recherche de Siddhartha à la transmission de ses enseignements, plutôt qu'à chercher un spectacle unique.\"},\"quand\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"La fête tombe généralement en avril ou mai, à une date lunaire qui change chaque année. Les monastères de différentes traditions peuvent suivre des calendriers propres. Confirmez la cérémonie et son lieu avant de prévoir un séjour centré sur elle. Une visite de Bodhgaya pendant cette période demande aussi d'anticiper la chaleur et l'affluence.\"},\"traditions\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/festival-buddha-purnima-960.webp\",\"imageAlt\":\"Temple de la Mahabodhi à Bodh Gaya\",\"captionText\":\"Temple de la Mahabodhi à Bodh Gaya — vue du lieu, hors célébration de Buddha Purnima.\",\"authorName\":\"Amitabha Gupta\",\"authorLink\":\"#\",\"licenseName\":\"CC BY 4.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"On peut observer des offrandes de fleurs et de lampes, entendre des récitations et assister, lorsque cela est autorisé, à des temps de méditation. Certains lieux pratiquent le bain symbolique d'une statue du Bouddha. Les dons et les actions de générosité ont également leur place. Il s'agit de pratiques religieuses : on peut regarder sans participer et sans interrompre les personnes recueillies.\"},\"importance\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"La compassion, la conduite éthique et l'attention aux autres donnent sens à la journée. La valeur du voyage est dans la compréhension des gestes : une fleur peut rappeler l'impermanence, une lampe évoquer la clarté. Les explications doivent respecter la diversité du bouddhisme. Une rencontre avec un enseignant, si elle est acceptée et préparée, apporte davantage qu'un commentaire général sur la « spiritualité ».\"},\"saveurs\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"Il n'existe pas de menu unique de Buddha Purnima dans toute l'Inde. Les offrandes et repas changent selon les lieux et les communautés. Demandez ce qui est destiné à être partagé et ce qui relève d'un rituel. Pour un repas à l'extérieur, une table calme et des préparations simples permettent de conserver le rythme contemplatif de la journée.\"},\"deroulement\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Comprendre Vesak et les lieux du Bouddha\",\"sub1_title\":\"Trois moments de la vie du Bouddha\",\"sub1_desc\":\"De nombreuses traditions bouddhiques associent Vesak à la naissance du Bouddha, à son éveil et à sa disparition, appelée parinirvana. Buddha Purnima est le nom courant de cette célébration en Inde. Les communautés n'utilisent pas toutes le même calendrier ni les mêmes formes rituelles ; le visiteur doit se renseigner sur le lieu précis plutôt que supposer une pratique uniforme.\",\"sub2_title\":\"Ne pas confondre les sites\",\"sub2_desc\":\"Lumbini, aujourd'hui au Népal, est associé à la naissance. Bodhgaya, au Bihar, est le lieu de l'éveil. Sarnath, près de Varanasi, est lié au premier enseignement ; Kushinagar, en Uttar Pradesh, au parinirvana. Ces repères expliquent pourquoi plusieurs lieux accueillent des célébrations. Ils sont éloignés : un voyage qui les réunit nécessite du temps et une organisation adaptée.\",\"sub3_title\":\"Une journée de recueillement\",\"sub3_desc\":\"Offrandes, chants, enseignements et temps de méditation peuvent rythmer la journée. Certaines personnes privilégient également les actes de générosité. Ce qui est accessible dépend du monastère et de la communauté. Pour le visiteur, rester un moment sans photographier peut être aussi instructif qu'une explication : la fête se comprend dans la concentration des participants.\"},\"lieux\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Bodhgaya et Sarnath : deux façons d'approcher la fête\",\"sub1_title\":\"À Bodhgaya\",\"sub1_desc\":\"Le complexe de la Mahabodhi est au centre du pèlerinage. Les monastères de différentes traditions présents dans la ville permettent de percevoir la diversité du monde bouddhique. Il faut distinguer une visite architecturale, une cérémonie ouverte au public et une pratique guidée : l'accès à l'une ne donne pas automatiquement accès aux autres. Vérifiez les règles concernant les appareils et les photographies.\",\"sub2_title\":\"À Sarnath\",\"sub2_desc\":\"Le lieu invite à comprendre la transmission de l'enseignement après l'éveil. La découverte peut associer les vestiges, les monuments et, selon les horaires, le musée. Les cérémonies possèdent leur propre déroulement, indépendant des ouvertures des sites. Depuis Varanasi, prévoyez une excursion laissant un vrai temps sur place ; la distance seule ne suffit pas à estimer les trajets dans la circulation.\"},\"reperes\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Se préparer à une visite paisible\",\"sub1_title\":\"Purnima, Dharma, sangha\",\"sub1_desc\":\"Purnima signifie pleine lune. Dharma peut désigner ici l'enseignement du Bouddha ; sangha, la communauté des pratiquants, avec un sens plus précis selon les traditions. Ces mots aident à lire les explications sur place. Ils ne remplacent pas une présentation des différences entre écoles : un guide attentif évitera d'attribuer un seul rite à tous les bouddhistes.\",\"sub2_title\":\"Faut-il pratiquer pour venir ?\",\"sub2_desc\":\"Il est possible d'observer les espaces ouverts aux visiteurs sans être bouddhiste. Demandez avant de rejoindre un groupe assis ou de recevoir un enseignement, et évitez de traverser une assemblée en prière. La saison peut être très chaude : gardez des pauses et de l'eau à disposition. Une expérience de méditation se choisit selon votre niveau et la langue de l'encadrement, pas seulement selon le décor.\"},\"visite\":{\"eyebrow\":\"BUDDHA PURNIMA\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"Choisissez Bodhgaya pour comprendre le lieu de l'éveil ou Sarnath pour découvrir les premiers enseignements près de Varanasi. Un parcours entre plusieurs sites bouddhiques demande plusieurs jours et des déplacements organisés. Gardez une visite accompagnée courte, puis du temps pour observer ; une séance de méditation se réserve seulement auprès d'un lieu qui accueille réellement les visiteurs.\",\"desc2\":\"Portez une tenue respectueuse, parlez doucement et vérifiez les règles sur les appareils photo et les téléphones. Une cérémonie n'est pas un décor où se déplacer librement. Au printemps, privilégiez les heures moins chaudes et ménagez des pauses. La présence d'une fête ne garantit ni une audience avec un religieux ni l'accès à tous les espaces d'un monastère.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Incredible India · Buddha Purnima\",\"link1_url\":\"#\",\"link2_label\":\"Incredible India · repères de la fête\",\"link2_url\":\"#\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Observer, comprendre, respecter.\",\"desc\":\"Les lieux de pèlerinage accueillent des pratiquants venus de plusieurs traditions. Une visite accompagnée permet d’apporter du contexte sans interrompre les temps religieux.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"Nous vérifions les horaires et les conditions d’accès, et conservons des temps libres. Les distances entre Bodhgaya et les autres étapes demandent une préparation attentive.\",\"aside_link_text\":\"Imaginer mon voyage autour de cette fête\",\"aside_link_url\":\"/creer-mon-voyage?envie=buddha-purnima\"}}",
      "created_at": "2026-10-26T06:37:01.000Z",
      "updated_at": "2026-10-26T06:38:59.000Z"
    },
    {
      "id": 1240,
      "setting_key": "page_yoga_day_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Le mot yoga vient du sanskrit et évoque l'union. Il désigne des traditions indiennes de pratique et de réflexion qui ne se limitent pas aux postures. La Journée internationale du yoga est un rendez-vous contemporain de sensibilisation : elle permet de découvrir cet héritage, mais elle n'est pas une fête religieuse ancienne fondée sur une légende.\",\"desc2\":\"L'Assemblée générale des Nations Unies a proclamé cette journée le 11 décembre 2014, à la suite d'une proposition de l'Inde. La première édition a eu lieu en 2015. Le 21 juin, proche du solstice d'été dans l'hémisphère nord, a été retenu pour ce rendez-vous annuel. Il faut donc distinguer l'histoire très ancienne du yoga de celle, récente, de la journée internationale.\"},\"quand\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"La date est fixe : le 21 juin. Les villes, écoles, institutions et organisateurs annoncent leurs propres séances et rencontres. Une activité proposée à Rishikesh un autre jour peut être une pratique régulière d'ashram, sans lien avec le programme officiel. Vérifiez le niveau, les modalités d'inscription et l'accueil des visiteurs avant de réserver.\"},\"traditions\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/rishikesh-source-opt-1200.webp\",\"imageAlt\":\"Pratique du yoga face au Gange à Rishikesh\",\"captionText\":\"Une pratique du yoga face au Gange à Rishikesh. Vue du lieu, hors événement officiel.\",\"authorName\":\"Indeora\",\"authorLink\":\"#\",\"licenseName\":\"Droits réservés\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"Le programme peut comprendre des séances collectives, une introduction aux postures, à la respiration ou à la méditation, ainsi que des échanges. Une grande séance publique donne à voir le rassemblement ; un petit cours laisse davantage de place aux questions. Les approches diffèrent entre écoles : demandez ce qui sera enseigné, par qui et dans quelle langue.\"},\"importance\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Une journée récente, une tradition beaucoup plus ancienne\",\"sub1_title\":\"Le 21 juin et les Nations Unies\",\"sub1_desc\":\"La Journée internationale du yoga a été proclamée par les Nations Unies en décembre 2014 et célébrée pour la première fois le 21 juin 2015. Cette date internationale est récente ; elle n'est pas la date de naissance du yoga. Les rassemblements rendent la pratique visible, mais les traditions et les enseignements auxquels ils se réfèrent ont une histoire bien plus longue.\",\"sub2_title\":\"Au-delà des postures\",\"sub2_desc\":\"Le mot yoga est lié à une racine sanskrite souvent expliquée par les idées de joindre ou d'unir. Ses usages et ses écoles sont nombreux. Les asanas, ou postures, constituent une partie de certaines pratiques ; la respiration, l'attention et les règles de vie peuvent aussi compter. Réduire le yoga à la souplesse empêche de comprendre pourquoi il occupe une place dans la pensée et la vie indiennes.\",\"sub3_title\":\"Du rassemblement à la pratique personnelle\",\"sub3_desc\":\"Une séance collective du 21 juin permet de découvrir une ambiance et un programme public. Un cours en petit groupe donne davantage de place aux corrections et aux questions. Une retraite ou un séjour dans un ashram implique d'autres rythmes et des règles propres. Ces expériences répondent à des attentes différentes ; choisissez celle qui convient à votre disponibilité et à votre niveau.\"},\"saveurs\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"Aucun repas rituel unique n'est associé à cette journée. Certains centres proposent une cuisine végétarienne dans le cadre de leurs habitudes, mais cela dépend du lieu. Avant une séance, demandez au professeur quand manger et quelles préparations conviennent à l'activité prévue. Une pause légère et du temps libre évitent d'ajouter trop de visites à la pratique.\"},\"deroulement\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Rishikesh : comprendre le lieu, choisir son école\",\"sub1_title\":\"Le Gange et les ashrams\",\"sub1_desc\":\"Rishikesh associe pèlerinage, enseignements et vie quotidienne au bord du Gange. La proximité du fleuve ne suffit pas à garantir la qualité d'un cours. Demandez qui enseigne, dans quelle langue, à quel niveau et avec quel nombre de participants. Un ashram est un lieu organisé autour d'une pratique et de règles ; ce n'est pas toujours un hôtel avec quelques séances optionnelles.\",\"sub2_title\":\"Une journée équilibrée\",\"sub2_desc\":\"Une séance matinale, un repas, du repos puis une découverte de la ville constituent une proposition plus réaliste que plusieurs cours intensifs entre des visites. En juin, la chaleur et les conditions météorologiques demandent de la souplesse. Prévoyez une salle adaptée et ne choisissez pas systématiquement une séance extérieure uniquement pour la photographie. Les horaires précis dépendent des organisateurs.\"},\"lieux\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Rishikesh : comprendre le lieu, choisir son école\",\"sub1_title\":\"Le Gange et les ashrams\",\"sub1_desc\":\"Rishikesh associe pèlerinage, enseignements et vie quotidienne au bord du Gange. La proximité du fleuve ne suffit pas à garantir la qualité d'un cours. Demandez qui enseigne, dans quelle langue, à quel niveau et avec quel nombre de participants. Un ashram est un lieu organisé autour d'une pratique et de règles ; ce n'est pas toujours un hôtel avec quelques séances optionnelles.\",\"sub2_title\":\"Une journée équilibrée\",\"sub2_desc\":\"Une séance matinale, un repas, du repos puis une découverte de la ville constituent une proposition plus réaliste que plusieurs cours intensifs entre des visites. En juin, la chaleur et les conditions météorologiques demandent de la souplesse. Prévoyez une salle adaptée et ne choisissez pas systématiquement une séance extérieure uniquement pour la photographie. Les horaires précis dépendent des organisateurs.\"},\"reperes\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Questions à poser avant de réserver\",\"sub1_title\":\"Asana, pranayama, méditation\",\"sub1_desc\":\"Asana désigne une posture ; pranayama, un travail sur le souffle dans les traditions concernées. Une pratique respiratoire peut être douce ou exigeante : elle ne se choisit pas à partir de son nom seul. Demandez le contenu du cours, la durée et les adaptations possibles. Les séances publiques de la journée internationale ne correspondent pas toutes à un enseignement individuel.\",\"sub2_title\":\"Est-ce adapté aux débutants ?\",\"sub2_desc\":\"Oui, si le cours est annoncé pour eux et propose des adaptations. Signalez les difficultés physiques et les limites pertinentes à l'enseignant ; ne cherchez pas à imiter une posture inconfortable. Le voyage peut inclure une première découverte sans viser une formation professionnelle. Vérifiez aussi ce qui est inclus : matériel, repas, hébergement et éventuels déplacements ne sont pas automatiquement compris dans un cours.\"},\"visite\":{\"eyebrow\":\"LA JOURNÉE INTERNATIONALE DU YOGA\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"À Rishikesh, choisissez une séance adaptée à votre expérience et un enseignant qui accepte d'expliquer les exercices. Un débutant n'a pas besoin d'un programme intensif. Si vous souhaitez rester plusieurs jours, vérifiez le rythme, les conditions d'hébergement et les possibilités de repos : un ashram, un hôtel et une retraite organisée ne proposent pas la même vie quotidienne.\",\"desc2\":\"En juin, chaleur et pluies possibles influencent les activités. Préférez un espace aéré ou abrité et gardez de l'eau à disposition. Signalez au professeur toute limitation, sans forcer un mouvement pour suivre le groupe. La participation à un événement public ne donne pas accès à tous les espaces d'un centre, et la photographie pendant un cours nécessite l'accord des participants.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Nations Unies - Journée internationale du yoga\",\"link1_url\":\"https://www.un.org/fr/observances/yoga-day\",\"link2_label\":\"Nations Unies - origine du yoga et de la journée\",\"link2_url\":\"https://news.un.org/fr/story/2015/06/318182-premiere-journee-internationale-du-yoga-lonu-en-appelle-ses-bienfaits\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Donner du temps à la pratique.\",\"desc\":\"Une séance ponctuelle peut être une découverte ; plusieurs journées permettent d’explorer une approche avec un enseignant. Nous clarifions votre attente avant de choisir le séjour.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"Les événements publics et les programmes privés sont distincts. Niveau, langue des cours, durée et encadrement sont précisés ; les questions de santé relèvent de professionnels qualifiés.\",\"aside_link_text\":\"Imaginer mon voyage autour de cette fête\",\"aside_link_url\":\"/creer-mon-voyage?envie=yoga-day\"}}",
      "created_at": "2026-10-26T06:44:41.000Z",
      "updated_at": "2026-10-28T09:36:38.000Z"
    },
    {
      "id": 1243,
      "setting_key": "page_onam_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"ONAM\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Onam est une grande fête culturelle du Kerala, liée aux récoltes et au mois de Chingam du calendrier malayalam. Son jour central, Thiruvonam, porte le nom d'un repère astral de ce calendrier. Onam associe un récit traditionnel, des gestes de bienvenue et des retrouvailles ; le nom désigne toute une période festive, et pas seulement un déjeuner.\",\"desc2\":\"Selon la légende, Mahabali est un roi généreux dont le règne est associé à la prospérité. Vishnu se présente sous la forme de Vamana et demande l'espace que peuvent couvrir trois pas. Après avoir couvert les mondes, il reçoit du roi son propre engagement. Mahabali obtient de revenir visiter son peuple : Onam célèbre ce retour. Il s'agit d'un récit religieux transmis, pas d'une biographie historique établie.\"},\"quand\":{\"eyebrow\":\"ONAM\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"Les dix jours habituels vont d'Atham à Thiruvonam, généralement en août ou septembre. Thiruvonam est le point culminant, mais les manifestations locales peuvent avoir lieu avant ou après. Les courses de bateaux possèdent leurs propres calendriers : ne supposez pas qu'une course célèbre tombe le jour de votre repas d'Onam. Consultez Kerala Tourism pour l'édition concernée.\"},\"traditions\":{\"eyebrow\":\"ONAM\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/festival-onam-960.webp\",\"imageAlt\":\"Pookkalam, composition florale réalisée pour Onam\",\"captionText\":\"Pookkalam, composition florale réalisée pour Onam.\",\"authorName\":\"Ymchaitu\",\"authorLink\":\"#\",\"licenseName\":\"CC BY-SA 3.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"Les pookkalams, compositions florales, décorent les seuils et évoluent pendant la fête. Les traditions peuvent aussi inclure des danses, des processions et, selon le lieu et le programme, des jeux ou des courses de bateaux. La fête a une dimension familiale importante : une scène publique permet d'observer, tandis qu'une rencontre dans une maison se prépare avec ses habitants.\"},\"importance\":{\"eyebrow\":\"ONAM\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"Onam exprime l'idée d'accueil, de prospérité partagée et de mémoire collective. Il occupe une place importante dans l'identité culturelle du Kerala et réunit des personnes de diverses communautés. Les gestes les plus simples — choisir les fleurs, préparer les plats, accueillir les proches — aident à comprendre ce sentiment d'appartenance mieux qu'une succession de spectacles.\"},\"saveurs\":{\"eyebrow\":\"ONAM\",\"title\":\"Les saveurs et les moments de partage.\",\"image\":\"/meal-inde-du-sud-960.webp\",\"imageAlt\":\"Sadya végétarienne du Kerala, servie sur feuille de bananier\",\"captionText\":\"Sadya végétarienne du Kerala, servie sur feuille de bananier. Photographie de la tradition culinaire.\",\"authorName\":\"Joelgeorge181\",\"authorLink\":\"#\",\"licenseName\":\"CC BY-SA 4.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP.\",\"desc\":\"L'Onasadya est un repas végétarien de fête servi traditionnellement sur feuille de bananier. Riz, légumes, préparations à la noix de coco, condiments et payasam composent un ensemble dont le nombre de plats varie. Le Kerala propose de nombreuses recettes : un accompagnement permet d'expliquer l'ordre du service et les saveurs, sans imposer de manger à la main. Les allergies doivent être signalées.\"},\"deroulement\":{\"eyebrow\":\"ONAM\",\"title\":\"Mahabali, le retour d'un roi et l'accueil\",\"sub1_title\":\"Le récit de Vamana\",\"sub1_desc\":\"Dans un récit associé à Onam, le roi Mahabali règne avec générosité. Vishnu se présente sous la forme de Vamana et demande une portion de terre mesurée par trois pas. Le récit conduit au départ du roi, qui obtient de revenir visiter son peuple. Onam célèbre ce retour. Il s'agit d'une tradition mythologique : on ne présente pas Mahabali comme un souverain dont le règne serait daté historiquement.\",\"sub2_title\":\"Une mémoire de prospérité\",\"sub2_desc\":\"L'évocation d'un royaume juste et prospère donne du sens à l'accueil, au repas et aux retrouvailles. Onam est devenu une grande célébration de l'identité du Kerala, vécue au-delà d'un seul cadre domestique ou religieux. Les familles, écoles, associations et communautés de la diaspora peuvent lui donner des formes différentes. Le visiteur découvre donc aussi une culture de l'hospitalité.\",\"sub3_title\":\"Atham et Thiruvonam\",\"sub3_desc\":\"La période commence à Atham et culmine à Thiruvonam dans le mois de Chingam du calendrier malayalam. Cette succession explique les préparatifs étalés sur plusieurs jours. Le tapis de fleurs, ou pookalam, est un geste visible de l'accueil. Son dessin et son ampleur varient : les concours publics et les réalisations familiales n'ont pas nécessairement le même sens ni les mêmes contraintes.\"},\"lieux\":{\"eyebrow\":\"ONAM\",\"title\":\"Le Kerala à travers ses gestes de fête\",\"sub1_title\":\"Le repas sur feuille de bananier\",\"sub1_desc\":\"La sadya réunit plusieurs préparations végétariennes servies sur une feuille de bananier. Riz, légumes, condiments et desserts composent un ensemble dont l'ordre et les saveurs font partie de l'expérience. Le nombre de plats varie ; il n'existe pas un menu unique imposé à toutes les familles. Demandez comment commencer et goûtez progressivement plutôt que de vouloir identifier chaque préparation avant de manger.\",\"sub2_title\":\"Fleurs, arts et rendez-vous publics\",\"sub2_desc\":\"Les décors floraux et les manifestations artistiques sont de bonnes portes d'entrée. Les courses de bateaux et le Pulikali possèdent des lieux et des programmes spécifiques : ils ne se déroulent pas dans chaque ville le jour de Thiruvonam. Pour voir un événement précis, vérifiez son calendrier séparément. Une photographie d'une course de bateaux ne suffit pas à annoncer qu'elle sera incluse dans votre séjour.\"},\"reperes\":{\"eyebrow\":\"ONAM\",\"title\":\"Vivre Onam sans courir d'un événement à l'autre\",\"sub1_title\":\"Choisir une base\",\"sub1_desc\":\"Kochi, Thrissur ou Thiruvananthapuram donnent accès à des cadres urbains différents. Les backwaters permettent une autre découverte du Kerala, mais ne garantissent pas la présence d'une célébration publique à proximité de l'hébergement. Choisissez d'abord le type de rencontre souhaitée, puis le lieu de séjour. Une invitation familiale nécessite un accord préparé et ne doit pas être traitée comme une visite libre.\",\"sub2_title\":\"La météo et le respect du repas\",\"sub2_desc\":\"Août et septembre peuvent encore apporter des pluies ; gardez une solution abritée et un programme souple. Pour la sadya, indiquez à l'avance les allergies et les restrictions alimentaires : végétarien ne signifie pas sans produits laitiers ou sans allergènes. Une pause autour d'un repas bien préparé peut donner plus de compréhension qu'une longue journée de déplacements entre scènes de fête.\"},\"visite\":{\"eyebrow\":\"ONAM\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"Choisissez une expérience principale : découverte d'un pookkalam, repas de sadya ou manifestation culturelle dont la date est confirmée. Une étape à Kochi peut se combiner avec les backwaters, mais les déplacements demandent du temps. Pour une course, vérifiez le site, les places et le programme ; la présence au Kerala pendant Onam ne garantit pas d'en voir une.\",\"desc2\":\"La période peut être pluvieuse : gardez une alternative abritée et évitez d'enchaîner trop de trajets. Demandez avant de photographier une décoration privée ou une famille. Une sadya réservée dans un restaurant est différente d'un repas dans une maison ; les deux peuvent être intéressants si le cadre est présenté honnêtement. Laissez un temps calme après le repas pour apprécier la journée.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Kerala Tourism · légende de Mahabali\",\"link1_url\":\"#\",\"link2_label\":\"Kerala Tourism · calendrier de Thiruvonam\",\"link2_url\":\"#\",\"link3_label\":\"Kerala Tourism · découvrir l'Onasadya\",\"link3_url\":\"#\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Le Kerala à travers ses gestes.\",\"desc\":\"Les compositions florales, les repas et les manifestations culturelles apportent plusieurs regards sur Onam. Une étape peut se relier à Kochi ou aux backwaters.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"Le programme dépend de la localité et des dates retenues. Les rencontres et repas particuliers ne sont inclus que lorsqu’ils sont confirmés avec les prestataires.\",\"aside_link_text\":\"Imaginer mon voyage autour de cette fête\",\"aside_link_url\":\"/creer-mon-voyage?envie=onam\"}}",
      "created_at": "2026-10-26T06:54:52.000Z",
      "updated_at": "2026-10-28T10:15:59.000Z"
    },
    {
      "id": 1246,
      "setting_key": "page_durga_puja_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Puja signifie un acte de culte ou d'hommage. Durga Puja honore la déesse Durga et rappelle, dans le récit hindou, sa victoire sur Mahishasura, le démon-buffle. Au Bengale, la fête évoque aussi le retour de la déesse auprès de sa famille. Le combat symbolique et les retrouvailles donnent deux lectures complémentaires des représentations que l'on découvre.\",\"desc2\":\"Les célébrations familiales et aristocratiques ont progressivement laissé une large place aux pujas de quartier et aux créations collectives. À Kolkata, des ateliers, comités, artistes et habitants préparent pendant des mois un événement éphémère. La Durga Puja de Kolkata a été inscrite en 2021 sur la Liste représentative du patrimoine culturel immatériel de l'humanité de l'UNESCO.\"},\"quand\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"Le calendrier lunaire place habituellement la fête en septembre ou octobre. Les journées de Shashthi, Saptami, Ashtami, Navami et Dashami forment le cœur des célébrations. Mahalaya marque un autre repère en amont. Pour voyager, choisissez vos jours selon votre intérêt : ateliers avant l'ouverture, pandals pendant la fête ou processions finales. Les horaires locaux varient.\"},\"traditions\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"À Kumartuli, un artisan prépare les représentations de Durga\",\"captionText\":\"À Kumartuli, un artisan prépare les représentations de Durga.\",\"authorName\":\"Mike Prince\",\"authorLink\":\"#\",\"licenseName\":\"CC BY 2.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"Les pandals sont des pavillons temporaires, parfois conçus autour d'un thème artistique ou social. Ils abritent des représentations de Durga et de ses enfants. On y entend le dhaak, tambour bengali, et l'on peut observer des prières et des rassemblements. À Dashami, les processions et immersions marquent les adieux à la déesse. Les visites des ateliers de Kumartuli se préparent avant la fête, dans le respect du travail des artisans.\"},\"importance\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"Durga Puja associe dévotion, création et vie de quartier. Le patrimoine se trouve autant dans les techniques et la coopération que dans les statues achevées. Pour le visiteur, comprendre qui a imaginé un pandal et comment il a été construit donne du sens à la promenade. Il n'est pas nécessaire de partager les croyances pour apprécier ce travail collectif.\"},\"saveurs\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"Le bhog, repas offert puis partagé dans certaines pujas, peut comprendre du khichuri et des accompagnements ; la distribution dépend du lieu. Les douceurs bengalies permettent de prolonger la découverte dans une boutique. Demandez avant de participer à un repas communautaire et vérifiez les ingrédients : un moment de partage religieux n'est pas un buffet accessible sans conditions.\"},\"deroulement\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"La déesse, la famille et la ville\",\"sub1_title\":\"Durga et Mahishasura\",\"sub1_desc\":\"Le récit religieux présente Durga affrontant Mahishasura, le démon-buffle. Sa victoire incarne la puissance protectrice de la déesse et la victoire du bien sur le mal. Au Bengale, la fête évoque aussi son retour auprès de sa famille. Ces lectures se complètent : les représentations montrent une figure divine, mais la célébration porte également des sentiments familiers de retour et de séparation.\",\"sub2_title\":\"Des demeures aux quartiers\",\"sub2_desc\":\"Des célébrations familiales coexistent avec de grandes pujas communautaires. Les comités de quartier, les artistes et les artisans préparent des installations appelées pandals. Il ne s'agit pas seulement de temples temporaires : leur scénographie peut développer un thème artistique. Les styles varient beaucoup, et une visite de plusieurs quartiers révèle davantage qu'une liste des installations les plus médiatisées.\",\"sub3_title\":\"Un patrimoine vivant\",\"sub3_desc\":\"La Durga Puja à Kolkata est inscrite depuis 2021 sur la Liste représentative du patrimoine culturel immatériel de l'humanité de l'UNESCO. Cette reconnaissance concerne une pratique collective, ses savoir-faire et sa transmission. Elle ne transforme pas la fête en spectacle destiné aux touristes. Les habitants restent les premiers acteurs et les espaces de dévotion demandent une présence respectueuse.\"},\"lieux\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"De l'atelier à l'immersion\",\"sub1_title\":\"Kumartuli avant les célébrations\",\"sub1_desc\":\"Le quartier des ateliers permet de voir la fabrication des images de la déesse, lorsque les artisans acceptent des visiteurs. Argile, armatures, peinture et ornements participent à un travail de longue préparation. À l'approche de la fête, les délais sont serrés : demandez l'autorisation, ne touchez pas les œuvres et laissez les passages libres. L'atelier n'est pas un décor installé pour la photographie.\",\"sub2_title\":\"Les principaux jours\",\"sub2_desc\":\"Les jours de Shashthi, Saptami, Ashtami, Navami et Dashami structurent la phase principale, avec des rites qui diffèrent selon les communautés. On peut entendre les tambours dhak, voir les offrandes et assister à certains moments publics. Dashami marque les adieux et l'immersion des images. Les processions et accès aux berges sont soumis à l'organisation locale ; on ne s'y rend pas sans vérifier les conditions.\"},\"reperes\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"Découvrir Kolkata pendant la fête\",\"sub1_title\":\"Une visite par quartiers\",\"sub1_desc\":\"Le soir révèle les éclairages et l'énergie de la foule ; une visite plus tôt peut offrir de meilleures conditions pour observer la création artistique. Choisissez un ensemble cohérent de quartiers et un point de retour, plutôt qu'un trajet traversant toute la ville. Les fermetures de circulation et les files d'attente peuvent transformer les temps de déplacement. Une promenade guidée doit garder des pauses.\",\"sub2_title\":\"Le bhog et les questions pratiques\",\"sub2_desc\":\"Le bhog est une nourriture offerte dans le contexte rituel, puis parfois partagée selon les usages de la puja. Il ne faut pas supposer qu'un repas est servi à tout moment ni que chaque lieu accueille les visiteurs de la même manière. Portez une tenue confortable, demandez avant de photographier une cérémonie et évitez le flash près des personnes en prière. Pour les enfants, choisissez une visite courte et un lieu moins dense.\"},\"visite\":{\"eyebrow\":\"DURGA PUJA\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"À Kolkata, sélectionnez quelques pandals proches plutôt qu'un circuit qui traverse toute la ville. Une visite de jour permet de lire les détails ; une courte sortie le soir révèle les lumières, avec une affluence plus forte. Un guide aide à relier les images au récit et à lire les thèmes, mais ne garantit pas de contourner les files ou les fermetures temporaires.\",\"desc2\":\"Prévoyez des pauses, un point de rendez-vous et des déplacements souples. Les rues peuvent être réglementées pendant les rassemblements. Demandez avant de photographier des fidèles ou les ateliers, et ne bloquez pas les passages pour cadrer une image. Les immersions demandent une observation à distance dans les zones autorisées ; elles ne constituent pas une activité où le visiteur intervient librement.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Incredible India · traditions de Durga Puja\",\"link1_url\":\"#\",\"link2_label\":\"UNESCO · la Durga Puja à Kolkata, en français\",\"link2_url\":\"#\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Une ville qui se transforme.\",\"desc\":\"Les créations éphémères et les quartiers donnent à Kolkata un rythme particulier. Nous cherchons un équilibre entre découverte, marche et temps de pause.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"La circulation et la foule peuvent modifier les déplacements. Les visites se préparent avec souplesse, un accompagnement local et des hébergements bien situés.\",\"aside_link_text\":\"Imaginer mon voyage autour de cette fête\",\"aside_link_url\":\"/creer-mon-voyage?envie=durga-puja\"}}",
      "created_at": "2026-10-26T07:04:31.000Z",
      "updated_at": "2026-10-26T07:07:40.000Z"
    },
    {
      "id": 1249,
      "setting_key": "page_diwali_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Deepavali vient du sanskrit et désigne une « rangée de lampes ». Le mot Diwali en est la forme la plus courante dans le nord de l'Inde. La fête est connue comme celle des lumières, mais son calendrier, ses récits et ses formes rituelles changent d'un État à l'autre. Le nom renvoie donc à une diversité de pratiques, et pas à une fête uniforme.\",\"desc2\":\"Dans une grande partie du Nord, Diwali est associée au retour du roi Rama à Ayodhya après quatorze années d'exil et sa victoire sur Ravana. Les habitants auraient illuminé la ville de petites lampes à huile pour guider ses pas. D'autres traditions mettent au premier plan la déesse Lakshmi, la victoire de Krishna sur le démon Narakasura ou des événements majeurs du jaïnisme et du sikhisme.\"},\"quand\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"La date change chaque année selon les calendriers lunaires indiens ; elle tombe généralement entre la mi-octobre et la mi-novembre. Les célébrations s'étendent sur plusieurs jours, dont Dhanteras, Naraka Chaturdashi, la soirée principale de Diwali, Govardhan Puja et Bhai Dooj. Chaque journée possède ses propres coutumes, et toutes les familles ne les suivent pas de la même manière.\"},\"traditions\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/festival-diwali-960.webp\",\"imageAlt\":\"Lampes diya allumées pour Diwali.\",\"captionText\":\"Lampes diya allumées pour Diwali.\",\"authorName\":\"PilotChicago\",\"authorLink\":\"#\",\"licenseName\":\"CC BY-SA 4.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"Les diyas, lampes en terre cuite, les rangolis et les décorations accompagnent les préparatifs. Les marchés s'animent et des familles rendent hommage à Lakshmi. Les rues illuminées sont visibles publiquement ; une cérémonie dans une maison exige une invitation. Les feux d'artifice dépendent des usages et des règles locales : ils ne doivent pas être promis comme une prestation systématique.\"},\"importance\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"La fête relie l'espoir de prospérité à la gratitude et aux retrouvailles. Observer un potier préparer des lampes ou expliquer un rangoli permet de découvrir le travail derrière la lumière. Une fête intime peut être aussi forte qu'une grande illumination. Le voyage gagne à respecter le temps des familles, qui reçoivent leurs proches avant de recevoir des visiteurs.\"},\"saveurs\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"Les mithais, douceurs offertes et échangées, occupent une place importante. Les recettes dépendent de la région et de la maison. Une dégustation choisie peut présenter quelques textures et ingrédients sans chercher à tout goûter. Signalez les allergies aux fruits à coque et aux produits laitiers ; un cadeau gourmand se choisit aussi selon les habitudes de la famille qui le reçoit.\"},\"deroulement\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Une lumière, plusieurs récits\",\"sub1_title\":\"Le sens de Deepavali\",\"sub1_desc\":\"Deepavali évoque une rangée de lampes. Les diyas, petites lampes souvent en terre cuite, donnent à la fête son image la plus connue. La lumière n'est pas seulement une décoration : elle accompagne des gestes religieux et familiaux. Le nettoyage des maisons, les achats et les préparatifs comptent également. Pour comprendre la fête, il est utile de voir ce qui précède la soirée illuminée.\",\"sub2_title\":\"Rama, Lakshmi et d'autres traditions\",\"sub2_desc\":\"Dans une tradition importante du Nord, Diwali rappelle le retour de Rama à Ayodhya après son exil et la victoire sur Ravana. La vénération de Lakshmi, associée à la prospérité, tient aussi une place majeure. D'autres régions mettent en avant d'autres récits. Les traditions jaïnes et sikhes donnent à cette période des significations propres ; il serait inexact de raconter une seule histoire valable pour tous.\",\"sub3_title\":\"Une saison de fête, pas seulement une nuit\",\"sub3_desc\":\"Dhanteras, Naraka Chaturdashi, la soirée principale, Govardhan Puja et Bhai Dooj font partie de séquences suivies dans plusieurs régions. Leurs dates, leur ordre vécu et leur importance peuvent varier. La journée principale ne résume donc pas l'ensemble. Vérifiez le calendrier de votre lieu de séjour et les manifestations auxquelles il est possible d'assister, sans annoncer tous les rites dans un seul programme.\"},\"lieux\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Ce que l'on découvre dans la vie locale\",\"sub1_title\":\"Marchés et artisans\",\"sub1_desc\":\"Les marchés de lampes, les tissus et les étals de douceurs montrent une autre face de la fête. Une rencontre avec un potier permet de comprendre l'objet avant de le voir allumé. Les rangoli, dessins réalisés au sol selon les usages locaux, accueillent et embellissent les entrées. Observez sans marcher dessus ; demandez l'accord avant d'entrer dans une maison pour photographier les préparatifs.\",\"sub2_title\":\"La soirée dans une famille\",\"sub2_desc\":\"Une invitation préparée peut permettre de partager un repas et de recevoir une explication des gestes, si les hôtes le souhaitent. Il n'est pas nécessaire de participer à un rite pour être accueilli. Demandez ce qui convient pour la tenue et les petits présents ; les coutumes de table et les attentes varient. La rencontre doit laisser les hôtes vivre leur fête, sans imposer une succession de photographies.\"},\"reperes\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Choisir une expérience confortable\",\"sub1_title\":\"Jaipur, une ville ou un village\",\"sub1_desc\":\"Des rues commerçantes illuminées offrent un cadre différent d'une soirée dans un quartier résidentiel. La meilleure option dépend de votre intérêt : lumière urbaine, artisanat, partage familial ou recueillement. N'annoncez pas un accès à une cérémonie privée sans invitation confirmée. Une sortie courte au bon moment peut être complétée par une journée plus calme et des visites de la ville.\",\"sub2_title\":\"Bruit, fumée et déplacements\",\"sub2_desc\":\"Les pétards et la qualité de l'air peuvent gêner certaines personnes, et les règles locales évoluent. Prévoyez une possibilité de rentrer facilement et une soirée calme si vous êtes sensible au bruit ou à la fumée. Gardez de l'espace entre vous et les lampes, et ne laissez pas un enfant manipuler un feu. Les transports, commerces et monuments peuvent adopter des horaires particuliers pendant la fête.\"},\"visite\":{\"eyebrow\":\"DIWALI / DEEPAVALI\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"À Jaipur, les marchés éclairés peuvent accompagner un séjour au Rajasthan ; Ayodhya ou Amritsar proposent d'autres lectures de la période. Choisissez un lieu et vérifiez les dates des manifestations officielles. Pour une expérience dans une maison, préparez l'invitation, les attentes et la durée avec vos hôtes. Une visite d'illuminations ne donne pas automatiquement accès à une puja familiale.\",\"desc2\":\"Réservez les hébergements et transports à l'avance, en conservant de la souplesse pour les commerces fermés et les horaires modifiés. Préférez une promenade accompagnée à une soirée trop chargée. Bruit, fumée et affluence peuvent varier : choisissez votre cadre selon votre confort. Une soirée calme autour des lampes reste une façon complète de découvrir la fête.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"link1_label\":\"Incredible India · traditions de Diwali\",\"link1_url\":\"#\",\"link2_label\":\"Rajasthan Tourism · manifestations et repères\",\"link2_url\":\"#\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"L’art de la lumière partagée.\",\"desc\":\"Les diyas et les réunions familiales donnent à Diwali sa tonalité chaleureuse. Nous préparons les étapes pour vous laisser profiter des atmosphères sans subir les affluences.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"Les invitations dans les maisons et les visites d’ateliers sont confirmées avec nos correspondants. Nous ne promettons pas d’accès sans accord préalable.\",\"aside_link_text\":\"Imaginer mon voyage autour de cette fête\",\"aside_link_url\":\"/creer-mon-voyage?envie=diwali\"}}",
      "created_at": "2026-10-26T07:19:19.000Z",
      "updated_at": "2026-10-26T07:23:27.000Z"
    },
    {
      "id": 1252,
      "setting_key": "page_pushkar_articles",
      "setting_value": "{\"origines\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Le nom, les origines et les récits.\",\"desc1\":\"Pushkar est traditionnellement associé au lotus. Selon une légende hindoue, Brahma laisse tomber une fleur dont la chute donne naissance au lac sacré. Cette histoire explique le lien entre la ville, son nom et le pèlerinage. Le temple de Brahma est l'un de ses repères majeurs ; le récit doit être présenté comme une tradition religieuse, et non comme une origine géologique du lac.\",\"desc2\":\"La foire, ou mela, associe le commerce des animaux et un rassemblement religieux autour de Kartik Purnima, la pleine lune de Kartik. Les échanges de bétail répondent à une vie économique rurale ; les pèlerins viennent pour le lac et les lieux de culte. Les manifestations culturelles organisées ajoutent une troisième dimension. Ces temps se croisent, mais leur rythme n'est pas identique.\"},\"quand\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Quand la fête a-t-elle lieu ?\",\"desc\":\"La période tombe généralement en octobre ou novembre. Le commerce des animaux peut être actif avant le sommet du pèlerinage ; les spectacles suivent un programme distinct. Si vous souhaitez voir les animaux, il faut choisir vos dates pour cela, et pas seulement arriver le jour de la pleine lune. Vérifiez le calendrier officiel de la foire pour votre année.\"},\"traditions\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Ce que l'on peut voir et comprendre.\",\"image\":\"/festival-pushkar-960.webp\",\"imageAlt\":\"Dromadaire paré pour la foire de Pushkar\",\"captionText\":\"Dromadaire paré pour la foire de Pushkar, au Rajasthan.\",\"authorName\":\"anurag agnihotri\",\"authorLink\":\"#\",\"licenseName\":\"CC BY 2.0\",\"licenseLink\":\"#\",\"captionNote\":\"WebP, sans recadrage.\",\"desc\":\"Selon les jours, on découvre des négociations, des animaux ornés, des marchés, des musiques et des concours annoncés au programme. Autour du lac, les ghats accueillent les pratiques religieuses et les pèlerins. La foire n'est pas une représentation permanente : certains terrains changent rapidement d'activité. Un guide aide à distinguer les lieux de commerce, les scènes culturelles et les espaces de recueillement.\"},\"importance\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Pourquoi cette fête compte.\",\"desc\":\"Pushkar montre comment une petite ville relie un pèlerinage, des échanges ruraux et l'accueil de visiteurs. Son intérêt est dans ces voisinages, pas seulement dans le nombre de dromadaires. Comprendre un marché ou écouter l'explication d'un ghat rend le parcours plus précis. Les pèlerins et les vendeurs ont leur propre raison d'être là ; ils ne sont pas des figurants.\"},\"saveurs\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Les saveurs et les moments de partage.\",\"desc\":\"La découverte culinaire se fait dans le respect du caractère sacré de la ville et de ses usages végétariens. Aucun menu unique ne définit la foire. Choisissez une adresse calme pour goûter des préparations locales et demandez la composition des plats. Une pause hors des terrains de rassemblement permet aussi de retrouver un peu de fraîcheur et de repos.\"},\"deroulement\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Le lac sacré et la rencontre des éleveurs\",\"sub1_title\":\"Le récit de Brahma\",\"sub1_desc\":\"Une tradition religieuse associe la naissance du lac à un lotus lié à Brahma. Le nom de Pushkar est souvent rapproché de ce motif. Ce récit appartient à la géographie sacrée du lieu ; il ne remplace pas une histoire documentée de la ville. Le temple de Brahma et les ghats donnent au pèlerinage une place centrale, même lorsque la foire attire l'attention des visiteurs.\",\"sub2_title\":\"Kartik Purnima et le pèlerinage\",\"sub2_desc\":\"La pleine lune de Kartik est un moment important du rassemblement. Les fidèles viennent pour les pratiques religieuses autour du lac, tandis que d'autres activités se déroulent sur les espaces de foire. Le calendrier du commerce animal et celui des manifestations publiques ne se superposent pas toujours. Arriver au dernier jour peut permettre de voir le pèlerinage sans retrouver la même activité des éleveurs.\",\"sub3_title\":\"Une économie rurale derrière la fête\",\"sub3_desc\":\"Le rassemblement des éleveurs permet d'approcher la place du bétail, des déplacements et des échanges dans la vie régionale. Les conditions du commerce et le nombre d'animaux évoluent d'une édition à l'autre. Évitez les promesses fondées sur des photographies anciennes. Le programme touristique offre une lecture différente de celle des personnes venues travailler : garder cette distinction rend la visite plus juste.\"},\"lieux\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Deux espaces, deux façons de regarder\",\"sub1_title\":\"Autour du lac\",\"sub1_desc\":\"Les ghats sont des lieux de pratique, pas des gradins pour une photographie panoramique. Respectez les règles concernant les chaussures, les prises de vue et les cérémonies. Un guide peut expliquer les gestes à distance sans vous entraîner dans un rite non souhaité. Demandez clairement ce qui est proposé et ce qui est payant avant d'accepter un service religieux.\",\"sub2_title\":\"Sur le terrain de foire\",\"sub2_desc\":\"Les animations, spectacles et concours éventuels suivent le programme officiel. Choisissez les moments qui vous intéressent et gardez un point de rendez-vous facile à retrouver. La poussière, les sols irréguliers et le soleil peuvent fatiguer ; un parcours court et une pause valent mieux qu'une présence continue. Photographiez les personnes avec leur accord et évitez de gêner les échanges commerciaux.\"},\"reperes\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Passer plusieurs jours à Pushkar\",\"sub1_title\":\"La ville en dehors du grand rassemblement\",\"sub1_desc\":\"Une promenade dans les rues, les boutiques et les environs montre une ville qui existe toute l'année. Les cafés et les hébergements n'offrent pas tous la même atmosphère ; choisissez selon votre besoin de calme. Une excursion vers Ajmer peut compléter la compréhension de la région, mais elle ne doit pas supprimer le temps nécessaire à la foire et au lac.\",\"sub2_title\":\"Quelle période et quelles saveurs ?\",\"sub2_desc\":\"Pour les animaux, le pèlerinage ou les concerts, les jours les plus adaptés peuvent être différents : partez de votre centre d'intérêt puis vérifiez l'édition. La cuisine de Pushkar est largement végétarienne et les règles locales doivent être respectées. Goûtez dans un établissement soigneusement choisi, gardez de l'eau à disposition et prévoyez une couche pour les matinées fraîches de l'automne. Réservez l'hébergement assez tôt pour choisir sa situation.\"},\"visite\":{\"eyebrow\":\"LA FOIRE DE PUSHKAR\",\"title\":\"Vivre la fête à votre rythme.\",\"desc1\":\"Consacrez un temps aux terrains de la foire et un autre à la ville, plutôt que de passer sans transition d'un marché d'animaux à un rite au bord du lac. Pushkar peut s'inscrire entre Jaipur et d'autres étapes du Rajasthan. Les hébergements se remplissent pendant la foire : le confort et la distance à pied deviennent des critères aussi importants que la vue.\",\"desc2\":\"Demandez avant les portraits, gardez vos distances avec les animaux et suivez les règles de photographie et de chaussures sur les ghats. Ne photographiez pas les bains rituels sans autorisation. Toute cérémonie ou offrande payante doit être expliquée et acceptée clairement à l'avance. Prévoir une visite accompagnée et des pauses aide à apprécier l'ambiance sans rester toute la journée dans la foule.\"},\"sources\":{\"eyebrow\":\"POUR ALLER PLUS LOIN\",\"title\":\"Sources officielles et informations utiles.\",\"desc\":\"Consultez ces organismes pour approfondir les récits, découvrir les traditions et vérifier les dates ou le programme de votre année. Une ancienne édition ne confirme pas les manifestations de l'année suivante. Les liens s'ouvrent dans un nouvel onglet.\",\"source1_text\":\"Rajasthan Tourism · la foire de Pushkar\",\"source1_url\":\"https://www.tourism.rajasthan.gov.in/\",\"source2_text\":\"Rajasthan Tourism · histoire et lieux de Pushkar\",\"source2_url\":\"https://www.tourism.rajasthan.gov.in/\"},\"split\":{\"title\":\"Un voyage, pas seulement un événement.\",\"desc1\":\"Une fête peut devenir le fil conducteur de votre circuit en Inde. Nous l'inscrivons dans un parcours équilibré, avec des découvertes culturelles, des adresses choisies et des temps libres.\",\"desc2\":\"Les périodes indiquées sont des repères saisonniers. Les fêtes liées aux calendriers lunaires changent de date chaque année. Avant toute réservation, nous confirmons les célébrations, leur accessibilité et les prestations possibles.\"},\"context\":{\"eyebrow\":\"LE REGARD INDEORA\",\"title\":\"Le rassemblement et le pèlerinage.\",\"desc\":\"Pushkar associe une foire à des temps religieux et à la vie d’une petite ville. Les différents événements demandent de choisir les dates avec précision.\",\"aside_eyebrow\":\"POUR BIEN LE VIVRE\",\"aside_desc\":\"Le calendrier officiel et l’affluence influencent le séjour. Nous anticipons les hébergements et conservons un rythme adapté autour des visites.\",\"linkText\":\"Imaginer mon voyage autour de cette fête\",\"linkUrl\":\"/creer-mon-voyage?envie=pushkar\"}}",
      "created_at": "2026-10-26T07:29:11.000Z",
      "updated_at": "2026-10-26T07:31:21.000Z"
    },
    {
      "id": 1255,
      "setting_key": "page_conseils_pratiques_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Guide pratique\",\"breadcrumbText\":\"Conseils pratiques pour votre voyage en Inde\",\"image\":\"/detail-rhythm.jpg\",\"imageAlt\":\"Les bons repères. L’esprit libre.\",\"eyebrow\":\"GUIDE PRATIQUE · VOYAGER EN INDE\",\"title\":\"Les bons repères.\\nL’esprit libre.\",\"desc\":\"Visa, argent, communications et habitudes locales : des réponses concrètes pour préparer votre voyage, sans en perdre le plaisir.\"}",
      "created_at": "2026-10-26T07:35:59.000Z",
      "updated_at": "2026-11-23T06:45:58.000Z"
    },
    {
      "id": 1256,
      "setting_key": "page_conseils_pratiques_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-26T07:35:59.000Z",
      "updated_at": "2026-10-26T08:41:30.000Z"
    },
    {
      "id": 1257,
      "setting_key": "page_conseils_pratiques_nav",
      "setting_value": "[{\"label\":\"Avant de partir\",\"url\":\"#documents\"},{\"label\":\"Les premiers pas\",\"url\":\"#arrivee\"},{\"label\":\"Au quotidien\",\"url\":\"#argent\"},{\"label\":\"Rester en lien\",\"url\":\"#communications\"},{\"label\":\"À la rencontre des saveurs\",\"url\":\"#table\"},{\"label\":\"Les gestes qui ouvrent les portes\",\"url\":\"#culture\"},{\"label\":\"Bagages & confort\",\"url\":\"#chapitre-7\"},{\"label\":\"Rythme & distances\",\"url\":\"#chapitre-8\"},{\"label\":\"Avant & pendant le séjour\",\"url\":\"#chapitre-9\"}]",
      "created_at": "2026-10-26T07:35:59.000Z",
      "updated_at": "2026-10-26T07:35:59.000Z"
    },
    {
      "id": 1258,
      "setting_key": "page_conseils_pratiques_chapters",
      "setting_value": "[{\"id\":\"documents\",\"number\":\"01\",\"eyebrow\":\"Avant de partir\",\"title\":\"Visa, passeport & documents\",\"items\":[{\"question\":\"Vos formalités\",\"answer\":\"Consultez le portail officiel indianvisaonline.gov.in pour les conditions de visa correspondant à votre nationalité, votre passeport et la durée envisagée. L’obtention du visa et la validité des documents relèvent du voyageur.\"},{\"question\":\"Le dossier à garder avec vous\",\"answer\":\"Conservez les coordonnées de notre équipe, le programme confirmé, vos réservations et les informations de votre assurance. Une copie accessible de vos documents peut faciliter les démarches en cas de besoin.\"},{\"question\":\"Votre assurance\",\"answer\":\"Vérifiez ce que couvre votre contrat : assistance, hospitalisation, rapatriement et activités prévues. Les questions de santé et les besoins personnels se préparent avec des professionnels qualifiés.\"}]},{\"id\":\"arrivee\",\"number\":\"02\",\"eyebrow\":\"Les premiers pas\",\"title\":\"Retrouver votre chauffeur\",\"items\":[{\"question\":\"Le transfert confirmé\",\"answer\":\"Votre document de voyage précise l’arrivée, le transfert prévu et les coordonnées utiles. Communiquez-nous les informations du vol pour que l’organisation corresponde à votre arrivée.\"},{\"question\":\"Un changement de vol\",\"answer\":\"Prévenez l’équipe dès que possible en cas de modification ou de retard. Les ajustements sont organisés selon la situation et les prestations réservées.\"},{\"question\":\"La première journée\",\"answer\":\"Nous préférons une arrivée qui laisse le temps de s’installer. Les visites se répartissent selon l’horaire du vol, votre fatigue et le trajet jusqu’à l’hébergement.\"}]},{\"id\":\"argent\",\"number\":\"03\",\"eyebrow\":\"Au quotidien\",\"title\":\"Argent & budget\",\"items\":[{\"question\":\"Les dépenses sur place\",\"answer\":\"La monnaie est la roupie indienne. Votre devis distingue les prestations incluses des dépenses personnelles, des repas non compris et des activités facultatives.\"},{\"question\":\"Espèces et cartes\",\"answer\":\"Prévoyez plusieurs moyens de paiement et vérifiez avec votre banque les frais et les conditions d’utilisation à l’étranger. Les petites dépenses peuvent demander des espèces.\"},{\"question\":\"Pourboires\",\"answer\":\"Ils sont laissés à votre appréciation. Nous pouvons vous donner des repères selon les prestations du séjour et le nombre de voyageurs ; ils ne remplacent pas un paiement prévu au programme.\"}]},{\"id\":\"communications\",\"number\":\"04\",\"eyebrow\":\"Rester en lien\",\"title\":\"SIM, eSIM & communications\",\"items\":[{\"question\":\"Avant le départ\",\"answer\":\"Vérifiez que votre téléphone est compatible avec la solution envisagée et regardez les conditions de votre opérateur pour l’Inde. Une eSIM dépend du téléphone et du fournisseur.\"},{\"question\":\"Pendant le voyage\",\"answer\":\"La qualité du réseau varie selon les régions et les hébergements. En montagne ou dans certaines zones rurales, il faut prévoir des périodes avec une connexion limitée.\"},{\"question\":\"Nos échanges\",\"answer\":\"Conservez nos coordonnées et celles des transferts confirmés. Nous discutons avec vous du moyen de communication le plus pratique pour votre séjour.\"}]},{\"id\":\"table\",\"number\":\"05\",\"eyebrow\":\"À la rencontre des saveurs\",\"title\":\"Boire & manger\",\"items\":[{\"question\":\"Vos préférences\",\"answer\":\"Indiquez-nous les allergies, restrictions et habitudes alimentaires au moment de la préparation. Nous transmettons ces informations et vérifions les possibilités auprès des prestataires.\"},{\"question\":\"La découverte culinaire\",\"answer\":\"Le niveau d’épices et les traditions changent selon les régions. Nous pouvons associer un repas, un marché ou une activité culinaire au programme, lorsqu’ils sont confirmés.\"},{\"question\":\"Préparer les questions de santé\",\"answer\":\"Pour les recommandations liées à votre situation, à l’eau, à l’alimentation ou aux médicaments, consultez un professionnel de santé avant le départ. Le voyage ne remplace pas un avis personnalisé.\"}]},{\"id\":\"culture\",\"number\":\"06\",\"eyebrow\":\"Les gestes qui ouvrent les portes\",\"title\":\"Langue & culture\",\"items\":[{\"question\":\"Quelques mots\",\"answer\":\"Namaste peut ouvrir une conversation ; dhanyavaad signifie merci en hindi. Les langues varient selon les régions : l’attention et le sourire comptent autant que les mots.\"},{\"question\":\"Les lieux de pratique\",\"answer\":\"Une tenue adaptée, les consignes concernant les chaussures et les conditions de photographie se vérifient sur place. Votre accompagnateur vous aide à comprendre les usages.\"},{\"question\":\"La photographie\",\"answer\":\"Demandez l’accord des personnes avant de les photographier. Certaines scènes et certains lieux demandent de rester en retrait ; nous privilégions un regard respectueux.\"}]},{\"id\":\"chapitre-7\",\"number\":\"07\",\"eyebrow\":\"PRÉPARER EN TOUTE SÉRÉNITÉ\",\"title\":\"Bagages & confort\",\"items\":[{\"question\":\"Préparer une valise adaptée\",\"answer\":\"Privilégiez des vêtements légers, une couche pour les matinées fraîches et une tenue couvrante pour les lieux de culte. La montagne demande une préparation différente : nous précisons les besoins selon le parcours.\"},{\"question\":\"Anticiper les trajets\",\"answer\":\"Gardez les documents, les médicaments habituels et les objets essentiels avec vous. Pour les vols intérieurs, vérifiez la franchise du billet retenu avant de préparer vos bagages.\"}]},{\"id\":\"chapitre-8\",\"number\":\"08\",\"eyebrow\":\"PRÉPARER EN TOUTE SÉRÉNITÉ\",\"title\":\"Rythme, distances & journées libres\",\"items\":[{\"question\":\"Moins d’étapes, plus de présence\",\"answer\":\"Les kilomètres ne racontent pas tout : circulation, pauses et accès aux sites influencent les journées. Nous cherchons un équilibre entre routes, visites et temps libre.\"},{\"question\":\"Adapter le séjour à chacun\",\"answer\":\"Signalez dès la préparation les besoins de mobilité, les habitudes de sommeil ou les contraintes alimentaires. Nous discutons ensemble des adaptations possibles avant de confirmer les prestations.\"}]},{\"id\":\"chapitre-9\",\"number\":\"09\",\"eyebrow\":\"PRÉPARER EN TOUTE SÉRÉNITÉ\",\"title\":\"Avant le départ & pendant le séjour\",\"items\":[{\"question\":\"Relire votre proposition\",\"answer\":\"Vérifiez les dates, les étapes, les noms, les prestations incluses et les rendez-vous d’arrivée. Conservez les confirmations et les coordonnées utiles hors ligne.\"},{\"question\":\"Poser les dernières questions\",\"answer\":\"Un horaire, un transfert ou une visite vous semble peu clair ? Écrivez à l’équipe avant le départ. Pendant le séjour, utilisez les coordonnées communiquées dans votre dossier de voyage.\"}]}]",
      "created_at": "2026-10-26T07:35:59.000Z",
      "updated_at": "2026-10-26T07:40:27.000Z"
    },
    {
      "id": 1259,
      "setting_key": "page_conseils_pratiques_next",
      "setting_value": "{\"eyebrow\":\"LES SOURCES ET LA SUITE\",\"title\":\"Les bonnes informations, \",\"title_em\":\"au bon moment.\",\"links\":[{\"label\":\"Le portail officiel e-Visa indien\",\"url\":\"https://indianvisaonline.gov.in/evisa/\",\"external\":true},{\"label\":\"Choisir votre période\",\"url\":\"/quand-partir-inde\",\"external\":false},{\"label\":\"Un premier voyage en Inde\",\"url\":\"/premier-voyage-inde\",\"external\":false},{\"label\":\"Les questions fréquentes\",\"url\":\"/faq\",\"external\":false},{\"label\":\"Parler de votre projet\",\"url\":\"/creer-mon-voyage\",\"external\":false}]}",
      "created_at": "2026-10-26T07:35:59.000Z",
      "updated_at": "2026-10-26T07:35:59.000Z"
    },
    {
      "id": 1260,
      "setting_key": "page_conseils_pratiques_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title_start\":\"Pourquoi voyager \",\"title_em\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"box1_title\":\"Experts locaux\",\"box1_desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"box2_title\":\"Voyages sur mesure\",\"box2_desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"box3_title\":\"Guides privés\",\"box3_desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"box4_title\":\"Assistance voyage 24h/24 et 7j/7\",\"box4_desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\"}",
      "created_at": "2026-10-26T07:36:00.000Z",
      "updated_at": "2026-10-26T07:36:00.000Z"
    },
    {
      "id": 1267,
      "setting_key": "page_conseils_pratiques_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#123f35\",\"borderRadius\":\"0px\",\"margin\":\"-102px 0 0\",\"width\":\"100%\",\"padding\":\"0px\",\"border\":\"0px\",\"height\":\"580px\"},\"image\":{\"width\":\"100%\",\"margin\":\"0px\",\"height\":\"100%\",\"padding\":\"0px\",\"objectFit\":\"cover\",\"objectPosition\":\"center\"},\"content\":{\"backgroundColor\":\"\",\"maxWidth\":\"840px\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"\"},\"eyebrow\":{\"color\":\"#f6d398\",\"fontFamily\":\"\",\"lineHeight\":\"1.6\",\"backgroundColor\":\"\",\"textAlign\":\"left\",\"margin\":\"0 0 20px\",\"fontSize\":\"12px\",\"textTransform\":\"uppercase\",\"padding\":\"0px\",\"fontWeight\":\"400\",\"letterSpacing\":\"2px\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"68px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1.5px\",\"lineHeight\":\"1.08\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#fff8e9\",\"fontFamily\":\"'DM Sans', sans-serif\",\"lineHeight\":\"1.8\",\"backgroundColor\":\"\",\"fontSize\":\"18px\",\"textAlign\":\"left\",\"margin\":\"0px\",\"textTransform\":\"none\",\"padding\":\"0px\",\"fontWeight\":\"400\",\"letterSpacing\":\"\"}}",
      "created_at": "2026-10-26T07:53:40.000Z",
      "updated_at": "2026-10-26T08:08:22.000Z"
    },
    {
      "id": 1271,
      "setting_key": "page_conseils_pratiques_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-26T07:55:38.000Z",
      "updated_at": "2026-10-26T08:08:43.000Z"
    },
    {
      "id": 1283,
      "setting_key": "page_a_propos_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Votre agence locale en Inde\",\"image\":\"\",\"imageAlt\":\"Votre agence locale en Inde\",\"eyebrow\":\"LA MAISON INDEORA\",\"title\":\"Votre agence locale\\nen Inde\",\"desc\":\"Découvrez l’équipe Indeora et notre façon de construire votre voyage en Inde, avec un accompagnement francophone.\"}",
      "created_at": "2026-10-26T08:57:52.000Z",
      "updated_at": "2026-11-23T07:12:23.000Z"
    },
    {
      "id": 1284,
      "setting_key": "page_a_propos_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-26T08:58:03.000Z",
      "updated_at": "2026-10-27T05:25:06.000Z"
    },
    {
      "id": 1285,
      "setting_key": "page_a_propos_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-26T08:58:06.000Z",
      "updated_at": "2026-10-26T08:58:06.000Z"
    },
    {
      "id": 1286,
      "setting_key": "page_a_propos_nav",
      "setting_value": "[{\"label\":\"La région\",\"url\":\"#comprendre\"},{\"label\":\"Géographie\",\"url\":\"#geographie\"},{\"label\":\"Histoire\",\"url\":\"#histoire\"},{\"label\":\"Lieux à visiter\",\"url\":\"#lieux\"},{\"label\":\"Saveurs\",\"url\":\"#saveurs\"},{\"label\":\"Vie locale\",\"url\":\"#vie-locale\"},{\"label\":\"Préparer le voyage\",\"url\":\"#preparer\"},{\"label\":\"Idées de voyage\",\"url\":\"#idees-voyage\"}]",
      "created_at": "2026-10-26T08:58:09.000Z",
      "updated_at": "2026-10-26T08:58:09.000Z"
    },
    {
      "id": 1287,
      "setting_key": "page_a_propos_vie_locale",
      "setting_value": "{\"team_eyebrow\":\"NOTRE ÉQUIPE · INDEORA VOYAGES\",\"team_title\":\"Une agence\\nfranco-indienne.\\nUne Inde à vivre.\",\"culture_title\":\"Deux cultures.\\nUne même attention.\",\"culture_p1\":\"Nous vivons en Inde. Nous échangeons en français. Nous imaginons votre voyage avec vous.\",\"culture_p2\":\"Indeora Voyages est une agence locale basée au Rajasthan, dédiée aux voyageurs francophones. Notre travail consiste à faire le lien entre vos envies et les réalités du terrain : choisir les régions, accorder les étapes à votre rythme et préparer les détails qui vous permettent de profiter du voyage.\",\"culture_p3\":\"Découvrir l’Inde peut susciter autant d’enthousiasme que de questions. Comment se déplacer ? Quelles distances prévoir ? Avec qui visiter ? Où prendre le temps de s’arrêter ?\",\"culture_p4\":\"Nous vous accompagnons dans ces choix, en français, avec une connaissance vécue du pays. Notre regard franco-indien nous aide à expliquer les différences, à anticiper les besoins et à construire un dialogue simple, dès les premiers échanges.\",\"histoire_eyebrow\":\"NOTRE HISTOIRE\",\"histoire_title\":\"Depuis 2012,\\nune histoire de rencontres.\",\"histoire_p1\":\"L’histoire d’Indeora est liée au parcours de Vishnu, qui travaille dans le tourisme depuis 2012. Des années de guidage, de voyages et de rencontres ont nourri une conviction : un itinéraire réussi ne se mesure pas seulement au nombre de lieux visités.\",\"histoire_p2\":\"Il se reconnaît aussi à une conversation, à une découverte inattendue et au sentiment d’avoir trouvé sa place, le temps d’un voyage.\",\"histoire_image\":\"/ladakh-opt-1600.webp\",\"histoire_image_alt\":\"Photographie au Ladakh\",\"travail_image\":\"/state-editorial-rajasthan-960.webp\",\"travail_image_alt\":\"Fort de Mehrangarh à Jodhpur\",\"travail_eyebrow\":\"NOTRE FAÇON DE TRAVAILLER\",\"travail_title\":\"Le sur-mesure\\ncommence par l’écoute.\",\"travail_intro\":\"Avant de proposer des étapes, nous cherchons à comprendre votre façon de voyager.\",\"travail_p1\":\"Un premier séjour, un voyage en famille, une envie de nature ou de culture : chaque projet demande des choix différents. Nous ajustons les trajets, les hébergements, les visites et les moments libres autour de ce qui compte pour vous.\",\"travail_p2\":\"Nous vous expliquons aussi les contraintes. Vous pouvez ainsi choisir votre parcours avec des repères clairs.\",\"travail_link_text\":\"Imaginer votre voyage\",\"travail_link_url\":\"/creer-mon-voyage\"}",
      "created_at": "2026-10-26T12:11:07.000Z",
      "updated_at": "2026-11-23T07:12:59.000Z"
    },
    {
      "id": 1292,
      "setting_key": "page_a_propos_preparer",
      "setting_value": "{\"eyebrow\":\"LA CONFIANCE SE CONSTRUIT\",\"title\":\"Pourquoi nous confier votre voyage ?\",\"desc1\":\"Une équipe sur place, des échanges en français, un parcours qui vous ressemble et des interlocuteurs identifiés.\",\"box1_title\":\"Une équipe sur place.\",\"box1_desc\":\"Nous préparons votre séjour depuis l’Inde, en tenant compte des distances, des saisons et des conditions locales.\",\"box2_title\":\"Des échanges en français.\",\"box2_desc\":\"Vous pouvez exprimer vos attentes, poser vos questions et comprendre les choix proposés dans votre langue.\",\"box3_title\":\"Un parcours qui vous ressemble.\",\"box3_desc\":\"Nous construisons votre itinéraire autour de vos centres d’intérêt, de votre confort et du temps dont vous disposez.\",\"box4_title\":\"Des interlocuteurs identifiés.\",\"box4_desc\":\"Vous savez qui prépare votre voyage et qui contacter. Notre équipe vous accompagne avant le départ et pendant le séjour, avec une assistance disponible 24h/24 et 7j/7.\"}",
      "created_at": "2026-10-27T05:26:07.000Z",
      "updated_at": "2026-10-27T05:26:15.000Z"
    },
    {
      "id": 1298,
      "setting_key": "page_cerfs_volants_theme_guide_intro",
      "setting_value": "{\"factsContainer\":{\"backgroundColor\":\"#303737\",\"margin\":\"0px\",\"padding\":\"25px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"display\":\"grid\",\"gridTemplateColumns\":\"repeat(3, minmax(0, 1fr))\",\"gap\":\"0px\"},\"fact1Item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"display\":\"flex\",\"flexDirection\":\"column\",\"alignItems\":\"flex-start\"},\"fact1Label\":{\"color\":\"#ddb77e\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1px\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"fact1Value\":{\"color\":\"#ffffff\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\",\"padding\":\"0px\"},\"fact2Item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"display\":\"flex\",\"flexDirection\":\"column\",\"alignItems\":\"flex-start\"},\"fact2Label\":{\"color\":\"#ddb77e\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1px\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"fact2Value\":{\"color\":\"#ffffff\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\",\"padding\":\"0px\"},\"fact3Item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"display\":\"flex\",\"flexDirection\":\"column\",\"alignItems\":\"flex-start\"},\"fact3Label\":{\"color\":\"#ddb77e\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1px\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"fact3Value\":{\"color\":\"#ffffff\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-27T07:28:23.000Z",
      "updated_at": "2026-10-27T09:02:33.000Z"
    },
    {
      "id": 1301,
      "setting_key": "page_cerfs_volants_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"center\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-27T07:45:43.000Z",
      "updated_at": "2026-10-27T07:45:43.000Z"
    },
    {
      "id": 1305,
      "setting_key": "page_cerfs_volants_nav",
      "setting_value": "[{\"label\":\"Origines\",\"url\":\"#origines\"},{\"label\":\"Quand\",\"url\":\"#quand\"},{\"label\":\"Traditions\",\"url\":\"#traditions\"},{\"label\":\"Importance\",\"url\":\"#importance\"},{\"label\":\"Saveurs\",\"url\":\"#saveurs\"},{\"label\":\"Le déroulement\",\"url\":\"#le-deroulement\"},{\"label\":\"Les lieux\",\"url\":\"#les-lieux\"},{\"label\":\"Repères pratiques\",\"url\":\"#reperes-pratiques\"},{\"label\":\"Votre visite\",\"url\":\"#votre-visite\"},{\"label\":\"Sources officielles\",\"url\":\"#sources-officielles\"}]",
      "created_at": "2026-10-27T08:19:22.000Z",
      "updated_at": "2026-10-27T09:00:31.000Z"
    },
    {
      "id": 1307,
      "setting_key": "page_cerfs_volants_theme_nav",
      "setting_value": "{}",
      "created_at": "2026-10-27T08:31:36.000Z",
      "updated_at": "2026-10-27T08:32:30.000Z"
    },
    {
      "id": 1309,
      "setting_key": "page_cerfs_volants_theme_articles",
      "setting_value": "{}",
      "created_at": "2026-10-27T08:36:46.000Z",
      "updated_at": "2026-10-27T08:37:24.000Z"
    },
    {
      "id": 1311,
      "setting_key": "page_cerfs_volants_theme_cta",
      "setting_value": "{}",
      "created_at": "2026-10-27T08:40:17.000Z",
      "updated_at": "2026-10-27T08:41:01.000Z"
    },
    {
      "id": 1315,
      "setting_key": "page_cerfs_volants_theme_why",
      "setting_value": "{}",
      "created_at": "2026-10-27T08:43:38.000Z",
      "updated_at": "2026-10-27T08:44:13.000Z"
    },
    {
      "id": 1329,
      "setting_key": "page_desert_festival_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"-102px 0 0 0\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"620px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"0px\",\"padding\":\"0px\"},\"breadcrumbs\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"\",\"maxWidth\":\"900px\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"68px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-27T09:10:04.000Z",
      "updated_at": "2026-10-27T09:10:53.000Z"
    },
    {
      "id": 1330,
      "setting_key": "page_desert_festival_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-10-27T09:14:50.000Z",
      "updated_at": "2026-10-27T09:24:43.000Z"
    },
    {
      "id": 1331,
      "setting_key": "page_desert_festival_theme_guide_intro",
      "setting_value": "{\"factsContainer\":{\"backgroundColor\":\"#303737\",\"margin\":\"0px\",\"padding\":\"25px 7%\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"display\":\"grid\",\"gridTemplateColumns\":\"repeat(3, minmax(0, 1fr))\",\"gap\":\"0px\"},\"fact1Item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"display\":\"flex\",\"flexDirection\":\"column\",\"alignItems\":\"flex-start\"},\"fact1Label\":{\"color\":\"#ddb77e\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1px\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"fact1Value\":{\"color\":\"#ffffff\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\",\"padding\":\"0px\"},\"fact2Item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"display\":\"flex\",\"flexDirection\":\"column\",\"alignItems\":\"flex-start\"},\"fact2Label\":{\"color\":\"#ddb77e\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1px\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"fact2Value\":{\"color\":\"#ffffff\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\",\"padding\":\"0px\"},\"fact3Item\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"display\":\"flex\",\"flexDirection\":\"column\",\"alignItems\":\"flex-start\"},\"fact3Label\":{\"color\":\"#ddb77e\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"500\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1px\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"fact3Value\":{\"color\":\"#ffffff\",\"backgroundColor\":\"\",\"fontSize\":\"16px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.4\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-10-27T09:39:37.000Z",
      "updated_at": "2026-10-27T10:05:37.000Z"
    },
    {
      "id": 1334,
      "setting_key": "page_desert_festival_guide_intro",
      "setting_value": "{\"eyebrow\":\"COMPRENDRE AVANT DE PARTIR\",\"title\":\"Le festival du désert : les repères essentiels\",\"desc\":\"Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.\",\"fact1_label\":\"PÉRIODE HABITUELLE\",\"fact1_value\":\"Hiver\",\"fact2_label\":\"OÙ VOYAGER\",\"fact2_value\":\"Jaisalmer & Rajasthan\",\"fact3_label\":\"À PRÉVOIR\",\"fact3_value\":\"Dates à confirmer pour votre année\"}",
      "created_at": "2026-10-27T09:47:41.000Z",
      "updated_at": "2026-10-27T09:47:41.000Z"
    },
    {
      "id": 1335,
      "setting_key": "page_desert_festival_theme_nav",
      "setting_value": "{\"nav\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\",\"gap\":\"4px 28px\"},\"label\":{\"color\":\"#999999\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"600\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.5px\",\"lineHeight\":\"normal\",\"margin\":\"0 8px 0 0\",\"padding\":\"0px\"},\"link\":{\"color\":\"#393e3a\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.5\",\"margin\":\"0px\",\"padding\":\"10px 0\",\"border\":\"\",\"borderRadius\":\"\"}}",
      "created_at": "2026-10-27T09:51:20.000Z",
      "updated_at": "2026-10-27T09:54:27.000Z"
    },
    {
      "id": 1342,
      "setting_key": "page_baisakhi_guide_intro",
      "setting_value": "{\"eyebrow\":\"COMPRENDRE AVANT DE PARTIR\",\"title\":\"Baisakhi / Vaisakhi : les repères essentiels\",\"desc\":\"Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.\",\"fact1_label\":\"PÉRIODE HABITUELLE\",\"fact1_value\":\"Avril\",\"fact2_label\":\"OÙ VOYAGER\",\"fact2_value\":\"Punjab\",\"fact3_label\":\"À PRÉVOIR\",\"fact3_value\":\"Dates à confirmer pour votre année\"}",
      "created_at": "2026-10-27T11:09:10.000Z",
      "updated_at": "2026-10-27T11:23:24.000Z"
    },
    {
      "id": 1346,
      "setting_key": "page_baisakhi_theme_articles",
      "setting_value": "{}",
      "created_at": "2026-10-27T11:36:48.000Z",
      "updated_at": "2026-10-27T11:36:48.000Z"
    },
    {
      "id": 1350,
      "setting_key": "page_baisakhi_theme_cta",
      "setting_value": "{}",
      "created_at": "2026-10-28T05:28:07.000Z",
      "updated_at": "2026-10-28T05:28:07.000Z"
    },
    {
      "id": 1352,
      "setting_key": "page_baisakhi_theme_why",
      "setting_value": "{}",
      "created_at": "2026-10-28T05:32:41.000Z",
      "updated_at": "2026-10-28T05:32:42.000Z"
    },
    {
      "id": 1354,
      "setting_key": "page_buddha_purnima_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-28T05:35:54.000Z",
      "updated_at": "2026-10-28T05:37:35.000Z"
    },
    {
      "id": 1356,
      "setting_key": "page_buddha_purnima_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde\",\"image\":\"/ladakh-opt-1600.webp\",\"imageAlt\":\"Monastère bouddhiste de Thiksey au Ladakh, illustration de la tradition bouddhiste\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Bodhgaya, au temps du Bouddha\",\"desc\":\"Buddha Purnima rassemble les pratiquants autour de lieux essentiels de la tradition bouddhique. Le voyage invite à comprendre et à observer.\"}",
      "created_at": "2026-10-28T05:37:35.000Z",
      "updated_at": "2026-11-23T06:25:05.000Z"
    },
    {
      "id": 1359,
      "setting_key": "page_buddha_purnima_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-28T05:40:25.000Z",
      "updated_at": "2026-10-28T05:40:25.000Z"
    },
    {
      "id": 1361,
      "setting_key": "page_buddha_purnima_theme_postage",
      "setting_value": "{}",
      "created_at": "2026-10-28T05:40:25.000Z",
      "updated_at": "2026-10-28T08:55:35.000Z"
    },
    {
      "id": 1366,
      "setting_key": "page_buddha_purnima_guide_intro",
      "setting_value": "{\"eyebrow\":\"COMPRENDRE AVANT DE PARTIR\",\"title\":\"Buddha Purnima : les repères essentiels\",\"desc\":\"Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.\",\"fact1_label\":\"PÉRIODE HABITUELLE\",\"fact1_value\":\"Avril–mai\",\"fact2_label\":\"OÙ VOYAGER\",\"fact2_value\":\"Bihar & Sarnath\",\"fact3_label\":\"À PRÉVOIR\",\"fact3_value\":\"Dates à confirmer pour votre année\"}",
      "created_at": "2026-10-28T06:10:47.000Z",
      "updated_at": "2026-10-28T08:59:32.000Z"
    },
    {
      "id": 1370,
      "setting_key": "page_buddha_purnima_theme_nav",
      "setting_value": "{}",
      "created_at": "2026-10-28T07:19:44.000Z",
      "updated_at": "2026-10-28T09:02:22.000Z"
    },
    {
      "id": 1371,
      "setting_key": "page_buddha_purnima_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonLink\":\"/creer-mon-voyage?envie=Bodhgaya,%20au%20temps%20du%20Bouddha\"}",
      "created_at": "2026-10-28T07:35:33.000Z",
      "updated_at": "2026-10-28T07:35:33.000Z"
    },
    {
      "id": 1372,
      "setting_key": "page_buddha_purnima_theme_articles",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#ffffff\",\"margin\":\"0px\",\"padding\":\"20px 5vw 80px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\"},\"container\":{\"maxWidth\":\"900px\",\"margin\":\"0 auto\"},\"article\":{\"padding\":\"40px 0\",\"border\":\"0px\",\"margin\":\"0px\"},\"eyebrow\":{\"color\":\"#c6a86d\",\"fontSize\":\"11px\",\"fontWeight\":\"600\",\"fontFamily\":\"\",\"letterSpacing\":\"1.5px\",\"textTransform\":\"uppercase\",\"margin\":\"0 0 24px\"},\"title\":{\"color\":\"#242727\",\"fontSize\":\"42px\",\"fontWeight\":\"400\",\"fontFamily\":\"\\\"Playfair Display\\\", serif\",\"letterSpacing\":\"normal\",\"lineHeight\":\"normal\",\"margin\":\"0 0 32px\"},\"subtitle\":{\"color\":\"#242727\",\"fontSize\":\"16px\",\"fontWeight\":\"600\",\"fontFamily\":\"\",\"margin\":\"32px 0 8px\"},\"desc\":{\"color\":\"#555d55\",\"fontSize\":\"16px\",\"lineHeight\":\"1.9\",\"fontFamily\":\"\",\"margin\":\"0 0 24px\"},\"divider\":{\"border\":\"none\",\"borderColor\":\"#e3e3da\",\"margin\":\"0px\"},\"figure\":{\"margin\":\"0 0 32px 0\"},\"image\":{\"width\":\"100%\",\"height\":\"auto\",\"borderRadius\":\"0px\"},\"caption\":{\"color\":\"#767676\",\"fontSize\":\"13px\",\"lineHeight\":\"1.5\"},\"linksList\":{\"margin\":\"32px 0 0 0\",\"borderTop\":\"1px solid #e3e3da\"},\"link\":{\"color\":\"#80612f\",\"fontSize\":\"15px\",\"fontFamily\":\"\",\"padding\":\"16px 0\"}}",
      "created_at": "2026-10-28T07:38:44.000Z",
      "updated_at": "2026-10-28T09:02:09.000Z"
    },
    {
      "id": 1379,
      "setting_key": "page_buddha_purnima_theme_guide_intro",
      "setting_value": "{}",
      "created_at": "2026-10-28T08:57:45.000Z",
      "updated_at": "2026-10-28T08:58:55.000Z"
    },
    {
      "id": 1393,
      "setting_key": "page_buddha_purnima_nav",
      "setting_value": "[{\"label\":\"Origines\",\"url\":\"#origines\"},{\"label\":\"Quand\",\"url\":\"#quand\"},{\"label\":\"Traditions\",\"url\":\"#traditions\"},{\"label\":\"Importance\",\"url\":\"#importance\"},{\"label\":\"Saveurs\",\"url\":\"#saveurs\"},{\"label\":\"Le déroulement\",\"url\":\"#le-deroulement\"},{\"label\":\"Les lieux\",\"url\":\"#les-lieux\"},{\"label\":\"Repères pratiques\",\"url\":\"#reperes-pratiques\"},{\"label\":\"Votre visite\",\"url\":\"#votre-visite\"},{\"label\":\"Sources officielles\",\"url\":\"#sources-officielles\"}]",
      "created_at": "2026-10-28T09:02:37.000Z",
      "updated_at": "2026-10-28T09:02:46.000Z"
    },
    {
      "id": 1396,
      "setting_key": "page_yoga_day_theme_hero",
      "setting_value": "{}",
      "created_at": "2026-10-28T09:09:10.000Z",
      "updated_at": "2026-10-28T09:09:56.000Z"
    },
    {
      "id": 1406,
      "setting_key": "page_yoga_day_theme_postage",
      "setting_value": "{}",
      "created_at": "2026-10-28T09:11:57.000Z",
      "updated_at": "2026-10-28T09:11:57.000Z"
    },
    {
      "id": 1408,
      "setting_key": "page_yoga_day_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-10-28T09:12:06.000Z",
      "updated_at": "2026-10-28T09:12:06.000Z"
    },
    {
      "id": 1412,
      "setting_key": "page_yoga_day_guide_intro",
      "setting_value": "{\"eyebrow\":\"COMPRENDRE AVANT DE PARTIR\",\"title\":\"La Journée internationale du yoga : les repères essentiels\",\"desc\":\"Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.\",\"fact1_label\":\"PÉRIODE HABITUELLE\",\"fact1_value\":\"Juin\",\"fact2_label\":\"OÙ VOYAGER\",\"fact2_value\":\"Rishikesh\",\"fact3_label\":\"À PRÉVOIR\",\"fact3_value\":\"Dates à confirmer pour votre année\"}",
      "created_at": "2026-10-28T09:26:36.000Z",
      "updated_at": "2026-10-28T09:28:58.000Z"
    },
    {
      "id": 1428,
      "setting_key": "page_onam_guide_intro",
      "setting_value": "{\"eyebrow\":\"COMPRENDRE AVANT DE PARTIR\",\"title\":\"Onam : les repères essentiels\",\"desc\":\"Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.\",\"fact1_label\":\"PÉRIODE HABITUELLE\",\"fact1_value\":\"Août–septembre\",\"fact2_label\":\"OÙ VOYAGER\",\"fact2_value\":\"Kerala\",\"fact3_label\":\"À PRÉVOIR\",\"fact3_value\":\"Dates à confirmer pour votre année\"}",
      "created_at": "2026-10-28T10:08:12.000Z",
      "updated_at": "2026-10-28T10:08:37.000Z"
    },
    {
      "id": 1438,
      "setting_key": "page_durga_puja_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde\",\"image\":\"/varanasi-opt-1600.webp\",\"imageAlt\":\"Les ghats de Varanasi, illustration d’une étape au bord du Gange\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Kolkata, l’énergie de Durga Puja\",\"desc\":\"Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une atmosphère particulière pendant Durga Puja.\"}",
      "created_at": "2026-10-28T10:25:16.000Z",
      "updated_at": "2026-11-23T06:33:51.000Z"
    },
    {
      "id": 1444,
      "setting_key": "page_durga_puja_guide_intro",
      "setting_value": "{\"eyebrow\":\"COMPRENDRE AVANT DE PARTIR\",\"title\":\"Durga Puja : les repères essentiels\",\"desc\":\"Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.\",\"fact1_label\":\"Période habituelle\",\"fact1_value\":\"Septembre–octobre\",\"fact2_label\":\"Où voyager\",\"fact2_value\":\"Bengale\",\"fact3_label\":\"À prévoir\",\"fact3_value\":\"Dates à confirmer pour votre année\"}",
      "created_at": "2026-10-28T10:39:18.000Z",
      "updated_at": "2026-10-28T10:39:18.000Z"
    },
    {
      "id": 1452,
      "setting_key": "page_diwali_guide_intro",
      "setting_value": "{\"eyebrow\":\"COMPRENDRE AVANT DE PARTIR\",\"title\":\"Diwali / Deepavali : les repères essentiels\",\"desc\":\"Une fête se découvre dans ses récits, ses préparatifs et les gestes de ceux qui la vivent. Ce guide explique les traditions, distingue les régions et vous aide à choisir le bon lieu et le bon moment pour votre visite.\",\"fact1_label\":\"Période habituelle\",\"fact1_value\":\"Octobre–novembre\",\"fact2_label\":\"Où voyager\",\"fact2_value\":\"Plusieurs régions de l'Inde\",\"fact3_label\":\"À prévoir\",\"fact3_value\":\"Dates à confirmer pour votre année\"}",
      "created_at": "2026-10-28T11:04:47.000Z",
      "updated_at": "2026-10-28T11:04:47.000Z"
    },
    {
      "id": 1474,
      "setting_key": "page_creer_mon_voyage_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Créer mon voyage\",\"image\":\"\",\"imageAlt\":\"Créer mon voyage\",\"eyebrow\":\"VOTRE VOYAGE COMMENCE PAR UN ÉCHANGE\",\"title\":\"Et si l’Inde devenait\\nvotre histoire ?\",\"desc\":\"Une idée précise ou une simple envie d’Inde : parlons de ce qui vous appelle. Notre équipe vous accompagne en français, depuis la France et depuis l’Inde.\"}",
      "created_at": "2026-10-29T06:14:24.000Z",
      "updated_at": "2026-11-23T08:12:46.000Z"
    },
    {
      "id": 1477,
      "setting_key": "page_creer_mon_voyage_theme_hero",
      "setting_value": "{\"section\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"lineHeight\":\"\",\"letterSpacing\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"breadcrumbs\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.6\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"breadcrumbLink\":{\"color\":\"#f8e5b8\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.6\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"breadcrumbCurrent\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.6\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"image\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"lineHeight\":\"\",\"letterSpacing\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"content\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"lineHeight\":\"\",\"letterSpacing\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.85\",\"letterSpacing\":\"1.8px\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"uppercase\",\"objectPosition\":\"\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"clamp(43px, 4.6vw, 68px)\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"lineHeight\":\"1.12\",\"letterSpacing\":\"-1px\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"titleEm\":{\"color\":\"inherit\",\"backgroundColor\":\"\",\"fontSize\":\"inherit\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"\",\"lineHeight\":\"\",\"letterSpacing\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.85\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"720px\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"caption\":{\"color\":\"#ece9df\",\"backgroundColor\":\"\",\"fontSize\":\"10px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"right\",\"lineHeight\":\"1.5\",\"letterSpacing\":\"1.5px\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"uppercase\",\"objectPosition\":\"\"}}",
      "created_at": "2026-10-29T07:10:46.000Z",
      "updated_at": "2026-10-29T08:02:18.000Z"
    },
    {
      "id": 1488,
      "setting_key": "page_creer_mon_voyage_theme_contacts",
      "setting_value": "{\"section\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"lineHeight\":\"\",\"letterSpacing\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"article\":{\"color\":\"\",\"backgroundColor\":\"\",\"fontSize\":\"\",\"fontWeight\":\"\",\"fontFamily\":\"\",\"textAlign\":\"\",\"lineHeight\":\"\",\"letterSpacing\":\"\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"initial\":{\"color\":\"#817153\",\"backgroundColor\":\"#f0eee7\",\"fontSize\":\"38px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"center\",\"lineHeight\":\"110px\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"1px solid #d5cdbd\",\"borderRadius\":\"0\",\"width\":\"90px\",\"maxWidth\":\"90px\",\"height\":\"110px\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"uppercase\",\"objectPosition\":\"\"},\"eyebrow\":{\"color\":\"#817153\",\"backgroundColor\":\"\",\"fontSize\":\"10px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.5\",\"letterSpacing\":\"1.4px\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"uppercase\",\"objectPosition\":\"\"},\"title\":{\"color\":\"#292d2b\",\"backgroundColor\":\"\",\"fontSize\":\"34px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"lineHeight\":\"1.2\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"desc\":{\"color\":\"#424e46\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.8\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"phone\":{\"color\":\"#292d2b\",\"backgroundColor\":\"\",\"fontSize\":\"24px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"lineHeight\":\"1.4\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"email\":{\"color\":\"#123f35\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.6\",\"letterSpacing\":\"normal\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"},\"link\":{\"color\":\"#a8762e\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"500\",\"fontFamily\":\"inherit\",\"textAlign\":\"left\",\"lineHeight\":\"1.5\",\"letterSpacing\":\"0.5px\",\"margin\":\"\",\"padding\":\"\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"\",\"maxWidth\":\"\",\"height\":\"\",\"gap\":\"\",\"objectFit\":\"\",\"textTransform\":\"\",\"objectPosition\":\"\"}}",
      "created_at": "2026-10-29T07:29:22.000Z",
      "updated_at": "2026-10-29T08:03:06.000Z"
    },
    {
      "id": 1489,
      "setting_key": "page_creer_mon_voyage_theme_enquiry",
      "setting_value": "{}",
      "created_at": "2026-10-29T07:29:22.000Z",
      "updated_at": "2026-10-29T07:38:45.000Z"
    },
    {
      "id": 1490,
      "setting_key": "page_creer_mon_voyage_theme_why",
      "setting_value": "{}",
      "created_at": "2026-10-29T07:29:22.000Z",
      "updated_at": "2026-10-29T07:38:45.000Z"
    },
    {
      "id": 1508,
      "setting_key": "page_creer_mon_voyage_contacts",
      "setting_value": "{\"india_initial\":\"VS\",\"india_image\":\"vishnu-original-opt-960.webp\",\"india_eyebrow\":\"EN INDE · BIKANER, RAJASTHAN\",\"india_name\":\"Vishnu Swami\",\"india_desc\":\"Votre parcours, les rencontres et le regard du terrain.\",\"india_phone\":\"+91 93514 21959\",\"india_phoneLink\":\"https://wa.me/919351421959\",\"india_email\":\"bonjour@indeoravoyages.com\",\"india_linkText\":\"Écrire sur WhatsApp →\",\"india_linkUrl\":\"https://wa.me/919351421959\",\"france_initial\":\"X\",\"france_image\":\"vishnu-original-opt-960.webp\",\"france_eyebrow\":\"EN FRANCE · RELATION VOYAGEURS\",\"france_name\":\"Xavier\",\"france_desc\":\"Un échange en français pour préparer votre voyage.\",\"france_phone\":\"+33 7 54 37 66 40\",\"france_phoneLink\":\"https://wa.me/33754376640\",\"france_email\":\"xavier@indeoravoyages.com\",\"france_linkText\":\"\",\"france_linkUrl\":\"\"}",
      "created_at": "2026-10-29T08:06:02.000Z",
      "updated_at": "2026-10-29T09:09:41.000Z"
    },
    {
      "id": 1509,
      "setting_key": "page_creer_mon_voyage_enquiry",
      "setting_value": "{\"asideTitle\":\"Parlons de votre projet de voyage.\",\"asideDesc1\":\"Vous n’avez pas besoin d’avoir tout décidé. Une période, quelques lieux ou une façon de voyager suffisent pour commencer.\",\"asideDesc2\":\"Vishnu et l’équipe Indeora vous accompagnent en français pour construire la suite.\",\"asideLinkText\":\"ÉCRIRE DIRECTEMENT\",\"asideLinkUrl\":\"mailto:bonjour@indeoravoyages.com\",\"eyebrow\":\"VOTRE PROJET, EN QUELQUES MOTS\",\"title\":\"Dessinons le début.\",\"desc\":\"Ce formulaire prépare un e-mail pour l’interlocuteur choisi. Vous le relisez dans votre messagerie avant de l’envoyer.\",\"nameLabel\":\"Votre nom\",\"emailLabel\":\"Votre adresse e-mail\",\"phoneLabel\":\"Votre téléphone\",\"phonePlaceholder\":\"Facultatif · avec indicatif du pays\",\"contactLabel\":\"Votre interlocuteur\",\"contactOptions\":\"Vishnu · Inde\\nXavier · France\\nJe souhaite vos conseils\",\"destinationLabel\":\"La région qui vous attire\",\"destinationOptions\":\"Je souhaite vos conseils\\nRajasthan / Inde du Nord\\nTamil Nadu / Kerala / Inde du Sud\\nHimalaya & Ladakh\\nGange & spiritualité\\nYoga & Ayurveda\",\"travelersLabel\":\"Nombre de voyageurs\",\"travelersDefault\":\"2\",\"datesLabel\":\"Dates ou période envisagées\",\"datesPlaceholder\":\"Par exemple : février, deux semaines\",\"budgetLabel\":\"Budget indicatif par personne\",\"budgetPlaceholder\":\"Facultatif · hors vols internationaux\",\"wishesLabel\":\"Vos envies\",\"wishesPlaceholder\":\"Ce que vous aimez, les lieux dont vous rêvez, votre rythme…\",\"buttonText\":\"PRÉPARER MON MESSAGE\",\"note\":\"Le message s’ouvrira dans votre messagerie. Il sera envoyé uniquement lorsque vous choisirez de l’envoyer.\",\"indiaRecipient\":\"bonjour@indeoravoyages.com\",\"franceRecipient\":\"xavier@indeoravoyages.com\",\"step1Title\":\"Vous partagez vos envies.\",\"step1Desc\":\"Dates, lieux, rythme, budget : quelques repères suffisent pour commencer.\",\"step2Title\":\"Nous imaginons le parcours.\",\"step2Desc\":\"Un itinéraire cohérent, discuté avec vous et ajusté à vos préférences.\",\"step3Title\":\"Nous précisons les détails.\",\"step3Desc\":\"Hébergements, accompagnement et prestations figurent dans votre proposition.\"}",
      "created_at": "2026-10-29T08:06:41.000Z",
      "updated_at": "2026-10-29T08:06:41.000Z"
    },
    {
      "id": 2490,
      "setting_key": "destinations_map",
      "setting_value": "{\"eyebrow\":\"CHOISIR SON INDE\",\"title1\":\"Un pays. \",\"title2\":\"Plusieurs mondes.\",\"desc1\":\"Une première découverte au Rajasthan, une traversée du Sud, les traditions du Gange ou les horizons du Ladakh : choisir une région donne le ton du voyage.\",\"desc2\":\"Nous cherchons le bon équilibre entre vos envies, la saison et les distances. Chaque parcours ci-dessous reste un point de départ.\",\"image\":\"/india-map-vintage-lossless.webp\",\"styles\":{\"section\":{\"backgroundColor\":\"#303637\",\"margin\":\"0\",\"padding\":\"35px 7%\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"100%\",\"height\":\"auto\",\"gap\":\"8%\"},\"eyebrow\":{\"color\":\"#e9bf7b\",\"backgroundColor\":\"transparent\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"fontStyle\":\"normal\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.85\",\"margin\":\"0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"},\"title1\":{\"color\":\"#ffffff\",\"backgroundColor\":\"transparent\",\"fontSize\":\"48px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"fontStyle\":\"normal\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"},\"title2\":{\"color\":\"#fff3dc\",\"backgroundColor\":\"transparent\",\"fontSize\":\"48px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"fontStyle\":\"italic\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.2\",\"margin\":\"0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"},\"desc1\":{\"color\":\"#e4e8d9\",\"backgroundColor\":\"transparent\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"fontStyle\":\"normal\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0 0 18px\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"},\"desc2\":{\"color\":\"#e4e8d9\",\"backgroundColor\":\"transparent\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"inherit\",\"fontStyle\":\"normal\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.85\",\"margin\":\"0\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"auto\",\"height\":\"auto\"},\"image\":{\"backgroundColor\":\"transparent\",\"margin\":\"auto\",\"padding\":\"0\",\"border\":\"none\",\"borderRadius\":\"0\",\"width\":\"100%\",\"height\":\"auto\",\"objectFit\":\"contain\",\"objectPosition\":\"center\"}},\"regions\":[{\"id\":\"rajasthan\",\"name\":\"Rajasthan\",\"link\":\"/destination-rajasthan\"},{\"id\":\"haryana\",\"name\":\"Haryana\",\"link\":\"/destination-haryana\"},{\"id\":\"punjab\",\"name\":\"Punjab\",\"link\":\"/destination-punjab\"},{\"id\":\"himachal-pradesh\",\"name\":\"Himachal Pradesh\",\"link\":\"/destination-himachal-pradesh\"},{\"id\":\"uttarakhand\",\"name\":\"Uttarakhand\",\"link\":\"/destination-uttarakhand\"},{\"id\":\"uttar-pradesh\",\"name\":\"Uttar Pradesh\",\"link\":\"/destination-uttar-pradesh\"},{\"id\":\"bihar\",\"name\":\"Bihar\",\"link\":\"/destination-bihar\"},{\"id\":\"jharkhand\",\"name\":\"Jharkhand\",\"link\":\"/destination-jharkhand\"},{\"id\":\"west-bengal\",\"name\":\"West Bengal\",\"link\":\"/destination-west-bengal\"},{\"id\":\"odisha\",\"name\":\"Odisha\",\"link\":\"/destination-odisha\"},{\"id\":\"chhattisgarh\",\"name\":\"Chhattisgarh\",\"link\":\"/destination-chhattisgarh\"},{\"id\":\"andhra-pradesh\",\"name\":\"Andhra Pradesh\",\"link\":\"/destination-andhra-pradesh\"},{\"id\":\"telangana\",\"name\":\"Telangana\",\"link\":\"/destination-telangana\"},{\"id\":\"tamil-nadu\",\"name\":\"Tamil Nadu\",\"link\":\"/destination-tamil-nadu\"},{\"id\":\"kerala\",\"name\":\"Kerala\",\"link\":\"/destination-kerala\"},{\"id\":\"karnataka\",\"name\":\"Karnataka\",\"link\":\"/destination-karnataka\"},{\"id\":\"maharashtra\",\"name\":\"Maharashtra\",\"link\":\"/destination-maharashtra\"},{\"id\":\"madhya-pradesh\",\"name\":\"Madhya Pradesh\",\"link\":\"/destination-madhya-pradesh\"},{\"id\":\"gujarat\",\"name\":\"Gujarat\",\"link\":\"/destination-gujarat\"}]}",
      "created_at": "2026-11-04T06:18:10.000Z",
      "updated_at": "2026-11-06T08:38:50.000Z"
    },
    {
      "id": 2570,
      "setting_key": "page_jammu-and-kashmir_hero",
      "setting_value": "{\"eyebrow\":\"JAMMU-AND-KASHMIR\",\"caption\":\"\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/uploads/logo-1793778022188.png\"}",
      "created_at": "2026-11-04T07:21:09.000Z",
      "updated_at": "2026-11-04T07:40:23.000Z"
    },
    {
      "id": 2581,
      "setting_key": "page_jammu-and-kashmir_guide",
      "setting_value": "{\"title\":\"Jammu-and-kashmir\",\"tagline\":\"Palais, villes peintes et routes du désert.\",\"description\":\"Le Rajasthan attire par ses palais, mais son intérêt se prolonge dans les marchés, les ateliers et les campagnes. Les grandes villes peuvent former l’ossature du voyage ; les étapes intermédiaires lui donnent une dimension plus personnelle.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l'Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-rajasthan-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Rajasthan relie les anciennes cours rajputes aux paysages du Thar et des Aravalli. Les forts et les palais racontent l’organisation du pouvoir, mais les villes habitées, les marchés et les villages donnent au patrimoine sa dimension quotidienne.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-rajasthan-960.webp\",\"storyImageCaption\":\"Le fort de Mehrangarh, à Jodhpur\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\",\"storyImageWidth\":\"420px\",\"storyImageHeight\":\"280px\"}",
      "created_at": "2026-11-04T07:42:28.000Z",
      "updated_at": "2026-11-04T08:13:11.000Z"
    },
    {
      "id": 2596,
      "setting_key": "page_ladakh_hero",
      "setting_value": "{\"eyebrow\":\"LADAKH\",\"caption\":\"\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-ladakh-1600.webp\"}",
      "created_at": "2026-11-04T08:15:04.000Z",
      "updated_at": "2026-11-04T08:19:02.000Z"
    },
    {
      "id": 2598,
      "setting_key": "page_ladakh_guide",
      "setting_value": "{\"title\":\"Ladakh\",\"tagline\":\"Palais, villes peintes et routes du désert.\",\"description\":\"Le Rajasthan attire par ses palais, mais son intérêt se prolonge dans les marchés, les ateliers et les campagnes. Les grandes villes peuvent former l’ossature du voyage ; les étapes intermédiaires lui donnent une dimension plus personnelle.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l'Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-rajasthan-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Rajasthan relie les anciennes cours rajputes aux paysages du Thar et des Aravalli. Les forts et les palais racontent l’organisation du pouvoir, mais les villes habitées, les marchés et les villages donnent au patrimoine sa dimension quotidienne.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-rajasthan-960.webp\",\"storyImageCaption\":\"Le fort de Mehrangarh, à Jodhpur\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\"}",
      "created_at": "2026-11-04T08:19:20.000Z",
      "updated_at": "2026-11-04T08:22:40.000Z"
    },
    {
      "id": 2697,
      "setting_key": "page_meghalaya_hero",
      "setting_value": "{\"eyebrow\":\"MEGHALAYA\",\"caption\":\"\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-meghalaya-1600.webp\"}",
      "created_at": "2026-11-04T08:56:15.000Z",
      "updated_at": "2026-11-04T09:08:27.000Z"
    },
    {
      "id": 2702,
      "setting_key": "page_meghalaya_guide",
      "setting_value": "{\"title\":\"Meghalaya\",\"tagline\":\"Collines, ponts vivants et villages du Nord-Est.\",\"description\":\"Le Meghalaya demande de choisir entre le plaisir de la route et le temps de la marche. Les communautés khasi, jaintia et garo possèdent des traditions distinctes ; les villages et ponts de racines se découvrent avec cette diversité en tête.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-rajasthan-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Meghalaya rassemble notamment les cultures khasi, jaintia et garo. Ses collines, ses cascades et ses paysages façonnés par la pluie invitent à relier la découverte de la nature à celle des communautés qui y vivent.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-meghalaya-960.webp\",\"storyImageCaption\":\"Un pont de racines vivantes du Meghalaya\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\"}",
      "created_at": "2026-11-04T09:08:44.000Z",
      "updated_at": "2026-11-04T09:20:39.000Z"
    },
    {
      "id": 2736,
      "setting_key": "page_assam_hero",
      "setting_value": "{\"eyebrow\":\"ASSAM\",\"caption\":\"\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-assam-1600.webp\"}",
      "created_at": "2026-11-04T09:25:39.000Z",
      "updated_at": "2026-11-04T09:34:54.000Z"
    },
    {
      "id": 2738,
      "setting_key": "page_assam_guide",
      "setting_value": "{\"title\":\"Assam\",\"tagline\":\"Le Brahmapoutre, le thé et les îles vivantes.\",\"description\":\"L’Assam s’organise autour du Brahmapoutre : ses villes, ses cultures de thé, ses îles et ses réserves naturelles. Un parcours peut réunir patrimoine vivant et nature sans multiplier les longues traversées.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-assam-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Le Brahmapoutre relie les villes, les terres agricoles et les paysages de l’Assam. À Sivasagar, les monuments des souverains Ahom rappellent une histoire propre à la région ; à Guwahati, les lieux de culte donnent un autre éclairage sur la vie du fleuve.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-assam-960.webp\",\"storyImageCaption\":\"Rang Ghar, à Sivasagar\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\"}",
      "created_at": "2026-11-04T09:35:14.000Z",
      "updated_at": "2026-11-04T09:39:03.000Z"
    },
    {
      "id": 2748,
      "setting_key": "page_arunachal-pradesh_hero",
      "setting_value": "{\"eyebrow\":\"Arunachal Pradesh\",\"caption\":\"Le monastère de Tawang\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-arunachal-pradesh-1600.webp\"}",
      "created_at": "2026-11-04T09:48:43.000Z",
      "updated_at": "2026-11-05T06:42:14.000Z"
    },
    {
      "id": 2752,
      "setting_key": "page_arunachal-pradesh_guide",
      "setting_value": "{\"title\":\"Arunachal Pradesh\",\"tagline\":\"Monastères et vallées aux confins de l’Himalaya.\",\"description\":\"Les distances, les reliefs et la diversité des communautés empêchent de résumer l’Arunachal à une seule route. Tawang, Ziro et les forêts orientales correspondent à des voyages différents : mieux vaut choisir une zone et lui laisser du temps.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-arunachal-pradesh-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"L’Arunachal se découvre à travers plusieurs vallées et communautés, dont les histoires ne se confondent pas. Les monastères de Tawang, les vestiges de Malinithan et les paysages forestiers montrent différentes facettes de cette région himalayenne.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-arunachal-pradesh-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"La vallée de Mechuka\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-11-04T09:57:11.000Z",
      "updated_at": "2026-11-05T06:43:45.000Z"
    },
    {
      "id": 2760,
      "setting_key": "page_nagaland_hero",
      "setting_value": "{\"eyebrow\":\"Nagaland\",\"caption\":\"Les paysages de la vallée de Dzükou\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-nagaland-1600.webp\"}",
      "created_at": "2026-11-04T10:16:28.000Z",
      "updated_at": "2026-11-05T05:54:19.000Z"
    },
    {
      "id": 2769,
      "setting_key": "page_nagaland_guide",
      "setting_value": "{\"title\":\"Nagaland\",\"tagline\":\"Tissages, villages et mémoires du Nord-Est.\",\"description\":\"Le Nagaland rassemble plusieurs communautés, langues et traditions. Un voyage attentif évite de les confondre et laisse le guide situer les objets, les vêtements et les récits dans leur contexte.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-nagaland-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"Les communautés naga possèdent des traditions distinctes. Kohima porte aussi la mémoire de la Seconde Guerre mondiale, tandis que Dimapur conserve des vestiges kachari. Ces lectures du passé complètent la découverte des villages et des paysages.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-nagaland-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Le village de Khonoma\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-11-05T05:55:01.000Z",
      "updated_at": "2026-11-05T06:38:40.000Z"
    },
    {
      "id": 2808,
      "setting_key": "page_manipur_hero",
      "setting_value": "{\"eyebrow\":\"MANIPUR\",\"caption\":\"Le lac Loktak\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/state-hero-manipur-1600.webp\"}",
      "created_at": "2026-11-05T06:44:31.000Z",
      "updated_at": "2026-11-05T06:54:22.000Z"
    },
    {
      "id": 2812,
      "setting_key": "page_manipur_guide",
      "setting_value": "{\"title\":\"Manipur\",\"tagline\":\"Lac, arts de scène et cultures de la vallée.\",\"description\":\"Le Manipur possède un patrimoine propre qui ne se réduit pas à une étape du Nord-Est. Toute idée de séjour doit cependant être évaluée à partir de la situation locale au moment du départ, avant de construire un programme.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-manipur-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"À Imphal, Kangla conserve la mémoire des souverains meitei. Les sanctuaires, les marchés et les paysages de la vallée permettent d’aborder d’autres aspects du Manipur, dont les traditions méritent une présentation nuancée.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-manipur-960.webp\",\"storyImageCaption\":\"Kangla, à Imphal\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\"}",
      "created_at": "2026-11-05T06:54:51.000Z",
      "updated_at": "2026-11-05T06:59:27.000Z"
    },
    {
      "id": 2838,
      "setting_key": "page_mizoram_hero",
      "setting_value": "{\"eyebrow\":\"MIZORAM\",\"caption\":\"Aizawl, une ville sur les collines\",\"creditLabel\":\"Crédit photo\",\"bgImage\":\"/uploads/1793866332227-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png\"}",
      "created_at": "2026-11-05T08:11:27.000Z",
      "updated_at": "2026-11-05T08:12:13.000Z"
    },
    {
      "id": 2839,
      "setting_key": "page_mizoram_guide",
      "setting_value": "{\"title\":\"Manipur\",\"tagline\":\"Lac, arts de scène et cultures de la vallée.\",\"description\":\"Le Manipur possède un patrimoine propre qui ne se réduit pas à une étape du Nord-Est. Toute idée de séjour doit cependant être évaluée à partir de la situation locale au moment du départ, avant de construire un programme.\",\"breadcrumb\":\"Toutes les destinations\",\"eyebrow\":\"État de l’Inde\",\"exploreLink\":\"Explorer cette destination\",\"mapImage\":\"\",\"nav1\":\"Histoire\",\"nav2\":\"Lieux à découvrir\",\"nav3\":\"Arts & métiers\",\"nav4\":\"À table\",\"nav5\":\"Fêtes\",\"nav6\":\"Votre voyage\",\"navImage\":\"/state-hero-mizoram-1600.webp\",\"storyEyebrow\":\"COMPRENDRE LE TERRITOIRE\",\"storyTitle\":\"Une histoire, plusieurs regards.\",\"storyDesc1\":\"À Imphal, Kangla conserve la mémoire des souverains meitei. Les sanctuaires, les marchés et les paysages de la vallée permettent d’aborder d’autres aspects du Manipur, dont les traditions méritent une présentation nuancée.\",\"storyDesc2\":\"Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions.\",\"storyImage\":\"/state-editorial-manipur-960.webp\",\"storyImageWidth\":\"\",\"storyImageHeight\":\"\",\"storyImageCaption\":\"Kangla, à Imphal\",\"placesEyebrow\":\"DES ÉTAPES À CHOISIR SELON VOS ENVIES\",\"placesTitle\":\"Les lieux, leurs histoires et votre regard.\"}",
      "created_at": "2026-11-05T08:11:27.000Z",
      "updated_at": "2026-11-05T08:38:06.000Z"
    },
    {
      "id": 3010,
      "setting_key": "page_inde_du_nord_histoire",
      "setting_value": "{\"title\":\"Quelques repères pour lire son histoire.\",\"image\":\"/taj-opt-1600.webp\",\"imageAlt\":\"Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord.\",\"caption\":\"Le Taj Mahal à Agra, pour relier le Rajasthan à l’histoire du Nord.\",\"desc1\":\"Bien avant les palais actuels, la région accueillait des communautés agricoles et des échanges commerciaux. Kalibangan, dans le nord du Rajasthan, témoigne de la civilisation de l’Indus. Les routes caravanières ont ensuite relié le désert aux grands marchés du sous-continent, créant des richesses dont les demeures marchandes gardent la trace.\",\"desc2\":\"Au Moyen Âge, plusieurs dynasties rajputes développent leurs royaumes. Le Mewar, autour de Chittorgarh puis d’Udaipur, et le Marwar, autour de Jodhpur, possèdent des histoires distinctes. Les forteresses protègent des territoires, mais abritent aussi des palais, des temples et une vie de cour. Les relations avec les souverains moghols mêlent selon les périodes alliances, mariages politiques et conflits.\",\"desc3\":\"À partir du XIXe siècle, les États princiers conservent leurs souverains sous la prépondérance britannique. Après l’indépendance de l’Inde en 1947, leur intégration construit progressivement le Rajasthan moderne. Le 30 mars 1949 est une date majeure de cette union ; les ajustements territoriaux se poursuivent ensuite. Les palais devenus musées ou hôtels permettent aujourd’hui d’approcher ce passé, sans oublier la société contemporaine qui les entoure.\"}",
      "created_at": "2026-11-05T10:12:04.000Z",
      "updated_at": "2026-11-05T10:12:19.000Z"
    },
    {
      "id": 3013,
      "setting_key": "page_inde_du_nord_lieux",
      "setting_value": "{\"title\":\"Les villes et les lieux à découvrir.\",\"image\":\"/jaipur-opt-1600.webp\",\"imageAlt\":\"Le Hawa Mahal, au cœur de Jaipur.\",\"caption\":\"Le Hawa Mahal, au cœur de Jaipur.\",\"city1_title\":\"Jaipur : urbanisme, palais et savoir-faire.\",\"city1_desc\":\"Fondée en 1727 par Sawai Jai Singh II, Jaipur est une capitale planifiée. Le City Palace raconte la vie de cour ; le Jantar Mantar montre l’importance de l’astronomie ; le Hawa Mahal permet de comprendre une architecture pensée pour regarder la rue. À proximité, Amber relie fortifications et décors de palais. Les bazars et les ateliers de bijoux ou d’impression textile complètent les visites.\",\"city2_title\":\"Jodhpur : le Marwar autour de Mehrangarh.\",\"city2_desc\":\"Le fort Mehrangarh domine la vieille ville et présente armes, peintures et objets de cour. En contrebas, ruelles et maisons bleues conduisent aux marchés autour de la tour de l’horloge. Jaswant Thada offre une autre lecture de l’architecture funéraire royale. Dans les environs, une visite préparée avec des habitants permet de découvrir poterie, tissage et modes de vie ruraux.\",\"city3_title\":\"Udaipur : les lacs et l’histoire du Mewar.\",\"city3_desc\":\"Le City Palace surplombe le lac Pichola. Le temple Jagdish, les petites rues et les ateliers de peinture miniature invitent à marcher entre deux visites. Une sortie sur le lac dépend des conditions du jour. Udaipur convient aux voyageurs qui souhaitent mêler patrimoine, promenades et temps libre, avec au moins deux nuits pour éviter une découverte trop rapide.\",\"city4_title\":\"Bikaner : une ville du désert qui se vit à pied.\",\"city4_desc\":\"Le fort Junagarh se distingue par ses cours et ses décors, tandis que la vieille ville conserve havelis, temples jaïns et commerces. Bikaner est aussi connue pour ses spécialités salées et sa peinture miniature. Les environs ouvrent sur les villages et les paysages du Thar. C’est notre région d’ancrage : nous aimons y montrer le quotidien autant que les monuments.\",\"city5_title\":\"Jaisalmer : une cité de grès dans le Thar.\",\"city5_desc\":\"Le fort et les havelis témoignent des anciennes routes commerciales. Une partie de la cité fortifiée demeure habitée : on la visite en respectant ses résidents et la fragilité du patrimoine. Au-delà des excursions dans les dunes, les villages, les points d’eau et les musiques du désert donnent du sens à cette étape. L’éloignement demande de prévoir suffisamment de temps.\",\"city6_title\":\"Shekhawati, Bundi et les étapes moins connues.\",\"city6_desc\":\"Mandawa et Nawalgarh sont réputées pour leurs havelis peintes, héritage de familles marchandes. Bundi offre palais, peintures et puits à degrés. Chittorgarh éclaire l’histoire du Mewar ; Ranakpur permet de découvrir l’architecture jaïne. Pushkar et Ajmer rapprochent traditions hindoues et soufies. Ces étapes se choisissent selon vos intérêts, plutôt que comme une liste à compléter.\",\"city7_title\":\"Delhi et Agra : comprendre le patrimoine du Nord.\",\"city7_desc\":\"Delhi permet de relier le Qutb Minar, le tombeau de Humayun et les quartiers d’Old Delhi à la capitale contemporaine. À Agra, le Taj Mahal est un mausolée moghol ; le fort d’Agra éclaire la vie et le pouvoir de cette dynastie. Fatehpur Sikri peut compléter cette lecture selon le parcours. Ces étapes enrichissent un voyage au Rajasthan, mais demandent des nuits et du temps de transport supplémentaires : elles ne sont pas des excursions depuis Jaipur.\",\"city8_title\":\"Nature : Ranthambore et Bharatpur.\",\"city8_desc\":\"Ranthambore associe forêt, vestiges et observation de la faune, dont le tigre, sans garantie de rencontre. Le parc de Keoladeo, à Bharatpur, intéresse les amateurs d’oiseaux et de marche douce. Les saisons, les zones ouvertes et les disponibilités conditionnent les visites. Un safari ne remplace pas le temps nécessaire aux villes : il ajoute une autre dimension au parcours.\"}",
      "created_at": "2026-11-05T10:12:41.000Z",
      "updated_at": "2026-11-05T10:12:47.000Z"
    },
    {
      "id": 3017,
      "setting_key": "page_inde_du_nord_lecture1",
      "setting_value": "{\"title\":\"Prendre le temps de découvrir.\",\"desc1\":\"Le Nord relie le patrimoine moghol aux paysages du Rajasthan. Nous alternons les grands sites et les haltes qui permettent de regarder le quotidien.\",\"desc2\":\"Votre itinéraire se construit à partir de vos dates, de la durée du séjour et des distances entre les étapes. Nous vous aidons à choisir une région ou à en associer plusieurs lorsque le rythme le permet.\"}",
      "created_at": "2026-11-05T10:14:56.000Z",
      "updated_at": "2026-11-05T10:14:56.000Z"
    },
    {
      "id": 3018,
      "setting_key": "page_inde_du_nord_cards",
      "setting_value": "[{\"link\":\"/rajasthan\",\"image\":\"/jaipur-opt-960.webp\",\"alt\":\"De palais en villages\",\"eyebrow\":\"15 jours suggérés\",\"title\":\"De palais en villages\",\"desc\":\"Le Rajasthan emblématique, à votre rythme.\",\"linkText\":\"Découvrir ce voyage\"},{\"link\":\"/rajasthan-rural\",\"image\":\"/guide-reference-opt-942.webp\",\"alt\":\"Le Rajasthan rural\",\"eyebrow\":\"Voyage à personnaliser\",\"title\":\"Le Rajasthan rural\",\"desc\":\"Désert, villages et paysages sauvages.\",\"linkText\":\"Découvrir ce voyage\"}]",
      "created_at": "2026-11-05T10:15:30.000Z",
      "updated_at": "2026-11-05T10:31:45.000Z"
    },
    {
      "id": 3035,
      "setting_key": "circuit_rajasthan_theme_hero",
      "setting_value": "{\"section\":{\"backgroundColor\":\"\",\"margin\":\"-102px 0 0 0\",\"padding\":\"0px\",\"border\":\"\",\"borderRadius\":\"\",\"width\":\"100%\",\"height\":\"620px\"},\"image\":{\"width\":\"100%\",\"height\":\"100%\",\"objectFit\":\"cover\",\"objectPosition\":\"center\",\"margin\":\"0px\",\"padding\":\"0px\"},\"breadcrumbs\":{\"color\":\"#f5f0e5\",\"backgroundColor\":\"\",\"fontSize\":\"12px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.6\",\"margin\":\"0px\",\"padding\":\"0px\"},\"content\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"\",\"maxWidth\":\"900px\"},\"eyebrow\":{\"color\":\"#ead2a3\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"1.8px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#fff8e9\",\"backgroundColor\":\"\",\"fontSize\":\"68px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"-1px\",\"lineHeight\":\"1.12\",\"margin\":\"0 0 24px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#f4f1e9\",\"backgroundColor\":\"\",\"fontSize\":\"17px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"\",\"lineHeight\":\"1.85\",\"margin\":\"0px\",\"padding\":\"0px\"}}",
      "created_at": "2026-11-05T11:02:52.000Z",
      "updated_at": "2026-11-05T11:10:44.000Z"
    },
    {
      "id": 3046,
      "setting_key": "circuit_rajasthan_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Rajasthan, à hauteur de village\",\"desc\":\"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.\",\"image\":\"/jaipur-opt-960.webp\",\"link\":\"/rajasthan-rural\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Taj Mahal & les tigres.\",\"desc\":\"Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.\",\"image\":\"/taj-opt-960.webp\",\"link\":\"/triangle-or-tigres\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Les parfums du Sud.\",\"desc\":\"Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.\",\"image\":\"/south-reference-opt-942.webp\",\"link\":\"/parfums-du-sud\",\"linkText\":\"Découvrir le parcours →\"}]}",
      "created_at": "2026-11-05T11:22:17.000Z",
      "updated_at": "2026-11-05T11:24:24.000Z"
    },
    {
      "id": 3059,
      "setting_key": "circuit_triangle_or_tigres_hero",
      "setting_value": "{\"eyebrow\":\"INDE DU NORD · PALAIS & VIE SAUVAGE\",\"title\":\"Le Taj Mahal\\n& les tigres.\",\"desc\":\"Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.\",\"image\":\"/taj-opt-1600.webp\",\"imageAlt\":\"Le Taj Mahal et ses jardins à Agra\"}",
      "created_at": "2026-11-06T06:08:42.000Z",
      "updated_at": "2026-11-07T09:03:47.000Z"
    },
    {
      "id": 3065,
      "setting_key": "circuit_triangle_or_tigres_related_journeys",
      "setting_value": "{\"eyebrow\":\"PROLONGER L’INSPIRATION\",\"title\":\"D’autres itinéraires à découvrir.\",\"allLinkText\":\"Toute notre collection →\",\"allLinkUrl\":\"/voyages\",\"journeys\":[{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Rajasthan, à hauteur de village\",\"desc\":\"Maisons peintes, désert, villages et paysages sauvages : une autre traversée du Rajasthan.\",\"image\":\"/jaipur-opt-960.webp\",\"link\":\"/triangle-or-tigres-rural\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Le Taj Mahal & les tigres.\",\"desc\":\"Neuf jours entre patrimoine moghol, jungle et villages du Rajasthan.\",\"image\":\"/taj-opt-960.webp\",\"link\":\"/triangle-or-tigres\",\"linkText\":\"Découvrir le parcours →\"},{\"eyebrow\":\"UNE AUTRE FAÇON DE VOYAGER\",\"title\":\"Les parfums du Sud.\",\"desc\":\"Douze jours du pays tamoul aux backwaters, avec le temps de vivre chaque étape.\",\"image\":\"/south-reference-opt-942.webp\",\"link\":\"/parfums-du-sud\",\"linkText\":\"Découvrir le parcours →\"}]}",
      "created_at": "2026-11-06T06:14:13.000Z",
      "updated_at": "2026-11-06T06:14:21.000Z"
    },
    {
      "id": 3067,
      "setting_key": "circuit_triangle_or_tigres_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-11-06T06:15:56.000Z",
      "updated_at": "2026-11-06T06:15:56.000Z"
    },
    {
      "id": 3068,
      "setting_key": "circuit_triangle_or_tigres_facts",
      "setting_value": "{\"dureeLabel\":\"DURÉE SUGGÉRÉE\",\"dureeValue\":\"9 jours / 8 nuits\",\"faconLabel\":\"LA FAÇON DE VOYAGER\",\"faconValue\":\"Privé · Sur mesure\",\"equipeLabel\":\"VOTRE ÉQUIPE\",\"equipeValue\":\"Accompagnement francophone\"}",
      "created_at": "2026-11-06T06:16:03.000Z",
      "updated_at": "2026-11-06T06:16:03.000Z"
    },
    {
      "id": 3069,
      "setting_key": "circuit_triangle_or_tigres_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-11-06T06:16:07.000Z",
      "updated_at": "2026-11-06T06:16:07.000Z"
    },
    {
      "id": 3070,
      "setting_key": "circuit_triangle_or_tigres_highlights",
      "setting_value": "{\"eyebrow\":\"LES MOMENTS DU VOYAGE\",\"title\":\"Ce qui donne son caractère au parcours.\",\"item1Number\":\"01\",\"item1Text\":\"Le Taj Mahal et le patrimoine moghol\",\"item2Number\":\"02\",\"item2Text\":\"Des safaris à Ranthambore\",\"item3Number\":\"03\",\"item3Text\":\"Pachewar et les quartiers de Jaipur\"}",
      "created_at": "2026-11-06T06:16:11.000Z",
      "updated_at": "2026-11-06T06:16:11.000Z"
    },
    {
      "id": 3071,
      "setting_key": "circuit_triangle_or_tigres_fil_voyage",
      "setting_value": "{\"title\":\"Le fil du voyage.\",\"route\":\"Delhi · Agra · Ranthambore · Pachewar · Jaipur\",\"desc\":\"Le programme ci-dessous est une proposition à personnaliser. Les horaires, les prestations et les visites seront précisés avant confirmation.\"}",
      "created_at": "2026-11-06T06:16:15.000Z",
      "updated_at": "2026-11-06T06:16:15.000Z"
    },
    {
      "id": 3072,
      "setting_key": "circuit_triangle_or_tigres_rythme",
      "setting_value": "{\"eyebrow\":\"LE RYTHME DE CE PARCOURS\",\"title\":\"Le patrimoine et les safaris\",\"desc1\":\"Les visites urbaines et les sorties dans le parc demandent des rythmes différents. Les créneaux, zones et autorisations de safari sont précisés selon les disponibilités.\",\"desc2\":\"Le programme est un point de départ. Nous précisons les nuits, les moyens de transport et les journées accompagnées dans votre proposition, puis ajustons le parcours à vos dates et à votre façon de voyager.\"}",
      "created_at": "2026-11-06T06:16:19.000Z",
      "updated_at": "2026-11-06T06:16:19.000Z"
    },
    {
      "id": 3073,
      "setting_key": "circuit_triangle_or_tigres_reading_advice",
      "setting_value": "{\"eyebrow\":\"POUR PRÉPARER CE PARCOURS\",\"desc\":\"Une durée est un repère : regardez les étapes, les journées de route et les temps libres avant de choisir. Les prestations et les hébergements seront précisés dans votre proposition.\",\"link1Text\":\"Choisir la saison\",\"link1Url\":\"/quand-partir-inde\",\"link2Text\":\"Comprendre l’accompagnement\",\"link2Url\":\"/voyage-chauffeur\",\"link3Text\":\"Préparer le départ\",\"link3Url\":\"/conseils-pratiques\"}",
      "created_at": "2026-11-06T06:16:24.000Z",
      "updated_at": "2026-11-06T06:16:24.000Z"
    },
    {
      "id": 3074,
      "setting_key": "circuit_triangle_or_tigres_programme",
      "setting_value": "{\"eyebrow\":\"VOTRE VOYAGE, JOUR APRÈS JOUR\",\"title\":\"Le programme, jour par jour.\",\"ctaText\":\"PERSONNALISER CE PARCOURS\",\"ctaLink\":\"/creer-mon-voyage\",\"days\":[{\"dayNumber\":\"01\",\"title\":\"Arrivée à Delhi\",\"desc\":\"Accueil à l’aéroport, installation et premières découvertes selon votre arrivée.\",\"night\":\"Nuit : Delhi\"},{\"dayNumber\":\"02\",\"title\":\"Delhi  Agra\",\"desc\":\"Route vers Agra et découverte du fort selon le programme retenu.\",\"night\":\"Nuit : Agra\"},{\"dayNumber\":\"03\",\"title\":\"Taj Mahal  Ranthambore\",\"desc\":\"Visite du Taj Mahal hors vendredi, puis route vers Ranthambore.\",\"night\":\"Nuit : Ranthambore\"},{\"dayNumber\":\"04\",\"title\":\"Ranthambore\",\"desc\":\"Safaris à organiser selon les créneaux disponibles. Les observations de faune ne sont jamais garanties.\",\"night\":\"Nuit : Ranthambore\"},{\"dayNumber\":\"05\",\"title\":\"Ranthambore  Pachewar\",\"desc\":\"Route vers Pachewar et halte dans un Rajasthan rural.\",\"night\":\"Nuit : Pachewar\"},{\"dayNumber\":\"06\",\"title\":\"Pachewar  Jaipur\",\"desc\":\"Prenez le temps d’une promenade avant de rejoindre Jaipur.\",\"night\":\"Nuit : Jaipur\"},{\"dayNumber\":\"07\",\"title\":\"Jaipur\",\"desc\":\"Découvrez Amber, les marchés et les palais selon vos envies.\",\"night\":\"Nuit : Jaipur\"},{\"dayNumber\":\"08\",\"title\":\"Jaipur  Delhi\",\"desc\":\"Retour vers la capitale et dernière soirée avant le départ.\",\"night\":\"Nuit : Delhi\"},{\"dayNumber\":\"09\",\"title\":\"Départ de Delhi\",\"desc\":\"Transfert à l’aéroport selon vos horaires.\",\"night\":\"Fin du voyage\"}]}",
      "created_at": "2026-11-06T06:16:31.000Z",
      "updated_at": "2026-11-06T06:16:31.000Z"
    },
    {
      "id": 3110,
      "setting_key": "page_inde_du_sud_nav",
      "setting_value": "[{\"label\":\"La région\",\"url\":\"#comprendre\"},{\"label\":\"Géographie\",\"url\":\"#geographie\"},{\"label\":\"Histoire\",\"url\":\"#histoire\"},{\"label\":\"Lieux à visiter\",\"url\":\"#lieux\"},{\"label\":\"Saveurs\",\"url\":\"#saveurs\"},{\"label\":\"Vie locale\",\"url\":\"#vie-locale\"},{\"label\":\"Préparer le voyage\",\"url\":\"#preparer\"},{\"label\":\"Idées de voyage\",\"url\":\"#idees-voyage\"}]",
      "created_at": "2026-11-06T08:42:26.000Z",
      "updated_at": "2026-11-06T08:42:26.000Z"
    },
    {
      "id": 3114,
      "setting_key": "page_inde_du_sud_cards",
      "setting_value": "[{\"link\":\"/parfums-du-sud\",\"image\":\"/uploads/carte-1-default.jpg\",\"alt\":\"Du Tamil Nadu au Kerala\",\"eyebrow\":\"12 jours suggérés\",\"title\":\"Du Tamil Nadu au Kerala\",\"desc\":\"Des temples aux backwaters, entre culture et douceur.\",\"linkText\":\"Découvrir ce voyage\"},{\"link\":\"/karnataka\",\"image\":\"/uploads/carte-2-default.jpg\",\"alt\":\"Le Karnataka, terres de royaumes\",\"eyebrow\":\"Voyage à personnaliser\",\"title\":\"Le Karnataka, terres de royaumes\",\"desc\":\"Mysore, Coorg et Hampi, avant Goa.\",\"linkText\":\"Découvrir ce voyage\"}]",
      "created_at": "2026-11-06T08:43:43.000Z",
      "updated_at": "2026-11-06T09:33:53.000Z"
    },
    {
      "id": 3197,
      "setting_key": "circuit_ladakh_essentiel_hero",
      "setting_value": "{\"eyebrow\":\"VOYAGE PRIVÉ · AGENCE LOCALE FRANCOPHONE\",\"title\":\"Le Ladakh, l’essentiel\",\"desc\":\"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation.\",\"image\":\"/ladakh-opt-1600.webp\",\"imageAlt\":\"Le Ladakh, l’essentiel\"}",
      "created_at": "2026-11-06T10:16:41.000Z",
      "updated_at": "2026-11-07T09:26:09.000Z"
    },
    {
      "id": 3199,
      "setting_key": "circuit_ladakh_essentiel_fil_voyage",
      "setting_value": "{\"title\":\"L’esprit du voyage.\",\"route\":\"\",\"desc\":\"Monastères, vallées et horizons minéraux, avec un programme qui laisse sa place à l’acclimatation. Nous cherchons un équilibre entre les lieux que vous souhaitez voir et les moments qui permettent de les vivre vraiment.\"}",
      "created_at": "2026-11-06T10:18:48.000Z",
      "updated_at": "2026-11-07T06:21:20.000Z"
    },
    {
      "id": 3204,
      "setting_key": "circuit_ladakh_essentiel_theme_postage",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#f6eedb\",\"margin\":\"-47px auto 28px\",\"padding\":\"18px 26px 18px 90px\",\"border\":\"1px solid #ded1b1\",\"borderRadius\":\"0px\",\"width\":\"72.6%\",\"height\":\"\",\"gap\":\"25px\"},\"copy\":{\"backgroundColor\":\"transparent\",\"margin\":\"0px\",\"padding\":\"0px\",\"width\":\"auto\",\"maxWidth\":\"760px\"},\"eyebrow\":{\"color\":\"#946d3e\",\"backgroundColor\":\"\",\"fontSize\":\"11px\",\"fontWeight\":\"400\",\"fontFamily\":\"\",\"textAlign\":\"left\",\"textTransform\":\"uppercase\",\"letterSpacing\":\"2px\",\"lineHeight\":\"1.6\",\"margin\":\"0 0 8px\",\"padding\":\"0px\"},\"title\":{\"color\":\"#244330\",\"backgroundColor\":\"\",\"fontSize\":\"25px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.22\",\"margin\":\"0 0 9px\",\"padding\":\"0px\"},\"desc\":{\"color\":\"#5a604c\",\"backgroundColor\":\"\",\"fontSize\":\"15px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"textAlign\":\"left\",\"textTransform\":\"none\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.55\",\"margin\":\"0px\",\"padding\":\"0px\"},\"seal\":{\"backgroundColor\":\"\",\"margin\":\"0px\",\"padding\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"50%\",\"width\":\"138px\",\"height\":\"138px\"}}",
      "created_at": "2026-11-06T10:45:00.000Z",
      "updated_at": "2026-11-06T10:45:00.000Z"
    },
    {
      "id": 3264,
      "setting_key": "circuit_ladakh_essentiel_chapters",
      "setting_value": "{\"link1\":\"L’essentiel\",\"link2\":\"Le parcours détaillé\",\"link3\":\"Votre confort\",\"link4\":\"D’autres idées de voyage\",\"link5\":\"Personnaliser ce voyage\"}",
      "created_at": "2026-11-07T06:20:37.000Z",
      "updated_at": "2026-11-07T06:20:37.000Z"
    },
    {
      "id": 3269,
      "setting_key": "circuit_ladakh_essentiel_programme",
      "setting_value": "{\"eyebrow\":\"LES GRANDES ÉTAPES\",\"title\":\"Un fil conducteur. \",\"titleHighlight\":\"Votre liberté.\",\"desc\":\"Les nuits, les liaisons et le programme quotidien seront précisés dans votre devis.\",\"ctaText\":\"\",\"ctaLink\":\"\",\"days\":[{\"dayNumber\":\"01\",\"number\":\"01\",\"title\":\"Delhi & Leh\",\"desc\":\"Arriver à Leh et commencer par du repos. Nous ne concentrons pas les visites dès l’arrivée.\",\"night\":\"\"},{\"dayNumber\":\"02\",\"number\":\"02\",\"title\":\"Autour de Leh\",\"desc\":\"Découvrir les monastères et les villages en fonction de votre adaptation à l’altitude.\",\"night\":\"\"},{\"dayNumber\":\"03\",\"number\":\"03\",\"title\":\"La vallée de Nubra\",\"desc\":\"Traverser les paysages d’altitude lorsque les accès et les autorisations le permettent.\",\"night\":\"\"},{\"dayNumber\":\"04\",\"number\":\"04\",\"title\":\"Pangong & retour\",\"desc\":\"Préparer cette étape selon les conditions, votre état et les temps de route. Le programme peut rester autour de Leh si cela convient mieux.\",\"night\":\"\"}]}",
      "created_at": "2026-11-07T06:22:00.000Z",
      "updated_at": "2026-11-07T06:27:10.000Z"
    },
    {
      "id": 3335,
      "setting_key": "page_voyages_intro",
      "setting_value": "{\"title\":\"Tout commence par votre rythme.\",\"desc1\":\"Préférez-vous approfondir une région ou relier plusieurs univers ? Aimez-vous les visites guidées, les journées libres ou un mélange des deux ? Nous cherchons avec vous le bon équilibre.\",\"desc2\":\"Les durées proposées ne constituent pas des départs fixes. Le programme final et les prestations seront précisés dans votre devis personnalisé.\"}",
      "created_at": "2026-11-07T08:49:28.000Z",
      "updated_at": "2026-11-23T05:41:20.000Z"
    },
    {
      "id": 3413,
      "setting_key": "inspirations_seasons",
      "setting_value": "{\"janvier\":{\"eyebrow\":\"JANVIER\",\"title\":\"L'année commence en couleurs.\",\"cards\":[{\"image\":\"/holi-opt-960.webp\",\"imageAlt\":\"Holi, le printemps en couleurs\",\"eyebrow\":\"Février–mars · Rajasthan & Inde du Nord\",\"title\":\"Holi, le printemps en couleurs\",\"desc\":\"La fête des couleurs marque le printemps. Elle se vit différemment d'une ville à l'autre, entre rencontres, musique et célébrations.\",\"link\":\"/holi\"},{\"image\":\"/detail-rhythm.jpg\",\"imageAlt\":\"Ahmedabad, le ciel en fête\",\"eyebrow\":\"Janvier · Gujarat\",\"title\":\"Ahmedabad, le ciel en fête\",\"desc\":\"Les cerfs-volants transforment le ciel d'Ahmedabad autour d'Uttarayan. Le regard se porte vers les toits, les ateliers et les gestes de ceux qui préparent la fête.\",\"link\":\"/cerfs-volants\"},{\"image\":\"/jaipur-opt-960.webp\",\"imageAlt\":\"Le désert se met à chanter\",\"eyebrow\":\"Hiver · Jaisalmer & Rajasthan\",\"title\":\"Le désert se met à chanter\",\"desc\":\"La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle.\",\"link\":\"/desert-festival\"}]},\"avril\":{\"eyebrow\":\"AVRIL\",\"title\":\"Le temps des traditions vivantes.\",\"cards\":[{\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Baisakhi, le Punjab en fête\",\"eyebrow\":\"Avril · Punjab\",\"title\":\"Baisakhi, le Punjab en fête\",\"desc\":\"Une fête liée aux récoltes et à l'histoire sikhe, qui invite à découvrir le Punjab et Amritsar avec un regard attentif.\",\"link\":\"/baisakhi\"},{\"image\":\"/varanasi-opt-960.webp\",\"imageAlt\":\"Bodhgaya, au temps du Bouddha\",\"eyebrow\":\"Avril–mai · Bihar & Sarnath\",\"title\":\"Bodhgaya, au temps du Bouddha\",\"desc\":\"Buddha Purnima rassemble les pratiquants autour de lieux essentiels de la tradition bouddhique. Le voyage invite à comprendre et à observer.\",\"link\":\"/buddha-purnima\"},{\"image\":\"/rishikesh-source-opt-960.webp\",\"imageAlt\":\"Pratique du yoga face au Gange à Rishikesh\",\"eyebrow\":\"Juin · Rishikesh\",\"title\":\"Le yoga au bord du Gange\",\"desc\":\"Un temps pour découvrir la pratique du yoga dans son contexte indien, au-delà d'une simple séance.\",\"link\":\"/yoga-day\"}]},\"juillet\":{\"eyebrow\":\"JUILLET\",\"title\":\"La nature et les cultures en fête.\",\"cards\":[{\"image\":\"/kerala-opt-960.webp\",\"imageAlt\":\"Onam, le Kerala en partage\",\"eyebrow\":\"Août–septembre · Kerala\",\"title\":\"Onam, le Kerala en partage\",\"desc\":\"Au Kerala, Onam réunit traditions, décors floraux et repas de fête. Une découverte de la culture locale à travers ses gestes et ses saveurs.\",\"link\":\"/onam\"}]},\"octobre\":{\"eyebrow\":\"OCTOBRE\",\"title\":\"La saison des lumières.\",\"cards\":[{\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Kolkata, l'énergie de Durga Puja\",\"eyebrow\":\"Septembre–octobre · Bengale\",\"title\":\"Kolkata, l'énergie de Durga Puja\",\"desc\":\"Les créations éphémères, les quartiers et la vie collective donnent à Kolkata une atmosphère particulière pendant Durga Puja.\",\"link\":\"/durga-puja\"},{\"image\":\"/varanasi-opt-960.webp\",\"imageAlt\":\"Diwali, une Inde de lumière\",\"eyebrow\":\"Octobre–novembre · Plusieurs régions de l'Inde\",\"title\":\"Diwali, une Inde de lumière\",\"desc\":\"La fête des lumières se déploie dans les maisons, les rues et les lieux de pratique. Ses traditions varient selon les régions.\",\"link\":\"/diwali\"},{\"image\":\"/pushkar-opt-960.webp\",\"imageAlt\":\"Pushkar, le Rajasthan se rassemble\",\"eyebrow\":\"Automne · Pushkar & Rajasthan\",\"title\":\"Pushkar, le Rajasthan se rassemble\",\"desc\":\"La foire et le pèlerinage de Pushkar réunissent plusieurs facettes du Rajasthan. Le voyage demande de distinguer les manifestations et les temps religieux.\",\"link\":\"/pushkar\"}]}}",
      "created_at": "2026-11-23T06:09:38.000Z",
      "updated_at": "2026-11-23T06:11:17.000Z"
    },
    {
      "id": 3427,
      "setting_key": "page_desert_festival_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Le désert se met à chanter — voyage autour des festivals en Inde\",\"image\":\"/jaipur-opt-1600.webp\",\"imageAlt\":\"Architecture du Rajasthan, illustration de la région\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Le désert se met à chanter\",\"desc\":\"La culture du désert se raconte à travers ses musiques, ses costumes et ses rassemblements. Une occasion de découvrir le Rajasthan sous un autre angle.\"}",
      "created_at": "2026-11-23T06:21:01.000Z",
      "updated_at": "2026-11-23T06:21:07.000Z"
    },
    {
      "id": 3437,
      "setting_key": "page_onam_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbDestinations\":\"Inspirations\",\"breadcrumbText\":\"Onam, le Kerala en partage — voyage autour des festivals en Inde\",\"image\":\"/kerala-opt-1600.webp\",\"imageAlt\":\"Onam, le Kerala en partage\",\"eyebrow\":\"INSPIRATIONS · FÊTES ET CULTURES DE L’INDE\",\"title\":\"Onam, le Kerala en partage\",\"desc\":\"Au Kerala, Onam réunit traditions, décors floraux et repas de fête. Une découverte de la culture locale à travers ses gestes et ses saveurs.\"}",
      "created_at": "2026-11-23T06:29:50.000Z",
      "updated_at": "2026-11-23T06:29:56.000Z"
    },
    {
      "id": 3458,
      "setting_key": "page_esprit_indeora_hero",
      "setting_value": "{\"image\":\"/indeora-values-original-opt-1200.webp\",\"imageAlt\":\"Photographie du site Indeora : les temples sculptés d’Ellora\",\"eyebrow\":\"L’ESPRIT INDEORA\",\"title\":\"Voyager moins vite.\\nRessentir davantage.\",\"desc\":\"Une Inde humaine, vivante et sensible. Notre façon de voyager commence par l’attention que l’on porte aux lieux et à ceux qui les habitent.\"}",
      "created_at": "2026-11-23T09:27:12.000Z",
      "updated_at": "2026-11-23T09:27:12.000Z"
    },
    {
      "id": 3459,
      "setting_key": "page_esprit_indeora_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-11-23T09:27:12.000Z",
      "updated_at": "2026-11-23T09:27:12.000Z"
    },
    {
      "id": 3460,
      "setting_key": "page_esprit_indeora_nav",
      "setting_value": "[{\"label\":\"Le temps retrouve sa place.\",\"url\":\"#lecture-1\"},{\"label\":\"Là où les histoires commencent.\",\"url\":\"#lecture-2\"},{\"label\":\"L’exception dans les détails.\",\"url\":\"#lecture-3\"},{\"label\":\"Se laisser surprendre. Se sentir accompagné.\",\"url\":\"#lecture-4\"}]",
      "created_at": "2026-11-23T09:27:12.000Z",
      "updated_at": "2026-11-23T09:27:12.000Z"
    },
    {
      "id": 3461,
      "setting_key": "page_esprit_indeora_stories",
      "setting_value": "[{\"id\":\"lecture-1\",\"image\":\"/south-reference-opt-942.webp\",\"imageAlt\":\"Le temps retrouve sa place.\",\"eyebrow\":\"NOTRE PHILOSOPHIE\",\"titleStart\":\"Le temps retrouve \",\"titleEm\":\"sa place.\",\"desc1\":\"Nous croyons qu’un beau voyage ne se résume pas à une liste de lieux visités. Une conversation, un atelier ou un paysage peuvent laisser une empreinte plus profonde qu’une journée trop remplie.\",\"desc2\":\"Nous accordons les trajets, les découvertes et les pauses à votre rythme. Le programme donne un fil conducteur, sans retirer au voyage sa part de curiosité.\",\"linkText\":\"\",\"linkUrl\":\"\",\"reverse\":false},{\"id\":\"lecture-2\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Là où les histoires commencent.\",\"eyebrow\":\"LES RENCONTRES\",\"titleStart\":\"Là où les histoires \",\"titleEm\":\"commencent.\",\"desc1\":\"Les traditions se transmettent dans les ateliers, les maisons et les lieux de pratique. Nous cherchons des découvertes qui permettent de comprendre ce que l’on regarde.\",\"desc2\":\"Une rencontre n’est pas une scène que l’on impose. Elle se prépare avec les interlocuteurs locaux, en respectant leurs disponibilités et leurs habitudes.\",\"linkText\":\"Découvrir les savoir-faire\",\"linkUrl\":\"/rencontres-artisans\",\"reverse\":true},{\"id\":\"lecture-3\",\"image\":\"/jaipur-opt-960.webp\",\"imageAlt\":\"L’exception dans les détails.\",\"eyebrow\":\"LE CONFORT ET LE CARACTÈRE\",\"titleStart\":\"L’exception \",\"titleEm\":\"dans les détails.\",\"desc1\":\"Un hébergement bien placé, un accueil attentif et une journée qui respire : les détails rendent l’expérience plus fluide. Le confort se choisit selon votre manière de voyager.\",\"desc2\":\"Nous présentons les adresses et les prestations retenues avant réservation. Une maison patrimoniale, un hôtel contemporain ou une halte au bord de l’eau racontent chacun une autre Inde.\",\"linkText\":\"Choisir les adresses\",\"linkUrl\":\"/hebergements-charme\",\"reverse\":false},{\"id\":\"lecture-4\",\"image\":\"/guide-reference-opt-942.webp\",\"imageAlt\":\"Se laisser surprendre. Se sentir accompagné.\",\"eyebrow\":\"VOTRE LIBERTÉ\",\"titleStart\":\"Se laisser surprendre. \",\"titleEm\":\"Se sentir accompagné.\",\"desc1\":\"Un chauffeur privé, des guides pour les étapes choisies et une équipe francophone sur place : nous préparons l’organisation pour vous permettre de vivre le voyage sereinement.\",\"desc2\":\"La préparation reste une conversation. Nous discutons de vos attentes, des contraintes et des choix qui comptent pour vous avant de confirmer votre parcours.\",\"linkText\":\"Notre façon de créer votre voyage\",\"linkUrl\":\"/voyage-sur-mesure\",\"reverse\":true}]",
      "created_at": "2026-11-23T09:27:12.000Z",
      "updated_at": "2026-11-23T09:27:12.000Z"
    },
    {
      "id": 3462,
      "setting_key": "page_esprit_indeora_cta",
      "setting_value": "{\"eyebrow\":\"VOTRE HISTOIRE RESTE À ÉCRIRE\",\"titleStart\":\"Une envie d’Inde ? \",\"titleEm\":\"Parlons-en.\",\"desc\":\"Partagez vos dates, vos envies et votre façon de voyager. Nous imaginons votre parcours ensemble, en français.\",\"buttonText\":\"Créons votre voyage\",\"buttonUrl\":\"/creer-mon-voyage\"}",
      "created_at": "2026-11-23T09:27:12.000Z",
      "updated_at": "2026-11-23T09:27:12.000Z"
    },
    {
      "id": 3463,
      "setting_key": "page_esprit_indeora_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"titleStart\":\"Pourquoi voyager \",\"titleEm\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"cards\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\"}]}",
      "created_at": "2026-11-23T09:27:12.000Z",
      "updated_at": "2026-11-23T09:57:40.000Z"
    },
    {
      "id": 3467,
      "setting_key": "page_experiences_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbText\":\"Expériences en Inde — rencontres, saveurs et nature\",\"image\":\"/uploads/1795428378411-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png\",\"imageAlt\":\"Les moments qui restent.\",\"eyebrow\":\"EXPÉRIENCES EN INDE\",\"title\":\"Les moments\\nqui restent.\",\"desc\":\"Un voyage se raconte souvent à travers ses détails. Voici quelques façons de rencontrer l’Inde, à construire avec vous.\"}",
      "created_at": "2026-11-23T10:03:53.000Z",
      "updated_at": "2026-11-23T10:06:19.000Z"
    },
    {
      "id": 3468,
      "setting_key": "page_experiences_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-11-23T10:03:53.000Z",
      "updated_at": "2026-11-23T10:03:53.000Z"
    },
    {
      "id": 3469,
      "setting_key": "page_experiences_cards",
      "setting_value": "[{\"id\":\"artisans\",\"linkUrl\":\"/rencontres-artisans\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"L’Inde, de main en main.\",\"eyebrow\":\"Rencontres avec les artisans en Inde\",\"title\":\"L’Inde, de main en main.\",\"desc\":\"Un tissu imprimé au tampon, une pièce façonnée, un savoir-faire transmis : découvrir l’Inde en regardant ceux qui la créent.\",\"linkText\":\"Découvrir ce voyage\"},{\"id\":\"saveurs\",\"linkUrl\":\"/saveurs-inde\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Se laisser guider par les saveurs.\",\"eyebrow\":\"Cuisine et découvertes en Inde\",\"title\":\"Se laisser guider par les saveurs.\",\"desc\":\"Un marché, une recette et le temps de parler de ce qui se partage à table. La cuisine devient une porte d’entrée dans une région.\",\"linkText\":\"Découvrir ce voyage\"},{\"id\":\"hebergements\",\"linkUrl\":\"/hebergements-charme\",\"image\":\"/jaipur-opt-960.webp\",\"imageAlt\":\"Dormir dans une histoire.\",\"eyebrow\":\"Hôtels de charme en Inde\",\"title\":\"Dormir dans une histoire.\",\"desc\":\"Une adresse ne se résume pas à une catégorie. Son atmosphère, son emplacement et la qualité de l’accueil comptent autant que sa décoration.\",\"linkText\":\"Découvrir ce voyage\"},{\"id\":\"chauffeur\",\"linkUrl\":\"/voyage-chauffeur\",\"image\":\"/guide-reference-opt-942.webp\",\"imageAlt\":\"Prendre la route autrement.\",\"eyebrow\":\"Voyage en Inde avec chauffeur privé\",\"title\":\"Prendre la route autrement.\",\"desc\":\"La liberté de s’arrêter, de prendre son temps et de relier les étapes avec un professionnel qui connaît le terrain.\",\"linkText\":\"Découvrir ce voyage\"},{\"id\":\"safaris\",\"linkUrl\":\"/safaris-inde\",\"image\":\"/kerala-opt-960.webp\",\"imageAlt\":\"Une Inde plus sauvage.\",\"eyebrow\":\"Safaris et voyages nature en Inde\",\"title\":\"Une Inde plus sauvage.\",\"desc\":\"Observer un paysage vivant : les animaux, les oiseaux, la lumière et les traces laissées dans la forêt.\",\"linkText\":\"Découvrir ce voyage\"}]",
      "created_at": "2026-11-23T10:03:53.000Z",
      "updated_at": "2026-11-23T10:03:53.000Z"
    },
    {
      "id": 3470,
      "setting_key": "page_experiences_cta",
      "setting_value": "{\"eyebrow\":\"LA SUITE S’ÉCRIT AVEC VOUS\",\"title\":\"Et si nous en parlions ?\",\"desc\":\"Un premier échange en français pour imaginer les étapes, les rencontres et le rythme qui vous ressemblent.\",\"buttonText\":\"Créons votre voyage\",\"buttonUrl\":\"/creer-mon-voyage?envie=Votre%20voyage%20en%20Inde\"}",
      "created_at": "2026-11-23T10:03:53.000Z",
      "updated_at": "2026-11-23T10:03:53.000Z"
    },
    {
      "id": 3471,
      "setting_key": "page_experiences_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"titleStart\":\"Pourquoi voyager \",\"titleEm\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"cards\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\"}]}",
      "created_at": "2026-11-23T10:03:53.000Z",
      "updated_at": "2026-11-23T10:03:53.000Z"
    },
    {
      "id": 3473,
      "setting_key": "page_conditions_de_voyage_opening",
      "setting_value": "{\"eyebrow\":\"LA PRÉPARATION DE VOTRE VOYAGE\",\"title\":\"Un projet clair.\",\"titleItalic\":\"Des détails partagés.\",\"desc\":\"Cette page présente le déroulement de la réservation. Les conditions contractuelles propres à votre voyage vous seront communiquées avec votre proposition.\",\"image\":\"/uploads/1795429524548-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png\",\"imageAlt\":\"Conditions de voyage Indeora\"}",
      "created_at": "2026-11-23T10:12:25.000Z",
      "updated_at": "2026-11-23T10:25:25.000Z"
    },
    {
      "id": 3474,
      "setting_key": "page_conditions_de_voyage_nav",
      "setting_value": "{\"title\":\"Dans cette page\",\"links\":[{\"text\":\"01 · Votre proposition.\",\"href\":\"#lecture-1\"},{\"text\":\"02 · Avant confirmation.\",\"href\":\"#lecture-2\"},{\"text\":\"03 · Les documents du voyage.\",\"href\":\"#lecture-3\"},{\"text\":\"Une question sur votre dossier ?\",\"href\":\"#lecture-4\"}]}",
      "created_at": "2026-11-23T10:12:25.000Z",
      "updated_at": "2026-11-23T10:12:25.000Z"
    },
    {
      "id": 3475,
      "setting_key": "page_conditions_de_voyage_chapters",
      "setting_value": "[{\"id\":\"lecture-1\",\"title\":\"01 · Votre proposition.\",\"p1\":\"Nous préparons un programme et un devis sur la base de vos dates, du nombre de voyageurs et des prestations souhaitées. La proposition précise les inclusions, les exclusions et les disponibilités à confirmer.\",\"p2\":\"Un itinéraire affiché sur le site ne constitue pas une réservation ni une garantie de disponibilité.\",\"image\":\"\",\"imageAlt\":\"\"},{\"id\":\"lecture-2\",\"title\":\"02 · Avant confirmation.\",\"p1\":\"Vérifiez les noms des voyageurs, les dates, les horaires, les chambres, les repas et les prestations. Partagez vos questions et vos besoins avant de valider.\",\"p2\":\"Les modalités de paiement, de modification et d’annulation applicables doivent être précisées dans les documents de votre réservation. Demandez ces informations avant tout engagement.\",\"image\":\"\",\"imageAlt\":\"\"},{\"id\":\"lecture-3\",\"title\":\"03 · Les documents du voyage.\",\"p1\":\"Le programme confirmé, les informations pratiques et les coordonnées utiles vous sont transmis selon l’organisation du séjour. Les passeports, visas et assurances restent à vérifier pour chaque voyageur.\",\"p2\":\"En cas de changement de vol ou de besoin particulier, prévenez l’équipe afin d’étudier les adaptations possibles.\",\"image\":\"\",\"imageAlt\":\"\"}]",
      "created_at": "2026-11-23T10:12:25.000Z",
      "updated_at": "2026-11-23T10:12:25.000Z"
    },
    {
      "id": 3476,
      "setting_key": "page_conditions_de_voyage_cta",
      "setting_value": "{\"id\":\"lecture-4\",\"title\":\"Une question sur votre dossier ?\",\"desc\":\"Pour obtenir les conditions de vente et les modalités applicables à votre projet, écrivez à l’équipe en précisant votre voyage.\",\"btnText\":\"DEMANDER LES DOCUMENTS\",\"btnUrl\":\"mailto:bonjour@indeoravoyages.com?subject=Conditions%20de%20vente%20de%20mon%20voyage\",\"image\":\"\",\"imageAlt\":\"\"}",
      "created_at": "2026-11-23T10:12:25.000Z",
      "updated_at": "2026-11-23T10:12:25.000Z"
    },
    {
      "id": 3477,
      "setting_key": "page_conditions_de_voyage_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"titleStart\":\"Pourquoi voyager\",\"titleItalic\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"cards\":[{\"iconClass\":\"why-illustration-1\",\"image\":\"\",\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\"},{\"iconClass\":\"why-illustration-2\",\"image\":\"\",\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\"},{\"iconClass\":\"why-illustration-3\",\"image\":\"\",\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\"},{\"iconClass\":\"why-illustration-4\",\"image\":\"\",\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\"}]}",
      "created_at": "2026-11-23T10:12:25.000Z",
      "updated_at": "2026-11-23T10:12:25.000Z"
    },
    {
      "id": 4535,
      "setting_key": "page_faq_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbText\":\"Questions fréquentes\",\"image\":\"/kerala-opt-1600.webp\",\"imageAlt\":\"Une barque dans les backwaters du Kerala\",\"eyebrow\":\"VOS QUESTIONS, NOS REPÈRES\",\"title\":\"Partir avec\\nles idées claires.\",\"desc\":\"Voici les premières réponses pour préparer votre projet. Pour votre situation précise, échangeons directement.\",\"caption\":\"PRÉPARER EN TOUTE SÉRÉNITÉ\"}",
      "created_at": "2026-11-23T10:42:22.000Z",
      "updated_at": "2026-11-23T10:42:22.000Z"
    },
    {
      "id": 4536,
      "setting_key": "page_faq_questions",
      "setting_value": "[{\"q\":\"Comment se construit mon voyage ?\",\"a\":\"Nous commençons par vos dates, votre durée, vos envies et votre budget. Nous préparons ensuite une proposition, puis l’ajustons avec vous.\"},{\"q\":\"Les circuits ont-ils des départs fixes ?\",\"a\":\"Les itinéraires présentés sont des propositions privées et personnalisables. Les dates se choisissent avec vous, selon les disponibilités.\"},{\"q\":\"Puis-je voyager avec des enfants ?\",\"a\":\"Oui. Nous adaptons les trajets, les visites et les pauses à l’âge des enfants et à vos habitudes.\"},{\"q\":\"Faut-il un guide francophone partout ?\",\"a\":\"Nous pouvons prévoir un accompagnement francophone selon les étapes et la formule retenue. Le devis précisera la langue et les journées concernées.\"},{\"q\":\"Qu’est-ce qui est inclus ?\",\"a\":\"Votre devis détaille les hébergements, les transports, les repas, les visites et les prestations incluses. Les exclusions sont précisées avant confirmation.\"},{\"q\":\"Les vols internationaux sont-ils compris ?\",\"a\":\"Ils ne sont inclus que si votre devis le prévoit explicitement. Partagez vos horaires avant de réserver afin d’ajuster le programme.\"},{\"q\":\"Puis-je choisir les hôtels ?\",\"a\":\"Nous proposons des adresses selon vos goûts et votre budget. La catégorie, le type de chambre et les disponibilités sont confirmés dans la proposition.\"},{\"q\":\"Comment obtenir un visa ?\",\"a\":\"Vérifiez votre éligibilité et les règles sur le site officiel indianvisaonline.gov.in. Les conditions dépendent de la nationalité et du type de visa.\"},{\"q\":\"Peut-on modifier le programme ?\",\"a\":\"Nous étudions les changements avec vous. Leur faisabilité et leur coût éventuel dépendent des prestations déjà réservées.\"},{\"q\":\"Comment vous contacter pendant le séjour ?\",\"a\":\"Les coordonnées d’assistance et les informations pratiques vous sont transmises avant le départ.\"},{\"q\":\"Les animaux seront-ils visibles en safari ?\",\"a\":\"Aucune observation n’est garantie. Les créneaux, les zones et les conditions de visite seront précisés selon les disponibilités.\"},{\"q\":\"Quel budget prévoir ?\",\"a\":\"Il dépend des dates, du nombre de voyageurs, des hébergements et des prestations. Nous préparons un devis adapté à votre projet.\"}]",
      "created_at": "2026-11-23T10:42:22.000Z",
      "updated_at": "2026-11-23T10:42:22.000Z"
    },
    {
      "id": 4537,
      "setting_key": "page_faq_cta",
      "setting_value": "{\"eyebrow\":\"IMAGINONS LA SUITE ENSEMBLE\",\"title\":\"Votre histoire reste à écrire.\",\"desc\":\"Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous.\",\"btnText\":\"PARLONS DE VOTRE VOYAGE\",\"btnUrl\":\"/creer-mon-voyage\",\"image\":\"\",\"imageAlt\":\"\"}",
      "created_at": "2026-11-23T10:42:23.000Z",
      "updated_at": "2026-11-23T10:42:23.000Z"
    },
    {
      "id": 4538,
      "setting_key": "page_faq_second",
      "setting_value": "{\"eyebrow\":\"POUR AFFINER VOTRE PROJET\",\"items\":[{\"q\":\"Peut-on adapter un itinéraire proposé ?\",\"a\":\"Oui. Durée, étapes et expériences sont discutées ensemble. Le programme et les prestations définitives figurent dans votre proposition.\"},{\"q\":\"Peut-on voyager avec de jeunes enfants ?\",\"a\":\"Nous adaptons les étapes à l’âge des enfants, au rythme de la famille et aux besoins que vous nous indiquez. Les activités et configurations de chambres se confirment avant réservation.\"},{\"q\":\"Un chauffeur parle-t-il forcément français ?\",\"a\":\"Non. Chauffeur et guide francophone sont des prestations distinctes. Le devis précise la langue et le rôle de chaque accompagnateur.\"},{\"q\":\"Peut-on réserver un voyage sans guide permanent ?\",\"a\":\"Oui. Nous pouvons associer chauffeur, visites guidées ponctuelles et journées libres selon le parcours.\"},{\"q\":\"Les vols internationaux sont-ils inclus ?\",\"a\":\"Seules les prestations expressément indiquées dans votre devis sont incluses. Nous précisons séparément le statut des vols internationaux et domestiques.\"},{\"q\":\"Les entrées des monuments sont-elles comprises ?\",\"a\":\"Votre devis indique les visites et les entrées incluses. Les dépenses personnelles et les activités facultatives sont également identifiées.\"},{\"q\":\"Comment choisir les hébergements ?\",\"a\":\"Nous discutons du confort, de l’atmosphère et de l’emplacement recherchés. Les établissements et catégories retenus sont présentés avant confirmation.\"},{\"q\":\"Peut-on prévoir des nuits supplémentaires ?\",\"a\":\"Oui, avant ou après le circuit, sous réserve de disponibilité. Nous ajustons les transferts et les prestations concernées.\"},{\"q\":\"Le Taj Mahal peut-il être visité tous les jours ?\",\"a\":\"Il est fermé aux visites touristiques le vendredi. Nous organisons l’étape à Agra en tenant compte de cette fermeture et des autres conditions d’accès.\"},{\"q\":\"Peut-on garantir de voir un tigre ?\",\"a\":\"Non. Les animaux sont sauvages et leur présence ne peut être garantie. Les safaris dépendent aussi des disponibilités et des règles du parc.\"},{\"q\":\"Comment intégrer une fête au voyage ?\",\"a\":\"Dites-nous la célébration qui vous attire. Nous vérifions les dates de l’année, les possibilités de visite et les hébergements, puis construisons un parcours autour.\"},{\"q\":\"Les dates des festivals sont-elles les mêmes chaque année ?\",\"a\":\"De nombreuses fêtes suivent des calendriers lunaires et changent de date. Les périodes présentées sont des repères ; les dates sont vérifiées avant réservation.\"},{\"q\":\"Peut-on voyager au Ladakh avec le même rythme qu’au Rajasthan ?\",\"a\":\"L’altitude demande une préparation différente et des temps d’acclimatation. Nous adaptons le parcours ; consultez un professionnel de santé pour les questions liées à votre situation.\"},{\"q\":\"Peut-on combiner le Nord et le Sud ?\",\"a\":\"Oui, si la durée et les liaisons permettent un rythme agréable. Nous discutons des vols intérieurs et du nombre d’étapes avant de proposer le programme.\"},{\"q\":\"Peut-on prévoir un séjour de yoga pour débutants ?\",\"a\":\"Nous recherchons une formule et des enseignants adaptés au niveau indiqué. Programme, langue des cours et prestations sont confirmés avant réservation.\"},{\"q\":\"Un séjour ayurvédique remplace-t-il un suivi médical ?\",\"a\":\"Non. Les questions de santé relèvent de professionnels qualifiés. Nous ne promettons pas de résultat médical et précisons la nature du séjour proposé.\"},{\"q\":\"Peut-on signaler une allergie alimentaire ?\",\"a\":\"Oui, dès le premier échange. Nous vérifions les possibilités avec les prestataires ; faites également le point avec un professionnel de santé pour votre préparation.\"},{\"q\":\"Est-il possible de faire un voyage principalement végétarien ?\",\"a\":\"Indiquez-nous vos préférences. Nous les transmettons aux prestataires et discutons des repas prévus au programme.\"},{\"q\":\"Comment connaître les temps de route ?\",\"a\":\"Nous vous expliquons les principales liaisons du parcours. Les durées restent indicatives et peuvent varier avec le trafic, les pauses et les conditions locales.\"},{\"q\":\"Comment envoyer ma demande ?\",\"a\":\"Le formulaire prépare un e-mail dans votre messagerie. Vous le relisez et l’envoyez vous-même. Une option permet aussi de copier le message si votre messagerie ne s’ouvre pas.\"}]}",
      "created_at": "2026-11-23T10:42:23.000Z",
      "updated_at": "2026-11-23T10:42:23.000Z"
    },
    {
      "id": 4539,
      "setting_key": "page_faq_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title_start\":\"Pourquoi voyager \",\"title_em\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"box1_title\":\"Experts locaux\",\"box1_desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"box1_image\":\"\",\"box2_title\":\"Voyages sur mesure\",\"box2_desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"box2_image\":\"\",\"box3_title\":\"Guides privés\",\"box3_desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"box3_image\":\"\",\"box4_title\":\"Assistance voyage 24h/24 et 7j/7\",\"box4_desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"box4_image\":\"\"}",
      "created_at": "2026-11-23T10:42:23.000Z",
      "updated_at": "2026-11-23T10:42:23.000Z"
    },
    {
      "id": 5606,
      "setting_key": "page_plan_du_site_hero",
      "setting_value": "{\"breadcrumbHome\":\"Accueil\",\"breadcrumbText\":\"Plan du site Indeora Voyages\",\"eyebrow\":\"PLAN DU SITE\",\"title\":\"Tous les chemins\\nvers votre voyage.\",\"desc\":\"Destinations, itinéraires, inspirations et conseils : retrouvez chaque page Indeora.\",\"image\":\"/uploads/1795431323387-ChatGPT_Image_Aug_5__2026__04_10_21_PM.png\",\"imageAlt\":\"Plan du site Indeora\"}",
      "created_at": "2026-11-23T10:48:13.000Z",
      "updated_at": "2026-11-23T10:55:24.000Z"
    },
    {
      "id": 5607,
      "setting_key": "page_plan_du_site_links",
      "setting_value": "[{\"label\":\"Votre agence locale\",\"url\":\"/a-propos\"},{\"label\":\"Baisakhi, le Punjab en fête — voyage autour des festivals en Inde\",\"url\":\"/baisakhi\"},{\"label\":\"Bodhgaya, au temps du Bouddha — voyage autour des festivals en Inde\",\"url\":\"/buddha-purnima\"},{\"label\":\"Ahmedabad, le ciel en fête — voyage autour des festivals en Inde\",\"url\":\"/cerfs-volants\"},{\"label\":\"Conditions de voyage\",\"url\":\"/conditions-de-voyage\"},{\"label\":\"Conseils pratiques\",\"url\":\"/conseils-pratiques\"},{\"label\":\"Créer mon voyage\",\"url\":\"/creer-mon-voyage\"},{\"label\":\"Le désert se met à chanter — voyage autour des festivals en Inde\",\"url\":\"/desert-festival\"},{\"label\":\"Destinations en Inde — Rajasthan, Kerala, Ladakh et Gange\",\"url\":\"/destinations\"},{\"label\":\"Diwali, une Inde de lumière — voyage autour des festivals en Inde\",\"url\":\"/diwali\"},{\"label\":\"Kolkata, l’énergie de Durga Puja — voyage autour des festivals en Inde\",\"url\":\"/durga-puja\"},{\"label\":\"L’Esprit Indeora\",\"url\":\"/esprit-indeora\"},{\"label\":\"Expériences en Inde — rencontres, saveurs et nature\",\"url\":\"/experiences\"},{\"label\":\"Questions fréquentes\",\"url\":\"/faq\"},{\"label\":\"Du Gange au Bengale — voyage sur mesure en Inde\",\"url\":\"/gange-bengale\"},{\"label\":\"Voyage Rishikesh · Varanasi · Bengale — circuit privé sur mesure\",\"url\":\"/gange-spiritualite\"},{\"label\":\"Hôtels de charme en Inde\",\"url\":\"/hebergements-charme\"},{\"label\":\"Voyage Ladakh · Himalaya — circuit privé sur mesure\",\"url\":\"/himalaya-ladakh\"},{\"label\":\"Holi, le printemps en couleurs — voyage autour des festivals en Inde\",\"url\":\"/holi\"},{\"label\":\"Voyage Forteresses, villes peintes et routes du désert. — circuit privé sur mesure\",\"url\":\"/inde-du-nord\"},{\"label\":\"Voyage Tamil Nadu · Kerala · Karnataka — circuit privé sur mesure\",\"url\":\"/inde-du-sud\"},{\"label\":\"Indeora Voyages · Votre passage vers l’Inde\",\"url\":\"/\"},{\"label\":\"Festivals en Inde — inspirations de voyage\",\"url\":\"/inspirations\"},{\"label\":\"Le Karnataka, terres de royaumes — voyage sur mesure en Inde\",\"url\":\"/karnataka\"},{\"label\":\"Le Kerala, prendre soin autrement — voyage sur mesure en Inde\",\"url\":\"/kerala-bien-etre\"},{\"label\":\"Le Ladakh, l’essentiel — voyage sur mesure en Inde\",\"url\":\"/ladakh-essentiel\"},{\"label\":\"Vers le Ladakh, par la route — voyage sur mesure en Inde\",\"url\":\"/ladakh-route\"},{\"label\":\"Onam, le Kerala en partage — voyage autour des festivals en Inde\",\"url\":\"/onam\"},{\"label\":\"Les parfums du Sud.\",\"url\":\"/parfums-du-sud\"},{\"label\":\"Votre premier voyage en Inde\",\"url\":\"/premier-voyage-inde\"},{\"label\":\"Pushkar, le Rajasthan se rassemble — voyage autour des festivals en Inde\",\"url\":\"/pushkar\"},{\"label\":\"Quand partir en Inde ?\",\"url\":\"/quand-partir-inde\"},{\"label\":\"Le Rajasthan, à hauteur de village — voyage sur mesure en Inde\",\"url\":\"/rajasthan-rural\"},{\"label\":\"De palais en villages.\",\"url\":\"/rajasthan\"},{\"label\":\"Rencontres avec les artisans en Inde\",\"url\":\"/rencontres-artisans\"},{\"label\":\"Safaris et voyages nature en Inde\",\"url\":\"/safaris-inde\"},{\"label\":\"Cuisine et découvertes en Inde\",\"url\":\"/saveurs-inde\"},{\"label\":\"Aux sources du Gange — voyage sur mesure en Inde\",\"url\":\"/sources-gange\"},{\"label\":\"Sur les pas du Bouddha — voyage sur mesure en Inde\",\"url\":\"/sur-les-pas-bouddha\"},{\"label\":\"Le Taj Mahal & les tigres.\",\"url\":\"/triangle-or-tigres\"},{\"label\":\"Voyage en Inde avec chauffeur privé\",\"url\":\"/voyage-chauffeur\"},{\"label\":\"Voyager en Inde en famille\",\"url\":\"/voyage-famille-inde\"},{\"label\":\"Voyage sur mesure en Inde — agence locale francophone\",\"url\":\"/voyage-sur-mesure\"},{\"label\":\"Nos voyages\",\"url\":\"/voyages\"},{\"label\":\"Yoga & Ayurveda\",\"url\":\"/yoga-ayurveda\"},{\"label\":\"Le yoga au bord du Gange — voyage autour des festivals en Inde\",\"url\":\"/yoga-day\"}]",
      "created_at": "2026-11-23T10:48:13.000Z",
      "updated_at": "2026-11-23T10:48:13.000Z"
    },
    {
      "id": 5608,
      "setting_key": "page_plan_du_site_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title_start\":\"Pourquoi voyager \",\"title_em\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"box1_title\":\"Experts locaux\",\"box1_desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\",\"box1_image\":\"\",\"box2_title\":\"Voyages sur mesure\",\"box2_desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\",\"box2_image\":\"\",\"box3_title\":\"Guides privés\",\"box3_desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\",\"box3_image\":\"\",\"box4_title\":\"Assistance voyage 24h/24 et 7j/7\",\"box4_desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\",\"box4_image\":\"\"}",
      "created_at": "2026-11-23T10:48:13.000Z",
      "updated_at": "2026-11-23T10:48:13.000Z"
    },
    {
      "id": 6682,
      "setting_key": "footer_main",
      "setting_value": "{\"title\":\"Votre passage vers l'Inde\",\"description\":\"Voyages sur mesure en Inde,\\nimaginés par une équipe locale\\nfrancophone.\",\"logo\":\"/indeora-logo.png\",\"logo_alt\":\"Indeora Voyages · Voyage autrement\",\"logo_link\":\"/\",\"socials\":[{\"name\":\"Facebook\",\"icon\":\"/brand-facebook.svg\",\"url\":\"https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629\",\"aria_label\":\"Indeora Voyages sur Facebook\"},{\"name\":\"Instagram\",\"icon\":\"/brand-instagram.svg\",\"url\":\"https://www.instagram.com/indeoravoyages/\",\"aria_label\":\"Indeora Voyages sur Instagram\"}]}",
      "created_at": "2026-11-23T11:06:54.000Z",
      "updated_at": "2026-11-23T11:06:54.000Z"
    },
    {
      "id": 6683,
      "setting_key": "footer_col_explore",
      "setting_value": "{\"title\":\"Explorer\",\"links\":[{\"label\":\"Nos destinations\",\"url\":\"/destinations\"},{\"label\":\"La collection\",\"url\":\"/voyages\"},{\"label\":\"Inspirations & festivals\",\"url\":\"/inspirations\"},{\"label\":\"Voyage sur mesure\",\"url\":\"/voyage-sur-mesure\"},{\"label\":\"Yoga & Ayurveda\",\"url\":\"/yoga-ayurveda\"},{\"label\":\"L'esprit Indeora\",\"url\":\"/esprit-indeora\"}]}",
      "created_at": "2026-11-23T11:06:54.000Z",
      "updated_at": "2026-11-23T11:06:54.000Z"
    },
    {
      "id": 6684,
      "setting_key": "footer_col_prepare",
      "setting_value": "{\"title\":\"Préparer votre voyage\",\"links\":[{\"label\":\"Qui sommes-nous ?\",\"url\":\"/a-propos\"},{\"label\":\"Notre façon de voyager\",\"url\":\"/experiences\"},{\"label\":\"Conseils pratiques\",\"url\":\"/conseils-pratiques\"},{\"label\":\"Conditions de voyage\",\"url\":\"/conditions-de-voyage\"},{\"label\":\"Questions fréquentes\",\"url\":\"/faq\"},{\"label\":\"Toutes les pages\",\"url\":\"/plan-du-site\"}]}",
      "created_at": "2026-11-23T11:06:54.000Z",
      "updated_at": "2026-11-23T11:06:54.000Z"
    },
    {
      "id": 6685,
      "setting_key": "footer_col_contact",
      "setting_value": "{\"title\":\"Parlons de votre projet\",\"country_label\":\"France & Inde\",\"subtext\":\"Des échanges en français,\\nune équipe sur le terrain.\",\"action_text\":\"ÉCRIRE À NOTRE ÉQUIPE\",\"action_url\":\"mailto:bonjour@indeoravoyages.com\",\"main_email\":\"bonjour@indeoravoyages.com\",\"contacts\":[{\"name\":\"Vishnu · Inde\",\"phone\":\"+91 93514 21959\",\"url\":\"https://wa.me/919351421959\"},{\"name\":\"Xavier · France\",\"phone\":\"+33 7 54 37 66 40\",\"url\":\"https://wa.me/33754376640\"}],\"secondary_email\":\"xavier@indeoravoyages.com\"}",
      "created_at": "2026-11-23T11:06:55.000Z",
      "updated_at": "2026-11-23T11:06:55.000Z"
    },
    {
      "id": 6686,
      "setting_key": "footer_badges",
      "setting_value": "{\"items\":[{\"image\":\"/logo-tids.png\",\"alt\":\"IATA TIDS\",\"link\":\"\"},{\"image\":\"/logo-msme.png\",\"alt\":\"MSME\",\"link\":\"\"},{\"image\":\"/logo-startup.png\",\"alt\":\"Startup India\",\"link\":\"\"}],\"back_to_top_text\":\"Retour en haut\"}",
      "created_at": "2026-11-23T11:06:55.000Z",
      "updated_at": "2026-11-23T11:06:55.000Z"
    },
    {
      "id": 6687,
      "setting_key": "footer_bottom",
      "setting_value": "{\"copyright\":\"© 2026 Indeora Voyages Private Limited · Tous droits réservés\",\"domain_name\":\"indeoravoyages.com\",\"domain_url\":\"https://www.indeoravoyages.com\",\"language\":\"FR · Français\",\"links\":[{\"label\":\"Plan du site\",\"url\":\"/plan-du-site\",\"is_button\":false},{\"label\":\"Conditions de vente\",\"url\":\"/conditions-de-voyage\",\"is_button\":false},{\"label\":\"Cookies\",\"url\":\"/cookies\",\"is_button\":false},{\"label\":\"Mentions légales & CGU\",\"url\":\"/mentions-legales-cgu\",\"is_button\":false},{\"label\":\"Préférences cookies\",\"url\":\"\",\"is_button\":true}],\"credits_title\":\"Crédits photographiques\",\"credits_paragraphs\":[\"Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être.\",\"Photographies additionnelles recadrées : Ladakh, Siddharthguj, CC BY 3.0 ; Varanasi, neverbutterfly, CC BY 2.0 ; Holi, Imghosh anjan, CC BY-SA 4.0.\",\"Visuels de référence extraits de la capture et de l'enregistrement fournis. Taj Mahal : Rangan Datta Wiki, CC BY-SA 4.0. Jaipur : Chainwit., CC BY-SA 4.0. Kerala : Vyacheslav Argenberg, CC BY 4.0. Cadrages adaptés.\"]}",
      "created_at": "2026-11-23T11:06:55.000Z",
      "updated_at": "2026-11-23T11:06:55.000Z"
    },
    {
      "id": 6688,
      "setting_key": "footer_theme",
      "setting_value": "{\"section\":{\"backgroundColor\":\"#303637\",\"color\":\"#d1cec7\",\"padding\":\"80px 24px 40px\",\"margin\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"width\":\"100%\",\"height\":\"\"},\"headings\":{\"color\":\"#e8c99b\",\"backgroundColor\":\"\",\"fontSize\":\"22px\",\"fontWeight\":\"400\",\"fontFamily\":\"'Playfair Display', serif\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.3\",\"margin\":\"0 0 20px\",\"padding\":\"0px\"},\"text\":{\"color\":\"#d1cec7\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"fontFamily\":\"'DM Sans', sans-serif\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.7\",\"margin\":\"0 0 16px\",\"padding\":\"0px\"},\"links\":{\"color\":\"#f3f3f3\",\"backgroundColor\":\"\",\"fontSize\":\"14px\",\"fontWeight\":\"400\",\"letterSpacing\":\"normal\",\"lineHeight\":\"1.8\",\"margin\":\"0px\",\"padding\":\"0px\"},\"recognition\":{\"backgroundColor\":\"\",\"padding\":\"24px 0\",\"margin\":\"0px\",\"border\":\"0px\",\"borderRadius\":\"0px\",\"gap\":\"24px\"},\"bottomRow\":{\"backgroundColor\":\"\",\"color\":\"#a3a099\",\"fontSize\":\"12px\",\"padding\":\"20px 0 0\",\"margin\":\"0px\",\"border\":\"0px\"}}",
      "created_at": "2026-11-23T11:06:55.000Z",
      "updated_at": "2026-11-23T11:16:22.000Z"
    },
    {
      "id": 6693,
      "setting_key": "page_rencontres_artisans_story",
      "setting_value": "{\"eyebrow\":\"L’EXPÉRIENCE SE PRÉPARE\",\"title\":\"La matière. \",\"titleItalic\":\"Le geste. La rencontre.\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Découverte en Inde\",\"articles\":[{\"number\":\"01\",\"title\":\"Voir le travail se faire.\",\"desc\":\"Le temps d’observer un artisan apporte un autre regard sur un objet. Nous cherchons des visites où les gestes, les outils et la transmission peuvent être expliqués.\"},{\"number\":\"02\",\"title\":\"De l’atelier à la région.\",\"desc\":\"Une rencontre textile peut trouver sa place au Rajasthan, d’autres savoir-faire au fil des étapes du Sud. Le programme dépend du parcours et des ateliers disponibles.\"},{\"number\":\"03\",\"title\":\"Participer lorsque cela est possible.\",\"desc\":\"Démonstration et atelier participatif ne sont pas la même prestation. Nous précisons la durée, la langue et le niveau de participation avant de confirmer l’expérience.\"}]}",
      "created_at": "2026-11-23T11:43:04.000Z",
      "updated_at": "2026-11-23T11:43:09.000Z"
    },
    {
      "id": 6695,
      "setting_key": "page_rencontres_artisans_hero",
      "setting_value": "{\"eyebrow\":\"EXPÉRIENCES EN INDE\",\"title\":\"L’Inde, de main en main.\",\"desc\":\"Un tissu imprimé au tampon, une pièce façonnée, un savoir-faire transmis : découvrir l’Inde en regardant ceux qui la créent.\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"L’Inde, de main en main.\"}",
      "created_at": "2026-11-23T11:43:23.000Z",
      "updated_at": "2026-11-23T11:43:23.000Z"
    },
    {
      "id": 6696,
      "setting_key": "page_rencontres_artisans_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-11-23T11:43:23.000Z",
      "updated_at": "2026-11-23T11:43:23.000Z"
    },
    {
      "id": 6698,
      "setting_key": "page_rencontres_artisans_cta",
      "setting_value": "{\"eyebrow\":\"VOTRE FAÇON DE VIVRE L’INDE\",\"title\":\"Une expérience. \",\"titleItalic\":\"Votre voyage.\",\"desc\":\"Nous intégrons ces découvertes à un parcours réaliste, avec les disponibilités et les prestations confirmées avant réservation.\",\"btnText\":\"Imaginer cette expérience\",\"btnLink\":\"/creer-mon-voyage?envie=rencontres-artisans\"}",
      "created_at": "2026-11-23T11:43:23.000Z",
      "updated_at": "2026-11-23T11:43:23.000Z"
    },
    {
      "id": 6699,
      "setting_key": "page_rencontres_artisans_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleItalic\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"cards\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\"}]}",
      "created_at": "2026-11-23T11:43:23.000Z",
      "updated_at": "2026-11-23T11:43:23.000Z"
    },
    {
      "id": 6700,
      "setting_key": "page_saveurs_inde_hero",
      "setting_value": "{\"eyebrow\":\"EXPÉRIENCES EN INDE\",\"title\":\"Se laisser guider par les saveurs.\",\"desc\":\"Un marché, une recette et le temps de parler de ce qui se partage à table. La cuisine devient une porte d’entrée dans une région.\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Se laisser guider par les saveurs.\"}",
      "created_at": "2026-11-23T11:48:32.000Z",
      "updated_at": "2026-11-23T11:48:32.000Z"
    },
    {
      "id": 6701,
      "setting_key": "page_saveurs_inde_postage",
      "setting_value": "{\"eyebrow\":\"VOYAGER AUTREMENT\",\"title\":\"L’Inde commence là où les itinéraires s’arrêtent.\",\"desc\":\"Des voyages sur mesure, loin des circuits standardisés, pour découvrir une Inde authentique, vivante et profondément humaine.\"}",
      "created_at": "2026-11-23T11:48:32.000Z",
      "updated_at": "2026-11-23T11:48:32.000Z"
    },
    {
      "id": 6702,
      "setting_key": "page_saveurs_inde_story",
      "setting_value": "{\"eyebrow\":\"L’EXPÉRIENCE SE PRÉPARE\",\"title\":\"Un pays se raconte \",\"titleItalic\":\"aussi à table.\",\"image\":\"/artisan-reference-opt-946.webp\",\"imageAlt\":\"Découverte en Inde\",\"articles\":[{\"number\":\"01\",\"title\":\"Commencer par un marché.\",\"desc\":\"Les ingrédients, les étals et les habitudes donnent du contexte à une cuisine. Une visite se prépare avec un interlocuteur qui connaît le lieu et les horaires adaptés.\"},{\"number\":\"02\",\"title\":\"Partager une recette.\",\"desc\":\"Un cours de cuisine ou un repas peut prolonger la découverte. Les échanges, la participation et le menu sont discutés avec le prestataire.\"},{\"number\":\"03\",\"title\":\"Votre manière de manger.\",\"desc\":\"Nous tenons compte de vos préférences et transmettons les restrictions indiquées. Les possibilités dépendent des établissements et doivent être confirmées, particulièrement en cas d’allergie.\"}]}",
      "created_at": "2026-11-23T11:48:32.000Z",
      "updated_at": "2026-11-23T11:48:32.000Z"
    },
    {
      "id": 6703,
      "setting_key": "page_saveurs_inde_cta",
      "setting_value": "{\"eyebrow\":\"VOTRE FAÇON DE VIVRE L’INDE\",\"title\":\"Une expérience. \",\"titleItalic\":\"Votre voyage.\",\"desc\":\"Nous intégrons ces découvertes à un parcours réaliste, avec les disponibilités et les prestations confirmées avant réservation.\",\"btnText\":\"Imaginer cette expérience\",\"btnLink\":\"/creer-mon-voyage?envie=saveurs-inde\"}",
      "created_at": "2026-11-23T11:48:32.000Z",
      "updated_at": "2026-11-23T11:48:32.000Z"
    },
    {
      "id": 6704,
      "setting_key": "page_saveurs_inde_why",
      "setting_value": "{\"eyebrow\":\"L’ATTENTION INDEORA\",\"title\":\"Pourquoi voyager \",\"titleItalic\":\"avec Indeora ?\",\"linkText\":\"Rencontrer notre équipe →\",\"linkUrl\":\"/a-propos\",\"cards\":[{\"title\":\"Experts locaux\",\"desc\":\"Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques.\"},{\"title\":\"Voyages sur mesure\",\"desc\":\"Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme.\"},{\"title\":\"Guides privés\",\"desc\":\"Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones.\"},{\"title\":\"Assistance voyage 24h/24 et 7j/7\",\"desc\":\"Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci.\"}]}",
      "created_at": "2026-11-23T11:48:32.000Z",
      "updated_at": "2026-11-23T11:48:32.000Z"
    }
  ]
};

export async function seedAll() {
  const rootConn = await mysql.createConnection({
    host: config.host,
    user: config.user,
    password: config.password,
    port: config.port
  });

  await rootConn.query(`CREATE DATABASE IF NOT EXISTS \`${config.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;`);
  await rootConn.end();

  const pool = mysql.createPool(config);

  console.log('--- 1. Ensuring Table Schemas Exist ---');
  for (const schema of schemas) {
    await pool.query(schema);
  }
  console.log('✓ All 10 tables ready.');

  console.log('--- 2. Seeding Data ---');

  if (databaseData.admins && databaseData.admins.length > 0) {
    for (const admin of databaseData.admins) {
      await pool.execute(
        `INSERT INTO admins (name, email, password, role, status)
           VALUES (?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE name = VALUES(name), password = VALUES(password), role = VALUES(role), status = VALUES(status)`,
        [admin.name, admin.email, admin.password, admin.role, admin.status]
      );
    }
    console.log(`✓ Admins seeded: ${databaseData.admins.length} entries`);
  }

  if (databaseData.navbar_links && databaseData.navbar_links.length > 0) {
    for (const link of databaseData.navbar_links) {
      await pool.execute(
        `INSERT INTO navbar_links (id, label, url, position, is_button, order_index, status, category)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE label = VALUES(label), url = VALUES(url), position = VALUES(position), is_button = VALUES(is_button), order_index = VALUES(order_index), status = VALUES(status), category = VALUES(category)`,
        [link.id, link.label, link.url, link.position, link.is_button, link.order_index, link.status, link.category]
      );
    }
    console.log(`✓ Navbar links seeded: ${databaseData.navbar_links.length} entries`);
  }

  if (databaseData.destination_ctas && databaseData.destination_ctas.length > 0) {
    for (const cta of databaseData.destination_ctas) {
      await pool.execute(
        `INSERT INTO destination_ctas (region, eyebrow, title, description, button_text, button_url)
           VALUES (?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE eyebrow = VALUES(eyebrow), title = VALUES(title), description = VALUES(description), button_text = VALUES(button_text), button_url = VALUES(button_url)`,
        [cta.region, cta.eyebrow, cta.title, cta.description, cta.button_text, cta.button_url]
      );
    }
    console.log(`✓ Destination CTAs seeded: ${databaseData.destination_ctas.length} entries`);
  }

  if (databaseData.destination_mores && databaseData.destination_mores.length > 0) {
    for (const item of databaseData.destination_mores) {
      await pool.execute(
        `INSERT INTO destination_mores (region, eyebrow, title, nav1_text, nav1_url, nav2_text, nav2_url, nav3_text, nav3_url, description, source1_text, source1_url, source2_text, source2_url, source3_text, source3_url, source4_text, source4_url, source5_text, source5_url)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE eyebrow = VALUES(eyebrow), title = VALUES(title), nav1_text = VALUES(nav1_text), nav1_url = VALUES(nav1_url), nav2_text = VALUES(nav2_text), nav2_url = VALUES(nav2_url), nav3_text = VALUES(nav3_text), nav3_url = VALUES(nav3_url), description = VALUES(description), source1_text = VALUES(source1_text), source1_url = VALUES(source1_url), source2_text = VALUES(source2_text), source2_url = VALUES(source2_url), source3_text = VALUES(source3_text), source3_url = VALUES(source3_url), source4_text = VALUES(source4_text), source4_url = VALUES(source4_url), source5_text = VALUES(source5_text), source5_url = VALUES(source5_url)`,
        [item.region, item.eyebrow, item.title, item.nav1_text, item.nav1_url, item.nav2_text, item.nav2_url, item.nav3_text, item.nav3_url, item.description, item.source1_text, item.source1_url, item.source2_text, item.source2_url, item.source3_text, item.source3_url, item.source4_text, item.source4_url, item.source5_text, item.source5_url]
      );
    }
    console.log(`✓ Destination Mores seeded: ${databaseData.destination_mores.length} entries`);
  }

  if (databaseData.destination_places && databaseData.destination_places.length > 0) {
    for (const place of databaseData.destination_places) {
      await pool.execute(
        `INSERT INTO destination_places (id, region, place_number, place_name, description1, description2, link_text, link_url)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE region = VALUES(region), place_number = VALUES(place_number), place_name = VALUES(place_name), description1 = VALUES(description1), description2 = VALUES(description2), link_text = VALUES(link_text), link_url = VALUES(link_url)`,
        [place.id, place.region, place.place_number, place.place_name, place.description1, place.description2, place.link_text, place.link_url]
      );
    }
    console.log(`✓ Destination Places seeded: ${databaseData.destination_places.length} entries`);
  }

  if (databaseData.destination_preparations && databaseData.destination_preparations.length > 0) {
    for (const prep of databaseData.destination_preparations) {
      await pool.execute(
        `INSERT INTO destination_preparations (region, eyebrow, title, art1_title, art1_desc1, art1_desc2, art1_link_text, art1_link_url, art2_title, art2_desc1, art2_desc2, art2_link_text, art2_link_url)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE eyebrow = VALUES(eyebrow), title = VALUES(title), art1_title = VALUES(art1_title), art1_desc1 = VALUES(art1_desc1), art1_desc2 = VALUES(art1_desc2), art1_link_text = VALUES(art1_link_text), art1_link_url = VALUES(art1_link_url), art2_title = VALUES(art2_title), art2_desc1 = VALUES(art2_desc1), art2_desc2 = VALUES(art2_desc2), art2_link_text = VALUES(art2_link_text), art2_link_url = VALUES(art2_link_url)`,
        [prep.region, prep.eyebrow, prep.title, prep.art1_title, prep.art1_desc1, prep.art1_desc2, prep.art1_link_text, prep.art1_link_url, prep.art2_title, prep.art2_desc1, prep.art2_desc2, prep.art2_link_text, prep.art2_link_url]
      );
    }
    console.log(`✓ Destination Preparations seeded: ${databaseData.destination_preparations.length} entries`);
  }

  if (databaseData.destination_questions && databaseData.destination_questions.length > 0) {
    for (const q of databaseData.destination_questions) {
      await pool.execute(
        `INSERT INTO destination_questions (region, eyebrow, title, q1_title, q1_desc, q2_title, q2_desc)
           VALUES (?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE eyebrow = VALUES(eyebrow), title = VALUES(title), q1_title = VALUES(q1_title), q1_desc = VALUES(q1_desc), q2_title = VALUES(q2_title), q2_desc = VALUES(q2_desc)`,
        [q.region, q.eyebrow, q.title, q.q1_title, q.q1_desc, q.q2_title, q.q2_desc]
      );
    }
    console.log(`✓ Destination Questions seeded: ${databaseData.destination_questions.length} entries`);
  }

  if (databaseData.destination_themes && databaseData.destination_themes.length > 0) {
    for (const theme of databaseData.destination_themes) {
      await pool.execute(
        `INSERT INTO destination_themes (region, theme_id, eyebrow, title, desc1, desc2, link_text, link_url)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE eyebrow = VALUES(eyebrow), title = VALUES(title), desc1 = VALUES(desc1), desc2 = VALUES(desc2), link_text = VALUES(link_text), link_url = VALUES(link_url)`,
        [theme.region, theme.theme_id, theme.eyebrow, theme.title, theme.desc1, theme.desc2, theme.link_text, theme.link_url]
      );
    }
    console.log(`✓ Destination Themes seeded: ${databaseData.destination_themes.length} entries`);
  }

  if (databaseData.destination_whys && databaseData.destination_whys.length > 0) {
    for (const why of databaseData.destination_whys) {
      await pool.execute(
        `INSERT INTO destination_whys (region, eyebrow, title_start, title_em, link_text, link_url, box1_title, box1_desc, box2_title, box2_desc, box3_title, box3_desc, box4_title, box4_desc, box1_img, box2_img, box3_img, box4_img)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE eyebrow = VALUES(eyebrow), title_start = VALUES(title_start), title_em = VALUES(title_em), link_text = VALUES(link_text), link_url = VALUES(link_url), box1_title = VALUES(box1_title), box1_desc = VALUES(box1_desc), box2_title = VALUES(box2_title), box2_desc = VALUES(box2_desc), box3_title = VALUES(box3_title), box3_desc = VALUES(box3_desc), box4_title = VALUES(box4_title), box4_desc = VALUES(box4_desc), box1_img = VALUES(box1_img), box2_img = VALUES(box2_img), box3_img = VALUES(box3_img), box4_img = VALUES(box4_img)`,
        [why.region, why.eyebrow, why.title_start, why.title_em, why.link_text, why.link_url, why.box1_title, why.box1_desc, why.box2_title, why.box2_desc, why.box3_title, why.box3_desc, why.box4_title, why.box4_desc, why.box1_img, why.box2_img, why.box3_img, why.box4_img]
      );
    }
    console.log(`✓ Destination Whys seeded: ${databaseData.destination_whys.length} entries`);
  }

  if (databaseData.settings && databaseData.settings.length > 0) {
    for (const s of databaseData.settings) {
      await pool.execute(
        `INSERT INTO settings (setting_key, setting_value)
           VALUES (?, ?)
           ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [s.setting_key, s.setting_value]
      );
    }
    console.log(`✓ Settings seeded: ${databaseData.settings.length} entries`);
  }

  console.log('====================================================');
  console.log('🎉 ALL DATABASE TABLES AND SEED DATA COMPLETED!');
  console.log('====================================================');

  await pool.end();
}

seedAll().catch((err) => {
  console.error('Master Seeder Error:', err);
  process.exit(1);
});
