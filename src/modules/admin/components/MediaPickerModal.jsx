import React, { useEffect, useState } from 'react';
import { FaTimes, FaUpload, FaSearch, FaCheck, FaFilm, FaImage, FaFile } from 'react-icons/fa';
import { adminListMedia, adminUploadMedia } from '../../../services/cmsApi';
import toast from 'react-hot-toast';

/**
 * Reusable Cloudinary Media Picker Modal used across Pages, Products, Categories, Blogs, and Settings.
 */
export default function MediaPickerModal({ isOpen, onClose, onSelect, acceptType = 'all' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState(acceptType === 'video' ? 'video' : acceptType === 'image' ? 'image' : '');

  const loadMedia = async (q = query, rType = filterType) => {
    setLoading(true);
    try {
      const params = { limit: 40 };
      if (q.trim()) params.q = q.trim();
      if (rType) params.resourceType = rType;
      const res = await adminListMedia(params);
      setItems(res?.data?.items || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load media library');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) loadMedia('', filterType);
  }, [isOpen, filterType]);

  if (!isOpen) return null;

  const handleUpload = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      const res = await adminUploadMedia(files, { folder: 'zarkowear/cms' });
      toast.success(`Uploaded ${files.length} file(s)`);
      if (res?.data?.media) {
        setItems((prev) => [res.data.media, ...prev]);
      } else {
        await loadMedia();
      }
    } catch (err) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Select or Upload Media (Cloudinary)</h3>
            <p className="text-xs text-slate-500">Pick an existing asset or upload images, videos, and 3D models directly.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600"
          >
            <FaTimes />
          </button>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <div className="relative flex-1 max-w-xs">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && loadMedia(query, filterType)}
                placeholder="Search filenames, titles, tags..."
                className="w-full pl-8 pr-3 py-1.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#4822A5]"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-1.5 text-sm border border-slate-300 bg-white focus:outline-none focus:border-[#4822A5]"
            >
              <option value="">All Types</option>
              <option value="image">Images</option>
              <option value="video">Videos</option>
              <option value="raw">3D / PDF</option>
            </select>
            <button
              type="button"
              onClick={() => loadMedia(query, filterType)}
              className="px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 hover:bg-slate-100"
            >
              Search
            </button>
          </div>

          <label className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#4822A5] hover:bg-[#3B1B88] rounded-lg cursor-pointer transition-colors">
            <FaUpload className="text-xs" />
            <span>{uploading ? 'Uploading...' : 'Upload New'}</span>
            <input type="file" multiple className="hidden" onChange={handleUpload} disabled={uploading} />
          </label>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-36 bg-slate-100 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500">
              No media assets found in this filter. Upload one using the button above.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {items.map((item) => {
                const chosenUrl = item.optimizedUrl || item.secureUrl;
                return (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => {
                      onSelect(chosenUrl, item);
                      onClose();
                    }}
                    className="group relative border border-slate-200 hover:border-[#4822A5] rounded-xl overflow-hidden bg-white text-left transition-all shadow-xs hover:shadow-md"
                  >
                    <div className="h-28 bg-slate-100 flex items-center justify-center overflow-hidden">
                      {item.resourceType === 'video' ? (
                        item.thumbnailUrl ? (
                          <img src={item.thumbnailUrl} alt={item.altText || item.title} className="w-full h-full object-cover" />
                        ) : (
                          <FaFilm className="text-2xl text-slate-400" />
                        )
                      ) : item.resourceType === 'raw' ? (
                        <FaFile className="text-2xl text-slate-400" />
                      ) : (
                        <img
                          src={item.thumbnailUrl || item.secureUrl}
                          alt={item.altText || item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="text-xs font-medium text-slate-800 truncate">{item.title || item.originalFilename}</p>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5 uppercase">
                        {item.resourceType === 'video' ? <FaFilm /> : <FaImage />}
                        {item.format || item.resourceType}
                      </p>
                    </div>
                    <span className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-[#4822A5] text-white h-6 w-6 rounded-full flex items-center justify-center text-xs shadow">
                      <FaCheck />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
