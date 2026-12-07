'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  DEFAULT_HERO,
  DEFAULT_BANNER,
  DEFAULT_NAV,
  DEFAULT_NAV_THEME,
  DEFAULT_MAP,
  DEFAULT_NORTH_CHAPTER_STYLES,
  DEFAULT_NORTH_CARD_STYLES,
  DEFAULT_SOUTH_CHAPTER_STYLES,
  DEFAULT_SOUTH_CARD_STYLES,
  DEFAULT_HIMALAYA_CHAPTER_STYLES,
  DEFAULT_HIMALAYA_CARD_STYLES,
  DEFAULT_GANGE_CHAPTER_STYLES,
  DEFAULT_GANGE_CARD_STYLES,
  DEFAULT_CHAPTERS,
  DEFAULT_CTA_STYLES,
  DEFAULT_CTA,
  DEFAULT_WHY_STYLES,
  DEFAULT_WHY_CARD_STYLES,
  DEFAULT_WHY,
  DEFAULT_THEME
} from '../../destinations/defaults';
function ThemeControls({ title, value, onChange }) {
  const labels = {
    color: 'Text Color', backgroundColor: 'Background Color', fontSize: 'Font Size',
    fontWeight: 'Font Weight', fontFamily: 'Font Family', textAlign: 'Text Align',
    textTransform: 'Text Transform', letterSpacing: 'Letter Spacing', lineHeight: 'Line Height',
    margin: 'Margin', padding: 'Padding', border: 'Border', borderRadius: 'Border Radius',
    width: 'Width', height: 'Height', gap: 'Gap', objectFit: 'Object Fit', objectPosition: 'Object Position'
  };
  const choices = {
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-medium text-gray-700 mb-4">{title}</h5>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs text-gray-500 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm">
                <option value="">Default (existing theme)</option>
                {choices[field].map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : (
              <input type="text" value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} placeholder="Default (existing theme)" className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm" />
            )}
          </label>
        ))}
      </div>


    </div>
  );
}
function MapThemeControls({ title, value, onChange }) {
  const labels = {
    color: 'Text Color', backgroundColor: 'Background Color', fontSize: 'Font Size',
    fontStyle: 'Font Style', fontWeight: 'Font Weight', fontFamily: 'Font Family', textAlign: 'Text Align',
    textTransform: 'Text Transform', letterSpacing: 'Letter Spacing', lineHeight: 'Line Height',
    margin: 'Margin', padding: 'Padding', border: 'Border', borderRadius: 'Border Radius',
    width: 'Width', height: 'Height', gap: 'Gap', objectFit: 'Object Fit', objectPosition: 'Object Position'
  };
  const choices = {
    fontStyle: ['normal', 'italic', 'oblique'],
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-medium text-gray-700 mb-4">{title}</h5>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs text-gray-500 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm">
                <option value="">Default (existing theme)</option>
                {choices[field].map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : (
              <input type="text" value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} placeholder="Default (existing theme)" className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm" />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}
function ChapterThemeControls({ title, value, onChange }) {
  const labels = {
    textDecoration: 'Text Decoration', boxShadow: 'Box Shadow', color: 'Text Color', backgroundColor: 'Background Color', fontSize: 'Font Size',
    fontStyle: 'Font Style', fontWeight: 'Font Weight', fontFamily: 'Font Family', textAlign: 'Text Align',
    textTransform: 'Text Transform', letterSpacing: 'Letter Spacing', lineHeight: 'Line Height',
    margin: 'Margin', padding: 'Padding', border: 'Border', borderRadius: 'Border Radius',
    width: 'Width', height: 'Height', gap: 'Gap', objectFit: 'Object Fit', objectPosition: 'Object Position'
  };
  const choices = {
    fontStyle: ['normal', 'italic', 'oblique'],
    textAlign: ['left', 'center', 'right', 'justify'],
    textTransform: ['none', 'uppercase', 'lowercase', 'capitalize'],
    objectFit: ['cover', 'contain', 'fill', 'none', 'scale-down']
  };
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h5 className="font-medium text-gray-700 mb-4">{title}</h5>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.keys(value).map((field) => (
          <label key={field} className="block">
            <span className="block text-xs text-gray-500 mb-1">{labels[field] || field}</span>
            {choices[field] ? (
              <select value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm">
                <option value="">Default (existing theme)</option>
                {choices[field].map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            ) : (
              <input type="text" value={value[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} placeholder="Default (existing theme)" className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm" />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}
export default function AdminDestinationsPage() {
  const [heroData, setHeroData] = useState(DEFAULT_HERO);
  const [bannerData, setBannerData] = useState(DEFAULT_BANNER);
  const [navData, setNavData] = useState(DEFAULT_NAV);
  const [navThemeData, setNavThemeData] = useState(DEFAULT_NAV_THEME);
  const [mapData, setMapData] = useState(DEFAULT_MAP);
  const [chaptersData, setChaptersData] = useState(DEFAULT_CHAPTERS);
  const [ctaData, setCtaData] = useState(DEFAULT_CTA);
  const [whyData, setWhyData] = useState(DEFAULT_WHY);
  const [themeData, setThemeData] = useState(DEFAULT_THEME);
  const [loading, setLoading] = useState(true);
  const [savingHero, setSavingHero] = useState(false);
  const [savingBanner, setSavingBanner] = useState(false);
  const [savingNav, setSavingNav] = useState(false);
  const [savingNavTheme, setSavingNavTheme] = useState(false);
  const [savingMap, setSavingMap] = useState(false);
  const [savingChapters, setSavingChapters] = useState(false);
  const [savingCta, setSavingCta] = useState(false);
  const [savingWhy, setSavingWhy] = useState(false);
  const [savingTheme, setSavingTheme] = useState(false);

  // Gallery Picker Modal State
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [activePickerCallback, setActivePickerCallback] = useState(null);

  const openGalleryModal = (callback) => {
    setActivePickerCallback(() => callback);
    setGalleryOpen(true);
    fetchGalleryImages();
  };

  const fetchGalleryImages = async () => {
    setLoadingGallery(true);
    try {
      const res = await fetch('/api/admin/gallery');
      const data = await res.json();
      if (data.success) {
        setGalleryImages(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching gallery images', err);
    } finally {
      setLoadingGallery(false);
    }
  };

  const handleSelectFromGallery = (url) => {
    if (activePickerCallback) {
      activePickerCallback(url);
    }
    setGalleryOpen(false);
    setActivePickerCallback(null);
  };
  useEffect(() => {
    Promise.all([
      fetch('/api/admin/settings?key=destinations_hero').then(res => res.json()),
      fetch('/api/admin/settings?key=destinations_banner').then(res => res.json()),
      fetch('/api/admin/settings?key=destinations_nav').then(res => res.json()),
      fetch('/api/admin/settings?key=destinations_nav_theme').then(res => res.json()).catch(() => ({ success: false })),
      fetch('/api/admin/settings?key=destinations_map').then(res => res.json()),
      fetch('/api/admin/settings?key=destinations_chapters').then(res => res.json()),
      fetch('/api/admin/settings?key=destinations_cta').then(res => res.json()),
      fetch('/api/admin/settings?key=destinations_why').then(res => res.json()),
      fetch('/api/admin/settings?key=destinations_theme').then(res => res.json())
    ])
      .then(([heroRes, bannerRes, navRes, navThemeRes, mapRes, chaptersRes, ctaRes, whyRes, themeRes]) => {
        if (heroRes.success && heroRes.data) {
          try {
            const savedHero = typeof heroRes.data === 'string' ? JSON.parse(heroRes.data) : heroRes.data;
            const mergedStyles = { ...savedHero.styles };
            Object.keys(DEFAULT_HERO.styles).forEach((element) => {
              mergedStyles[element] = { ...DEFAULT_HERO.styles[element], ...(savedHero.styles?.[element] || {}) };
            });
            setHeroData({ ...DEFAULT_HERO, ...savedHero, styles: mergedStyles });
          } catch (e) { }
        }
        if (bannerRes.success && bannerRes.data) {
          try {
            const savedBanner = typeof bannerRes.data === 'string' ? JSON.parse(bannerRes.data) : bannerRes.data;
            const mergedStyles = { ...savedBanner.styles };
            Object.keys(DEFAULT_BANNER.styles).forEach((element) => {
              mergedStyles[element] = { ...DEFAULT_BANNER.styles[element], ...(savedBanner.styles?.[element] || {}) };
            });
            setBannerData({ ...DEFAULT_BANNER, ...savedBanner, styles: mergedStyles });
          } catch (e) { }
        }
        if (navRes.success && navRes.data) {
          try { setNavData(JSON.parse(navRes.data)); } catch (e) { }
        }
        if (navThemeRes?.success && navThemeRes.data) {
          try {
            const savedTheme = typeof navThemeRes.data === 'string' ? JSON.parse(navThemeRes.data) : navThemeRes.data;
            setNavThemeData({
              section: { ...DEFAULT_NAV_THEME.section, ...(savedTheme.section || {}) },
              label: { ...DEFAULT_NAV_THEME.label, ...(savedTheme.label || {}) }
            });
          } catch (error) { console.error('Error reading navigation theme', error); }
        }
        if (mapRes && mapRes.success && mapRes.data) {
          try {
            const savedMap = typeof mapRes.data === 'string' ? JSON.parse(mapRes.data) : mapRes.data;
            const mergedStyles = { ...savedMap.styles };
            Object.keys(DEFAULT_MAP.styles).forEach((element) => {
              mergedStyles[element] = { ...DEFAULT_MAP.styles[element], ...(savedMap.styles?.[element] || {}) };
            });
            setMapData({ ...DEFAULT_MAP, ...savedMap, styles: mergedStyles });
          } catch (error) { console.error('Error reading map settings', error); }
        }
        if (chaptersRes && chaptersRes.success && chaptersRes.data) {
          try { setChaptersData(JSON.parse(chaptersRes.data)); } catch (e) { }
        }
        if (ctaRes && ctaRes.success && ctaRes.data) {
          try {
            const savedCta = typeof ctaRes.data === 'string' ? JSON.parse(ctaRes.data) : ctaRes.data;
            const mergedStyles = { ...savedCta.styles };
            Object.keys(DEFAULT_CTA_STYLES).forEach((element) => {
              mergedStyles[element] = { ...DEFAULT_CTA_STYLES[element], ...(savedCta.styles?.[element] || {}) };
            });
            setCtaData({ ...DEFAULT_CTA, ...savedCta, styles: mergedStyles });
          } catch (e) { }
        }
        if (whyRes && whyRes.success && whyRes.data) {
          try {
            const savedWhy = typeof whyRes.data === 'string' ? JSON.parse(whyRes.data) : whyRes.data;
            const mergedStyles = { ...savedWhy.styles };
            Object.keys(DEFAULT_WHY_STYLES).forEach((element) => {
              mergedStyles[element] = { ...DEFAULT_WHY_STYLES[element], ...(savedWhy.styles?.[element] || {}) };
            });
            const mergedCards = (savedWhy.cards || []).map((card, idx) => {
              const mergedCardStyles = { ...card.styles };
              Object.keys(DEFAULT_WHY_CARD_STYLES).forEach((element) => {
                mergedCardStyles[element] = { ...DEFAULT_WHY_CARD_STYLES[element], ...(card.styles?.[element] || {}) };
              });
              return { ...card, styles: mergedCardStyles };
            });
            setWhyData({ ...DEFAULT_WHY, ...savedWhy, styles: mergedStyles, cards: mergedCards });
          } catch (e) { }
        }
        if (themeRes && themeRes.success && themeRes.data) {
          try { setThemeData({ ...DEFAULT_THEME, ...JSON.parse(themeRes.data) }); } catch (e) { }
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching settings', err);
        setLoading(false);
      });
  }, []);
  const handleHeroChange = (e) => setHeroData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleHeroStyleChange = (element, field, value) => {
    setHeroData(prev => ({
      ...prev,
      styles: {
        ...prev.styles,
        [element]: {
          ...(prev.styles?.[element] || {}),
          [field]: value
        }
      }
    }));
  };
  const handleBannerChange = (e) => setBannerData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleBannerStyleChange = (element, field, value) => {
    setBannerData(prev => ({
      ...prev,
      styles: {
        ...prev.styles,
        [element]: { ...DEFAULT_BANNER.styles[element], ...(prev.styles?.[element] || {}), [field]: value }
      }
    }));
  };
  const handleNavThemeChange = (element, field, value) => {
    setNavThemeData(prev => ({
      ...prev,
      [element]: { ...DEFAULT_NAV_THEME[element], ...(prev[element] || {}), [field]: value }
    }));
  };
  const handleMapStyleChange = (element, field, value) => {
    setMapData(prev => ({
      ...prev,
      styles: {
        ...prev.styles,
        [element]: {
          ...DEFAULT_MAP.styles[element],
          ...(prev.styles?.[element] || {}),
          [field]: value
        }
      }
    }));
  };
  const handleMapChange = (e) => setMapData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleCtaStyleChange = (element, field, value) => {
    setCtaData(prev => ({
      ...prev,
      styles: {
        ...prev.styles,
        [element]: { ...DEFAULT_CTA_STYLES[element], ...(prev.styles?.[element] || {}), [field]: value }
      }
    }));
  };
  const handleCtaChange = (e) => setCtaData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleWhyStyleChange = (element, field, value) => {
    setWhyData(prev => ({
      ...prev,
      styles: {
        ...prev.styles,
        [element]: { ...DEFAULT_WHY_STYLES[element], ...(prev.styles?.[element] || {}), [field]: value }
      }
    }));
  };
  const handleWhyCardStyleChange = (cardIndex, element, field, value) => {
    setWhyData(prev => ({
      ...prev,
      cards: prev.cards.map((card, index) => index !== cardIndex ? card : {
        ...card,
        styles: {
          ...card.styles,
          [element]: { ...DEFAULT_WHY_CARD_STYLES[element], ...(card.styles?.[element] || {}), [field]: value }
        }
      })
    }));
  };
  const resetWhyTheme = () => {
    setWhyData(prev => ({
      ...prev,
      styles: DEFAULT_WHY_STYLES,
      cards: prev.cards.map(card => ({ ...card, styles: DEFAULT_WHY_CARD_STYLES }))
    }));
  };
  const handleWhyChange = (e) => setWhyData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleThemeChange = (e) => setThemeData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleWhyCardChange = (cardIndex, field, value) => {
    const newCards = [...whyData.cards];
    newCards[cardIndex][field] = value;
    setWhyData({ ...whyData, cards: newCards });
  };
  const handleMapRegionChange = (index, field, value) => {
    const newRegions = [...(mapData.regions || DEFAULT_MAP.regions)];
    newRegions[index][field] = value;
    setMapData({ ...mapData, regions: newRegions });
  };
  const handleNavChange = (index, field, value) => {
    const newData = navData.map((item, i) => i === index ? { ...item, [field]: value } : { ...item });
    setNavData(newData);
  };
  const handleNorthChapterStyleChange = (chapterIndex, element, field, value) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'inde-du-nord') return chapter;
      return {
        ...chapter,
        styles: {
          ...chapter.styles,
          [element]: { ...DEFAULT_NORTH_CHAPTER_STYLES[element], ...(chapter.styles?.[element] || {}), [field]: value }
        }
      };
    }));
  };
  const handleNorthCardStyleChange = (chapterIndex, cardIndex, element, field, value) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'inde-du-nord') return chapter;
      return {
        ...chapter,
        cards: (chapter.cards || []).map((card, index) => index !== cardIndex ? card : {
          ...card,
          styles: {
            ...card.styles,
            [element]: { ...DEFAULT_NORTH_CARD_STYLES[element], ...(card.styles?.[element] || {}), [field]: value }
          }
        })
      };
    }));
  };
  const resetNorthChapterTheme = (chapterIndex) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'inde-du-nord') return chapter;
      return {
        ...chapter,
        styles: DEFAULT_NORTH_CHAPTER_STYLES,
        cards: (chapter.cards || []).map(card => ({ ...card, styles: DEFAULT_NORTH_CARD_STYLES }))
      };
    }));
  };
  const handleSouthChapterStyleChange = (chapterIndex, element, field, value) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'inde-du-sud') return chapter;
      return {
        ...chapter,
        styles: {
          ...chapter.styles,
          [element]: { ...DEFAULT_SOUTH_CHAPTER_STYLES[element], ...(chapter.styles?.[element] || {}), [field]: value }
        }
      };
    }));
  };
  const handleSouthCardStyleChange = (chapterIndex, cardIndex, element, field, value) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'inde-du-sud') return chapter;
      return {
        ...chapter,
        cards: (chapter.cards || []).map((card, index) => index !== cardIndex ? card : {
          ...card,
          styles: {
            ...card.styles,
            [element]: { ...DEFAULT_SOUTH_CARD_STYLES[element], ...(card.styles?.[element] || {}), [field]: value }
          }
        })
      };
    }));
  };
  const resetSouthChapterTheme = (chapterIndex) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'inde-du-sud') return chapter;
      return {
        ...chapter,
        styles: DEFAULT_SOUTH_CHAPTER_STYLES,
        cards: (chapter.cards || []).map(card => ({ ...card, styles: DEFAULT_SOUTH_CARD_STYLES }))
      };
    }));
  };
  const handleHimalayaChapterStyleChange = (chapterIndex, element, field, value) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'himalaya-ladakh') return chapter;
      return {
        ...chapter,
        styles: {
          ...chapter.styles,
          [element]: { ...DEFAULT_HIMALAYA_CHAPTER_STYLES[element], ...(chapter.styles?.[element] || {}), [field]: value }
        }
      };
    }));
  };
  const handleHimalayaCardStyleChange = (chapterIndex, cardIndex, element, field, value) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'himalaya-ladakh') return chapter;
      return {
        ...chapter,
        cards: (chapter.cards || []).map((card, index) => index !== cardIndex ? card : {
          ...card,
          styles: {
            ...card.styles,
            [element]: { ...DEFAULT_HIMALAYA_CARD_STYLES[element], ...(card.styles?.[element] || {}), [field]: value }
          }
        })
      };
    }));
  };
  const resetHimalayaChapterTheme = (chapterIndex) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'himalaya-ladakh') return chapter;
      return {
        ...chapter,
        styles: DEFAULT_HIMALAYA_CHAPTER_STYLES,
        cards: (chapter.cards || []).map(card => ({ ...card, styles: DEFAULT_HIMALAYA_CARD_STYLES }))
      };
    }));
  };
  const handleGangeChapterStyleChange = (chapterIndex, element, field, value) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'gange-spiritualite') return chapter;
      return {
        ...chapter,
        styles: {
          ...chapter.styles,
          [element]: { ...DEFAULT_GANGE_CHAPTER_STYLES[element], ...(chapter.styles?.[element] || {}), [field]: value }
        }
      };
    }));
  };
  const handleGangeCardStyleChange = (chapterIndex, cardIndex, element, field, value) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'gange-spiritualite') return chapter;
      return {
        ...chapter,
        cards: (chapter.cards || []).map((card, index) => index !== cardIndex ? card : {
          ...card,
          styles: {
            ...card.styles,
            [element]: { ...DEFAULT_GANGE_CARD_STYLES[element], ...(card.styles?.[element] || {}), [field]: value }
          }
        })
      };
    }));
  };
  const resetGangeChapterTheme = (chapterIndex) => {
    setChaptersData(prev => prev.map((chapter, index) => {
      if (index !== chapterIndex || chapter.id !== 'gange-spiritualite') return chapter;
      return {
        ...chapter,
        styles: DEFAULT_GANGE_CHAPTER_STYLES,
        cards: (chapter.cards || []).map(card => ({ ...card, styles: DEFAULT_GANGE_CARD_STYLES }))
      };
    }));
  };
  const handleChapterChange = (index, field, value) => {
    const newData = [...chaptersData];
    newData[index][field] = value;
    setChaptersData(newData);
  };
  const handleChapterCardChange = (chapterIndex, cardIndex, field, value) => {
    const newData = [...chaptersData];
    if (!newData[chapterIndex].cards) {
      newData[chapterIndex].cards = [...DEFAULT_CHAPTERS[chapterIndex].cards];
    }
    newData[chapterIndex].cards[cardIndex][field] = value;
    setChaptersData(newData);
  };
  const resetChapterCardContent = (chapterIndex, cardIndex) => {
    const defaultItem = DEFAULT_CHAPTERS[chapterIndex]?.cards?.[cardIndex];
    if (!defaultItem) return;
    setChaptersData(prev => {
      const copy = JSON.parse(JSON.stringify(prev));
      if (copy[chapterIndex]?.cards?.[cardIndex]) {
        copy[chapterIndex].cards[cardIndex] = {
          ...copy[chapterIndex].cards[cardIndex],
          eyebrow: defaultItem.eyebrow,
          title: defaultItem.title,
          desc: defaultItem.desc,
          link: defaultItem.link,
          linkText: defaultItem.linkText,
          image: defaultItem.image,
        };
      }
      return copy;
    });
  };
  const resetChapterContent = (chapterIndex) => {
    const defaultItem = DEFAULT_CHAPTERS[chapterIndex];
    if (!defaultItem) return;
    setChaptersData(prev => prev.map((chap, idx) => {
      if (idx !== chapterIndex) return chap;
      return {
        ...chap,
        eyebrow: defaultItem.eyebrow,
        title: defaultItem.title,
        desc: defaultItem.desc,
        link: defaultItem.link,
        linkText: defaultItem.linkText,
        image: defaultItem.image,
      };
    }));
  };
  const addNavItem = () => setNavData([...navData, { label: '', link: '' }]);
  const removeNavItem = (index) => setNavData(navData.filter((_, i) => i !== index));
  const handleImageUpload = async (e, stateSetter, keyName) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        stateSetter(prev => ({ ...prev, [keyName]: data.url }));
        alert('Image uploaded successfully!');
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading image.');
    }
  };
  const handleChapterImageUpload = async (e, index) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        handleChapterChange(index, 'image', data.url);
        alert('Chapter image uploaded successfully!');
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading image.');
    }
  };
  const handleChapterCardImageUpload = async (e, chapterIndex, cardIndex) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        handleChapterCardChange(chapterIndex, cardIndex, 'image', data.url);
        alert('Card image uploaded successfully!');
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading image.');
    }
  };
  const handleWhyCardImageUpload = async (e, cardIndex) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/admin/upload-image', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        handleWhyCardChange(cardIndex, 'image', data.url);
        alert('Why card image uploaded successfully!');
      } else {
        alert('Upload failed.');
      }
    } catch (error) {
      alert('Error uploading image.');
    }
  };
  const saveSettings = async (key, data, setSaving) => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value: JSON.stringify(data) }),
      });
      if (res.ok) {
        alert(`${key} updated successfully!`);
      } else {
        alert(`Failed to update ${key}.`);
      }
    } catch (error) {
      alert(`Error updating ${key}.`);
    } finally {
      setSaving(false);
    }
  };
  if (loading) return <div className="p-8">Loading...</div>;
  return (
    <div className="p-8 h-full overflow-y-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Destinations Page Management</h1>
      {/* Theme Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Theme Management</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('destinations_theme', themeData, setSavingTheme); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paper Color (Background)</label>
              <div className="flex items-center gap-3">
                <input type="color" name="paperColor" value={themeData.paperColor || '#faf9f7'} onChange={handleThemeChange} className="h-10 w-12 cursor-pointer border rounded-lg p-0" />
                <input type="text" name="paperColor" value={themeData.paperColor || '#faf9f7'} onChange={handleThemeChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ink Color (Text)</label>
              <div className="flex items-center gap-3">
                <input type="color" name="inkColor" value={themeData.inkColor || '#292d2b'} onChange={handleThemeChange} className="h-10 w-12 cursor-pointer border rounded-lg p-0" />
                <input type="text" name="inkColor" value={themeData.inkColor || '#292d2b'} onChange={handleThemeChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rule Color (Borders)</label>
              <div className="flex items-center gap-3">
                <input type="color" name="ruleColor" value={themeData.ruleColor || '#c9c2b5'} onChange={handleThemeChange} className="h-10 w-12 cursor-pointer border rounded-lg p-0" />
                <input type="text" name="ruleColor" value={themeData.ruleColor || '#c9c2b5'} onChange={handleThemeChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" />
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingTheme} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingTheme ? 'Saving...' : 'Save Theme'}
            </button>
            <button type="button" onClick={() => setThemeData(DEFAULT_THEME)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Theme
            </button>
          </div>
        </form>
      </div>
      {/* Hero Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Hero Section</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('destinations_hero', heroData, setSavingHero); }} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow Text</label>
              <input type="text" name="eyebrow" value={heroData.eyebrow} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title Line 1</label>
              <input type="text" name="title1" value={heroData.title1} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title Line 2 (Italic)</label>
              <input type="text" name="title2" value={heroData.title2} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea name="desc" value={heroData.desc} onChange={handleHeroChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" rows="3" required></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Background Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, setHeroData, 'bgImage')}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setHeroData(prev => ({ ...prev, bgImage: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  Choose Gallery
                </button>
              </div>
              {heroData.bgImage && <img src={heroData.bgImage} alt="Preview" className="h-20 mt-2 object-cover rounded" />}
            </div>
          </div>
          <div className="border-t pt-6 mt-6 space-y-6">
            <h4 className="font-semibold text-gray-800">Hero Theme & Styling</h4>
            <p className="text-sm text-gray-500">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
            {Object.keys(DEFAULT_HERO.styles).map((element) => (
              <ChapterThemeControls
                key={element}
                title={{ section: 'Complete Hero Section', bgImage: 'Background Image', eyebrow: 'Eyebrow Text', title1: 'Title Line 1', title2: 'Title Line 2', desc: 'Description' }[element]}
                value={{ ...DEFAULT_HERO.styles[element], ...(heroData.styles?.[element] || {}) }}
                onChange={(field, value) => handleHeroStyleChange(element, field, value)}
              />
            ))}
            <button
              type="button"
              onClick={() => setHeroData(prev => ({ ...prev, styles: DEFAULT_HERO.styles }))}
              className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700"
            >
              Reset Hero Theme Only
            </button>
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingHero} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingHero ? 'Saving...' : 'Save Hero Section'}
            </button>
            <button type="button" onClick={() => setHeroData(DEFAULT_HERO)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Hero Section
            </button>
          </div>
        </form>
      </div>
      {/* Banner Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Banner Section (Postage Strip)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('destinations_banner', bannerData, setSavingBanner); }} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow Text</label>
              <input type="text" name="eyebrow" value={bannerData.eyebrow} onChange={handleBannerChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input type="text" name="title" value={bannerData.title} onChange={handleBannerChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea name="desc" value={bannerData.desc} onChange={handleBannerChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" rows="3" required></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Banner Image (optional)</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, setBannerData, 'image')}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setBannerData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  Choose Gallery
                </button>
              </div>
              {bannerData.image && <img src={bannerData.image} alt="Preview" className="h-20 mt-2 object-cover rounded" />}
            </div>
          </div>
          <div className="border-t pt-6 mt-6 space-y-6">
            <h4 className="font-semibold text-gray-800">Banner Theme & Styling</h4>
            {Object.keys(DEFAULT_BANNER.styles).map((element) => (
              <ThemeControls key={element} title={{ section: 'Complete Banner Section', eyebrow: 'Eyebrow Text', title: 'Title', desc: 'Description', image: 'Banner Image' }[element]}
                value={{ ...DEFAULT_BANNER.styles[element], ...(bannerData.styles?.[element] || {}) }}
                onChange={(field, value) => handleBannerStyleChange(element, field, value)} />
            ))}
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingBanner} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingBanner ? 'Saving...' : 'Save Banner Section'}
            </button>
            <button type="button" onClick={() => setBannerData(DEFAULT_BANNER)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Banner Section
            </button>
          </div>
        </form>
      </div>
      {/* Navigation Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Navigation Section (Season Nav)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('destinations_nav', navData, setSavingNav); }} className="space-y-6">
          <div className="space-y-4">
            {navData.map((item, index) => (
              <div key={index} className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
                  <input type="text" value={item.label} onChange={(e) => handleNavChange(index, 'label', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link</label>
                  <input type="text" value={item.link} onChange={(e) => handleNavChange(index, 'link', e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
                </div>
                <button type="button" onClick={() => removeNavItem(index)} className="px-4 py-2 bg-red-100 text-red-600 font-semibold rounded-lg hover:bg-red-200 transition">
                  Remove
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addNavItem} className="px-4 py-2 border border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium text-gray-600">
            + Add Link
          </button>
          <div className="border-t pt-6 mt-6 space-y-6">
            <h4 className="font-semibold text-gray-800">Navigation Theme & Styling</h4>
            <ThemeControls title="Complete Navigation Section" value={navThemeData.section} onChange={(field, value) => handleNavThemeChange('section', field, value)} />
            <ThemeControls title="Navigation Labels (All Labels)" value={navThemeData.label} onChange={(field, value) => handleNavThemeChange('label', field, value)} />
            <div className="flex gap-4">
              <button type="button" disabled={savingNavTheme} onClick={() => saveSettings('destinations_nav_theme', navThemeData, setSavingNavTheme)} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
                {savingNavTheme ? 'Saving...' : 'Save Navigation Theme'}
              </button>
              <button type="button" onClick={() => setNavThemeData(DEFAULT_NAV_THEME)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">Reset Navigation Theme</button>
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <button type="submit" disabled={savingNav} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingNav ? 'Saving...' : 'Save Navigation'}
            </button>
            <button
              type="button"
              onClick={() => {
                setNavData([
                  { label: 'Rajasthan & Inde du Nord', link: '#inde-du-nord' },
                  { label: 'Inde du Sud', link: '#inde-du-sud' },
                  { label: 'Himalaya & Ladakh', link: '#himalaya-ladakh' },
                  { label: 'Gange & spiritualité', link: '#gange-spiritualite' }
                ]);
              }}
              className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700"
            >
              Reset Navigation
            </button>
          </div>
        </form>
      </div>
      {/* Map Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Map Section (CHOISIR SON INDE)</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('destinations_map', mapData, setSavingMap); }} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Eyebrow Text</label>
              <input type="text" name="eyebrow" value={mapData.eyebrow} onChange={handleMapChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title (Part 1 - Regular)</label>
                <input type="text" name="title1" value={mapData.title1} onChange={handleMapChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title (Part 2 - Italic)</label>
                <input type="text" name="title2" value={mapData.title2} onChange={handleMapChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description (Paragraph 1)</label>
              <textarea name="desc1" value={mapData.desc1} onChange={handleMapChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" rows="3" required></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description (Paragraph 2)</label>
              <textarea name="desc2" value={mapData.desc2} onChange={handleMapChange} className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 outline-none" rows="3" required></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Map Image</label>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, setMapData, 'image')}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => openGalleryModal((url) => setMapData(prev => ({ ...prev, image: url })))}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  Choose Gallery
                </button>
              </div>
              {mapData.image && <img src={mapData.image} alt="Preview" className="h-40 mt-2 object-cover rounded bg-gray-900" />}
            </div>
            <div className="border-t pt-6 mt-6">
              <h4 className="font-medium text-gray-800 mb-4">Map Regions (Destinations)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(mapData.regions || DEFAULT_MAP.regions).map((region, index) => (
                  <div key={region.id} className="p-4 border rounded-lg bg-gray-50 flex flex-col gap-3">
                    <div className="font-medium text-gray-700">{region.id}</div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Name / Tooltip</label>
                      <input
                        type="text"
                        value={region.name}
                        onChange={(e) => handleMapRegionChange(index, 'name', e.target.value)}
                        className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Link (href)</label>
                      <input
                        type="text"
                        value={region.link}
                        onChange={(e) => handleMapRegionChange(index, 'link', e.target.value)}
                        className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Page</label>
                      {region.id ? (
                        <a
                          href={`/admin/destinations/${region.id}`}

                          aria-label={`Open ${region.name || region.id} page`}
                          className="inline-flex items-center justify-center px-4 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition text-sm"
                        >
                          Open Page
                        </a>
                      ) : (
                        <button type="button" disabled className="px-4 py-2 bg-gray-90 text-white font-semibold rounded-lg opacity-50 cursor-not-allowed text-sm">
                          Open Page
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t pt-6 mt-6 space-y-6">
            <h4 className="font-semibold text-gray-800">Map Theme & Styling</h4>
            <p className="text-sm text-gray-500">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
            {Object.keys(DEFAULT_MAP.styles).map((element) => (
              <MapThemeControls
                key={element}
                title={{
                  section: 'Complete Map Section',
                  eyebrow: 'Eyebrow Text',
                  title1: 'Title (Part 1 - Regular)',
                  title2: 'Title (Part 2 - Italic)',
                  desc1: 'Description (Paragraph 1)',
                  desc2: 'Description (Paragraph 2)',
                  image: 'Map Image'
                }[element]}
                value={{ ...DEFAULT_MAP.styles[element], ...(mapData.styles?.[element] || {}) }}
                onChange={(field, value) => handleMapStyleChange(element, field, value)}
              />
            ))}
            <button
              type="button"
              onClick={() => setMapData(prev => ({ ...prev, styles: DEFAULT_MAP.styles }))}
              className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700"
            >
              Reset Map Theme Only
            </button>
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingMap} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingMap ? 'Saving...' : 'Save Map Section'}
            </button>
            <button type="button" onClick={() => setMapData(DEFAULT_MAP)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Map Section
            </button>
          </div>
        </form>
      </div>
      {/* Chapters Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Regional Chapters</h3>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('destinations_chapters', chaptersData, setSavingChapters); }} className="space-y-6">
          <div className="space-y-8">
            {chaptersData.map((chapter, index) => (
              <div key={chapter.id} className="p-4 border rounded-lg bg-gray-50 flex flex-col gap-4">
                <h4 className="font-medium text-gray-700 capitalize">{chapter.id.replace(/-/g, ' ')}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Eyebrow</label>
                    <input
                      type="text"
                      value={chapter.eyebrow}
                      onChange={(e) => handleChapterChange(index, 'eyebrow', e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={chapter.title}
                      onChange={(e) => handleChapterChange(index, 'title', e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-700 mb-1">Description</label>
                    <textarea
                      value={chapter.desc}
                      onChange={(e) => handleChapterChange(index, 'desc', e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                      rows="2"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Link</label>
                    <input
                      type="text"
                      value={chapter.link}
                      onChange={(e) => handleChapterChange(index, 'link', e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Link Text</label>
                    <input
                      type="text"
                      value={chapter.linkText || ''}
                      placeholder="e.g. Découvrir cette région"
                      onChange={(e) => handleChapterChange(index, 'linkText', e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-700 mb-1">Image</label>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <label className="cursor-pointer px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleChapterImageUpload(e, index)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => handleChapterChange(index, 'image', url))}
                        className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                      >
                        Choose Gallery
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-4 mt-2">
                      <div>
                        {chapter.image && <img src={chapter.image} alt="Preview" className="h-20 object-cover rounded shadow-sm border" />}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={savingChapters}
                          onClick={() => saveSettings('destinations_chapters', chaptersData, setSavingChapters)}
                          className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-lg shadow-sm transition disabled:opacity-50"
                        >
                          {savingChapters ? 'Saving...' : 'Save'}
                        </button>
                        <button
                          type="button"
                          onClick={() => resetChapterContent(index)}
                          className="px-4 py-2 border border-gray-300 hover:bg-gray-100 text-gray-700 text-sm font-semibold rounded-lg shadow-sm transition"
                        >
                          Reset
                        </button>
                        <Link
                          href={`/admin/${chapter.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors"
                        >
                          <span>Page</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                {chapter.id === 'inde-du-nord' && (
                  <div className="border-t pt-6 mt-6 space-y-6">
                    <h5 className="font-semibold text-gray-800">Inde du Nord Theme & Styling</h5>
                    <p className="text-sm text-gray-500">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
                    {Object.keys(DEFAULT_NORTH_CHAPTER_STYLES).map((element) => (
                      <ChapterThemeControls
                        key={element}
                        title={{ section: 'Complete Chapter Section', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Link Text', image: 'Image', cardsSection: 'Complete Cards Section', cardsEyebrow: 'Section Eyebrow', cardsTitle: 'Section Title' }[element]}
                        value={{ ...DEFAULT_NORTH_CHAPTER_STYLES[element], ...(chapter.styles?.[element] || {}) }}
                        onChange={(field, value) => handleNorthChapterStyleChange(index, element, field, value)}
                      />
                    ))}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={savingChapters}
                        onClick={() => saveSettings('destinations_chapters', chaptersData, setSavingChapters)}
                        className="px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg shadow-sm transition disabled:opacity-50"
                      >
                        {savingChapters ? 'Saving...' : 'Save Theme & Styling'}
                      </button>
                      <button type="button" onClick={() => resetNorthChapterTheme(index)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">Reset Inde du Nord Theme Only</button>
                    </div>
                  </div>
                )}
                {chapter.id === 'inde-du-sud' && (
                  <div className="border-t pt-6 mt-6 space-y-6">
                    <h5 className="font-semibold text-gray-800">Inde du Sud Theme & Styling</h5>
                    <p className="text-sm text-gray-500">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
                    {Object.keys(DEFAULT_SOUTH_CHAPTER_STYLES).map((element) => (
                      <ChapterThemeControls
                        key={element}
                        title={{ section: 'Complete Chapter Section', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Link Text', image: 'Image', cardsSection: 'Complete Cards Section', cardsEyebrow: 'Section Eyebrow', cardsTitle: 'Section Title' }[element]}
                        value={{ ...DEFAULT_SOUTH_CHAPTER_STYLES[element], ...(chapter.styles?.[element] || {}) }}
                        onChange={(field, value) => handleSouthChapterStyleChange(index, element, field, value)}
                      />
                    ))}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={savingChapters}
                        onClick={() => saveSettings('destinations_chapters', chaptersData, setSavingChapters)}
                        className="px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg shadow-sm transition disabled:opacity-50"
                      >
                        {savingChapters ? 'Saving...' : 'Save Theme & Styling'}
                      </button>
                      <button type="button" onClick={() => resetSouthChapterTheme(index)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">Reset Inde du Sud Theme Only</button>
                    </div>
                  </div>
                )}
                {chapter.id === 'himalaya-ladakh' && (
                  <div className="border-t pt-6 mt-6 space-y-6">
                    <h5 className="font-semibold text-gray-800">Himalaya & Ladakh Theme & Styling</h5>
                    <p className="text-sm text-gray-500">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
                    {Object.keys(DEFAULT_HIMALAYA_CHAPTER_STYLES).map((element) => (
                      <ChapterThemeControls
                        key={element}
                        title={{ section: 'Complete Chapter Section', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Link Text', image: 'Image', cardsSection: 'Complete Cards Section', cardsEyebrow: 'Section Eyebrow', cardsTitle: 'Section Title' }[element]}
                        value={{ ...DEFAULT_HIMALAYA_CHAPTER_STYLES[element], ...(chapter.styles?.[element] || {}) }}
                        onChange={(field, value) => handleHimalayaChapterStyleChange(index, element, field, value)}
                      />
                    ))}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={savingChapters}
                        onClick={() => saveSettings('destinations_chapters', chaptersData, setSavingChapters)}
                        className="px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg shadow-sm transition disabled:opacity-50"
                      >
                        {savingChapters ? 'Saving...' : 'Save Theme & Styling'}
                      </button>
                      <button type="button" onClick={() => resetHimalayaChapterTheme(index)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">Reset Himalaya & Ladakh Theme Only</button>
                    </div>
                  </div>
                )}
                {chapter.id === 'gange-spiritualite' && (
                  <div className="border-t pt-6 mt-6 space-y-6">
                    <h5 className="font-semibold text-gray-800">Gange & Spiritualité Theme & Styling</h5>
                    <p className="text-sm text-gray-500">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
                    {Object.keys(DEFAULT_GANGE_CHAPTER_STYLES).map((element) => (
                      <ChapterThemeControls
                        key={element}
                        title={{ section: 'Complete Chapter Section', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Link Text', image: 'Image', cardsSection: 'Complete Cards Section', cardsEyebrow: 'Section Eyebrow', cardsTitle: 'Section Title' }[element]}
                        value={{ ...DEFAULT_GANGE_CHAPTER_STYLES[element], ...(chapter.styles?.[element] || {}) }}
                        onChange={(field, value) => handleGangeChapterStyleChange(index, element, field, value)}
                      />
                    ))}
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        disabled={savingChapters}
                        onClick={() => saveSettings('destinations_chapters', chaptersData, setSavingChapters)}
                        className="px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg shadow-sm transition disabled:opacity-50"
                      >
                        {savingChapters ? 'Saving...' : 'Save Theme & Styling'}
                      </button>
                      <button type="button" onClick={() => resetGangeChapterTheme(index)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">Reset Gange & Spiritualité Theme Only</button>
                    </div>
                  </div>
                )}
                {chapter.cards && (
                  <div className="mt-6 border-t pt-4">
                    <h5 className="font-medium text-gray-700 mb-4">Chapter Cards Section</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">Section Eyebrow</label>
                        <input
                          type="text"
                          value={chapter.cardsEyebrow || "DEUX POINTS DE DÉPART"}
                          onChange={(e) => handleChapterChange(index, 'cardsEyebrow', e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-700 mb-1">Section Title</label>
                        <input
                          type="text"
                          value={chapter.cardsTitle || "Idées de voyage dans cette région."}
                          onChange={(e) => handleChapterChange(index, 'cardsTitle', e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-6">
                      {chapter.cards.map((card, cardIdx) => (
                        <div key={cardIdx} className="p-4 border rounded-lg bg-white">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-semibold text-gray-700">Card {cardIdx + 1}</p>
                            {card.link && (
                              <a
                                href={card.link.startsWith('/admin') ? card.link : `/admin${card.link.startsWith('/') ? card.link : '/' + card.link}`}
                                className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-semibold rounded-md shadow-sm transition"
                              >
                                Edit Destination Page ({card.link}) →
                              </a>
                            )}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs text-gray-700 mb-1">Eyebrow</label>
                              <input
                                type="text"
                                value={card.eyebrow}
                                onChange={(e) => handleChapterCardChange(index, cardIdx, 'eyebrow', e.target.value)}
                                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs text-gray-700 mb-1">Title</label>
                              <input
                                type="text"
                                value={card.title}
                                onChange={(e) => handleChapterCardChange(index, cardIdx, 'title', e.target.value)}
                                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-xs text-gray-700 mb-1">Description</label>
                              <input
                                type="text"
                                value={card.desc}
                                onChange={(e) => handleChapterCardChange(index, cardIdx, 'desc', e.target.value)}
                                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm"
                              />
                            </div>
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <label className="block text-xs text-gray-700">Link URL</label>
                                {card.link && (
                                  <a
                                    href={card.link.startsWith('/admin') ? card.link : `/admin${card.link.startsWith('/') ? card.link : '/' + card.link}`}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded transition"
                                    title={`Open admin page for ${card.link}`}
                                  >
                                    Open Admin Page →
                                  </a>
                                )}
                              </div>
                              <input
                                type="text"
                                value={card.link}
                                onChange={(e) => handleChapterCardChange(index, cardIdx, 'link', e.target.value)}
                                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs text-gray-700 mb-1">Link Text</label>
                              <input
                                type="text"
                                value={card.linkText}
                                onChange={(e) => handleChapterCardChange(index, cardIdx, 'linkText', e.target.value)}
                                className="w-full px-3 py-1.5 border rounded focus:outline-none text-sm"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-xs text-gray-700 mb-1">Card Image</label>
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                                  <span>Choose PC</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleChapterCardImageUpload(e, index, cardIdx)}
                                    className="hidden"
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() => openGalleryModal((url) => handleChapterCardChange(index, cardIdx, 'image', url))}
                                  className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                                >
                                  Choose Gallery
                                </button>
                              </div>
                              <div className="flex items-center justify-between gap-4 mt-2">
                                <div>
                                  {card.image && <img src={card.image} alt="Preview" className="h-20 object-cover rounded shadow-sm border" />}
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    disabled={savingChapters}
                                    onClick={() => saveSettings('destinations_chapters', chaptersData, setSavingChapters)}
                                    className="px-4 py-1.5 bg-gray-900 hover:bg-gray-800 text-white text-xs font-semibold rounded shadow-sm transition disabled:opacity-50"
                                  >
                                    {savingChapters ? 'Saving...' : 'Save'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => resetChapterCardContent(index, cardIdx)}
                                    className="px-4 py-1.5 border border-gray-300 hover:bg-gray-100 text-gray-700 text-xs font-semibold rounded shadow-sm transition"
                                  >
                                    Reset
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                          {chapter.id === 'inde-du-nord' && (
                            <div className="border-t pt-4 mt-4 space-y-6">
                              <h5 className="font-semibold text-gray-800">Card {cardIdx + 1} Theme & Styling</h5>
                              {Object.keys(DEFAULT_NORTH_CARD_STYLES).map((element) => (
                                <ChapterThemeControls
                                  key={element}
                                  title={{ section: 'Complete Card', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Link Text', image: 'Card Image' }[element]}
                                  value={{ ...DEFAULT_NORTH_CARD_STYLES[element], ...(card.styles?.[element] || {}) }}
                                  onChange={(field, value) => handleNorthCardStyleChange(index, cardIdx, element, field, value)}
                                />
                              ))}
                            </div>
                          )}
                          {chapter.id === 'inde-du-sud' && (
                            <div className="border-t pt-4 mt-4 space-y-6">
                              <h5 className="font-semibold text-gray-800">Card {cardIdx + 1} Theme & Styling</h5>
                              {Object.keys(DEFAULT_SOUTH_CARD_STYLES).map((element) => (
                                <ChapterThemeControls
                                  key={element}
                                  title={{ section: 'Complete Card', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Link Text', image: 'Card Image' }[element]}
                                  value={{ ...DEFAULT_SOUTH_CARD_STYLES[element], ...(card.styles?.[element] || {}) }}
                                  onChange={(field, value) => handleSouthCardStyleChange(index, cardIdx, element, field, value)}
                                />
                              ))}
                            </div>
                          )}
                          {chapter.id === 'himalaya-ladakh' && (
                            <div className="border-t pt-4 mt-4 space-y-6">
                              <h5 className="font-semibold text-gray-800">Card {cardIdx + 1} Theme & Styling</h5>
                              {Object.keys(DEFAULT_HIMALAYA_CARD_STYLES).map((element) => (
                                <ChapterThemeControls
                                  key={element}
                                  title={{ section: 'Complete Card', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Link Text', image: 'Card Image' }[element]}
                                  value={{ ...DEFAULT_HIMALAYA_CARD_STYLES[element], ...(card.styles?.[element] || {}) }}
                                  onChange={(field, value) => handleHimalayaCardStyleChange(index, cardIdx, element, field, value)}
                                />
                              ))}
                            </div>
                          )}
                          {chapter.id === 'gange-spiritualite' && (
                            <div className="border-t pt-4 mt-4 space-y-6">
                              <h5 className="font-semibold text-gray-800">Card {cardIdx + 1} Theme & Styling</h5>
                              {Object.keys(DEFAULT_GANGE_CARD_STYLES).map((element) => (
                                <ChapterThemeControls
                                  key={element}
                                  title={{ section: 'Complete Card', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Link Text', image: 'Card Image' }[element]}
                                  value={{ ...DEFAULT_GANGE_CARD_STYLES[element], ...(card.styles?.[element] || {}) }}
                                  onChange={(field, value) => handleGangeCardStyleChange(index, cardIdx, element, field, value)}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingChapters} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingChapters ? 'Saving...' : 'Save Chapters'}
            </button>
            <button type="button" onClick={() => setChaptersData(DEFAULT_CHAPTERS)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset Chapters
            </button>
          </div>
        </form>
      </div>
      {/* CTA Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b pb-4">Call to Action (CTA)</h2>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('destinations_cta', ctaData, setSavingCta); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Eyebrow</label>
              <input type="text" name="eyebrow" value={ctaData.eyebrow} onChange={handleCtaChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Title</label>
              <input type="text" name="title" value={ctaData.title} onChange={handleCtaChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">Description</label>
              <textarea name="desc" rows="3" value={ctaData.desc} onChange={handleCtaChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Button Text</label>
              <input type="text" name="linkText" value={ctaData.linkText} onChange={handleCtaChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Button Link</label>
              <input type="text" name="link" value={ctaData.link} onChange={handleCtaChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
          </div>
          <div className="border-t pt-6 mt-6 mb-6 space-y-6">
            <h3 className="font-semibold text-gray-800">CTA Theme & Styling</h3>
            <p className="text-sm text-gray-500">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
            {Object.keys(DEFAULT_CTA_STYLES).map((element) => (
              <ChapterThemeControls
                key={element}
                title={{ section: 'Complete CTA Section', eyebrow: 'Eyebrow', title: 'Title', desc: 'Description', linkText: 'Button Text & Appearance' }[element]}
                value={{ ...DEFAULT_CTA_STYLES[element], ...(ctaData.styles?.[element] || {}) }}
                onChange={(field, value) => handleCtaStyleChange(element, field, value)}
              />
            ))}
            <button type="button" onClick={() => setCtaData(prev => ({ ...prev, styles: DEFAULT_CTA_STYLES }))} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">Reset CTA Theme Only</button>
          </div>
          <div className="flex gap-4">
            <button type="submit" disabled={savingCta} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingCta ? 'Saving...' : 'Save CTA'}
            </button>
            <button type="button" onClick={() => setCtaData(DEFAULT_CTA)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset CTA
            </button>
          </div>
        </form>
      </div>
      {/* Why Indeora Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b pb-4">Why Indeora Section</h2>
        <form onSubmit={(e) => { e.preventDefault(); saveSettings('destinations_why', whyData, setSavingWhy); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Eyebrow</label>
              <input type="text" name="eyebrow" value={whyData.eyebrow} onChange={handleWhyChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Title (HTML allowed)</label>
              <input type="text" name="title" value={whyData.title} onChange={handleWhyChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Link Text</label>
              <input type="text" name="linkText" value={whyData.linkText} onChange={handleWhyChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">Link URL</label>
              <input type="text" name="link" value={whyData.link} onChange={handleWhyChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none" />
            </div>
          </div>
          <div className="border-t pt-6 mt-6 mb-6 space-y-6">
            <h3 className="font-semibold text-gray-800">Why Indeora Theme & Styling</h3>
            <p className="text-sm text-gray-500">Leave a field empty to use the existing theme. Use CSS values such as #292d2b, 18px, 600, or 20px 0.</p>
            {Object.keys(DEFAULT_WHY_STYLES).map((element) => (
              <ChapterThemeControls
                key={element}
                title={{ section: 'Complete Why Indeora Section', eyebrow: 'Eyebrow', title: 'Title (HTML allowed)', linkText: 'Link Text', cardsSection: 'Complete Cards Section' }[element]}
                value={{ ...DEFAULT_WHY_STYLES[element], ...(whyData.styles?.[element] || {}) }}
                onChange={(field, value) => handleWhyStyleChange(element, field, value)}
              />
            ))}
            <button type="button" onClick={resetWhyTheme} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">Reset Why Indeora Theme Only</button>
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-4 mt-8 border-b pb-2">Cards (4 Required)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {whyData.cards.map((card, idx) => (
              <div key={idx} className="p-4 border rounded bg-gray-50">
                <h4 className="font-semibold text-gray-700 mb-3">Card {idx + 1}</h4>
                <div className="mb-3">
                  <label className="block text-sm text-gray-600 mb-1">Title</label>
                  <input type="text" value={card.title} onChange={(e) => handleWhyCardChange(idx, 'title', e.target.value)} className="w-full px-3 py-1.5 border rounded focus:outline-none" />
                </div>
                <div className="mb-3">
                  <label className="block text-sm text-gray-600 mb-1">Description</label>
                  <textarea rows="3" value={card.desc} onChange={(e) => handleWhyCardChange(idx, 'desc', e.target.value)} className="w-full px-3 py-1.5 border rounded focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Icon/Image</label>
                  <div className="flex items-center gap-4">
                    {card.image ? (
                      <img src={card.image} alt="Icon preview" className="w-12 h-12 object-contain bg-gray-200 rounded p-1" />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded p-1 flex items-center justify-center">
                        <img
                          src={
                            idx === 0 ? '/why-icon-local.svg' :
                              idx === 1 ? '/why-icon-tailored.svg' :
                                idx === 2 ? '/why-icon-guides.svg' :
                                  '/why-icon-assistance.svg'
                          }
                          alt="Default icon"
                          className="w-8 h-8 object-contain opacity-50"
                        />
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <label className="cursor-pointer px-3 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1 shadow-sm">
                        <span>Choose PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleWhyCardImageUpload(e, idx)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => openGalleryModal((url) => handleWhyCardChange(idx, 'image', url))}
                        className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1 shadow-sm"
                      >
                        Choose Gallery
                      </button>
                    </div>
                  </div>
                </div>
                <div className="border-t pt-4 mt-4 space-y-6">
                  <h5 className="font-semibold text-gray-800">Card {idx + 1} Theme & Styling</h5>
                  {Object.keys(DEFAULT_WHY_CARD_STYLES).map((element) => (
                    <ChapterThemeControls
                      key={element}
                      title={{ section: 'Complete Card', title: 'Title', desc: 'Description', image: 'Icon/Image' }[element]}
                      value={{ ...DEFAULT_WHY_CARD_STYLES[element], ...(card.styles?.[element] || {}) }}
                      onChange={(field, value) => handleWhyCardStyleChange(idx, element, field, value)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-6">
            <button type="submit" disabled={savingWhy} className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition disabled:opacity-50">
              {savingWhy ? 'Saving...' : 'Save Why Indeora'}
            </button>
            <button type="button" onClick={() => setWhyData(DEFAULT_WHY)} className="px-6 py-3 border rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Gallery Picker Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Select Image from Gallery</h3>
                <p className="text-xs text-gray-500 mt-0.5">Click any image to select it for this section</p>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 text-xl font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {loadingGallery ? (
                <div className="text-center py-16 text-gray-500">Loading gallery images...</div>
              ) : galleryImages.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <p className="font-semibold text-base mb-1">No images found in gallery</p>
                  <p className="text-xs">Upload images in the Media Gallery tab first.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleSelectFromGallery(img.url)}
                      className="group relative cursor-pointer border rounded-xl overflow-hidden aspect-video bg-gray-50 hover:ring-2 hover:ring-blue-600 transition shadow-sm hover:shadow-md"
                    >
                      <img
                        src={img.url}
                        alt={img.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <span className="px-3 py-1 bg-white text-gray-900 rounded-lg text-xs font-semibold shadow">
                          Choose
                        </span>
                      </div>
                      <span className="absolute bottom-1 left-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded truncate">
                        {img.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end px-6 py-4 border-t bg-gray-50">
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                className="px-5 py-2 border rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
