import React from 'react'

export default function StandupList({ items, onEdit, onDelete }) {
  if (!items.length) return <div className="empty">No standups yet.</div>
  return (
    <div className="list">
      {items.map(item => (
        <article className="card" key={item.id}>
          <div className="card-header">
            <div>
              <strong>{item.name}</strong> <small>({item.role})</small>
            </div>
            <div className="card-date">{item.date}</div>
          </div>
          <div className="card-body">
            <p><strong>Yesterday:</strong> {item.yesterday || '—'}</p>
            <p><strong>Today:</strong> {item.today || '—'}</p>
            <p><strong>Blockers:</strong> {item.blockers || '—'}</p>
          </div>
          <div className="card-actions">
            <button onClick={()=>onEdit(item)}>Edit</button>
            <button className="danger" onClick={()=>onDelete(item.id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  )
}
