import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, AlertCircle, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import supabase from '../lib/supabase';
import { signInWithGoogle } from '../lib/googleAuth';
import { useAuth } from '../contexts/AuthContext';
import { usePageMeta } from '../lib/seo';
import BrandLogo from '../components/BrandLogo';

export default function AdminLogin() {
  usePageMeta({
    title: 'Admin Portal Sign In',
    description: 'Secure administrative login for ORBIVEX TECHNOLOGIES operations and CMS dashboard.',
    path: '/admin/login',
  });

  const { user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/admin', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const { error: signUpErr } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (signUpErr) throw signUpErr;
        setInfo('Account created! You can now sign in to the Admin Dashboard.');
        setIsSignUp(false);
      } else {
        const { error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInErr) throw signInErr;
        navigate('/admin', { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('admin@orbivex.co.ke');
    setPassword('Password123!');
    setError('');
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0B1220] px-4 py-12 text-white">
      <div className="absolute inset-0 bg-tech-grid opacity-70" />
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#2563EB]/20 blur-[130px]" />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/">
            <BrandLogo variant="dark" layout="horizontal" />
          </Link>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/30 bg-[#101D35] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22D3EE]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin Operations Portal
          </span>
        </div>

        <div className="rounded-2xl border border-white/12 bg-[#101D35] p-7 shadow-2xl sm:p-8">
          <h1 className="font-display text-2xl font-bold text-white">
            {isSignUp ? 'Create Admin Account' : 'Sign In to Dashboard'}
          </h1>
          <p className="mt-1.5 text-xs text-slate-400">
            Manage inquiries, quote pipelines, career applicants, auto-response logs, and live website content.
          </p>

          {/* Demo Admin Credentials Box */}
          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#22D3EE]/25 bg-[#0B1220]/80 px-4 py-3 text-xs">
            <div>
              <p className="font-semibold text-[#22D3EE]">Demo Admin Account</p>
              <p className="text-slate-300">admin@orbivex.co.ke · Password123!</p>
            </div>
            <button
              type="button"
              onClick={fillDemoCredentials}
              className="shrink-0 rounded-lg bg-[#2563EB]/25 px-3 py-1.5 text-[11px] font-semibold text-[#22D3EE] hover:bg-[#2563EB] hover:text-white transition-colors cursor-pointer"
            >
              Auto-Fill
            </button>
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {info && (
            <div className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
              {info}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
                Admin Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@orbivex.co.ke"
                  className="w-full rounded-lg border border-white/15 bg-[#0B1220] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/25"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-white/15 bg-[#0B1220] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/25"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  {isSignUp ? 'Register Account' : 'Sign In to Admin Portal'}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
            <span className="h-px flex-1 bg-white/10" />
            <span>or continue with</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <button
            type="button"
            onClick={() => signInWithGoogle('ORBIVEX TECHNOLOGIES Admin')}
            className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            Sign in with Google
          </button>

          <div className="mt-5 text-center text-xs text-slate-400">
            <button
              type="button"
              onClick={() => {
                setIsSignUp((prev) => !prev);
                setError('');
              }}
              className="hover:text-[#22D3EE] cursor-pointer"
            >
              {isSignUp ? 'Already have an admin account? Sign in' : 'Need a new admin login? Register'}
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to ORBIVEX Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
