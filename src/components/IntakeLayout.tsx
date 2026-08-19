import { AppShell, Box, Container } from '@mantine/core'
import type { ReactNode } from 'react'
import { BrandHeader } from './BrandHeader'
import { Hero } from './Hero'
import type { HeroImage } from './Hero'
import { DARK_BG } from '../theme'

/** Page chrome shared by every intake form: brand header + hero + form body. */
export function IntakeLayout({
  badge,
  title,
  subtitle,
  image,
  children
}: {
  badge: string
  title: string
  subtitle: string
  image?: HeroImage
  children: ReactNode
}) {
  return (
    <AppShell header={{ height: 72 }}>
      <AppShell.Header style={{ background: DARK_BG, borderBottom: 'none' }}>
        <BrandHeader />
      </AppShell.Header>
      <AppShell.Main p={0}>
        <Hero badge={badge} title={title} subtitle={subtitle} image={image} />
        <Box style={{ background: '#f6f7f8' }}>
          <Container size="md" py={48}>
            {children}
          </Container>
        </Box>
      </AppShell.Main>
    </AppShell>
  )
}

/** Same chrome without the hero — used for the post-submit summary screen. */
export function IntakeShell({ children }: { children: ReactNode }) {
  return (
    <AppShell header={{ height: 72 }}>
      <AppShell.Header style={{ background: DARK_BG, borderBottom: 'none' }}>
        <BrandHeader />
      </AppShell.Header>
      <AppShell.Main>
        <Container size="md" py="xl">
          {children}
        </Container>
      </AppShell.Main>
    </AppShell>
  )
}
