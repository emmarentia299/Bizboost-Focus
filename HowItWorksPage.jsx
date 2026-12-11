import { Search, Users, TrendingUp, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './HowItWorksPage.css';

const STEPS = [
  { icon: Search, num: '01', title: 'Find Your Community', desc: 'Browse our directory of SA business communities by province, city, or industry. Use the search bar to filter by location or business type.' },
  { icon: Users, num: '02', title: 'Join & Connect', desc: 'Click the Facebook or WhatsApp join button to become a member instantly. No gatekeeping — communities are open to all SA business owners.' },
  { icon: TrendingUp, num: '03', title: 'Grow Your Business', desc: 'Share your products and services, find clients, discover suppliers, and build lasting partnerships with fellow entrepreneurs in your area.' },
  { icon: Award, num: '04', title: 'Become a Growth Partner', desc: 'Refer businesses to BizBoost SA™ and earn commission on every successful referral. Scale your income while helping other businesses grow.' },
];

const FAQS = [
  { q: 'Is BizBoost SA™ free to join?', a: 'Yes! Joining any of our business communities is completely free. Simply click the Facebook or WhatsApp join button on any community listing.' },
  { q: 'How do I register my business?', a: 'Visit our Register Your Business page and fill in the form. Your listing will be reviewed and published within 1–2 business days.' },
  { q: 'What is the Growth Partner Programme?', a: 'Growth Partners earn commission by referring businesses to BizBoost SA™. You get a unique referral code and earn a percentage on every business that joins through your link.' },
  { q: 'Which provinces are covered?', a: 'BizBoost SA™ covers all 9 provinces of South Africa, with communities in major cities and towns nationwide.' },
  { q: 'How is my data protected?', a: 'We comply fully with POPIA (Protection of Personal Information Act). Your data is never sold to third parties and is used only to improve your experience on our platform.' },
];

export default function HowItWorksPage() {
  return (
    <div className="hiw-page">
      <div className="hiw-hero section">
        <div className="wrap">
          <span className="eyebrow">How It Works</span>
          <h1>Simple. Powerful. South African.</h1>
          <p>BizBoost SA™ connects business owners across South Africa in four easy steps.</p>
        </div>
      </div>

      <div className="section hiw-steps-section">
        <div className="wrap">
          <div className="hiw-steps">
            {STEPS.map(({ icon: Icon, num, title, desc }) => (
              <div key={num} className="hiw-step">
                <div className="hiw-step-num">{num}</div>
                <div className="hiw-step-icon"><Icon size={28} /></div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section hiw-benefits-section">
        <div className="wrap hiw-benefits-layout">
          <div>
            <h2>Why BizBoost SA™?</h2>
            <ul className="hiw-benefits-list">
              {['National reach, local communities', '10 provinces, 100+ cities covered', 'Direct Facebook & WhatsApp group access', 'Business owner directory', 'Growth Partner earning opportunity', 'POPIA compliant & secure', '100% free for business owners'].map(b => (
                <li key={b}><ArrowRight size={16} className="hiw-arrow" />{b}</li>
              ))}
            </ul>
            <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/communities" className="btn-primary">Browse Communities</Link>
              <Link to="/growth-partners" className="btn-outline">Become a Partner</Link>
            </div>
          </div>
          <div className="hiw-mascot-panel">
            <img src="/cammy.jpeg" alt="Cammy Chameleon" className="hiw-cammy" />
            <div className="hiw-mascot-bubble">
              <strong>Cammy says:</strong> "South African businesses thrive when they connect. Join your local community today!"
            </div>
          </div>
        </div>
      </div>

      <div className="section hiw-faq-section">
        <div className="wrap hiw-faq-wrap">
          <h2>Frequently Asked Questions</h2>
          <div className="hiw-faqs">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="hiw-faq">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
