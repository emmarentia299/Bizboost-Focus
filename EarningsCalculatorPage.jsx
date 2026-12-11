import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, DollarSign, Users } from 'lucide-react'
import './EarningsCalculatorPage.css'

export default function EarningsCalculatorPage() {
  const [clients, setClients] = useState(10)
  const [avgValue, setAvgValue] = useState(2500)
  const [rate, setRate] = useState(20)

  const monthly = useMemo(() => Math.round(clients * avgValue * (rate / 100)), [clients, avgValue, rate])
  const annual = monthly * 12

  const fmt = n => `R ${n.toLocaleString('en-ZA')}`

  return (
    <div className="calc-page">
      <section className="calc-hero">
        <div className="wrap">
          <span className="eyebrow">💡 Partner Earnings</span>
          <h1>Earnings Calculator</h1>
          <p>See how much you could earn as a BizBoost Growth Partner. Adjust the sliders to match your goals.</p>
        </div>
      </section>

      <section className="section wrap">
        <div className="calc-layout">
          <div className="calc-controls card">
            <h2>Your Estimates</h2>

            <div className="slider-group">
              <div className="slider-label">
                <span>Monthly Referrals</span>
                <strong>{clients}</strong>
              </div>
              <input type="range" min={1} max={100} value={clients} onChange={e => setClients(+e.target.value)} className="slider" />
              <div className="slider-minmax"><span>1</span><span>100</span></div>
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Average Listing Value</span>
                <strong>{fmt(avgValue)}</strong>
              </div>
              <input type="range" min={500} max={10000} step={100} value={avgValue} onChange={e => setAvgValue(+e.target.value)} className="slider" />
              <div className="slider-minmax"><span>R 500</span><span>R 10,000</span></div>
            </div>

            <div className="slider-group">
              <div className="slider-label">
                <span>Commission Rate</span>
                <strong>{rate}%</strong>
              </div>
              <input type="range" min={5} max={30} step={5} value={rate} onChange={e => setRate(+e.target.value)} className="slider" />
              <div className="slider-minmax"><span>5%</span><span>30%</span></div>
              <p className="rate-note">Rate based on your partner tier. <Link to="/growth-partners">View tiers →</Link></p>
            </div>
          </div>

          <div className="calc-results">
            <div className="result-card card highlight-card">
              <div className="result-icon"><TrendingUp size={24} /></div>
              <div className="result-label">Estimated Monthly Earnings</div>
              <div className="result-amount">{fmt(monthly)}</div>
              <div className="result-sub">Based on {clients} clients at {rate}%</div>
            </div>
            <div className="result-card card">
              <div className="result-icon annual-icon"><DollarSign size={22} /></div>
              <div className="result-label">Annual Potential</div>
              <div className="result-amount annual">{fmt(annual)}</div>
              <div className="result-sub">If you maintain this monthly pace</div>
            </div>
            <div className="result-card card">
              <div className="result-icon clients-icon"><Users size={22} /></div>
              <div className="result-label">Total Client Value</div>
              <div className="result-amount clients-amt">{fmt(clients * avgValue)}</div>
              <div className="result-sub">Total revenue you generate monthly</div>
            </div>

            <div className="cta-box">
              <p>Ready to start earning? Apply as a Growth Partner today.</p>
              <Link to="/growth-partners" className="btn-primary btn-lg">Apply Now →</Link>
            </div>

            <p className="disclaimer">
              * These are illustrative estimates only. Actual earnings depend on conversion rate, listing values, and partner tier. BizBoost SA does not guarantee specific income.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
