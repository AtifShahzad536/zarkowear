import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaBuilding, FaCube, FaDownload, FaEye } from 'react-icons/fa';
import {
  adminAddInquiryNote,
  adminDeleteInquiry,
  adminGetInquiryDetail,
  adminListInquiries,
  adminUpdateInquiry,
  getApiBase,
} from '../../services/cmsApi';
import InquiryDetailDrawer from './components/InquiryDetailDrawer';
import {
  INQUIRY_STATUSES,
  STATUS_BADGE_CLASS,
} from './utils/inquiryParsers';
import toast from 'react-hot-toast';

export default function AdminInquiriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ page: 1, total: 0, totalPages: 1 });
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [q, setQ] = useState('');
  const [detail, setDetail] = useState(null);
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 25 };
      if (!typeFilter) params.bucket = 'general';
      else params.type = typeFilter;
      if (statusFilter) params.status = statusFilter;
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

  const openDetail = async (id) => {
    try {
      const res = await adminGetInquiryDetail(id);
      setDetail(res?.data || null);
    } catch (err) {
      toast.error(err.message || 'Failed to load details');
    }
  };

  useEffect(() => {
    load(1);
  }, [statusFilter, typeFilter]);

  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) openDetail(idParam);
  }, [searchParams]);

  const handleCloseDetail = () => {
    setDetail(null);
    if (searchParams.has('id')) {
      const next = new URLSearchParams(searchParams);
      next.delete('id');
      setSearchParams(next, { replace: true });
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
      handleCloseDetail();
      load(meta.page);
    } catch (err) {
      toast.error(err.message || 'Archive failed');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">General Inquiries &amp; Custom Quotes ({meta.total})</h1>
          <p className="text-sm text-slate-500">
            Track contact leads, mockup requests, and custom tech-pack submissions. Use dedicated tabs for 3D &amp; Club queries.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/3d-queries"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 hover:border-slate-900 text-slate-700 rounded-xl"
          >
            <FaCube className="text-[#4822A5]" /> 3D Design Queries
          </Link>
          <Link
            to="/admin/club-queries"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-slate-200 hover:border-slate-900 text-slate-700 rounded-xl"
          >
            <FaBuilding className="text-[#4822A5]" /> Club &amp; Store Queries
          </Link>
          <button
            type="button"
            onClick={() => window.open(`${getApiBase()}/api/v1/admin/inquiries/export/csv?bucket=general`, '_blank')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 rounded-xl"
          >
            <FaDownload /> Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load(1)}
          placeholder="Search name, email, company, sport..."
          className="flex-1 min-w-[200px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
        />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-300 bg-white rounded-lg">
          <option value="">General &amp; Quote Leads</option>
          <option value="contact">Contact / Product Inquiry</option>
          <option value="custom">Custom Order Form</option>
          <option value="quote">Quote</option>
          <option value="mockup">Mockup Request</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-300 bg-white rounded-lg">
          <option value="">All Statuses</option>
          {INQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="button" onClick={() => load(1)} className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg">Search</button>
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
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-400">Loading inquiries...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={6} className="p-10 text-center text-slate-400">No general inquiries matched your filters.</td></tr>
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
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${STATUS_BADGE_CLASS[inq.status] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                        {inq.status || 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500">{new Date(inq.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openDetail(inq._id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#4822A5]/10 text-[#4822A5] hover:bg-[#4822A5]/20"
                      >
                        <FaEye /> View Brief
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <InquiryDetailDrawer
        detail={detail}
        onClose={handleCloseDetail}
        onUpdate={handleUpdate}
        onAddNote={handleAddNote}
        onArchive={handleArchive}
        newNote={newNote}
        setNewNote={setNewNote}
      />
    </div>
  );
}
