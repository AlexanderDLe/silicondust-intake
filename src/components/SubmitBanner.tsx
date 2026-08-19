import { Box, Button, Group, Paper, SimpleGrid, Text, Title } from '@mantine/core'
import { DARK_BG } from '../theme'

export function SubmitBanner({
  title,
  subtitle,
  buttonLabel,
}: {
  title: string
  subtitle: string
  buttonLabel: string
}) {
  return (
    <Paper p="xl" radius="md" style={{ background: DARK_BG }}>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
        <Box>
          <Title order={3} c="white" tt="uppercase" fw={800}>
            {title}
          </Title>
          <Text c="gray.4" size="sm" mt={6}>
            {subtitle}
          </Text>
        </Box>
        <Group justify="flex-end" align="center">
          <Button type="submit" size="lg" color="brick" radius="sm" fw={700}>
            {buttonLabel}
          </Button>
        </Group>
      </SimpleGrid>
    </Paper>
  )
}
