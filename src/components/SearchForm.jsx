import React, { useState } from 'react'

/**
 * SearchForm - controlled input + basic validation
 * Props:
 * - onSubmit(domain: string): void
 * - loading: boolean
 */
export default function SearchForm({ onSubmit, loading }) {
  const [value, setValue] = useState('example.com')
  const [msg, setMsg] = useState('')

  const validate = (v) => {
    // Simple domain regex (covers most cases; RDAP will be the source of truth)
    const re = /^(?!-)(?:[a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,}$/
    return re.test(v)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate(value)) {
      setMsg('Please enter a valid domain like "example.com"')
      return
    }
    setMsg('')
    onSubmit(value.trim())
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <label htmlFor="domain">Enter a domain</label>
      <div className="row">
        <input
          id="domain"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. example.com"
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Checking…' : 'Get details'}
        </button>
      </div>
      {msg && <p className="hint">{msg}</p>}
    </form>
  )
}
