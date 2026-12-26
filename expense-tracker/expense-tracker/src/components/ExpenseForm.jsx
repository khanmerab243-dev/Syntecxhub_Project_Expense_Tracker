import { memo, useRef, useState } from 'react'
import { CATEGORIES, today } from '../utils'

const blank = () => ({ title: '', amount: '', category: CATEGORIES[0], date: today() })

function ExpenseForm({ onAdd, disabled }) {
  const [form, setForm] = useState(blank)
  const [error, setError] = useState('')
  const titleRef = useRef(null)
  const amountRef = useRef(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    const title = form.title.trim()
    const amount = Number(form.amount)

    if (!title) {
      setError('Enter a title.')
      titleRef.current.focus()
      return
    }
    if (!(amount > 0)) {
      setError('Enter an amount above zero.')
      amountRef.current.focus()
      return
    }

    onAdd({ ...form, title, amount })
    setForm(blank())
    titleRef.current.focus()
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <label>
        Title
        <input ref={titleRef} name="title" value={form.title} onChange={handleChange} autoFocus />
      </label>
      <label>
        Amount
        <input
          ref={amountRef}
          name="amount"
          type="number"
          min="0.01"
          step="0.01"
          inputMode="decimal"
          value={form.amount}
          onChange={handleChange}
        />
      </label>
      <label>
        Category
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Date
        <input name="date" type="date" value={form.date} onChange={handleChange} required />
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={disabled}>
        Add expense
      </button>
    </form>
  )
}

export default memo(ExpenseForm)
