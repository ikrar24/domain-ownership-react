import React from 'react'

/**
 * ResultCard - Presents a few useful fields from RDAP.
 * RDAP responses vary across registries. We defensively access fields.
 */
export default function ResultCard({ domain, data }) {
  // Helper to find specific events
  const getEvent = (name) => (data.events || []).find(e => e.eventAction === name)?.eventDate

  const registrar = (data.entities || []).find(e => e.roles?.includes('registrar'))
  const registrant = (data.entities || []).find(e => e.roles?.includes('registrant'))
  const statuses = data.status || []

  const copy = (txt) => navigator.clipboard.writeText(String(txt || '')).catch(() => {})

  return (
    <section className="card">
      <h2>Results for: <span className="mono">{domain}</span></h2>

      <div className="grid">
        <div>
          <h3>Registrar</h3>
          <p>{registrar?.vcardArray?.[1]?.find(v => v[0]==='fn')?.[3] || '—'}</p>
        </div>

        <div>
          <h3>Created</h3>
          <p>{getEvent('registration') || '—'}</p>
        </div>

        <div>
          <h3>Updated</h3>
          <p>{getEvent('last changed') || getEvent('last update of RDAP database') || '—'}</p>
        </div>

        <div>
          <h3>Expires</h3>
          <p>{getEvent('expiration') || '—'}</p>
        </div>

        <div>
          <h3>Registrant</h3>
          <p>{registrant?.vcardArray?.[1]?.find(v => v[0]==='fn')?.[3] || '—'}</p>
        </div>

        <div>
          <h3>Domain Status</h3>
          <ul>
            {statuses.length ? statuses.map((s, i) => <li key={i}>{s}</li>) : <li>—</li>}
          </ul>
        </div>
      </div>

      <details className="raw">
        <summary>View raw RDAP JSON</summary>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </details>

      <div className="row">
        <button onClick={() => copy(domain)}>Copy domain</button>
        {registrar && (
          <button onClick={() => copy(registrar?.vcardArray?.[1]?.find(v => v[0]==='fn')?.[3])}>
            Copy registrar
          </button>
        )}
      </div>
    </section>
  )
}
