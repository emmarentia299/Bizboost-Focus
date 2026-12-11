import { useState } from 'react'
import { TrendingUp, Users, Gift, Shield, CheckCircle, AlertCircle } from 'lucide-react'
import { supabase, isConfigured } from '../lib/supabase'
import './GrowthPartnerPage.css'

const TIERS = [
  { name: 'Starter', rate: '10%', min: 0, max: 5, color: '#6b7280' },
  { name: 'Growth', rate: '20%', min: 5, max: 20, color: '#7c3aed' },
  { name: 'Pro', rate: '30%', min: 20, max: null, color: '#f59e0b' },
]

export default function GrowthPartnerPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', province: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    if (isConfigured()) {
      const { error } = await supabase.from('partner_applications').insert([{ ...form, applied_at: new Date().toISOString() }])
      setStatus(error ? 'error' : 'success')
    } else {
      // Fallback: mailto
      window.location.href = `mailto:emmarentia299@gmail.com?subject=Growth Partner Application – ${form.name}&body=Name: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0ACity: ${form.city}%0AProvince: ${form.province}%0AMessage: ${form.message}`
      setStatus('success')
    }
  }

  return (
    <div className="gp-page">
      {/* HERO */}
      <section className="gp-hero">
        <div className="wrap">
          <span className="eyebrow eyebrow-gold">💰 Partner Programme</span>
          <h1>Become a BizBoost Growth Partner</h1>
          <p>Turn your network into income. Refer businesses to BizBoost SA and earn commission on every successful listing — with no upfront costs and full support.</p>
          <img src="/cammy.jpeg" alt="Cammy Chameleon" className="gp-hero-cammy" />
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section wrap">
        <div className="section-head">
          <span className="eyebrow">Why Partner With Us</span>
          <h2>Partner Benefits</h2>
        </div>
        <div className="gp-benefits-grid">
          {[
            { icon: <TrendingUp />, title: 'Earn Up to 30%', desc: 'Commission rates increase as you grow your referral base. The more you refer, the more you earn.' },
            { icon: <Users />, title: 'Full Support', desc: 'Access marketing materials, training resources, and a dedicated partner manager to help you succeed.' },
            { icon: <Gift />, title: 'Free to Join', desc: 'Zero upfront cost to become a Growth Partner. Start earning immediately after onboarding.' },
            { icon: <Shield />, title: 'Transparent Tracking', desc: 'Real-time dashboard to track your referrals, conversions, and earnings at any time.' },
          ].map((b, i) => (
            <div key={i} className="gp-benefit card">
              <div className="gp-benefit-icon">{b.icon}</div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIERS */}
      <section className="gp-tiers-section section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Commission Structure</span>
            <h2>Partner Tiers</h2>
          </div>
          <div className="gp-tiers">
            {TIERS.map(t => (
              <div key={t.name} className="gp-tier card" style={{ '--tier-color': t.color }}>
                <div className="tier-name">{t.name}</div>
                <div className="tier-rate">{t.rate}</div>
                <div className="tier-commission">Commission</div>
                <div className="tier-range">
                  {t.max ? `${t.min}–${t.max} referrals/month` : `${t.min}+ referrals/month`}
                </div>
                <ul className="tier-perks">
                  <li><CheckCircle size={14} /> Dashboard access</li>
                  <li><CheckCircle size={14} /> Marketing materials</li>
                  {t.name !== 'Starter' && <li><CheckCircle size={14} /> Dedicated manager</li>}
                  {t.name === 'Pro' && <li><CheckCircle size={14} /> Priority payouts</li>}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="section wrap">
        <div className="gp-form-wrap">
          <div className="section-head">
            <span className="eyebrow">Apply Now</span>
            <h2>Partner Application</h2>
            <p>Fill in your details and our team will be in touch within 24 hours.</p>
          </div>
          {status === 'success' ? (
            <div className="success-banner">
              <CheckCircle size={24} />
              <div>
                <strong>Application Submitted!</strong>
                <p>Thank you, {form.name}. We'll contact you within 24 hours.</p>
              </div>
            </div>
          ) : (
            <form className="gp-form card" onSubmit={handleSubmit}>
              {status === 'error' && (
                <div className="error-banner">
                  <AlertCircle size={18} />
                  <span>Something went wrong. Please try again or email us directly.</span>
                </div>
              )}
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="0XX XXX XXXX" />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input name="city" value={form.city} onChange={handleChange} placeholder="Your city" />
                </div>
              </div>
              <div className="form-group">
                <label>Province</label>
                <select name="province" value={form.province} onChange={handleChange}>
                  <option value="">Select province…</option>
                  {['Gauteng','Western Cape','KwaZulu-Natal','Eastern Cape','Limpopo','Mpumalanga','North West','Free State','Northern Cape'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Tell us about your network</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Describe your network, industry connections, and why you'd be a great partner…" />
              </div>
              <button type="submit" className="btn-primary btn-lg" disabled={status === 'sending'}>
                {status === 'sending' ? 'Submitting…' : 'Submit Application'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
