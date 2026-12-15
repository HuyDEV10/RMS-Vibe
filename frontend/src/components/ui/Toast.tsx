import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { IconButton } from './Button'
import { ToastContext, type ToastItem, type ToastTone } from './useToast'

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())

  const clearTimer = useCallback((id: string) => {
    const timer = timers.current.get(id)
    if (timer !== undefined) {
      clearTimeout(timer)
      timers.current.delete(id)
    }
  }, [])

  useEffect(() => {
    const activeTimers = timers.current
    return () => {
      activeTimers.forEach(timer => clearTimeout(timer))
      activeTimers.clear()
    }
  }, [])

  const dismiss = useCallback((id: string) => {
    clearTimer(id)
    setToasts(current => current.filter(item => item.id !== id))
  }, [clearTimer])

  const push = useCallback((message: string, tone: ToastTone = 'info') => {
    const id = crypto.randomUUID()
    setToasts(current => {
      const retained = current.slice(-3)
      for (const evicted of current.slice(0, current.length - retained.length)) {
        clearTimer(evicted.id)
      }
      return [...retained, { id, message, tone }]
    })
    const timer = setTimeout(() => dismiss(id), 4500)
    timers.current.set(id, timer)
  }, [clearTimer, dismiss])

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      {toasts.length > 0 && (
        <div className="ui-toast-stack" aria-live="polite" aria-label="Thông báo hệ thống">
          {toasts.map(item => (
            <div key={item.id} className="ui-toast" data-tone={item.tone} role="status">
              <span>{item.message}</span>
              <IconButton icon="x" label="Đóng thông báo" size="sm" onClick={() => dismiss(item.id)} />
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  )
}
