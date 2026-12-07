import type { Metadata } from "next";
import PageBehaviour from "../../_components/PageBehaviour";

export const metadata: Metadata = {
  title: "Haryana — Guide de voyage | Indeora Voyages",
  description:
    "Entre mémoire sacrée et campagne du Nord. Lieux à découvrir, culture, saveurs et repères pour préparer votre voyage avec Indeora.",
};

const behaviour = {
  "bodyClass": "general-page state-guide-page",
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

const camelToKebab = (str: string) => str.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);

const generateHeroCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".state-guide-cover",
    "Background Image": ".state-guide-cover img",
    "Hero Content": ".state-guide-cover-caption",
    "Eyebrow": ".state-guide-cover-caption .eyebrow",
    "Description": ".state-guide-cover-caption p:not(.eyebrow)",
    "Title": ".state-guide-cover-caption h1",
    "Button": ".state-guide-cover-caption a"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "800px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key === 'overlayBackground') {
        css += `${selector}::after { background: ${value} !important; }\n`;
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generateStateCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".state-guide-opening",
    "Breadcrumb": ".state-guide-lead > a:first-child",
    "Eyebrow": ".state-guide-lead .eyebrow",
    "State Title": ".state-guide-lead h1",
    "Tagline": ".state-guide-tagline, .state-guide-lead .tagline",
    "Description": ".state-guide-lead > p:not(.eyebrow):not(.state-guide-tagline)",
    "Explore Link": ".state-guide-lead a.button, .state-guide-lead > a:last-child",
    "Map Image": ".state-guide-locator svg, .state-guide-locator img"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "800px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generateNavigationCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".state-guide-index, .state-guide-index-photo",
    "Nav Item 1": ".state-guide-index-inner > a:nth-child(1)",
    "Nav Item 2": ".state-guide-index-inner > a:nth-child(2)",
    "Nav Item 3": ".state-guide-index-inner > a:nth-child(3)",
    "Nav Item 4": ".state-guide-index-inner > a:nth-child(4)",
    "Nav Item 5": ".state-guide-index-inner > a:nth-child(5)",
    "Nav Item 6": ".state-guide-index-inner > a:nth-child(6)"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "800px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key === 'overlayBackground') {
        css += `${selector}::before { background: ${value} !important; }\n`;
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generateStoryCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".state-guide-history",
    "Eyebrow": ".state-guide-story-heading .eyebrow",
    "Title": ".state-guide-story-heading h2",
    "Paragraph 1": ".state-guide-story-copy > p:nth-child(1)",
    "Paragraph 2": ".state-guide-story-copy > p:nth-child(2)",
    "Image": ".state-guide-story-photo img",
    "Image Caption": ".state-guide-story-photo figcaption"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "800px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generatePlacesCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": "#decouvrir.state-guide-section",
    "Section Eyebrow": "#decouvrir > .eyebrow",
    "Section Title": "#decouvrir > h2",
    "Place 1 Card": ".state-guide-stops-expanded article:nth-child(1)",
    "Place 1 Number": ".state-guide-stops-expanded article:nth-child(1) .state-stop-number",
    "Place 1 Title": ".state-guide-stops-expanded article:nth-child(1) h3",
    "Place 1 Paragraph 1": ".state-guide-stops-expanded article:nth-child(1) > p:not(.state-guide-visit-note)",
    "Place 1 Paragraph 2": ".state-guide-stops-expanded article:nth-child(1) .state-guide-visit-note",
    "Place 1 Link": ".state-guide-stops-expanded article:nth-child(1) .state-guide-official-link",
    "Place 2 Card": ".state-guide-stops-expanded article:nth-child(2)",
    "Place 2 Number": ".state-guide-stops-expanded article:nth-child(2) .state-stop-number",
    "Place 2 Title": ".state-guide-stops-expanded article:nth-child(2) h3",
    "Place 2 Paragraph 1": ".state-guide-stops-expanded article:nth-child(2) > p:not(.state-guide-visit-note)",
    "Place 2 Paragraph 2": ".state-guide-stops-expanded article:nth-child(2) .state-guide-visit-note",
    "Place 2 Link": ".state-guide-stops-expanded article:nth-child(2) .state-guide-official-link",
    "Place 3 Card": ".state-guide-stops-expanded article:nth-child(3)",
    "Place 3 Number": ".state-guide-stops-expanded article:nth-child(3) .state-stop-number",
    "Place 3 Title": ".state-guide-stops-expanded article:nth-child(3) h3",
    "Place 3 Paragraph 1": ".state-guide-stops-expanded article:nth-child(3) > p:not(.state-guide-visit-note)",
    "Place 3 Paragraph 2": ".state-guide-stops-expanded article:nth-child(3) .state-guide-visit-note",
    "Place 3 Link": ".state-guide-stops-expanded article:nth-child(3) .state-guide-official-link",
    "Place 4 Card": ".state-guide-stops-expanded article:nth-child(4)",
    "Place 4 Number": ".state-guide-stops-expanded article:nth-child(4) .state-stop-number",
    "Place 4 Title": ".state-guide-stops-expanded article:nth-child(4) h3",
    "Place 4 Paragraph 1": ".state-guide-stops-expanded article:nth-child(4) > p:not(.state-guide-visit-note)",
    "Place 4 Paragraph 2": ".state-guide-stops-expanded article:nth-child(4) .state-guide-visit-note",
    "Place 4 Link": ".state-guide-stops-expanded article:nth-child(4) .state-guide-official-link"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "600px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generateThemesCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".state-guide-theme",
    "Culture Section": "#culture.state-guide-theme",
    "Culture Eyebrow": "#culture .eyebrow",
    "Culture Title": "#culture h2",
    "Culture Paragraph 1": "#culture > div:last-child > p:nth-of-type(1)",
    "Culture Paragraph 2": "#culture > div:last-child > p:nth-of-type(2)",
    "Culture Link": "#culture a.text-link",
    "Saveurs Section": "#saveurs.state-guide-theme",
    "Saveurs Eyebrow": "#saveurs .eyebrow",
    "Saveurs Title": "#saveurs h2",
    "Saveurs Paragraph 1": "#saveurs > div:last-child > p:nth-of-type(1)",
    "Saveurs Paragraph 2": "#saveurs > div:last-child > p:nth-of-type(2)",
    "Saveurs Link": "#saveurs a.text-link",
    "Fêtes Section": "#fetes.state-guide-theme",
    "Fêtes Eyebrow": "#fetes .eyebrow",
    "Fêtes Title": "#fetes h2",
    "Fêtes Paragraph 1": "#fetes > div:last-child > p:nth-of-type(1)",
    "Fêtes Paragraph 2": "#fetes > div:last-child > p:nth-of-type(2)",
    "Fêtes Link": "#fetes a.text-link"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "800px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generatePreparationCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": "#preparer.state-guide-section",
    "Section Eyebrow": "#preparer > .eyebrow",
    "Section Title": "#preparer > h2",
    "Article 1 Card": "#preparer .state-guide-planning article:nth-child(1)",
    "Article 1 Title": "#preparer .state-guide-planning article:nth-child(1) h3",
    "Article 1 Desc 1": "#preparer .state-guide-planning article:nth-child(1) > p:nth-of-type(1)",
    "Article 1 Desc 2": "#preparer .state-guide-planning article:nth-child(1) > p:nth-of-type(2)",
    "Article 1 Link": "#preparer .state-guide-planning article:nth-child(1) a.text-link",
    "Article 2 Card": "#preparer .state-guide-planning article:nth-child(2)",
    "Article 2 Title": "#preparer .state-guide-planning article:nth-child(2) h3",
    "Article 2 Desc 1": "#preparer .state-guide-planning article:nth-child(2) > p:nth-of-type(1)",
    "Article 2 Desc 2": "#preparer .state-guide-planning article:nth-child(2) > p:nth-of-type(2)",
    "Article 2 Link": "#preparer .state-guide-planning article:nth-child(2) a.text-link"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "700px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generateQuestionsCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".state-guide-questions.state-guide-section",
    "Section Eyebrow": ".state-guide-questions > .eyebrow",
    "Section Title": ".state-guide-questions > h2",
    "Question 1 Card": ".state-guide-questions .state-guide-planning article:nth-child(1)",
    "Question 1 Title": ".state-guide-questions .state-guide-planning article:nth-child(1) h3",
    "Question 1 Description": ".state-guide-questions .state-guide-planning article:nth-child(1) p",
    "Question 2 Card": ".state-guide-questions .state-guide-planning article:nth-child(2)",
    "Question 2 Title": ".state-guide-questions .state-guide-planning article:nth-child(2) h3",
    "Question 2 Description": ".state-guide-questions .state-guide-planning article:nth-child(2) p"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "800px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generateMoreCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".state-guide-more",
    "Section Eyebrow": ".state-guide-more > .eyebrow",
    "Section Title": ".state-guide-more > h2",
    "Top Links": ".state-guide-more > div",
    "Link 1": ".state-guide-more > div > a:nth-child(1)",
    "Link 2": ".state-guide-more > div > a:nth-child(2)",
    "Link 3": ".state-guide-more > div > a:nth-child(3)",
    "Description (References)": ".state-guide-more .state-guide-reference",
    "Sources Links": ".state-guide-more .state-guide-sources",
    "Source 1": ".state-guide-more .state-guide-sources > li:nth-child(1) a",
    "Source 2": ".state-guide-more .state-guide-sources > li:nth-child(2) a",
    "Source 3": ".state-guide-more .state-guide-sources > li:nth-child(3) a",
    "Source 4": ".state-guide-more .state-guide-sources > li:nth-child(4) a",
    "Source 5": ".state-guide-more .state-guide-sources > li:nth-child(5) a"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "700px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generateCtaCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".page-cta.section",
    "Section Eyebrow": ".page-cta > .eyebrow",
    "Section Title": ".page-cta > h2",
    "Description": ".page-cta > p",
    "Button": ".page-cta > a.button"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "800px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }
      
      if (key === 'hoverBoxShadow') {
        css += `${selector}:hover { box-shadow: ${value} !important; }\n`;
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

const generateWhyCss = (themeData: any) => {
  if (!themeData) return "";
  const mapping: Record<string, string> = {
    "Section": ".why-indeora.section",
    "Section Eyebrow": ".why-heading .eyebrow",
    "Title Start": ".why-heading h2",
    "Title Italic": ".why-heading h2 em",
    "Top Link": ".why-heading a.text-link",
    "Box 1 Card": ".why-grid article:nth-child(1)",
    "Box 1 Icon/Image": ".why-grid article:nth-child(1) .why-illustration",
    "Box 1 Title": ".why-grid article:nth-child(1) h3",
    "Box 1 Description": ".why-grid article:nth-child(1) p",
    "Box 2 Card": ".why-grid article:nth-child(2)",
    "Box 2 Icon/Image": ".why-grid article:nth-child(2) .why-illustration",
    "Box 2 Title": ".why-grid article:nth-child(2) h3",
    "Box 2 Description": ".why-grid article:nth-child(2) p",
    "Box 3 Card": ".why-grid article:nth-child(3)",
    "Box 3 Icon/Image": ".why-grid article:nth-child(3) .why-illustration",
    "Box 3 Title": ".why-grid article:nth-child(3) h3",
    "Box 3 Description": ".why-grid article:nth-child(3) p",
    "Box 4 Card": ".why-grid article:nth-child(4)",
    "Box 4 Icon/Image": ".why-grid article:nth-child(4) .why-illustration",
    "Box 4 Title": ".why-grid article:nth-child(4) h3",
    "Box 4 Description": ".why-grid article:nth-child(4) p"
  };
  
  let css = "";
  let mobileCss = "";
  let mobileBreakpoint = "700px";

  for (const [groupName, styles] of Object.entries(themeData)) {
    const selector = mapping[groupName];
    if (!selector) continue;
    
    let baseStyles = "";
    let mobileGroupCss = "";
    
    for (const [key, value] of Object.entries(styles as any)) {
      if (!value) continue;
      
      if (key === 'mobileBreakpoint') {
        mobileBreakpoint = value + (isNaN(Number(value)) ? "" : "px");
        continue;
      }

      if (groupName === 'Section' && (key === 'columns' || key === 'gridTemplateColumns' || key === 'gap')) {
        const gridProp = key === 'columns' ? 'grid-template-columns' : camelToKebab(key);
        const gridVal = key === 'columns' ? `repeat(${value}, minmax(0, 1fr))` : value;
        css += `.why-grid { ${gridProp}: ${gridVal}; }\n`;
        continue;
      }
      if (groupName === 'Section' && (key === 'mobileColumns' || key === 'mobileGap')) {
        const gridProp = key === 'mobileColumns' ? 'grid-template-columns' : 'gap';
        const gridVal = key === 'mobileColumns' ? `repeat(${value}, minmax(0, 1fr))` : value;
        mobileGroupCss += `.why-grid { ${gridProp}: ${gridVal} !important; }\n`;
        continue;
      }
      
      if (key === 'hoverColor') {
        css += `${selector}:hover { color: ${value} !important; }\n`;
        continue;
      }
      if (key === 'hoverBackgroundColor') {
        css += `${selector}:hover { background-color: ${value} !important; }\n`;
        continue;
      }
      if (key === 'hoverBoxShadow') {
        css += `${selector}:hover { box-shadow: ${value} !important; }\n`;
        continue;
      }
      
      if (key.startsWith('mobile')) {
        let prop = camelToKebab(key.replace('mobile', ''));
        if (prop.startsWith('-')) prop = prop.substring(1);
        mobileGroupCss += `${prop}: ${value} !important;\n`;
      } else {
        baseStyles += `${camelToKebab(key)}: ${value};\n`;
      }
    }
    
    if (baseStyles) {
      css += `${selector} {\n${baseStyles}}\n`;
    }
    if (mobileGroupCss) {
      mobileCss += `${selector} {\n${mobileGroupCss}}\n`;
    }
  }
  
  if (mobileCss) {
    css += `@media (max-width: ${mobileBreakpoint}) {\n${mobileCss}}\n`;
  }
  
  return css;
};

export default function Page({ heroData, heroTheme, stateTheme, navigationTheme, storyTheme, placesTheme, themesTheme, preparationTheme, questionsTheme, moreTheme, ctaTheme, whyTheme, guideData, placesData, themesData, prepData, questionData, moreData, ctaData, whyData }: { heroData?: any, heroTheme?: any, stateTheme?: any, navigationTheme?: any, storyTheme?: any, placesTheme?: any, themesTheme?: any, preparationTheme?: any, questionsTheme?: any, moreTheme?: any, ctaTheme?: any, whyTheme?: any, guideData?: any, placesData?: any[], themesData?: any[], prepData?: any, questionData?: any, moreData?: any, ctaData?: any, whyData?: any }) {
  const heroImage = heroData?.bgImage || "/state-hero-haryana-1600.webp";
  const navImage = guideData?.navImage || heroImage;
  const heroEyebrow = heroData?.eyebrow || "Haryana";
  const heroCaption = heroData?.caption || "Brahma Sarovar, à Kurukshetra";
  const heroCreditLabel = heroData?.creditLabel || "Crédit photo";

  const title = guideData?.title || "Haryana";
  const tagline = guideData?.tagline || "Entre mémoire sacrée et campagne du Nord.";
  const description = guideData?.description || "Souvent traversé depuis Delhi, l’Haryana peut aussi devenir une étape de voyage. Son intérêt se trouve dans les récits de Kurukshetra, ses jardins et les paysages agricoles plutôt que dans une succession de grandes villes touristiques.";
  const breadcrumb = guideData?.breadcrumb || "Toutes les destinations";
  const eyebrow = guideData?.eyebrow || "État de l’Inde";
  const exploreLink = guideData?.exploreLink || "Explorer cette destination";

  const getTheme = (id: string) => themesData?.find(t => t.theme_id === id) || null;
  const themeCulture = getTheme('culture');
  const themeSaveurs = getTheme('saveurs');
  const themeFetes = getTheme('fetes');

  return (
    <>
      <link rel="stylesheet" href="/style.css" />
      <link rel="stylesheet" href="/signature.css" />
      <link rel="stylesheet" href="/indeora-chat.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destination-haryana.html#page\", \"url\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destination-haryana.html\", \"name\": \"Haryana — Guide de voyage | Indeora Voyages\", \"description\": \"Entre mémoire sacrée et campagne du Nord. Lieux à découvrir, culture, saveurs et repères pour préparer votre voyage avec Indeora.\", \"inLanguage\": \"fr\", \"isPartOf\": {\"@id\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/#website\"}}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Destinations\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destinations.html\"}, {\"@type\": \"ListItem\", \"position\": 3, \"name\": \"Haryana\", \"item\": \"https://indeora-homepage-inspiration.vishnuswami377.chatgpt.site/destination-haryana.html\"}]}]}" }} />
      <PageBehaviour {...behaviour} />
      {heroTheme && <style dangerouslySetInnerHTML={{ __html: generateHeroCss(heroTheme) }} />}
      {stateTheme && <style dangerouslySetInnerHTML={{ __html: generateStateCss(stateTheme) }} />}
      {navigationTheme && <style dangerouslySetInnerHTML={{ __html: generateNavigationCss(navigationTheme) }} />}
      {storyTheme && <style dangerouslySetInnerHTML={{ __html: generateStoryCss(storyTheme) }} />}
      {placesTheme && <style dangerouslySetInnerHTML={{ __html: generatePlacesCss(placesTheme) }} />}
      {themesTheme && <style dangerouslySetInnerHTML={{ __html: generateThemesCss(themesTheme) }} />}
      {preparationTheme && <style dangerouslySetInnerHTML={{ __html: generatePreparationCss(preparationTheme) }} />}
      {questionsTheme && <style dangerouslySetInnerHTML={{ __html: generateQuestionsCss(questionsTheme) }} />}
      {moreTheme && <style dangerouslySetInnerHTML={{ __html: generateMoreCss(moreTheme) }} />}
      {ctaTheme && <style dangerouslySetInnerHTML={{ __html: generateCtaCss(ctaTheme) }} />}
      {whyTheme && <style dangerouslySetInnerHTML={{ __html: generateWhyCss(whyTheme) }} />}
      <a className="skip-link" href="#main-content">
        {"Aller au contenu"}
      </a>
      <header className="refined-nav">
        <div className="nav-start">
          <details className="site-menu">
            <summary aria-label="Ouvrir le menu">
              <span className="menu-lines" aria-hidden="true">
              </span>
              <span className="menu-label">
                {"Menu"}
              </span>
            </summary>
            <nav aria-label="Menu complet">
              <p className="eyebrow">
                {"EXPLORER L’INDE"}
              </p>
              <a href="/destinations" aria-current="page">
                {"Destinations"}
              </a>
              <a href="/voyages">
                {"Nos voyages"}
              </a>
              <a href="/inspirations">
                {"Inspirations & festivals"}
              </a>
              <a href="/voyage-sur-mesure">
                {"Voyage sur mesure"}
              </a>
              <a href="/yoga-ayurveda">
                {"Yoga & Ayurveda"}
              </a>
              <p className="eyebrow">
                {"LA MAISON INDEORA"}
              </p>
              <a href="/a-propos">
                {"Notre équipe"}
              </a>
              <a href="/esprit-indeora">
                {"L’esprit Indeora"}
              </a>
              <a href="/experiences">
                {"Expériences en Inde"}
              </a>
              <a href="/conseils-pratiques">
                {"Guide pratique"}
              </a>
              <a href="/faq">
                {"Questions fréquentes"}
              </a>
              <a href="/creer-mon-voyage">
                {"Parlons de votre voyage"}
              </a>
            </nav>
          </details>
          <nav className="desktop-nav" aria-label="Navigation principale">
            <a href="/destinations" aria-current="page">
              {"Destinations"}
            </a>
            <a href="/voyages">
              {"Nos voyages"}
            </a>
            <a href="/inspirations">
              {"Inspirations"}
            </a>
          </nav>
        </div>
        <a className="brand" href="/" aria-label="Indeora Voyages, accueil">
          <img
            src="/indeora-logo-lossless.webp"
            alt="Indeora Voyages · Voyage autrement"
            width="6276"
            height="2779"
            decoding="async"
          />
        </a>
        <div className="nav-end">
          <nav className="desktop-nav nav-secondary" aria-label="Préparer et découvrir Indeora">
            <a href="/conseils-pratiques">
              {"Guide pratique"}
            </a>
            <a href="/a-propos">
              {"Notre équipe"}
            </a>
          </nav>
          <a className="button gold" href="/creer-mon-voyage">
            <span className="nav-cta-full">
              {"Parlons de votre voyage"}
            </span>
            <span className="nav-cta-short">
              {"Parlons-en"}
            </span>
          </a>
        </div>
      </header>
      <main id="main-content">
        <section className="state-guide-cover" aria-label="Brahma Sarovar, à Kurukshetra">
          <img
            src={heroImage}
            width="1600"
            height="901"
            alt="Brahma Sarovar, à Kurukshetra · Haryana"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            srcSet={heroImage === "/state-hero-haryana-1600.webp" ? "/state-hero-haryana-800.webp 800w, /state-hero-haryana-1600.webp 1600w" : `${heroImage} 1600w`}
            sizes="100vw"
          />
          <div className="state-guide-cover-caption">
            <p className="eyebrow">
              {heroEyebrow}
            </p>
            <p>
              {heroCaption}
            </p>
            <details className="state-guide-photo-credit">
              <summary>
                {heroCreditLabel}
              </summary>
              <p>
                <a
                  href="https://commons.wikimedia.org/wiki/File:Brahma_Sarovar,_Kurukshetra_2.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {"Brahma Sarovar, Kurukshetra 2.jpg"}
                </a>
                {" · आशीष_भटनागर · "}
                <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noopener noreferrer">
                  {"CC BY-SA 3.0"}
                </a>
                {" · Image redimensionnée."}
              </p>
            </details>
          </div>
        </section>
        <section className="state-guide-opening">
          <div className="state-guide-lead">
            <a className="text-link" href="/destinations">
              {breadcrumb}
            </a>
            <p className="eyebrow">
              {eyebrow}
            </p>
            <h1>
              {title}
            </h1>
            <p className="state-guide-tagline">
              {tagline}
            </p>
            <p>
              {description}
            </p>
            <a className="text-link" href="#decouvrir">
              {exploreLink}
            </a>
          </div>
          <figure className="state-guide-locator">
            {guideData?.mapImage ? (
              <img src={guideData.mapImage} alt={`${title} map`} style={{ width: '100%', height: 'auto', marginBottom: '1rem' }} />
            ) : (
              <svg
              viewBox="0 0 800 860"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Haryana sur la carte de l’Inde"
            >
              <path
                className=""
                d="M318.4,635.3L317.2,637.3L313.9,637.3L312.9,636.0L310.7,640.5L307.4,641.8L307.1,643.8L304.9,644.2L304.4,642.3L300.8,642.8L300.9,641.2L297.7,641.3L298.5,645.1L294.8,646.8L293.5,645.9L293.6,647.3L291.9,649.5L287.9,647.8L285.4,647.5L282.0,648.6L278.9,650.2L278.2,655.7L273.9,659.7L271.2,658.7L269.6,656.2L270.1,653.6L271.5,653.7L272.5,651.5L275.2,650.7L276.3,648.4L278.1,642.8L274.7,642.0L272.7,640.6L273.0,636.8L273.6,634.7L271.8,634.5L268.7,635.2L268.9,633.6L266.9,631.4L266.8,627.6L264.0,627.3L263.3,625.1L259.5,626.2L258.8,628.7L254.9,630.0L250.9,632.2L251.3,630.3L250.4,628.1L247.8,628.3L244.3,627.4L243.8,629.0L241.6,630.7L239.5,628.5L241.0,625.7L238.4,623.2L238.8,621.5L237.5,619.6L240.1,618.8L240.7,622.4L244.2,623.7L247.7,623.2L249.6,626.4L250.4,625.3L249.4,623.6L249.4,619.5L252.1,619.9L251.5,616.4L249.8,615.2L248.7,616.8L243.3,615.2L242.8,618.1L240.1,617.9L237.2,614.9L237.6,611.3L235.3,610.2L234.4,608.3L234.6,606.3L236.1,603.4L236.8,598.8L234.2,598.3L235.2,595.5L239.6,597.6L242.7,597.1L243.8,594.4L243.0,592.1L243.6,590.4L241.5,589.5L240.8,586.7L240.7,581.5L242.0,580.8L240.6,576.2L241.7,574.3L246.0,572.9L252.3,573.9L255.8,575.0L259.3,575.3L261.3,574.5L266.0,576.1L268.2,575.7L270.0,572.7L270.1,571.8L273.8,570.1L277.2,570.9L278.4,569.8L281.8,571.8L286.1,568.8L285.7,567.2L288.7,565.7L291.8,566.6L293.2,566.1L293.3,558.7L294.2,557.3L298.0,556.9L298.7,555.9L301.0,555.5L304.3,554.0L307.0,553.1L309.0,553.9L310.8,555.5L313.3,552.6L313.7,550.8L312.9,548.1L313.3,546.7L316.5,545.5L319.4,546.7L319.7,549.1L325.7,552.0L325.5,550.4L326.4,548.1L324.8,547.0L320.7,546.6L324.1,544.2L325.9,542.0L328.8,543.8L332.3,545.0L333.0,544.2L333.1,541.8L334.6,540.3L335.9,541.0L340.2,540.0L340.6,537.6L342.6,537.7L343.4,535.3L336.5,532.5L333.9,529.4L333.3,526.9L335.4,525.7L337.4,526.9L338.0,525.3L340.0,523.7L342.4,524.9L350.8,524.6L353.2,523.2L355.4,521.1L359.5,519.7L360.8,518.2L364.0,518.6L366.0,520.2L367.7,518.8L368.4,515.5L367.5,515.2L369.2,510.4L368.7,509.0L371.7,506.3L374.6,510.5L374.1,512.8L378.6,511.1L379.4,508.3L381.5,510.1L383.3,510.6L385.9,509.5L384.5,508.1L385.1,505.8L384.0,504.2L387.3,499.6L388.9,500.4L393.9,497.3L391.6,494.7L392.4,493.5L395.0,495.1L395.5,493.1L398.6,491.5L399.9,491.4L402.2,496.3L401.9,494.2L403.0,493.5L405.4,498.8L408.9,498.7L410.2,500.3L413.4,499.2L415.7,499.5L418.4,496.0L418.2,495.3L420.4,492.7L422.2,493.4L423.0,491.8L424.8,490.9L426.3,492.1L422.5,496.9L421.2,499.5L419.8,500.7L416.5,505.6L411.5,510.3L411.1,511.9L399.9,517.9L394.1,523.7L392.3,527.1L387.9,531.5L384.5,532.8L383.8,533.7L376.9,537.1L373.0,539.5L367.7,544.5L366.0,547.7L366.0,549.2L368.7,549.8L367.6,554.8L367.5,557.5L365.6,557.9L359.0,561.7L356.4,562.3L353.2,563.9L349.3,563.0L345.4,563.1L342.4,564.8L341.1,566.6L339.5,572.7L336.3,575.9L336.2,578.4L334.5,579.4L331.9,579.6L330.6,575.5L328.3,575.0L324.9,575.8L322.0,577.2L319.6,579.2L318.0,581.5L316.9,585.7L315.0,588.4L313.0,597.8L314.6,604.8L316.7,608.8L316.1,614.9L315.1,618.1L315.5,622.9L318.1,629.6L317.6,632.9L318.4,635.3ZM364.5,552.8L366.4,553.9L366.5,553.2L364.5,552.8Z"
              >
              </path>
              <path
                className=""
                d="M653.1,270.2L654.4,272.5L653.3,272.9L647.8,277.5L643.3,282.1L643.9,284.2L640.0,286.8L635.3,287.6L633.5,287.1L624.5,288.3L621.3,286.0L616.2,285.2L615.7,285.8L613.5,287.1L610.7,287.1L604.7,288.9L602.7,288.8L602.5,285.8L600.8,284.3L600.6,281.8L601.7,278.8L601.3,275.6L600.3,273.3L598.6,274.0L591.7,273.5L589.5,270.8L589.4,269.5L591.0,267.7L591.1,265.2L595.8,264.9L597.1,267.2L599.7,266.0L601.4,266.3L603.8,264.2L606.2,263.6L607.4,265.7L611.2,264.8L613.5,264.7L616.1,262.6L617.6,260.6L615.9,258.3L616.5,256.7L619.2,254.8L621.5,254.7L624.6,252.1L629.4,251.1L628.4,248.8L630.7,246.9L632.2,243.4L635.8,242.2L638.9,242.9L644.3,241.6L647.1,241.5L647.9,238.1L651.8,235.2L652.5,233.0L655.0,230.2L656.6,230.0L658.4,228.1L661.4,228.1L661.9,226.7L664.3,225.5L667.0,228.1L669.0,229.2L678.1,231.2L678.5,232.7L682.9,233.1L684.9,228.5L686.1,228.4L688.9,226.2L693.2,223.9L695.0,224.1L698.1,222.1L700.2,224.6L701.8,228.0L705.4,227.4L704.3,229.6L701.2,230.5L699.6,232.7L702.0,235.6L704.3,233.2L706.5,233.1L708.5,234.9L708.9,237.1L710.6,239.4L710.0,241.4L707.3,242.2L707.8,243.5L703.8,246.7L704.9,247.5L703.5,250.0L708.2,249.3L709.9,248.1L711.9,248.0L714.7,250.5L717.5,250.1L719.9,251.9L722.1,250.6L724.1,252.4L725.3,252.4L728.9,254.3L727.9,256.0L727.9,258.5L729.3,259.9L729.0,262.4L726.1,262.6L723.8,264.8L720.8,266.5L717.7,270.1L716.7,269.6L718.4,272.8L717.7,274.2L719.1,275.6L722.2,280.5L723.9,282.3L721.5,283.6L719.6,282.0L716.6,281.1L717.2,279.2L715.1,277.0L710.5,276.5L708.2,278.2L703.4,278.4L698.1,280.2L696.5,281.3L694.7,284.7L691.2,285.6L689.9,288.7L688.4,288.5L686.6,290.9L683.9,290.8L682.3,293.9L679.3,295.1L677.6,294.3L676.9,290.0L677.5,288.0L676.7,285.1L678.2,285.2L680.9,283.1L681.0,283.5L682.8,282.6L683.6,279.7L684.8,279.1L687.2,280.0L689.8,279.1L692.6,279.0L695.0,277.9L696.4,276.4L694.6,274.6L693.2,274.7L693.0,271.8L690.7,269.8L690.6,266.9L695.3,261.1L691.6,260.7L686.5,261.2L684.3,263.1L681.1,264.2L679.4,263.4L675.3,264.8L668.5,267.1L659.1,271.6L656.7,271.1L653.7,269.6L653.1,270.2Z"
              >
              </path>
              <path
                className=""
                d="M680.9,283.1L678.2,285.2L676.7,285.1L674.4,287.0L671.6,288.3L670.2,287.3L668.8,288.4L667.0,291.3L665.7,292.5L662.1,293.1L657.7,296.1L657.6,298.1L655.5,300.0L654.8,297.4L652.4,300.2L651.9,302.9L650.5,303.7L648.0,307.5L646.9,312.8L647.5,314.2L645.1,316.1L642.7,315.9L642.6,312.8L640.3,314.5L640.9,315.8L637.0,319.0L636.3,320.5L634.2,321.6L631.9,323.9L634.9,326.7L635.3,330.0L633.1,331.8L632.3,334.8L629.9,338.7L630.0,340.2L628.2,343.3L626.6,342.9L626.1,345.5L626.1,349.1L625.2,349.8L624.2,353.3L621.5,353.8L619.2,353.1L618.3,350.7L616.6,354.8L615.0,355.4L614.7,357.3L613.2,357.6L612.8,359.4L610.5,360.0L610.1,357.5L607.1,357.6L605.3,356.6L606.2,354.7L605.1,350.8L606.1,346.4L607.1,344.8L605.6,340.6L607.2,340.2L609.3,341.9L612.4,341.1L610.2,337.2L611.5,335.2L613.0,335.4L614.9,335.0L615.9,333.4L617.8,332.6L619.0,330.6L615.7,326.7L613.7,325.9L615.9,323.1L614.0,323.7L612.1,322.0L610.6,319.3L605.4,319.4L603.6,320.5L603.6,316.8L604.8,314.4L603.9,312.8L606.6,310.3L604.2,310.0L603.2,310.8L596.8,310.9L595.8,308.9L593.4,311.1L593.3,312.9L589.9,311.1L586.7,316.2L584.0,316.1L581.3,319.2L579.5,315.9L576.2,316.6L576.6,315.0L574.8,313.3L569.2,313.2L567.2,314.1L562.4,312.2L556.5,313.5L554.9,313.1L553.4,314.2L549.6,319.1L552.5,322.2L549.1,323.7L548.9,325.6L548.4,325.9L549.2,322.0L547.9,319.0L548.2,315.1L549.3,313.4L544.8,306.3L546.8,302.8L548.2,302.0L548.0,301.2L548.9,296.0L548.4,293.9L548.6,292.9L553.2,293.0L556.7,291.9L557.5,289.7L560.1,289.6L562.0,288.5L565.1,290.8L569.2,292.0L577.3,291.7L578.4,290.6L581.7,290.9L584.1,291.7L585.8,290.1L587.9,291.4L591.0,290.6L592.9,290.9L597.4,288.1L599.6,289.7L601.4,290.0L602.7,288.8L604.7,288.9L610.7,287.1L613.5,287.1L615.7,285.8L616.2,285.2L621.3,286.0L624.5,288.3L633.5,287.1L635.3,287.6L640.0,286.8L643.9,284.2L643.3,282.1L647.8,277.5L653.3,272.9L654.4,272.5L653.1,270.2L653.7,269.6L656.7,271.1L659.1,271.6L668.5,267.1L675.3,264.8L679.4,263.4L681.1,264.2L684.3,263.1L686.5,261.2L691.6,260.7L695.3,261.1L690.6,266.9L690.7,269.8L693.0,271.8L693.2,274.7L694.6,274.6L696.4,276.4L695.0,277.9L692.6,279.0L689.8,279.1L687.2,280.0L684.8,279.1L683.6,279.7L682.8,282.6L681.0,283.5L680.9,283.1Z"
              >
              </path>
              <path
                className=""
                d="M418.0,295.6L415.9,294.2L414.2,291.1L409.5,288.9L409.2,284.9L407.1,283.8L407.8,281.5L404.7,277.3L404.0,274.9L408.4,274.6L410.3,272.6L414.2,274.3L414.7,275.7L422.9,277.2L424.5,280.2L423.4,284.7L426.2,285.9L427.8,285.5L431.1,287.0L432.7,289.3L436.6,289.4L436.3,291.3L438.1,292.4L440.0,292.7L445.1,290.2L447.4,289.8L449.5,291.0L449.3,294.5L452.6,297.2L455.0,295.1L456.7,294.7L460.6,296.0L464.2,296.2L469.0,298.0L469.7,299.1L473.4,300.9L476.3,300.5L481.0,297.4L482.2,300.3L483.9,301.5L488.8,301.4L491.1,300.5L494.1,302.1L495.8,302.1L500.4,300.7L504.8,301.8L506.4,300.2L506.6,297.8L509.8,300.1L510.7,303.4L507.5,305.5L505.8,307.4L503.4,308.3L500.4,311.0L500.3,312.2L499.7,313.7L499.8,314.8L501.4,315.5L503.2,319.1L505.2,319.8L504.5,322.5L505.6,325.4L503.0,324.0L500.8,325.1L498.4,327.2L498.8,329.1L500.3,330.3L499.6,331.7L498.3,331.1L497.1,331.3L496.6,329.9L493.2,329.4L491.5,332.9L487.8,332.2L487.1,335.7L484.2,336.5L483.5,337.5L483.8,341.1L482.6,341.9L481.2,347.7L478.9,347.6L477.9,349.8L474.1,347.9L471.7,349.2L470.7,348.2L468.0,350.7L466.9,354.3L464.4,352.4L462.6,351.9L463.2,349.4L459.2,348.3L459.1,345.8L457.3,343.7L454.4,344.8L453.6,344.1L449.7,342.7L448.0,346.8L448.2,348.6L445.0,350.2L441.0,349.6L440.0,350.7L438.9,350.4L434.1,354.4L432.7,353.2L429.7,354.3L429.3,351.9L427.3,350.2L422.0,353.6L419.9,356.5L419.0,355.2L416.2,353.8L415.8,351.3L414.2,350.3L410.2,350.1L408.2,347.3L406.5,349.7L404.9,350.2L401.2,350.9L396.1,350.3L396.6,349.7L396.7,347.3L395.7,344.9L393.5,343.7L392.4,337.8L392.4,333.2L396.9,330.0L399.6,329.2L401.8,327.3L402.7,327.6L404.3,326.7L406.3,323.5L409.9,321.5L409.8,319.9L411.4,319.0L412.9,320.6L415.7,320.6L416.1,318.7L421.4,320.3L422.4,319.0L423.0,317.4L416.5,313.1L415.1,313.4L409.3,309.4L410.1,306.3L412.2,305.1L411.8,302.2L405.8,300.4L406.0,298.9L409.2,297.7L410.7,295.6L414.7,296.4L418.0,295.6Z"
              >
              </path>
              <path
                className=""
                d="M360.4,466.7L358.7,465.3L357.0,466.6L356.3,469.3L356.9,470.5L359.3,471.7L359.7,473.2L361.6,473.4L361.4,477.7L360.7,480.8L362.4,480.6L363.0,482.8L364.5,482.9L363.9,488.7L364.9,490.8L365.9,496.1L364.2,496.5L363.8,499.5L362.2,500.8L357.6,502.8L357.9,505.2L354.5,509.1L354.0,510.8L351.8,511.0L348.7,513.8L348.6,516.0L347.5,518.7L347.6,520.6L345.6,522.8L345.5,524.7L342.4,524.9L340.0,523.7L338.0,525.3L336.4,525.3L335.3,518.8L335.5,515.7L332.8,516.4L332.5,514.7L330.1,515.6L330.0,512.0L328.9,508.6L327.3,506.4L322.9,503.6L320.9,504.1L318.6,501.3L318.6,500.1L320.4,498.0L318.5,495.5L319.9,492.2L320.0,490.2L321.4,489.1L323.6,485.2L325.9,483.7L326.7,485.9L330.0,486.5L332.5,484.5L333.5,480.5L329.2,478.0L328.1,475.7L325.5,474.3L325.1,472.7L323.2,472.5L324.7,469.6L325.1,465.4L324.1,464.3L322.4,464.5L321.5,461.6L327.0,459.4L326.2,457.8L326.8,452.8L324.5,452.9L325.9,450.5L325.1,443.7L323.1,443.8L322.5,439.5L323.1,437.4L326.7,436.1L329.7,429.7L329.2,424.8L330.1,422.2L331.6,422.2L332.3,420.3L332.0,418.7L333.8,413.1L336.1,414.5L337.1,409.7L338.8,408.4L338.7,404.7L340.6,403.2L342.0,404.1L343.9,402.3L347.4,403.3L350.9,402.0L351.6,400.0L353.5,398.6L355.1,396.1L354.6,393.3L356.7,392.9L358.8,390.4L358.6,387.9L363.0,387.3L364.8,381.8L362.5,379.6L359.7,379.2L358.0,376.1L355.7,376.6L354.2,375.7L350.7,376.7L350.7,372.7L352.7,371.2L350.7,368.2L350.5,367.0L352.0,366.0L353.4,368.2L355.4,369.0L358.1,367.4L360.2,367.6L362.0,368.8L365.0,367.8L366.3,368.6L371.9,369.6L375.3,368.2L376.6,366.1L379.5,365.0L382.7,367.4L386.2,367.4L389.0,366.0L391.9,361.3L394.4,361.8L396.4,364.5L397.7,367.6L400.9,368.7L402.6,374.1L406.5,375.2L408.4,373.5L408.4,376.9L407.1,380.0L409.8,381.3L408.9,385.5L409.5,387.0L412.3,390.5L417.0,390.5L417.5,391.9L415.8,393.9L415.0,395.9L413.7,398.0L411.7,399.5L410.0,399.4L408.2,401.1L408.3,402.3L409.1,403.8L408.2,406.3L404.7,407.1L403.3,408.4L399.1,410.7L396.9,414.8L396.9,416.9L398.2,420.5L395.1,423.9L395.7,425.3L393.2,425.9L392.1,429.0L393.6,431.5L393.4,433.1L390.4,432.2L388.6,438.4L385.9,439.1L383.2,437.4L375.4,438.0L375.3,439.7L373.5,443.4L371.7,444.4L371.0,446.5L368.1,445.3L368.5,449.8L369.0,451.6L368.0,453.4L370.5,456.7L369.6,459.1L370.1,462.7L369.3,464.2L369.6,466.5L377.2,468.3L376.7,472.4L374.3,473.8L372.8,471.2L370.7,470.3L368.3,472.3L366.4,468.6L364.4,468.4L361.7,466.5L360.4,466.7Z"
              >
              </path>
              <path
                className=""
                d="M166.4,586.7L162.4,585.1L160.4,579.1L165.0,578.5L166.5,578.7L167.8,582.1L170.8,581.1L173.7,580.6L174.7,584.4L174.0,585.2L174.6,587.8L175.7,588.4L175.8,590.6L174.2,591.7L175.6,593.1L174.5,595.5L175.1,596.9L172.8,599.9L170.1,600.6L167.6,596.6L165.2,588.8L166.4,586.7Z"
              >
              </path>
              <path
                className=""
                d="M137.7,429.7L137.0,428.3L134.6,426.9L136.8,425.2L133.0,422.9L134.9,421.0L132.2,417.5L133.6,411.3L135.6,410.4L138.1,411.5L140.8,410.4L142.7,408.4L135.8,408.7L132.4,407.6L131.0,409.3L129.0,407.8L128.1,411.4L124.9,418.8L125.8,420.6L124.7,422.5L127.4,425.8L125.7,430.2L122.6,434.2L122.7,436.8L115.7,439.9L112.3,442.1L108.3,443.5L106.5,445.4L103.7,446.0L97.2,449.0L94.1,448.7L91.9,450.1L82.7,446.0L77.8,442.2L74.2,439.0L65.0,428.1L56.9,420.4L57.5,418.9L56.4,420.2L53.2,417.1L47.2,409.9L46.5,407.9L48.1,404.6L51.9,407.0L52.3,410.5L56.2,407.9L59.8,407.2L61.0,406.2L62.9,406.3L68.7,404.0L71.4,401.9L75.0,401.6L77.4,398.8L77.2,397.3L79.0,396.1L81.6,392.5L82.8,394.1L85.5,389.2L88.5,386.9L89.2,385.1L84.1,385.4L82.2,384.4L79.5,384.4L76.0,388.3L73.9,392.1L70.2,392.7L66.5,394.5L63.6,395.3L58.0,394.9L51.1,393.3L39.2,385.6L36.8,382.7L37.2,380.8L33.6,379.1L34.0,377.4L31.8,377.1L31.4,375.0L27.4,374.4L26.4,372.4L28.1,371.9L29.0,367.2L32.1,364.9L42.1,364.7L42.3,356.3L44.4,357.8L46.7,356.1L48.1,358.2L50.3,356.9L52.7,357.8L55.5,356.7L59.8,357.1L62.3,356.4L65.6,359.6L72.6,359.6L74.6,356.3L85.8,353.0L85.7,357.5L88.0,358.3L91.3,358.3L93.0,356.3L95.7,354.5L97.2,354.7L98.5,352.7L96.0,352.4L95.7,348.5L98.7,346.4L102.9,348.0L105.1,347.7L107.5,346.3L110.6,346.4L111.7,347.4L115.0,346.4L118.1,346.5L121.4,345.5L124.0,347.8L128.0,347.6L128.5,349.3L132.0,353.2L132.5,351.0L136.4,351.9L137.5,354.4L143.0,354.6L144.0,351.5L146.1,351.1L145.8,353.7L147.6,354.8L145.6,359.0L147.0,360.7L149.1,362.0L149.8,364.0L151.6,362.6L153.7,362.9L154.0,366.0L153.1,366.5L152.8,368.8L155.4,371.7L156.6,374.2L157.7,373.0L159.7,373.9L159.0,378.3L162.1,378.2L163.9,378.9L165.4,381.3L167.0,380.1L167.6,381.2L171.3,383.1L171.0,385.4L173.9,385.2L177.4,392.7L179.1,392.4L179.2,394.8L177.7,397.0L177.1,399.5L174.3,399.3L171.6,402.5L169.4,401.7L170.9,405.1L173.2,404.5L172.6,407.7L169.7,406.7L169.3,408.2L170.9,410.5L171.0,413.5L170.3,415.6L171.5,417.3L163.6,420.1L163.8,422.2L165.1,423.4L163.5,425.3L164.0,428.5L167.6,428.4L171.9,427.2L174.6,427.4L175.7,429.0L173.0,430.0L169.1,430.4L167.0,431.7L166.6,434.2L163.7,435.0L163.6,437.5L160.0,438.0L163.2,441.2L163.4,441.8L164.4,442.0L165.3,443.7L166.6,446.2L166.0,449.2L165.0,449.0L164.1,451.9L161.9,453.3L159.7,453.3L158.8,451.7L155.4,449.3L153.8,451.8L155.3,452.8L155.2,455.1L153.7,458.0L154.0,462.7L151.2,462.5L150.0,464.8L149.1,464.9L147.2,462.8L148.0,460.5L145.0,459.5L142.4,460.3L143.1,462.6L141.0,462.1L138.6,464.6L137.8,461.7L138.7,459.2L139.9,458.4L141.3,456.0L141.7,453.0L140.5,448.5L137.3,440.7L138.0,440.4L134.9,439.4L135.3,436.5L134.3,433.8L135.7,433.0L136.6,430.0L137.7,429.7ZM128.6,421.3L127.4,420.1L127.0,416.9L129.0,415.2L130.5,417.9L128.6,421.3Z"
              >
              </path>
              <path
                className="selected-state"
                d="M245.2,237.8L242.9,237.7L238.6,239.2L239.3,241.9L238.9,242.6L237.3,243.6L236.3,245.7L237.2,246.9L240.2,245.9L242.3,246.8L244.2,249.5L246.1,247.4L248.3,246.5L252.1,250.4L252.0,254.7L251.4,257.8L253.0,260.3L252.7,261.9L250.1,263.8L248.3,263.9L246.8,265.2L241.1,264.7L239.5,269.0L237.4,266.9L238.6,264.1L238.3,260.2L239.3,256.4L236.5,254.3L235.1,256.2L232.5,257.7L232.0,259.7L228.9,260.7L229.0,259.1L223.5,255.4L224.6,256.8L223.6,259.6L222.2,258.3L219.8,260.0L220.0,262.5L221.4,264.3L220.2,265.2L217.8,264.1L215.3,263.8L214.4,261.9L215.3,261.8L216.2,258.5L216.0,256.8L217.3,254.3L213.4,249.9L208.1,246.5L206.9,244.4L205.5,244.1L204.5,238.3L203.4,235.9L204.7,234.7L202.6,232.5L201.4,232.4L201.7,227.2L200.3,226.6L194.0,228.1L193.2,226.6L191.1,226.7L190.5,224.6L188.4,223.5L186.9,224.6L182.5,224.5L182.0,222.1L182.9,220.2L181.8,219.3L182.8,214.4L179.5,214.6L179.6,212.8L181.5,211.4L180.6,209.5L183.5,210.3L184.9,208.7L187.5,208.2L190.2,209.3L191.9,211.4L194.8,212.4L196.6,212.0L197.8,214.5L196.0,216.7L199.3,219.4L200.3,215.9L203.1,213.0L205.9,214.8L209.3,212.8L210.7,212.6L214.7,215.0L217.2,214.6L218.4,212.9L221.1,212.2L220.1,209.9L222.1,205.7L225.8,204.2L227.2,205.4L229.8,205.4L231.4,204.1L229.5,201.7L233.1,199.5L234.0,196.9L237.9,196.9L237.6,196.4L238.2,192.1L235.9,190.3L236.3,186.3L234.7,184.5L236.9,185.3L238.0,184.6L240.6,188.5L244.0,190.2L244.1,192.4L242.9,193.4L245.0,195.3L249.8,196.9L252.6,196.5L253.9,198.1L254.0,200.0L250.9,203.8L245.4,209.6L244.2,213.1L242.9,214.4L243.6,216.1L242.5,217.6L243.2,221.4L243.1,224.9L243.7,226.3L243.4,229.7L244.0,233.1L245.6,236.1L245.2,237.8Z"
              >
              </path>
              <path
                className=""
                d="M271.5,174.6L269.9,176.0L266.5,177.2L263.2,177.5L260.7,179.2L259.9,181.2L259.4,185.8L256.9,188.1L259.6,193.4L259.6,194.9L253.8,197.6L253.9,198.1L252.6,196.5L249.8,196.9L245.0,195.3L242.9,193.4L244.1,192.4L244.0,190.2L240.6,188.5L238.0,184.6L236.9,185.3L234.7,184.5L231.0,182.0L231.5,176.6L230.1,174.9L227.9,175.0L226.4,173.5L225.4,171.3L222.9,174.0L220.8,174.1L218.9,169.0L216.4,165.6L215.1,161.7L215.1,159.7L213.8,157.3L207.7,154.0L206.4,153.9L207.9,152.4L207.3,149.5L210.5,148.5L213.0,145.7L214.4,145.7L212.1,142.7L214.0,139.5L214.2,136.6L211.2,133.0L212.4,131.8L214.9,133.3L218.1,131.1L218.7,129.8L221.3,129.4L223.0,127.3L225.8,125.2L229.7,124.5L231.5,125.8L234.0,125.3L234.5,123.5L235.6,125.8L237.3,126.8L238.4,129.3L240.2,130.3L243.6,130.6L248.1,134.8L249.7,133.1L251.2,133.7L254.5,131.5L257.8,130.8L259.5,132.4L262.4,137.1L262.0,138.1L264.4,139.9L266.4,139.6L267.4,138.3L269.3,138.7L273.3,136.3L273.7,139.9L271.5,141.1L273.6,142.3L274.9,144.2L276.8,145.2L275.5,147.0L275.6,148.7L278.6,150.4L278.2,152.0L282.8,156.2L280.9,161.9L282.3,164.5L284.3,166.2L281.6,168.0L283.1,170.5L282.0,172.5L283.0,174.1L285.2,174.6L287.6,177.5L288.2,179.1L285.3,179.4L283.4,176.8L280.1,176.9L278.6,176.1L275.6,176.8L272.9,174.6L271.5,174.6Z"
              >
              </path>
              <path
                className=""
                d="M495.3,357.4L495.2,359.7L490.6,364.5L488.1,363.1L485.6,363.3L487.1,366.6L485.6,367.7L483.1,367.8L482.1,368.9L478.0,367.1L475.2,368.3L475.8,370.1L475.2,371.8L473.1,371.8L467.7,373.5L464.8,376.2L463.4,379.3L460.2,377.8L459.8,375.5L458.0,375.3L456.9,377.0L453.2,377.4L452.6,378.8L453.2,380.9L451.7,383.0L453.2,385.7L457.1,386.2L461.8,390.1L468.0,390.2L466.5,391.9L466.0,395.4L471.4,398.9L471.8,401.0L474.4,401.0L475.2,403.3L474.3,404.9L476.3,405.6L476.0,407.5L473.5,410.4L469.3,408.2L467.9,407.0L466.3,407.8L464.6,406.9L462.8,404.3L458.9,403.3L457.6,401.5L455.1,403.4L456.4,404.9L456.7,407.3L455.4,409.6L456.8,411.1L456.2,413.0L453.5,416.4L450.8,416.4L450.0,414.1L448.4,414.5L441.5,411.7L438.6,413.9L437.7,415.7L436.3,414.1L432.7,412.8L433.9,409.3L433.7,403.2L431.0,404.4L427.4,404.2L426.0,405.1L420.8,404.9L418.3,406.8L415.0,407.1L412.7,406.2L410.7,403.6L408.3,402.3L408.2,401.1L410.0,399.4L411.7,399.5L413.7,398.0L415.0,395.9L415.8,393.9L417.5,391.9L417.0,390.5L412.3,390.5L409.5,387.0L408.9,385.5L409.8,381.3L407.1,380.0L408.4,376.9L408.4,373.5L406.5,375.2L402.6,374.1L400.9,368.7L397.7,367.6L396.4,364.5L394.4,361.8L391.9,361.3L393.8,357.1L393.1,355.8L393.6,351.1L396.1,350.3L401.2,350.9L404.9,350.2L406.5,349.7L408.2,347.3L410.2,350.1L414.2,350.3L415.8,351.3L416.2,353.8L419.0,355.2L419.9,356.5L422.0,353.6L427.3,350.2L429.3,351.9L429.7,354.3L432.7,353.2L434.1,354.4L438.9,350.4L440.0,350.7L441.0,349.6L445.0,350.2L448.2,348.6L448.0,346.8L449.7,342.7L453.6,344.1L454.4,344.8L457.3,343.7L459.1,345.8L459.2,348.3L463.2,349.4L462.6,351.9L464.4,352.4L466.9,354.3L468.0,350.7L470.7,348.2L471.7,349.2L474.1,347.9L477.9,349.8L478.9,347.6L481.2,347.7L482.6,341.9L483.8,341.1L483.5,337.5L484.2,336.5L487.1,335.7L487.8,332.2L491.5,332.9L493.2,329.4L496.6,329.9L497.1,331.3L498.7,331.5L498.7,334.3L499.1,335.7L502.9,338.7L503.0,340.0L501.4,341.8L500.1,344.6L501.8,345.2L501.4,349.3L499.0,348.8L499.2,354.1L497.0,357.2L495.3,357.4Z"
              >
              </path>
              <path
                className=""
                d="M246.9,561.4L250.0,562.4L251.8,562.0L254.3,563.1L252.0,566.2L252.3,573.9L246.0,572.9L241.7,574.3L240.6,576.2L242.0,580.8L240.7,581.5L240.8,586.7L241.5,589.5L243.6,590.4L243.0,592.1L243.8,594.4L242.7,597.1L239.6,597.6L235.2,595.5L234.2,598.3L236.8,598.8L236.1,603.4L234.6,606.3L234.4,608.3L235.3,610.2L237.6,611.3L237.2,614.9L240.1,617.9L242.8,618.1L243.3,615.2L248.7,616.8L249.8,615.2L251.5,616.4L252.1,619.9L249.4,619.5L249.4,623.6L250.4,625.3L249.6,626.4L247.7,623.2L244.2,623.7L240.7,622.4L240.1,618.8L237.5,619.6L238.8,621.5L238.4,623.2L241.0,625.7L239.5,628.5L241.6,630.7L243.8,629.0L244.3,627.4L247.8,628.3L250.4,628.1L251.3,630.3L250.9,632.2L254.9,630.0L258.8,628.7L259.5,626.2L263.3,625.1L264.0,627.3L266.8,627.6L266.9,631.4L268.9,633.6L268.7,635.2L271.8,634.5L273.6,634.7L273.0,636.8L272.7,640.6L274.7,642.0L278.1,642.8L276.3,648.4L275.2,650.7L272.5,651.5L271.5,653.7L270.1,653.6L269.6,656.2L267.2,655.7L265.4,653.8L263.5,654.3L262.3,652.8L259.9,653.5L259.0,656.5L257.7,658.5L254.4,658.6L254.1,662.6L255.2,663.3L254.8,666.5L253.2,668.4L251.3,669.7L252.1,670.9L254.7,670.6L257.9,672.0L258.6,673.1L257.0,675.1L256.2,677.2L251.9,677.5L250.3,682.0L247.0,681.0L242.7,681.9L240.3,680.8L237.8,681.3L236.0,685.0L236.3,686.5L234.2,685.9L229.4,685.8L228.3,683.7L226.0,684.5L225.9,682.3L223.6,682.5L221.0,679.6L218.7,679.7L218.7,676.5L216.1,677.8L212.9,677.2L211.1,674.5L207.3,672.1L205.8,671.9L203.6,668.5L202.0,668.5L202.1,666.3L200.8,665.3L202.0,663.0L198.7,662.4L194.7,658.3L191.6,656.8L188.8,656.3L187.7,654.0L185.2,641.8L184.1,633.5L182.0,625.9L180.4,624.3L179.3,619.1L178.6,618.2L177.5,613.1L176.5,610.8L174.5,607.7L174.3,605.3L170.8,603.6L170.1,600.6L172.8,599.9L175.1,596.9L174.5,595.5L175.6,593.1L174.2,591.7L175.8,590.6L175.7,588.4L174.6,587.8L174.0,585.2L174.7,584.4L173.7,580.6L170.8,581.1L170.9,579.3L173.0,577.7L173.7,578.6L176.3,578.1L177.3,574.5L179.1,571.0L176.9,569.9L179.5,568.2L179.5,565.5L177.0,565.2L175.6,563.5L176.0,560.2L175.6,557.6L181.1,555.5L181.7,557.6L183.1,556.8L184.7,553.4L188.4,551.9L190.1,551.9L189.7,549.6L194.1,547.2L196.4,550.1L198.4,549.6L198.7,547.1L200.2,547.1L203.2,546.3L204.7,546.8L208.0,546.5L208.2,543.0L207.0,541.5L207.7,538.9L206.5,538.1L205.8,536.0L207.2,533.6L211.5,536.3L213.5,535.6L214.4,537.6L221.5,536.5L225.2,537.8L224.9,534.7L223.9,533.8L224.0,530.5L227.8,528.8L228.6,526.2L231.8,527.3L232.4,528.3L233.1,525.7L235.0,524.5L233.8,522.6L234.6,523.2L238.1,522.2L237.7,519.8L238.9,518.9L238.1,516.9L238.8,515.1L241.6,516.1L245.9,510.4L246.4,509.0L247.6,508.5L249.9,509.8L249.8,512.1L251.2,513.2L253.2,512.4L254.4,512.8L253.5,514.9L254.4,517.6L253.1,518.5L255.8,520.8L254.1,522.4L252.9,525.7L250.9,527.9L250.7,530.8L256.5,532.7L252.3,534.8L251.6,536.8L249.1,540.2L248.7,541.9L251.1,543.1L251.9,544.9L251.2,547.2L251.0,549.0L251.4,551.5L250.2,553.3L250.9,556.0L250.0,558.5L245.8,559.7L246.9,561.4Z"
              >
              </path>
              <path
                className=""
                d="M226.0,684.5L225.1,686.4L221.6,688.3L227.1,691.9L229.1,692.7L228.5,695.0L226.6,696.8L231.1,696.9L233.0,695.8L232.7,697.7L234.1,699.9L231.8,703.6L235.9,705.4L237.8,707.7L236.1,712.5L235.6,717.0L236.0,719.2L237.6,721.4L239.6,722.3L241.2,721.2L242.2,719.8L244.3,718.7L246.9,722.0L246.3,727.3L245.1,731.2L245.9,733.2L244.0,738.1L246.5,739.1L247.6,738.3L249.7,740.3L246.8,746.2L246.4,750.0L243.6,753.7L244.6,755.9L246.1,757.1L244.8,760.0L244.1,760.7L246.5,765.0L246.3,766.8L242.4,772.4L239.0,769.0L232.8,760.8L232.4,759.8L229.1,756.5L227.5,750.8L224.4,743.9L223.7,741.4L222.7,733.5L220.0,723.3L221.1,723.0L219.9,723.2L218.4,718.1L213.8,707.4L211.8,698.8L208.7,690.9L206.8,689.6L205.3,683.8L204.8,683.6L201.3,679.7L200.6,679.6L198.0,675.8L196.8,675.8L188.8,656.3L191.6,656.8L194.7,658.3L198.7,662.4L202.0,663.0L200.8,665.3L202.1,666.3L202.0,668.5L203.6,668.5L205.8,671.9L207.3,672.1L211.1,674.5L212.9,677.2L216.1,677.8L218.7,676.5L218.7,679.7L221.0,679.6L223.6,682.5L225.9,682.3L226.0,684.5ZM205.3,683.2L205.0,682.8L204.9,683.3L205.3,683.2Z"
              >
              </path>
              <path
                className=""
                d="M206.6,431.9L201.2,432.1L197.1,431.3L194.6,430.0L193.3,427.3L188.7,425.5L186.6,426.0L182.0,424.7L180.1,423.1L180.6,418.3L178.9,417.0L178.4,415.2L174.8,417.7L171.5,417.3L170.3,415.6L171.0,413.5L170.9,410.5L169.3,408.2L169.7,406.7L172.6,407.7L173.2,404.5L170.9,405.1L169.4,401.7L171.6,402.5L174.3,399.3L177.1,399.5L177.7,397.0L179.2,394.8L179.1,392.4L177.4,392.7L175.7,388.4L177.3,387.1L180.2,387.8L185.6,384.3L180.7,381.6L181.7,379.1L186.5,375.9L188.3,375.6L190.1,372.7L190.6,370.1L189.7,367.3L191.4,363.0L189.1,359.5L189.8,358.5L188.8,357.7L186.1,357.7L186.8,355.2L188.5,353.0L187.6,351.8L184.7,351.4L186.9,348.8L186.5,346.8L187.3,344.9L189.3,347.5L191.8,346.0L191.5,344.1L188.7,343.2L187.8,340.6L189.7,339.8L191.0,341.7L192.9,342.0L194.8,341.2L194.7,338.9L196.6,337.0L200.4,337.5L200.1,339.2L196.4,344.5L202.9,346.3L205.2,345.7L206.6,346.3L210.8,344.2L211.8,346.7L214.1,349.9L213.6,352.5L210.9,352.2L209.5,353.7L211.5,357.6L210.0,360.3L212.1,362.5L208.9,364.9L204.5,363.3L203.1,366.1L205.5,367.7L206.0,369.3L208.6,370.6L211.1,367.5L214.5,366.7L217.0,362.3L219.1,361.7L218.8,359.0L223.7,357.6L228.1,358.7L229.7,358.6L231.5,357.0L232.2,359.0L235.2,361.0L237.1,360.6L238.1,358.5L236.7,356.9L236.0,354.7L236.3,352.7L235.6,350.1L236.7,349.7L239.5,352.0L241.7,349.5L240.8,345.6L238.7,344.3L236.5,344.7L235.3,343.0L238.8,341.4L236.7,339.0L237.0,336.9L240.0,336.0L242.1,336.6L244.2,335.1L246.5,335.0L247.5,335.9L249.4,334.9L249.9,332.2L248.8,327.3L247.5,326.8L245.6,328.1L245.4,329.7L242.0,329.2L238.7,330.6L236.6,329.4L234.3,329.7L232.1,328.9L230.2,327.4L228.4,324.3L228.1,320.6L229.1,316.2L231.4,314.4L233.2,314.6L234.9,313.5L237.6,309.6L240.0,308.6L242.9,306.4L246.5,305.1L249.0,302.5L250.5,301.5L252.9,301.3L257.9,298.0L259.8,297.7L261.7,294.9L264.0,293.9L266.1,294.4L266.7,291.3L272.6,289.4L273.5,290.8L277.1,292.1L282.7,292.0L284.9,293.9L288.2,294.5L287.8,296.9L291.2,300.5L291.3,303.2L287.9,306.9L288.3,309.8L286.8,311.3L286.5,313.2L285.3,314.3L282.3,319.3L283.5,321.9L281.2,322.3L279.8,323.5L274.8,323.1L274.1,324.2L274.0,325.6L273.5,326.5L272.5,326.2L272.2,326.7L272.3,329.5L273.4,332.6L274.7,334.8L272.1,335.8L272.3,337.7L268.1,341.2L270.6,346.8L270.4,352.3L272.9,354.3L271.9,355.5L273.3,357.2L276.1,353.8L278.1,354.8L280.9,358.1L283.4,359.3L287.3,354.9L287.8,353.2L287.6,352.5L286.0,352.1L286.9,349.8L285.2,347.3L282.0,348.4L282.7,345.7L282.5,341.7L280.2,340.7L279.2,339.1L279.4,336.1L276.3,330.8L279.8,328.0L282.6,328.8L281.6,326.1L285.2,324.6L286.6,325.2L285.1,328.0L287.1,329.0L284.9,333.1L285.1,333.9L286.3,332.6L289.5,332.2L291.1,335.1L293.9,335.0L295.8,334.1L295.0,333.2L294.3,330.9L294.7,329.6L296.5,329.4L298.5,331.4L297.4,333.6L297.7,335.2L299.8,335.9L301.7,333.5L304.2,334.9L306.0,334.4L308.2,335.4L308.5,333.0L312.8,329.1L314.5,328.9L317.3,327.7L319.6,327.9L319.5,330.6L321.7,331.7L322.3,333.5L320.5,334.8L318.3,337.4L320.2,337.6L321.6,336.2L323.5,338.6L324.0,336.9L326.2,335.6L329.2,336.3L329.4,334.9L332.3,333.1L333.1,336.3L331.9,337.1L332.6,339.9L334.7,338.9L336.8,339.2L338.9,340.5L339.8,340.3L342.3,336.6L342.7,333.7L345.4,334.6L348.0,334.1L349.0,333.1L351.0,333.8L352.0,336.4L355.0,337.9L357.4,338.3L358.6,342.0L365.2,343.4L367.1,348.2L370.0,348.6L370.0,347.0L376.1,345.9L377.0,347.4L378.6,347.3L379.1,349.0L377.9,351.1L377.1,354.1L378.5,354.4L377.9,359.7L375.9,360.7L379.5,365.0L376.6,366.1L375.3,368.2L371.9,369.6L366.3,368.6L365.0,367.8L362.0,368.8L360.2,367.6L358.1,367.4L355.4,369.0L353.4,368.2L352.0,366.0L350.5,367.0L350.7,368.2L352.7,371.2L350.7,372.7L350.7,376.7L354.2,375.7L355.7,376.6L358.0,376.1L359.7,379.2L362.5,379.6L364.8,381.8L363.0,387.3L358.6,387.9L358.8,390.4L356.7,392.9L354.6,393.3L355.1,396.1L353.5,398.6L351.6,400.0L350.9,402.0L347.4,403.3L343.9,402.3L342.0,404.1L340.6,403.2L338.7,404.7L338.8,408.4L337.1,409.7L336.1,414.5L333.8,413.1L332.0,418.7L332.3,420.3L331.6,422.2L330.1,422.2L329.2,424.8L329.7,429.7L327.9,433.3L326.9,433.7L324.7,431.7L322.1,430.5L321.0,428.4L318.4,425.9L314.9,426.1L313.6,427.6L310.0,428.4L305.7,426.3L300.9,427.9L300.2,426.5L299.9,424.5L297.4,424.5L293.6,423.3L293.4,425.1L289.8,426.3L287.4,425.9L286.0,426.7L285.6,429.0L278.0,429.3L276.3,428.3L274.4,429.1L274.1,427.2L272.2,426.7L269.4,427.7L268.2,429.0L264.7,431.0L261.2,432.0L259.2,431.4L253.5,431.7L251.7,432.3L250.9,427.6L253.8,428.3L253.0,423.7L251.5,422.0L246.7,422.3L245.0,424.1L241.5,423.5L240.2,424.4L240.0,424.0L237.7,426.5L236.5,426.0L234.8,427.5L234.8,429.9L230.9,433.4L231.9,434.7L230.9,437.2L227.8,437.0L227.5,438.2L225.2,440.0L220.0,439.9L219.8,435.4L218.3,432.3L206.6,431.9Z"
              >
              </path>
              <path
                className=""
                d="M307.4,478.9L305.9,478.2L299.3,481.0L296.8,479.0L294.1,478.6L292.6,482.1L290.3,480.2L286.5,479.7L287.0,476.9L284.6,476.1L284.2,474.2L277.8,472.7L274.4,472.8L273.2,471.1L271.4,470.3L272.7,473.7L272.2,475.4L270.6,476.0L271.4,478.2L271.4,481.5L269.1,482.9L268.2,487.8L265.0,487.0L262.7,485.1L260.7,486.1L260.6,489.3L259.1,492.1L260.2,496.4L262.8,498.1L260.2,499.1L258.9,502.2L257.5,502.7L257.7,505.5L254.3,505.7L254.0,508.4L252.6,510.3L253.2,512.4L251.2,513.2L249.8,512.1L249.9,509.8L247.6,508.5L246.4,509.0L245.9,510.4L241.6,516.1L238.8,515.1L238.1,516.9L238.9,518.9L237.7,519.8L238.1,522.2L234.6,523.2L233.8,522.6L235.0,524.5L233.1,525.7L232.4,528.3L231.8,527.3L228.6,526.2L227.8,528.8L224.0,530.5L223.9,533.8L224.9,534.7L225.2,537.8L221.5,536.5L214.4,537.6L213.5,535.6L211.5,536.3L207.2,533.6L205.8,536.0L206.5,538.1L207.7,538.9L207.0,541.5L208.2,543.0L208.0,546.5L204.7,546.8L203.2,546.3L200.2,547.1L198.7,547.1L198.4,549.6L196.4,550.1L194.1,547.2L189.7,549.6L190.1,551.9L188.4,551.9L184.7,553.4L183.1,556.8L181.7,557.6L181.1,555.5L175.6,557.6L176.0,560.2L175.6,563.5L177.0,565.2L179.5,565.5L179.5,568.2L176.9,569.9L179.1,571.0L177.3,574.5L176.3,578.1L173.7,578.6L173.0,577.7L170.9,579.3L170.8,581.1L167.8,582.1L166.5,578.7L165.0,578.5L160.4,579.1L158.1,574.3L156.3,573.6L153.9,564.9L152.8,562.5L152.3,558.2L152.4,556.0L151.3,553.0L151.6,551.1L150.6,548.8L151.1,546.4L150.9,543.0L149.4,539.1L149.9,537.6L148.4,536.0L148.3,530.8L145.1,520.5L143.3,516.8L143.3,513.7L144.7,513.1L141.9,510.8L141.5,508.0L142.4,505.9L140.6,501.8L140.8,499.2L139.3,496.5L140.1,492.7L138.9,490.6L138.8,487.1L139.2,486.1L137.2,480.0L137.2,477.2L135.7,472.3L135.9,469.7L137.6,468.7L137.0,466.1L141.0,462.1L143.1,462.6L143.2,464.7L147.3,465.8L149.1,464.9L150.0,464.8L151.2,462.5L154.0,462.7L153.7,458.0L155.2,455.1L155.3,452.8L153.8,451.8L155.4,449.3L158.8,451.7L159.7,453.3L161.9,453.3L164.1,451.9L165.0,449.0L166.0,449.2L166.6,446.2L165.3,443.7L164.4,442.0L163.4,441.8L163.2,441.2L160.0,438.0L163.6,437.5L163.7,435.0L166.6,434.2L167.0,431.7L169.1,430.4L173.0,430.0L175.7,429.0L174.6,427.4L171.9,427.2L167.6,428.4L164.0,428.5L163.5,425.3L165.1,423.4L163.8,422.2L163.6,420.1L171.5,417.3L174.8,417.7L178.4,415.2L178.9,417.0L180.6,418.3L180.1,423.1L182.0,424.7L186.6,426.0L188.7,425.5L193.3,427.3L194.6,430.0L197.1,431.3L201.2,432.1L206.6,431.9L218.3,432.3L219.8,435.4L220.0,439.9L225.2,440.0L227.5,438.2L227.8,437.0L230.9,437.2L231.9,434.7L230.9,433.4L234.8,429.9L234.8,427.5L236.5,426.0L237.7,426.5L240.0,424.0L240.2,424.4L241.5,423.5L245.0,424.1L246.7,422.3L251.5,422.0L253.0,423.7L253.8,428.3L250.9,427.6L251.7,432.3L253.5,431.7L259.2,431.4L261.2,432.0L264.7,431.0L268.2,429.0L269.4,427.7L272.2,426.7L274.1,427.2L274.4,429.1L276.3,428.3L278.0,429.3L285.6,429.0L286.0,426.7L287.4,425.9L289.8,426.3L293.4,425.1L293.6,423.3L297.4,424.5L299.9,424.5L300.2,426.5L300.9,427.9L305.7,426.3L310.0,428.4L313.6,427.6L314.9,426.1L318.4,425.9L321.0,428.4L322.1,430.5L324.7,431.7L326.9,433.7L327.9,433.3L326.7,436.1L323.1,437.4L322.5,439.5L323.1,443.8L325.1,443.7L325.9,450.5L324.5,452.9L326.8,452.8L326.2,457.8L327.0,459.4L321.5,461.6L322.4,464.5L324.1,464.3L325.1,465.4L324.7,469.6L323.2,472.5L325.1,472.7L325.5,474.3L328.1,475.7L329.2,478.0L333.5,480.5L332.5,484.5L330.0,486.5L326.7,485.9L325.9,483.7L323.6,485.2L321.4,489.1L320.0,490.2L319.9,492.2L318.5,495.5L320.4,498.0L318.6,500.1L318.6,501.3L314.8,502.3L312.5,500.0L309.9,498.5L311.1,497.5L310.5,493.1L308.6,491.3L310.3,489.9L311.5,483.6L310.7,481.8L308.8,480.7L307.4,478.9Z"
              >
              </path>
              <path
                className=""
                d="M663.7,335.0L665.7,335.0L665.8,337.0L664.5,340.9L663.2,342.2L663.1,344.3L661.1,345.5L660.8,347.3L657.0,351.2L657.8,352.6L655.0,358.0L653.7,363.1L652.1,365.9L651.8,368.0L648.4,365.9L645.4,365.2L643.4,365.9L641.8,363.8L639.0,363.7L636.1,365.5L634.0,362.1L633.1,361.7L630.1,363.5L629.0,362.8L623.4,361.0L624.6,357.9L624.2,353.3L625.2,349.8L626.1,349.1L626.1,345.5L626.6,342.9L628.2,343.3L630.0,340.2L629.9,338.7L632.3,334.8L633.1,331.8L635.3,330.0L636.0,331.7L638.5,332.8L640.0,329.9L643.3,326.0L642.4,324.0L648.2,323.2L650.6,324.4L652.6,323.7L653.0,325.1L655.7,324.9L658.0,324.1L659.7,322.3L661.2,322.9L661.3,324.9L664.2,326.4L661.8,332.4L663.7,335.0Z"
              >
              </path>
              <path
                className=""
                d="M604.8,334.8L602.0,333.2L600.4,333.1L593.9,333.5L591.4,334.8L590.5,333.5L587.8,334.5L585.1,333.4L584.5,331.9L582.1,332.9L577.9,332.8L572.5,333.9L570.7,333.2L568.6,333.9L564.3,333.6L562.7,334.3L560.0,333.0L554.7,332.2L551.4,330.2L548.0,330.3L547.6,327.9L548.9,325.6L549.1,323.7L552.5,322.2L549.6,319.1L553.4,314.2L554.9,313.1L556.5,313.5L562.4,312.2L567.2,314.1L569.2,313.2L574.8,313.3L576.6,315.0L576.2,316.6L579.5,315.9L581.3,319.2L584.0,316.1L586.7,316.2L589.9,311.1L593.3,312.9L593.4,311.1L595.8,308.9L596.8,310.9L603.2,310.8L604.2,310.0L606.6,310.3L603.9,312.8L604.8,314.4L603.6,316.8L603.6,320.5L605.4,319.4L610.6,319.3L612.1,322.0L614.0,323.7L615.9,323.1L613.7,325.9L615.7,326.7L619.0,330.6L617.8,332.6L615.9,333.4L614.9,335.0L613.0,335.4L611.5,335.2L610.2,337.2L604.8,334.8Z"
              >
              </path>
              <path
                className=""
                d="M626.9,389.8L627.5,391.9L626.3,395.6L626.2,397.6L627.4,400.8L627.2,403.7L628.5,405.0L628.8,408.8L627.9,411.3L625.2,410.8L624.0,414.6L622.5,415.6L616.9,412.1L616.5,415.0L614.4,415.7L614.5,412.8L612.2,396.7L610.8,393.2L608.9,391.7L609.4,388.5L608.3,383.8L609.7,383.1L608.7,381.6L606.5,373.3L606.2,368.9L607.8,366.2L607.5,362.6L607.9,359.2L607.1,357.6L610.1,357.5L610.5,360.0L612.8,359.4L613.2,357.6L614.7,357.3L615.0,355.4L616.6,354.8L618.3,350.7L619.2,353.1L621.5,353.8L624.2,353.3L624.6,357.9L623.4,361.0L629.0,362.8L633.5,365.9L634.2,373.1L634.2,376.3L633.4,377.1L633.7,379.9L632.6,381.4L633.4,384.3L632.5,388.1L631.2,389.9L628.7,388.5L626.9,389.8Z"
              >
              </path>
              <path
                className=""
                d="M672.3,314.8L673.0,318.7L670.5,320.6L667.4,325.2L664.2,326.4L661.3,324.9L661.2,322.9L659.7,322.3L658.0,324.1L655.7,324.9L653.0,325.1L652.6,323.7L650.6,324.4L648.2,323.2L642.4,324.0L643.3,326.0L640.0,329.9L638.5,332.8L636.0,331.7L635.3,330.0L634.9,326.7L631.9,323.9L634.2,321.6L636.3,320.5L637.0,319.0L640.9,315.8L640.3,314.5L642.6,312.8L642.7,315.9L645.1,316.1L647.5,314.2L646.9,312.8L648.0,307.5L650.5,303.7L651.9,302.9L652.4,300.2L654.8,297.4L655.5,300.0L657.6,298.1L657.7,296.1L662.1,293.1L665.7,292.5L667.0,291.3L668.8,288.4L670.2,287.3L671.6,288.3L674.4,287.0L676.7,285.1L677.5,288.0L676.9,290.0L677.6,294.3L673.5,300.3L674.9,302.9L674.8,309.2L676.5,310.1L675.0,312.3L672.3,314.8Z"
              >
              </path>
              <path
                className=""
                d="M448.4,414.5L450.0,414.1L450.8,416.4L453.5,416.4L456.2,413.0L456.8,411.1L455.4,409.6L456.7,407.3L456.4,404.9L455.1,403.4L457.6,401.5L458.9,403.3L462.8,404.3L464.6,406.9L466.3,407.8L467.9,407.0L469.3,408.2L473.5,410.4L476.1,413.5L479.2,413.8L480.7,415.0L480.0,418.3L482.4,419.5L482.6,418.0L485.8,416.9L486.0,419.8L486.8,421.1L490.6,422.0L491.6,426.0L489.8,427.8L485.3,428.1L483.6,428.8L478.8,432.7L476.6,436.4L476.5,439.6L479.4,445.6L479.2,447.4L476.8,447.6L475.3,448.9L476.7,447.8L480.5,448.0L481.4,449.4L474.9,454.1L473.7,456.0L474.6,459.3L468.8,463.3L464.9,468.5L461.5,470.6L448.3,474.6L440.5,478.7L436.1,481.8L433.9,484.2L431.6,485.8L427.5,489.9L426.4,492.0L424.8,490.9L423.0,491.8L422.2,493.4L420.4,492.7L418.2,495.3L418.4,496.0L415.7,499.5L413.4,499.2L410.2,500.3L408.9,498.7L405.4,498.8L403.0,493.5L401.9,494.2L402.2,496.3L399.9,491.4L398.6,491.5L395.5,493.1L395.0,495.1L392.4,493.5L391.6,494.7L393.9,497.3L388.9,500.4L387.3,499.6L384.0,504.2L385.1,505.8L384.5,508.1L385.9,509.5L383.3,510.6L381.5,510.1L379.4,508.3L378.6,511.1L374.1,512.8L374.6,510.5L371.7,506.3L368.7,509.0L369.2,510.4L367.5,515.2L368.4,515.5L367.7,518.8L366.0,520.2L364.0,518.6L360.8,518.2L359.5,519.7L355.4,521.1L353.2,523.2L350.8,524.6L345.5,524.7L345.6,522.8L347.6,520.6L347.5,518.7L348.6,516.0L348.7,513.8L351.8,511.0L354.0,510.8L354.5,509.1L357.9,505.2L357.6,502.8L362.2,500.8L363.8,499.5L364.2,496.5L365.9,496.1L364.9,490.8L363.9,488.7L364.5,482.9L363.0,482.8L362.4,480.6L360.7,480.8L361.4,477.7L361.6,473.4L359.7,473.2L359.3,471.7L356.9,470.5L356.3,469.3L357.0,466.6L358.7,465.3L360.4,466.7L361.7,466.5L364.4,468.4L366.4,468.6L368.3,472.3L370.7,470.3L372.8,471.2L374.3,473.8L376.7,472.4L377.2,468.3L369.6,466.5L369.3,464.2L370.1,462.7L369.6,459.1L370.5,456.7L368.0,453.4L369.0,451.6L368.5,449.8L368.1,445.3L371.0,446.5L371.7,444.4L373.5,443.4L375.3,439.7L375.4,438.0L383.2,437.4L385.9,439.1L388.6,438.4L390.4,432.2L393.4,433.1L393.6,431.5L392.1,429.0L393.2,425.9L395.7,425.3L395.1,423.9L398.2,420.5L396.9,416.9L396.9,414.8L399.1,410.7L403.3,408.4L404.7,407.1L408.2,406.3L409.1,403.8L408.3,402.3L410.7,403.6L412.7,406.2L415.0,407.1L418.3,406.8L420.8,404.9L426.0,405.1L427.4,404.2L431.0,404.4L433.7,403.2L433.9,409.3L432.7,412.8L436.3,414.1L437.7,415.7L438.6,413.9L441.5,411.7L448.4,414.5Z"
              >
              </path>
              <path
                className=""
                d="M212.1,142.7L214.4,145.7L213.0,145.7L210.5,148.5L207.3,149.5L207.9,152.4L206.4,153.9L207.7,154.0L213.8,157.3L215.1,159.7L215.1,161.7L216.4,165.6L218.9,169.0L220.8,174.1L222.9,174.0L225.4,171.3L226.4,173.5L227.9,175.0L230.1,174.9L231.5,176.6L231.0,182.0L233.6,183.6L236.3,186.3L236.1,188.4L233.0,188.2L233.7,190.0L235.9,190.3L238.2,192.1L237.6,196.4L237.9,196.9L234.0,196.9L233.1,199.5L229.5,201.7L231.4,204.1L229.8,205.4L227.2,205.4L225.8,204.2L222.1,205.7L220.1,209.9L221.1,212.2L218.4,212.9L217.2,214.6L214.7,215.0L210.7,212.6L209.3,212.8L205.9,214.8L203.1,213.0L200.3,215.9L199.3,219.4L196.0,216.7L197.8,214.5L196.6,212.0L194.8,212.4L191.9,211.4L190.2,209.3L187.5,208.2L184.9,208.7L183.5,210.3L178.8,209.4L165.5,208.7L165.7,206.7L167.4,204.9L167.0,201.0L165.1,198.6L167.2,197.0L167.1,195.4L173.2,190.0L176.8,184.8L182.3,181.0L185.0,180.1L184.6,178.7L180.3,178.6L181.3,172.5L183.6,170.1L182.7,169.0L180.1,162.8L181.4,162.3L181.7,160.2L184.0,158.0L187.3,157.0L189.9,154.9L192.3,155.1L194.9,153.9L196.2,154.2L201.1,151.2L201.1,149.0L200.2,147.0L204.3,148.0L206.3,146.2L208.5,145.8L209.5,144.2L212.1,142.7Z"
              >
              </path>
              <path
                className=""
                d="M214.4,261.9L215.3,263.8L217.8,264.1L220.2,265.2L221.4,264.3L220.0,262.5L219.8,260.0L222.2,258.3L223.6,259.6L224.6,256.8L223.5,255.4L229.0,259.1L228.9,260.7L232.0,259.7L232.5,257.7L235.1,256.2L236.5,254.3L239.3,256.4L238.3,260.2L238.6,264.1L237.4,266.9L239.5,269.0L241.1,264.7L246.8,265.2L248.5,269.1L248.2,272.3L250.5,274.1L255.5,279.7L255.8,281.6L253.2,283.1L255.9,286.8L251.8,288.6L249.6,290.4L250.9,292.7L252.6,290.7L257.3,289.3L258.3,287.8L263.7,288.9L266.7,288.7L267.6,287.3L270.5,288.1L269.3,290.4L266.7,291.3L266.1,294.4L264.0,293.9L261.7,294.9L259.8,297.7L257.9,298.0L252.9,301.3L250.5,301.5L249.0,302.5L246.5,305.1L242.9,306.4L240.0,308.6L237.6,309.6L234.9,313.5L233.2,314.6L231.4,314.4L229.1,316.2L228.1,320.6L228.4,324.3L230.2,327.4L232.1,328.9L234.3,329.7L236.6,329.4L238.7,330.6L242.0,329.2L245.4,329.7L245.6,328.1L247.5,326.8L248.8,327.3L249.9,332.2L249.4,334.9L247.5,335.9L246.5,335.0L244.2,335.1L242.1,336.6L240.0,336.0L237.0,336.9L236.7,339.0L238.8,341.4L235.3,343.0L236.5,344.7L238.7,344.3L240.8,345.6L241.7,349.5L239.5,352.0L236.7,349.7L235.6,350.1L236.3,352.7L236.0,354.7L236.7,356.9L238.1,358.5L237.1,360.6L235.2,361.0L232.2,359.0L231.5,357.0L229.7,358.6L228.1,358.7L223.7,357.6L218.8,359.0L219.1,361.7L217.0,362.3L214.5,366.7L211.1,367.5L208.6,370.6L206.0,369.3L205.5,367.7L203.1,366.1L204.5,363.3L208.9,364.9L212.1,362.5L210.0,360.3L211.5,357.6L209.5,353.7L210.9,352.2L213.6,352.5L214.1,349.9L211.8,346.7L210.8,344.2L206.6,346.3L205.2,345.7L202.9,346.3L196.4,344.5L200.1,339.2L200.4,337.5L196.6,337.0L194.7,338.9L194.8,341.2L192.9,342.0L191.0,341.7L189.7,339.8L187.8,340.6L188.7,343.2L191.5,344.1L191.8,346.0L189.3,347.5L187.3,344.9L186.5,346.8L186.9,348.8L184.7,351.4L187.6,351.8L188.5,353.0L186.8,355.2L186.1,357.7L188.8,357.7L189.8,358.5L189.1,359.5L191.4,363.0L189.7,367.3L190.6,370.1L190.1,372.7L188.3,375.6L186.5,375.9L181.7,379.1L180.7,381.6L185.6,384.3L180.2,387.8L177.3,387.1L175.7,388.4L173.9,385.2L171.0,385.4L171.3,383.1L167.6,381.2L167.0,380.1L165.4,381.3L163.9,378.9L162.1,378.2L159.0,378.3L159.7,373.9L157.7,373.0L156.6,374.2L155.4,371.7L152.8,368.8L153.1,366.5L154.0,366.0L153.7,362.9L151.6,362.6L149.8,364.0L149.1,362.0L147.0,360.7L145.6,359.0L147.6,354.8L145.8,353.7L146.1,351.1L144.0,351.5L143.0,354.6L137.5,354.4L136.4,351.9L132.5,351.0L132.0,353.2L128.5,349.3L128.0,347.6L124.0,347.8L121.4,345.5L118.1,346.5L115.0,346.4L111.7,347.4L110.6,346.4L107.5,346.3L105.1,347.7L102.9,348.0L98.7,346.4L94.5,339.6L93.3,334.1L90.0,330.8L88.0,327.7L88.2,320.4L86.6,319.4L84.7,320.2L81.3,320.5L78.5,319.5L74.4,313.6L74.0,309.8L75.4,307.9L76.2,305.5L76.4,302.3L76.2,297.7L73.4,296.4L69.3,296.9L67.0,296.4L65.3,295.0L60.3,292.7L59.6,291.1L60.3,285.7L62.1,281.2L68.7,275.5L70.4,273.1L72.6,271.4L75.2,265.1L77.4,262.6L80.9,259.7L84.2,259.0L86.1,259.7L88.3,262.1L88.4,264.5L90.2,267.2L93.8,267.6L100.9,264.3L105.2,263.3L112.0,263.2L117.0,261.2L117.1,262.2L118.3,256.8L119.9,254.6L123.2,251.9L125.0,249.8L127.2,242.6L129.7,239.6L135.9,236.8L137.6,235.4L142.7,233.3L144.1,230.0L146.0,227.9L150.8,219.1L153.5,209.4L158.3,207.5L163.3,206.3L167.2,203.0L167.4,204.9L165.7,206.7L165.5,208.7L180.6,209.5L181.5,211.4L179.6,212.8L179.5,214.6L182.8,214.4L181.8,219.3L182.9,220.2L182.0,222.1L182.5,224.5L186.9,224.6L188.4,223.5L190.5,224.6L191.1,226.7L193.2,226.6L194.0,228.1L200.3,226.6L201.7,227.2L201.4,232.4L202.6,232.5L204.7,234.7L203.4,235.9L204.5,238.3L205.5,244.1L206.9,244.4L208.1,246.5L213.4,249.9L217.3,254.3L216.0,256.8L216.2,258.5L215.3,261.8L214.4,261.9Z"
              >
              </path>
              <path
                className=""
                d="M510.7,282.6L507.7,283.1L506.3,282.5L504.9,280.3L505.1,273.6L508.7,265.5L508.9,261.5L515.2,259.5L515.9,258.6L518.9,257.4L522.2,258.0L524.3,260.2L524.1,261.8L525.3,263.7L524.5,264.8L524.4,268.6L522.3,271.3L523.0,275.2L526.1,277.7L525.7,278.9L523.3,279.6L523.0,281.2L521.3,282.4L518.3,281.1L516.8,281.4L514.2,284.1L510.7,282.6Z"
              >
              </path>
              <path
                className=""
                d="M312.2,669.4L309.2,674.3L308.6,674.7L308.2,677.1L306.8,677.0L304.5,679.1L307.4,680.0L306.3,685.8L306.4,688.4L307.5,691.0L308.6,697.4L308.4,702.4L306.0,702.1L305.4,703.8L307.6,705.1L308.4,706.5L308.9,718.6L308.6,720.6L306.4,720.9L297.3,719.7L294.4,722.0L293.4,724.4L294.0,726.7L290.9,731.1L290.9,731.8L287.5,736.1L286.3,738.5L285.6,741.8L287.6,744.7L289.6,746.2L291.8,746.6L296.1,745.9L295.3,747.6L292.9,746.8L290.1,747.2L287.6,746.9L284.9,747.3L277.9,750.6L274.2,751.0L273.2,751.6L269.5,754.7L268.1,757.0L267.9,759.1L268.7,760.5L267.3,762.3L267.4,767.0L265.4,770.1L260.2,773.5L259.1,775.8L254.1,776.4L253.3,778.0L250.7,777.5L245.6,775.3L242.4,772.4L246.3,766.8L246.5,765.0L244.1,760.7L244.8,760.0L246.1,757.1L244.6,755.9L243.6,753.7L246.4,750.0L246.8,746.2L249.7,740.3L247.6,738.3L246.5,739.1L244.0,738.1L245.9,733.2L245.1,731.2L246.3,727.3L246.9,722.0L244.3,718.7L242.2,719.8L241.2,721.2L239.6,722.3L237.6,721.4L236.0,719.2L235.6,717.0L236.1,712.5L237.8,707.7L235.9,705.4L231.8,703.6L234.1,699.9L232.7,697.7L233.0,695.8L231.1,696.9L226.6,696.8L228.5,695.0L229.1,692.7L227.1,691.9L221.6,688.3L225.1,686.4L226.0,684.5L228.3,683.7L229.4,685.8L234.2,685.9L236.3,686.5L236.0,685.0L237.8,681.3L240.3,680.8L242.7,681.9L247.0,681.0L250.3,682.0L251.9,677.5L256.2,677.2L257.0,675.1L258.6,673.1L257.9,672.0L254.7,670.6L252.1,670.9L251.3,669.7L253.2,668.4L254.8,666.5L255.2,663.3L254.1,662.6L254.4,658.6L257.7,658.5L259.0,656.5L259.9,653.5L262.3,652.8L263.5,654.3L265.4,653.8L267.2,655.7L269.6,656.2L271.2,658.7L273.9,659.7L278.2,655.7L278.9,650.2L282.0,648.6L285.4,647.5L287.9,647.8L291.9,649.5L293.6,647.3L293.5,645.9L294.8,646.8L298.5,645.1L297.7,641.3L300.9,641.2L300.8,642.8L304.4,642.3L304.9,644.2L307.1,643.8L307.4,641.8L310.7,640.5L312.9,636.0L313.9,637.3L317.2,637.3L318.4,635.3L319.8,638.4L320.3,642.8L319.2,646.3L318.0,653.7L318.1,655.7L316.0,662.2L315.3,665.3L312.2,669.4Z"
              >
              </path>
              <path
                className=""
                d="M307.4,478.9L308.8,480.7L310.7,481.8L311.5,483.6L310.3,489.9L308.6,491.3L310.5,493.1L311.1,497.5L309.9,498.5L312.5,500.0L314.8,502.3L318.6,501.3L320.9,504.1L322.9,503.6L327.3,506.4L328.9,508.6L330.0,512.0L330.1,515.6L332.5,514.7L332.8,516.4L335.5,515.7L335.3,518.8L336.4,525.3L338.0,525.3L337.4,526.9L335.4,525.7L333.3,526.9L333.9,529.4L336.5,532.5L343.4,535.3L342.6,537.7L340.6,537.6L340.2,540.0L335.9,541.0L334.6,540.3L333.1,541.8L333.0,544.2L332.3,545.0L328.8,543.8L325.9,542.0L324.1,544.2L320.7,546.6L324.8,547.0L326.4,548.1L325.5,550.4L325.7,552.0L319.7,549.1L319.4,546.7L316.5,545.5L313.3,546.7L312.9,548.1L313.7,550.8L313.3,552.6L310.8,555.5L309.0,553.9L307.0,553.1L304.3,554.0L301.0,555.5L298.7,555.9L298.0,556.9L294.2,557.3L293.3,558.7L293.2,566.1L291.8,566.6L288.7,565.7L285.7,567.2L286.1,568.8L281.8,571.8L278.4,569.8L277.2,570.9L273.8,570.1L270.1,571.8L270.0,572.7L268.2,575.7L266.0,576.1L261.3,574.5L259.3,575.3L255.8,575.0L252.3,573.9L252.0,566.2L254.3,563.1L251.8,562.0L250.0,562.4L246.9,561.4L245.8,559.7L250.0,558.5L250.9,556.0L250.2,553.3L251.4,551.5L251.0,549.0L251.2,547.2L251.9,544.9L251.1,543.1L248.7,541.9L249.1,540.2L251.6,536.8L252.3,534.8L256.5,532.7L250.7,530.8L250.9,527.9L252.9,525.7L254.1,522.4L255.8,520.8L253.1,518.5L254.4,517.6L253.5,514.9L254.4,512.8L253.2,512.4L252.6,510.3L254.0,508.4L254.3,505.7L257.7,505.5L257.5,502.7L258.9,502.2L260.2,499.1L262.8,498.1L260.2,496.4L259.1,492.1L260.6,489.3L260.7,486.1L262.7,485.1L265.0,487.0L268.2,487.8L269.1,482.9L271.4,481.5L271.4,478.2L270.6,476.0L272.2,475.4L272.7,473.7L271.4,470.3L273.2,471.1L274.4,472.8L277.8,472.7L284.2,474.2L284.6,476.1L287.0,476.9L286.5,479.7L290.3,480.2L292.6,482.1L294.1,478.6L296.8,479.0L299.3,481.0L305.9,478.2L307.4,478.9Z"
              >
              </path>
              <path
                className=""
                d="M594.2,383.1L595.6,386.2L595.3,388.4L593.3,390.3L589.8,390.9L589.0,390.0L588.2,385.2L586.9,383.2L583.7,382.8L582.1,377.4L579.9,374.5L579.7,370.7L581.4,371.0L581.9,368.4L581.3,367.1L583.2,364.1L585.0,364.0L587.3,362.4L591.1,361.3L591.7,359.2L594.1,360.3L593.9,357.6L596.6,359.2L598.2,361.2L598.6,357.2L598.1,355.2L599.3,354.1L601.7,354.2L603.3,352.9L603.7,350.3L605.1,350.8L606.2,354.7L605.3,356.6L607.1,357.6L607.9,359.2L607.5,362.6L607.8,366.2L606.2,368.9L606.4,371.1L604.2,371.6L602.9,371.0L601.4,373.3L598.5,372.1L599.4,377.5L598.6,378.9L596.8,378.4L595.3,376.6L596.1,380.4L594.2,383.1Z"
              >
              </path>
              <path
                className=""
                d="M282.3,227.1L285.0,228.7L286.3,230.9L288.9,229.6L291.7,231.0L291.4,232.2L294.2,234.2L297.8,235.2L298.1,236.7L302.0,238.0L307.7,236.9L310.9,241.2L312.7,240.5L313.6,238.2L314.9,238.5L318.7,241.5L319.5,243.6L323.0,243.8L325.3,242.0L328.0,243.3L329.2,245.2L337.3,249.5L341.1,250.7L341.6,252.5L343.7,254.9L346.2,255.5L347.5,257.8L353.8,261.2L357.2,263.7L359.1,262.0L361.7,262.0L362.9,263.5L365.0,264.1L370.8,268.3L375.9,267.2L376.9,267.7L378.1,270.7L377.6,273.3L382.3,273.0L384.8,274.3L388.5,274.2L391.0,277.3L392.2,277.3L393.8,275.2L393.5,273.5L398.7,273.8L404.0,276.4L407.8,281.5L407.1,283.8L409.2,284.9L409.5,288.9L414.2,291.1L415.9,294.2L418.0,295.6L414.7,296.4L410.7,295.6L409.2,297.7L406.0,298.9L405.8,300.4L411.8,302.2L412.2,305.1L410.1,306.3L409.3,309.4L415.1,313.4L416.5,313.1L423.0,317.4L422.4,319.0L421.4,320.3L416.1,318.7L415.7,320.6L412.9,320.6L411.4,319.0L409.8,319.9L409.9,321.5L406.3,323.5L404.3,326.7L402.7,327.6L401.8,327.3L399.6,329.2L396.9,330.0L392.4,333.2L392.4,337.8L393.5,343.7L395.7,344.9L396.7,347.3L396.6,349.7L396.1,350.3L393.6,351.1L393.1,355.8L393.8,357.1L391.9,361.3L389.0,366.0L386.2,367.4L382.7,367.4L379.5,365.0L375.9,360.7L377.9,359.7L378.5,354.4L377.1,354.1L377.9,351.1L379.1,349.0L378.6,347.3L377.0,347.4L376.1,345.9L370.0,347.0L370.0,348.6L367.1,348.2L365.2,343.4L358.6,342.0L357.4,338.3L355.0,337.9L352.0,336.4L351.0,333.8L349.0,333.1L348.0,334.1L345.4,334.6L342.7,333.7L342.3,336.6L339.8,340.3L338.9,340.5L336.8,339.2L334.7,338.9L332.6,339.9L331.9,337.1L333.1,336.3L332.3,333.1L329.4,334.9L329.2,336.3L326.2,335.6L324.0,336.9L323.5,338.6L321.6,336.2L320.2,337.6L318.3,337.4L320.5,334.8L322.3,333.5L321.7,331.7L319.5,330.6L319.6,327.9L317.3,327.7L314.5,328.9L312.8,329.1L308.5,333.0L308.2,335.4L306.0,334.4L304.2,334.9L301.7,333.5L299.8,335.9L297.7,335.2L297.4,333.6L298.5,331.4L296.5,329.4L294.7,329.6L294.3,330.9L295.0,333.2L295.8,334.1L293.9,335.0L291.1,335.1L289.5,332.2L286.3,332.6L285.1,333.9L284.9,333.1L287.1,329.0L285.1,328.0L286.6,325.2L285.2,324.6L281.6,326.1L282.6,328.8L279.8,328.0L276.3,330.8L279.4,336.1L279.2,339.1L280.2,340.7L282.5,341.7L282.7,345.7L282.0,348.4L285.2,347.3L286.9,349.8L286.0,352.1L287.6,352.5L287.8,353.2L287.3,354.9L283.4,359.3L280.9,358.1L278.1,354.8L276.1,353.8L273.3,357.2L271.9,355.5L272.9,354.3L270.4,352.3L270.6,346.8L268.1,341.2L272.3,337.7L272.1,335.8L274.7,334.8L273.4,332.6L272.3,329.5L272.2,326.7L272.5,326.2L273.5,326.5L274.0,325.6L274.1,324.2L274.8,323.1L279.8,323.5L281.2,322.3L283.5,321.9L282.3,319.3L285.3,314.3L286.5,313.2L286.8,311.3L288.3,309.8L287.9,306.9L291.3,303.2L291.2,300.5L287.8,296.9L288.2,294.5L284.9,293.9L282.7,292.0L277.1,292.1L273.5,290.8L272.6,289.4L269.3,290.4L270.5,288.1L267.6,287.3L266.7,288.7L263.7,288.9L258.3,287.8L257.3,289.3L252.6,290.7L250.9,292.7L249.6,290.4L251.8,288.6L255.9,286.8L253.2,283.1L255.8,281.6L255.5,279.7L250.5,274.1L248.2,272.3L248.5,269.1L246.8,265.2L248.3,263.9L250.1,263.8L252.7,261.9L253.0,260.3L251.4,257.8L252.0,254.7L252.1,250.4L247.1,245.3L248.2,244.1L247.6,243.3L247.2,241.6L245.0,239.4L245.6,236.1L244.0,233.1L243.4,229.7L243.7,226.3L243.1,224.9L243.2,221.4L242.5,217.6L243.6,216.1L242.9,214.4L244.2,213.1L245.4,209.6L250.9,203.8L254.0,200.0L253.8,197.6L255.8,197.6L257.3,199.4L263.0,201.7L260.6,205.0L259.2,205.5L257.2,211.0L259.7,216.5L262.3,215.4L264.5,218.9L267.1,217.1L268.9,214.8L272.0,213.3L276.3,215.2L276.8,217.4L278.8,219.5L283.2,221.9L286.2,222.6L282.3,227.1Z"
              >
              </path>
              <path
                className=""
                d="M314.4,187.5L316.2,187.0L318.0,188.6L317.1,192.8L322.0,194.4L325.0,196.4L326.6,195.7L329.0,197.1L331.3,199.6L336.0,201.0L337.1,202.5L334.3,203.5L330.3,206.7L328.2,209.1L326.4,209.1L325.3,211.9L322.4,213.1L320.8,214.8L321.8,218.5L320.2,220.7L317.8,222.4L319.7,226.2L318.2,229.1L315.5,231.3L314.8,234.5L313.8,235.5L313.6,238.2L312.7,240.5L310.9,241.2L307.7,236.9L302.0,238.0L298.1,236.7L297.8,235.2L294.2,234.2L291.4,232.2L291.7,231.0L288.9,229.6L286.3,230.9L285.0,228.7L282.3,227.1L286.2,222.6L283.2,221.9L278.8,219.5L276.8,217.4L276.3,215.2L272.0,213.3L268.9,214.8L267.1,217.1L264.5,218.9L262.3,215.4L259.7,216.5L257.2,211.0L259.2,205.5L260.6,205.0L263.0,201.7L257.3,199.4L255.8,197.6L253.8,197.6L259.6,194.9L259.6,193.4L256.9,188.1L259.4,185.8L259.9,181.2L260.7,179.2L263.2,177.5L266.5,177.2L269.9,176.0L271.5,174.6L272.9,174.6L275.6,176.8L278.6,176.1L280.1,176.9L283.4,176.8L285.3,179.4L288.2,179.1L287.6,177.5L285.2,174.6L286.7,172.5L288.2,172.2L289.7,170.2L291.3,170.7L292.0,172.6L293.6,173.3L293.3,175.2L295.1,176.3L295.6,178.5L297.8,180.1L300.2,181.2L302.4,183.7L305.6,182.6L308.8,182.7L309.3,184.1L313.3,186.1L314.4,187.5Z"
              >
              </path>
              <path
                className=""
                d="M507.0,424.5L504.8,424.1L506.5,420.1L508.0,420.6L508.1,422.8L507.0,424.5ZM528.4,421.8L530.2,425.0L528.9,426.1L528.4,421.8ZM504.0,409.6L504.4,410.7L507.3,411.2L508.5,413.3L505.5,415.5L502.9,420.4L498.9,423.8L496.2,425.1L491.6,426.0L490.6,422.0L486.8,421.1L486.0,419.8L485.8,416.9L482.6,418.0L482.4,419.5L480.0,418.3L480.7,415.0L479.2,413.8L476.1,413.5L473.5,410.4L476.0,407.5L476.3,405.6L474.3,404.9L475.2,403.3L474.4,401.0L471.8,401.0L471.4,398.9L466.0,395.4L466.5,391.9L468.0,390.2L461.8,390.1L457.1,386.2L453.2,385.7L451.7,383.0L453.2,380.9L452.6,378.8L453.2,377.4L456.9,377.0L458.0,375.3L459.8,375.5L460.2,377.8L463.4,379.3L464.8,376.2L467.7,373.5L473.1,371.8L475.2,371.8L475.8,370.1L475.2,368.3L478.0,367.1L482.1,368.9L483.1,367.8L485.6,367.7L487.1,366.6L485.6,363.3L488.1,363.1L490.6,364.5L495.2,359.7L495.3,357.4L497.0,357.2L499.2,354.1L499.0,348.8L501.4,349.3L501.8,345.2L500.1,344.6L501.4,341.8L503.0,340.0L502.9,338.7L499.1,335.7L498.7,334.3L498.7,331.5L497.1,331.3L498.3,331.1L499.6,331.7L500.3,330.3L498.8,329.1L498.4,327.2L500.8,325.1L503.0,324.0L505.6,325.4L504.5,322.5L505.2,319.8L503.2,319.1L501.4,315.5L499.8,314.8L499.7,313.7L500.3,312.2L500.4,311.0L503.4,308.3L505.8,307.4L507.5,305.5L510.7,303.4L509.8,300.1L506.6,297.8L507.9,295.4L508.5,291.9L506.9,287.3L503.8,283.2L504.9,280.3L506.3,282.5L507.7,283.1L510.7,282.6L514.2,284.1L516.8,281.4L518.3,281.1L521.3,282.4L524.8,283.2L524.8,286.9L526.1,286.1L530.1,288.9L530.2,290.1L531.1,291.0L534.1,291.0L537.0,289.8L538.9,291.3L541.1,290.9L543.3,292.5L546.3,293.8L548.4,293.9L548.9,296.0L548.0,301.2L548.2,302.0L546.8,302.8L544.8,306.3L545.5,307.6L543.2,306.1L542.6,308.0L543.6,310.3L541.0,311.8L536.4,311.7L533.5,308.8L531.7,308.4L530.3,301.8L527.6,300.4L525.8,302.1L527.7,302.9L526.2,304.6L522.2,303.4L520.8,301.9L516.7,299.5L514.1,297.4L513.6,295.3L512.0,299.1L515.6,300.0L516.4,302.5L513.6,303.4L512.4,306.2L508.3,308.1L506.2,313.8L506.4,316.4L507.4,317.3L510.4,317.7L514.9,320.7L514.7,322.5L519.5,325.6L523.5,324.4L524.1,328.5L527.7,330.9L525.8,333.3L523.3,333.6L521.6,332.8L514.5,332.8L514.9,335.9L513.5,338.8L510.7,340.9L509.4,339.0L507.4,340.2L508.2,341.6L505.6,344.0L504.7,346.0L507.2,350.7L512.0,352.5L513.2,353.7L517.4,356.0L520.4,355.6L521.8,357.4L521.9,360.2L520.8,361.5L521.8,363.1L521.6,366.3L518.6,367.6L517.5,371.5L518.2,374.0L521.4,376.7L522.3,378.4L521.0,384.0L523.4,383.4L526.6,384.7L524.6,390.8L527.3,394.1L525.9,396.3L527.1,398.0L526.2,399.1L528.0,404.8L527.9,408.5L529.6,410.6L529.3,412.7L529.7,417.3L528.2,418.5L526.4,417.5L524.5,418.0L522.3,417.2L522.3,415.6L519.2,417.2L516.8,419.8L514.7,418.1L513.4,418.7L512.6,421.1L510.4,423.1L511.3,424.6L510.2,427.5L509.1,421.6L507.5,417.2L509.0,415.3L509.2,413.3L508.4,411.1L506.0,409.2L504.0,409.6ZM522.6,419.4L523.4,424.6L521.9,424.8L520.6,422.5L521.2,418.5L522.6,419.4ZM526.6,418.2L526.8,422.0L523.7,417.9L526.6,418.2Z"
              >
              </path>
              <path
                className=""
                d="M618.1,671.4L617.6,673.8L618.8,674.7L617.0,676.7L619.0,679.0L618.1,683.8L615.9,685.0L618.0,686.1L616.0,688.9L613.2,683.3L612.9,678.3L614.4,679.9L614.9,673.4L615.9,670.4L618.1,671.4ZM620.8,669.9L620.5,671.9L618.5,671.2L617.8,669.6L619.5,667.8L620.9,668.1L620.8,669.9ZM621.0,667.4L619.9,668.1L619.4,667.8L617.3,668.2L616.8,667.5L617.1,661.8L617.9,657.2L617.5,654.3L619.1,653.6L618.9,649.5L619.7,647.1L620.2,639.8L620.9,637.7L622.4,637.0L623.7,635.1L625.0,636.3L624.7,641.0L625.5,642.9L624.7,645.4L624.8,647.9L623.0,649.6L621.9,648.6L620.6,652.6L622.2,653.0L623.2,656.8L622.9,659.8L623.4,661.9L621.0,667.4ZM612.5,704.7L614.1,707.5L614.3,710.3L612.7,714.5L610.4,713.7L609.2,710.6L609.1,707.7L612.5,704.7ZM615.3,688.7L616.6,692.3L614.4,693.0L614.1,691.6L615.3,688.7ZM644.1,799.7L644.9,800.7L646.0,807.3L645.1,811.4L643.2,812.1L641.2,806.2L640.0,805.4L639.5,802.7L640.2,801.0L644.1,799.7ZM640.8,794.4L641.8,796.2L641.1,797.9L639.3,799.6L638.6,797.9L640.8,794.4ZM619.0,747.8L619.8,750.3L617.5,750.7L617.3,748.3L619.0,747.8Z"
              >
              </path>
              <path className="" d="M235.9,190.3L233.7,190.0L233.0,188.2L236.1,188.4L235.9,190.3Z">
              </path>
              <path
                className=""
                d="M143.1,462.6L142.4,460.3L145.0,459.5L148.0,460.5L147.2,462.8L149.1,464.9L147.3,465.8L143.2,464.7L143.1,462.6ZM141.3,456.0L139.9,458.4L140.1,456.2L141.3,456.0ZM94.1,448.7L96.0,448.7L95.4,449.7L94.1,448.7Z"
              >
              </path>
              <path
                className=""
                d="M245.5,240.0L247.2,241.6L247.6,243.3L248.2,244.1L247.1,245.3L248.3,246.5L246.1,247.4L244.2,249.5L242.3,246.8L240.2,245.9L237.2,246.9L236.3,245.7L237.3,243.6L238.9,242.6L239.3,241.9L238.6,239.2L242.9,237.7L245.2,237.8L245.0,239.4L245.5,240.0Z"
              >
              </path>
              <path
                className=""
                d="M201.0,93.9L201.9,96.6L203.9,97.9L208.5,99.8L212.7,104.6L216.5,104.1L217.1,105.9L220.1,109.3L222.4,110.7L222.5,113.3L223.4,115.1L228.0,116.6L234.5,123.5L234.0,125.3L231.5,125.8L229.7,124.5L225.8,125.2L223.0,127.3L221.3,129.4L218.7,129.8L218.1,131.1L214.9,133.3L212.4,131.8L211.2,133.0L214.2,136.6L214.0,139.5L212.1,142.7L209.5,144.2L208.5,145.8L206.3,146.2L204.3,148.0L200.2,147.0L194.6,144.0L190.7,144.4L189.3,142.5L188.8,143.3L184.3,143.2L183.3,140.1L183.8,135.5L180.3,136.7L178.7,135.5L177.2,136.3L172.3,133.1L169.4,132.4L167.0,130.3L163.9,129.8L160.5,127.7L159.0,127.7L159.7,124.6L157.5,121.1L158.9,115.1L157.5,113.9L158.4,111.5L157.4,109.8L158.1,107.0L156.5,104.4L155.7,100.2L155.8,98.3L153.4,94.3L154.7,89.1L158.8,88.8L162.0,83.5L167.1,82.1L169.8,79.6L169.6,76.8L171.5,75.5L174.1,77.0L177.1,76.5L179.7,75.1L182.1,77.8L181.6,81.3L179.0,81.8L177.9,83.2L175.7,83.5L181.5,84.0L185.6,86.6L190.2,86.8L192.5,87.7L195.2,87.2L197.7,87.7L200.6,90.2L199.7,92.7L201.0,93.9Z"
              >
              </path>
              <path
                className=""
                d="M201.2,94.6L201.0,93.9L199.7,92.7L200.6,90.2L197.7,87.7L195.2,87.2L192.5,87.7L190.2,86.8L185.6,86.6L181.5,84.0L175.7,83.5L177.9,83.2L179.0,81.8L181.6,81.3L182.1,77.8L179.7,75.1L177.1,76.5L174.1,77.0L171.5,75.5L163.1,71.6L161.5,72.4L160.8,68.7L163.0,66.0L162.8,64.4L159.2,63.1L153.8,63.4L147.3,59.3L147.7,56.1L146.1,55.1L142.3,56.0L141.6,55.1L136.6,56.3L132.8,54.2L134.3,51.3L132.7,50.1L134.3,45.2L138.7,43.9L141.2,41.9L141.1,40.5L143.8,40.1L146.7,36.2L147.0,34.2L151.5,33.6L154.6,32.6L160.8,34.2L163.4,33.4L164.7,31.5L161.4,30.3L160.6,28.3L165.1,28.8L169.3,31.0L171.4,30.2L172.0,28.5L174.2,29.0L178.3,26.3L180.7,26.4L182.1,24.9L185.0,24.0L185.6,25.5L188.2,25.4L190.1,28.5L192.4,26.6L194.3,27.5L197.0,25.1L200.2,24.6L200.4,26.5L202.1,27.0L203.3,30.9L206.8,32.2L210.0,36.7L214.1,38.9L217.8,39.7L222.1,43.0L224.4,42.7L226.4,44.0L227.5,46.5L230.4,47.7L231.4,47.2L233.3,49.8L235.2,50.8L233.3,53.2L235.5,56.1L238.4,57.6L242.8,57.3L244.0,58.9L250.3,61.0L251.1,63.1L250.4,64.6L254.7,65.8L257.3,65.6L259.6,64.7L261.6,65.9L263.2,63.1L265.0,62.7L267.3,64.0L268.7,60.6L270.5,59.2L273.2,58.9L274.1,57.6L276.5,58.2L279.9,55.7L283.7,55.8L287.0,54.8L288.5,56.0L291.1,56.3L292.6,55.0L293.2,52.6L297.0,52.1L298.1,54.7L308.9,57.7L311.9,56.2L314.5,60.3L319.0,62.2L319.8,65.8L317.4,72.3L316.3,73.7L316.2,77.9L313.7,82.5L313.6,85.4L310.6,86.3L308.6,86.1L306.6,87.7L307.0,91.4L302.2,91.0L300.2,91.7L302.2,96.7L300.1,98.7L299.8,100.5L296.5,103.1L292.7,102.7L291.2,103.3L288.5,102.7L285.7,104.6L288.0,109.1L289.1,110.1L290.5,114.0L287.7,114.1L285.9,115.1L286.4,118.8L287.7,121.3L290.6,122.4L293.7,122.3L298.9,123.3L297.0,127.8L298.1,131.0L301.6,135.6L303.0,136.8L298.7,142.2L295.6,140.6L292.6,143.5L291.2,143.6L290.7,146.0L288.8,146.0L287.5,147.2L284.6,144.6L282.6,141.5L282.3,139.0L279.9,139.0L275.0,140.9L273.6,142.3L271.5,141.1L273.7,139.9L273.3,136.3L269.3,138.7L267.4,138.3L266.4,139.6L264.4,139.9L262.0,138.1L262.4,137.1L259.5,132.4L257.8,130.8L254.5,131.5L251.2,133.7L249.7,133.1L248.1,134.8L243.6,130.6L240.2,130.3L238.4,129.3L237.3,126.8L235.6,125.8L234.5,123.5L228.0,116.6L223.4,115.1L222.5,113.3L222.4,110.7L220.1,109.3L217.1,105.9L216.5,104.1L212.7,104.6L208.5,99.8L203.9,97.9L201.9,96.6L201.2,94.6Z"
              >
              </path>
              <path className="" d="M145.3,772.9L145.0,773.1L144.4,772.8L145.3,772.9Z">
              </path>
              <path
                className=""
                d="M304.5,679.1L306.8,677.0L308.2,677.1L307.4,680.0L304.5,679.1ZM305.4,703.8L306.0,702.1L308.4,702.4L308.4,706.5L307.6,705.1L305.4,703.8ZM205.3,683.2L204.9,683.3L205.0,682.8L205.3,683.2ZM364.5,552.8L366.5,553.2L366.4,553.9L365.7,553.4L364.8,553.3L364.5,552.8Z"
              >
              </path>
            </svg>
          )}
            <figcaption>
              {title} {"· un repère sur la carte"}
            </figcaption>
          </figure>
        </section>
        <nav className="state-guide-index state-guide-index-photo" aria-label="Dans ce guide">
          <img
            src={navImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            srcSet={navImage === "/state-hero-haryana-1600.webp" ? "/state-hero-haryana-800.webp 800w, /state-hero-haryana-1600.webp 1600w" : `${navImage} 1600w`}
            sizes="100vw"
          />
          <div className="state-guide-index-inner">
            <a href="#histoire">
              {guideData?.nav1 || "Histoire"}
            </a>
            <a href="#decouvrir">
              {guideData?.nav2 || "Lieux à découvrir"}
            </a>
            <a href="#culture">
              {guideData?.nav3 || "Arts & métiers"}
            </a>
            <a href="#saveurs">
              {guideData?.nav4 || "À table"}
            </a>
            <a href="#fetes">
              {guideData?.nav5 || "Fêtes"}
            </a>
            <a href="#preparer">
              {guideData?.nav6 || "Votre voyage"}
            </a>
          </div>
        </nav>
        <section className="state-guide-section state-guide-history" id="histoire">
          <div className="state-guide-story-heading">
            <p className="eyebrow">
              {guideData?.storyEyebrow || "COMPRENDRE LE TERRITOIRE"}
            </p>
            <h2>
              {guideData?.storyTitle || "Une histoire, plusieurs regards."}
            </h2>
          </div>
          <div className="state-guide-story-grid">
            <div className="state-guide-story-copy">
              <p>
                {guideData?.storyDesc1 || "L’Haryana permet de relier les récits de Kurukshetra, les grandes batailles de Panipat et des traces archéologiques plus anciennes. La région offre une lecture du nord de l’Inde qui complète utilement un séjour à Delhi."}
              </p>
              <p>
                {guideData?.storyDesc2 || "Un monument devient plus lisible lorsqu’on connaît son rôle et les personnes qui l’ont fréquenté. Nos visites privilégient ces explications, avec du temps pour regarder les détails et poser vos questions."}
              </p>
            </div>
            <figure className="state-guide-story-photo">
              <img
                src={guideData?.storyImage || "/state-editorial-haryana-960.webp"}
                width="1600"
                height="1000"
                alt={guideData?.storyImageCaption || "Gurugram à la nuit tombée"}
                loading="lazy"
                decoding="async"
                srcSet={`${guideData?.storyImage || "/state-editorial-haryana-480.webp"} 480w, ${guideData?.storyImage || "/state-editorial-haryana-960.webp"} 960w`}
                sizes="(max-width: 800px) 86vw, 43vw"
              />
              <figcaption>
                {guideData?.storyImageCaption || "Gurugram à la nuit tombée"}
              </figcaption>
              <details className="state-guide-photo-credit">
                <summary>
                  {"Crédit photo"}
                </summary>
                <p>
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Gurgaon-night-skyline.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {"Gurgaon-night-skyline.jpg"}
                  </a>
                  {" · Unknown23322 · "}
                  <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer">
                    {"CC BY-SA 4.0"}
                  </a>
                  {" · Image redimensionnée."}
                </p>
              </details>
            </figure>
          </div>
        </section>
        <section className="state-guide-section" id="decouvrir">
          <p className="eyebrow">
            {guideData?.placesEyebrow || "DES ÉTAPES À CHOISIR SELON VOS ENVIES"}
          </p>
          <h2>
            {guideData?.placesTitle || "Les lieux, leurs histoires et votre regard."}
          </h2>
          <div className="state-guide-stops state-guide-stops-expanded">
            {placesData && placesData.length > 0 ? (
              placesData.map((place, index) => (
                <article key={place.id || index}>
                  <span className="state-stop-number">
                    {place.place_number}
                  </span>
                  <h3>
                    {place.place_name}
                  </h3>
                  {place.description1 && (
                    <p>
                      {place.description1}
                    </p>
                  )}
                  {place.description2 && (
                    <p className="state-guide-visit-note">
                      {place.description2}
                    </p>
                  )}
                  {place.link_url && place.link_text && (
                    <a
                      className="text-link state-guide-official-link"
                      href={place.link_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {place.link_text}
                    </a>
                  )}
                </article>
              ))
            ) : (
              <>
                <article>
                  <span className="state-stop-number">
                    {"01"}
                  </span>
                  <h3>
                    {"Kurukshetra, les récits de la Bhagavad-Gita"}
                  </h3>
                  <p>
                    {"Kurukshetra est associé aux traditions du Mahabharata et de la Bhagavad-Gita. Les bassins sacrés, les lieux de culte et les espaces d’interprétation offrent plusieurs entrées vers ces récits. La découverte permet de comprendre un paysage de pèlerinage et la place qu’il occupe dans la culture de la région."}
                  </p>
                  <p className="state-guide-visit-note">
                    {"Une visite accompagnée est utile pour distinguer les récits traditionnels, les lieux actuels et leur histoire. Choisissez cette étape pour son intérêt culturel, en lui laissant un temps d’explication suffisant."}
                  </p>
                  <a
                    className="text-link state-guide-official-link"
                    href="https://www.incredibleindia.gov.in/en/haryana/kurukshetra"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {"Repères sur Incredible India"}
                  </a>
                </article>
                <article>
                  <span className="state-stop-number">
                    {"02"}
                  </span>
                  <h3>
                    {"Gurugram, un autre visage de l’Haryana"}
                  </h3>
                  <p>
                    {"Gurugram, anciennement Gurgaon, présente un paysage urbain marqué par les entreprises et les transformations contemporaines. Ses alentours conservent aussi des traces plus anciennes, notamment vers Sohna et Farrukhnagar. Cette étape offre un contraste avec les lieux de pèlerinage et les paysages ruraux de l’Haryana."}
                  </p>
                  <p className="state-guide-visit-note">
                    {"Elle convient davantage à un intérêt pour la ville contemporaine qu’à une recherche de grands monuments. Nous précisons le sujet de la visite afin qu’elle apporte quelque chose de concret au parcours."}
                  </p>
                  <a
                    className="text-link state-guide-official-link"
                    href="https://www.incredibleindia.gov.in/en/haryana/gurugram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {"Repères sur Incredible India"}
                  </a>
                </article>
                <article>
                  <span className="state-stop-number">
                    {"03"}
                  </span>
                  <h3>
                    {"Brahma Sarovar, un paysage de pèlerinage"}
                  </h3>
                  <p>
                    {"Brahma Sarovar est un grand bassin sacré de Kurukshetra, lié aux récits religieux et aux pratiques des pèlerins. Ses rives et les lieux qui l’entourent permettent d’observer les relations entre l’eau, le culte et l’espace urbain. La découverte complète une présentation de la Bhagavad-Gita et du Mahabharata."}
                  </p>
                  <p className="state-guide-visit-note">
                    {"Prenez le temps de comprendre les usages avant de photographier les pratiques. Une promenade accompagnée permet de regarder le lieu avec attention et de poser des questions sans interrompre les fidèles."}
                  </p>
                  <a
                    className="text-link state-guide-official-link"
                    href="https://www.incredibleindia.gov.in/en/haryana/kurukshetra/brahma-sarovar"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {"Repères sur Incredible India"}
                  </a>
                </article>
                <article>
                  <span className="state-stop-number">
                    {"04"}
                  </span>
                  <h3>
                    {"Le Heritage Transport Museum"}
                  </h3>
                  <p>
                    {"Le Heritage Transport Museum présente l’évolution des moyens de transport en Inde, à travers véhicules, objets et représentations. Les collections donnent un sujet de visite différent des lieux de pèlerinage et de la ville contemporaine. Elles permettent de parler des déplacements, de la technique et des changements dans la vie quotidienne."}
                  </p>
                  <p className="state-guide-visit-note">
                    {"Cette étape convient aux voyageurs curieux d’histoire matérielle. Choisissez quelques ensembles à approfondir et prévoyez le trajet depuis votre lieu de séjour, plutôt qu’une visite ajoutée à la dernière minute."}
                  </p>
                  <a
                    className="text-link state-guide-official-link"
                    href="https://www.incredibleindia.gov.in/en/haryana/gurugram/heritage-transport-museum"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {"Repères sur Incredible India"}
                  </a>
                </article>
              </>
            )}
          </div>
        </section>
        <section className="state-guide-section state-guide-theme" id="culture">
          <div>
            <p className="eyebrow">
              {themeCulture?.eyebrow || "LES GESTES ET LES RÉCITS"}
            </p>
            <h2>
              {themeCulture?.title || "Arts, métiers et rencontres."}
            </h2>
          </div>
          <div>
            <p>
              {themeCulture?.desc1 || "La foire de Surajkund rassemble des expressions artisanales et textiles. Elle peut devenir une porte d’entrée vers des savoir-faire variés, à condition de distinguer les créations locales de celles présentées par les autres régions invitées."}
            </p>
            <p>
              {themeCulture?.desc2 || "Une rencontre prend une autre dimension lorsqu’une personne vous explique son geste ou sa création. Nous cherchons avec vous les expériences qui correspondent à vos centres d’intérêt, en respectant les usages et le temps des personnes qui vous accueillent."}
            </p>
            {(themeCulture?.link_text || themeCulture?.link_url) ? (
              <a className="text-link" href={themeCulture?.link_url || '#'}>
                {themeCulture?.link_text || ''}
              </a>
            ) : (
              <a className="text-link" href="/rencontres-artisans">
                {"Découvrir les rencontres d’artisans"}
              </a>
            )}
          </div>
        </section>
        <section className="state-guide-section state-guide-theme" id="saveurs">
          <div>
            <p className="eyebrow">
              {themeSaveurs?.eyebrow || "DÉCOUVRIR AUSSI PAR LE GOÛT"}
            </p>
            <h2>
              {themeSaveurs?.title || "À table, un autre récit du lieu."}
            </h2>
          </div>
          <div>
            <p>
              {themeSaveurs?.desc1 || "La cuisine rurale fait une place aux céréales et aux produits laitiers. Un repas simple, choisi selon vos préférences, permet d’aborder les habitudes familiales ; la restauration urbaine propose un éventail différent autour de Gurugram."}
            </p>
            <p>
              {themeSaveurs?.desc2 || "Nous précisons vos préférences avant de proposer une dégustation : plats végétariens, saveurs douces ou plus relevées, repas simple ou découverte commentée. Le plaisir de la table doit rester une pause agréable dans le voyage."}
            </p>
            {themeSaveurs?.link_text && themeSaveurs?.link_url && (
              <a className="text-link" href={themeSaveurs?.link_url}>
                {themeSaveurs?.link_text}
              </a>
            )}
          </div>
        </section>
        <section className="state-guide-section state-guide-theme" id="fetes">
          <div>
            <p className="eyebrow">
              {themeFetes?.eyebrow || "LES TEMPS FORTS DU CALENDRIER"}
            </p>
            <h2>
              {themeFetes?.title || "Fêtes et traditions vivantes."}
            </h2>
          </div>
          <div>
            <p>
              {themeFetes?.desc1 || "Gita Jayanti et Teej font partie des célébrations évoquées pour l’Haryana. Un événement culturel et une visite de pèlerinage impliquent des rythmes distincts : précisez ce que vous souhaitez observer avant de fixer le parcours."}
            </p>
            <p>
              {themeFetes?.desc2 || "Une célébration se prépare avec son contexte, son calendrier et ses conditions d’accueil. Nous confirmons ces éléments avant d’en faire une étape du séjour. Les pratiques religieuses, la vie des quartiers et les possibilités de photographie demandent une attention particulière."}
            </p>
            {(themeFetes?.link_text || themeFetes?.link_url) ? (
              <a className="text-link" href={themeFetes?.link_url || '#'}>
                {themeFetes?.link_text || ''}
              </a>
            ) : (
              <a className="text-link" href="/inspirations">
                {"Explorer les inspirations culturelles"}
              </a>
            )}
          </div>
        </section>
        <section className="state-guide-section" id="preparer">
          <p className="eyebrow">
            {prepData?.eyebrow || "VOTRE VOYAGE, À VOTRE RYTHME"}
          </p>
          <h2>
            {prepData?.title || "Les repères pour préparer."}
          </h2>
          <div className="state-guide-planning">
            <article>
              <h3>
                {prepData?.art1_title || "Choisir la période"}
              </h3>
              <p>
                {prepData?.art1_desc1 || "De novembre à février pour des visites de plaine ; prévoir les brumes hivernales dans les trajets."}
              </p>
              <p>
                {prepData?.art1_desc2 || "La période se précise une fois vos étapes choisies. Les festivals, la météo et les ouvertures des sites peuvent modifier le programme."}
              </p>
              <a className="text-link" href={prepData?.art1_link_url || "/quand-partir-inde"}>
                {prepData?.art1_link_text || "Comprendre les saisons"}
              </a>
            </article>
            <article>
              <h3>
                {prepData?.art2_title || "Dessiner le parcours"}
              </h3>
              <p>
                {prepData?.art2_desc1 || "Intégrer une ou deux haltes cohérentes à un voyage vers le Punjab ou l’Himachal. Éviter les détours qui ajoutent une journée de route pour une seule visite."}
              </p>
              <p>
                {prepData?.art2_desc2 || "Les visites présentées sont des pistes, pas un programme imposé. Nous vérifions les liaisons et adaptons les étapes à votre durée, à vos envies et à votre rythme."}
              </p>
              <a className="text-link" href={prepData?.art2_link_url || "/creer-mon-voyage"}>
                {prepData?.art2_link_text || "Parlons de votre voyage"}
              </a>
            </article>
          </div>
        </section>
        <section className="state-guide-section state-guide-questions">
          <p className="eyebrow">
            {questionData?.eyebrow || "POUR PRÉCISER VOS ENVIES"}
          </p>
          <h2>
            {questionData?.title || "Deux questions avant de partir."}
          </h2>
          <div className="state-guide-planning">
            <article>
              <h3>
                {questionData?.q1_title || "Quelles étapes choisir pour une première découverte ?"}
              </h3>
              <p>
                {questionData?.q1_desc || "Kurukshetra et Gurugram proposent des approches complémentaires. Le choix dépend de ce que vous souhaitez comprendre : patrimoine, vie quotidienne, paysages ou traditions. Nous commençons par vos priorités, puis vérifions les trajets avant de définir le nombre d’étapes."}
              </p>
            </article>
            <article>
              <h3>
                {questionData?.q2_title || "Faut-il suivre exactement les lieux de ce guide ?"}
              </h3>
              <p>
                {questionData?.q2_desc || "Ces lieux sont des points de départ. Vous pouvez approfondir une seule région, consacrer davantage de temps à une rencontre ou garder des journées plus libres. La durée se décide avec les distances réelles et votre rythme, pour que chaque étape trouve sa place."}
              </p>
            </article>
          </div>
        </section>
        <section className="state-guide-more">
          <p className="eyebrow">
            {moreData?.eyebrow || "POURSUIVRE LA DÉCOUVERTE"}
          </p>
          <h2>
            {moreData?.title || "D’autres visages de l’Inde."}
          </h2>
          <div>
            <a className="text-link" href={moreData?.nav1_url || "/destination-gujarat"}>
              {moreData?.nav1_text || "Gujarat"}
            </a>
            <a className="text-link" href={moreData?.nav2_url || "/destination-himachal-pradesh"}>
              {moreData?.nav2_text || "Himachal Pradesh"}
            </a>
            <a className="text-link" href={moreData?.nav3_url || "/destinations"}>
              {moreData?.nav3_text || "Revenir à la carte"}
            </a>
          </div>
          <p className="state-guide-reference">
            {moreData?.description || "Pour approfondir : informations du portail officiel Incredible India, ministère du Tourisme indien. Les descriptions de ce guide sont rédigées en français par Indeora à partir de repères factuels ; les conditions d’accès et les calendriers sont à confirmer avant le départ."}
          </p>
          <ul className="state-guide-sources">
            {(moreData?.source1_text || moreData?.source1_url) ? (
              <li>
                <a href={moreData?.source1_url || "https://www.incredibleindia.gov.in/en/haryana"} target="_blank" rel="noopener noreferrer">
                  {moreData?.source1_text || "Haryana · vue d’ensemble"}
                </a>
              </li>
            ) : (
              <li>
                <a href="https://www.incredibleindia.gov.in/en/haryana" target="_blank" rel="noopener noreferrer">
                  {"Haryana · vue d’ensemble"}
                </a>
              </li>
            )}
            {(moreData?.source2_text || moreData?.source2_url) ? (
              <li>
                <a href={moreData?.source2_url || "https://www.incredibleindia.gov.in/en/haryana/kurukshetra"} target="_blank" rel="noopener noreferrer">
                  {moreData?.source2_text || "Kurukshetra, les récits de la Bhagavad-Gita"}
                </a>
              </li>
            ) : (
              <li>
                <a href="https://www.incredibleindia.gov.in/en/haryana/kurukshetra" target="_blank" rel="noopener noreferrer">
                  {"Kurukshetra, les récits de la Bhagavad-Gita"}
                </a>
              </li>
            )}
            {(moreData?.source3_text || moreData?.source3_url) ? (
              <li>
                <a href={moreData?.source3_url || "https://www.incredibleindia.gov.in/en/haryana/gurugram"} target="_blank" rel="noopener noreferrer">
                  {moreData?.source3_text || "Gurugram, un autre visage de l’Haryana"}
                </a>
              </li>
            ) : (
              <li>
                <a href="https://www.incredibleindia.gov.in/en/haryana/gurugram" target="_blank" rel="noopener noreferrer">
                  {"Gurugram, un autre visage de l’Haryana"}
                </a>
              </li>
            )}
            {(moreData?.source4_text || moreData?.source4_url) ? (
              <li>
                <a href={moreData?.source4_url || "https://www.incredibleindia.gov.in/en/haryana/kurukshetra/brahma-sarovar"} target="_blank" rel="noopener noreferrer">
                  {moreData?.source4_text || "Brahma Sarovar, un paysage de pèlerinage"}
                </a>
              </li>
            ) : (
              <li>
                <a href="https://www.incredibleindia.gov.in/en/haryana/kurukshetra/brahma-sarovar" target="_blank" rel="noopener noreferrer">
                  {"Brahma Sarovar, un paysage de pèlerinage"}
                </a>
              </li>
            )}
            {(moreData?.source5_text || moreData?.source5_url) ? (
              <li>
                <a href={moreData?.source5_url || "https://www.incredibleindia.gov.in/en/haryana/gurugram/heritage-transport-museum"} target="_blank" rel="noopener noreferrer">
                  {moreData?.source5_text || "Le Heritage Transport Museum"}
                </a>
              </li>
            ) : (
              <li>
                <a href="https://www.incredibleindia.gov.in/en/haryana/gurugram/heritage-transport-museum" target="_blank" rel="noopener noreferrer">
                  {"Le Heritage Transport Museum"}
                </a>
              </li>
            )}
          </ul>
        </section>
        <section className="page-cta section">
          <p className="eyebrow">
            {ctaData?.eyebrow || "IMAGINONS LA SUITE ENSEMBLE"}
          </p>
          <h2>
            {ctaData?.title || "Et si l’Haryana devenait votre prochain voyage ?"}
          </h2>
          <p>
            {ctaData?.description || "Vos dates, vos envies et votre rythme. Nous construisons le voyage autour de vous."}
          </p>
          <a className="button gold" href={ctaData?.button_url || "/creer-mon-voyage"}>
            {ctaData?.button_text || "PARLONS DE VOTRE VOYAGE"}
          </a>
        </section>
        <section className="why-indeora section" aria-label="Pourquoi voyager avec Indeora">
          <div className="why-heading">
            <div>
              <p className="eyebrow">
                {whyData?.eyebrow || "L’ATTENTION INDEORA"}
              </p>
              <h2>
                {whyData?.title_start || "Pourquoi voyager "}
                <em>
                  {whyData?.title_em || "avec Indeora ?"}
                </em>
              </h2>
            </div>
            <a className="text-link" href={whyData?.link_url || "/a-propos"}>
              {whyData?.link_text || "Rencontrer notre équipe →"}
            </a>
          </div>
          <div className="why-grid">
            <article>
              {whyData?.box1_img ? (
                <img src={whyData.box1_img} alt={whyData?.box1_title || "Icon"} className="why-illustration" />
              ) : (
                <span className="why-illustration why-illustration-1" aria-hidden="true">
                </span>
              )}
              <h3>
                {whyData?.box1_title || "Experts locaux"}
              </h3>
              <p>
                {whyData?.box1_desc || "Nos spécialistes du voyage connaissent l’Inde sur le bout des doigts et conçoivent des itinéraires fondés sur des expériences authentiques."}
              </p>
            </article>
            <article>
              {whyData?.box2_img ? (
                <img src={whyData.box2_img} alt={whyData?.box2_title || "Icon"} className="why-illustration" />
              ) : (
                <span className="why-illustration why-illustration-2" aria-hidden="true">
                </span>
              )}
              <h3>
                {whyData?.box2_title || "Voyages sur mesure"}
              </h3>
              <p>
                {whyData?.box2_desc || "Chaque itinéraire est conçu autour de vos centres d’intérêt, de votre style de voyage et de votre rythme."}
              </p>
            </article>
            <article>
              {whyData?.box3_img ? (
                <img src={whyData.box3_img} alt={whyData?.box3_title || "Icon"} className="why-illustration" />
              ) : (
                <span className="why-illustration why-illustration-3" aria-hidden="true">
                </span>
              )}
              <h3>
                {whyData?.box3_title || "Guides privés"}
              </h3>
              <p>
                {whyData?.box3_desc || "Profitez de visites enrichissantes avec des guides expérimentés, anglophones et francophones."}
              </p>
            </article>
            <article>
              {whyData?.box4_img ? (
                <img src={whyData.box4_img} alt={whyData?.box4_title || "Icon"} className="why-illustration" />
              ) : (
                <span className="why-illustration why-illustration-4" aria-hidden="true">
                </span>
              )}
              <h3>
                {whyData?.box4_title || "Assistance voyage 24h/24 et 7j/7"}
              </h3>
              <p>
                {whyData?.box4_desc || "Notre équipe est disponible à tout moment durant votre voyage pour vous garantir une expérience fluide et sans souci."}
              </p>
            </article>
          </div>
        </section>
      </main>
      <footer className="refined-footer">
        <div className="footer-columns">
          <div className="footer-story">
            <span className="footer-rule">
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
            <a className="footer-brand" href="/">
              <img
                src="/indeora-logo-lossless.webp"
                alt="Indeora Voyages · Voyage autrement"
                width="6276"
                height="2779"
                decoding="async"
              />
            </a>
            <nav className="footer-social" aria-label="Réseaux sociaux">
              <a
                href="https://www.facebook.com/media/set/?vanity=indeoravoyages&set=a.2006487319457629"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indeora Voyages sur Facebook"
              >
                <img src="/brand-facebook.svg" alt="Facebook" width="24" height="24" loading="lazy" />
              </a>
              <a
                href="https://www.instagram.com/indeoravoyages/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Indeora Voyages sur Instagram"
              >
                <img src="/brand-instagram.svg" alt="Instagram" width="24" height="24" loading="lazy" />
              </a>
            </nav>
          </div>
          <nav aria-label="Voyages et destinations">
            <h3>
              {"Explorer"}
            </h3>
            <a href="/destinations">
              {"Nos destinations"}
            </a>
            <a href="/voyages">
              {"La collection"}
            </a>
            <a href="/inspirations">
              {"Inspirations & festivals"}
            </a>
            <a href="/voyage-sur-mesure">
              {"Voyage sur mesure"}
            </a>
            <a href="/yoga-ayurveda">
              {"Yoga & Ayurveda"}
            </a>
            <a href="/esprit-indeora">
              {"L’esprit Indeora"}
            </a>
          </nav>
          <nav aria-label="Agence et préparation">
            <h3>
              {"Préparer votre voyage"}
            </h3>
            <a href="/a-propos">
              {"Qui sommes-nous ?"}
            </a>
            <a href="/experiences">
              {"Notre façon de voyager"}
            </a>
            <a href="/conseils-pratiques">
              {"Conseils pratiques"}
            </a>
            <a href="/conditions-de-voyage">
              {"Conditions de voyage"}
            </a>
            <a href="/faq">
              {"Questions fréquentes"}
            </a>
            <a href="/plan-du-site">
              {"Toutes les pages"}
            </a>
          </nav>
          <div className="footer-contact">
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
            <a className="text-link" href="mailto:bonjour@indeoravoyages.com">
              {"ÉCRIRE À NOTRE ÉQUIPE"}
            </a>
            <a className="footer-email" href="mailto:bonjour@indeoravoyages.com">
              {"bonjour@indeoravoyages.com"}
            </a>
            <div className="footer-phones">
              <a href="https://wa.me/919351421959">
                {"Vishnu · Inde"}
                <br />
                <strong>
                  {"+91 93514 21959"}
                </strong>
              </a>
              <a href="https://wa.me/33754376640">
                {"Xavier · France"}
                <br />
                <strong>
                  {"+33 7 54 37 66 40"}
                </strong>
              </a>
              <a href="mailto:xavier@indeoravoyages.com">
                {"xavier@indeoravoyages.com"}
              </a>
            </div>
          </div>
        </div>
        <div className="recognition-row" aria-label="Organismes et programmes">
          <div className="recognition-logos">
            <img
              src="/logo-tids.png"
              alt="IATA TIDS"
              loading="lazy"
              width="180"
              height="180"
              decoding="async"
            />
            <img src="/logo-msme.png" alt="MSME" loading="lazy" width="180" height="180" decoding="async" />
            <img
              src="/logo-startup.png"
              alt="Startup India"
              loading="lazy"
              width="180"
              height="180"
              decoding="async"
            />
          </div>
          <a className="recognition-back-top" href="#page-top">
            {"Retour en haut"}
          </a>
        </div>
        <div className="footer-bottom">
          <div className="footer-meta">
            <p>
              {"© 2026 Indeora Voyages Private Limited · Tous droits réservés"}
            </p>
            <a href="https://www.indeoravoyages.com" target="_blank" rel="noopener">
              {"indeoravoyages.com"}
            </a>
            <span>
              {"FR · Français"}
            </span>
          </div>
          <nav className="footer-legal-nav" aria-label="Informations et liens légaux">
            <a href="/plan-du-site">
              {"Plan du site"}
            </a>
            <a href="/conditions-de-voyage">
              {"Conditions de vente"}
            </a>
            <a href="/cookies">
              {"Cookies"}
            </a>
            <a href="/mentions-legales-cgu">
              {"Mentions légales & CGU"}
            </a>
            <button type="button" className="cookie-settings-link">
              {"Préférences cookies"}
            </button>
          </nav>
        </div>
        <details className="credits">
          <summary>
            {"Crédits photographiques"}
          </summary>
          <p>
            {"Portraits, visuels yoga et carte : repris du site Indeora Voyages fourni comme référence. Visuels illustratifs pour les séjours de bien-être."}
          </p>
          <p>
            {"Photographies additionnelles recadrées : Ladakh, "}
            <a href="https://commons.wikimedia.org/wiki/File:Thiksey_Monastery,_Ladakh,_India_(2011).jpg">
              {"Siddharthguj"}
            </a>
            {", "}
            <a href="https://creativecommons.org/licenses/by/3.0/">
              {"CC BY 3.0"}
            </a>
            {" ; Varanasi, "}
            <a href="https://commons.wikimedia.org/wiki/File:Varanasi_ghats_from_opposite_bank_of_Ganges.jpg">
              {"neverbutterfly"}
            </a>
            {", "}
            <a href="https://creativecommons.org/licenses/by/2.0/">
              {"CC BY 2.0"}
            </a>
            {" ; Holi, "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Holi_festival%E2%80%94colors,_joy,_and_the_spirit_of_togetherness.jpg"
            >
              {"Imghosh anjan"}
            </a>
            {", "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">
              {"CC BY-SA 4.0"}
            </a>
            {"."}
          </p>
          <p>
            {"Visuels de référence extraits de la capture et de l’enregistrement fournis. Taj Mahal : "}
            <a href="https://commons.wikimedia.org/wiki/File:Taj_Mahal_from_Mehtab_Bagh_3.jpg">
              {"Rangan Datta Wiki"}
            </a>
            {", "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">
              {"CC BY-SA 4.0"}
            </a>
            {". Jaipur : "}
            <a href="https://commons.wikimedia.org/wiki/File:Hawa_Mahal_east_facade_(14-07-2022).jpg">
              {"Chainwit."}
            </a>
            {", CC BY-SA 4.0. Kerala : "}
            <a href="https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_River,_India.jpg">
              {"Vyacheslav Argenberg"}
            </a>
            {", "}
            <a href="https://creativecommons.org/licenses/by/4.0/">
              {"CC BY 4.0"}
            </a>
            {". Cadrages adaptés."}
          </p>
        </details>
      </footer>
      <a className="floating-contact" href="/creer-mon-voyage">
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
