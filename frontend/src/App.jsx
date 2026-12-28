import { useEffect, useState } from 'react'
import './styles.css'

const API = 'http://localhost:8000'

const ICONS = {
  Refrigerator: '🧊',
  'Air Conditioner': '❄️',
  Fan: '🌀',
  Lights: '💡',
  Television: '📺',
  'Washing Machine': '🧺',
  Microwave: '🍲',
  'Water Pump': '💧',
  Computer: '💻',
}

export default function App() {
  const [appliances, setAppliances] = useState([])
  const [selected, setSelected] = useState({})
  const [bill, setBill] = useState('10000-20000 PKR')
  const [backup, setBackup] = useState(4)
  const [type, setType] = useState('hybrid')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    fetch(API + '/api/appliances')
      .then((r) => r.json())
      .then((d) => setAppliances(d.appliances))
      .catch(() => setError('Backend not running on port 8000'))
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const list = Object.entries(selected)
      .filter(([, v]) => v.quantity > 0)
      .map(([name, v]) => ({
        name,
        quantity: Number(v.quantity),
        hours_per_day: Number(v.hours || 0),
      }))
    if (!list.length) {
      setError('Select at least one appliance')
      setLoading(false)
      return
    }
    try {
      const r = await fetch(API + '/api/design', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appliances: list,
          monthly_bill_range: bill,
          backup_hours: Number(backup),
          system_type: type,
        }),
      })
      const d = await r.json()
      if (!r.ok) throw new Error(d.detail || 'Request failed')
      setResult(d)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="wrap">
      <div className="head">
        <div className="logo">⚡</div>
        <div>
          <h1>Smart Home Solar System Designer</h1>
          <p className="sub">AI-powered preliminary sizing for your home</p>
        </div>
        <button className="theme-toggle" onClick={() => setDark(!dark)}>
          {dark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      <div className="warn">
        ⚠️ <b>Preliminary estimate only</b> — not installation-ready. Get a
        professional load assessment before purchase.
      </div>

      {error && <div className="error">{error}</div>}

      {!result ? (
        <form onSubmit={submit}>
          <section className="card">
            <h2>Appliances</h2>
            {appliances.map((a) => (
              <div className="row" key={a.name}>
                <span>
                  {ICONS[a.name] || '🔌'} {a.name}
                </span>
                <input
                  type="number"
                  min="0"
                  placeholder="Qty"
                  onChange={(e) =>
                    setSelected((s) => ({
                      ...s,
                      [a.name]: { ...s[a.name], quantity: e.target.value },
                    }))
                  }
                />
                <input
                  type="number"
                  min="0"
                  max="24"
                  step="0.5"
                  placeholder="Hrs/day"
                  onChange={(e) =>
                    setSelected((s) => ({
                      ...s,
                      [a.name]: { ...s[a.name], hours: e.target.value },
                    }))
                  }
                />
              </div>
            ))}
          </section>

          <section className="card">
            <h2>Preferences</h2>
            <div className="grid3">
              <div className="sel">
                <label>Monthly bill</label>
                <select value={bill} onChange={(e) => setBill(e.target.value)}>
                  {[
                    '1000-5000 PKR',
                    '5000-10000 PKR',
                    '10000-20000 PKR',
                    '20000-30000 PKR',
                    '30000-50000 PKR',
                    '50000+ PKR',
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
              <div className="sel">
                <label>Backup hours</label>
                <select
                  value={backup}
                  onChange={(e) => setBackup(e.target.value)}
                >
                  {[2, 4, 6, 8].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
              <div className="sel">
                <label>System type</label>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="hybrid">Hybrid</option>
                  <option value="on-grid">On-grid</option>
                  <option value="off-grid">Off-grid</option>
                </select>
              </div>
            </div>
          </section>

          <button className="btn" disabled={loading}>
            {loading ? 'Designing...' : '⚡ Get Recommendation'}
          </button>
        </form>
      ) : (
        <section className="card">
          <h2>Preliminary Recommendation</h2>
          <div className="stats">
            <div className="stat">
              <b>{result.daily_consumption_kwh}</b>
              <small>kWh / day</small>
            </div>
            <div className="stat">
              <b>{result.solar_pv_capacity_kw} kW</b>
              <small>Solar PV</small>
            </div>
            <div className="stat">
              <b>{result.inverter_capacity_kw} kW</b>
              <small>Inverter</small>
            </div>
            <div className="stat">
              <b>{result.battery_capacity_kwh} kWh</b>
              <small>Battery</small>
            </div>
          </div>
          <p className="panels">
            Panels: <b>{result.panel_count} × {result.assumed_panel_wattage_w}W</b>
          </p>
          <p className="txt">{result.explanation}</p>
          <h3>Assumptions</h3>
          <ul>
            {result.assumptions.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
          <h3>Limitations</h3>
          <ul>
            {result.limitations.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
          <button
            className="btn btn-ghost"
            style={{ marginTop: 18 }}
            onClick={() => setResult(null)}
          >
            Edit inputs
          </button>
        </section>
      )}
    </main>
  )
}
