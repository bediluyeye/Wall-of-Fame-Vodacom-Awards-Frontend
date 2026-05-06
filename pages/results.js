import { useEffect, useState } from 'react';
import { useAuth } from '../lib/auth';
import { getResults } from '../lib/api';
import { Trophy, Medal, Crown } from 'lucide-react';

function MedalIcon({ rank }) {
  if (rank === 0) return <Crown size={18} style={{ color: '#FFD700' }} />;
  if (rank === 1) return <Medal size={18} style={{ color: '#C0C0C0' }} />;
  if (rank === 2) return <Medal size={18} style={{ color: '#CD7F32' }} />;
  return null;
}

export default function ResultsPage() {
  const { user } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getResults().then(r => setResults(r.data)).finally(() => setLoading(false));
  }, []);

  const period = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;

  return (
    <div className="page-enter max-w-3xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <Trophy size={24} className="inline mr-2" style={{ color: '#FFD700' }} />
        Results
      </h1>
      <p className="mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Employee of the Month — {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
      </p>

      {loading ? (
        <div className="text-center py-12" style={{ color: 'rgba(255,255,255,0.4)' }}>Loading results...</div>
      ) : results.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <div className="text-5xl mb-4">🏆</div>
          <h3 className="font-bold text-white mb-2">Results Not Yet Available</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>Results will be published after the election period.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {results.map(dept => (
            <div key={dept.department} className="glass-card rounded-2xl overflow-hidden"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              
              {/* Department header */}
              <div className="px-6 py-4 flex items-center justify-between"
                style={{ background: 'rgba(228,0,0,0.08)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <h2 className="font-display font-bold text-white">{dept.department}</h2>
                <div className="flex items-center gap-2">
                  {dept.exAequo && !dept.hrbpResolved && (
                    <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(255,165,0,0.2)', color: '#FFB84D', border: '1px solid rgba(255,165,0,0.3)' }}>
                      ⚖️ Ex Aequo
                    </span>
                  )}
                  {dept.hrbpResolved && (
                    <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(0,200,100,0.1)', color: '#00C864', border: '1px solid rgba(0,200,100,0.3)' }}>
                      ✓ Resolved
                    </span>
                  )}
                </div>
              </div>

              {/* Agents ranking */}
              <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                {dept.agents.map((agent, i) => (
                  <div key={agent.agentId}
                    className={`flex items-center gap-4 px-6 py-4 ${agent.isWinner ? '' : ''}`}
                    style={agent.isWinner ? { background: 'rgba(255,215,0,0.05)' } : {}}>
                    
                    {/* Rank */}
                    <div className="w-8 flex items-center justify-center">
                      {i < 3 ? <MedalIcon rank={i} /> : (
                        <span className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>{i + 1}</span>
                      )}
                    </div>

                    {/* Avatar */}
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                      style={{
                        background: agent.isWinner ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.08)',
                        color: agent.isWinner ? '#FFD700' : 'rgba(255,255,255,0.5)',
                        border: agent.isWinner ? '2px solid rgba(255,215,0,0.4)' : '1px solid rgba(255,255,255,0.1)',
                      }}>
                      {agent.agentName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>

                    {/* Name */}
                    <div className="flex-1">
                      <div className={`font-semibold ${agent.isWinner ? 'text-white' : 'text-gray-300'}`}>
                        {agent.agentName}
                        {agent.isWinner && (
                          <span className="ml-2 text-xs px-2 py-0.5 rounded-full"
                            style={{ background: 'rgba(255,215,0,0.2)', color: '#FFD700', border: '1px solid rgba(255,215,0,0.3)' }}>
                            Winner 🏆
                          </span>
                        )}
                      </div>
                      <div className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>{agent.department}</div>
                    </div>

                    {/* Votes */}
                    <div className="text-right">
                      <div className={`text-lg font-bold ${agent.isWinner ? '' : 'text-gray-400'}`}
                        style={agent.isWinner ? { color: '#FFD700' } : {}}>
                        {agent.votes}
                      </div>
                      <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>vote{agent.votes !== 1 ? 's' : ''}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
