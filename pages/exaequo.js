import { useEffect, useState } from 'react';
import { getWindow, getDeptNominations, getResults, submitExAequo } from '../lib/api';
import { useAuth } from '../lib/auth';
import WindowBanner from '../components/WindowBanner';
import toast from 'react-hot-toast';
import { Award, CheckCircle } from 'lucide-react';

export default function ExAequoPage() {
  const { user } = useAuth();
  const [window, setWindow] = useState(null);
  const [nominees, setNominees] = useState([]);
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getWindow().then(r => setWindow(r.data));
    getDeptNominations().then(r => setNominees(r.data)).catch(() => {});
    getResults().then(r => {
      const deptResult = r.data.find(d => d.department === user?.department);
      setResults(deptResult || null);
      if (deptResult?.hrbpResolved) setSubmitted(true);
    }).catch(() => {});
  }, [user]);

  const exAequoNominees = results?.exAequo
    ? nominees.filter(n => {
        const maxVotes = Math.max(...(results.agents?.map(a => a.votes) || [0]));
        const tiedAgent = results.agents?.find(a => a.agentId === n.agentId && a.votes === maxVotes);
        return tiedAgent;
      })
    : [];

  const handleSubmit = async () => {
    if (!selected) return;
    setLoading(true);
    try {
      await submitExAequo(selected);
      toast.success('Ex aequo resolved successfully!');
      setSubmitted(true);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'HRBP') return <div className="text-gray-400">Access restricted to HRBPs.</div>;

  return (
    <div className="page-enter max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <Award size={24} className="inline mr-2" style={{ color: '#FFB84D' }} />
        Ex Aequo Resolution
      </h1>
      <p className="mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Resolve tied elections for <strong className="text-white">{user?.department}</strong>.
      </p>

      <WindowBanner window={window} />

      {!window?.exAequoOpen ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">⚖️</div>
          <h3 className="font-bold text-white mb-2">Ex Aequo Window Closed</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>Opens 21st–24th each month.</p>
        </div>
      ) : submitted ? (
        <div className="glass-card rounded-2xl p-8 text-center" style={{ border: '1px solid rgba(0,200,100,0.3)' }}>
          <CheckCircle size={48} className="mx-auto mb-4" style={{ color: '#00C864' }} />
          <h3 className="font-display text-xl font-bold text-white mb-2">Ex Aequo Resolved!</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>The tie has been resolved for this period.</p>
        </div>
      ) : !results?.exAequo ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">✅</div>
          <h3 className="font-bold text-white mb-2">No Tie to Resolve</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>There is no ex aequo in your department.</p>
        </div>
      ) : (
        <div className="animate-fade-in">
          <div className="glass-card rounded-2xl p-4 mb-6"
            style={{ background: 'rgba(255,165,0,0.08)', border: '1px solid rgba(255,165,0,0.3)' }}>
            <p className="text-sm" style={{ color: '#FFB84D' }}>
              ⚖️ There is a tie in {user?.department}. As HRBP, please select the final winner.
            </p>
          </div>

          <div className="space-y-3">
            {exAequoNominees.map(nominee => (
              <div key={nominee.id}
                className="glass-card rounded-2xl p-5 cursor-pointer transition-all hover:scale-[1.01]"
                style={selected === nominee.agentId
                  ? { border: '1px solid rgba(255,165,0,0.5)', background: 'rgba(255,165,0,0.08)' }
                  : { border: '1px solid rgba(255,255,255,0.08)' }}
                onClick={() => setSelected(nominee.agentId)}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: 'rgba(255,165,0,0.2)', color: '#FFB84D' }}>
                    {nominee.agentName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <div className="font-display font-bold text-white text-lg">{nominee.agentName}</div>
                    <div className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      Nominated by {nominee.hodName}
                    </div>
                  </div>
                  {selected === nominee.agentId && <CheckCircle size={20} style={{ color: '#FFB84D' }} />}
                </div>
              </div>
            ))}
          </div>

          <button onClick={handleSubmit} className="btn-primary w-full mt-6" disabled={loading || !selected}>
            {loading ? 'Submitting...' : 'Confirm Winner'}
          </button>
        </div>
      )}
    </div>
  );
}
