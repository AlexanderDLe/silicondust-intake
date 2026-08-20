import { useCallback, useState } from 'react'
import { sendIntake, submissionConfigured, type SendState } from './submit'

/**
 * Drives the submit path shared by both forms: flip to the summary screen
 * immediately, then send in the background and report how it went.
 *
 * The summary shows before the send resolves on purpose — the respondent is
 * done either way, and a slow network shouldn't leave them staring at a form
 * they already filled out.
 */
export function useIntakeSubmit<T>({
  subject,
  format,
  respondent
}: {
  subject: string
  format: (values: T) => string
  /** Pulls the respondent's name out of the values, when the form asks for one. */
  respondent?: (values: T) => string
}) {
  const [submitted, setSubmitted] = useState<T | null>(null)
  const [sendState, setSendState] = useState<SendState>('idle')

  const send = useCallback(
    async (values: T) => {
      if (!submissionConfigured) {
        setSendState('failed')
        return
      }
      setSendState('sending')
      const ok = await sendIntake({
        subject,
        summary: format(values),
        respondent: respondent?.(values)
      })
      setSendState(ok ? 'sent' : 'failed')
    },
    [subject, format, respondent]
  )

  const submit = useCallback(
    (values: T) => {
      setSubmitted(values)
      void send(values)
    },
    [send]
  )

  const retry = useCallback(() => {
    if (submitted) void send(submitted)
  }, [send, submitted])

  const reset = useCallback(() => {
    setSubmitted(null)
    setSendState('idle')
  }, [])

  return { submitted, sendState, submit, retry, reset }
}
