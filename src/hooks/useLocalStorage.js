import { useState } from 'react'

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  const updateValue = (next) => {
    setValue((previous) => {
      const result = typeof next === 'function' ? next(previous) : next
      localStorage.setItem(key, JSON.stringify(result))
      return result
    })
  }

  return [value, updateValue]
}
