import { memo } from 'react'
import ExpenseItem from './ExpenseItem'

function ExpenseList({ items, onRemove }) {
  if (!items.length) return <p className="empty">No expenses to show.</p>

  return (
    <ul className="list">
      {items.map((item) => (
        <ExpenseItem key={item.id} item={item} onRemove={onRemove} />
      ))}
    </ul>
  )
}

export default memo(ExpenseList)
