import { useEffect, useState } from 'react';
import { useAuth } from '../lib/auth';
import { getWindow, getResults, getMyNominations } from '../lib/api';
import WindowBanner from '../components/WindowBanner';
import { Trophy, Star, Vote, Users, Award, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user } = useAuth();
  const [window, setWindow] = useState(null);
  const [results, setResults] = useState([]);
  const [nominations, setNominations] = useState([]);

  useEffect(() => {
    getWindow().then(r => setWindow(r.data));
    getResults().then(r => setResults(r.data)).catch(() => {});
    if (user?.role === 'HOD') getMyNominations().then(r => setNominations(r.data)).catch(() => {});
  }, [user]);

  const winner = results.find(r => r.department === user?.department)?.agents?.find(a => a.isWinner);

  const actionCards = {
    HOD: [
      { href: '/nominate', icon: Star, label: 'Nominate', desc: 'Submit your best agent', active: window?.nominationOpen, color: '#E40000' },
      { href: '/vote', icon: Vote, label: 'Vote', desc: 'Choose the winner', active: window?.electionOpen, color: '#FF8C00' },
      { href: '/results', icon: Trophy, label: 'Results', desc: 'See who won', active: window?.resultsOpen, color: '#FFD700' },
    ],
    HRBP: [
      { href: '/results', icon: Trophy, label: 'Results', desc: 'Department results', active: window?.resultsOpen, color: '#FFD700' },
      { href: '/exaequo', icon: Award, label: 'Ex Aequo', desc: 'Resolve ties', active: window?.exAequoOpen, color: '#FF8C00' },
    ],
    HR_ADMIN: [
      { href: '/admin/nominations', icon: Users, label: 'All Nominees', desc: 'View all departments', active: true, color: '#64FFDA' },
      { href: '/admin/results', icon: TrendingUp, label: 'All Results', desc: 'Company-wide results', active: true, color: '#FFD700' },
      { href: '/admin/export', icon: Award, label: 'Export Data', desc: 'Download Excel report', active: true, color: '#E40000' },
    ],
  };

  const cards = actionCards[user?.role] || [];

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white mb-1">
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'},{' '}
          <span style={{ color: '#E40000' }}>{user?.name?.split(' ')[0]}</span> 👋
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)' }}>{user?.department} · {user?.role}</p>
      </div>

      {/* Window Banner */}
      <WindowBanner window={window} />

      {/* Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cards.map(({ href, icon: Icon, label, desc, active, color }) => (
          <Link key={href} href={href}>
            <div className={`glass-card rounded-2xl p-6 cursor-pointer transition-all hover:scale-[1.02] ${active ? 'hover:border-red-900' : 'opacity-60'}`}
              style={{ border: active ? `1px solid ${color}30` : '1px solid rgba(255,255,255,0.08)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                <Icon size={22} style={{ color }} />
              </div>
              <h3 className="font-bold text-white mb-1">{label}</h3>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>{desc}</p>
              {!active && (
                <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full status-closed">Window closed</span>
              )}
              {active && (
                <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full status-open">Available now</span>
              )}
            </div>
          </Link>
        ))}
      </div>

      {/* Current winner highlight */}
      {winner && (
        <div className="glass-card rounded-2xl p-6 animate-fade-in"
          style={{ border: '1px solid rgba(255,215,0,0.2)', background: 'rgba(255,215,0,0.03)' }}>
          <div className="flex items-center gap-3 mb-3">
            <Trophy size={20} style={{ color: '#FFD700' }} />
            <span className="font-bold" style={{ color: '#FFD700' }}>Current Winner — {user?.department}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold"
              style={{ background: 'rgba(255,215,0,0.15)', border: '2px solid rgba(255,215,0,0.4)', color: '#FFD700' }}>
              {winner.agentName?.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div>
              <div className="font-display text-xl font-bold text-white">{winner.agentName}</div>
              <div className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                {winner.votes} vote{winner.votes !== 1 ? 's' : ''} · Employee of the Month
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent nominations for HOD */}
      {user?.role === 'HOD' && nominations.length > 0 && (
        <div className="mt-6 glass-card rounded-2xl p-6">
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <Star size={16} style={{ color: '#E40000' }} />
            Recent Nominations
          </h3>
          <div className="space-y-3">
            {nominations.slice(-3).reverse().map(n => (
              <div key={n.id} className="flex items-center justify-between p-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.04)' }}>
                <div>
                  <div className="text-sm font-semibold text-white">{n.agentName}</div>
                  <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{n.period}</div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(228,0,0,0.15)', color: '#E40000' }}>
                  Nominated
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
