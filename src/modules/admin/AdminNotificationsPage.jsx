import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBell, FaCheckDouble } from 'react-icons/fa';
import {
  adminListNotifications,
  adminMarkAllNotificationsRead,
  adminMarkNotificationRead,
} from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminNotificationsPage() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const res = await adminListNotifications();
      setItems(res?.data?.items || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load notifications');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleMarkAll = async () => {
    await adminMarkAllNotificationsRead();
    toast.success('All notifications marked read');
    load();
  };

  const openItem = async (n) => {
    if (!n.isRead) await adminMarkNotificationRead(n._id);
    if (n.link) navigate(n.link);
    else load();
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications Center</h1>
          <p className="text-sm text-slate-500">Alerts for incoming team quotes, club applications, and CMS publishes.</p>
        </div>
        <button
          type="button"
          onClick={handleMarkAll}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50"
        >
          <FaCheckDouble /> Mark All Read
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 shadow-xs">
        {items.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-400">No notifications recorded yet.</p>
        ) : (
          items.map((n) => (
            <button
              key={n._id}
              type="button"
              onClick={() => openItem(n)}
              className={`w-full text-left p-4 flex items-start justify-between gap-4 hover:bg-slate-50 transition-colors ${
                !n.isRead ? 'bg-[#4822A5]/[0.04]' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-1 h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${!n.isRead ? 'bg-[#4822A5] text-white' : 'bg-slate-100 text-slate-400'}`}>
                  <FaBell className="text-xs" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{n.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                </div>
              </div>
              <span className="text-[11px] text-slate-400 shrink-0">{new Date(n.createdAt).toLocaleString()}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
