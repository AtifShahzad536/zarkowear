import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaBoxOpen,
  FaInbox,
  FaLayerGroup,
  FaPhotoVideo,
  FaNewspaper,
  FaUsers,
  FaArrowRight,
  FaClock,
  FaCube,
  FaBuilding,
} from 'react-icons/fa';
import { adminGetDashboardSummary } from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminGetDashboardSummary()
      .then((res) => {
        if (active) setData(res?.data || null);
      })
      .catch((err) => toast.error(err.message || 'Failed to load dashboard metrics'))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 bg-white border border-slate-200 rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="h-80 bg-white border border-slate-200 rounded-2xl animate-pulse" />
      </div>
    );
  }

  const kpis = data?.kpis || {};
  const trend = data?.charts?.inquiryTrend || [];
  const maxTrend = Math.max(1, ...trend.map((d) => d.count));
  const statusBars = data?.charts?.inquiryByStatus || [];
  const totalStatus = Math.max(1, statusBars.reduce((acc, s) => acc + s.count, 0));
  const catBars = data?.charts?.productsPerCategory || [];
  const maxCat = Math.max(1, ...catBars.map((c) => c.count));

  const cards = [
    { label: '3D Design Queries', value: kpis.threeDQueriesCount ?? 0, sub: `${kpis.pendingThreeDQueries ?? 0} pending mockup orders`, icon: FaCube, to: '/admin/3d-queries' },
    { label: 'Club & Store Queries', value: kpis.clubQueriesCount ?? 0, sub: `${kpis.pendingClubQueries ?? 0} pending wholesale leads`, icon: FaBuilding, to: '/admin/club-queries' },
    { label: 'General Inquiries', value: kpis.generalQueriesCount ?? 0, sub: `${kpis.pendingGeneralQueries ?? 0} pending quotes`, icon: FaInbox, to: '/admin/inquiries' },
    { label: 'Catalog & Media', value: kpis.totalProducts ?? 0, sub: `${kpis.publishedProducts ?? 0} products • ${kpis.totalMedia ?? 0} media`, icon: FaBoxOpen, to: '/admin/products' },
  ];

  // Compute SVG polyline points for 14-day trend
  const svgW = 560;
  const svgH = 160;
  const points = trend
    .map((pt, idx) => {
      const x = trend.length <= 1 ? 0 : (idx / (trend.length - 1)) * (svgW - 24) + 12;
      const y = svgH - 20 - (pt.count / maxTrend) * (svgH - 40);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Executive Dashboard</h1>
          <p className="text-sm text-slate-500">Live factory catalog, CMS content, and incoming sales inquiry metrics.</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/admin/pages"
            className="px-4 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl"
          >
            Edit Website Pages
          </Link>
          <Link
            to="/admin/products"
            className="px-4 py-2 text-xs font-semibold bg-[#4822A5] hover:bg-[#3B1B88] text-white rounded-xl"
          >
            Manage Catalog
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              to={c.to}
              className="bg-white border border-slate-200 hover:border-[#4822A5]/40 rounded-2xl p-5 shadow-xs transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{c.label}</span>
                <div className="h-9 w-9 rounded-xl bg-[#4822A5]/10 text-[#4822A5] flex items-center justify-center">
                  <Icon />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900 mt-3">{c.value}</p>
              <p className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                <span>{c.sub}</span>
                <FaArrowRight className="opacity-0 group-hover:opacity-100 text-[#4822A5] transition-opacity" />
              </p>
            </Link>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900">14-Day Inquiry Volume</h2>
              <p className="text-xs text-slate-400">Daily quotes, custom builder &amp; club registration submissions</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-50 text-[#4822A5]">
              Live DB Stream
            </span>
          </div>
          <div className="w-full overflow-x-auto">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44">
              <line x1="12" y1={svgH - 20} x2={svgW - 12} y2={svgH - 20} stroke="#E2E8F0" strokeWidth="1" />
              {points && (
                <polyline
                  fill="none"
                  stroke="#4822A5"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={points}
                />
              )}
              {trend.map((pt, idx) => {
                const x = trend.length <= 1 ? 0 : (idx / (trend.length - 1)) * (svgW - 24) + 12;
                const y = svgH - 20 - (pt.count / maxTrend) * (svgH - 40);
                return (
                  <g key={pt.date}>
                    <circle cx={x} cy={y} r="3.5" fill="#4822A5" />
                    {idx % 2 === 0 && (
                      <text x={x} y={svgH - 5} fontSize="9" textAnchor="middle" fill="#94A3B8">
                        {pt.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Inquiry Pipeline Status</h2>
            <p className="text-xs text-slate-400">Breakdown across active CRM leads</p>
          </div>
          <div className="space-y-3">
            {statusBars.length === 0 ? (
              <p className="text-xs text-slate-400">No inquiries yet</p>
            ) : (
              statusBars.map((s) => (
                <div key={s.status} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>{s.status}</span>
                    <span>{s.count}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#4822A5] rounded-full"
                      style={{ width: `${Math.round((s.count / totalStatus) * 100)}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Top Categories + Recent Inquiries & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Catalog Density by Sport</h2>
            <Link to="/admin/categories" className="text-xs text-[#4822A5] hover:underline">
              All Sports
            </Link>
          </div>
          <div className="space-y-2.5">
            {catBars.slice(0, 8).map((c) => (
              <div key={c.category} className="flex items-center gap-3 text-xs">
                <span className="w-28 truncate capitalize font-medium text-slate-600">{c.category}</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-800 rounded-full"
                    style={{ width: `${Math.round((c.count / maxCat) * 100)}%` }}
                  />
                </div>
                <span className="w-8 text-right font-semibold text-slate-800">{c.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Latest Inquiries &amp; Custom Mockups</h2>
            <Link to="/admin/inquiries" className="text-xs text-[#4822A5] hover:underline">
              Open CRM
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {(data?.recentInquiries || []).slice(0, 6).map((inq) => {
              const targetRoute =
                inq.type === '3d_design' || inq.modelUrl || inq.designConfig?.snapshots?.front
                  ? `/admin/3d-queries?id=${inq._id}`
                  : inq.type === 'club_store_registration'
                    ? `/admin/club-queries?id=${inq._id}`
                    : `/admin/inquiries?id=${inq._id}`;
              return (
              <Link
                key={inq._id}
                to={targetRoute}
                className="py-2.5 flex items-center justify-between gap-4 hover:bg-slate-50 px-2 rounded-lg transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{inq.name}</p>
                  <p className="text-xs text-slate-400 truncate">
                    {inq.email} &bull; {inq.type?.replace(/_/g, ' ')}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {inq.status || 'Pending'}
                  </span>
                  <span className="text-[11px] text-slate-400 hidden sm:inline-flex items-center gap-1">
                    <FaClock className="text-[10px]" />
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Audit Shortcut */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <FaUsers className="text-[#4822A5]" />
          <span>Recent changes are recorded in your immutable Activity Audit Trail.</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/admin/activity-logs" className="text-xs font-semibold text-[#4822A5] hover:underline">
            View Audit Trail
          </Link>
          <Link to="/admin/system" className="text-xs font-semibold text-slate-700 hover:underline flex items-center gap-1">
            <FaNewspaper className="text-[11px]" /> Generate DB Backup
          </Link>
        </div>
      </div>
    </div>
  );
}
