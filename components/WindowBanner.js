import { Clock, CheckCircle, Lock } from 'lucide-react';

export default function WindowBanner({ window: w }) {
  if (!w) return null;

  const steps = [
    { label: 'Nomination', open: w.nominationOpen, desc: `5th–11th` },
    { label: 'Election', open: w.electionOpen, desc: `12th–16th` },
    { label: 'Ex Aequo', open: w.exAequoOpen, desc: `21st–24th` },
    { label: 'Results', open: w.resultsOpen, desc: `17th onwards` },
  ];

  const activeStep = steps.findIndex(s => s.open);

  return (
    <div className="glass-card rounded-2xl p-5 mb-6 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <Clock size={16} style={{ color: '#E40000' }} />
        <span className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.7)' }}>
          Monthly Cycle — {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}
        </span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {steps.map((step, i) => (
          <div key={step.label} className={`rounded-xl p-3 text-center transition-all ${
            step.open ? 'status-open' : 'status-closed'
          }`} style={step.open ? { background: 'rgba(0,200,100,0.1)', border: '1px solid rgba(0,200,100,0.3)' } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center justify-center gap-1 mb-1">
              {step.open ? <CheckCircle size={14} style={{ color: '#00C864' }} /> : <Lock size={12} style={{ color: '#666' }} />}
              <span className={`text-xs font-bold ${step.open ? '' : 'text-gray-500'}`}>{step.label}</span>
            </div>
            <div className="text-xs" style={{ color: step.open ? '#00C864' : '#555' }}>{step.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
