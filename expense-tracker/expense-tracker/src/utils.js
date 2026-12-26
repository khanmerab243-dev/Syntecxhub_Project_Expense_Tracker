export const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Fun', 'Other']

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export const formatMoney = (value) => money.format(value)

export function today() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}
