import { Anchor, Container, Group } from '@mantine/core'
import { GREEN } from '../theme'

export function BrandHeader() {
  return (
    <Container size="md" h="100%">
      <Group h="100%" justify="space-between">
        <Anchor href="https://www.silicondust.com/commercial/mdu/" target="_blank" underline="never">
          <img
            src="https://www.silicondust.com/wordpress/wp-content/uploads/2023/10/logo.png"
            alt="SiliconDust"
            style={{ height: 36, display: 'block' }}
          />
        </Anchor>
        <Anchor
          href="https://www.silicondust.com/commercial/mdu/"
          target="_blank"
          size="sm"
          c={GREEN}
          fw={600}
        >
          silicondust.com
        </Anchor>
      </Group>
    </Container>
  )
}
