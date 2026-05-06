import { useEffect, useState } from 'react';
import { useAuth } from '../../lib/auth';
import { getResults, getAllPeriods, getAllElections } from '../../lib/api';
import { Trophy, Crown, Vote } from 'lucide-react';

export default function AdminResultsPage() {
  const { user } = useAuth();
  const [results, setResults] = useState([]);
  const [periods, setPeriods] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [loading, setLoading] = useState(true);
  const [allElections, setAllElections] = useState([]);
  const [activeTab, setActiveTab] = useState('results');

  useEffect(() => {
    getAllPeriods().then(r => {
      setPeriods(r.data);
      if (r.data.length > 0) setSelectedPeriod(r.data[0]);
    }).catch(() => {});
    // FIX: Load all elections history (user story Step 3 — HR Admin views all elections history)
    getAllElections().then(r => setAllElections(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!selectedPeriod) {
      setLoading(false);
      return;
    }
    setLoading(true);
    getResults(selectedPeriod).then(r => setResults(r.data)).finally(() => setLoading(false));
  }, [selectedPeriod]);

  if (user?.role !== 'HR_ADMIN') return <div className="text-gray-400">Access restricted to HR Admin.</div>;

  const winners = results.flatMap(r => r.agents.filter(a => a.isWinner).map(a => ({ ...a, exAequo: r.exAequo, hrbpResolved: r.hrbpResolved })));

  const filteredElections = selectedPeriod
    ? allElections.filter(e => e.period === selectedPeriod)
    : allElections;

  return (
    <div className="page-enter">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <Trophy size={24} className="inline mr-2" style={{ color: '#FFD700' }} />
        All Results
      </h1>
      <p className="mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>Company-wide election results history.</p>

      {/* Period selector */}
      <div className="flex gap-3 mb-6 flex-wrap">
        {periods.map(p => (
          <button key={p} onClick={() => setSelectedPeriod(p)}
            className={selectedPeriod === p ? 'btn-primary' : 'btn-ghost'}
            style={{ padding: '8px 16px', fontSize: '14px' }}>
            {p}
          </button>
        ))}
        {periods.length === 0 && <p style={{ color: 'rgba(255,255,255,0.4)' }}>No results available yet.</p>}
      </div>

      {/* Tab navigation */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('results')}
          className={activeTab === 'results' ? 'btn-primary' : 'btn-ghost'}
          style={{ padding: '8px 20px', fontSize: '13px' }}>
          <Trophy size={14} className="inline mr-1" />
          Election Results
        </button>
        <button
          onClick={() => setActiveTab('elections')}
          className={activeTab === 'elections' ? 'btn-primary' : 'btn-ghost'}
          style={{ padding: '8px 20px', fontSize: '13px' }}>
          <Vote size={14} className="inline mr-1" />
          Elections History
        </button>
      </div>

      {/* ── TAB: Election Results ── */}
      {activeTab === 'results' && (
        <>
          {/* Winners Showcase */}
          {winners.length > 0 && (
            <div className="mb-8">
              <h2 className="font-display font-bold text-white mb-4 flex items-center gap-2">
                <Crown size={18} style={{ color: '#FFD700' }} />
                Winners — {selectedPeriod}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {winners.map(w => (
                  <div key={w.agentId} className="glass-card rounded-2xl p-5 text-center animate-fade-in"
                    style={{ border: '1px solid rgba(255,215,0,0.2)', background: 'rgba(255,215,0,0.03)' }}>
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3"
                      style={{ background: 'rgba(255,215,0,0.15)', border: '2px solid rgba(255,215,0,0.4)', color: '#FFD700' }}>
                      {w.agentName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="text-lg mb-0.5" style={{ color: '#FFD700' }}>🏆</div>
                    <div className="font-display font-bold text-white">{w.agentName}</div>
                    <div className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>{w.department}</div>
                    <div className="text-sm mt-2" style={{ color: 'rgba(255,215,0,0.7)' }}>{w.votes} votes</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full results table */}
          {!loading && results.length > 0 && (
            <div className="space-y-4">
              {results.map(dept => (
                <div key={dept.department} className="glass-card rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 font-bold text-white flex items-center justify-between"
                    style={{ background: 'rgba(228,0,0,0.08)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <span>{dept.department}</span>
                    {dept.exAequo && !dept.hrbpResolved && (
                      <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(255,165,0,0.2)', color: '#FFB84D' }}>⚖️ Ex Aequo</span>
                    )}
                    {dept.hrbpResolved && (
                      <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(0,200,100,0.1)', color: '#00C864' }}>✓ Resolved</span>
                    )}
                  </div>
                  <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                    {dept.agents.map((a, i) => (
                      <div key={a.agentId} className="flex items-center gap-4 px-6 py-3"
                        style={a.isWinner ? { background: 'rgba(255,215,0,0.04)' } : {}}>
                        <span className="w-6 text-sm font-bold" style={{ color: a.isWinner ? '#FFD700' : 'rgba(255,255,255,0.3)' }}>{i + 1}</span>
                        <span className={`flex-1 text-sm ${a.isWinner ? 'text-white font-semibold' : 'text-gray-400'}`}>{a.agentName}</span>
                        {a.isWinner && <span className="text-xs" style={{ color: '#FFD700' }}>Winner 🏆</span>}
                        <span className="text-sm font-bold" style={{ color: a.isWinner ? '#FFD700' : 'rgba(255,255,255,0.4)' }}>{a.votes}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {loading && <div className="text-center py-12" style={{ color: 'rgba(255,255,255,0.4)' }}>Loading...</div>}
          {!loading && results.length === 0 && selectedPeriod && (
            <div className="glass-card rounded-2xl p-12 text-center">
              <div className="text-4xl mb-4">🏆</div>
              <p style={{ color: 'rgba(255,255,255,0.4)' }}>No results for this period yet.</p>
            </div>
          )}
        </>
      )}

      {/* ── TAB: Elections History (user story Step 3 — HR Admin views all elections history) ── */}
      {activeTab === 'elections' && (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'rgba(228,0,0,0.08)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Period', 'Voter', 'Role', 'Agent Elected', 'Department', 'Date'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'rgba(255,255,255,0.5)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                {filteredElections.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12" style={{ color: 'rgba(255,255,255,0.3)' }}>
                      No elections found.
                    </td>
                  </tr>
                ) : (
                  [...filteredElections].reverse().map(e => (
                    <tr key={e.id} className="hover:bg-white/3 transition-colors">
                      <td className="px-4 py-3 text-sm" style={{ color: '#E40000' }}>{e.period}</td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-white text-sm">{e.voterName}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs px-2 py-1 rounded-full"
                          style={{
                            background: e.voterRole === 'HRBP' ? 'rgba(255,165,0,0.15)' : 'rgba(228,0,0,0.15)',
                            color: e.voterRole === 'HRBP' ? '#FFB84D' : '#E40000',
                          }}>
                          {e.voterRole}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-white">{e.agentName}</div>
                      </td>
                      <td className="px-4 py-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{e.department}</td>
                      <td className="px-4 py-3 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                        {new Date(e.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
