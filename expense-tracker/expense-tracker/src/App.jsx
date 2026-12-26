import { useMemo, useState } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'
import useExpenses from './hooks/useExpenses'
import { CATEGORIES } from './utils'

export default function App() {
  const { items, loading, error, add, remove } = useExpenses()
  const [filter, setFilter] = useState('All')

  const visible = useMemo(() => {
    const list = filter === 'All' ? items : items.filter((i) => i.category === filter)
    return [...list].sort((a, b) => b.date.localeCompare(a.date))
  }, [items, filter])

  const stats = useMemo(() => {
    const totals = {}
    let total = 0

    for (const { category, amount } of visible) {
      totals[category] = (totals[category] || 0) + amount
      total += amount
    }

    const top = Object.entries(totals).sort((a, b) => b[1] - a[1])[0]
    return { total, count: visible.length, top: top ? top[0] : 'None' }
  }, [visible])

  return (
    <main className="app">
      <h1>Expense Tracker</h1>
      <Summary {...stats} />
      <div className="layout">
        <ExpenseForm onAdd={add} disabled={loading || !!error} />
        <section className="card">
          <div className="toolbar">
            <h2>Expenses</h2>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filter by category"
            >
              <option>All</option>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          {loading && <p className="empty">Loading...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && <ExpenseList items={visible} onRemove={remove} />}
        </section>
      </div>
    </main>
  )
}
