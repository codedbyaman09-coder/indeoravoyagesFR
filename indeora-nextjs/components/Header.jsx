import React from 'react';
import db from '../backend/config/database.js';

async function fetchNavbarData() {
  try {
    // Direct DB query on server side avoids self-referential HTTP loop / ETIMEDOUT during SSR
    const [links] = await db.query('SELECT * FROM navbar_links WHERE status = "active" ORDER BY order_index ASC');
    const [settings] = await db.query('SELECT * FROM settings WHERE setting_key IN ("navbar_logo", "navbar_theme")');
    
    let logoUrl = '/indeora-logo.png';
    let theme = null;

    settings.forEach(s => {
      if (s.setting_key === 'navbar_logo' && s.setting_value) logoUrl = s.setting_value;
      if (s.setting_key === 'navbar_theme' && s.setting_value) theme = s.setting_value;
    });

    return {
      success: true,
      logoUrl,
      theme,
      links: links || [],
    };
  } catch (error) {
    // If DB fails, fallback to API fetch if running in browser/client
    try {
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
      const res = await fetch(`${baseUrl}/api/navbar`, { cache: 'no-store' });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      // Graceful fallback
    }
    return null;
  }
}

function generateThemeCSS(theme) {
  if (!theme) return '';
  
  let css = '';
  const { colors, typography, spacing, size, border, shadow, button, dropdown, mobile, logo } = theme;

  // Header Main
  css += `.refined-nav { `;
  if (colors?.background) css += `background: ${colors.background} !important; `;
  if (colors?.text) css += `color: ${colors.text} !important; `;
  if (colors?.border) css += `border-color: ${colors.border} !important; `;
  if (typography?.fontFamily) css += `font-family: ${typography.fontFamily} !important; `;
  if (size?.height) css += `height: ${size.height} !important; `;
  if (size?.minHeight) css += `min-height: ${size.minHeight} !important; `;
  if (spacing?.paddingTop) css += `padding-top: ${spacing.paddingTop} !important; `;
  if (spacing?.paddingBottom) css += `padding-bottom: ${spacing.paddingBottom} !important; `;
  if (spacing?.paddingLeft) css += `padding-left: ${spacing.paddingLeft} !important; `;
  if (spacing?.paddingRight) css += `padding-right: ${spacing.paddingRight} !important; `;
  
  if (border?.enabled) {
    if (border.width) css += `border-width: ${border.width} !important; `;
    if (border.style) css += `border-style: ${border.style} !important; `;
    if (border.radius) css += `border-radius: ${border.radius} !important; `;
  } else if (border?.enabled === false) {
    css += `border: none !important; `;
  }

  if (shadow?.enabled) {
    css += `box-shadow: ${shadow.size || '0px 4px'} ${shadow.blur || '10px'} ${shadow.spread || '0px'} ${colors?.shadow || 'rgba(0,0,0,0.1)'} !important; `;
  } else if (shadow?.enabled === false) {
    css += `box-shadow: none !important; `;
  }
  css += `} `;

  // Desktop Links
  css += `.desktop-nav a { `;
  if (typography?.navFontFamily) css += `font-family: ${typography.navFontFamily} !important; `;
  if (typography?.desktopFontSize) css += `font-size: ${typography.desktopFontSize} !important; `;
  if (typography?.fontWeight) css += `font-weight: ${typography.fontWeight} !important; `;
  if (typography?.letterSpacing) css += `letter-spacing: ${typography.letterSpacing} !important; `;
  if (typography?.textTransform) css += `text-transform: ${typography.textTransform} !important; `;
  if (colors?.text) css += `color: ${colors.text} !important; `;
  css += `} `;

  css += `.desktop-nav a:hover { `;
  if (colors?.hover) css += `color: ${colors.hover} !important; `;
  css += `} `;

  css += `.desktop-nav a[aria-current="page"] { `;
  if (colors?.active) css += `color: ${colors.active} !important; border-bottom-color: ${colors.active} !important; `;
  css += `} `;

  // Button
  css += `.refined-nav .button { `;
  if (button?.background) css += `background: ${button.background} !important; `;
  if (button?.text) css += `color: ${button.text} !important; `;
  if (button?.border) css += `border: ${button.border} !important; `;
  if (button?.radius) css += `border-radius: ${button.radius} !important; `;
  if (button?.padding) css += `padding: ${button.padding} !important; `;
  if (button?.fontSize) css += `font-size: ${button.fontSize} !important; `;
  if (button?.fontWeight) css += `font-weight: ${button.fontWeight} !important; `;
  if (spacing?.btnMargin) css += `margin: ${spacing.btnMargin} !important; `;
  if (size?.btnWidth) css += `width: ${size.btnWidth} !important; `;
  if (size?.btnHeight) css += `height: ${size.btnHeight} !important; `;
  css += `} `;

  css += `.refined-nav .button:hover { `;
  if (button?.hoverBg) css += `background: ${button.hoverBg} !important; `;
  if (button?.hoverText) css += `color: ${button.hoverText} !important; `;
  css += `} `;

  // Dropdown
  css += `.site-menu nav { `;
  if (dropdown?.background) css += `background: ${dropdown.background} !important; `;
  if (dropdown?.border) css += `border: ${dropdown.border} !important; `;
  if (dropdown?.radius) css += `border-radius: ${dropdown.radius} !important; `;
  if (dropdown?.shadow) css += `box-shadow: ${dropdown.shadow} !important; `;
  if (dropdown?.width) css += `width: ${dropdown.width} !important; `;
  if (dropdown?.padding) css += `padding: ${dropdown.padding} !important; `;
  css += `} `;

  css += `.site-menu nav a { `;
  if (dropdown?.text) css += `color: ${dropdown.text} !important; `;
  css += `} `;

  css += `.site-menu nav a:hover { `;
  if (dropdown?.hoverBg) css += `background: ${dropdown.hoverBg} !important; `;
  if (dropdown?.hoverText) css += `color: ${dropdown.hoverText} !important; `;
  css += `} `;

  // Logo
  css += `.refined-nav .brand img { `;
  if (logo?.width) css += `width: ${logo.width} !important; `;
  if (logo?.height) css += `height: ${logo.height} !important; `;
  if (logo?.maxWidth) css += `max-width: ${logo.maxWidth} !important; `;
  if (logo?.maxHeight) css += `max-height: ${logo.maxHeight} !important; `;
  if (logo?.objectFit) css += `object-fit: ${logo.objectFit} !important; `;
  if (logo?.visibility) css += `visibility: ${logo.visibility} !important; display: ${logo.visibility === 'hidden' ? 'none' : 'block'} !important; `;
  if (logo?.padding) css += `padding: ${logo.padding} !important; `;
  if (logo?.margin) css += `margin: ${logo.margin} !important; `;
  css += `} `;

  // Mobile
  css += `@media (max-width: 900px) { `;
  css += `.refined-nav { `;
  if (mobile?.navbarBg) css += `background: ${mobile.navbarBg} !important; `;
  if (mobile?.padding) css += `padding: ${mobile.padding} !important; `;
  css += `} `;
  css += `.site-menu nav { `;
  if (mobile?.menuBg) css += `background: ${mobile.menuBg} !important; `;
  css += `} `;
  css += `.site-menu nav a { `;
  if (mobile?.menuText) css += `color: ${mobile.menuText} !important; `;
  css += `} `;
  css += `} `;

  return css;
}

