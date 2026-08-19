import { useEffect, useRef } from 'react'

/**
 * Persists form values to localStorage on every change and restores them on
 * mount, so a closed tab or a stray refresh does not lose a half-filled form.
 * Returns a function that clears the saved draft.
 */
export function useFormDraft<T extends object>(
  storageKey: string,
  values: T,
  setValues: (next: Partial<T>) => void,
) {
  const restored = useRef(false)

  useEffect(() => {
    if (restored.current) return
    restored.current = true
    try {
      const raw = window.localStorage.getItem(storageKey)
      if (raw) setValues(JSON.parse(raw) as Partial<T>)
    } catch {
      // Corrupt or unavailable storage — start from the initial values.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey])

  useEffect(() => {
    if (!restored.current) return
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(values))
    } catch {
      // Private mode / quota exceeded — autosave is best-effort.
    }
  }, [storageKey, values])

  return () => {
    try {
      window.localStorage.removeItem(storageKey)
    } catch {
      // Nothing to clear.
    }
  }
}
