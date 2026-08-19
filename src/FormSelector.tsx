import { Box, Card, Group, Stack, Text, Title, UnstyledButton } from '@mantine/core'
import { IconArrowRight, IconBuildingSkyscraper, IconSparkles } from '@tabler/icons-react'
import type { ReactNode } from 'react'
import { IntakeLayout } from './components'
import { GREEN } from './theme'

interface FormOption {
  href: string
  icon: ReactNode
  title: string
  description: string
  meta: string
}

const FORMS: FormOption[] = [
  {
    href: '/leadgen.html',
    icon: <IconBuildingSkyscraper size={26} color="white" />,
    title: 'Lead-generation intake',
    description:
      'Build the ideal-customer profile for HDGrandSlam MDU — property types, unit ranges, markets, decision-maker titles, and the signals that mark a prospect as ready.',
    meta: 'For sales · about 5 minutes'
  },
  {
    href: '/marketing.html',
    icon: <IconSparkles size={26} color="white" />,
    title: 'AI automation discovery',
    description:
      'A handful of open questions about where the marketing week goes, what gets stuck, and which automations would be worth building first.',
    meta: 'For marketing · about 5 minutes'
  }
]

function FormChoice({ option }: { option: FormOption }) {
  return (
    <UnstyledButton component="a" href={option.href} display="block" w="100%">
      <Card radius="md" p="xl" shadow="sm" style={{ background: 'white', border: 'none' }}>
        <Group gap="md" align="flex-start" wrap="nowrap">
          <Box
            style={{
              background: GREEN,
              borderRadius: 10,
              width: 52,
              height: 52,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            {option.icon}
          </Box>
          <Box style={{ flex: 1 }}>
            <Group justify="space-between" align="center" wrap="nowrap" gap="sm">
              <Title order={3} fw={800} c="#0b0b0b" lh={1.2}>
                {option.title}
              </Title>
              <IconArrowRight size={20} color="#868e96" style={{ flexShrink: 0 }} />
            </Group>
            <Text size="sm" c="dimmed" mt={6}>
              {option.description}
            </Text>
            <Text size="xs" c="dimmed" mt="sm" tt="uppercase" fw={700}>
              {option.meta}
            </Text>
          </Box>
        </Group>
      </Card>
    </UnstyledButton>
  )
}

function FormSelector() {
  return (
    <IntakeLayout
      badge="INTAKE"
      title="Pick your form"
      subtitle="Two short questionnaires. Answers save as you type, and nothing is submitted anywhere — you finish with a summary to send over."
    >
      <Stack gap="lg">
        {FORMS.map((option) => (
          <FormChoice key={option.href} option={option} />
        ))}
      </Stack>
    </IntakeLayout>
  )
}

export default FormSelector