export default async function Header({ currentFile }) {
  const data = await fetchNavbarData();
  
  // Fallbacks if API fails
  const links = data?.links || [];
  
  let theme = null;
  if (data?.theme) {
    try {
      theme = JSON.parse(data.theme);
    } catch (e) {
      console.error('Error parsing theme:', e);
    }
  }

  const logoUrl = theme?.logo?.url || data?.logoUrl || '/indeora-logo.png';

  const leftLinks = links.filter(l => l.position === 'left');
  const rightMenuLinks = links.filter(l => l.position === 'right' && !l.is_button);
  const rightButtonLinks = links.filter(l => l.position === 'right' && l.is_button);
  const dropdownLinks = links.filter(l => l.position === 'dropdown');

  const categoriesMap = new Map();
  dropdownLinks.forEach(link => {
    const cat = link.category || 'Explorer';
    if (!categoriesMap.has(cat)) categoriesMap.set(cat, []);
    categoriesMap.get(cat).push(link);
  });

  const dynamicCSS = generateThemeCSS(theme);

  return (
    <>
      {dynamicCSS && <style dangerouslySetInnerHTML={{ __html: dynamicCSS }} />}
      <header className="refined-nav">
        <div className="nav-start">
          <details className="site-menu">
            <summary aria-label="Ouvrir le menu">
              <span className="menu-lines" aria-hidden="true"></span>
              <span className="menu-label">Menu</span>
            </summary>

            <nav aria-label="Menu complet">
              {Array.from(categoriesMap.entries()).map(([category, catLinks], idx) => (
                <React.Fragment key={idx}>
                  {category && <p className="eyebrow">{category}</p>}
                  {catLinks.map(link => (
                    <a
                      key={link.id}
                      href={link.url}
                      aria-current={currentFile === link.url ? "page" : undefined}
                    >
                      {link.label}
                    </a>
                  ))}
                </React.Fragment>
              ))}
            </nav>
          </details>

          <nav className="desktop-nav" aria-label="Navigation principale">
            {leftLinks.map(link => (
              <a
                key={link.id}
                href={link.url}
                aria-current={currentFile === link.url ? "page" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <a
          className="brand"
          href="/"
          aria-current={currentFile === "/" ? "page" : undefined}
          aria-label="Indeora Voyages, accueil"
        >
          <img
            src={logoUrl}
            alt="Indeora Voyages · Voyage autrement"
            width={6276}
            height={2779}
            decoding="async"
          />
        </a>

        <div className="nav-end">
          <nav
            className="desktop-nav nav-secondary"
            aria-label="Préparer et découvrir Indeora"
          >
            {rightMenuLinks.map(link => (
              <a
                key={link.id}
                href={link.url}
                aria-current={currentFile === link.url ? "page" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {rightButtonLinks.map(link => (
            <a
              key={link.id}
              className="button gold"
              href={link.url}
              aria-current={currentFile === link.url ? "page" : undefined}
            >
              <span className="nav-cta-full">{link.label}</span>
              <span className="nav-cta-short">{link.label.split(' ')[0]}</span>
            </a>
          ))}
        </div>
      </header>
    </>
  );
}
