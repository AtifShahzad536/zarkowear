import React, { useEffect, useState } from 'react';
import { FaSave, FaPhotoVideo } from 'react-icons/fa';
import {
  adminGetHomeSettings,
  adminGetSettings,
  adminUpdateHomeSettings,
  adminUpdateSettings,
} from '../../services/cmsApi';
import MediaPickerModal from './components/MediaPickerModal';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [home, setHome] = useState(null);
  const [tab, setTab] = useState('company');
  const [pickerTarget, setPickerTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([adminGetSettings(), adminGetHomeSettings()])
      .then(([sRes, hRes]) => {
        setSettings(sRes?.data?.settings || {});
        setHome(hRes?.data?.settings || {});
      })
      .catch((err) => toast.error(err.message || 'Failed to load settings'));
  }, []);

  if (!settings || !home) return <div className="p-8 text-sm text-slate-400">Loading global settings...</div>;

  const updateGroup = (group, field, val) => {
    setSettings((prev) => ({ ...prev, [group]: { ...(prev[group] || {}), [field]: val } }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await Promise.all([adminUpdateSettings(settings), adminUpdateHomeSettings(home)]);
      toast.success('All website settings saved live');
    } catch (err) {
      toast.error(err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Website &amp; Storefront Settings</h1>
          <p className="text-sm text-slate-500">Control global branding, announcement bar, contact desk, SEO defaults, and homepage media.</p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4822A5] hover:bg-[#3B1B88] text-white text-xs font-semibold rounded-xl"
        >
          <FaSave /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { k: 'company', label: 'Company & Factory' },
          { k: 'branding', label: 'Logos & Announcement' },
          { k: 'contact', label: 'Contact & DDP Terms' },
          { k: 'seo', label: 'Global SEO & Analytics' },
          { k: 'home', label: 'Homepage Hero & Features' },
        ].map((t) => (
          <button
            key={t.k}
            type="button"
            onClick={() => setTab(t.k)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl border ${
              tab === t.k ? 'bg-[#4822A5] text-white border-[#4822A5]' : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-4xl space-y-4">
        {tab === 'company' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Brand Name</label>
              <input value={settings.company?.brandName || ''} onChange={(e) => updateGroup('company', 'brandName', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Legal Company Name</label>
              <input value={settings.company?.legalName || ''} onChange={(e) => updateGroup('company', 'legalName', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">Tagline</label>
              <input value={settings.company?.tagline || ''} onChange={(e) => updateGroup('company', 'tagline', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Factory Location</label>
              <input value={settings.company?.factoryCity || ''} onChange={(e) => updateGroup('company', 'factoryCity', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Primary Delivery Market</label>
              <input value={settings.company?.primaryMarket || ''} onChange={(e) => updateGroup('company', 'primaryMarket', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
          </div>
        )}

        {tab === 'branding' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-600">Header Logo URL</label>
                  <button type="button" onClick={() => setPickerTarget('logoUrl')} className="text-xs font-semibold text-[#4822A5]">
                    <FaPhotoVideo className="inline mr-1" /> Pick
                  </button>
                </div>
                <input value={settings.branding?.logoUrl || ''} onChange={(e) => updateGroup('branding', 'logoUrl', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-600">Default OG Image URL</label>
                  <button type="button" onClick={() => setPickerTarget('ogDefaultImage')} className="text-xs font-semibold text-[#4822A5]">
                    <FaPhotoVideo className="inline mr-1" /> Pick
                  </button>
                </div>
                <input value={settings.branding?.ogDefaultImage || ''} onChange={(e) => updateGroup('branding', 'ogDefaultImage', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
            </div>
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={settings.announcementBar?.enabled !== false}
                  onChange={(e) => updateGroup('announcementBar', 'enabled', e.target.checked)}
                />
                Show Top Announcement Ribbon
              </label>
              <input
                value={settings.announcementBar?.leftText || ''}
                onChange={(e) => updateGroup('announcementBar', 'leftText', e.target.value)}
                placeholder="Top ribbon text"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
          </div>
        )}

        {tab === 'contact' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Sales Email</label>
              <input value={settings.contactInfo?.email || ''} onChange={(e) => updateGroup('contactInfo', 'email', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">WhatsApp Number</label>
              <input value={settings.contactInfo?.whatsapp || ''} onChange={(e) => updateGroup('contactInfo', 'whatsapp', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">Factory Street Address</label>
              <input value={settings.contactInfo?.address || ''} onChange={(e) => updateGroup('contactInfo', 'address', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Default MOQ</label>
              <input value={settings.manufacturingInfo?.moqDefault || ''} onChange={(e) => updateGroup('manufacturingInfo', 'moqDefault', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Production Lead Time</label>
              <input value={settings.manufacturingInfo?.productionLeadTime || ''} onChange={(e) => updateGroup('manufacturingInfo', 'productionLeadTime', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
          </div>
        )}

        {tab === 'seo' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Default Meta Title</label>
              <input value={settings.seoDefaults?.defaultTitle || ''} onChange={(e) => updateGroup('seoDefaults', 'defaultTitle', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Default Meta Description</label>
              <textarea rows={2} value={settings.seoDefaults?.defaultDescription || ''} onChange={(e) => updateGroup('seoDefaults', 'defaultDescription', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">robots.txt Content</label>
              <textarea rows={4} value={settings.seoDefaults?.robotsTxt || ''} onChange={(e) => updateGroup('seoDefaults', 'robotsTxt', e.target.value)} className="w-full px-3 py-2 text-xs border border-slate-300 font-mono" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Google Analytics ID</label>
                <input value={settings.seoDefaults?.googleAnalyticsId || ''} onChange={(e) => updateGroup('seoDefaults', 'googleAnalyticsId', e.target.value)} placeholder="G-XXXXXXXXXX" className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Meta Pixel ID</label>
                <input value={settings.seoDefaults?.facebookPixelId || ''} onChange={(e) => updateGroup('seoDefaults', 'facebookPixelId', e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
            </div>
          </div>
        )}

        {tab === 'home' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-6">
              <label className="inline-flex items-center gap-2 text-sm font-medium">
                <input type="checkbox" checked={home.customBuilderEnabled !== false} onChange={(e) => setHome({ ...home, customBuilderEnabled: e.target.checked })} />
                Enable 3D Uniform Builder
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-medium">
                <input type="checkbox" checked={home.splashEnabled !== false} onChange={(e) => setHome({ ...home, splashEnabled: e.target.checked })} />
                Enable Splash Sequence
              </label>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-semibold text-slate-600">Hero Carousel Slides (1 URL per line)</label>
                <button type="button" onClick={() => setPickerTarget('heroImageAdd')} className="text-xs font-semibold text-[#4822A5]">
                  <FaPhotoVideo className="inline mr-1" /> Append Image
                </button>
              </div>
              <textarea
                rows={4}
                value={(home.heroImages || []).join('\n')}
                onChange={(e) => setHome({ ...home, heroImages: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) })}
                className="w-full px-3 py-2 text-xs border border-slate-300 font-mono"
              />
            </div>
          </div>
        )}
      </div>

      <MediaPickerModal
        isOpen={Boolean(pickerTarget)}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (pickerTarget === 'heroImageAdd') {
            setHome((h) => ({ ...h, heroImages: [...(h.heroImages || []), url] }));
          } else if (pickerTarget) {
            updateGroup('branding', pickerTarget, url);
          }
        }}
      />
    </div>
  );
}
