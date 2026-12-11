import { useState } from 'react';
import { COMMUNITIES, PROVINCES } from '../../data/communities';
import { MessageCircle, ExternalLink } from 'lucide-react';
import './AdminOverview.css';

export default function AdminCommunities() {
  const [search, setSearch] = useState('');
  const filtered = COMMUNITIES.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h1 className="admin-page-title">Communities ({COMMUNITIES.length})</h1>
      <div style={{ marginBottom: 16 }}>
        <input placeholder="Search communities…" value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 320 }} />
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="table">
          <thead><tr><th>Community</th><th>City</th><th>Province</th><th>Type</th><th>Members</th><th>Links</th></tr></thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td><strong>{c.name}</strong></td>
                <td>{c.city}</td>
                <td>{c.province}</td>
                <td><span className="badge">{c.type}</span></td>
                <td>{c.memberCount?.toLocaleString()}</td>
                <td style={{ display: 'flex', gap: 8 }}>
                  {c.facebookUrl && <a href={c.facebookUrl} target="_blank" rel="noreferrer" style={{ color: '#1877f2', fontSize: '0.75rem', fontWeight: 600 }}>FB</a>}
                  {c.whatsappUrl && <a href={c.whatsappUrl} target="_blank" rel="noreferrer" style={{ color: '#25d366' }}><MessageCircle size={16} /></a>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
