import { useEffect, useState } from 'react';
import { getWindow, getDeptNominations, submitElection, getMyElections } from '../lib/api';
import { useAuth } from '../lib/auth';
import WindowBanner from '../components/WindowBanner';
import toast from 'react-hot-toast';
import { Vote, CheckCircle, MessageSquare } from 'lucide-react';

export default function VotePage() {
  const { user } = useAuth();
  const [window, setWindow] = useState(null);
  const [nominees, setNominees] = useState([]);
  const [selected, setSelected] = useState('');
  const [loading, setLoading] = useState(false);
  const [alreadyVoted, setAlreadyVoted] = useState(false);
  const [showComments, setShowComments] = useState({});

  useEffect(() => {
    getWindow().then(r => setWindow(r.data));
    getDeptNominations().then(r => setNominees(r.data)).catch(() => {});
    getMyElections().then(r => {
      const period = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
      if (r.data.find(e => e.period === period && e.voterRole === 'HOD')) setAlreadyVoted(true);
    }).catch(() => {});
  }, []);

  const handleVote = async () => {
    if (!selected) return;
    setLoading(true);
    try {
      await submitElection(selected);
      toast.success('Vote cast successfully!');
      setAlreadyVoted(true);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Vote failed');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'HOD') return <div className="text-gray-400">Access restricted to HODs.</div>;

  return (
    <div className="page-enter max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <Vote size={24} className="inline mr-2" style={{ color: '#E40000' }} />
        Cast Your Vote
      </h1>
      <p className="mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Choose the best employee of <strong className="text-white">{user?.department}</strong>.
      </p>

      <WindowBanner window={window} />

      {!window?.electionOpen ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">🗳️</div>
          <h3 className="font-bold text-white mb-2">Election Window Closed</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>Elections open 12th–16th each month.</p>
        </div>
      ) : alreadyVoted ? (
        <div className="glass-card rounded-2xl p-8 text-center" style={{ border: '1px solid rgba(0,200,100,0.3)' }}>
          <CheckCircle size={48} className="mx-auto mb-4" style={{ color: '#00C864' }} />
          <h3 className="font-display text-xl font-bold text-white mb-2">Vote Submitted!</h3>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>You've already voted for this period.</p>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in">
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
            {nominees.length} nominee{nominees.length !== 1 ? 's' : ''} in your department
          </p>

          {nominees.map(nominee => (
            <div key={nominee.id}
              className={`glass-card rounded-2xl p-5 cursor-pointer transition-all ${selected === nominee.agentId ? 'scale-[1.01]' : 'hover:bg-white/5'}`}
              style={selected === nominee.agentId
                ? { border: '1px solid rgba(228,0,0,0.5)', background: 'rgba(228,0,0,0.08)' }
                : { border: '1px solid rgba(255,255,255,0.08)' }}
              onClick={() => setSelected(nominee.agentId)}>
              
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold"
                    style={{ background: 'rgba(228,0,0,0.2)', color: '#E40000', border: '2px solid rgba(228,0,0,0.3)' }}>
                    {nominee.agentName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  {selected === nominee.agentId && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ background: '#E40000' }}>
                      <CheckCircle size={12} className="text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-display font-bold text-white text-lg">{nominee.agentName}</div>
                  <div className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    Nominated by {nominee.hodName}
                  </div>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); setShowComments(s => ({ ...s, [nominee.id]: !s[nominee.id] })); }}
                  className="p-2 rounded-lg transition-all hover:bg-white/10"
                  style={{ color: 'rgba(255,255,255,0.4)' }}>
                  <MessageSquare size={16} />
                </button>
              </div>

              {showComments[nominee.id] && (
                <div className="mt-4 space-y-2 border-t pt-4" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                  {Object.entries(nominee.comments).filter(([,v]) => v?.trim()).map(([cat, comment]) => (
                    <div key={cat} className="rounded-lg p-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <div className="text-xs font-semibold mb-1" style={{ color: '#E40000' }}>{cat}</div>
                      <div className="text-sm text-white">{comment}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {nominees.length === 0 && (
            <div className="glass-card rounded-2xl p-8 text-center">
              <p style={{ color: 'rgba(255,255,255,0.4)' }}>No nominees in your department yet.</p>
            </div>
          )}

          {nominees.length > 0 && (
            <button onClick={handleVote} className="btn-primary w-full" disabled={loading || !selected}>
              {loading ? 'Submitting...' : !selected ? 'Select a nominee to vote' : '✓ Confirm Vote'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
