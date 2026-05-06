import { useEffect, useState } from 'react';
import { useAuth } from '../../lib/auth';
import { getAllNominations } from '../../lib/api';
import { FileSpreadsheet, Download, CheckCircle } from 'lucide-react';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function ExportPage() {
  const { user } = useAuth();
  const [count, setCount] = useState(0);

  useEffect(() => {
    getAllNominations().then(r => setCount(r.data.length)).catch(() => {});
  }, []);

  // FIX: Use ?token= query param (correctly named) — backend auth middleware reads it
  const handleExport = () => {
    const token = Cookies.get('token');
    window.open(`${API_URL}/api/nominations/export?token=${token}`, '_blank');
  };

  if (user?.role !== 'HR_ADMIN') return <div className="text-gray-400">Access restricted to HR Admin.</div>;

  return (
    <div className="page-enter max-w-xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-white mb-2">
        <FileSpreadsheet size={24} className="inline mr-2" style={{ color: '#E40000' }} />
        Export Data
      </h1>
      <p className="mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Download nominations data as an Excel spreadsheet.
      </p>

      <div className="glass-card rounded-2xl p-8 text-center">
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{ background: 'rgba(0,150,80,0.15)', border: '1px solid rgba(0,150,80,0.3)' }}>
          <FileSpreadsheet size={40} style={{ color: '#00C864' }} />
        </div>

        <h2 className="font-display text-xl font-bold text-white mb-2">Nominations Report</h2>
        <p className="mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Export all <strong className="text-white">{count}</strong> nominations with HOD comments,
          department info, and submission dates.
        </p>

        <div className="mb-6 space-y-2 text-left">
          {['Period', 'HOD Name', 'Agent Name', 'Department & Division', 'Category Comments (3 columns)', 'Submission Date'].map(col => (
            <div key={col} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
              <CheckCircle size={14} style={{ color: '#00C864' }} />
              {col}
            </div>
          ))}
        </div>

        <button onClick={handleExport} className="btn-primary flex items-center gap-2 mx-auto">
          <Download size={18} />
          Download Excel (.xlsx)
        </button>
      </div>
    </div>
  );
}
