import { useCallback, useEffect, useState } from 'react'

const KEY = 'expenses'

function readSaved() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(list) ? list : null
  } catch {
    return null
  }
}

export default function useExpenses() {
  const [saved] = useState(readSaved)
  const [items, setItems] = useState(saved ?? [])
  const [loading, setLoading] = useState(!saved)
  const [error, setError] = useState('')

  useEffect(() => {
    if (saved) return

    const controller = new AbortController()

    async function load() {
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}expenses.json`, {
          signal: controller.signal,
        })
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        setItems(await res.json())
        setLoading(false)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError('Could not load expenses.')
        setLoading(false)
      }
    }

    load()
    return () => controller.abort()
  }, [saved])

  useEffect(() => {
    if (loading || error) return
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      console.warn('Unable to save expenses')
    }
  }, [items, loading, error])

  const add = useCallback((expense) => {
    setItems((list) => [{ ...expense, id: `${Date.now()}-${Math.random()}` }, ...list])
  }, [])

  const remove = useCallback((id) => {
    setItems((list) => list.filter((item) => item.id !== id))
  }, [])

  return { items, loading, error, add, remove }
}
