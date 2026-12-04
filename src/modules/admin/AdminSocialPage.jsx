import React, { useEffect, useState } from 'react';
import { FaPlus, FaTrash, FaSave } from 'react-icons/fa';
import {
  adminCreateSocialLink,
  adminDeleteSocialLink,
  adminListSocialLinks,
  adminUpdateSocialLink,
} from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminSocialPage() {
  const [links, setLinks] = useState([]);
  const [form, setForm] = useState({ platform: 'instagram', label: 'Instagram', handle: '', url: '', placement: 'all' });

  const load = async () => {
    try {
      const res = await adminListSocialLinks();
      setLinks(res?.data?.links || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load social links');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await adminCreateSocialLink(form);
      toast.success('Social channel added');
      setForm({ platform: 'instagram', label: '', handle: '', url: '', placement: 'all' });
      load();
    } catch (err) {
      toast.error(err.message || 'Failed to add');
    }
  };

  const handleSaveRow = async (link) => {
    try {
      await adminUpdateSocialLink(link._id, link);
      toast.success(`Saved ${link.label}`);
      load();
    } catch (err) {
      toast.error(err.message || 'Save failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this social channel?')) return;
    try {
      await adminDeleteSocialLink(id);
      toast.success('Removed');
      load();
    } catch (err) {
      toast.error(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Social Media Channels</h1>
        <p className="text-sm text-slate-500">Manage floating hero, header, footer, and contact social buttons plus click analytics.</p>
      </div>

      <form onSubmit={handleCreate} className="bg-white border border-slate-200 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-6 gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Platform</label>
          <select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 bg-white">
            {['facebook', 'instagram', 'whatsapp', 'email', 'youtube', 'tiktok', 'linkedin', 'x', 'custom'].map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Label</label>
          <input required value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="Instagram" className="w-full px-3 py-2 text-sm border border-slate-300" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-600 mb-1">URL / mailto</label>
          <input required value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://instagram.com/..." className="w-full px-3 py-2 text-sm border border-slate-300" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Placement</label>
          <select value={form.placement} onChange={(e) => setForm({ ...form, placement: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 bg-white">
            <option value="all">All Areas</option>
            <option value="hero">Hero Floating</option>
            <option value="footer">Footer</option>
            <option value="contact">Contact</option>
          </select>
        </div>
        <button type="submit" className="py-2.5 px-4 bg-[#4822A5] text-white text-xs font-semibold flex items-center justify-center gap-1">
          <FaPlus /> Add
        </button>
      </form>

      <div className="space-y-3">
        {links.map((link, idx) => (
          <div key={link._id} className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-2">
              <span className="text-xs font-bold uppercase text-[#4822A5]">{link.platform}</span>
              <p className="text-[11px] text-slate-400">{link.clicksCount || 0} tracked clicks</p>
            </div>
            <div className="md:col-span-3">
              <input
                value={link.label}
                onChange={(e) => setLinks((prev) => prev.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)))}
                className="w-full px-3 py-1.5 text-sm border border-slate-300"
              />
            </div>
            <div className="md:col-span-4">
              <input
                value={link.url}
                onChange={(e) => setLinks((prev) => prev.map((x, i) => (i === idx ? { ...x, url: e.target.value } : x)))}
                className="w-full px-3 py-1.5 text-sm border border-slate-300 font-mono"
              />
            </div>
            <div className="md:col-span-1">
              <label className="inline-flex items-center gap-1 text-xs">
                <input
                  type="checkbox"
                  checked={link.isActive}
                  onChange={(e) => setLinks((prev) => prev.map((x, i) => (i === idx ? { ...x, isActive: e.target.checked } : x)))}
                />
                On
              </label>
            </div>
            <div className="md:col-span-2 flex justify-end gap-2">
              <button type="button" onClick={() => handleSaveRow(link)} className="px-3 py-1.5 text-xs font-semibold bg-[#4822A5]/10 text-[#4822A5]">
                <FaSave />
              </button>
              <button type="button" onClick={() => handleDelete(link._id)} className="px-3 py-1.5 text-xs font-semibold bg-red-50 text-red-600">
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
