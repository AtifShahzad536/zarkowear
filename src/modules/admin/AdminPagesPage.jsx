import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaExternalLinkAlt, FaGlobe, FaFileAlt } from 'react-icons/fa';
import { adminCreatePage, adminDeletePage, adminListPages } from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminPagesPage() {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', slug: '', template: 'content', status: 'draft' });
  const navigate = useNavigate();

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminListPages();
      setPages(res?.data?.items || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load pages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await adminCreatePage(form);
      toast.success('Page created');
      setShowModal(false);
      setForm({ title: '', slug: '', template: 'content', status: 'draft' });
      navigate(`/admin/pages/${res.data.page._id}`);
    } catch (err) {
      toast.error(err.message || 'Failed to create page');
    }
  };

  const handleDelete = async (page) => {
    if (!window.confirm(`Delete page "${page.title}"?`)) return;
    try {
      await adminDeletePage(page._id);
      toast.success('Page removed');
      load();
    } catch (err) {
      toast.error(err.message || 'Could not delete page');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pages &amp; Section Builder</h1>
          <p className="text-sm text-slate-500">
            Manage dynamic page sections, headlines, SEO tags, scheduling, and live storefront layouts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#4822A5] hover:bg-[#3B1B88] text-white text-xs font-semibold rounded-xl"
        >
          <FaPlus /> Create New Page
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4">Page Title</th>
                <th className="py-3.5 px-4">Route</th>
                <th className="py-3.5 px-4">Template</th>
                <th className="py-3.5 px-4">Sections</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">Loading pages...</td>
                </tr>
              ) : pages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No pages created yet.</td>
                </tr>
              ) : (
                pages.map((p) => {
                  const publicHref = p.slug === 'home' ? '/' : p.isSystemPage ? `/${p.slug}` : `/p/${p.slug}`;
                  return (
                    <tr key={p._id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <FaFileAlt className="text-[#4822A5] shrink-0" />
                          <div>
                            <p className="font-semibold text-slate-900">{p.title}</p>
                            {p.isSystemPage && (
                              <span className="text-[10px] font-semibold uppercase text-slate-400">System Route</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{publicHref}</td>
                      <td className="py-3.5 px-4 capitalize text-xs text-slate-600">{p.template}</td>
                      <td className="py-3.5 px-4 text-xs font-medium text-slate-700">{p.sectionCount ?? 0} sections</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                            p.status === 'published'
                              ? 'bg-emerald-50 text-emerald-700'
                              : p.status === 'scheduled'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <FaGlobe className="text-[10px]" />
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <a
                            href={publicHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900"
                            title="Open live page"
                          >
                            <FaExternalLinkAlt className="text-xs" />
                          </a>
                          <Link
                            to={`/admin/pages/${p._id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4822A5]/10 text-[#4822A5] hover:bg-[#4822A5]/20 text-xs font-semibold"
                          >
                            <FaEdit /> Build
                          </Link>
                          {!p.isSystemPage && (
                            <button
                              type="button"
                              onClick={() => handleDelete(p)}
                              className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                              title="Delete page"
                            >
                              <FaTrash className="text-xs" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-slate-200 p-6 w-full max-w-md space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-slate-900">Create Dynamic Page</h2>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Page Title</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Custom Track & Field Uniforms"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">URL Slug (optional)</label>
              <input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="track-field-uniforms"
                className="w-full px-3 py-2 text-sm border border-slate-300"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Template</label>
                <select
                  value={form.template}
                  onChange={(e) => setForm({ ...form, template: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 bg-white"
                >
                  <option value="content">Content Page</option>
                  <option value="landing">Campaign Landing</option>
                  <option value="faq">FAQ Layout</option>
                  <option value="legal">Legal Document</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 bg-white"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-xs font-semibold border border-slate-300 text-slate-700"
              >
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#4822A5] text-white">
                Create &amp; Open Builder
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
