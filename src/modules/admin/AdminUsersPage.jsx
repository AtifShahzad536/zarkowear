import React, { useEffect, useState } from 'react';
import { FaPlus, FaTrash, FaShieldAlt } from 'react-icons/fa';
import {
  adminCreateUser,
  adminDeleteUser,
  adminListRoles,
  adminListUsers,
  adminUpdateUser,
} from '../../services/cmsApi';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'editor' });

  const load = async () => {
    try {
      const [uRes, rRes] = await Promise.all([adminListUsers(), adminListRoles()]);
      setUsers(uRes?.data?.users || []);
      setRoles(rRes?.data?.roles || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load team accounts');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await adminCreateUser(form);
      toast.success('Team user added');
      setForm({ name: '', email: '', password: '', role: 'editor' });
      load();
    } catch (err) {
      toast.error(err.message || 'Create failed');
    }
  };

  const handleRoleChange = async (u, role) => {
    try {
      await adminUpdateUser(u._id, { role });
      toast.success(`Role updated for ${u.email}`);
      load();
    } catch (err) {
      toast.error(err.message || 'Update failed');
    }
  };

  const handleDelete = async (u) => {
    if (!window.confirm(`Suspend & remove "${u.email}"?`)) return;
    try {
      await adminDeleteUser(u._id);
      toast.success('User deactivated');
      load();
    } catch (err) {
      toast.error(err.message || 'Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Team Users &amp; RBAC Roles</h1>
        <p className="text-sm text-slate-500">Invite editors, sales managers, and media coordinators with least-privilege permissions.</p>
      </div>

      <form onSubmit={handleCreate} className="bg-white border border-slate-200 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Sara Khan" className="w-full px-3 py-2 text-sm border border-slate-300" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
          <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="team@zarkowear.com" className="w-full px-3 py-2 text-sm border border-slate-300" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Temp Password</label>
          <input required minLength={8} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min 8 chars" className="w-full px-3 py-2 text-sm border border-slate-300" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Role</label>
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 bg-white">
            {roles.map((r) => (
              <option key={r.slug} value={r.slug}>{r.name}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="py-2.5 px-4 bg-[#4822A5] text-white text-xs font-semibold flex items-center justify-center gap-1">
          <FaPlus /> Invite User
        </button>
      </form>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Assigned Role</th>
              <th className="py-3 px-4">Last Login</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="py-3 px-4">
                  <p className="font-semibold text-slate-900">{u.name || u.email}</p>
                  <p className="text-xs text-slate-400">{u.email}</p>
                </td>
                <td className="py-3 px-4">
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u, e.target.value)}
                    className="px-2.5 py-1 text-xs border border-slate-300 bg-white"
                  >
                    {roles.map((r) => (
                      <option key={r.slug} value={r.slug}>{r.name}</option>
                    ))}
                  </select>
                </td>
                <td className="py-3 px-4 text-xs text-slate-500">
                  {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString() : 'Never logged in'}
                </td>
                <td className="py-3 px-4 text-right">
                  <button type="button" onClick={() => handleDelete(u)} className="px-2.5 py-1.5 text-xs bg-red-50 text-red-600">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Roles Reference */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((r) => (
          <div key={r.slug} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
            <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <FaShieldAlt className="text-[#4822A5]" /> {r.name}
            </p>
            <p className="text-xs text-slate-500">{r.description}</p>
            <p className="text-[11px] font-mono text-slate-400">
              {r.permissions?.includes('*') ? 'All system permissions' : `${r.permissions?.length || 0} granular permissions`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
