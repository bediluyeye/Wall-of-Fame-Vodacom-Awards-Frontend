import { useEffect, useState } from 'react';
import { useAuth } from '../../lib/auth';
import { getAllNominations } from '../../lib/api';
import { Users, Search, Filter } from 'lucide-react';

export default function AdminNominationsPage() {
  const { user } = useAuth();
  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('');

  useEffect(() => {
    getAllNominations().then(r => setNominations(r.data)).finally(() => setLoading(false));
  }, []);

  if (user?.role !== 'HR_ADMIN') return <div className="text-gray-400">Access restricted to HR Admin.</div>;

  const departments = [...new Set(nominations.map(n => n.department))];
  const periods = [...new Set(nominations.map(n => n.period))].sort().reverse();

  const filtered = nominations.filter(n =>
    (search === '' || n.agentName.toLowerCase().includes(search.toLowerCase()) || n.hodName.toLowerCase().includes(search.toLowerCase())) &&
    (filterDept === '' || n.department === filterDept) &&
    (filterPeriod === '' || n.period === filterPeriod)
  );

  return (
    <div className="page-enter">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <Users size={24} className="inline mr-2" style={{ color: '#E40000' }} />
        All Nominations
      </h1>
      <p className="mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
        {nominations.length} total nominations across all departments.
      </p>

      {/* Filters */}
      <div className="glass-card rounded-2xl p-4 mb-6 flex flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-48">
          <Search size={14} style={{ color: 'rgba(255,255,255,0.4)' }} />
          <input
            type="text"
            className="bg-transparent text-white text-sm outline-none flex-1"
            placeholder="Search by agent or HOD name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select value={filterDept} onChange={e => setFilterDept(e.target.value)}
          className="input-field" style={{ width: 'auto', padding: '8px 12px' }}>
          <option value="">All Departments</option>
          {departments.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={filterPeriod} onChange={e => setFilterPeriod(e.target.value)}
          className="input-field" style={{ width: 'auto', padding: '8px 12px' }}>
          <option value="">All Periods</option>
          {periods.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center py-12" style={{ color: 'rgba(255,255,255,0.4)' }}>Loading...</div>
      ) : (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: 'rgba(228,0,0,0.08)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  {['Period', 'Agent', 'HOD', 'Department', 'Division', 'Comments'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'rgba(255,255,255,0.5)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
                {filtered.map(n => (
                  <tr key={n.id} className="hover:bg-white/3 transition-colors">
                    <td className="px-4 py-3 text-sm" style={{ color: '#E40000' }}>{n.period}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-white text-sm">{n.agentName}</div>
                    </td>
                    <td className="px-4 py-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{n.hodName}</td>
                    <td className="px-4 py-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{n.department}</td>
                    <td className="px-4 py-3 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{n.division}</td>
                    <td className="px-4 py-3">
                      <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                        {Object.values(n.comments).filter(c => c?.trim()).length} / 3 filled
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-12" style={{ color: 'rgba(255,255,255,0.3)' }}>
                      No nominations found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
