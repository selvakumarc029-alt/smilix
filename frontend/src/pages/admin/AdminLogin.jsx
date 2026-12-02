import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, LogIn, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import BlobButton from '../../components/BlobButton';

export default function AdminLogin() {
  const { login, admin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@smilixdental.com');
  const [password, setPassword] = useState('Smilix@2026');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (admin) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B253A] px-4 py-14">
      <div className="mb-5">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Smilix Dental Website
        </Link>
      </div>
      <div className="w-full max-w-md rounded-[24px] border border-sky-100 bg-white p-8 shadow-2xl">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-sky-500 text-white shadow-md">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            Smilix Admin Portal
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Sign in to manage patient appointments &amp; clinic inquiries.
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-sky-200 bg-sky-50/30 px-4 py-3 text-sm outline-none focus:border-teal-600 focus:bg-white"
            />
          </div>

          <BlobButton
            type="submit"
            disabled={loading}
            className="w-full px-5 py-3.5 text-sm font-semibold"
          >
            <LogIn className="h-4 w-4" />
            {loading ? 'Signing In...' : 'Sign In to Dashboard'}
          </BlobButton>
        </form>

        <div className="mt-6 rounded-xl border border-sky-100 bg-sky-50 p-3.5 text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-bold text-teal-700">
            <Sparkles className="h-3.5 w-3.5" /> Demo Admin Credentials
          </div>
          <p className="mt-1">
            Email: <code className="font-semibold">admin@smilixdental.com</code>
          </p>
          <p>
            Password: <code className="font-semibold">Smilix@2026</code>
          </p>
        </div>
      </div>
    </div>
  );
}
