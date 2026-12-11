import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Users, MapPin, MessageCircle, ArrowRight, TrendingUp, Star, ChevronRight } from 'lucide-react'
import { COMMUNITIES, PROVINCES } from '../data/communities'
import './HomePage.css'

export default function HomePage() {
  const [query, setQuery] = useState('')
  const [activeProvince, setActiveProvince] = useState('All')

  const filtered = useMemo(() => {
    return COMMUNITIES.filter(c => {
      const matchSearch = !query ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.city.toLowerCase().includes(query.toLowerCase()) ||
        c.province.toLowerCase().includes(query.toLowerCase())
      const matchProvince = activeProvince === 'All' || c.province === activeProvince
      return matchSearch && matchProvince && c.active
    })
  }, [query, activeProvince])

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="wrap hero-inner">
          <div className="hero-content">
            <span className="eyebrow">🇿🇦 South Africa's #1 Business Community</span>
            <h1>Connect. Collaborate.<br /><span className="hero-accent">Grow Together.</span></h1>
            <p className="hero-sub">
              Join thousands of South African entrepreneurs across Facebook and WhatsApp communities —
              built by business owners, for business owners.
            </p>
            <div className="hero-actions">
              <Link to="/communities" className="btn-primary btn-lg">Explore Communities</Link>
              <Link to="/growth-partners" className="btn-outline btn-lg btn-outline-white">Become a Partner →</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><strong>10+</strong><span>Provinces</span></div>
              <div className="hero-stat-sep" />
              <div className="hero-stat"><strong>50K+</strong><span>Members</span></div>
              <div className="hero-stat-sep" />
              <div className="hero-stat"><strong>Free</strong><span>To Join</span></div>
            </div>
          </div>
          <div className="hero-mascot">
            <div className="mascot-card">
              <img src="/cammy.jpeg" alt="Cammy Chameleon" className="cammy-hero" />
              <div className="mascot-bubble">
                <strong>Hi, I'm Cammy!</strong>
                <span>Your BizBoost guide 🦎</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH + FILTER */}
      <section className="communities-section section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Find Your Community</span>
            <h2>Business Communities Across SA</h2>
            <p>Search and filter by province to find the right group for your business</p>
          </div>

          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search by city, province or community name…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="province-tabs">
            {['All', ...PROVINCES].map(p => (
              <button
                key={p}
                className={`province-tab ${activeProvince === p ? 'active' : ''}`}
                onClick={() => setActiveProvince(p)}
              >
                {p}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <span>🔍</span>
              <h3>No communities found</h3>
              <p>Try a different search or province filter</p>
            </div>
          ) : (
            <div className="communities-grid">
              {filtered.map(c => (
                <CommunityCard key={c.id} community={c} />
              ))}
            </div>
          )}

          <div className="view-all-wrap">
            <Link to="/communities" className="btn-outline">
              View All Communities <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section section" id="how-it-works">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Simple Process</span>
            <h2>How BizBoost SA Works</h2>
            <img src="/cammy.jpeg" alt="Cammy" className="cammy-inline" />
          </div>
          <div className="steps-grid">
            {[
              { n: '01', icon: '🔍', title: 'Find Your Community', desc: 'Browse communities by province and city. Find the perfect group for your industry and location.' },
              { n: '02', icon: '🤝', title: 'Join & Connect', desc: 'Join via Facebook or WhatsApp instantly. Meet fellow entrepreneurs and start networking.' },
              { n: '03', icon: '📢', title: 'Share & Promote', desc: 'Post your services, share insights, and get referrals from thousands of active members.' },
              { n: '04', icon: '📈', title: 'Grow Your Business', desc: 'Build relationships that convert into clients, partnerships, and long-term revenue.' },
            ].map(s => (
              <div key={s.n} className="step-card card">
                <div className="step-num">{s.n}</div>
                <div className="step-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GROWTH PARTNER BAND */}
      <section className="gp-band">
        <div className="wrap gp-band-inner">
          <div className="gp-band-text">
            <span className="eyebrow eyebrow-gold">💰 Earn While You Network</span>
            <h2>Become a Growth Partner</h2>
            <p>
              Refer businesses to BizBoost SA and earn commission on every successful listing.
              Join our partner network and turn your connections into income.
            </p>
            <ul className="gp-perks">
              <li><TrendingUp size={16} /> Earn up to 30% commission per referral</li>
              <li><Star size={16} /> No upfront cost — free to join</li>
              <li><Users size={16} /> Access exclusive partner resources</li>
            </ul>
            <Link to="/growth-partners" className="btn-gold btn-lg">Start Earning Today</Link>
          </div>
          <div className="gp-band-visual">
            <div className="earn-card card">
              <div className="earn-label">Your Potential Monthly Earnings</div>
              <div className="earn-amount">R 15,000+</div>
              <div className="earn-sub">Based on 10 active referrals</div>
              <Link to="/earnings-calculator" className="btn-ghost btn-sm">Calculate Yours →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section section">
        <div className="wrap cta-inner">
          <div className="cta-mascot">
            <img src="/cammy.jpeg" alt="Cammy Chameleon" />
          </div>
          <div>
            <h2>Ready to Grow Your Business?</h2>
            <p>Register your business today and get discovered by thousands of potential clients across South Africa.</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
              <Link to="/register" className="btn-primary btn-lg">Register Free</Link>
              <Link to="/contact" className="btn-outline btn-lg">Talk to Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function CommunityCard({ community: c }) {
  return (
    <div className="community-card card">
      <div className="cc-header">
        <div className="cc-province-badge">{c.province}</div>
        <div className="cc-type">{c.type}</div>
      </div>
      <h3 className="cc-name">{c.name}</h3>
      <div className="cc-location">
        <MapPin size={13} /> {c.city}
      </div>
      <p className="cc-desc">{c.description}</p>
      <div className="cc-members">
        <Users size={13} /> {c.memberCount.toLocaleString()} members
      </div>
      <div className="cc-actions">
        {c.facebookUrl && (
          <a href={c.facebookUrl} target="_blank" rel="noreferrer" className="btn-facebook">
            Join Facebook
          </a>
        )}
        {c.whatsappUrl && (
          <a href={c.whatsappUrl} target="_blank" rel="noreferrer" className="btn-whatsapp">
            <MessageCircle size={15} /> WhatsApp
          </a>
        )}
      </div>
    </div>
  )
}
