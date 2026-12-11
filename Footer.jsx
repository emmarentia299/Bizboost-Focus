import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main wrap">
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/bizboost-logo.jpeg" alt="BizBoost SA logo" />
          </div>
          <p className="footer-tagline">
            South Africa's business community platform — connecting entrepreneurs,
            facilitating growth, and building lasting partnerships across every province.
          </p>
          <div className="footer-cammy">
            <img src="/cammy.jpeg" alt="Cammy Chameleon" className="cammy-sm" />
            <span className="cammy-label">Powered by Cammy Chameleon™</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><Link to="/communities">Communities</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/growth-partners">Growth Partners</Link></li>
            <li><Link to="/earnings-calculator">Earnings Calculator</Link></li>
            <li><Link to="/register">Register Business</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Provinces</h4>
          <ul>
            <li><Link to="/communities?province=gauteng">Gauteng</Link></li>
            <li><Link to="/communities?province=western-cape">Western Cape</Link></li>
            <li><Link to="/communities?province=kwazulu-natal">KwaZulu-Natal</Link></li>
            <li><Link to="/communities?province=eastern-cape">Eastern Cape</Link></li>
            <li><Link to="/communities?province=limpopo">Limpopo</Link></li>
            <li><Link to="/communities">All Provinces →</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="footer-contact-list">
            <li>
              <Phone size={14} />
              <a href="tel:0624634108">062 463 4108</a>
            </li>
            <li>
              <Mail size={14} />
              <a href="mailto:emmarentia299@gmail.com">emmarentia299@gmail.com</a>
            </li>
            <li>
              <MapPin size={14} />
              <span>Langebaan, West Coast<br />Western Cape, South Africa</span>
            </li>
          </ul>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" style={{ fontWeight: 700, fontSize: '0.875rem' }}>
              FB
            </a>
            <a href="https://wa.me/27624634108" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <p>© {new Date().getFullYear()} BizBoost SA™. All rights reserved.</p>
          <p className="footer-popia">
            POPIA Compliant · Your data is protected under South African law.
          </p>
        </div>
      </div>
    </footer>
  )
}
