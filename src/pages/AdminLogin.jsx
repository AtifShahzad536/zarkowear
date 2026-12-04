import React, { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaLock, FaEnvelope, FaShieldAlt, FaArrowLeft } from 'react-icons/fa';
import { adminForgotPassword, adminLoginV1, adminResetPassword } from '../services/cmsApi';

export default function AdminLogin() {
  const [searchParams] = useSearchParams();
  const initialResetToken = searchParams.get('resetToken') || '';
  const [mode, setMode] = useState(initialResetToken ? 'reset' : 'login');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetToken, setResetToken] = useState(initialResetToken);
  const [newPassword, setNewPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from || '/admin';

  const handleLogin = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await adminLoginV1(email, password);
      toast.success(`Welcome back, ${res?.user?.name || res?.email || 'Admin'}`);
      navigate(fromPath, { replace: true });
    } catch (err) {
      toast.error(err.message || 'Invalid credentials');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await adminForgotPassword(email);
      toast.success('If an account exists for that email, reset instructions were sent.');
      setMode('login');
    } catch (err) {
      toast.error(err.message || 'Unable to process reset request');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await adminResetPassword(resetToken, newPassword);
      toast.success('Password updated cleanly! Sign in with your new password.');
      setMode('login');
    } catch (err) {
      toast.error(err.message || 'Invalid or expired reset token');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-shell min-h-screen flex items-center justify-center p-4 bg-[#F7F7F9]">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-lg p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#4822A5] text-white flex items-center justify-center">
              <FaShieldAlt />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">ZARKO CMS Admin</h1>
              <p className="text-xs text-slate-500">Enterprise Sportswear Control Panel</p>
            </div>
          </div>
          <Link to="/" className="text-xs text-slate-500 hover:text-slate-900 inline-flex items-center gap-1">
            <FaArrowLeft /> Site
          </Link>
        </div>

        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">
                Work Email
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@zarkowear.com"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 focus:outline-none focus:border-[#4822A5]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 focus:outline-none focus:border-[#4822A5]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Protected by RBAC &amp; JWT</span>
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="font-medium text-[#4822A5] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-[#4822A5] hover:bg-[#3B1B88] text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>
        )}

        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className="space-y-4">
            <p className="text-sm text-slate-600">
              Enter your admin email address to receive a time-limited password reset link.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@zarkowear.com"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 focus:outline-none focus:border-[#4822A5]"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="px-4 py-2.5 border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-2.5 bg-[#4822A5] hover:bg-[#3B1B88] text-white text-sm font-semibold"
              >
                {submitting ? 'Sending...' : 'Send Reset Link'}
              </button>
            </div>
          </form>
        )}

        {mode === 'reset' && (
          <form onSubmit={handleReset} className="space-y-4">
            <p className="text-sm text-slate-600">Set a strong new password (minimum 8 characters).</p>
            <input
              type="text"
              required
              value={resetToken}
              onChange={(e) => setResetToken(e.target.value)}
              placeholder="Reset token"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
            />
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (min 8 characters)"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-[#4822A5] hover:bg-[#3B1B88] text-white text-sm font-semibold"
            >
              {submitting ? 'Updating...' : 'Reset Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
