import React, { useEffect, useState } from 'react';
import { FaCopy, FaFilm, FaImage, FaTrash, FaUpload, FaCheckCircle, FaFile, FaExclamationTriangle } from 'react-icons/fa';
import {
  adminCheckMediaUsage,
  adminDeleteMedia,
  adminListMedia,
  adminUpdateMedia,
  adminUploadMedia,
} from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminMediaPage() {
  const [items, setItems] = useState([]);
  const [folders, setFolders] = useState([]);
  const [cloudinaryOk, setCloudinaryOk] = useState(true);
  const [resourceType, setResourceType] = useState('');
  const [folder, setFolder] = useState('');
  const [q, setQ] = useState('');
  const [uploadFolder, setUploadFolder] = useState('zarkowear/uploads');
  const [uploading, setUploading] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [usageInfo, setUsageInfo] = useState(null);

  const load = async () => {
    try {
      const params = { limit: 60 };
      if (resourceType) params.resourceType = resourceType;
      if (folder) params.folder = folder;
      if (q.trim()) params.q = q.trim();
      const res = await adminListMedia(params);
      setItems(res?.data?.items || []);
      setFolders(res?.data?.folders || []);
      setCloudinaryOk(Boolean(res?.data?.cloudinaryConfigured));
    } catch (err) {
      toast.error(err.message || 'Failed to load media library');
    }
  };

  useEffect(() => {
    load();
  }, [resourceType, folder]);

  const handleUpload = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      await adminUploadMedia(files, { folder: uploadFolder });
      toast.success(`Uploaded ${files.length} media file(s)`);
      await load();
    } catch (err) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const copyUrl = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Copied optimized URL');
    } catch {
      toast.error('Clipboard copy unavailable');
    }
  };

  const inspectAsset = async (asset) => {
    setSelectedAsset(asset);
    setUsageInfo(null);
    try {
      const res = await adminCheckMediaUsage(asset._id);
      setUsageInfo(res?.data || null);
    } catch {
      // ignore usage lookup error
    }
  };

  const handleSaveMeta = async (e) => {
    e.preventDefault();
    if (!selectedAsset) return;
    try {
      await adminUpdateMedia(selectedAsset._id, {
        title: selectedAsset.title,
        altText: selectedAsset.altText,
        caption: selectedAsset.caption,
        folder: selectedAsset.folder,
      });
      toast.success('Media metadata saved');
      load();
    } catch (err) {
      toast.error(err.message || 'Update failed');
    }
  };

  const handleDelete = async (asset, force = false) => {
    try {
      await adminDeleteMedia(asset._id, force);
      toast.success('Asset removed cleanly');
      setSelectedAsset(null);
      load();
    } catch (err) {
      if (err.status === 409) {
        if (window.confirm(`${err.message}\n\nDelete anyway (may leave broken URLs)?`)) {
          return handleDelete(asset, true);
        }
      } else {
        toast.error(err.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Cloudinary Media Hub</h1>
          <p className="text-sm text-slate-500">
            Centralized upload, video streaming, folder organization, and usage-protected deletion.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            value={uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value)}
            placeholder="zarkowear/uploads"
            className="px-3 py-2 text-xs border border-slate-300 bg-white w-44"
          />
          <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#4822A5] hover:bg-[#3B1B88] text-white text-xs font-semibold rounded-xl cursor-pointer">
            <FaUpload /> {uploading ? 'Uploading...' : 'Upload Images / Videos'}
            <input type="file" multiple className="hidden" onChange={handleUpload} disabled={uploading} />
          </label>
        </div>
      </div>

      {!cloudinaryOk && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
          <FaExclamationTriangle /> Cloudinary keys are optional in local dev; files fallback cleanly to `/uploads/`.
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load()}
          placeholder="Search filenames, alt text, tags..."
          className="flex-1 min-w-[200px] px-3 py-2 text-sm border border-slate-300"
        />
        <select value={resourceType} onChange={(e) => setResourceType(e.target.value)} className="px-3 py-2 text-sm border border-slate-300 bg-white">
          <option value="">All Assets</option>
          <option value="image">Images</option>
          <option value="video">Videos</option>
          <option value="raw">3D / Docs</option>
        </select>
        <select value={folder} onChange={(e) => setFolder(e.target.value)} className="px-3 py-2 text-sm border border-slate-300 bg-white">
          <option value="">All Folders</option>
          {folders.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
        <button type="button" onClick={load} className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold">Search</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className={`${selectedAsset ? 'lg:col-span-8' : 'lg:col-span-12'} grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 h-fit`}>
          {items.map((item) => (
            <div
              key={item._id}
              onClick={() => inspectAsset(item)}
              className={`bg-white border rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-md ${
                selectedAsset?._id === item._id ? 'border-[#4822A5] ring-2 ring-[#4822A5]/20' : 'border-slate-200'
              }`}
            >
              <div className="h-32 bg-slate-100 flex items-center justify-center overflow-hidden">
                {item.resourceType === 'video' ? (
                  item.thumbnailUrl ? (
                    <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <FaFilm className="text-2xl text-slate-400" />
                  )
                ) : item.resourceType === 'raw' ? (
                  <FaFile className="text-2xl text-slate-400" />
                ) : (
                  <img src={item.thumbnailUrl || item.secureUrl} alt={item.altText || item.title} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="p-3 space-y-1">
                <p className="text-xs font-semibold text-slate-800 truncate">{item.title || item.originalFilename}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="uppercase flex items-center gap-1">
                    {item.resourceType === 'video' ? <FaFilm /> : <FaImage />} {item.format || item.resourceType}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      copyUrl(item.optimizedUrl || item.secureUrl);
                    }}
                    className="hover:text-[#4822A5]"
                    title="Copy URL"
                  >
                    <FaCopy />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Asset Inspector Side Panel */}
        {selectedAsset && (
          <form onSubmit={handleSaveMeta} className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4 h-fit sticky top-20">
            <h2 className="text-sm font-bold text-slate-900">Asset Details &amp; Usage Guard</h2>
            {selectedAsset.resourceType === 'video' ? (
              <video src={selectedAsset.optimizedUrl || selectedAsset.secureUrl} controls className="w-full rounded-xl bg-black max-h-48" />
            ) : selectedAsset.resourceType === 'image' ? (
              <img src={selectedAsset.mediumUrl || selectedAsset.secureUrl} alt={selectedAsset.altText} className="w-full rounded-xl border border-slate-200 max-h-48 object-contain bg-slate-50" />
            ) : null}

            <div className="text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">CMS Usage Status:</span>
                {usageInfo?.inUse ? (
                  <span className="text-amber-700 font-semibold">{usageInfo.count} reference(s)</span>
                ) : (
                  <span className="text-emerald-700 font-semibold flex items-center gap-1"><FaCheckCircle /> Safe to delete</span>
                )}
              </div>
              {usageInfo?.references?.map((ref, idx) => (
                <p key={idx} className="text-[11px] text-slate-500">• {ref.module}: {ref.label}</p>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Title</label>
              <input value={selectedAsset.title || ''} onChange={(e) => setSelectedAsset({ ...selectedAsset, title: e.target.value })} className="w-full px-3 py-1.5 text-sm border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">SEO Alt Text</label>
              <input value={selectedAsset.altText || ''} onChange={(e) => setSelectedAsset({ ...selectedAsset, altText: e.target.value })} className="w-full px-3 py-1.5 text-sm border border-slate-300" />
            </div>
            <div className="flex items-center justify-between gap-2 pt-2">
              <button type="button" onClick={() => copyUrl(selectedAsset.optimizedUrl || selectedAsset.secureUrl)} className="px-3 py-2 text-xs font-semibold border border-slate-300">
                <FaCopy className="inline mr-1" /> Copy URL
              </button>
              <button type="button" onClick={() => handleDelete(selectedAsset)} className="px-3 py-2 text-xs font-semibold bg-red-50 text-red-600">
                <FaTrash className="inline mr-1" /> Delete
              </button>
              <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#4822A5] text-white">Save</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
