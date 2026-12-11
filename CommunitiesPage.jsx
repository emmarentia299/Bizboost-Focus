import { useState, useMemo } from 'react'
import { Search, Users, MapPin, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { COMMUNITIES, PROVINCES, PROVINCE_COLORS } from '../data/communities'
import './CommunitiesPage.css'

export default function CommunitiesPage() {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState({})

  const toggle = p => setExpanded(prev => ({ ...prev, [p]: !prev[p] }))

  const grouped = useMemo(() => {
    return PROVINCES.reduce((acc, p) => {
      acc[p] = COMMUNITIES.filter(c => {
        const matchProvince = c.province === p
        const matchSearch = !query ||
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.city.toLowerCase().includes(query.toLowerCase())
        return matchProvince && matchSearch && c.active
      })
      return acc
    }, {})
  }, [query])

  const totalFiltered = Object.values(grouped).reduce((s, arr) => s + arr.length, 0)

  return (
    <div className="communities-page">
      <div className="communities-hero">
        <div className="wrap">
          <span className="eyebrow">🗺️ All Provinces</span>
          <h1>SA Business Communities</h1>
          <p>Find and join business communities across all 9 provinces and nationally</p>
          <div className="search-bar communities-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search communities…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="result-count">{totalFiltered} communities found</div>
        </div>
      </div>

      <div className="wrap communities-body">
        {PROVINCES.map(p => {
          const comms = grouped[p] || []
          const isOpen = expanded[p] !== false
          const colors = PROVINCE_COLORS[p] || {}
          return (
            <div key={p} className="province-section card">
              <button className="province-header" onClick={() => toggle(p)}>
                <div className="province-left">
                  <span className="province-symbol">{colors.symbol || '📍'}</span>
                  <div>
                    <h3>{p}</h3>
                    <span className="province-count">{comms.length} {comms.length === 1 ? 'community' : 'communities'}</span>
                  </div>
                </div>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {isOpen && (
                <div className="province-communities">
                  {comms.length === 0 ? (
                    <p className="no-match">No communities match your search in {p}.</p>
                  ) : (
                    <div className="comm-list">
                      {comms.map(c => (
                        <div key={c.id} className="comm-row">
                          <div className="comm-row-info">
                            <strong>{c.name}</strong>
                            <span className="comm-meta"><MapPin size={12} /> {c.city} · <Users size={12} /> {c.memberCount.toLocaleString()} members</span>
                            <p>{c.description}</p>
                          </div>
                          <div className="comm-row-actions">
                            {c.facebookUrl && <a href={c.facebookUrl} target="_blank" rel="noreferrer" className="btn-facebook">Facebook</a>}
                            {c.whatsappUrl && <a href={c.whatsappUrl} target="_blank" rel="noreferrer" className="btn-whatsapp"><MessageCircle size={14} /> WhatsApp</a>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
