import { useEffect, useState } from 'react'
import { Alert, Button, Card, Code, Group, Loader, Text } from '@mantine/core'
import { IconAlertTriangle, IconCheck } from '@tabler/icons-react'
import { IntakeShell } from './IntakeLayout'
import { copyText } from '../lib/clipboard'
import type { SendState } from '../lib/submit'

/**
 * Post-submit screen. On success it just confirms — the respondent is done and
 * has nothing else to do. The copyable block appears only when the send failed,
 * where it is the difference between a retry and a lost intake.
 */
export function IntakeSummary({
  summary,
  heading,
  sendState,
  onRetry,
  onReset
}: {
  summary: string
  heading: string
  sendState: SendState
  onRetry: () => void
  onReset: () => void
}) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')

  // The form is long; without this the summary opens at whatever scroll offset
  // the submit button happened to be at, hiding the confirmation entirely.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleCopy = async () => {
    const ok = await copyText(summary)
    setCopyState(ok ? 'copied' : 'failed')
    setTimeout(() => setCopyState('idle'), 3000)
  }

  return (
    <IntakeShell>
      {sendState === 'sending' && (
        <Alert icon={<Loader size={18} />} color="dark" variant="light" radius="md" title="Sending…" mb="lg">
          Just a moment.
        </Alert>
      )}

      {sendState === 'sent' && (
        <Alert
          icon={<IconCheck size={20} />}
          color="grandslam"
          variant="light"
          radius="md"
          title="Intake received!"
          mb="lg"
        >
          Thanks — that's everything we need. We'll be in touch shortly.
        </Alert>
      )}

      {sendState === 'failed' && (
        <>
          <Alert
            icon={<IconAlertTriangle size={20} />}
            color="brick"
            variant="light"
            radius="md"
            title="That didn't go through"
            mb="lg"
          >
            <Text size="sm">
              Your answers are safe — nothing was lost. Try again, or copy them below and send them over
              yourself.
            </Text>
            <Button size="xs" color="brick" variant="light" mt="sm" onClick={onRetry}>
              Try again
            </Button>
          </Alert>

          {copyState === 'failed' && (
            <Alert icon={<IconAlertTriangle size={18} />} color="brick" variant="light" radius="md" mb="lg">
              Your browser blocked the copy. Select the text below and copy it manually.
            </Alert>
          )}

          <Card radius="md" shadow="sm" p="lg" style={{ background: 'white' }}>
            <Group justify="space-between" mb="sm">
              <Text fw={700}>{heading}</Text>
              <Button
                size="xs"
                color={copyState === 'copied' ? 'grandslam' : 'dark'}
                variant="light"
                leftSection={<IconCheck size={14} />}
                onClick={handleCopy}
              >
                {copyState === 'copied' ? 'Copied!' : 'Copy all'}
              </Button>
            </Group>
            <Code block style={{ whiteSpace: 'pre-wrap', fontSize: 13, lineHeight: 1.7 }}>
              {summary}
            </Code>
          </Card>
        </>
      )}

      <Group justify="center" mt="lg">
        <Button variant="subtle" color="dark" onClick={onReset}>
          Start over
        </Button>
      </Group>
    </IntakeShell>
  )
}
