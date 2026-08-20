import { useEffect, useRef } from 'react'

type Shape = 'array' | 'scalar' | 'other'

function shapeOf(value: unknown): Shape {
  if (Array.isArray(value)) return 'array'
  if (value === null || value === undefined) return 'other'
  const t = typeof value
  if (t === 'string' || t === 'number' || t === 'boolean') return 'scalar'
  return 'other'
}

/**
 * Whether a saved value can safely be dropped into the field it was saved from.
 *
 * Scalars are interchangeable because NumberInput fields are typed `number | ''`
 * — a cleared one legitimately saves a string where the initial value is a
 * number. Arrays must stay arrays, and must hold primitives: every array field
 * here is a list of option labels, so an array of objects is stale data from an
 * older version of the form, not a value.
 */
function isCompatible(initial: unknown, saved: unknown): boolean {
  const shape = shapeOf(initial)
  if (shape !== shapeOf(saved)) return false
  if (shape === 'other') return false
  if (shape === 'array') return (saved as unknown[]).every((item) => shapeOf(item) === 'scalar')
  return true
}

/**
 * Persists form values to localStorage on every change and restores them on
 * mount, so a closed tab or a stray refresh does not lose a half-filled form.
 * Returns a function that clears the saved draft.
 *
 * Restore is filtered against the form's current values rather than trusted
 * wholesale. These forms get reworked between engagements, and a draft saved
 * against an older set of fields would otherwise be poured into the new ones —
 * which is how a field that used to hold a list of objects and now holds text
 * ends up rendering "[object Object]" at someone. Fields that no longer match
 * are dropped and the respondent gets the initial value; everything still
 * recognizable is restored as normal.
 */
export function useFormDraft<T extends object>(
  storageKey: string,
  values: T,
  setValues: (next: Partial<T>) => void,
) {
  const restored = useRef(false)
  // Captured before the first save effect can overwrite it, so the filter always
  // compares against the form's real initial shape.
  const initialValues = useRef(values)

  useEffect(() => {
    if (restored.current) return
    restored.current = true
    try {
      const raw = window.localStorage.getItem(storageKey)
      if (!raw) return

      const saved: unknown = JSON.parse(raw)
      if (typeof saved !== 'object' || saved === null || Array.isArray(saved)) return

      const initial = initialValues.current as Record<string, unknown>
      const usable: Record<string, unknown> = {}
      for (const [key, value] of Object.entries(saved)) {
        if (key in initial && isCompatible(initial[key], value)) usable[key] = value
      }

      if (Object.keys(usable).length > 0) setValues(usable as Partial<T>)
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
