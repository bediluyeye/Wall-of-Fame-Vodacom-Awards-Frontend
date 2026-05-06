import { useEffect, useState } from 'react';
import { getMyNominations } from '../lib/api';
import { Users, Calendar } from 'lucide-react';

export default function NominationsPage() {
  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyNominations().then(r => setNominations(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <Users size={24} className="inline mr-2" style={{ color: '#E40000' }} />
        My Nominations
      </h1>
      <p className="mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>Your nomination history across all periods.</p>

      {loading ? (
        <div className="text-center py-12" style={{ color: 'rgba(255,255,255,0.4)' }}>Loading...</div>
      ) : nominations.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <div className="text-4xl mb-4">📋</div>
          <h3 className="font-bold text-white mb-2">No nominations yet</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>Your nominations will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {[...nominations].reverse().map(n => (
            <div key={n.id} className="glass-card rounded-2xl p-6 animate-slide-up">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: 'rgba(228,0,0,0.2)', color: '#E40000' }}>
                    {n.agentName.split(' ').map(x => x[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-display font-bold text-white text-lg">{n.agentName}</div>
                    <div className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>{n.department}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs px-3 py-1 rounded-full"
                  style={{ background: 'rgba(228,0,0,0.15)', color: '#E40000', border: '1px solid rgba(228,0,0,0.3)' }}>
                  <Calendar size={10} />
                  {n.period}
                </div>
              </div>

              <div className="space-y-3">
                {Object.entries(n.comments).filter(([, v]) => v?.trim()).map(([cat, comment]) => (
                  <div key={cat} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <div className="text-xs font-semibold mb-1" style={{ color: '#E40000' }}>{cat}</div>
                    <div className="text-sm text-white">{comment}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                Submitted {new Date(n.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
