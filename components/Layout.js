import { useAuth } from '../lib/auth';
import { useRouter } from 'next/router';
import { useState } from 'react';
import {
  Trophy, Star, Vote, BarChart3, Users, FileSpreadsheet,
  LogOut, Menu, X, Award, Clock
} from 'lucide-react';

const ROLE_COLORS = {
  HOD: 'badge-hod',
  HRBP: 'badge-hrbp',
  HR_ADMIN: 'badge-hr_admin',
  AGENT: 'badge-agent',
};

const navItems = {
  HOD: [
    { href: '/dashboard', icon: BarChart3, label: 'Dashboard' },
    { href: '/nominate', icon: Star, label: 'Nominate' },
    { href: '/nominations', icon: Users, label: 'My Nominations' },
    { href: '/vote', icon: Vote, label: 'Vote' },
    { href: '/elections', icon: Clock, label: 'My Elections' },
    { href: '/results', icon: Trophy, label: 'Results' },
  ],
  HRBP: [
    { href: '/dashboard', icon: BarChart3, label: 'Dashboard' },
    { href: '/results', icon: Trophy, label: 'Results' },
    { href: '/exaequo', icon: Award, label: 'Ex Aequo' },
  ],
  HR_ADMIN: [
    { href: '/dashboard', icon: BarChart3, label: 'Dashboard' },
    { href: '/admin/nominations', icon: Users, label: 'All Nominations' },
    { href: '/admin/results', icon: Trophy, label: 'All Results' },
    { href: '/admin/export', icon: FileSpreadsheet, label: 'Export' },
  ],
};

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const items = navItems[user?.role] || [];

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#0D0D0D' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static top-0 left-0 h-full z-30 w-64 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ background: 'rgba(20,0,0,0.97)', borderRight: '1px solid rgba(228,0,0,0.15)' }}>

        {/* Logo */}
        <div className="p-6 border-b" style={{ borderColor: 'rgba(228,0,0,0.15)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(228,0,0,0.2)', border: '1px solid rgba(228,0,0,0.4)' }}>
              <Trophy size={20} className="text-voda-red" style={{ color: '#E40000' }} />
            </div>
            <div>
              <div className="font-display font-bold text-white text-sm leading-tight">Wall of Fame</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Vodacom Awards</div>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 mx-4 mt-4 rounded-xl glass-card">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: 'rgba(228,0,0,0.3)', color: '#E40000' }}>
              {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate">{user?.name}</div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${ROLE_COLORS[user?.role]}`}>
                {user?.role}
              </span>
            </div>
          </div>
          {user?.department && (
            <div className="mt-2 text-xs pl-12" style={{ color: 'rgba(255,255,255,0.4)' }}>
              {user.department}
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {items.map(({ href, icon: Icon, label }) => {
            const active = router.pathname === href;
            return (
              <a key={href} href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
                style={active ? { background: 'rgba(228,0,0,0.2)', color: 'white', borderLeft: '3px solid #E40000' } : {}}>
                <Icon size={18} />
                {label}
              </a>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t" style={{ borderColor: 'rgba(228,0,0,0.1)' }}>
          <button onClick={handleLogout} className="btn-ghost w-full flex items-center gap-3 text-sm">
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-hidden">
        {/* Top bar (mobile) */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b" style={{ borderColor: 'rgba(228,0,0,0.15)', background: 'rgba(20,0,0,0.9)' }}>
          <button onClick={() => setSidebarOpen(true)} className="text-white">
            <Menu size={24} />
          </button>
          <span className="font-display font-bold text-white">Wall of Fame</span>
          <div className="w-8" />
        </div>

        <div className="p-6 lg:p-8 overflow-y-auto" style={{ height: 'calc(100vh - 0px)', maxHeight: '100vh' }}>
          {children}
        </div>
      </main>
    </div>
  );
}
