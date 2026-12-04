import React, { useEffect, useState } from 'react';
import { FaExternalLinkAlt, FaPlus, FaTrash } from 'react-icons/fa';
import {
  adminCreateRedirect,
  adminDeleteRedirect,
  adminGetSeoAudit,
  adminListRedirects,
  getApiBase,
} from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminSeoPage() {
  const [audit, setAudit] = useState(null);
  const [redirects, setRedirects] = useState([]);
  const [form, setForm] = useState({ fromPath: '', toPath: '/', statusCode: 301, note: '' });

  const load = async () => {
    try {
      const [auditRes, redirRes] = await Promise.all([adminGetSeoAudit(), adminListRedirects()]);
      setAudit(auditRes?.data || null);
      setRedirects(redirRes?.data?.redirects || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load SEO audit');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAddRedirect = async (e) => {
    e.preventDefault();
    try {
      await adminCreateRedirect(form);
      toast.success('Redirect saved');
      setForm({ fromPath: '', toPath: '/', statusCode: 301, note: '' });
      load();
    } catch (err) {
      toast.error(err.message || 'Failed to add redirect');
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminDeleteRedirect(id);
      toast.success('Redirect deleted');
      load();
    } catch (err) {
      toast.error(err.message || 'Delete failed');
    }
  };

  const apiBase = getApiBase();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">SEO Audit, Sitemap &amp; 301 Redirects</h1>
          <p className="text-sm text-slate-500">Monitor metadata coverage across pages/products and manage URL redirects.</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={`${apiBase}/sitemap.xml`} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50">
            sitemap.xml <FaExternalLinkAlt className="inline ml-1" />
          </a>
          <a href={`${apiBase}/robots.txt`} target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50">
            robots.txt <FaExternalLinkAlt className="inline ml-1" />
          </a>
        </div>
      </div>

      {audit?.missingSeo && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(audit.missingSeo).map(([k, count]) => (
            <div key={k} className="bg-white border border-slate-200 rounded-2xl p-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Missing Meta ({k})</p>
              <p className={`text-2xl font-bold mt-1 ${count > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>{count}</p>
            </div>
          ))}
        </div>
      )}

      {/* 301/302 Redirect Manager */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900">URL Redirect Rules ({redirects.length})</h2>
        <form onSubmit={handleAddRedirect} className="grid grid-cols-1 sm:grid-cols-6 gap-3 items-end">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">From Path</label>
            <input required value={form.fromPath} onChange={(e) => setForm({ ...form, fromPath: e.target.value })} placeholder="/old-jerseys" className="w-full px-3 py-2 text-sm border border-slate-300 font-mono" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Target Path / URL</label>
            <input required value={form.toPath} onChange={(e) => setForm({ ...form, toPath: e.target.value })} placeholder="/custom-football-uniforms" className="w-full px-3 py-2 text-sm border border-slate-300 font-mono" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">HTTP Code</label>
            <select value={form.statusCode} onChange={(e) => setForm({ ...form, statusCode: Number(e.target.value) })} className="w-full px-3 py-2 text-sm border border-slate-300 bg-white">
              <option value={301}>301 Permanent</option>
              <option value={302}>302 Temporary</option>
            </select>
          </div>
          <button type="submit" className="py-2.5 px-4 bg-[#4822A5] text-white text-xs font-semibold flex items-center justify-center gap-1">
            <FaPlus /> Add Rule
          </button>
        </form>

        <div className="divide-y divide-slate-100">
          {redirects.map((r) => (
            <div key={r._id} className="py-3 flex items-center justify-between gap-4 text-sm">
              <div className="font-mono text-xs">
                <span className="text-slate-900 font-semibold">{r.fromPath}</span> &rarr; <span className="text-[#4822A5]">{r.toPath}</span>
                <span className="ml-2 px-2 py-0.5 rounded bg-slate-100 text-slate-600">{r.statusCode}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span>{r.hitsCount || 0} hits</span>
                <button type="button" onClick={() => handleDelete(r._id)} className="text-red-600 hover:underline">
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
