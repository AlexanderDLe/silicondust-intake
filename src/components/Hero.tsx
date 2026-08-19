import { Badge, Box, Container, Group, Text, Title } from '@mantine/core'
import { DARK_BG, GREEN } from '../theme'

export interface HeroImage {
  src: string
  alt: string
}

export function Hero({
  badge,
  title,
  subtitle,
  image
}: {
  badge: string
  title: string
  subtitle: string
  /** Optional product lockup above the badge. Omit on product-neutral pages. */
  image?: HeroImage
}) {
  return (
    <Box
      style={{
        background: `linear-gradient(180deg, ${DARK_BG} 0%, #1a1a1a 100%)`,
        borderBottom: `4px solid ${GREEN}`,
        position: 'relative',
        overflow: 'hidden'
      }}
      pt={96}
      pb={64}
    >
      <Box
        style={{
          position: 'absolute',
          top: '-40%',
          right: '-10%',
          width: 500,
          height: 500,
          background: `radial-gradient(circle, ${GREEN}22 0%, transparent 70%)`,
          pointerEvents: 'none'
        }}
      />
      <Container size="md" style={{ position: 'relative' }}>
        {image && (
          <img
            src={image.src}
            alt={image.alt}
            width={240}
            height={72}
            style={{ height: 72, width: 'auto', display: 'block', marginBottom: 24 }}
          />
        )}
        <Group gap="xs" mb="md">
          <Badge variant="outline" color="gray.4" size="lg" style={{ color: 'white', borderColor: '#444' }}>
            {badge}
          </Badge>
        </Group>
        <Title order={1} c="white" fw={800} size={48} lh={1.1} style={{ letterSpacing: -0.5 }}>
          {title}
        </Title>
        <Text c="gray.3" size="lg" mt="md" maw={680}>
          {subtitle}
        </Text>
      </Container>
    </Box>
  )
}
