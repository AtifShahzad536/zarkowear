import React, { useEffect, useState } from 'react';
import { FaDownload } from 'react-icons/fa';
import { adminGetAnalyticsOverview, getApiBase } from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminReportsPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    adminGetAnalyticsOverview()
      .then((res) => setData(res?.data || null))
      .catch((err) => toast.error(err.message || 'Failed to load analytics'));
  }, []);

  if (!data) return <div className="p-8 text-sm text-slate-400">Loading reports...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports &amp; Analytics</h1>
          <p className="text-sm text-slate-500">Lead conversion breakdown, media storage utilization, and exportable spreadsheets.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.open(`${getApiBase()}/api/v1/admin/inquiries/export/csv`, '_blank')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50"
          >
            <FaDownload /> Export Inquiries CSV
          </button>
          <button
            type="button"
            onClick={() => window.open(`${getApiBase()}/api/v1/admin/products/export/csv`, '_blank')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#4822A5] text-white"
          >
            <FaDownload /> Export Products CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-slate-900">Inquiries by Type &amp; Status</h2>
          <div className="divide-y divide-slate-100 text-xs">
            {(data.inquiryBreakdown || []).map((row, idx) => (
              <div key={idx} className="py-2 flex items-center justify-between">
                <span className="capitalize font-medium text-slate-700">
                  {row._id?.type?.replace(/_/g, ' ')} &mdash; <strong>{row._id?.status}</strong>
                </span>
                <span className="font-bold text-slate-900">{row.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-slate-900">Cloudinary Media Storage Usage</h2>
          {(data.mediaStorage || []).length === 0 ? (
            <p className="text-xs text-slate-400">No newly indexed media assets yet.</p>
          ) : (
            <div className="divide-y divide-slate-100 text-xs">
              {data.mediaStorage.map((m) => (
                <div key={m._id} className="py-2 flex items-center justify-between">
                  <span className="uppercase font-semibold text-slate-700">{m._id}</span>
                  <span className="text-slate-600">
                    {m.count} file(s) &bull; {(Number(m.totalBytes || 0) / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>
              ))}
            </div>
          )}
          <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
            GA4 Server Integration: <strong>{data.ga4Configured ? 'Configured' : 'Standby (add GA_PROPERTY_ID in backend .env)'}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
