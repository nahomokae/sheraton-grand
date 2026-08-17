import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const Ctx = createContext(null)

export function BookingProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [prefill, setPrefill] = useState(null)

  const openBooking = useCallback(p => { setPrefill(p || null); setOpen(true) }, [])
  const closeBooking = useCallback(() => setOpen(false), [])

  const value = useMemo(() => ({ open, prefill, openBooking, closeBooking }), [open, prefill, openBooking, closeBooking])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useBooking = () => useContext(Ctx)