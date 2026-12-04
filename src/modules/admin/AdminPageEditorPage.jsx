import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowUp,
  FaArrowDown,
  FaPlus,
  FaSave,
  FaEye,
  FaEyeSlash,
  FaTrash,
  FaHistory,
  FaDesktop,
  FaMobileAlt,
  FaPhotoVideo,
  FaUndo,
} from 'react-icons/fa';
import {
  adminDeleteSection,
  adminGetPageDetail,
  adminReorderSections,
  adminRestoreRevision,
  adminSaveSection,
  adminUpdatePage,
} from '../../services/cmsApi';
import MediaPickerModal from './components/MediaPickerModal';
import toast from 'react-hot-toast';

const SECTION_TYPES = [
  'hero',
  'sport_grid',
  'pro_specs',
  'quality_control',
  'fabric_matrix',
  'size_chart',
  'club_partner_cta',
  'process_steps',
  'export_markets',
  'gallery_mosaic',
  'start_order_cta',
  'faq_accordion',
  'rich_text',
  'stats_bar',
  'video_showcase',
  'custom_banner',
];

export default function AdminPageEditorPage() {
  const { id } = useParams();
  const [page, setPage] = useState(null);
  const [sections, setSections] = useState([]);
  const [revisions, setRevisions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [activeTab, setActiveTab] = useState('sections'); // sections | seo | revisions
  const [previewDevice, setPreviewDevice] = useState(null); // null | desktop | mobile
  const [pickerOpen, setPickerOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await adminGetPageDetail(id);
      const p = res?.data?.page;
      const secs = res?.data?.sections || [];
      setPage(p);
      setSections(secs);
      setRevisions(res?.data?.revisions || []);
      if (secs.length && !selectedId) setSelectedId(secs[0]._id);
    } catch (err) {
      toast.error(err.message || 'Failed to load page');
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const activeSection = sections.find((s) => s._id === selectedId) || null;

  const updateLocalSection = (patch) => {
    setSections((prev) => prev.map((s) => (s._id === selectedId ? { ...s, ...patch } : s)));
  };

  const handleSavePageMeta = async (newStatus) => {
    setSaving(true);
    try {
      const payload = {
        title: page.title,
        status: newStatus || page.status,
        scheduledFor: page.scheduledFor || null,
        showInSitemap: page.showInSitemap,
        seo: page.seo || {},
      };
      const res = await adminUpdatePage(page._id, payload);
      setPage(res.data.page);
      toast.success(newStatus === 'published' ? 'Page published live!' : 'Page settings saved');
      load();
    } catch (err) {
      toast.error(err.message || 'Failed to save page');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSection = async () => {
    if (!activeSection) return;
    setSaving(true);
    try {
      await adminSaveSection(page._id, activeSection, activeSection._id);
      toast.success(`Section "${activeSection.sectionKey}" saved`);
      load();
    } catch (err) {
      toast.error(err.message || 'Failed to save section');
    } finally {
      setSaving(false);
    }
  };

  const handleAddSection = async () => {
    try {
      const res = await adminSaveSection(page._id, {
        sectionType: 'custom_banner',
        title: 'New Custom Section',
        subtitle: 'Add section details or pick photography/videos.',
        isVisible: true,
        status: 'published',
      });
      toast.success('Section added');
      await load();
      setSelectedId(res.data.section._id);
    } catch (err) {
      toast.error(err.message || 'Failed to add section');
    }
  };

  const handleMoveSection = async (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    setSections(copy);
    try {
      await adminReorderSections(page._id, copy.map((s) => s._id));
      toast.success('Section order saved');
    } catch (err) {
      toast.error(err.message || 'Reorder failed');
      load();
    }
  };

  const handleToggleVisible = async (sec) => {
    try {
      await adminSaveSection(page._id, { isVisible: !sec.isVisible }, sec._id);
      setSections((prev) => prev.map((s) => (s._id === sec._id ? { ...s, isVisible: !s.isVisible } : s)));
      toast.success(sec.isVisible ? 'Section hidden on storefront' : 'Section visible on storefront');
    } catch (err) {
      toast.error(err.message || 'Toggle failed');
    }
  };

  const handleDeleteSection = async (sec) => {
    if (!window.confirm(`Remove section "${sec.title || sec.sectionKey}"?`)) return;
    try {
      await adminDeleteSection(page._id, sec._id);
      toast.success('Section removed');
      setSelectedId(null);
      load();
    } catch (err) {
      toast.error(err.message || 'Delete failed');
    }
  };

  const handleRestore = async (rev) => {
    if (!window.confirm(`Restore page to version v${rev.versionNumber}?`)) return;
    try {
      await adminRestoreRevision(page._id, rev._id);
      toast.success(`Restored version v${rev.versionNumber}`);
      load();
    } catch (err) {
      toast.error(err.message || 'Restore failed');
    }
  };

  if (!page) return <div className="p-8 text-sm text-slate-500">Loading page builder...</div>;

  const previewUrl = `${window.location.origin}${page.slug === 'home' ? '/' : page.isSystemPage ? `/${page.slug}` : `/p/${page.slug}`}?preview=true`;

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <Link to="/admin/pages" className="h-9 w-9 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600">
            <FaArrowLeft />
          </Link>
          <div>
            <input
              value={page.title}
              onChange={(e) => setPage({ ...page, title: e.target.value })}
              className="text-lg font-bold text-slate-900 bg-transparent border-b border-transparent focus:border-[#4822A5] focus:outline-none"
            />
            <p className="text-xs text-slate-400">Slug: /{page.slug} &bull; Status: <strong className="uppercase">{page.status}</strong></p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewDevice('desktop')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <FaDesktop /> Preview
          </button>
          <button
            type="button"
            onClick={() => handleSavePageMeta('draft')}
            disabled={saving}
            className="px-3.5 py-2 text-xs font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => handleSavePageMeta('published')}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#4822A5] hover:bg-[#3B1B88] text-white"
          >
            <FaSave /> Publish Live
          </button>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        {[
          { key: 'sections', label: `Sections (${sections.length})` },
          { key: 'seo', label: 'Page SEO & Scheduling' },
          { key: 'revisions', label: `Revisions (${revisions.length})` },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === t.key ? 'bg-[#4822A5] text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'sections' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Rail: Reorderable Sections */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 space-y-3 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Page Sections</h2>
              <button
                type="button"
                onClick={handleAddSection}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-[#4822A5]/10 text-[#4822A5] hover:bg-[#4822A5]/20 rounded-lg"
              >
                <FaPlus /> Add Block
              </button>
            </div>

            <div className="space-y-2">
              {sections.map((sec, idx) => (
                <div
                  key={sec._id}
                  onClick={() => setSelectedId(sec._id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-2 ${
                    selectedId === sec._id
                      ? 'border-[#4822A5] bg-[#4822A5]/[0.05]'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{sec.title || sec.sectionKey}</p>
                    <p className="text-[11px] text-slate-400 uppercase">{sec.sectionType}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => handleToggleVisible(sec)}
                      className="p-1.5 text-slate-400 hover:text-slate-700"
                      title={sec.isVisible ? 'Hide section' : 'Show section'}
                    >
                      {sec.isVisible ? <FaEye /> : <FaEyeSlash />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveSection(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                      title="Move up"
                    >
                      <FaArrowUp />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveSection(idx, 1)}
                      disabled={idx === sections.length - 1}
                      className="p-1.5 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                      title="Move down"
                    >
                      <FaArrowDown />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Workspace: Selected Section Form */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            {!activeSection ? (
              <p className="text-sm text-slate-400 py-12 text-center">Select a section on the left or add a new block.</p>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Edit Section: {activeSection.sectionKey}</h3>
                    <p className="text-xs text-slate-400">Changes save directly to database and update storefront sections.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteSection(activeSection)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100"
                  >
                    <FaTrash /> Remove
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Section Type</label>
                    <select
                      value={activeSection.sectionType}
                      onChange={(e) => updateLocalSection({ sectionType: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300 bg-white"
                    >
                      {SECTION_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Badge / Eyebrow Label</label>
                    <input
                      value={activeSection.badge || ''}
                      onChange={(e) => updateLocalSection({ badge: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Section Heading</label>
                  <input
                    value={activeSection.title || ''}
                    onChange={(e) => updateLocalSection({ title: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Subtitle / Summary</label>
                  <textarea
                    rows={2}
                    value={activeSection.subtitle || ''}
                    onChange={(e) => updateLocalSection({ subtitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Body Copy (HTML or Plain Text)</label>
                  <textarea
                    rows={4}
                    value={activeSection.body || ''}
                    onChange={(e) => updateLocalSection({ body: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Primary CTA Label</label>
                    <input
                      value={activeSection.ctaLabel || ''}
                      onChange={(e) => updateLocalSection({ ctaLabel: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Primary CTA URL</label>
                    <input
                      value={activeSection.ctaUrl || ''}
                      onChange={(e) => updateLocalSection({ ctaUrl: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-slate-600">Section Media URLs</label>
                    <button
                      type="button"
                      onClick={() => setPickerOpen(true)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4822A5] hover:underline"
                    >
                      <FaPhotoVideo /> Pick from Cloudinary
                    </button>
                  </div>
                  <div className="space-y-2">
                    {(activeSection.mediaUrls || []).map((url, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          value={url}
                          onChange={(e) => {
                            const next = [...(activeSection.mediaUrls || [])];
                            next[idx] = e.target.value;
                            updateLocalSection({ mediaUrls: next });
                          }}
                          className="flex-1 px-3 py-1.5 text-xs border border-slate-300"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = (activeSection.mediaUrls || []).filter((_, i) => i !== idx);
                            updateLocalSection({ mediaUrls: next });
                          }}
                          className="px-2.5 py-1.5 text-xs text-red-600 border border-red-200"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveSection}
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4822A5] hover:bg-[#3B1B88] text-white text-xs font-semibold"
                  >
                    <FaSave /> Save Section Changes
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === 'seo' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-3xl space-y-4">
          <h2 className="text-base font-bold text-slate-900">SEO Metadata &amp; Publishing Schedule</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Meta Title</label>
            <input
              value={page.seo?.metaTitle || ''}
              onChange={(e) => setPage({ ...page, seo: { ...(page.seo || {}), metaTitle: e.target.value } })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Meta Description</label>
            <textarea
              rows={3}
              value={page.seo?.metaDescription || ''}
              onChange={(e) => setPage({ ...page, seo: { ...(page.seo || {}), metaDescription: e.target.value } })}
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Open Graph Image URL</label>
              <input
                value={page.seo?.ogImage || ''}
                onChange={(e) => setPage({ ...page, seo: { ...(page.seo || {}), ogImage: e.target.value } })}
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Schedule Publish Date</label>
              <input
                type="datetime-local"
                value={page.scheduledFor ? new Date(page.scheduledFor).toISOString().slice(0, 16) : ''}
                onChange={(e) => setPage({ ...page, scheduledFor: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={page.showInSitemap !== false}
              onChange={(e) => setPage({ ...page, showInSitemap: e.target.checked })}
            />
            Include this page in `/sitemap.xml`
          </label>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleSavePageMeta()}
              className="px-5 py-2.5 bg-[#4822A5] text-white text-xs font-semibold"
            >
              Save SEO Settings
            </button>
          </div>
        </div>
      )}

      {activeTab === 'revisions' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FaHistory className="text-[#4822A5]" /> Version History
          </h2>
          {revisions.length === 0 ? (
            <p className="text-sm text-slate-400">No revisions saved yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {revisions.map((r) => (
                <div key={r._id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      v{r.versionNumber} &mdash; {r.note}
                    </p>
                    <p className="text-xs text-slate-400">
                      By {r.createdByEmail} on {new Date(r.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRestore(r)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-300 hover:bg-slate-50"
                  >
                    <FaUndo /> Restore
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Live Preview Overlay (Desktop / Mobile) */}
      {previewDevice && (
        <div className="fixed inset-0 z-50 bg-black/70 flex flex-col p-4">
          <div className="bg-white rounded-t-2xl px-4 py-3 flex items-center justify-between border-b border-slate-200">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPreviewDevice('desktop')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${previewDevice === 'desktop' ? 'bg-[#4822A5] text-white' : 'bg-slate-100 text-slate-700'}`}
              >
                <FaDesktop className="inline mr-1" /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('mobile')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${previewDevice === 'mobile' ? 'bg-[#4822A5] text-white' : 'bg-slate-100 text-slate-700'}`}
              >
                <FaMobileAlt className="inline mr-1" /> Mobile (390px)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setPreviewDevice(null)}
              className="px-4 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded-lg"
            >
              Close Preview
            </button>
          </div>
          <div className="flex-1 bg-slate-200 rounded-b-2xl flex items-center justify-center p-4 overflow-hidden">
            <iframe
              title="Page Preview"
              src={previewUrl}
              className={`bg-white h-full border border-slate-300 shadow-2xl transition-all ${
                previewDevice === 'mobile' ? 'w-[390px] rounded-2xl' : 'w-full rounded-lg'
              }`}
            />
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(url) => {
          if (activeSection) {
            updateLocalSection({ mediaUrls: [...(activeSection.mediaUrls || []), url] });
          }
        }}
      />
    </div>
  );
}
