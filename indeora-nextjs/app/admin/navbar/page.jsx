'use client';

import { useState, useEffect, useCallback } from 'react';
import ThemeManager from './ThemeManager';

export default function AdminNavbarPage() {
  const [adminName, setAdminName] = useState('Admin');
  const [loadingUser, setLoadingUser] = useState(true);
  
  const [links, setLinks] = useState([]);
  const [loadingLinks, setLoadingLinks] = useState(true);
  
  const [formData, setFormData] = useState({ label: '', url: '', position: 'left', is_button: false, order_index: 1, status: 'active', category: '' });
  const [editingId, setEditingId] = useState(null);

  const [logoUrl, setLogoUrl] = useState('');
  const [savingLogo, setSavingLogo] = useState(false);

  // Gallery Picker Modal State
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loadingGallery, setLoadingGallery] = useState(false);

  const openGalleryModal = () => {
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
    setLogoUrl(url);
    setGalleryOpen(false);
  };

  const fetchLinks = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/navbar');
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setLinks(data.data);
          if (!editingId) {
            setFormData(prev => ({ ...prev, order_index: data.data.length + 1 }));
          }
        }
      }
    } catch (error) {
      console.error('Error fetching links', error);
    } finally {
      setLoadingLinks(false);
    }
  }, [editingId]);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setAdminName(data.user.name);
          }
        }
      } catch (error) {
        console.error('Error fetching admin data', error);
      } finally {
        setLoadingUser(false);
      }
    };
    const fetchLogo = async () => {
      try {
        const res = await fetch('/api/admin/settings?key=navbar_logo');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data) {
            setLogoUrl(data.data);
          }
        }
      } catch (error) {
        console.error('Error fetching logo', error);
      }
    };
    fetchMe();
    fetchLogo();
    fetchLinks();
  }, [fetchLinks]);

  const handleSaveLogo = async () => {
    setSavingLogo(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'navbar_logo', value: logoUrl }),
      });
      if (res.ok) {
        alert('Logo updated successfully!');
      } else {
        alert('Failed to update logo');
      }
    } catch (error) {
      console.error('Error updating logo', error);
    } finally {
      setSavingLogo(false);
    }
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSavingLogo(true);
    const formData = new FormData();
    formData.append('logo', file);

    try {
      const res = await fetch('/api/admin/settings/upload-logo', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setLogoUrl(data.url);
        alert('Logo uploaded and saved successfully!');
      } else {
        alert('Upload failed: ' + data.message);
      }
    } catch (error) {
      console.error('Error uploading logo:', error);
      alert('Error uploading logo');
    } finally {
      setSavingLogo(false);
    }
  };

  const handleEditClick = (link) => {
    setFormData({ ...link, category: link.category || '' });
    setEditingId(link.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setFormData({ label: '', url: '', position: 'left', is_button: false, order_index: links.length + 1, status: 'active', category: '' });
    setEditingId(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const urlPath = editingId ? `/api/admin/navbar/${editingId}` : '/api/admin/navbar';
      const method = editingId ? 'PUT' : 'POST';
      
      const payload = {
        ...formData,
        is_button: Boolean(formData.is_button),
        order_index: Number(formData.order_index),
        category: formData.position === 'dropdown' ? formData.category : null
      };

      const res = await fetch(urlPath, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        handleCancelEdit(); // Reset form
        fetchLinks();       // Refresh table
      } else {
        alert('Failed to save link');
      }
    } catch (error) {
      console.error('Error saving link', error);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this link?')) {
      try {
        const res = await fetch(`/api/admin/navbar/${id}`, { method: 'DELETE' });
        if (res.ok) {
          fetchLinks();
          if (editingId === id) {
            handleCancelEdit();
          }
        }
      } catch (error) {
        console.error('Error deleting link', error);
      }
    }
  };

  const handleMove = (link, direction) => {
    const groupLinks = links
      .filter(l => l.position === link.position)
      .sort((a, b) => a.order_index - b.order_index);
    
    const index = groupLinks.findIndex(l => l.id === link.id);
    let swapLink = null;

    if (direction === 'up' && index > 0) {
      swapLink = groupLinks[index - 1];
    } else if (direction === 'down' && index < groupLinks.length - 1) {
      swapLink = groupLinks[index + 1];
    }

    if (swapLink) {
      const newLinks = [...links];
      const l1 = newLinks.find(l => l.id === link.id);
      const l2 = newLinks.find(l => l.id === swapLink.id);
      
      const temp = l1.order_index;
      l1.order_index = l2.order_index;
      l2.order_index = temp;
      
      setLinks(newLinks);
    }
  };

  const [savingOrder, setSavingOrder] = useState(false);
  
  const handleSavePage = async () => {
    setSavingOrder(true);
    try {
      const payload = links.map(l => ({ id: l.id, order_index: l.order_index }));
      const res = await fetch('/api/admin/navbar/reorder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: payload })
      });
      if (res.ok) {
        alert('Navbar changes saved and pushed to frontend successfully!');
      } else {
        alert('Failed to save navbar changes');
      }
    } catch (error) {
      console.error('Error saving order', error);
      alert('Error saving navbar changes');
    } finally {
      setSavingOrder(false);
    }
  };

  const handleResetPage = () => {
    if (confirm('Discard any unsaved order changes?')) {
      fetchLinks();
    }
  };

  return (
    <main className="flex-1 flex flex-col h-full bg-gray-100 font-sans relative">
      <header className="h-20 bg-white shadow-sm flex items-center justify-between px-8 z-10 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-800">Manage Navbar</h2>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 font-medium">
            {loadingUser ? 'Loading...' : `Welcome, ${adminName}`}
          </span>
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200">
            {adminName.charAt(0).toUpperCase()}
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 sticky top-0 z-20">
          <h2 className="text-2xl font-bold text-gray-800">Navbar Management</h2>
          <div className="flex gap-4 items-center">
            <button 
              onClick={handleResetPage} 
              disabled={savingOrder}
              className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg shadow-sm hover:bg-gray-200 transition-all font-medium disabled:opacity-50"
            >
              Reset
            </button>
            <button 
              onClick={handleSavePage} 
              disabled={savingOrder}
              className="px-6 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 hover:shadow-lg transition-all font-medium flex items-center gap-2 disabled:opacity-50"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              {savingOrder ? 'Saving...' : 'Save to Frontend'}
            </button>
          </div>
        </div>

        {/* Logo Management */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Navbar Logo</h3>
          <p className="text-gray-500 mb-4">Manage the main logo displayed in the navigation bar.</p>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL / Path</label>
              <input 
                type="text" 
                value={logoUrl} 
                onChange={(e) => setLogoUrl(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none" 
                placeholder="e.g. /indeora-logo.png or https://..."
              />
            </div>
            <div className="flex-none">
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload New Logo</label>
              <div className="flex flex-wrap items-center gap-2">
                <label className="cursor-pointer px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition border border-blue-200 inline-flex items-center gap-1.5 shadow-sm">
                  <span>Choose PC</span>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={savingLogo}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={openGalleryModal}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 transition border border-emerald-200 inline-flex items-center gap-1.5 shadow-sm"
                >
                  Choose Gallery
                </button>
              </div>
            </div>
            <button 
              onClick={handleSaveLogo} 
              disabled={savingLogo}
              className="px-6 py-2 bg-gray-900 text-white rounded-lg shadow hover:bg-gray-800 transition disabled:opacity-50 h-[42px]"
            >
              {savingLogo ? 'Saving...' : 'Update URL'}
            </button>
          </div>
          {logoUrl && (
            <div className="mt-4 p-4 border rounded-lg bg-gray-50 inline-block">
              <p className="text-xs text-gray-500 mb-2 uppercase font-semibold">Preview</p>
              <img src={logoUrl} alt="Logo Preview" className="h-12 object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
          )}
        </div>

        <ThemeManager />

        {/* Inline Form for Adding/Editing Links */}
        <div id="link-form" className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {editingId ? 'Edit Navigation Link' : 'Add New Link'}
          </h3>
          <form id="navbar-link-form" onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Label</label>
                <input 
                  required 
                  type="text" 
                  value={formData.label} 
                  onChange={(e) => {
                    const newLabel = e.target.value;
                    const slug = '/' + newLabel.toLowerCase().trim().replace(/[\s_]+/g, '-').replace(/[^\w\-]+/g, '').replace(/\-\-+/g, '-');
                    
                    if (!editingId) {
                      setFormData({...formData, label: newLabel, url: slug});
                    } else {
                      setFormData({...formData, label: newLabel});
                    }
                  }}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent focus:bg-white transition-all outline-none" 
                  placeholder="e.g. Destinations"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">URL Path</label>
                <input 
                  required 
                  type="text" 
                  value={formData.url} 
                  onChange={(e) => setFormData({...formData, url: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent focus:bg-white transition-all outline-none" 
                  placeholder="e.g. /destinations"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Position</label>
                <div className="relative">
                  <select 
                    value={formData.position} 
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-gray-900 focus:border-transparent focus:bg-white transition-all outline-none pr-10"
                  >
                    <option value="left">Left (Menu)</option>
                    <option value="right">Right (Menu)</option>
                    <option value="dropdown">Dropdown Menu</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Order Index</label>
                <input 
                  type="number" 
                  value={formData.order_index} 
                  onChange={(e) => setFormData({...formData, order_index: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent focus:bg-white transition-all outline-none" 
                />
              </div>
            </div>

            {formData.position === 'dropdown' && (
              <div className="animate-fade-in-up">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category Header</label>
                <input 
                  type="text" 
                  value={formData.category} 
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-transparent focus:bg-white transition-all outline-none" 
                  placeholder="e.g. EXPLORER L'INDE"
                />
                <p className="text-xs text-gray-500 mt-2 ml-1">Leave empty if this link doesn't belong to a group.</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 mt-4 border-t border-gray-100 pt-6">
              <div className="relative flex items-start">
                <div className="flex h-6 items-center">
                  <input 
                    type="checkbox" 
                    id="is_button"
                    checked={formData.is_button} 
                    onChange={(e) => setFormData({...formData, is_button: e.target.checked})}
                    className="h-5 w-5 rounded border-gray-300 text-gray-900 focus:ring-gray-900 transition-all cursor-pointer"
                  />
                </div>
                <div className="ml-3 text-sm leading-6">
                  <label htmlFor="is_button" className="font-medium text-gray-900 cursor-pointer">Display as Highlighted Button</label>
                  <p className="text-gray-500">e.g. "Parlons de votre voyage"</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={handleCancelEdit} 
                  className="px-6 py-2.5 text-sm font-semibold text-gray-600 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl transition-all"
                >
                  Reset Form
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2.5 text-sm font-semibold bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Save
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Links Management Tables */}
        <div className="space-y-8">
          <div className="mb-2">
            <h3 className="text-lg font-semibold text-gray-800">Navbar Links Configuration</h3>
            <p className="text-gray-500">Configure the public website's navigation bar links here.</p>
          </div>
          
          {loadingLinks ? (
            <p className="text-gray-500">Loading links...</p>
          ) : (
            <div className="space-y-8">
              
              {/* Left Links */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span> Left Menu Links
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b">
                        <th className="px-6 py-4 font-medium">Label</th>
                        <th className="px-6 py-4 font-medium">URL</th>
                        <th className="px-6 py-4 font-medium">Order</th>
                        <th className="px-6 py-4 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-gray-100">
                      {links.filter(l => l.position === 'left').length > 0 ? links.filter(l => l.position === 'left').map((link) => (
                        <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-gray-900">{link.label}</td>
                          <td className="px-6 py-4 text-gray-600">{link.url}</td>
                          <td className="px-6 py-4 text-gray-600">
                            <div className="flex items-center gap-2">
                              <span>{link.order_index}</span>
                              <div className="flex flex-col">
                                <button onClick={() => handleMove(link, 'up')} className="text-gray-400 hover:text-gray-700" title="Move Up">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                                </button>
                                <button onClick={() => handleMove(link, 'down')} className="text-gray-400 hover:text-gray-700" title="Move Down">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" transform="rotate(180 12 12)" /></svg>
                                </button>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right space-x-3">
                            <button onClick={() => handleEditClick(link)} className="text-blue-600 font-medium hover:text-blue-800">Edit</button>
                            <button onClick={() => handleDelete(link.id)} className="text-red-600 font-medium hover:text-red-800">Delete</button>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No left menu links found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Links */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Right Menu Links
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b">
                        <th className="px-6 py-4 font-medium">Label</th>
                        <th className="px-6 py-4 font-medium">URL</th>
                        <th className="px-6 py-4 font-medium">Type</th>
                        <th className="px-6 py-4 font-medium">Order</th>
                        <th className="px-6 py-4 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-gray-100">
                      {links.filter(l => l.position === 'right').length > 0 ? links.filter(l => l.position === 'right').map((link) => (
                        <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-gray-900">{link.label}</td>
                          <td className="px-6 py-4 text-gray-600">{link.url}</td>
                          <td className="px-6 py-4">
                            {link.is_button ? (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-900 text-white">Button</span>
                            ) : (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Link</span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            <div className="flex items-center gap-2">
                              <span>{link.order_index}</span>
                              <div className="flex flex-col">
                                <button onClick={() => handleMove(link, 'up')} className="text-gray-400 hover:text-gray-700" title="Move Up">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                                </button>
                                <button onClick={() => handleMove(link, 'down')} className="text-gray-400 hover:text-gray-700" title="Move Down">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" transform="rotate(180 12 12)" /></svg>
                                </button>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right space-x-3">
                            <button onClick={() => handleEditClick(link)} className="text-blue-600 font-medium hover:text-blue-800">Edit</button>
                            <button onClick={() => handleDelete(link.id)} className="text-red-600 font-medium hover:text-red-800">Delete</button>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No right menu links found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Dropdown Links */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span> Dropdown / Hamburger Menu Links
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b">
                        <th className="px-6 py-4 font-medium">Label</th>
                        <th className="px-6 py-4 font-medium">URL</th>
                        <th className="px-6 py-4 font-medium">Category Header</th>
                        <th className="px-6 py-4 font-medium">Order</th>
                        <th className="px-6 py-4 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-gray-100">
                      {links.filter(l => l.position === 'dropdown').length > 0 ? links.filter(l => l.position === 'dropdown').map((link) => (
                        <tr key={link.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 font-medium text-gray-900">{link.label}</td>
                          <td className="px-6 py-4 text-gray-600">{link.url}</td>
                          <td className="px-6 py-4 text-gray-600">{link.category || '-'}</td>
                          <td className="px-6 py-4 text-gray-600">
                            <div className="flex items-center gap-2">
                              <span>{link.order_index}</span>
                              <div className="flex flex-col">
                                <button onClick={() => handleMove(link, 'up')} className="text-gray-400 hover:text-gray-700" title="Move Up">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                                </button>
                                <button onClick={() => handleMove(link, 'down')} className="text-gray-400 hover:text-gray-700" title="Move Down">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" transform="rotate(180 12 12)" /></svg>
                                </button>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right space-x-3">
                            <button onClick={() => handleEditClick(link)} className="text-blue-600 font-medium hover:text-blue-800">Edit</button>
                            <button onClick={() => handleDelete(link.id)} className="text-red-600 font-medium hover:text-red-800">Delete</button>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No dropdown links found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* Gallery Picker Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Select Logo from Gallery</h3>
                <p className="text-xs text-gray-500 mt-0.5">Click any image to set it as the navbar logo</p>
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
                      className="group relative cursor-pointer border rounded-xl overflow-hidden aspect-video bg-gray-50 hover:ring-2 hover:ring-blue-600 transition shadow-sm hover:shadow-md flex items-center justify-center p-2"
                    >
                      <img
                        src={img.url}
                        alt={img.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-200"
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
                className="px-5 py-2 border rounded-lg text-sm font-medium hover:bg-gray-100 transition text-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
