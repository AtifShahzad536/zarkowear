import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaCube, FaDownload, FaEye, FaUsers } from 'react-icons/fa';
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
  parseThreeDFields,
} from './utils/inquiryParsers';
import toast from 'react-hot-toast';

export default function AdminThreeDQueriesPage() {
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
      const params = { page, limit: 25, bucket: '3d' };
      if (statusFilter) params.status = statusFilter;
      if (q.trim()) params.q = q.trim();
      const res = await adminListInquiries(params);
      setItems(res?.data?.items || []);
      setMeta(res?.meta || { page: 1, total: 0, totalPages: 1 });
    } catch (err) {
      toast.error(err.message || 'Failed to load 3D design queries');
    } finally {
      setLoading(false);
    }
  };

  const openDetail = async (id) => {
    try {
      const res = await adminGetInquiryDetail(id);
      setDetail(res?.data || null);
    } catch (err) {
      toast.error(err.message || 'Failed to load 3D order details');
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
      toast.success('3D query updated');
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
    if (!window.confirm('Archive this 3D design query?')) return;
    try {
      await adminDeleteInquiry(id);
      toast.success('3D query archived');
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
            <FaCube className="text-[#4822A5]" /> 3D Customizer Design Queries ({meta.total})
          </h1>
          <p className="text-sm text-slate-500">
            Inspect customer 3D kit mockups, multi-angle snapshots, panel colours, decals, and player rosters.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.open(`${getApiBase()}/api/v1/admin/inquiries/export/csv?bucket=3d`, '_blank')}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 rounded-xl"
        >
          <FaDownload /> Export 3D Orders CSV
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load(1)}
          placeholder="Search customer, email, 3D model, sport..."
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
                <th className="py-3 px-4">Preview</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">3D Model &amp; Sport</th>
                <th className="py-3 px-4">Roster / Finish</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">Loading 3D design queries...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={7} className="p-10 text-center text-slate-400">No 3D customizer orders submitted yet.</td></tr>
              ) : (
                items.map((inq) => {
                  const parsed = parseThreeDFields(inq);
                  const preview = inq.designConfig?.snapshots?.front || inq.fileUrl || '';
                  return (
                    <tr key={inq._id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4">
                        <div className="w-12 h-12 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
                          {preview ? (
                            <img src={preview} alt={parsed.modelName} className="w-full h-full object-contain" />
                          ) : (
                            <FaCube className="text-slate-300" />
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-900">{inq.name}</p>
                        <p className="text-xs text-slate-500">{inq.email}{inq.phone ? ` • ${inq.phone}` : ''}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-xs font-bold text-slate-900 uppercase">{parsed.modelName}</p>
                        <p className="text-xs text-slate-500">{inq.sport || 'Custom Kit'} &bull; {inq.country || inq.company || 'International'}</p>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                          <FaUsers className="text-slate-400" /> {parsed.roster.length || inq.quantity || 1} units
                        </span>
                        <span className="block text-[11px] text-slate-400 capitalize">
                          {parsed.materialFinish} • {parsed.snapshots.length} angles
                        </span>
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#4822A5] text-white hover:bg-[#3B1B88]"
                        >
                          <FaEye /> Inspect Order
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
