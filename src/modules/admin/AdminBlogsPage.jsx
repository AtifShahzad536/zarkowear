import React, { useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaPhotoVideo } from 'react-icons/fa';
import {
  adminCreateBlogV1,
  adminDeleteBlogV1,
  adminListBlogsV1,
  adminUpdateBlogV1,
} from '../../services/cmsApi';
import MediaPickerModal from './components/MediaPickerModal';
import toast from 'react-hot-toast';

const EMPTY_BLOG = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: '',
  categoryName: 'Manufacturing & Gear',
  tags: '',
  status: 'published',
  featured: false,
};

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_BLOG);
  const [pickerOpen, setPickerOpen] = useState(false);

  const load = async () => {
    try {
      const res = await adminListBlogsV1({ limit: 50 });
      setBlogs(res?.data?.blogs || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load articles');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openModal = (b = null) => {
    if (b) {
      setEditing(b);
      setForm({
        title: b.title || '',
        slug: b.slug || '',
        excerpt: b.excerpt || '',
        content: b.content || '',
        coverImage: b.coverImage || '',
        categoryName: b.categoryName || 'Manufacturing & Gear',
        tags: Array.isArray(b.tags) ? b.tags.join(', ') : b.tags || '',
        status: b.status || 'published',
        featured: Boolean(b.featured),
      });
    } else {
      setEditing('new');
      setForm(EMPTY_BLOG);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editing === 'new') {
        await adminCreateBlogV1(form);
        toast.success('Article created');
      } else {
        await adminUpdateBlogV1(editing._id, form);
        toast.success('Article updated');
      }
      setEditing(null);
      load();
    } catch (err) {
      toast.error(err.message || 'Save failed');
    }
  };

  const handleDelete = async (b) => {
    if (!window.confirm(`Delete article "${b.title}"?`)) return;
    try {
      await adminDeleteBlogV1(b._id);
      toast.success('Article removed');
      load();
    } catch (err) {
      toast.error(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Blog &amp; Production Journal ({blogs.length})</h1>
          <p className="text-sm text-slate-500">Publish sportswear sizing guides, factory notes, and team spotlights.</p>
        </div>
        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#4822A5] text-white"
        >
          <FaPlus /> Write Article
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {blogs.map((b) => (
          <div key={b._id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs">
            <div>
              {b.coverImage && <img src={b.coverImage} alt={b.title} className="w-full h-36 object-cover bg-slate-100" />}
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#4822A5]">{b.categoryName || 'Manufacturing'}</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 capitalize font-semibold text-slate-600">{b.status || 'published'}</span>
                </div>
                <h3 className="font-bold text-slate-900 line-clamp-2">{b.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{b.excerpt}</p>
              </div>
            </div>
            <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span>{b.viewsCount || 0} views</span>
              <div className="space-x-2">
                <button type="button" onClick={() => openModal(b)} className="px-2.5 py-1 bg-[#4822A5]/10 text-[#4822A5] font-semibold">
                  <FaEdit className="inline mr-1" /> Edit
                </button>
                <button type="button" onClick={() => handleDelete(b)} className="px-2.5 py-1 bg-red-50 text-red-600 font-semibold">
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-4">
            <h2 className="text-lg font-bold text-slate-900">{editing === 'new' ? 'Write New Article' : 'Edit Article'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Title</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
                <input value={form.categoryName} onChange={(e) => setForm({ ...form, categoryName: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 bg-white">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Tags (comma separated)</label>
                <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-semibold text-slate-600">Cover Image URL</label>
                <button type="button" onClick={() => setPickerOpen(true)} className="text-xs font-semibold text-[#4822A5]">
                  <FaPhotoVideo className="inline mr-1" /> Pick Image
                </button>
              </div>
              <input value={form.coverImage} onChange={(e) => setForm({ ...form, coverImage: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Excerpt</label>
              <textarea required rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Content (HTML / Rich Copy)</label>
              <textarea required rows={7} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 font-mono" />
            </div>

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-xs font-semibold border border-slate-300">Cancel</button>
              <button type="submit" className="px-5 py-2 text-xs font-semibold bg-[#4822A5] text-white">Save Article</button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal isOpen={pickerOpen} onClose={() => setPickerOpen(false)} onSelect={(url) => setForm((f) => ({ ...f, coverImage: url }))} />
    </div>
  );
}
