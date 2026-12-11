import { useState } from 'react';
import { supabase, isConfigured } from '../lib/supabase';
import { MapPin, Phone, Mail, Clock, MessageCircle, AlertCircle, CheckCircle } from 'lucide-react';
import './ContactPage.css';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isConfigured()) {
        const { error } = await supabase.from('enquiries').insert([{ ...form, status: 'new' }]);
        if (error) throw error;
        setStatus('success');
      } else {
        window.location.href = `mailto:emmarentia299@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
        setStatus('success');
      }
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero section">
        <div className="wrap">
          <span className="eyebrow">Get in Touch</span>
          <h1>Contact BizBoost SA™</h1>
          <p>Have a question? We'd love to hear from you.</p>
        </div>
      </div>

      <div className="section">
        <div className="wrap contact-layout">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-icon"><MapPin size={20} /></div>
                <div>
                  <strong>Location</strong>
                  <p>Langebaanweg, Langebaan<br />West Coast, Western Cape<br />South Africa</p>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon"><Phone size={20} /></div>
                <div>
                  <strong>Phone</strong>
                  <p><a href="tel:0624634108">062 463 4108</a></p>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon"><Mail size={20} /></div>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:emmarentia299@gmail.com">emmarentia299@gmail.com</a></p>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon"><Clock size={20} /></div>
                <div>
                  <strong>Office Hours</strong>
                  <p>Mon–Fri: 8:00 AM – 5:00 PM<br />Saturday: 9:00 AM – 1:00 PM</p>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-icon" style={{ background: '#25d366' }}><MessageCircle size={20} /></div>
                <div>
                  <strong>WhatsApp</strong>
                  <p><a href="https://wa.me/27624634108" target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form card">
            {status === 'success' ? (
              <div className="success-banner">
                <CheckCircle size={36} />
                <div>
                  <strong>Message Sent!</strong>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h2>Send a Message</h2>
                {status === 'error' && (
                  <div className="error-banner"><AlertCircle size={16} /> Something went wrong. Please try again.</div>
                )}
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handle} required />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" name="email" value={form.email} onChange={handle} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input name="phone" value={form.phone} onChange={handle} />
                  </div>
                  <div className="form-group">
                    <label>Subject *</label>
                    <select name="subject" value={form.subject} onChange={handle} required>
                      <option value="">Select a subject</option>
                      <option>General Enquiry</option>
                      <option>Growth Partner Programme</option>
                      <option>Register My Business</option>
                      <option>Community Information</option>
                      <option>Technical Support</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea name="message" rows={5} value={form.message} onChange={handle} required />
                </div>
                <button type="submit" className="btn-primary btn-lg" disabled={loading}>
                  {loading ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
