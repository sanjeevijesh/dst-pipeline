import React, { useState, useEffect } from 'react'

export default function StandupForm({ onAdd, onUpdate, editing, onCancel }) {
  const empty = {
    name: '',
    role: '',
    yesterday: '',
    today: '',
    blockers: '',
    date: new Date().toISOString().slice(0,10)
  }
  const [form, setForm] = useState(empty)

  useEffect(() => {
    if (editing) setForm(editing)
    else setForm(empty)
  }, [editing])

  const handle = e => setForm(prev => ({...prev, [e.target.name]: e.target.value}))

  const submit = e => {
    e.preventDefault()
    if (!form.name.trim()) return alert('Please enter name')
    if (editing) onUpdate(editing.id, form)
    else onAdd(form)
    setForm(empty)
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2>{editing ? 'Edit Standup' : 'Add Standup'}</h2>
      <label>
        Name
        <input name="name" value={form.name} onChange={handle} />
      </label>
      <label>
        Role
        <input name="role" value={form.role} onChange={handle} />
      </label>
      <label>
        Date
        <input type="date" name="date" value={form.date} onChange={handle} />
      </label>
      <label>
        Yesterday
        <textarea name="yesterday" value={form.yesterday} onChange={handle} rows="2" />
      </label>
      <label>
        Today
        <textarea name="today" value={form.today} onChange={handle} rows="2" />
      </label>
      <label>
        Blockers
        <input name="blockers" value={form.blockers} onChange={handle} />
      </label>
      <div className="form-actions">
        <button type="submit">{editing ? 'Update' : 'Add'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
