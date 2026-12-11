import { useEffect, useState } from 'react';
import { supabase, isConfigured } from '../../lib/supabase';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import './AdminOverview.css';

const STATUS_ICON = { approved: CheckCircle, rejected: XCircle, pending: Clock };
const STATUS_COLOR = { approved: '#16a34a', rejected: '#dc2626', pending: '#d97706' };

export default function AdminBusinesses() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isConfigured()) { setLoading(false); return; }
    supabase.from('business_listings').select('*').order('created_at', { ascending: false })
      .then(({ data }) => { setRows(data || []); setLoading(false); });
  }, []);

  const updateStatus = async (id, status) => {
    await supabase.from('business_listings').update({ status }).eq('id', id);
    setRows(r => r.map(x => x.id === id ? { ...x, status } : x));
  };

  if (!isConfigured()) return <div className="admin-notice card"><strong>Supabase not configured.</strong><p>Business listings require a Supabase connection.</p></div>;

  return (
    <div>
      <h1 className="admin-page-title">Business Listings</h1>
      {loading ? <div className="spinner" /> : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="table">
            <thead><tr><th>Business</th><th>Owner</th><th>City</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {rows.map(b => {
                const Icon = STATUS_ICON[b.status] || Clock;
                return (
                  <tr key={b.id}>
                    <td><strong>{b.business_name}</strong></td>
                    <td>{b.owner_name}</td>
                    <td>{b.city}, {b.province}</td>
                    <td>{b.category}</td>
                    <td><span style={{ color: STATUS_COLOR[b.status], display: 'flex', alignItems: 'center', gap: 4 }}><Icon size={14} />{b.status}</span></td>
                    <td style={{ display: 'flex', gap: 6 }}>
                      {b.status !== 'approved' && <button className="btn-sm btn-primary" onClick={() => updateStatus(b.id, 'approved')}>Approve</button>}
                      {b.status !== 'rejected' && <button className="btn-sm btn-outline" onClick={() => updateStatus(b.id, 'rejected')}>Reject</button>}
                    </td>
                  </tr>
                );
              })}
              {!rows.length && <tr><td colSpan={6} className="empty-state">No business listings yet.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
