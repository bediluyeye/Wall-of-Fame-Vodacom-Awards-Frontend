import { useEffect, useState } from 'react';
import { useAuth } from '../lib/auth';
import { getAgents, getWindow, submitNomination, getMyNominations } from '../lib/api';
import WindowBanner from '../components/WindowBanner';
import toast from 'react-hot-toast';
import { Star, User, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/router';

const CATEGORIES = ['Earn Customer Loyalty', 'Experiment and Learn Fast', 'Get it Done Together'];

export default function NominatePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [agents, setAgents] = useState([]);
  const [window, setWindow] = useState(null);
  const [history, setHistory] = useState([]);
  const [form, setForm] = useState({ agentId: '', comments: {} });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const period = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;

  useEffect(() => {
    getWindow().then(r => setWindow(r.data));
    getAgents().then(r => setAgents(r.data)).catch(() => {});
    getMyNominations().then(r => {
      setHistory(r.data);
      const already = r.data.find(n => n.period === period);
      if (already) setSubmitted(true);
    });
  }, []);

  const filledComments = Object.values(form.comments).filter(c => c && c.trim()).length;
  const canSubmit = form.agentId && filledComments >= 2;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    try {
      await submitNomination({ agentId: form.agentId, comments: form.comments });
      toast.success('Nomination submitted successfully!');
      setSubmitted(true);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'HOD') return <div className="text-gray-400">Access restricted to HODs.</div>;

  return (
    <div className="page-enter max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <Star size={24} className="inline mr-2" style={{ color: '#E40000' }} />
        Nominate
      </h1>
      <p className="mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Nominate the best agent of your division for {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}.
      </p>

      <WindowBanner window={window} />

      {!window?.nominationOpen ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">🔒</div>
          <h3 className="font-bold text-white mb-2">Nomination Window Closed</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>
            Nominations open on the 5th of each month (1st in December).
          </p>
        </div>
      ) : submitted ? (
        <div className="glass-card rounded-2xl p-8 text-center animate-fade-in"
          style={{ border: '1px solid rgba(0,200,100,0.3)' }}>
          <CheckCircle size={48} className="mx-auto mb-4" style={{ color: '#00C864' }} />
          <h3 className="font-display text-xl font-bold text-white mb-2">Nomination Submitted!</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>
            You've already submitted your nomination for this period.
          </p>
          <button onClick={() => router.push('/nominations')} className="btn-ghost mt-4">
            View History
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
          {/* Agent selection */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <User size={16} style={{ color: '#E40000' }} />
              Select Agent ({user?.division})
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {agents.map(agent => (
                <label key={agent.id}
                  className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                    form.agentId === agent.id
                      ? ''
                      : 'hover:bg-white/5'
                  }`}
                  style={form.agentId === agent.id
                    ? { background: 'rgba(228,0,0,0.12)', border: '1px solid rgba(228,0,0,0.4)' }
                    : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }
                  }>
                  <input type="radio" name="agent" value={agent.id} checked={form.agentId === agent.id}
                    onChange={() => setForm(f => ({ ...f, agentId: agent.id }))} className="hidden" />
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: 'rgba(228,0,0,0.2)', color: '#E40000' }}>
                    {agent.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{agent.name}</div>
                    <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{agent.department}</div>
                  </div>
                  {form.agentId === agent.id && (
                    <CheckCircle size={18} className="ml-auto" style={{ color: '#E40000' }} />
                  )}
                </label>
              ))}
              {agents.length === 0 && (
                <p className="text-center py-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  No agents found in your division.
                </p>
              )}
            </div>
          </div>

          {/* Comments per category */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-bold text-white mb-2">Motivation Comments</h3>
            <p className="text-sm mb-5" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Complete at least <strong className="text-white">2 of 3</strong> categories. ({filledComments}/2 minimum)
            </p>
            <div className="space-y-4">
              {CATEGORIES.map(cat => (
                <div key={cat}>
                  <label className="text-sm font-medium mb-1.5 block" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    {cat}
                    {form.comments[cat]?.trim() && (
                      <CheckCircle size={12} className="inline ml-2" style={{ color: '#00C864' }} />
                    )}
                  </label>
                  <textarea
                    className="input-field"
                    placeholder={`Why does this agent excel in "${cat}"?`}
                    value={form.comments[cat] || ''}
                    onChange={e => setForm(f => ({ ...f, comments: { ...f.comments, [cat]: e.target.value } }))}
                    rows={3}
                  />
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full" disabled={loading || !canSubmit}>
            {loading ? 'Submitting...' : !canSubmit ? 'Fill in agent + 2 categories' : 'Submit Nomination'}
          </button>
        </form>
      )}
    </div>
  );
}
