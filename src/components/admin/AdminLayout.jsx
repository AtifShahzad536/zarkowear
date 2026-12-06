import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaLayerGroup,
  FaBars,
  FaCompass,
  FaBoxOpen,
  FaThLarge,
  FaInbox,
  FaPhotoVideo,
  FaShareAlt,
  FaSearchLocation,
  FaNewspaper,
  FaCog,
  FaUsersCog,
  FaChartBar,
  FaBell,
  FaHistory,
  FaDatabase,
  FaExternalLinkAlt,
  FaSignOutAlt,
  FaSearch,
  FaChevronLeft,
  FaChevronRight,
  FaCube,
  FaBuilding,
} from 'react-icons/fa';
import {
  adminGetDashboardSummary,
  adminGetSettings,
  adminListNotifications,
  adminLogoutV1,
  adminMarkNotificationRead,
  adminMe,
  getAdminToken,
} from '../../services/cmsApi';
import toast from 'react-hot-toast';

const NAV_GROUPS = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', to: '/admin', exact: true, icon: FaTachometerAlt },
      { label: 'Reports & Analytics', to: '/admin/reports', icon: FaChartBar },
    ],
  },
  {
    title: 'CMS & Structure',
    items: [
      { label: 'Pages & Builder', to: '/admin/pages', icon: FaLayerGroup },
      { label: 'Navigation Menus', to: '/admin/navigation', icon: FaCompass },
      { label: 'Media Library', to: '/admin/media', icon: FaPhotoVideo },
      { label: 'Blog & Articles', to: '/admin/blogs', icon: FaNewspaper },
    ],
  },
  {
    title: 'Catalog & CRM',
    items: [
      { label: 'Products Catalog', to: '/admin/products', icon: FaBoxOpen },
      { label: 'Categories & Sports', to: '/admin/categories', icon: FaThLarge },
      { label: '3D Design Queries', to: '/admin/3d-queries', icon: FaCube, badgeKey: 'pendingThreeDQueries' },
      { label: 'Club & Store Queries', to: '/admin/club-queries', icon: FaBuilding, badgeKey: 'pendingClubQueries' },
      { label: 'General Inquiries', to: '/admin/inquiries', icon: FaInbox, badgeKey: 'pendingGeneralQueries' },
    ],
  },
  {
    title: 'Growth & System',
    items: [
      { label: 'Social Channels', to: '/admin/social', icon: FaShareAlt },
      { label: 'SEO & Redirects', to: '/admin/seo', icon: FaSearchLocation },
      { label: 'Website Settings', to: '/admin/settings', icon: FaCog },
      { label: 'Users & RBAC', to: '/admin/users', icon: FaUsersCog },
      { label: 'Notifications', to: '/admin/notifications', icon: FaBell },
      { label: 'Activity Logs', to: '/admin/activity-logs', icon: FaHistory },
      { label: 'Backups & Maintenance', to: '/admin/system', icon: FaDatabase },
    ],
  },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const [idleMinutes, setIdleMinutes] = useState(120);
  const [crmBadges, setCrmBadges] = useState({});

  const navigate = useNavigate();
  const location = useLocation();
  const lastActivityRef = useRef(Date.now());

  useEffect(() => {
    setMobileOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let active = true;
    const init = async () => {
      if (!getAdminToken()) {
        navigate('/admin/login', { replace: true });
        return;
      }
      try {
        const [meRes, notifRes, settingsRes, summaryRes] = await Promise.all([
          adminMe(),
          adminListNotifications().catch(() => ({ data: { items: [], unreadCount: 0 } })),
          adminGetSettings().catch(() => ({ data: { settings: null } })),
          adminGetDashboardSummary().catch(() => ({ data: { kpis: {} } })),
        ]);
        if (!active) return;
        setUser(meRes?.data?.user || null);
        setNotifications(notifRes?.data?.items || []);
        setUnreadCount(notifRes?.data?.unreadCount || 0);
        setCrmBadges(summaryRes?.data?.kpis || {});
        const cfgMinutes = settingsRes?.data?.settings?.systemFeatures?.adminIdleTimeoutMinutes;
        if (cfgMinutes && cfgMinutes >= 5) {
          setIdleMinutes(cfgMinutes);
        }
      } catch {
        if (active) {
          await adminLogoutV1();
          navigate('/admin/login', { replace: true });
        }
      }
    };
    init();
    return () => {
      active = false;
    };
  }, [navigate]);

  // Configurable session idle watcher (default 120 minutes, never 1-minute kick or reload wipe)
  useEffect(() => {
    const bump = () => {
      lastActivityRef.current = Date.now();
    };
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, bump, { passive: true }));

    const timer = setInterval(async () => {
      const elapsedMins = (Date.now() - lastActivityRef.current) / 60000;
      if (elapsedMins >= idleMinutes) {
        toast('Session timed out due to extended inactivity.');
        await adminLogoutV1();
        navigate('/admin/login', { replace: true });
      }
    }, 60000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, bump));
      clearInterval(timer);
    };
  }, [idleMinutes, navigate]);

  const handleLogout = async () => {
    await adminLogoutV1();
    toast.success('Signed out cleanly');
    navigate('/admin/login', { replace: true });
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (!quickQuery.trim()) return;
    navigate(`/admin/products?q=${encodeURIComponent(quickQuery.trim())}`);
  };

  const handleNotificationClick = async (n) => {
    if (!n.isRead) {
      await adminMarkNotificationRead(n._id).catch(() => {});
      setUnreadCount((c) => Math.max(0, c - 1));
      setNotifications((prev) => prev.map((x) => (x._id === n._id ? { ...x, isRead: true } : x)));
    }
    setNotifOpen(false);
    if (n.link) navigate(n.link);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      <div className="h-16 px-4 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
        <Link to="/admin" className="flex items-center gap-2.5 overflow-hidden">
          <div className="h-8 w-8 rounded-lg bg-[#4822A5] text-white font-bold text-sm flex items-center justify-center shrink-0">
            Z
          </div>
          {!collapsed && (
            <div className="truncate">
              <p className="text-sm font-bold text-slate-900 leading-tight">ZARKO CMS</p>
              <p className="text-[11px] text-slate-400">Enterprise Panel</p>
            </div>
          )}
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className="hidden lg:flex h-7 w-7 rounded-md border border-slate-200 text-slate-500 hover:bg-slate-100 items-center justify-center text-xs"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            {!collapsed && (
              <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {group.title}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={Boolean(item.exact)}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#4822A5]/10 text-[#4822A5]'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`
                    }
                  >
                    <Icon className="text-sm shrink-0" />
                    {!collapsed && (
                      <span className="flex-1 flex items-center justify-between gap-2 truncate">
                        <span className="truncate">{item.label}</span>
                        {item.badgeKey && crmBadges[item.badgeKey] > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#4822A5] text-white text-[10px] font-bold leading-none">
                            {crmBadges[item.badgeKey]}
                          </span>
                        )}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-slate-200 shrink-0">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
        >
          <FaSignOutAlt />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="admin-shell min-h-screen flex bg-[#F7F7F9] text-[#111111]">
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:block shrink-0 transition-all duration-200 ${collapsed ? 'w-[72px]' : 'w-64'}`}>
        <div className="sticky top-0 h-screen">{renderSidebarContent()}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 h-full shadow-xl">{renderSidebarContent()}</div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600"
            >
              <FaBars />
            </button>

            <form onSubmit={handleQuickSearch} className="hidden sm:flex items-center relative max-w-sm flex-1">
              <FaSearch className="absolute left-3 text-slate-400 text-xs" />
              <input
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Quick search catalog SKU or name..."
                className="w-full pl-8 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-[#4822A5]"
              />
            </form>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg"
            >
              <span>View Storefront</span>
              <FaExternalLinkAlt className="text-[10px]" />
            </a>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                className="relative h-9 w-9 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600"
                title="Notifications"
              >
                <FaBell className="text-sm" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#4822A5] text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-800">Notifications</span>
                    <Link to="/admin/notifications" className="text-xs text-[#4822A5] hover:underline">
                      View All
                    </Link>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-xs text-slate-400 text-center">No recent notifications</p>
                    ) : (
                      notifications.slice(0, 6).map((n) => (
                        <button
                          key={n._id}
                          type="button"
                          onClick={() => handleNotificationClick(n)}
                          className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors ${
                            !n.isRead ? 'bg-[#4822A5]/[0.04]' : ''
                          }`}
                        >
                          <p className="text-xs font-semibold text-slate-800">{n.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Active Admin Profile Pill */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <div className="h-8 w-8 rounded-full bg-[#4822A5]/10 text-[#4822A5] font-semibold text-xs flex items-center justify-center uppercase">
                {(user?.name || user?.email || 'A').slice(0, 2)}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-slate-800 leading-none">{user?.name || 'ZARKO Admin'}</p>
                <p className="text-[11px] text-slate-400 capitalize mt-0.5">{user?.role?.replace(/_/g, ' ') || 'admin'}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
}
