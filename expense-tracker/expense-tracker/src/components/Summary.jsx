import { formatMoney } from '../utils'

export default function Summary({ total, count, top }) {
  return (
    <section className="summary">
      <div className="card">
        <span>Total spent</span>
        <strong>{formatMoney(total)}</strong>
      </div>
      <div className="card">
        <span>Transactions</span>
        <strong>{count}</strong>
      </div>
      <div className="card">
        <span>Top category</span>
        <strong>{top}</strong>
      </div>
    </section>
  )
}
