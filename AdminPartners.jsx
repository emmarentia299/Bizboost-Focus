import { useEffect, useState } from 'react';
import { supabase, isConfigured } from '../../lib/supabase';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import './AdminOverview.css';

export default function AdminPartners() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isConfigured()) { setLoading(false); return; }
    supabase.from('partner_applications').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setRows(data || []); setLoading(false); });
  }, []);

  const updateStatus = async (id, status) => {
    await supabase.from('partner_applications').update({ status }).eq('id', id);
    setRows(r => r.map(x => x.id === id ? { ...x, status } : x));
  };

  if (!isConfigured()) return <div className="admin-notice card"><strong>Supabase not configured.</strong><p>Partner applications require a Supabase connection.</p></div>;

  return (
    <div>
      <h1 className="admin-page-title">Partner Applications</h1>
      {loading ? <div className="spinner" /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Province</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {rows.map(p => (
                <tr key={p.id}>
                  <td><strong>{p.full_name}</strong></td>
                  <td>{p.email}</td>
                  <td>{p.phone}</td>
                  <td>{p.province}</td>
                  <td><span style={{ color: p.status === 'approved' ? '#16a34a' : p.status === 'rejected' ? '#dc2626' : '#d97706', textTransform: 'capitalize' }}>{p.status || 'pending'}</span></td>
                  <td style={{ display: 'flex', gap: 6 }}>
                    {p.status !== 'approved' && <button className="btn-sm btn-primary" onClick={() => updateStatus(p.id, 'approved')}>Approve</button>}
                    {p.status !== 'rejected' && <button className="btn-sm btn-outline" onClick={() => updateStatus(p.id, 'rejected')}>Reject</button>}
                  </td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan={6} className="empty-state">No partner applications yet.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
