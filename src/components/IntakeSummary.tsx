import { useEffect, useState } from 'react'
import { Alert, Button, Card, Code, Group, Text } from '@mantine/core'
import { IconAlertTriangle, IconCheck } from '@tabler/icons-react'
import { IntakeShell } from './IntakeLayout'
import { copyText } from '../lib/clipboard'

/**
 * Post-submit screen: shows the formatted intake as copyable plain text.
 * The copy button reports real success or failure rather than always claiming it worked.
 */
export function IntakeSummary({
  summary,
  heading,
  sendTo,
  onReset
}: {
  summary: string
  heading: string
  sendTo: string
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
      <Alert
        icon={<IconCheck size={20} />}
        color="grandslam"
        variant="light"
        radius="md"
        title="Intake complete!"
        mb="lg"
      >
        Copy the text below and send it to <strong>{sendTo}</strong> &mdash; email, Slack, text, whatever works.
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

      <Group justify="center" mt="lg">
        <Button variant="subtle" color="dark" onClick={onReset}>
          Start over
        </Button>
      </Group>
    </IntakeShell>
  )
}
