import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  FileSpreadsheet,
  Briefcase,
  Bell,
  FolderKanban,
  Newspaper,
  Users,
  LogOut,
  ExternalLink,
  RefreshCw,
  Trash2,
  Send,
  Plus,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Menu,
  X,
  FileText,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePageMeta } from '../lib/seo';
import BrandLogo from '../components/BrandLogo';

type AdminTab =
  | 'overview'
  | 'inquiries'
  | 'quotes'
  | 'applications'
  | 'notifications'
  | 'projects'
  | 'articles'
  | 'careers';

interface AdminSnapshot {
  adminEmail: string;
  inquiries: any[];
  quotes: any[];
  applications: any[];
  notificationLogs: any[];
  projects: any[];
  articles: any[];
  jobs: any[];
  subscribers: any[];
}

export default function AdminDashboard() {
  usePageMeta({
    title: 'Admin Dashboard',
    description: 'ORBIVEX TECHNOLOGIES Operations, Inquiries, CRM & Live Website CMS Dashboard.',
    path: '/admin',
  });

  const { session, user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileNav, setMobileNav] = useState(false);
  const [data, setData] = useState<AdminSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Reply Modal State
  const [replyTarget, setReplyTarget] = useState<{
    source_type: 'inquiry' | 'quote';
    source_id: number;
    name: string;
    email: string;
    phone: string;
    service: string;
  } | null>(null);
  const [replyForm, setReplyForm] = useState({
    subject: '',
    message: '',
    send_email: true,
    send_whatsapp: true,
  });
  const [sendingReply, setSendingReply] = useState(false);

  // Create Project Form
  const [projectForm, setProjectForm] = useState({
    title: '',
    category: 'Software Engineering',
    industry: 'Financial Services',
    client_name: '',
    duration: '12 Weeks',
    summary: '',
    challenge: '',
    solution: '',
    technologies: 'React, TypeScript, Node.js, PostgreSQL',
    is_featured: true,
    is_sample: false,
  });

  // Create Article Form
  const [articleForm, setArticleForm] = useState({
    title: '',
    category: 'Cybersecurity',
    author_name: 'ORBIVEX Engineering Desk',
    author_role: 'Technology Advisory',
    read_time: '5 min read',
    excerpt: '',
    content: '',
    tags: 'Enterprise, Technology',
    is_featured: false,
  });

  // Create Job Form
  const [jobForm, setJobForm] = useState({
    title: '',
    department: 'Software Engineering',
    location: 'Nairobi, Kenya (Hybrid)',
    employment_type: 'Full-Time',
    experience_level: '3–5 Years Experience',
    summary: '',
  });

  const [savingCms, setSavingCms] = useState(false);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 4500);
  };

  const authHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${session?.access_token || ''}`,
  });

  const fetchDashboard = async () => {
    if (!session?.access_token) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin', { headers: authHeaders() });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to load admin data.');
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch dashboard snapshot.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [session?.access_token]);

  const handleUpdateRecord = async (table: string, id: number, updates: Record<string, any>) => {
    try {
      const res = await fetch('/api/admin', {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify({ table, id, updates }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Update failed.');
      showToast('success', 'Record updated and synced with the live website.');
      fetchDashboard();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Unable to update record.');
    }
  };

  const handleDeleteRecord = async (table: string, id: number, label: string) => {
    if (!window.confirm(`Delete this ${label}? This immediately updates the live database.`)) return;
    try {
      const res = await fetch('/api/admin', {
        method: 'DELETE',
        headers: authHeaders(),
        body: JSON.stringify({ table, id }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Delete failed.');
      showToast('success', `${label} removed successfully.`);
      fetchDashboard();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Unable to delete record.');
    }
  };

  const openReply = (target: NonNullable<typeof replyTarget>) => {
    setReplyTarget(target);
    setReplyForm({
      subject: `Re: Your ${target.service} inquiry — ORBIVEX TECHNOLOGIES`,
      message: `Hello ${target.name.split(' ')[0]},\n\nThank you for contacting ORBIVEX TECHNOLOGIES regarding ${target.service}. Our solutions team has reviewed your request and would love to schedule a brief technical discovery call at your convenience.\n\nWarm regards,\nORBIVEX TECHNOLOGIES Advisory Desk`,
      send_email: true,
      send_whatsapp: Boolean(target.phone),
    });
  };

  const handleSendReply = async (e: FormEvent) => {
    e.preventDefault();
    if (!replyTarget) return;
    setSendingReply(true);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          action: 'reply',
          payload: {
            source_type: replyTarget.source_type,
            source_id: replyTarget.source_id,
            recipient_email: replyTarget.email,
            recipient_phone: replyTarget.phone,
            subject: replyForm.subject,
            message: replyForm.message,
            send_email: replyForm.send_email,
            send_whatsapp: replyForm.send_whatsapp,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Reply dispatch failed.');
      showToast(
        'success',
        `Reply processed (${json.result?.reference_id}) — SMTP: ${json.result?.email_status}, WhatsApp: ${json.result?.whatsapp_status}`
      );
      setReplyTarget(null);
      fetchDashboard();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to send reply.');
    } finally {
      setSendingReply(false);
    }
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    setSavingCms(true);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          action: 'create_project',
          payload: {
            ...projectForm,
            technologies: projectForm.technologies
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to publish project.');
      showToast('success', 'New project published live to /projects.');
      setProjectForm({
        title: '',
        category: 'Software Engineering',
        industry: 'Financial Services',
        client_name: '',
        duration: '12 Weeks',
        summary: '',
        challenge: '',
        solution: '',
        technologies: 'React, TypeScript, Node.js, PostgreSQL',
        is_featured: true,
        is_sample: false,
      });
      fetchDashboard();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Error creating project.');
    } finally {
      setSavingCms(false);
    }
  };

  const handleCreateArticle = async (e: FormEvent) => {
    e.preventDefault();
    setSavingCms(true);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          action: 'create_article',
          payload: {
            ...articleForm,
            tags: articleForm.tags
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to publish article.');
      showToast('success', 'New article published live to /insights.');
      setArticleForm({
        title: '',
        category: 'Cybersecurity',
        author_name: 'ORBIVEX Engineering Desk',
        author_role: 'Technology Advisory',
        read_time: '5 min read',
        excerpt: '',
        content: '',
        tags: 'Enterprise, Technology',
        is_featured: false,
      });
      fetchDashboard();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Error publishing article.');
    } finally {
      setSavingCms(false);
    }
  };

  const handleCreateJob = async (e: FormEvent) => {
    e.preventDefault();
    setSavingCms(true);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          action: 'create_job',
          payload: jobForm,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to post vacancy.');
      showToast('success', 'New job opening published live to /careers.');
      setJobForm({
        title: '',
        department: 'Software Engineering',
        location: 'Nairobi, Kenya (Hybrid)',
        employment_type: 'Full-Time',
        experience_level: '3–5 Years Experience',
        summary: '',
      });
      fetchDashboard();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Error posting job.');
    } finally {
      setSavingCms(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const navItems: { id: AdminTab; label: string; icon: any; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'inquiries', label: 'Inquiries', icon: Inbox, count: data?.inquiries.length },
    { id: 'quotes', label: 'Quote Requests', icon: FileSpreadsheet, count: data?.quotes.length },
    { id: 'applications', label: 'Job Applications', icon: Briefcase, count: data?.applications.length },
    { id: 'notifications', label: 'Auto-Response Logs', icon: Bell, count: data?.notificationLogs.length },
    { id: 'projects', label: 'Projects CMS', icon: FolderKanban, count: data?.projects.length },
    { id: 'articles', label: 'Insights CMS', icon: Newspaper, count: data?.articles.length },
    { id: 'careers', label: 'Careers & Subscribers', icon: Users, count: data?.jobs.length },
  ];

  return (
    <div className="flex min-h-screen bg-[#F5F8FC] text-[#0B1220]">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex w-68 shrink-0 flex-col bg-[#0B1220] text-white border-r border-white/10">
        <div className="border-b border-white/10 px-5 py-5">
          <Link to="/" aria-label="ORBIVEX Home">
            <BrandLogo variant="dark" layout="horizontal" />
          </Link>
          <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
            Admin Command Center
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25'
                    : 'text-slate-300 hover:bg-white/6 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {typeof item.count === 'number' && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      active ? 'bg-white/20 text-white' : 'bg-white/8 text-slate-300'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 space-y-2.5">
          <Link
            to="/"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-[#22D3EE] hover:bg-white/10"
          >
            View Live Website <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <div className="flex items-center justify-between rounded-lg bg-[#101D35] px-3 py-2 text-xs">
            <span className="truncate text-slate-300">{user?.email}</span>
            <button
              type="button"
              onClick={handleSignOut}
              title="Sign Out"
              className="ml-2 text-slate-400 hover:text-rose-400 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNav && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#0B1220]/70" onClick={() => setMobileNav(false)} />
          <div className="relative z-10 flex w-72 flex-col bg-[#0B1220] text-white p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <BrandLogo variant="dark" layout="horizontal" />
              <button type="button" onClick={() => setMobileNav(false)} className="text-slate-300">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileNav(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium ${
                      activeTab === item.id ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:bg-white/8'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" /> {item.label}
                    </span>
                    {typeof item.count === 'number' && (
                      <span className="text-xs opacity-80">{item.count}</span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="border-t border-white/10 pt-3 space-y-2">
              <Link
                to="/"
                className="flex items-center justify-center gap-2 rounded-lg bg-white/10 py-2 text-xs font-semibold text-[#22D3EE]"
              >
                Live Website <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-rose-500/20 py-2 text-xs font-semibold text-rose-300"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNav(true)}
              className="rounded-lg border border-slate-200 p-2 lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-[#0B1220] sm:text-xl">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-[#64748B]">
                Live PostgreSQL synchronization with ORBIVEX TECHNOLOGIES public website
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={fetchDashboard}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#0B1220] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#101D35]"
            >
              Public Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {/* Toast Notification */}
        {toast && (
          <div className="mx-4 mt-4 sm:mx-8">
            <div
              className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold sm:text-sm ${
                toast.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-rose-200 bg-rose-50 text-rose-700'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" />
              )}
              <span>{toast.text}</span>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8">
          {loading && !data ? (
            <div className="flex items-center justify-center py-24 text-sm text-[#64748B] gap-2.5">
              <Loader2 className="h-5 w-5 animate-spin text-[#2563EB]" />
              Loading live website operations data...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
              <p className="font-semibold text-rose-700">{error}</p>
              <button
                type="button"
                onClick={fetchDashboard}
                className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : (
            data && (
              <>
                {/* 1. OVERVIEW TAB */}
                {activeTab === 'overview' && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                      {[
                        { label: 'Contact Inquiries', value: data.inquiries.length, tab: 'inquiries' as AdminTab, accent: 'text-[#2563EB]' },
                        { label: 'Quote Requests', value: data.quotes.length, tab: 'quotes' as AdminTab, accent: 'text-[#06B6D4]' },
                        { label: 'Job Applications', value: data.applications.length, tab: 'applications' as AdminTab, accent: 'text-indigo-600' },
                        { label: 'Auto-Response Logs', value: data.notificationLogs.length, tab: 'notifications' as AdminTab, accent: 'text-emerald-600' },
                        { label: 'Published Projects', value: data.projects.length, tab: 'projects' as AdminTab, accent: 'text-[#0B1220]' },
                        { label: 'Insights Articles', value: data.articles.length, tab: 'articles' as AdminTab, accent: 'text-[#0B1220]' },
                        { label: 'Career Vacancies', value: data.jobs.length, tab: 'careers' as AdminTab, accent: 'text-[#0B1220]' },
                        { label: 'Newsletter Subscribers', value: data.subscribers.length, tab: 'careers' as AdminTab, accent: 'text-[#0B1220]' },
                      ].map((kpi) => (
                        <button
                          key={kpi.label}
                          type="button"
                          onClick={() => setActiveTab(kpi.tab)}
                          className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition-all hover:border-[#2563EB]/40 hover:shadow-md cursor-pointer"
                        >
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                            {kpi.label}
                          </p>
                          <p className={`mt-2 font-display text-3xl font-bold ${kpi.accent}`}>
                            {kpi.value}
                          </p>
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                      {/* Recent Inquiries */}
                      <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <div className="flex items-center justify-between">
                          <h2 className="font-display text-base font-bold">Latest Contact Inquiries</h2>
                          <button
                            type="button"
                            onClick={() => setActiveTab('inquiries')}
                            className="text-xs font-semibold text-[#2563EB] cursor-pointer"
                          >
                            View all →
                          </button>
                        </div>
                        <div className="mt-4 space-y-3">
                          {data.inquiries.length === 0 ? (
                            <p className="text-xs text-[#64748B] py-4">
                              No inquiries submitted yet. Submit one on the /contact page to see it here live.
                            </p>
                          ) : (
                            data.inquiries.slice(0, 5).map((inq) => (
                              <div
                                key={inq.id}
                                className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 bg-[#F5F8FC] p-3.5"
                              >
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-[#0B1220] truncate">
                                    {inq.full_name} · <span className="text-[#2563EB]">{inq.service_of_interest}</span>
                                  </p>
                                  <p className="text-xs text-[#64748B] truncate">{inq.email}</p>
                                </div>
                                <span className="shrink-0 rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold capitalize">
                                  {inq.status || 'received'}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      {/* Quick Live Site Links */}
                      <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <h2 className="font-display text-base font-bold">Connected Website Pages</h2>
                        <p className="mt-1 text-xs text-[#64748B]">
                          Edits made in Projects, Insights, and Careers immediately reflect on these public routes.
                        </p>
                        <div className="mt-4 grid grid-cols-2 gap-2.5">
                          {[
                            { label: 'Home Page', to: '/' },
                            { label: 'Services', to: '/services' },
                            { label: 'Solutions', to: '/solutions' },
                            { label: 'Projects Portfolio', to: '/projects' },
                            { label: 'Insights Blog', to: '/insights' },
                            { label: 'Careers Portal', to: '/careers' },
                            { label: 'Contact Form', to: '/contact' },
                            { label: 'Technologies', to: '/technologies' },
                          ].map((p) => (
                            <Link
                              key={p.to}
                              to={p.to}
                              className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F5F8FC] px-3.5 py-2.5 text-xs font-semibold text-[#0B1220] hover:border-[#2563EB] hover:text-[#2563EB]"
                            >
                              {p.label}
                              <ExternalLink className="h-3.5 w-3.5" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. INQUIRIES TAB */}
                {activeTab === 'inquiries' && (
                  <div className="space-y-4">
                    {data.inquiries.length === 0 ? (
                      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-[#64748B]">
                        No contact inquiries recorded yet. Submissions from <Link to="/contact" className="text-[#2563EB] underline">/contact</Link> appear here automatically.
                      </div>
                    ) : (
                      data.inquiries.map((inq) => (
                        <div
                          key={inq.id}
                          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <h3 className="font-display text-base font-bold text-[#0B1220]">
                                {inq.full_name}{' '}
                                {inq.company_name && (
                                  <span className="text-sm font-normal text-[#64748B]">
                                    ({inq.company_name})
                                  </span>
                                )}
                              </h3>
                              <p className="text-xs text-[#64748B]">
                                {inq.email} {inq.phone ? `· ${inq.phone}` : ''} ·{' '}
                                <span className="font-semibold text-[#2563EB]">{inq.service_of_interest}</span>
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <select
                                value={inq.status || 'received'}
                                onChange={(e) =>
                                  handleUpdateRecord('inquiries', inq.id, { status: e.target.value })
                                }
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                              >
                                <option value="received">Received</option>
                                <option value="auto_replied">Auto-Replied</option>
                                <option value="replied">Replied</option>
                                <option value="in_progress">In Progress</option>
                                <option value="resolved">Resolved</option>
                              </select>
                              <button
                                type="button"
                                onClick={() =>
                                  openReply({
                                    source_type: 'inquiry',
                                    source_id: inq.id,
                                    name: inq.full_name,
                                    email: inq.email,
                                    phone: inq.phone || '',
                                    service: inq.service_of_interest,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                              >
                                <Send className="h-3.5 w-3.5" /> Reply
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteRecord('inquiries', inq.id, 'inquiry')}
                                className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                                title="Delete inquiry"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                          <p className="rounded-xl bg-[#F5F8FC] p-3.5 text-sm text-slate-700 leading-relaxed">
                            {inq.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 3. QUOTES TAB */}
                {activeTab === 'quotes' && (
                  <div className="space-y-4">
                    {data.quotes.length === 0 ? (
                      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-[#64748B]">
                        No proposal requests yet. Submissions from the “Get a Quote” modal appear here automatically.
                      </div>
                    ) : (
                      data.quotes.map((q) => (
                        <div
                          key={q.id}
                          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <h3 className="font-display text-base font-bold text-[#0B1220]">
                                {q.full_name}{' '}
                                {q.company_name && (
                                  <span className="text-sm font-normal text-[#64748B]">({q.company_name})</span>
                                )}
                              </h3>
                              <p className="text-xs text-[#64748B]">
                                {q.email} {q.phone ? `· ${q.phone}` : ''}
                              </p>
                              <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold">
                                <span className="rounded bg-[#2563EB]/10 px-2.5 py-0.5 text-[#2563EB]">
                                  {q.service_category}
                                </span>
                                <span className="rounded bg-slate-100 px-2.5 py-0.5 text-slate-700">
                                  Budget: {q.budget_range}
                                </span>
                                <span className="rounded bg-cyan-50 px-2.5 py-0.5 text-[#06B6D4]">
                                  Timeline: {q.timeline}
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <select
                                value={q.status || 'pending_review'}
                                onChange={(e) =>
                                  handleUpdateRecord('quote_requests', q.id, { status: e.target.value })
                                }
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                              >
                                <option value="pending_review">Pending Review</option>
                                <option value="auto_replied">Auto-Replied</option>
                                <option value="replied">Replied</option>
                                <option value="proposal_sent">Proposal Sent</option>
                                <option value="won">Won</option>
                                <option value="closed">Closed</option>
                              </select>
                              <button
                                type="button"
                                onClick={() =>
                                  openReply({
                                    source_type: 'quote',
                                    source_id: q.id,
                                    name: q.full_name,
                                    email: q.email,
                                    phone: q.phone || '',
                                    service: q.service_category,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                              >
                                <Send className="h-3.5 w-3.5" /> Reply
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteRecord('quote_requests', q.id, 'quote request')}
                                className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                          <p className="rounded-xl bg-[#F5F8FC] p-3.5 text-sm text-slate-700 leading-relaxed">
                            {q.project_details}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 4. JOB APPLICATIONS TAB */}
                {activeTab === 'applications' && (
                  <div className="space-y-4">
                    {data.applications.length === 0 ? (
                      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-[#64748B]">
                        No job applications submitted yet. Candidates applying on <Link to="/careers" className="text-[#2563EB] underline">/careers</Link> appear here with their uploaded CVs.
                      </div>
                    ) : (
                      data.applications.map((app) => (
                        <div
                          key={app.id}
                          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <span className="text-xs font-semibold text-[#2563EB]">
                                {app.job_title}
                              </span>
                              <h3 className="font-display text-base font-bold text-[#0B1220]">
                                {app.full_name}
                              </h3>
                              <p className="text-xs text-[#64748B]">
                                {app.email} · {app.phone}
                                {app.portfolio_url && (
                                  <>
                                    {' · '}
                                    <a
                                      href={app.portfolio_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[#2563EB] underline"
                                    >
                                      Portfolio
                                    </a>
                                  </>
                                )}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              {app.cv_url && (
                                <a
                                  href={app.cv_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F5F8FC] px-3 py-1.5 text-xs font-semibold text-[#0B1220] hover:border-[#2563EB] hover:text-[#2563EB]"
                                >
                                  <FileText className="h-3.5 w-3.5" />
                                  {app.cv_filename || 'View CV'}
                                </a>
                              )}
                              <select
                                value={app.status || 'submitted'}
                                onChange={(e) =>
                                  handleUpdateRecord('job_applications', app.id, { status: e.target.value })
                                }
                                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                              >
                                <option value="submitted">Submitted</option>
                                <option value="shortlisted">Shortlisted</option>
                                <option value="interviewing">Interviewing</option>
                                <option value="hired">Hired</option>
                                <option value="rejected">Rejected</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => handleDeleteRecord('job_applications', app.id, 'application')}
                                className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                          <p className="rounded-xl bg-[#F5F8FC] p-3.5 text-sm text-slate-700 leading-relaxed">
                            {app.cover_note}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 5. AUTO-RESPONSE LOGS TAB */}
                {activeTab === 'notifications' && (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-[#2563EB]/20 bg-white p-4 text-xs text-[#64748B]">
                      Tracks every automated SMTP email and WhatsApp Cloud API confirmation generated by contact inquiries, quote requests, and direct admin replies.
                    </div>
                    {data.notificationLogs.length === 0 ? (
                      <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-[#64748B]">
                        No auto-response dispatches logged yet.
                      </div>
                    ) : (
                      data.notificationLogs.map((log) => (
                        <div
                          key={log.id}
                          className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              {log.channel === 'whatsapp_api' ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp API
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB]/10 px-2.5 py-1 text-xs font-semibold text-[#2563EB]">
                                  <Mail className="h-3.5 w-3.5" /> SMTP Email
                                </span>
                              )}
                              <span className="font-mono text-xs font-bold text-[#0B1220]">
                                {log.reference_id}
                              </span>
                              <span className="text-xs text-[#64748B]">→ {log.recipient}</span>
                            </div>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                log.delivery_status === 'sent'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : log.delivery_status === 'failed'
                                    ? 'bg-rose-100 text-rose-700'
                                    : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {log.delivery_status}
                            </span>
                          </div>
                          {log.subject && (
                            <p className="text-xs font-semibold text-[#0B1220]">{log.subject}</p>
                          )}
                          <p className="whitespace-pre-line rounded-xl bg-[#F5F8FC] p-3 text-xs text-slate-600">
                            {log.message_preview}
                          </p>
                          {log.provider_response && (
                            <p className="text-[11px] text-[#64748B]">
                              Status detail: {log.provider_response}
                            </p>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* 6. PROJECTS CMS TAB */}
                {activeTab === 'projects' && (
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <form
                      onSubmit={handleCreateProject}
                      className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-3.5 h-fit"
                    >
                      <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                        <Plus className="h-5 w-5 text-[#2563EB]" /> Publish New Project
                      </h2>
                      <input
                        required
                        placeholder="Project Title"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <select
                          value={projectForm.category}
                          onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                        >
                          <option>Software Engineering</option>
                          <option>IT Infrastructure</option>
                          <option>Cybersecurity</option>
                          <option>Cloud & DevOps</option>
                          <option>AI & Automation</option>
                        </select>
                        <input
                          required
                          placeholder="Industry (e.g. Healthcare)"
                          value={projectForm.industry}
                          onChange={(e) => setProjectForm({ ...projectForm, industry: e.target.value })}
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          placeholder="Client Name"
                          value={projectForm.client_name}
                          onChange={(e) => setProjectForm({ ...projectForm, client_name: e.target.value })}
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                        />
                        <input
                          placeholder="Duration (e.g. 12 Weeks)"
                          value={projectForm.duration}
                          onChange={(e) => setProjectForm({ ...projectForm, duration: e.target.value })}
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                      <textarea
                        required
                        rows={2}
                        placeholder="Short executive summary..."
                        value={projectForm.summary}
                        onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                      <textarea
                        rows={2}
                        placeholder="Challenge addressed..."
                        value={projectForm.challenge}
                        onChange={(e) => setProjectForm({ ...projectForm, challenge: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                      <textarea
                        rows={2}
                        placeholder="Architecture & solution delivered..."
                        value={projectForm.solution}
                        onChange={(e) => setProjectForm({ ...projectForm, solution: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                      <input
                        placeholder="Technologies (comma-separated)"
                        value={projectForm.technologies}
                        onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                      />
                      <div className="flex items-center gap-4 text-xs">
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={projectForm.is_featured}
                            onChange={(e) => setProjectForm({ ...projectForm, is_featured: e.target.checked })}
                          />
                          Feature on Home
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={projectForm.is_sample}
                            onChange={(e) => setProjectForm({ ...projectForm, is_sample: e.target.checked })}
                          />
                          Mark as Sample
                        </label>
                      </div>
                      <button
                        type="submit"
                        disabled={savingCms}
                        className="w-full rounded-lg bg-[#2563EB] py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                      >
                        {savingCms ? 'Publishing...' : 'Publish to Live Website'}
                      </button>
                    </form>

                    <div className="lg:col-span-7 space-y-3">
                      {data.projects.map((p) => (
                        <div
                          key={p.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-semibold text-[#2563EB]">{p.category}</span>
                              {p.is_featured && (
                                <span className="rounded bg-cyan-50 px-2 py-0.5 text-[10px] font-bold text-[#06B6D4]">
                                  Featured
                                </span>
                              )}
                              {p.is_sample && (
                                <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                                  Sample
                                </span>
                              )}
                            </div>
                            <h3 className="mt-1 font-display text-sm font-bold text-[#0B1220]">
                              {p.title}
                            </h3>
                            <p className="text-xs text-[#64748B]">{p.industry} · {p.client_name}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateRecord('projects', p.id, { is_featured: !p.is_featured })
                              }
                              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold hover:border-[#2563EB] cursor-pointer"
                            >
                              {p.is_featured ? 'Unfeature' : 'Feature'}
                            </button>
                            <Link
                              to={`/projects/${p.slug}`}
                              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:text-[#2563EB]"
                              title="View on site"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDeleteRecord('projects', p.id, 'project')}
                              className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 7. INSIGHTS CMS TAB */}
                {activeTab === 'articles' && (
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <form
                      onSubmit={handleCreateArticle}
                      className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-3.5 h-fit"
                    >
                      <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                        <Plus className="h-5 w-5 text-[#2563EB]" /> Publish New Insight
                      </h2>
                      <input
                        required
                        placeholder="Article Headline"
                        value={articleForm.title}
                        onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <select
                          value={articleForm.category}
                          onChange={(e) => setArticleForm({ ...articleForm, category: e.target.value })}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                        >
                          <option>Cybersecurity</option>
                          <option>Cloud Computing</option>
                          <option>Software Development</option>
                          <option>Artificial Intelligence</option>
                          <option>Networking</option>
                          <option>Digital Transformation</option>
                        </select>
                        <input
                          placeholder="Read time (e.g. 5 min read)"
                          value={articleForm.read_time}
                          onChange={(e) => setArticleForm({ ...articleForm, read_time: e.target.value })}
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                        />
                      </div>
                      <input
                        placeholder="Author Name"
                        value={articleForm.author_name}
                        onChange={(e) => setArticleForm({ ...articleForm, author_name: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                      />
                      <textarea
                        required
                        rows={2}
                        placeholder="Short excerpt for article cards..."
                        value={articleForm.excerpt}
                        onChange={(e) => setArticleForm({ ...articleForm, excerpt: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                      <textarea
                        required
                        rows={5}
                        placeholder="Full article body (separate paragraphs with blank lines, use ## for section headings)..."
                        value={articleForm.content}
                        onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                      />
                      <button
                        type="submit"
                        disabled={savingCms}
                        className="w-full rounded-lg bg-[#2563EB] py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                      >
                        {savingCms ? 'Publishing...' : 'Publish Article to /insights'}
                      </button>
                    </form>

                    <div className="lg:col-span-7 space-y-3">
                      {data.articles.map((art) => (
                        <div
                          key={art.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                        >
                          <div>
                            <span className="text-[11px] font-semibold text-[#06B6D4]">
                              {art.category} · {art.published_at}
                            </span>
                            <h3 className="mt-0.5 font-display text-sm font-bold text-[#0B1220]">
                              {art.title}
                            </h3>
                            <p className="text-xs text-[#64748B]">By {art.author_name}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Link
                              to={`/insights/${art.slug}`}
                              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:text-[#2563EB]"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDeleteRecord('articles', art.id, 'article')}
                              className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 8. CAREERS & SUBSCRIBERS TAB */}
                {activeTab === 'careers' && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                      <form
                        onSubmit={handleCreateJob}
                        className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-3.5 h-fit"
                      >
                        <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                          <Plus className="h-5 w-5 text-[#2563EB]" /> Post New Job Vacancy
                        </h2>
                        <input
                          required
                          placeholder="Job Title (e.g. Solutions Architect)"
                          value={jobForm.title}
                          onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            required
                            placeholder="Department"
                            value={jobForm.department}
                            onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                          />
                          <select
                            value={jobForm.employment_type}
                            onChange={(e) => setJobForm({ ...jobForm, employment_type: e.target.value })}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                          >
                            <option>Full-Time</option>
                            <option>Internship</option>
                            <option>Contract</option>
                          </select>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            placeholder="Location"
                            value={jobForm.location}
                            onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                          />
                          <input
                            placeholder="Experience Level"
                            value={jobForm.experience_level}
                            onChange={(e) => setJobForm({ ...jobForm, experience_level: e.target.value })}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                          />
                        </div>
                        <textarea
                          required
                          rows={3}
                          placeholder="Role summary..."
                          value={jobForm.summary}
                          onChange={(e) => setJobForm({ ...jobForm, summary: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        />
                        <button
                          type="submit"
                          disabled={savingCms}
                          className="w-full rounded-lg bg-[#2563EB] py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                        >
                          {savingCms ? 'Posting...' : 'Publish to /careers'}
                        </button>
                      </form>

                      <div className="lg:col-span-7 space-y-3">
                        {data.jobs.map((job) => (
                          <div
                            key={job.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                          >
                            <div>
                              <div className="flex items-center gap-2 text-[11px] font-semibold">
                                <span className="text-[#2563EB]">{job.department}</span>
                                <span
                                  className={`rounded-full px-2 py-0.5 ${
                                    job.is_active
                                      ? 'bg-emerald-100 text-emerald-700'
                                      : 'bg-slate-200 text-slate-600'
                                  }`}
                                >
                                  {job.is_active ? 'Active' : 'Closed'}
                                </span>
                              </div>
                              <h3 className="mt-0.5 font-display text-sm font-bold text-[#0B1220]">
                                {job.title}
                              </h3>
                              <p className="text-xs text-[#64748B]">
                                {job.employment_type} · {job.location}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateRecord('jobs', job.id, { is_active: !job.is_active })
                                }
                                className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                              >
                                {job.is_active ? 'Close' : 'Reopen'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteRecord('jobs', job.id, 'job vacancy')}
                                className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Newsletter Subscribers */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                      <h2 className="font-display text-base font-bold">
                        Newsletter Subscribers ({data.subscribers.length})
                      </h2>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {data.subscribers.length === 0 ? (
                          <p className="text-xs text-[#64748B]">No newsletter subscribers yet.</p>
                        ) : (
                          data.subscribers.map((sub) => (
                            <span
                              key={sub.id}
                              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F5F8FC] px-3 py-1.5 text-xs font-medium text-[#0B1220]"
                            >
                              {sub.email}
                              <button
                                type="button"
                                onClick={() =>
                                  handleDeleteRecord('newsletter_subscribers', sub.id, 'subscriber')
                                }
                                className="text-slate-400 hover:text-rose-600 cursor-pointer"
                              >
                                ×
                              </button>
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )
          )}
        </main>
      </div>

      {/* Direct Admin Reply Modal */}
      {replyTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/75 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between bg-[#0B1220] px-6 py-4 text-white">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#22D3EE]">
                  Direct Client Follow-Up
                </p>
                <h3 className="font-display text-lg font-bold">Reply to {replyTarget.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSendReply} className="p-6 space-y-4">
              <div className="text-xs text-[#64748B]">
                Email: <strong className="text-[#0B1220]">{replyTarget.email}</strong>
                {replyTarget.phone && (
                  <>
                    {' · '}WhatsApp: <strong className="text-[#0B1220]">{replyTarget.phone}</strong>
                  </>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B1220]">Subject</label>
                <input
                  required
                  value={replyForm.subject}
                  onChange={(e) => setReplyForm({ ...replyForm, subject: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#0B1220]">Message</label>
                <textarea
                  required
                  rows={5}
                  value={replyForm.message}
                  onChange={(e) => setReplyForm({ ...replyForm, message: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-medium">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={replyForm.send_email}
                    onChange={(e) => setReplyForm({ ...replyForm, send_email: e.target.checked })}
                  />
                  Send via SMTP Email
                </label>
                {replyTarget.phone && (
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={replyForm.send_whatsapp}
                      onChange={(e) => setReplyForm({ ...replyForm, send_whatsapp: e.target.checked })}
                    />
                    Send via WhatsApp API
                  </label>
                )}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReplyTarget(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={sendingReply}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                >
                  {sendingReply ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                  Dispatch Reply
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
