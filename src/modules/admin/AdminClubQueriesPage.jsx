import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaBuilding, FaDownload, FaEye } from 'react-icons/fa';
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
  parseClubFields,
} from './utils/inquiryParsers';
import toast from 'react-hot-toast';

export default function AdminClubQueriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ page: 1, total: 0, totalPages: 1 });
  const [statusFilter, setStatusFilter] = useState('');
  const [q, setQ] = useState('');
  const [detail, setDetail] = useState(null);
  const [newNote, setNewNote] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 25, bucket: 'club' };
      if (statusFilter) params.status = statusFilter;
      if (q.trim()) params.q = q.trim();
      const res = await adminListInquiries(params);
      setItems(res?.data?.items || []);
      setMeta(res?.meta || { page: 1, total: 0, totalPages: 1 });
    } catch (err) {
      toast.error(err.message || 'Failed to load club & store queries');
    } finally {
      setLoading(false);
    }
  };

  const openDetail = async (id) => {
    try {
      const res = await adminGetInquiryDetail(id);
      setDetail(res?.data || null);
    } catch (err) {
      toast.error(err.message || 'Failed to load club partner details');
    }
  };

  useEffect(() => {
    load(1);
  }, [statusFilter]);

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
      toast.success('Club partner inquiry updated');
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
    if (!window.confirm('Archive this club/store registration?')) return;
    try {
      await adminDeleteInquiry(id);
      toast.success('Registration archived');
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
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2.5">
            <FaBuilding className="text-[#4822A5]" /> Club &amp; Store Partner Queries ({meta.total})
          </h1>
          <p className="text-sm text-slate-500">
            Manage school athletic departments, multi-team clubs, leagues, and sporting goods retail accounts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.open(`${getApiBase()}/api/v1/admin/inquiries/export/csv?bucket=club`, '_blank')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 rounded-xl"
        >
          <FaDownload /> Export Club Leads CSV
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load(1)}
          placeholder="Search club/store name, contact, location, sport..."
          className="flex-1 min-w-[220px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 bg-white rounded-lg"
        >
          <option value="">All Statuses</option>
          {INQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <button type="button" onClick={() => load(1)} className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg">
          Search
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">Organization / Store</th>
                <th className="py-3 px-4">Buyer Contact</th>
                <th className="py-3 px-4">Sports &amp; Volume</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">Loading club &amp; store applications...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={7} className="p-10 text-center text-slate-400">No club or retail store applications found.</td></tr>
              ) : (
                items.map((inq) => {
                  const club = parseClubFields(inq);
                  return (
                    <tr key={inq._id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-900">{club.orgName}</p>
                        <span className="inline-block text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-indigo-50 text-[#4822A5] mt-0.5">
                          {club.accountType}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-800">{club.contactName}</p>
                        <p className="text-xs text-slate-500">{inq.email}{inq.phone ? ` • ${inq.phone}` : ''}</p>
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <p className="font-semibold text-slate-800">{club.annualVolume}</p>
                        <p className="text-[11px] text-slate-500 truncate max-w-[200px]">
                          {club.sportsLines.join(', ') || 'General Teamwear'}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">{club.location}</td>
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#4822A5] text-white hover:bg-[#3B1B88]"
                        >
                          <FaEye /> View Application
                        </button>
                      </td>
                    </tr>
                  );
                })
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
