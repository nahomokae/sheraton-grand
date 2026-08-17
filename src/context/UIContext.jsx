import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export const CURRENCIES = { USD: 1, EUR: 0.92, GBP: 0.79, AED: 3.67, SGD: 1.35 }

const Ctx = createContext(null)

export function UIProvider({ children }) {
  const [currency, setCurrency] = useState('USD')
  const [toast, setToast] = useState(null)

  const money = useCallback(n =>
    new Intl.NumberFormat('en', { style: 'currency', currency, maximumFractionDigits: 0 })
      .format(Math.round(n * CURRENCIES[currency])),
  [currency])

  const notify = useCallback(msg => {
    const id = Date.now()
    setToast({ msg, id })
    setTimeout(() => setToast(t => (t && t.id === id ? null : t)), 3400)
  }, [])

  const value = useMemo(() => ({ currency, setCurrency, money, toast, notify }), [currency, money, toast, notify])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useUI = () => useContext(Ctx)