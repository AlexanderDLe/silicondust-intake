import { Box, Card, Group, Stack, Text, Title } from '@mantine/core'
import type { ReactNode } from 'react'
import { GREEN } from '../theme'

export function SectionCard({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: ReactNode
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <Card radius="md" p="xl" shadow="sm" style={{ background: 'white', border: 'none' }}>
      <Group gap="md" mb="lg" align="flex-start">
        <Box
          style={{
            background: GREEN,
            borderRadius: 10,
            width: 52,
            height: 52,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
        <Box>
          <Title order={3} fw={800} c="#0b0b0b" lh={1.2}>
            {title}
          </Title>
          {subtitle && (
            <Text size="sm" c="dimmed" mt={4}>
              {subtitle}
            </Text>
          )}
        </Box>
      </Group>
      <Stack gap="md">{children}</Stack>
    </Card>
  )
}
