import React, { useState, useEffect } from 'react'
import StandupForm from './components/StandupForm'
import StandupList from './components/StandupList'

const STORAGE_KEY = 'standups_v1'

export default function App() {
  const [standups, setStandups] = useState([])
  const [editing, setEditing] = useState(null)
  const [filterDate, setFilterDate] = useState('')

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) setStandups(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(standups))
  }, [standups])

  const addStandup = (data) => {
    const newItem = { id: `${Date.now()}-${Math.floor(Math.random()*10000)}`, ...data }
    setStandups(prev => [newItem, ...prev])
  }

  const updateStandup = (id, updates) => {
    setStandups(prev => prev.map(s => (s.id === id ? { ...s, ...updates } : s)))
    setEditing(null)
  }

  const removeStandup = (id) => {
    if (!window.confirm('Delete this standup?')) return
    setStandups(prev => prev.filter(s => s.id !== id))
  }

  const editStandup = (item) => setEditing(item)

  const clearAll = () => {
    if (!window.confirm('Delete ALL standup entries?')) return
    setStandups([])
  }

  const exportCSV = () => {
    const rows = [
      ['Name','Role','Date','Yesterday','Today','Blockers'],
      ...standups.map(s => [s.name,s.role,s.date,s.yesterday,s.today,s.blockers])
    ]
    const csv = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g,'""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `standups-${new Date().toISOString().slice(0,10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const visible = filterDate ? standups.filter(s => s.date === filterDate) : standups

  return (
    <div className="app">
      <header className="header">
         <h1>Daily Standup Tracker</h1>
         <div className="header-actions">
           <button onClick={exportCSV}>Export CSV</button>
           <button onClick={clearAll}>Clear All</button>
         </div>
      </header>

      <main className="main">
        <section className="left">
          <StandupForm onAdd={addStandup} onUpdate={updateStandup} editing={editing} onCancel={()=>setEditing(null)} />
        </section>

        <section className="right">
          <div className="controls">
            <label>
              Filter by date
              <input type="date" value={filterDate} onChange={e=>setFilterDate(e.target.value)} />
            </label>
            <button onClick={()=>setFilterDate('')}>Show All</button>
          </div>
          <StandupList items={visible} onEdit={editStandup} onDelete={removeStandup} />
        </section>
      </main>

      <footer className="footer">
        <small>Built with React + Vite • Local persistence (localStorage)</small>
      </footer>
    </div>
  )
}
