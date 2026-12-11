import { useEffect, useState } from 'react';
import { supabase, isConfigured } from '../../lib/supabase';
import { COMMUNITIES } from '../../data/communities';
import { Users, Building2, UserCheck, MessageSquare } from 'lucide-react';
import './AdminOverview.css';

export default function AdminOverview() {
  const [stats, setStats] = useState({ businesses: 0, partners: 0, enquiries: 0 });

  useEffect(() => {
    if (!isConfigured()) return;
    Promise.all([
      supabase.from('business_listings').select('id', { count: 'exact', head: true }),
      supabase.from('partner_applications').select('id', { count: 'exact', head: true }),
      supabase.from('enquiries').select('id', { count: 'exact', head: true }),
    ]).then(([b, p, e]) => setStats({ businesses: b.count || 0, partners: p.count || 0, enquiries: e.count || 0 }));
  }, []);

  const tiles = [
    { label: 'Communities', value: COMMUNITIES.length, icon: Users, color: 'purple' },
    { label: 'Business Listings', value: stats.businesses, icon: Building2, color: 'navy' },
    { label: 'Partner Applications', value: stats.partners, icon: UserCheck, color: 'gold' },
    { label: 'Enquiries', value: stats.enquiries, icon: MessageSquare, color: 'green' },
  ];

  return (
    <div>
      <h1 className="admin-page-title">Dashboard Overview</h1>
      <div className="stat-tiles">
        {tiles.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className={`stat-tile stat-tile--${color}`}>
            <div className="stat-tile-icon"><Icon size={22} /></div>
            <div className="stat-tile-body">
              <div className="stat-tile-value">{value}</div>
              <div className="stat-tile-label">{label}</div>
            </div>
          </div>
        ))}
      </div>
      {!isConfigured() && (
        <div className="admin-notice card">
          <strong>⚠️ Supabase not configured</strong>
          <p>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your <code>.env</code> file to enable live data. Static community data ({COMMUNITIES.length} communities) is available without configuration.</p>
        </div>
      )}
      <div className="admin-community-preview card" style={{ marginTop: 32 }}>
        <h2>Recent Communities</h2>
        <table className="table">
          <thead><tr><th>Name</th><th>City</th><th>Province</th><th>Members</th></tr></thead>
          <tbody>
            {COMMUNITIES.slice(0, 6).map(c => (
              <tr key={c.id}><td>{c.name}</td><td>{c.city}</td><td>{c.province}</td><td>{c.memberCount?.toLocaleString()}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
