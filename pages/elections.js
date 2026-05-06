import { useEffect, useState } from 'react';
import { getMyElections } from '../lib/api';
import { Clock, Calendar } from 'lucide-react';

export default function ElectionsPage() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyElections().then(r => setElections(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <Clock size={24} className="inline mr-2" style={{ color: '#E40000' }} />
        My Elections
      </h1>
      <p className="mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>Your voting history across all periods.</p>

      {loading ? (
        <div className="text-center py-12" style={{ color: 'rgba(255,255,255,0.4)' }}>Loading...</div>
      ) : elections.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <div className="text-4xl mb-4">🗳️</div>
          <h3 className="font-bold text-white mb-2">No votes yet</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>Your vote history will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {[...elections].reverse().map(e => (
            <div key={e.id} className="glass-card rounded-2xl p-5 flex items-center gap-4 animate-slide-up">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ background: 'rgba(228,0,0,0.2)', color: '#E40000' }}>
                {e.agentName.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1">
                <div className="font-display font-bold text-white">{e.agentName}</div>
                <div className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>{e.department}</div>
              </div>
              <div className="text-right">
                <div className="text-xs px-3 py-1 rounded-full mb-1"
                  style={{ background: 'rgba(228,0,0,0.15)', color: '#E40000', border: '1px solid rgba(228,0,0,0.3)' }}>
                  Voted
                </div>
                <div className="text-xs flex items-center gap-1 justify-end" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  <Calendar size={10} />
                  {e.period}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
