import { useState } from 'react'
import {
  AppShell,
  Badge,
  Box,
  Button,
  Card,
  Code,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
  NumberInput,
  MultiSelect,
  Select,
  Checkbox,
  Alert,
  Anchor,
  SimpleGrid,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import {
  IconBuildingSkyscraper,
  IconMapPin,
  IconUsers,
  IconTrendingUp,
  IconTarget,
  IconCheck,
  IconAntennaBars5,
  IconSettings,
  IconDeviceTv,
} from '@tabler/icons-react'

const PROPERTY_TYPES = [
  'Market-rate apartments',
  'Luxury / Class A apartments',
  'Student housing',
  'Senior living (55+ / independent)',
  'Assisted living',
  'Affordable / workforce housing',
  'Condominiums / HOAs',
  'Hotels (limited service)',
  'Hotels (full service / resort)',
  'Extended-stay hotels',
  'RV parks & campgrounds',
  'Military / government housing',
]

const TARGET_TITLES = [
  'Owner / Principal',
  'President / CEO',
  'Asset Manager',
  'Portfolio Manager',
  'Regional Property Manager',
  'Property Manager / GM',
  'VP Operations',
  'Director of Development',
  'Director of Acquisitions',
  'VP / Director of IT',
  'Director of Amenities',
  'Facilities Director',
]

const OWNERSHIP_TYPES = [
  'REIT (public)',
  'REIT (private)',
  'Private equity real estate',
  'Family office',
  'Independent owner-operator',
  'Third-party property manager',
  'Developer / builder',
  'Hotel management company',
]

const PAIN_POINTS = [
  'Rising bulk cable / DirecTV contract costs',
  'Resident complaints about TV quality',
  'Aging coax / satellite infrastructure',
  'Cord-cutting residents demanding streaming',
  'Missing local / sports channels',
  'Amenity competitiveness vs. comps',
  'Guest satisfaction scores (hospitality)',
  'Bandwidth / network constraints',
]

const BUYING_TRIGGERS = [
  'Bulk TV contract up for renewal',
  'New construction / ground-up development',
  'Major renovation / capex cycle',
  'Recent property acquisition',
  'New property management takeover',
  'Brand conversion (hospitality)',
  'New GM / Asset Manager hire',
]

const OUTREACH_CHANNELS = ['Cold email', 'LinkedIn', 'Phone', 'Direct mail', 'Referral / warm intro']

interface FormValues {
  contactName: string
  contactTitle: string
  contactEmail: string
  contactPhone: string
  pitch: string
  avgDealSize: string
  propertyTypes: string[]
  minUnits: number | ''
  maxUnits: number | ''
  propertyClass: string[]
  primaryMarket: string
  searchRadiusMiles: number | ''
  expansionStates: string
  excludedMarkets: string
  targetTitles: string[]
  ownershipTypes: string[]
  minPortfolioProperties: number | ''
  minPortfolioUnits: number | ''
  competitorsDisplaced: string
  painPoints: string[]
  buyingTriggers: string[]
  leadsPerMonth: number | ''
  qualityBar: string
  outreachChannels: string[]
  excludeCompanies: string
  additionalNotes: string
}

const GREEN = '#84C23F'
const DARK_BG = '#0b0b0b'


function App() {
  const [submitted, setSubmitted] = useState<FormValues | null>(null)
  const [copied, setCopied] = useState(false)

  const form = useForm<FormValues>({
    initialValues: {
      contactName: '',
      contactTitle: '',
      contactEmail: '',
      contactPhone: '',
      pitch: '',
      avgDealSize: '',
      propertyTypes: [],
      minUnits: 50,
      maxUnits: '',
      propertyClass: [],
      primaryMarket: 'Phoenix, AZ',
      searchRadiusMiles: 50,
      expansionStates: 'AZ',
      excludedMarkets: '',
      targetTitles: [],
      ownershipTypes: [],
      minPortfolioProperties: '',
      minPortfolioUnits: '',
      competitorsDisplaced: '',
      painPoints: [],
      buyingTriggers: [],
      leadsPerMonth: 40,
      qualityBar: '',
      outreachChannels: [],
      excludeCompanies: '',
      additionalNotes: '',
    },
    validate: {
      contactName: (v) => (v.trim().length < 2 ? 'Name required' : null),
      contactEmail: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Valid email required'),
      propertyTypes: (v) => (v.length === 0 ? 'Pick at least one property type' : null),
      primaryMarket: (v) => (v.trim().length < 2 ? 'Primary market required' : null),
      targetTitles: (v) => (v.length === 0 ? 'Pick at least one title' : null),
    },
  })

  if (submitted) {
    const summary = formatSummary(submitted)
    return (
      <AppShell header={{ height: 72 }}>
        <AppShell.Header style={{ background: DARK_BG, borderBottom: 'none' }}>
          <BrandHeader />
        </AppShell.Header>
        <AppShell.Main>
          <Container size="md" py="xl">
            <Alert icon={<IconCheck size={20} />} color="grandslam" variant="light" radius="md" title={`Thanks, ${submitted.contactName}!`} mb="lg">
              Copy the text below and send it to <strong>alexl@silicondust.com</strong> — email, Slack, text, whatever works.
            </Alert>
            <Card radius="md" shadow="sm" p="lg" style={{ background: 'white' }}>
              <Group justify="space-between" mb="sm">
                <Text fw={700}>Your ICP intake</Text>
                <Button
                  size="xs"
                  color={copied ? 'grandslam' : 'dark'}
                  variant="light"
                  leftSection={<IconCheck size={14} />}
                  onClick={() => {
                    navigator.clipboard.writeText(summary)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                  }}
                >
                  {copied ? 'Copied!' : 'Copy all'}
                </Button>
              </Group>
              <Code block style={{ whiteSpace: 'pre-wrap', fontSize: 13, lineHeight: 1.7 }}>
                {summary}
              </Code>
            </Card>
            <Group justify="center" mt="lg">
              <Button variant="subtle" color="dark" onClick={() => { setSubmitted(null); setCopied(false) }}>
                Start over
              </Button>
            </Group>
          </Container>
        </AppShell.Main>
      </AppShell>
    )
  }

  return (
    <AppShell header={{ height: 72 }}>
      <AppShell.Header style={{ background: DARK_BG, borderBottom: 'none' }}>
        <BrandHeader />
      </AppShell.Header>

      <AppShell.Main p={0}>
        <Hero />

        <Box style={{ background: '#f6f7f8' }}>
          <Container size="md" py={48}>
            <form onSubmit={form.onSubmit((values) => setSubmitted(values))}>
              <Stack gap="xl">
                <SectionCard icon={<IconUsers size={24} color="white" />} title="Your contact" subtitle="Who should we report leads back to?">
                  <Group grow>
                    <TextInput label="Full name" placeholder="Jane Doe" required {...form.getInputProps('contactName')} />
                    <TextInput label="Title" placeholder="VP of Sales" {...form.getInputProps('contactTitle')} />
                  </Group>
                  <Group grow>
                    <TextInput label="Work email" placeholder="jane@silicondust.com" required {...form.getInputProps('contactEmail')} />
                    <TextInput label="Phone" placeholder="(602) 555-0100" {...form.getInputProps('contactPhone')} />
                  </Group>
                </SectionCard>

                <SectionCard icon={<IconDeviceTv size={24} color="white" />} title="Product pitch" subtitle="A tight summary we can reference in outreach.">
                  <Textarea
                    label="How would you describe HDGrandSlam to a property owner in one paragraph?"
                    minRows={3}
                    autosize
                    placeholder="Live local TV + 14 days of DVR for every apartment — one compact server, no receivers, no monthly fees. Delivered over the building's existing network."
                    {...form.getInputProps('pitch')}
                  />
                  <TextInput
                    label="Typical deal size"
                    placeholder="e.g. $25K upfront for a 250-unit building"
                    {...form.getInputProps('avgDealSize')}
                  />
                </SectionCard>

                <SectionCard icon={<IconBuildingSkyscraper size={24} color="white" />} title="Target properties" subtitle="Which MDU types fit HDGrandSlam best?">
                  <MultiSelect
                    label="Property verticals"
                    placeholder="Pick all that apply"
                    data={PROPERTY_TYPES}
                    searchable
                    required
                    {...form.getInputProps('propertyTypes')}
                  />
                  <Group grow>
                    <NumberInput label="Minimum units per property" placeholder="50" min={0} {...form.getInputProps('minUnits')} />
                    <NumberInput label="Maximum units (blank = no cap)" placeholder="1000" min={0} {...form.getInputProps('maxUnits')} />
                  </Group>
                  <MultiSelect
                    label="Property class / positioning"
                    placeholder="Optional"
                    data={['Class A', 'Class B', 'Class C', 'Luxury', 'Value / economy']}
                    {...form.getInputProps('propertyClass')}
                  />
                </SectionCard>

                <SectionCard icon={<IconMapPin size={24} color="white" />} title="Geography" subtitle="Defaulted to Phoenix metro — adjust as needed.">
                  <Group grow>
                    <TextInput label="Primary market" required {...form.getInputProps('primaryMarket')} />
                    <NumberInput label="Search radius (miles)" min={0} {...form.getInputProps('searchRadiusMiles')} />
                  </Group>
                  <Group grow>
                    <TextInput label="Expansion states / metros" placeholder="AZ, NV, NM, TX" {...form.getInputProps('expansionStates')} />
                    <TextInput label="Exclude" placeholder="Markets / regions to skip" {...form.getInputProps('excludedMarkets')} />
                  </Group>
                </SectionCard>

                <SectionCard icon={<IconTarget size={24} color="white" />} title="Who to contact" subtitle="Titles + owner profiles we should prospect into.">
                  <MultiSelect
                    label="Decision-maker titles"
                    placeholder="Pick all that apply"
                    data={TARGET_TITLES}
                    searchable
                    required
                    {...form.getInputProps('targetTitles')}
                  />
                  <MultiSelect
                    label="Ownership / operator types"
                    placeholder="Pick all that apply"
                    data={OWNERSHIP_TYPES}
                    searchable
                    {...form.getInputProps('ownershipTypes')}
                  />
                  <Group grow>
                    <NumberInput label="Min properties in portfolio" placeholder="3" min={0} {...form.getInputProps('minPortfolioProperties')} />
                    <NumberInput label="Min total units across portfolio" placeholder="500" min={0} {...form.getInputProps('minPortfolioUnits')} />
                  </Group>
                </SectionCard>

                <SectionCard icon={<IconTrendingUp size={24} color="white" />} title="Fit signals" subtitle="What tells us a prospect is ripe?">
                  <Textarea
                    label="Incumbents / competitors you typically displace"
                    placeholder="DirecTV MDU, Spectrum Community, Xfinity Communities, Hotwire, GigaMonster…"
                    autosize
                    minRows={2}
                    {...form.getInputProps('competitorsDisplaced')}
                  />
                  <MultiSelect
                    label="Pain points that resonate most"
                    placeholder="Pick all that apply"
                    data={PAIN_POINTS}
                    {...form.getInputProps('painPoints')}
                  />
                  <MultiSelect
                    label="Buying triggers to watch for"
                    placeholder="Pick all that apply"
                    data={BUYING_TRIGGERS}
                    {...form.getInputProps('buyingTriggers')}
                  />
                </SectionCard>

                <SectionCard icon={<IconSettings size={24} color="white" />} title="Lead-gen preferences" subtitle="Volume, channels, and exclusions.">
                  <Group grow>
                    <NumberInput label="Target qualified leads / month" placeholder="40" min={0} {...form.getInputProps('leadsPerMonth')} />
                    <Select
                      label="Quality bar"
                      placeholder="Select"
                      data={[
                        { value: 'wide', label: 'Wide net — volume over fit' },
                        { value: 'balanced', label: 'Balanced' },
                        { value: 'tight', label: 'Tight fit — tier-1 only' },
                      ]}
                      {...form.getInputProps('qualityBar')}
                    />
                  </Group>
                  <Checkbox.Group label="Outreach channels" {...form.getInputProps('outreachChannels')}>
                    <Group mt="xs" gap="md">
                      {OUTREACH_CHANNELS.map((c) => (
                        <Checkbox key={c} value={c} label={c} color="grandslam" />
                      ))}
                    </Group>
                  </Checkbox.Group>
                  <Textarea
                    label="Do-not-contact (existing customers, partners, active deals)"
                    autosize
                    minRows={2}
                    {...form.getInputProps('excludeCompanies')}
                  />
                  <Textarea
                    label="Anything else we should know?"
                    autosize
                    minRows={2}
                    {...form.getInputProps('additionalNotes')}
                  />
                </SectionCard>

                <Paper p="xl" radius="md" style={{ background: DARK_BG }}>
                  <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
                    <Box>
                      <Title order={3} c="white" tt="uppercase" fw={800}>Ready to fill the pipeline?</Title>
                      <Text c="gray.4" size="sm" mt={6}>
                        Hit submit and we'll start sourcing qualified MDU prospects in your markets.
                      </Text>
                    </Box>
                    <Group justify="flex-end" align="center">
                      <Button type="submit" size="lg" color="brick" radius="sm" fw={700}>
                        Submit ICP intake
                      </Button>
                    </Group>
                  </SimpleGrid>
                </Paper>
              </Stack>
            </form>
          </Container>
        </Box>
      </AppShell.Main>
    </AppShell>
  )
}

function BrandHeader() {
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
        <Anchor href="https://www.silicondust.com/commercial/mdu/" target="_blank" size="sm" c={GREEN} fw={600}>
          silicondust.com
        </Anchor>
      </Group>
    </Container>
  )
}

