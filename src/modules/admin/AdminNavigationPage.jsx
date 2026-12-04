import React, { useEffect, useState } from 'react';
import { FaPlus, FaSave, FaTrash, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { adminListMenus, adminUpdateMenu } from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminNavigationPage() {
  const [menus, setMenus] = useState([]);
  const [selectedLoc, setSelectedLoc] = useState('header_main');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await adminListMenus();
      const list = res?.data?.menus || [];
      setMenus(list);
      if (list.length && !list.some((m) => m.location === selectedLoc)) {
        setSelectedLoc(list[0].location);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to load navigation menus');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const currentMenu = menus.find((m) => m.location === selectedLoc);

  const updateCurrentItems = (items) => {
    setMenus((prev) => prev.map((m) => (m.location === selectedLoc ? { ...m, items } : m)));
  };

  const handleMove = (idx, dir) => {
    if (!currentMenu) return;
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= currentMenu.items.length) return;
    const copy = [...currentMenu.items];
    const [moved] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, moved);
    updateCurrentItems(copy.map((it, i) => ({ ...it, sortOrder: i + 1 })));
  };

  const handleSave = async () => {
    if (!currentMenu) return;
    setSaving(true);
    try {
      await adminUpdateMenu(currentMenu.location, {
        title: currentMenu.title,
        isActive: currentMenu.isActive,
        items: currentMenu.items,
      });
      toast.success(`Saved ${currentMenu.title}`);
    } catch (err) {
      toast.error(err.message || 'Failed to save menu');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Navigation Menus</h1>
          <p className="text-sm text-slate-500">Edit header navigation, sports ribbon, footer columns, and mobile links.</p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving || !currentMenu}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4822A5] hover:bg-[#3B1B88] text-white text-xs font-semibold rounded-xl"
        >
          <FaSave /> {saving ? 'Saving...' : 'Save Active Menu'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {menus.map((m) => (
          <button
            key={m.location}
            type="button"
            onClick={() => setSelectedLoc(m.location)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors ${
              selectedLoc === m.location
                ? 'bg-[#4822A5] text-white border-[#4822A5]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {m.title}
          </button>
        ))}
      </div>

      {currentMenu && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">{currentMenu.title}</h2>
            <button
              type="button"
              onClick={() =>
                updateCurrentItems([
                  ...(currentMenu.items || []),
                  {
                    id: `nav-${Date.now()}`,
                    label: 'New Link',
                    url: '/products',
                    target: '_self',
                    isVisible: true,
                    sortOrder: (currentMenu.items?.length || 0) + 1,
                  },
                ])
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#4822A5]/10 text-[#4822A5] text-xs font-semibold rounded-lg"
            >
              <FaPlus /> Add Link
            </button>
          </div>

          <div className="space-y-3">
            {(currentMenu.items || []).map((item, idx) => (
              <div key={item.id || idx} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center p-3 border border-slate-200 rounded-xl bg-slate-50/50">
                <div className="md:col-span-4">
                  <input
                    value={item.label}
                    onChange={(e) => {
                      const next = [...currentMenu.items];
                      next[idx] = { ...item, label: e.target.value };
                      updateCurrentItems(next);
                    }}
                    placeholder="Label"
                    className="w-full px-3 py-1.5 text-sm border border-slate-300 bg-white font-medium"
                  />
                </div>
                <div className="md:col-span-4">
                  <input
                    value={item.url}
                    onChange={(e) => {
                      const next = [...currentMenu.items];
                      next[idx] = { ...item, url: e.target.value };
                      updateCurrentItems(next);
                    }}
                    placeholder="/path or https://..."
                    className="w-full px-3 py-1.5 text-sm border border-slate-300 bg-white font-mono"
                  />
                </div>
                <div className="md:col-span-2 flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={item.isVisible !== false}
                      onChange={(e) => {
                        const next = [...currentMenu.items];
                        next[idx] = { ...item, isVisible: e.target.checked };
                        updateCurrentItems(next);
                      }}
                    />
                    Visible
                  </label>
                </div>
                <div className="md:col-span-2 flex items-center justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, -1)}
                    disabled={idx === 0}
                    className="p-2 border border-slate-200 bg-white text-slate-600 disabled:opacity-30"
                  >
                    <FaArrowUp className="text-xs" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 1)}
                    disabled={idx === currentMenu.items.length - 1}
                    className="p-2 border border-slate-200 bg-white text-slate-600 disabled:opacity-30"
                  >
                    <FaArrowDown className="text-xs" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCurrentItems(currentMenu.items.filter((_, i) => i !== idx))}
                    className="p-2 border border-red-200 bg-white text-red-600 hover:bg-red-50"
                  >
                    <FaTrash className="text-xs" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
