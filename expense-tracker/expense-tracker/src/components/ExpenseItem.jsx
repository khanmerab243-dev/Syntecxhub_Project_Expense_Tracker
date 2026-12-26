import { memo } from 'react'
import { formatMoney } from '../utils'

function ExpenseItem({ item, onRemove }) {
  return (
    <li className="item">
      <div className="info">
        <strong>{item.title}</strong>
        <span>
          {item.category} · {item.date || 'No date'}
        </span>
      </div>
      <span className="amount">{formatMoney(item.amount)}</span>
      <button
        type="button"
        className="delete"
        onClick={() => onRemove(item.id)}
        aria-label={`Delete ${item.title}`}
      >
        Delete
      </button>
    </li>
  )
}

export default memo(ExpenseItem)