function Hero() {
  return (
    <Box
      style={{
        background: `linear-gradient(180deg, ${DARK_BG} 0%, #1a1a1a 100%)`,
        borderBottom: `4px solid ${GREEN}`,
        position: 'relative',
        overflow: 'hidden',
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
          pointerEvents: 'none',
        }}
      />
      <Container size="md" style={{ position: 'relative' }}>
        <img
          src="https://www.silicondust.com/wordpress/wp-content/uploads/2025/07/mdutv-light-resized.png"
          alt="HDGrandSlam MDU TV"
          style={{ height: 72, display: 'block', marginBottom: 24 }}
        />
        <Group gap="xs" mb="md">
          <Badge variant="outline" color="gray.4" size="lg" style={{ color: 'white', borderColor: '#444' }}>
            PHOENIX-FIRST
          </Badge>
        </Group>
        <Title order={1} c="white" fw={800} size={48} lh={1.1} style={{ letterSpacing: -0.5 }}>
          Lead-Generation Intake
        </Title>
        <Text c="gray.3" size="lg" mt="md" maw={680}>
          Help us build your ideal-customer profile so we can source qualified MDU prospects — apartments, hotels, senior living, and more — in Phoenix and adjacent markets.
        </Text>
      </Container>
    </Box>
  )
}

