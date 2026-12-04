import React, { useEffect, useState } from 'react';
import { FaDatabase, FaDownload, FaSave, FaTools } from 'react-icons/fa';
import {
  adminCreateBackup,
  adminGetSettings,
  adminListBackups,
  adminUpdateSettings,
  getApiBase,
} from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminSystemPage() {
  const [backups, setBackups] = useState([]);
  const [settings, setSettings] = useState(null);
  const [creating, setCreating] = useState(false);

  const load = async () => {
    try {
      const [bRes, sRes] = await Promise.all([adminListBackups(), adminGetSettings()]);
      setBackups(bRes?.data?.items || []);
      setSettings(sRes?.data?.settings || null);
    } catch (err) {
      toast.error(err.message || 'Failed to load system info');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleBackup = async () => {
    setCreating(true);
    try {
      await adminCreateBackup('Manual snapshot from Admin Panel');
      toast.success('Database JSON backup generated');
      load();
    } catch (err) {
      toast.error(err.message || 'Backup failed');
    } finally {
      setCreating(false);
    }
  };

  const handleSaveSystem = async () => {
    try {
      await adminUpdateSettings({ systemFeatures: settings.systemFeatures });
      toast.success('System toggles saved');
    } catch (err) {
      toast.error(err.message || 'Failed to save system toggles');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Backups, Maintenance &amp; System Controls</h1>
        <p className="text-sm text-slate-500">Export safe Zarko-scoped JSON database backups and manage storefront runtime toggles.</p>
      </div>

      {settings?.systemFeatures && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FaTools className="text-[#4822A5]" /> Feature Flags &amp; Maintenance Mode
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <label className="flex items-center gap-2 font-medium text-slate-700">
              <input
                type="checkbox"
                checked={Boolean(settings.systemFeatures.maintenanceMode)}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    systemFeatures: { ...settings.systemFeatures, maintenanceMode: e.target.checked },
                  })
                }
              />
              Enable Public Maintenance Mode
            </label>
            <label className="flex items-center gap-2 font-medium text-slate-700">
              <input
                type="checkbox"
                checked={settings.systemFeatures.aiAssistantEnabled !== false}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    systemFeatures: { ...settings.systemFeatures, aiAssistantEnabled: e.target.checked },
                  })
                }
              />
              Enable Storefront AI Assistant
            </label>
            <label className="flex items-center gap-2 font-medium text-slate-700">
              <input
                type="checkbox"
                checked={settings.systemFeatures.builder3dEnabled !== false}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    systemFeatures: { ...settings.systemFeatures, builder3dEnabled: e.target.checked },
                  })
                }
              />
              Enable 3D Uniform Builder
            </label>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Admin Session Idle Timeout (Minutes)</label>
              <input
                type="number"
                min={5}
                value={settings.systemFeatures.adminIdleTimeoutMinutes || 120}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    systemFeatures: { ...settings.systemFeatures, adminIdleTimeoutMinutes: Number(e.target.value) },
                  })
                }
                className="w-32 px-3 py-1.5 text-sm border border-slate-300"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Maintenance Notice Message</label>
            <input
              value={settings.systemFeatures.maintenanceMessage || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  systemFeatures: { ...settings.systemFeatures, maintenanceMessage: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-sm border border-slate-300"
            />
          </div>
          <button
            type="button"
            onClick={handleSaveSystem}
            className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold bg-[#4822A5] text-white"
          >
            <FaSave /> Save System Settings
          </button>
        </div>
      )}

      {/* Database Backups */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FaDatabase className="text-[#4822A5]" /> Database Backups ({backups.length})
          </h2>
          <button
            type="button"
            onClick={handleBackup}
            disabled={creating}
            className="px-4 py-2 text-xs font-semibold bg-[#4822A5] hover:bg-[#3B1B88] text-white"
          >
            {creating ? 'Generating...' : 'Create Backup Now'}
          </button>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {backups.map((b) => (
            <div key={b._id} className="py-3 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono font-semibold text-slate-900">{b.filename}</p>
                <p className="text-slate-400">
                  {(Number(b.fileSizeBytes || 0) / 1024).toFixed(1)} KB &bull; {b.collections?.length || 0} collections &bull; {new Date(b.createdAt).toLocaleString()}
                </p>
              </div>
              <a
                href={`${getApiBase()}/api/v1/admin/backups/${b._id}/download`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold"
              >
                <FaDownload /> Download JSON
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
