export const INQUIRY_STATUSES = [
  'Pending',
  'New',
  'In Review',
  'Contacted',
  'Quoted',
  'Processing',
  'Converted',
  'Completed',
  'Archived',
  'Cancelled',
];

export const STATUS_BADGE_CLASS = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  New: 'bg-sky-50 text-sky-800 border-sky-200',
  'In Review': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Contacted: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  Quoted: 'bg-purple-50 text-purple-800 border-purple-200',
  Processing: 'bg-blue-50 text-blue-800 border-blue-200',
  Converted: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Completed: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  Archived: 'bg-slate-100 text-slate-600 border-slate-200',
  Cancelled: 'bg-red-50 text-red-700 border-red-200',
};

export function parseClubFields(inq = {}) {
  const meta = inq.metadata || {};
  const msg = String(inq.message || '');
  const pickLine = (label) => {
    const rx = new RegExp(`^${label}\\s*:\\s*(.+)$`, 'im');
    const m = msg.match(rx);
    return m ? m[1].trim() : '';
  };

  let fallbackName = inq.name || '';
  let fallbackOrg = '';
  const parenMatch = String(inq.name || '').match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    fallbackName = parenMatch[1].trim();
    fallbackOrg = parenMatch[2].trim();
  }

  const sportsRaw =
    Array.isArray(meta.sportsLines) && meta.sportsLines.length > 0
      ? meta.sportsLines
      : (pickLine('Sports Lines') || inq.sport || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

  return {
    orgName: meta.orgName || pickLine('Organization / Store') || inq.company || fallbackOrg || '—',
    accountType: meta.accountType || pickLine('Account Type') || 'Sports Club / Partner',
    contactName: meta.contactName || fallbackName,
    roleTitle: meta.roleTitle || pickLine('Contact Role') || 'Partner Buyer',
    location: meta.location || pickLine('Location') || inq.country || '—',
    annualVolume: meta.annualVolume || pickLine('Estimated Annual Volume') || (inq.quantity ? `${inq.quantity}+ sets` : '—'),
    website: meta.website || pickLine('Website / Social') || '',
    notes: meta.notes || pickLine('Notes') || '',
    sportsLines: sportsRaw,
  };
}

export function parseThreeDFields(inq = {}) {
  const msg = String(inq.message || '');
  const pickLine = (label) => {
    const rx = new RegExp(`^${label}\\s*:\\s*(.+)$`, 'im');
    const m = msg.match(rx);
    return m ? m[1].trim() : '';
  };

  let roster = Array.isArray(inq.roster) && inq.roster.length > 0 ? inq.roster : [];
  if (roster.length === 0 && msg.includes('Roster:')) {
    const rosterLines = msg.split('Roster:')[1]?.trim().split(/\r?\n/) || [];
    roster = rosterLines
      .map((line, idx) => {
        const m = line.match(/^\d+\.\s*Name:\s*"([^"]*)",\s*Number:\s*"([^"]*)",\s*Size:\s*"([^"]*)"/i);
        if (!m) return null;
        return {
          id: idx + 1,
          name: m[1] === '(Blank)' ? '' : m[1],
          number: m[2] === '(Blank)' ? '' : m[2],
          size: m[3] || 'L',
        };
      })
      .filter(Boolean);
  }

  const meta = inq.metadata || {};
  const shippingAddress =
    [meta.shippingAddress, meta.city, meta.zipCode, meta.country]
      .filter(Boolean)
      .join(', ') ||
    pickLine('Shipping Address') ||
    inq.company ||
    inq.country ||
    '';

  const designConfig = inq.designConfig || {};
  const meshStates = designConfig.meshStates || {};
  const decals = Array.isArray(designConfig.decals) ? designConfig.decals : [];
  const snapshots = designConfig.snapshots || {};

  return {
    modelName: inq.modelName || pickLine('Model') || 'Custom 3D Uniform',
    shippingAddress,
    roster,
    meshEntries: Object.entries(meshStates),
    decals,
    snapshots: Object.entries(snapshots).filter(([, url]) => Boolean(url)),
    globalPattern: designConfig.globalPattern || 'None',
    materialFinish: designConfig.materialFinish || 'Matte',
    lightingPreset: designConfig.lightingPreset || 'Studio',
  };
}