function SectionCard({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <Card
      radius="md"
      p="xl"
      shadow="sm"
      style={{ background: 'white', border: 'none' }}
    >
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

function formatSummary(v: FormValues): string {
  const line = (label: string, val: string | number | string[]) => {
    const str = Array.isArray(val) ? (val.length ? val.join(', ') : '—') : val || '—'
    return `${label}: ${str}`
  }
  return [
    '=== HDGrandSlam MDU — Lead Gen ICP Intake ===',
    '',
    '-- Contact --',
    line('Name', v.contactName),
    line('Title', v.contactTitle),
    line('Email', v.contactEmail),
    line('Phone', v.contactPhone),
    '',
    '-- Product --',
    line('Pitch', v.pitch),
    line('Avg deal size', v.avgDealSize),
    '',
    '-- Target Properties --',
    line('Verticals', v.propertyTypes),
    line('Unit range', `${v.minUnits || '?'} – ${v.maxUnits || 'no cap'}`),
    line('Property class', v.propertyClass),
    '',
    '-- Geography --',
    line('Primary market', v.primaryMarket),
    line('Radius (mi)', String(v.searchRadiusMiles)),
    line('Expansion states', v.expansionStates),
    line('Exclude', v.excludedMarkets),
    '',
    '-- Who to Contact --',
    line('Titles', v.targetTitles),
    line('Ownership types', v.ownershipTypes),
    line('Min portfolio properties', String(v.minPortfolioProperties)),
    line('Min portfolio units', String(v.minPortfolioUnits)),
    '',
    '-- Fit Signals --',
    line('Competitors displaced', v.competitorsDisplaced),
    line('Pain points', v.painPoints),
    line('Buying triggers', v.buyingTriggers),
    '',
    '-- Lead Gen Prefs --',
    line('Leads / month', String(v.leadsPerMonth)),
    line('Quality bar', v.qualityBar),
    line('Channels', v.outreachChannels),
    line('Do-not-contact', v.excludeCompanies),
    '',
    '-- Notes --',
    line('Additional notes', v.additionalNotes),
  ].join('\n')
}

export default App
