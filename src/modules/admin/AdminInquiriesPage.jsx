import React, { useEffect, useState } from 'react';
import { FaDownload, FaPaperclip, FaStickyNote, FaTimes, FaTrash } from 'react-icons/fa';
import {
  adminAddInquiryNote,
  adminDeleteInquiry,
  adminGetInquiryDetail,
  adminListInquiries,
  adminUpdateInquiry,
  getApiBase,
} from '../../services/cmsApi';
import toast from 'react-hot-toast';

const STATUSES = ['Pending', 'New', 'In Review', 'Contacted', 'Quoted', 'Processing', 'Converted', 'Completed', 'Archived', 'Cancelled'];

export default function AdminInquiriesPage() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ page: 1, total: 0, totalPages: 1 });
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [q, setQ] = useState('');
  const [detail, setDetail] = useState(null); // { inquiry, notes, activities }
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 25 };
      if (statusFilter) params.status = statusFilter;
      if (typeFilter) params.type = typeFilter;
      if (q.trim()) params.q = q.trim();
      const res = await adminListInquiries(params);
      setItems(res?.data?.items || []);
      setMeta(res?.meta || { page: 1, total: 0, totalPages: 1 });
    } catch (err) {
      toast.error(err.message || 'Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(1);
  }, [statusFilter, typeFilter]);

  const openDetail = async (id) => {
    try {
      const res = await adminGetInquiryDetail(id);
      setDetail(res?.data || null);
    } catch (err) {
      toast.error(err.message || 'Failed to load details');
    }
  };

  const handleUpdate = async (patch) => {
    if (!detail?.inquiry) return;
    try {
      await adminUpdateInquiry(detail.inquiry._id, patch);
      toast.success('Inquiry updated');
      openDetail(detail.inquiry._id);
      load(meta.page);
    } catch (err) {
      toast.error(err.message || 'Update failed');
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim() || !detail?.inquiry) return;
    try {
      await adminAddInquiryNote(detail.inquiry._id, newNote);
      setNewNote('');
      toast.success('Note recorded');
      openDetail(detail.inquiry._id);
    } catch (err) {
      toast.error(err.message || 'Failed to save note');
    }
  };

  const handleArchive = async (id) => {
    if (!window.confirm('Archive this inquiry?')) return;
    try {
      await adminDeleteInquiry(id);
      toast.success('Inquiry archived');
      setDetail(null);
      load(meta.page);
    } catch (err) {
      toast.error(err.message || 'Archive failed');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inquiries &amp; Club Leads CRM ({meta.total})</h1>
          <p className="text-sm text-slate-500">Track quote requests, 3D mockups, club store partner signups, and sales notes.</p>
        </div>
        <button
          type="button"
          onClick={() => window.open(`${getApiBase()}/api/v1/admin/inquiries/export/csv`, '_blank')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50"
        >
          <FaDownload /> Export Leads CSV
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load(1)}
          placeholder="Search name, email, club, sport..."
          className="flex-1 min-w-[200px] px-3 py-2 text-sm border border-slate-300"
        />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-300 bg-white">
          <option value="">All Lead Types</option>
          <option value="contact">Contact / Mockup</option>
          <option value="custom">3D Customizer</option>
          <option value="club_store_registration">Club &amp; Store Registration</option>
          <option value="quote">Quote</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-300 bg-white">
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="button" onClick={() => load(1)} className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold">Search</button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Lead</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Sport / Company</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4 text-right">CRM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-400">Loading inquiries...</td></tr>
              ) : (
                items.map((inq) => (
                  <tr key={inq._id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-900">{inq.name}</p>
                      <p className="text-xs text-slate-400">{inq.email} {inq.phone ? `• ${inq.phone}` : ''}</p>
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold uppercase text-[#4822A5]">
                      {inq.type?.replace(/_/g, ' ')}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      {inq.company || inq.sport || '—'}
                      {inq.quantity ? ` (${inq.quantity} units)` : ''}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                        {inq.status || 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500">{new Date(inq.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openDetail(inq._id)}
                        className="px-3 py-1.5 text-xs font-semibold bg-[#4822A5]/10 text-[#4822A5] hover:bg-[#4822A5]/20"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CRM Slide-Over Detail Drawer */}
      {detail?.inquiry && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto p-6 space-y-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase text-[#4822A5]">{detail.inquiry.type?.replace(/_/g, ' ')}</span>
                <h2 className="text-xl font-bold text-slate-900">{detail.inquiry.name}</h2>
                <p className="text-xs text-slate-500">{detail.inquiry.email} &bull; {detail.inquiry.phone}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => handleArchive(detail.inquiry._id)} className="p-2 text-red-600 hover:bg-red-50" title="Archive">
                  <FaTrash />
                </button>
                <button type="button" onClick={() => setDetail(null)} className="p-2 border border-slate-200 hover:bg-slate-100">
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Status & Priority */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Lead Status</label>
                <select
                  value={detail.inquiry.status}
                  onChange={(e) => handleUpdate({ status: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 bg-white"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Priority</label>
                <select
                  value={detail.inquiry.priority || 'normal'}
                  onChange={(e) => handleUpdate({ priority: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 bg-white capitalize"
                >
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* Message & Attachments */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-sm">
              <p className="text-xs font-bold uppercase text-slate-400">Customer Brief</p>
              <p className="text-slate-800 whitespace-pre-wrap">{detail.inquiry.message || 'No text message provided.'}</p>
              {detail.inquiry.fileUrl && (
                <a href={detail.inquiry.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4822A5] hover:underline pt-2">
                  <FaPaperclip /> View Attached Artwork / Logo
                </a>
              )}
              {detail.inquiry.designConfig?.snapshots && (
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {Object.entries(detail.inquiry.designConfig.snapshots).map(([angle, url]) => (
                    <a key={angle} href={url} target="_blank" rel="noopener noreferrer" className="border border-slate-200 rounded-lg overflow-hidden bg-white">
                      <img src={url} alt={angle} className="w-full h-20 object-cover" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Internal CRM Notes */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
                <FaStickyNote /> Internal Sales Notes
              </h3>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add pricing note, Pantone match, or callback record..."
                  className="flex-1 px-3 py-2 text-sm border border-slate-300"
                />
                <button type="submit" className="px-4 py-2 bg-[#4822A5] text-white text-xs font-semibold">Add Note</button>
              </form>
              <div className="space-y-2">
                {(detail.notes || []).map((n) => (
                  <div key={n._id} className="p-3 border border-slate-200 rounded-xl text-xs bg-white">
                    <p className="text-slate-800">{n.note}</p>
                    <p className="text-slate-400 mt-1">{n.authorName} &bull; {new Date(n.createdAt).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-2 border-t border-slate-200 pt-4">
              <h3 className="text-xs font-bold uppercase text-slate-500">Activity Timeline</h3>
              {(detail.activities || []).map((a) => (
                <div key={a._id} className="text-xs text-slate-600 flex justify-between gap-3 py-1">
                  <span><strong>{a.actorName}</strong>: {a.summary}</span>
                  <span className="text-slate-400 shrink-0">{new Date(a.createdAt).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
