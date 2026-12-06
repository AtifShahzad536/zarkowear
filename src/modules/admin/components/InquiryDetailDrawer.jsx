import React, { useMemo, useState } from 'react';
import {
  FaBuilding,
  FaCube,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGlobe,
  FaMapMarkerAlt,
  FaPaperclip,
  FaPhone,
  FaStickyNote,
  FaTimes,
  FaTrash,
  FaUsers,
  FaWhatsapp,
} from 'react-icons/fa';
import {
  INQUIRY_STATUSES,
  STATUS_BADGE_CLASS,
  parseClubFields,
  parseThreeDFields,
} from '../utils/inquiryParsers';

export default function InquiryDetailDrawer({
  detail,
  onClose,
  onUpdate,
  onAddNote,
  onArchive,
  newNote,
  setNewNote,
}) {
  const [lightboxUrl, setLightboxUrl] = useState('');
  const inquiry = detail?.inquiry;

  const isThreeD = Boolean(
    inquiry &&
      (inquiry.type === '3d_design' ||
        inquiry.modelUrl ||
        inquiry.designConfig?.snapshots?.front ||
        (Array.isArray(inquiry.roster) && inquiry.roster.length > 0)),
  );
  const isClub = Boolean(inquiry && inquiry.type === 'club_store_registration');

  const threeDData = useMemo(() => (isThreeD ? parseThreeDFields(inquiry) : null), [isThreeD, inquiry]);
  const clubData = useMemo(() => (isClub ? parseClubFields(inquiry) : null), [isClub, inquiry]);

  const sizeBreakdown = useMemo(() => {
    if (!threeDData?.roster?.length) return [];
    const counts = {};
    threeDData.roster.forEach((r) => {
      const sz = (r.size || 'L').toUpperCase();
      counts[sz] = (counts[sz] || 0) + 1;
    });
    return Object.entries(counts);
  }, [threeDData]);

  if (!inquiry) return null;

  const cleanWaPhone = String(inquiry.phone || '').replace(/[^\d]/g, '');
  const whatsappUrl = cleanWaPhone
    ? `https://wa.me/${cleanWaPhone}?text=${encodeURIComponent(
        `Hi ${inquiry.name}, following up from Zarko Sportswear regarding your ${inquiry.type?.replace(/_/g, ' ')} inquiry.`,
      )}`
    : '';

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[1px] flex justify-end" onClick={onClose}>
        <div
          className="w-full max-w-2xl bg-white h-full overflow-y-auto p-6 space-y-6 shadow-2xl border-l border-slate-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-slate-200 pb-4 gap-4">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                  {isThreeD ? '3D Design Query' : isClub ? 'Club & Store Partner' : inquiry.type?.replace(/_/g, ' ')}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                    STATUS_BADGE_CLASS[inquiry.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {inquiry.status || 'Pending'}
                </span>
                <span className="text-[11px] text-slate-400">
                  {new Date(inquiry.createdAt).toLocaleString()}
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 truncate">
                {isClub ? clubData.orgName : inquiry.name}
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <FaEnvelope className="text-slate-400" /> {inquiry.email}
                </span>
                {inquiry.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <FaPhone className="text-slate-400" /> {inquiry.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onArchive(inquiry._id)}
                className="p-2 rounded-lg text-red-600 border border-red-200 hover:bg-red-50"
                title="Archive Query"
              >
                <FaTrash />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                title="Close"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {/* Quick Contact Actions & Status */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <div className="flex flex-wrap gap-2">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                >
                  <FaWhatsapp /> WhatsApp Buyer
                </a>
              )}
              <a
                href={`mailto:${inquiry.email}?subject=${encodeURIComponent(`Zarko Sportswear Quote — ${inquiry.name}`)}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-slate-900 text-slate-800 text-xs font-semibold"
              >
                <FaEnvelope /> Email Reply
              </a>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={inquiry.status}
                onChange={(e) => onUpdate({ status: e.target.value })}
                className="px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white"
              >
                {INQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={inquiry.priority || 'normal'}
                onChange={(e) => onUpdate({ priority: e.target.value })}
                className="px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white capitalize"
              >
                <option value="low">Low Priority</option>
                <option value="normal">Normal Priority</option>
                <option value="high">High Priority</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {/* 3D DESIGN ORDER DETAILS */}
          {isThreeD && threeDData && (
            <div className="space-y-4">
              <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <FaCube className="text-[#4822A5]" /> 3D Model &amp; Studio Config
                  </h3>
                  {inquiry.modelUrl && (
                    <a
                      href={inquiry.modelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#4822A5] hover:underline inline-flex items-center gap-1"
                    >
                      GLB Asset <FaExternalLinkAlt className="text-[10px]" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p className="text-[10px] uppercase text-slate-400 font-semibold">3D Model</p>
                    <p className="font-bold text-slate-900 mt-0.5 truncate">{threeDData.modelName}</p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p className="text-[10px] uppercase text-slate-400 font-semibold">Sport</p>
                    <p className="font-bold text-slate-900 mt-0.5">{inquiry.sport || 'Teamwear'}</p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p className="text-[10px] uppercase text-slate-400 font-semibold">Finish / Pattern</p>
                    <p className="font-bold text-slate-900 mt-0.5 capitalize">
                      {threeDData.materialFinish} &bull; {threeDData.globalPattern}
                    </p>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <p className="text-[10px] uppercase text-slate-400 font-semibold">Roster Qty</p>
                    <p className="font-bold text-slate-900 mt-0.5">
                      {threeDData.roster.length || inquiry.quantity || 1} units
                    </p>
                  </div>
                </div>

                {threeDData.shippingAddress && (
                  <div className="flex items-start gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <FaMapMarkerAlt className="text-slate-400 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-800">Shipping Destination: </span>
                      {threeDData.shippingAddress}
                    </div>
                  </div>
                )}
              </div>

              {/* Multi-angle 3D Snapshots */}
              {(threeDData.snapshots.length > 0 || inquiry.fileUrl) && (
                <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Captured 3D Angles (Click to Enlarge)
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {threeDData.snapshots.map(([angle, url]) => (
                      <button
                        key={angle}
                        type="button"
                        onClick={() => setLightboxUrl(url)}
                        className="group border border-slate-200 hover:border-slate-900 rounded-lg overflow-hidden bg-slate-50 text-left transition-colors"
                      >
                        <img src={url} alt={angle} className="w-full h-32 object-contain bg-white p-1" />
                        <div className="px-2.5 py-1.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold uppercase text-slate-600">
                          <span>{angle}</span>
                          <span className="text-[#4822A5] opacity-0 group-hover:opacity-100">Zoom</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Panel Color Swatches */}
              {threeDData.meshEntries.length > 0 && (
                <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Panel Colors &amp; Fabric Breakdown ({threeDData.meshEntries.length} Panels)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {threeDData.meshEntries.map(([meshId, st]) => {
                      const bg = st?.isGrad && st?.grad1 && st?.grad2
                        ? `linear-gradient(135deg, ${st.grad1}, ${st.grad2})`
                        : st?.color || '#ffffff';
                      const label = st?.displayName || meshId.replace(/\.obj$/i, '').replace(/_/g, ' ');
                      return (
                        <div key={meshId} className="flex items-center gap-2.5 p-2 rounded-lg border border-slate-100 bg-slate-50">
                          <div className="w-7 h-7 rounded-md border border-slate-300 shrink-0" style={{ background: bg }} />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-slate-800 truncate">{label}</p>
                            <p className="text-[11px] text-slate-500">
                              {st?.isGrad ? `${st.grad1} -> ${st.grad2}` : st?.color || '#FFFFFF'}
                              {st?.fabricTexture && st.fabricTexture !== 'none' ? ` • ${st.fabricTexture}` : ''}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Decals & Logos */}
              {threeDData.decals.length > 0 && (
                <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Applied Names, Logos &amp; Patterns ({threeDData.decals.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {threeDData.decals.map((d, idx) => (
                      <div key={d.id || idx} className="flex items-center gap-2.5 p-2.5 rounded-lg border border-slate-100 bg-slate-50 text-xs">
                        {d.imageUrl && (
                          <img src={d.imageUrl} alt={d.text || d.type} className="w-9 h-9 object-contain rounded border border-slate-200 bg-white p-0.5 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate">
                            {d.type === 'text' ? `"${d.text}"` : d.text || d.type}
                          </p>
                          <p className="text-[11px] text-slate-500 capitalize">
                            {d.type} {d.color ? `• ${d.color}` : ''} {d.font ? `• ${d.font}` : ''}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Roster Table */}
              {threeDData.roster.length > 0 && (
                <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                      <FaUsers className="text-[#4822A5]" /> Player Roster ({threeDData.roster.length} Units)
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {sizeBreakdown.map(([sz, cnt]) => (
                        <span key={sz} className="px-2 py-0.5 text-[11px] font-bold bg-slate-100 text-slate-800 rounded border border-slate-200">
                          {sz}: {cnt}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                        <tr>
                          <th className="py-2 px-3">#</th>
                          <th className="py-2 px-3">Player Name</th>
                          <th className="py-2 px-3">Number</th>
                          <th className="py-2 px-3">Size</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {threeDData.roster.map((r, idx) => (
                          <tr key={r.id || idx}>
                            <td className="py-1.5 px-3 text-slate-400">{idx + 1}</td>
                            <td className="py-1.5 px-3 font-semibold text-slate-900">{r.name || '—'}</td>
                            <td className="py-1.5 px-3 font-mono">{r.number || '—'}</td>
                            <td className="py-1.5 px-3 font-bold">{r.size || 'L'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CLUB & STORE REGISTRATION DETAILS */}
          {isClub && clubData && (
            <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <FaBuilding className="text-[#4822A5]" /> Club &amp; Store Partner Dossier
                </h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#4822A5]">
                  {clubData.accountType}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">Organization / Store</p>
                  <p className="font-bold text-slate-900 mt-0.5">{clubData.orgName}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">Contact &amp; Role</p>
                  <p className="font-bold text-slate-900 mt-0.5">{clubData.contactName} &bull; {clubData.roleTitle}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">Location</p>
                  <p className="font-bold text-slate-900 mt-0.5">{clubData.location}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-[10px] uppercase text-slate-400 font-semibold">Estimated Annual Volume</p>
                  <p className="font-bold text-slate-900 mt-0.5">{clubData.annualVolume}</p>
                </div>
              </div>

              {clubData.sportsLines.length > 0 && (
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-semibold mb-1.5">Requested Sports Lines</p>
                  <div className="flex flex-wrap gap-1.5">
                    {clubData.sportsLines.map((s) => (
                      <span key={s} className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-[11px] font-semibold">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {clubData.website && clubData.website !== 'N/A' && (
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <FaGlobe className="text-slate-400" />
                  <span className="font-semibold">Website / Social:</span>
                  <span className="text-[#4822A5] break-all">{clubData.website}</span>
                </div>
              )}
            </div>
          )}

          {/* Raw Brief / Attachment */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase text-slate-500">Submitted Brief &amp; Metadata</p>
              {inquiry.sourcePage && <span className="text-[11px] text-slate-400">{inquiry.sourcePage}</span>}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs pb-1">
              {inquiry.sport && (
                <div className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5">
                  <span className="text-slate-400 block text-[10px] uppercase">Sport</span>
                  <span className="font-semibold text-slate-800">{inquiry.sport}</span>
                </div>
              )}
              {inquiry.quantity && (
                <div className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5">
                  <span className="text-slate-400 block text-[10px] uppercase">Quantity</span>
                  <span className="font-semibold text-slate-800">{inquiry.quantity}</span>
                </div>
              )}
              {inquiry.company && (
                <div className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5">
                  <span className="text-slate-400 block text-[10px] uppercase">Company / Country</span>
                  <span className="font-semibold text-slate-800">{inquiry.company}</span>
                </div>
              )}
            </div>
            <p className="text-slate-800 whitespace-pre-wrap text-xs leading-relaxed bg-white p-3 rounded-lg border border-slate-200">
              {inquiry.message || 'No text message provided.'}
            </p>
            {inquiry.fileUrl && (
              <div className="pt-1 flex items-center gap-3">
                <a
                  href={inquiry.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4822A5] hover:underline"
                >
                  <FaPaperclip /> Open Attached Artwork / Snapshot
                </a>
              </div>
            )}
          </div>

          {/* Internal Sales Notes */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1.5">
              <FaStickyNote /> Internal Sales &amp; Factory Notes
            </h3>
            <form onSubmit={onAddNote} className="flex gap-2">
              <input
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add quote rate, Pantone match, DDP tracking, or callback note..."
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <button type="submit" className="px-4 py-2 bg-[#4822A5] text-white text-xs font-semibold rounded-lg">
                Add Note
              </button>
            </form>
            <div className="space-y-2">
              {(detail.notes || []).map((n) => (
                <div key={n._id} className="p-3 border border-slate-200 rounded-xl text-xs bg-white">
                  <p className="text-slate-800">{n.note}</p>
                  <p className="text-slate-400 mt-1">
                    {n.authorName} &bull; {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <h3 className="text-xs font-bold uppercase text-slate-500">Activity Timeline</h3>
            {(detail.activities || []).map((a) => (
              <div key={a._id} className="text-xs text-slate-600 flex justify-between gap-3 py-1">
                <span>
                  <strong>{a.actorName}</strong>: {a.summary}
                </span>
                <span className="text-slate-400 shrink-0">{new Date(a.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Snapshot Zoom Modal */}
      {lightboxUrl && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxUrl('')}
        >
          <div className="bg-white rounded-xl p-3 max-w-2xl w-full space-y-2" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center px-2">
              <span className="text-xs font-bold uppercase text-slate-700">3D Snapshot Preview</span>
              <button type="button" onClick={() => setLightboxUrl('')} className="p-1.5 text-slate-500 hover:text-black">
                <FaTimes />
              </button>
            </div>
            <img src={lightboxUrl} alt="3D Snapshot" className="w-full max-h-[75vh] object-contain bg-slate-50 rounded-lg" />
          </div>
        </div>
      )}
    </>
  );
}
