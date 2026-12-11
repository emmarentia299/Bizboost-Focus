import { useState } from 'react'
import { CheckCircle, AlertCircle } from 'lucide-react'
import { supabase, isConfigured } from '../lib/supabase'
import './RegisterBusinessPage.css'

const CATEGORIES = ['Retail','Services','Technology','Food & Beverage','Construction','Healthcare','Finance','Education','Manufacturing','Agriculture','Other']

export default function RegisterBusinessPage() {
  const [form, setForm] = useState({ business_name: '', owner_name: '', email: '', phone: '', city: '', province: '', category: '', website: '', description: '', facebook_url: '', whatsapp_url: '' })
  const [status, setStatus] = useState(null)

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    if (isConfigured()) {
      const { error } = await supabase.from('business_listings').insert([{ ...form, registered_at: new Date().toISOString(), status: 'pending' }])
      setStatus(error ? 'error' : 'success')
    } else {
      window.location.href = `mailto:emmarentia299@gmail.com?subject=Business Registration – ${form.business_name}&body=${Object.entries(form).map(([k,v]) => `${k}: ${v}`).join('%0A')}`
      setStatus('success')
    }
  }

  return (
    <div className="register-page">
      <section className="register-hero">
        <div className="wrap">
          <span className="eyebrow">🏢 Get Listed</span>
          <h1>Register Your Business</h1>
          <p>Join thousands of SA businesses already growing through BizBoost communities. Registration is free.</p>
        </div>
      </section>

      <section className="section wrap">
        <div className="register-layout">
          <div className="register-benefits">
            <h3>Why Register?</h3>
            {[
              '✅ Get discovered by community members',
              '✅ Feature in province-specific directories',
              '✅ Access referrals from Growth Partners',
              '✅ Build credibility with a verified listing',
              '✅ Connect with potential clients & partners',
            ].map((b, i) => <p key={i}>{b}</p>)}
            <div style={{ marginTop: 24 }}>
              <img src="/cammy.jpeg" alt="Cammy" style={{ width: 80, height: 80, borderRadius: '50%', border: '2px solid var(--purple)' }} />
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: 8 }}>Cammy will guide you through!</p>
            </div>
          </div>

          <div className="register-form-wrap">
            {status === 'success' ? (
              <div className="success-banner">
                <CheckCircle size={28} />
                <div>
                  <strong>Business Registered!</strong>
                  <p>Thank you! Your listing for <em>{form.business_name}</em> has been submitted and will be reviewed within 48 hours.</p>
                </div>
              </div>
            ) : (
              <form className="register-form card" onSubmit={handleSubmit}>
                <h2>Business Details</h2>
                {status === 'error' && <div className="error-banner"><AlertCircle size={16} /> Submission failed. Please try again.</div>}

                <div className="form-row">
                  <div className="form-group">
                    <label>Business Name *</label>
                    <input name="business_name" value={form.business_name} onChange={handleChange} required placeholder="Your Business Name" />
                  </div>
                  <div className="form-group">
                    <label>Owner / Contact Name *</label>
                    <input name="owner_name" value={form.owner_name} onChange={handleChange} required placeholder="Full name" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="business@email.com" />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="0XX XXX XXXX" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input name="city" value={form.city} onChange={handleChange} placeholder="Your city" />
                  </div>
                  <div className="form-group">
                    <label>Province</label>
                    <select name="province" value={form.province} onChange={handleChange}>
                      <option value="">Select…</option>
                      {['Gauteng','Western Cape','KwaZulu-Natal','Eastern Cape','Limpopo','Mpumalanga','North West','Free State','Northern Cape'].map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Business Category</label>
                    <select name="category" value={form.category} onChange={handleChange}>
                      <option value="">Select category…</option>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Website (optional)</label>
                    <input name="website" value={form.website} onChange={handleChange} placeholder="https://yoursite.co.za" />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Facebook Page URL</label>
                    <input name="facebook_url" value={form.facebook_url} onChange={handleChange} placeholder="https://facebook.com/yourbusiness" />
                  </div>
                  <div className="form-group">
                    <label>WhatsApp Group URL</label>
                    <input name="whatsapp_url" value={form.whatsapp_url} onChange={handleChange} placeholder="https://chat.whatsapp.com/…" />
                  </div>
                </div>

                <div className="form-group">
                  <label>Business Description *</label>
                  <textarea name="description" value={form.description} onChange={handleChange} required rows={4} placeholder="Describe your products or services, your target market, and what makes you unique…" />
                </div>

                <button type="submit" className="btn-primary btn-lg" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Submitting…' : 'Register My Business — Free'}
                </button>
                <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)', textAlign: 'center' }}>POPIA compliant. Your data is protected.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
