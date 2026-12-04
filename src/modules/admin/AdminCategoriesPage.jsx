import React, { useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaPhotoVideo } from 'react-icons/fa';
import {
  adminCreateCategory,
  adminDeleteCategory,
  adminListCategories,
  adminUpdateCategory,
} from '../../services/cmsApi';
import MediaPickerModal from './components/MediaPickerModal';
import toast from 'react-hot-toast';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '', thumbnailUrl: '', bannerUrl: '', heroBadge: '', status: 'published', sortOrder: 1 });
  const [pickerTarget, setPickerTarget] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminListCategories();
      setCategories(res?.data?.categories || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openModal = (cat = null) => {
    if (cat) {
      setEditing(cat);
      setForm({
        name: cat.name || '',
        slug: cat.slug || '',
        description: cat.description || cat.featured?.description || '',
        thumbnailUrl: cat.thumbnailUrl || cat.featured?.image || '',
        bannerUrl: cat.bannerUrl || '',
        heroBadge: cat.heroBadge || '',
        status: cat.status || 'published',
        sortOrder: cat.sortOrder || 1,
      });
    } else {
      setEditing('new');
      setForm({ name: '', slug: '', description: '', thumbnailUrl: '', bannerUrl: '', heroBadge: '', status: 'published', sortOrder: categories.length + 1 });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editing === 'new') {
        await adminCreateCategory(form);
        toast.success('Sport category created');
      } else {
        await adminUpdateCategory(editing._id, form);
        toast.success('Sport category updated');
      }
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.message || 'Failed to save category');
    }
  };

  const handleDelete = async (c) => {
    if (!window.confirm(`Archive category "${c.name}"?`)) return;
    try {
      await adminDeleteCategory(c._id);
      toast.success('Category archived');
      load();
    } catch (err) {
      toast.error(err.message || 'Failed to delete');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Sports &amp; Categories ({categories.length})</h1>
          <p className="text-sm text-slate-500">Organize sports verticals, banners, sorting order, and featured metadata.</p>
        </div>
        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#4822A5] hover:bg-[#3B1B88] text-white"
        >
          <FaPlus /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-full py-12 text-center text-sm text-slate-400">Loading categories...</div>
        ) : (
          categories.map((c) => (
            <div key={c._id} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-4 shadow-xs">
              <div className="flex items-start gap-3">
                <img
                  src={c.thumbnailUrl || c.featured?.image || '/placeholder-uniform.png'}
                  alt={c.name}
                  className="h-14 w-14 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-900 truncate">{c.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${c.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      {c.status || 'published'}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-400">/{c.slug} &bull; {(c.products || []).length} models</p>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{c.description || c.featured?.description}</p>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button type="button" onClick={() => openModal(c)} className="px-3 py-1.5 text-xs font-semibold bg-[#4822A5]/10 text-[#4822A5]">
                  <FaEdit className="inline mr-1" /> Edit
                </button>
                <button type="button" onClick={() => handleDelete(c)} className="px-3 py-1.5 text-xs font-semibold bg-red-50 text-red-600">
                  <FaTrash />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 w-full max-w-lg space-y-4 shadow-xl">
            <h2 className="text-lg font-bold text-slate-900">{editing === 'new' ? 'New Sport Category' : `Edit ${editing.name}`}</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Slug</label>
                <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 font-mono" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 bg-white">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Sort Order</label>
                <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-semibold text-slate-600">Thumbnail URL</label>
                <button type="button" onClick={() => setPickerTarget('thumbnailUrl')} className="text-xs font-semibold text-[#4822A5] hover:underline">
                  <FaPhotoVideo className="inline mr-1" /> Pick Image
                </button>
              </div>
              <input value={form.thumbnailUrl} onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-xs font-semibold border border-slate-300">Cancel</button>
              <button type="submit" className="px-5 py-2 text-xs font-semibold bg-[#4822A5] text-white">Save</button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal
        isOpen={Boolean(pickerTarget)}
        onClose={() => setPickerTarget('')}
        onSelect={(url) => setForm((f) => ({ ...f, [pickerTarget]: url }))}
      />
    </div>
  );
}
