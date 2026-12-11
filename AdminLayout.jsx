import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase, isConfigured } from '../../lib/supabase';
import { LayoutDashboard, Users, Building2, UserCheck, LogOut, Menu, X } from 'lucide-react';
import './AdminLayout.css';

const NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/communities', label: 'Communities', icon: Users },
  { to: '/admin/businesses', label: 'Businesses', icon: Building2 },
  { to: '/admin/partners', label: 'Partners', icon: UserCheck },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isConfigured()) return;
    supabase.auth.getSession().then(({ data }) => { if (!data.session) navigate('/login'); });
  }, [navigate]);

  const logout = async () => { await supabase.auth.signOut(); navigate('/login'); };

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${open ? 'open' : ''}`}>
        <div className="admin-brand">
          <img src="/bizboost-logo.jpeg" alt="BizBoost SA" />
          <span>Admin</span>
        </div>
        <nav className="admin-nav">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`} onClick={() => setOpen(false)}>
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>
        <button className="admin-logout" onClick={logout}><LogOut size={16} />Sign Out</button>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="admin-menu-btn" onClick={() => setOpen(o => !o)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
          <span className="admin-topbar-title">BizBoost SA™ Admin</span>
        </header>
        <main className="admin-content"><Outlet /></main>
      </div>
    </div>
  );
}
