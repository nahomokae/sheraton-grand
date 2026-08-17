import { useUI } from '../context/UIContext.jsx'

export default function Toast() {
  const { toast } = useUI()
  if (!toast) return null
  return <div className="toast" key={toast.id} role="status">{toast.msg}</div>
}