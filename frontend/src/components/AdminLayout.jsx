import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  RefreshCw,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { SmilixToothLogo } from './Navbar';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout({
  title = 'Admin Dashboard',
  activeTab = 'appointments',
  onTabChange,
  onRefresh,
  appointmentsCount,
  inquiriesCount,
  doctorsCount,
  servicesCount,
  children,
}) {
  const { admin, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    {
      id: 'appointments',
      label: 'Appointments',
      icon: Calendar,
      badge: appointmentsCount,
    },
    {
      id: 'doctors',
      label: 'Manage Doctors',
      icon: Stethoscope,
      badge: doctorsCount,
    },
    {
      id: 'services',
      label: 'Manage Services',
      icon: Sparkles,
      badge: servicesCount,
    },
    {
      id: 'inquiries',
      label: 'Contact Inquiries',
      icon: Mail,
      badge: inquiriesCount,
    },
  ];

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between bg-[#0B253A] text-white">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Link to="/admin" className="flex items-center gap-2.5">
            <SmilixToothLogo light />
            <div>
              <span className="block text-xl font-extrabold leading-none text-white">
                Smilix
              </span>
              <span className="mt-0.5 block text-[11px] font-semibold tracking-wider text-sky-300 uppercase">
                Admin Portal
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
            aria-label="Close Sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-5 space-y-1.5 px-3">
          {onTabChange ? (
            <button
              type="button"
              onClick={() => {
                onTabChange('overview');
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                activeTab === 'overview'
                  ? 'bg-[#0E6278] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
          ) : (
            <Link
              to="/admin"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                activeTab === 'overview'
                  ? 'bg-[#0E6278] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          )}

          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return onTabChange ? (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onTabChange(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                  isActive
                    ? 'bg-[#0E6278] text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' && (
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold text-sky-200">
                    {item.badge}
                  </span>
                )}
              </button>
            ) : (
              <Link
                key={item.id}
                to="/admin"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-[#0E6278] text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="my-3 border-t border-white/10" />

          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-sky-300 transition hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
            <span>View Public Website</span>
          </Link>
        </nav>
      </div>

      {/* Bottom Admin Info + Logout */}
      <div className="border-t border-white/10 p-4">
        <div className="mb-3 rounded-xl bg-white/5 px-3.5 py-2.5">
          <div className="truncate text-xs font-bold text-white">
            {admin?.name || 'Smilix Admin'}
          </div>
          <div className="truncate text-[11px] text-slate-400">
            {admin?.email || 'admin@smilixdental.com'}
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600/90 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-rose-600"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F4FAFE]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile/Tablet Slide-over Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10 h-full w-64 shadow-2xl">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Right Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Admin Header Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-sky-100 bg-white px-4 py-3.5 shadow-2xs sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Sidebar"
              className="rounded-xl border border-sky-200 bg-sky-50 p-2 text-[#0B253A] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl font-extrabold text-[#0B253A] sm:text-2xl">
                {title}
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                Smilix Dental Multispeciality Hospital &bull; Thazhambur, Chennai
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-bold text-[#0E6278] transition hover:bg-sky-100"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Refresh
              </button>
            )}
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
