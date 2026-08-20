/**
 * Posts a completed intake to Web3Forms, which emails it to the address the
 * access key is registered to (alexl@silicondust.com).
 *
 * There is no backend here on purpose. If the POST fails — offline, key not
 * configured, service down — the summary screen still shows the copy-and-send
 * block, so an answer is never lost to a network error.
 */

const ENDPOINT = 'https://api.web3forms.com/submit'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export type SendState = 'idle' | 'sending' | 'sent' | 'failed'

/** True when the build has no key, so the UI can skip straight to copy-and-send. */
export const submissionConfigured = Boolean(ACCESS_KEY)

export async function sendIntake({
  subject,
  summary,
  respondent
}: {
  subject: string
  summary: string
  /** Respondent name if the form collected one — shows as the email's sender label. */
  respondent?: string
}): Promise<boolean> {
  if (!ACCESS_KEY) return false

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject,
        from_name: respondent?.trim() || 'SiliconDust Intake',
        message: summary
      })
    })

    const result = (await response.json()) as { success?: boolean }
    return response.ok && result.success === true
  } catch {
    return false
  }
}
