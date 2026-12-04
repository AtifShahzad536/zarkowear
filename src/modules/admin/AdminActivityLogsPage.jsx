import React, { useEffect, useState } from 'react';
import { adminListActivityLogs } from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminActivityLogsPage() {
  const [items, setItems] = useState([]);
  const [moduleFilter, setModuleFilter] = useState('');

  const load = async () => {
    try {
      const params = { limit: 60 };
      if (moduleFilter) params.module = moduleFilter;
      const res = await adminListActivityLogs(params);
      setItems(res?.data?.items || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load activity logs');
    }
  };

  useEffect(() => {
    load();
  }, [moduleFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Audit &amp; Activity Logs</h1>
          <p className="text-sm text-slate-500">Immutable operational audit log tracking admin logins, edits, and publishing actions.</p>
        </div>
        <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-300 bg-white">
          <option value="">All Modules</option>
          {['auth', 'pages', 'products', 'categories', 'inquiries', 'media', 'navigation', 'settings', 'seo', 'users', 'backup'].map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Actor</th>
                <th className="py-3 px-4">Module</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {items.map((log) => (
                <tr key={log._id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{new Date(log.createdAt).toLocaleString()}</td>
                  <td className="py-3 px-4 font-semibold text-slate-800">{log.userEmail}</td>
                  <td className="py-3 px-4 uppercase font-semibold text-[#4822A5]">{log.module}</td>
                  <td className="py-3 px-4 font-mono text-slate-700">{log.action}</td>
                  <td className="py-3 px-4 text-slate-600">{log.targetLabel || log.targetId || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
