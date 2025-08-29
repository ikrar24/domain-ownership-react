import React, { useState } from 'react'
import SearchForm from './components/SearchForm.jsx'
import ResultCard from './components/ResultCard.jsx'

export default function App() {
  const [domain, setDomain] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchRDAP = async (d) => {
    setLoading(true)
    setError('')
    setData(null)
    try {
      // RDAP endpoint for domains
      const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(d)}`)
      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || 'Failed to fetch RDAP data')
      }
      const json = await res.json()
      setData(json)
    } catch (e) {
      setError(e.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = (value) => {
    setDomain(value)
    fetchRDAP(value)
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Domain Ownership Info</h1>
        <p className="subtitle">WHOIS / RDAP lookup built with React</p>
      </header>

      <SearchForm onSubmit={onSubmit} loading={loading} />

      {loading && <p className="muted">Fetching details…</p>}
      {error && <div className="error">Error: {error}</div>}

      {data && <ResultCard domain={domain} data={data} />}

      <footer className="footer">
        <p>
          Built by Ikrar Ansari — Frontend (React.js). Data from <a href="https://rdap.org" target="_blank">rdap.org</a>.
        </p>
      </footer>
    </div>
  )
}
