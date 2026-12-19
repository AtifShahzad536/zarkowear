import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaDownload, FaPhotoVideo, FaStar } from 'react-icons/fa';
import {
  adminBulkProducts,
  adminCreateProduct,
  adminDeleteProduct,
  adminListCategories,
  adminListProducts,
  adminUpdateProduct,
  getApiBase,
} from '../../services/cmsApi';
import MediaPickerModal from './components/MediaPickerModal';
import toast from 'react-hot-toast';

const EMPTY_FORM = {
  name: '',
  categorySlug: 'football',
  sku: '',
  shortDescription: '',
  description: '',
  fabricSpec: '',
  gsmWeight: '',
  moq: 1,
  leadTimeDays: '15–25 days',
  primaryImage: '',
  isFeatured: false,
  status: 'published',
};

export default function AdminProductsPage() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({ page: 1, total: 0, totalPages: 1 });
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [editing, setEditing] = useState(null); // null | product object
  const [form, setForm] = useState(EMPTY_FORM);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 25 };
      if (q.trim()) params.q = q.trim();
      if (categoryFilter) params.category = categoryFilter;
      if (statusFilter) params.status = statusFilter;
      const [prodRes, catRes] = await Promise.all([adminListProducts(params), adminListCategories()]);
      setProducts(prodRes?.data?.items || []);
      setMeta(prodRes?.meta || { page: 1, total: 0, totalPages: 1 });
      setCategories(catRes?.data?.categories || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(1);
  }, [categoryFilter, statusFilter]);

  const openModal = (prod = null) => {
    if (prod) {
      setEditing(prod);
      setForm({
        name: prod.name || '',
        categorySlug: prod.categorySlug || 'football',
        sku: prod.sku || '',
        shortDescription: prod.shortDescription || '',
        description: prod.description || '',
        fabricSpec: prod.fabricSpec || '',
        gsmWeight: prod.gsmWeight || '',
        moq: prod.moq ?? 1,
        leadTimeDays: prod.leadTimeDays || '15–25 days',
        primaryImage: prod.primaryImage || '',
        isFeatured: Boolean(prod.isFeatured),
        status: prod.status || 'published',
      });
    } else {
      setEditing('new');
      setForm(EMPTY_FORM);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editing === 'new') {
        await adminCreateProduct(form);
        toast.success('Product created & synced to catalog');
      } else {
        await adminUpdateProduct(editing._id, form);
        toast.success('Product updated');
      }
      setEditing(null);
      load(meta.page);
    } catch (err) {
      toast.error(err.message || 'Save failed');
    }
  };

  const handleDelete = async (p) => {
    if (!window.confirm(`Archive product "${p.name}"?`)) return;
    try {
      await adminDeleteProduct(p._id);
      toast.success('Product archived');
      load(meta.page);
    } catch (err) {
      toast.error(err.message || 'Delete failed');
    }
  };

  const handleBulk = async (action, status) => {
    if (!selectedIds.length) return;
    try {
      await adminBulkProducts({ ids: selectedIds, action, status });
      toast.success(`Updated ${selectedIds.length} item(s)`);
      setSelectedIds([]);
      load(meta.page);
    } catch (err) {
      toast.error(err.message || 'Bulk action failed');
    }
  };

  const handleExportCsv = () => {
    window.open(`${getApiBase()}/api/v1/admin/products/export/csv`, '_blank');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Products Catalog ({meta.total})</h1>
          <p className="text-sm text-slate-500">Manage all normalized uniforms, fabric specs, MOQ, and media galleries.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
          >
            <FaDownload /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => openModal(null)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#4822A5] hover:bg-[#3B1B88] text-white"
          >
            <FaPlus /> Add Product
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load(1)}
          placeholder="Search product name, SKU, description..."
          className="flex-1 min-w-[200px] px-3 py-2 text-sm border border-slate-300"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 bg-white"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 bg-white"
        >
          <option value="">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
        <button type="button" onClick={() => load(1)} className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold">
          Filter
        </button>
      </div>

      {selectedIds.length > 0 && (
        <div className="bg-[#4822A5] text-white px-4 py-2.5 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="font-semibold">{selectedIds.length} product(s) selected</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => handleBulk('status', 'published')} className="px-3 py-1 bg-white/15 rounded-lg hover:bg-white/25">
              Publish
            </button>
            <button type="button" onClick={() => handleBulk('status', 'draft')} className="px-3 py-1 bg-white/15 rounded-lg hover:bg-white/25">
              Set Draft
            </button>
            <button type="button" onClick={() => handleBulk('feature')} className="px-3 py-1 bg-white/15 rounded-lg hover:bg-white/25">
              Mark Featured
            </button>
            <button type="button" onClick={() => handleBulk('delete')} className="px-3 py-1 bg-red-500 rounded-lg hover:bg-red-600">
              Archive Selected
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={products.length > 0 && selectedIds.length === products.length}
                    onChange={(e) => setSelectedIds(e.target.checked ? products.map((p) => p._id) : [])}
                  />
                </th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">SKU / MOQ</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-400">Loading catalog...</td></tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(p._id)}
                        onChange={(e) =>
                          setSelectedIds((prev) =>
                            e.target.checked ? [...prev, p._id] : prev.filter((id) => id !== p._id),
                          )
                        }
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.primaryImage || '/placeholder-uniform.png'}
                          alt={p.name}
                          className="h-11 w-11 rounded-lg object-cover bg-slate-100 border border-slate-200 shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                            {p.name}
                            {p.isFeatured && <FaStar className="text-amber-500 text-xs" title="Featured" />}
                          </p>
                          <p className="text-xs text-slate-400 line-clamp-1 max-w-xs">{p.shortDescription || p.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 capitalize text-xs font-medium text-slate-700">{p.categorySlug}</td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      <span className="font-mono">{p.sku}</span> &bull; {p.moq > 1 ? `MOQ ${p.moq}` : 'No Min (10 sets)'}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                        p.status === 'published' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button type="button" onClick={() => openModal(p)} className="px-2.5 py-1.5 text-xs font-semibold bg-[#4822A5]/10 text-[#4822A5]">
                        <FaEdit className="inline mr-1" /> Edit
                      </button>
                      <button type="button" onClick={() => handleDelete(p)} className="px-2.5 py-1.5 text-xs font-semibold bg-red-50 text-red-600">
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <span>Page {meta.page} of {meta.totalPages}</span>
          <div className="space-x-2">
            <button
              type="button"
              disabled={meta.page <= 1}
              onClick={() => load(meta.page - 1)}
              className="px-3 py-1.5 border border-slate-300 bg-white disabled:opacity-40"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={meta.page >= meta.totalPages}
              onClick={() => load(meta.page + 1)}
              className="px-3 py-1.5 border border-slate-300 bg-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-200 p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
            <h2 className="text-lg font-bold text-slate-900">{editing === 'new' ? 'Add New Product' : `Edit ${editing.name}`}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Product Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Sport Category</label>
                <select value={form.categorySlug} onChange={(e) => setForm({ ...form, categorySlug: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 bg-white">
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">SKU</label>
                <input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Fabric GSM</label>
                <input value={form.gsmWeight} onChange={(e) => setForm({ ...form, gsmWeight: e.target.value })} placeholder="e.g. 260 GSM Double Knit" className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">MOQ</label>
                <input type="number" value={form.moq} onChange={(e) => setForm({ ...form, moq: Number(e.target.value) })} className="w-full px-3 py-2 text-sm border border-slate-300" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 bg-white">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-600">Primary Image URL</label>
                <button type="button" onClick={() => setPickerOpen(true)} className="text-xs font-semibold text-[#4822A5] hover:underline flex items-center gap-1">
                  <FaPhotoVideo /> Pick from Cloudinary
                </button>
              </div>
              <input value={form.primaryImage} onChange={(e) => setForm({ ...form, primaryImage: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300" />
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
              Show as Featured Product
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-xs font-semibold border border-slate-300">Cancel</button>
              <button type="submit" className="px-5 py-2 text-xs font-semibold bg-[#4822A5] text-white">Save Product</button>
            </div>
          </form>
        </div>
      )}

      <MediaPickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(url) => setForm((f) => ({ ...f, primaryImage: url }))}
      />
    </div>
  );
}
