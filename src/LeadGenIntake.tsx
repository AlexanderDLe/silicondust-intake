import { Checkbox, Group, MultiSelect, NumberInput, Select, Stack, Text, Textarea, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import {
  IconBuildingSkyscraper,
  IconMapPin,
  IconTrendingUp,
  IconTarget,
  IconSettings,
  IconDeviceTv
} from '@tabler/icons-react'
import { IntakeLayout, IntakeSummary, SectionCard, SubmitBanner } from './components'
import { document, line, section } from './lib/summary'
import { useFormDraft } from './lib/useFormDraft'
import { useIntakeSubmit } from './lib/useIntakeSubmit'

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
  'Military / government housing'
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
  'Facilities Director'
]

const OWNERSHIP_TYPES = [
  'REIT (public)',
  'REIT (private)',
  'Private equity real estate',
  'Family office',
  'Independent owner-operator',
  'Third-party property manager',
  'Developer / builder',
  'Hotel management company'
]

const PAIN_POINTS = [
  'Rising bulk cable / DirecTV contract costs',
  'Resident complaints about TV quality',
  'Aging coax / satellite infrastructure',
  'Cord-cutting residents demanding streaming',
  'Missing local / sports channels',
  'Amenity competitiveness vs. comps',
  'Guest satisfaction scores (hospitality)',
  'Bandwidth / network constraints'
]

const BUYING_TRIGGERS = [
  'Bulk TV contract up for renewal',
  'New construction / ground-up development',
  'Major renovation / capex cycle',
  'Recent property acquisition',
  'New property management takeover',
  'Brand conversion (hospitality)',
  'New GM / Asset Manager hire'
]

const OUTREACH_CHANNELS = ['Cold email', 'LinkedIn', 'Phone', 'Direct mail', 'Referral / warm intro']

interface FormValues {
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
  lookalikeCustomers: string
  competitorsDisplaced: string
  painPoints: string[]
  buyingTriggers: string[]
  leadsPerMonth: number | ''
  qualityBar: string
  outreachChannels: string[]
  excludeCompanies: string
  additionalNotes: string
}

function LeadGenIntake() {
  const { submitted, sendState, submit, retry, reset } = useIntakeSubmit<FormValues>({
    subject: 'SiliconDust — Lead-Generation ICP intake',
    format: formatSummary
  })

  const form = useForm<FormValues>({
    initialValues: {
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
      lookalikeCustomers: '',
      competitorsDisplaced: '',
      painPoints: [],
      buyingTriggers: [],
      leadsPerMonth: 40,
      qualityBar: '',
      outreachChannels: [],
      excludeCompanies: '',
      additionalNotes: ''
    },
    validate: {
      propertyTypes: (v) => (v.length === 0 ? 'Pick at least one property type' : null),
      primaryMarket: (v) => (v.trim().length < 2 ? 'Primary market required' : null),
      targetTitles: (v) => (v.length === 0 ? 'Pick at least one title' : null)
    }
  })

  const clearDraft = useFormDraft('silicondust-leadgen-intake', form.values, form.setValues)

  if (submitted) {
    const summary = formatSummary(submitted)
    return (
      <IntakeSummary
        summary={summary}
        heading="Your ICP intake"
        sendState={sendState}
        onRetry={retry}
        onReset={() => {
          reset()
          clearDraft()
        }}
      />
    )
  }

  return (
    <IntakeLayout
      badge="PHOENIX-FIRST"
      title="Lead-Generation Intake"
      subtitle="Help us build your ideal-customer profile so we can source qualified MDU prospects — apartments, hotels, senior living, and more — in Phoenix and adjacent markets."
      image={{
        src: 'https://www.silicondust.com/wordpress/wp-content/uploads/2025/07/mdutv-light-resized.png',
        alt: 'HDGrandSlam MDU TV'
      }}
    >
      <form onSubmit={form.onSubmit(submit)}>
        <Stack gap="xl">
          <SectionCard
            icon={<IconDeviceTv size={24} color="white" />}
            title="Product pitch"
            subtitle="A tight summary we can reference in outreach."
          >
            <Text size="xs" c="dimmed">
              Your answers save automatically in this browser as you type.
            </Text>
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

          <SectionCard
            icon={<IconBuildingSkyscraper size={24} color="white" />}
            title="Target properties"
            subtitle="Which MDU types fit HDGrandSlam best?"
          >
            <MultiSelect
              label="Property verticals"
              placeholder="Pick all that apply"
              data={PROPERTY_TYPES}
              searchable
              required
              {...form.getInputProps('propertyTypes')}
            />
            <Group grow>
              <NumberInput
                label="Minimum units per property"
                placeholder="50"
                min={0}
                {...form.getInputProps('minUnits')}
              />
              <NumberInput
                label="Maximum units (blank = no cap)"
                placeholder="1000"
                min={0}
                {...form.getInputProps('maxUnits')}
              />
            </Group>
            <MultiSelect
              label="Property class / positioning"
              placeholder="Optional"
              data={['Class A', 'Class B', 'Class C', 'Luxury', 'Value / economy']}
              {...form.getInputProps('propertyClass')}
            />
          </SectionCard>

          <SectionCard
            icon={<IconMapPin size={24} color="white" />}
            title="Geography"
            subtitle="Defaulted to Phoenix metro — adjust as needed."
          >
            <Group grow>
              <TextInput label="Primary market" required {...form.getInputProps('primaryMarket')} />
              <NumberInput label="Search radius (miles)" min={0} {...form.getInputProps('searchRadiusMiles')} />
            </Group>
            <Group grow>
              <TextInput
                label="Expansion states / metros"
                placeholder="AZ, NV, NM, TX"
                {...form.getInputProps('expansionStates')}
              />
              <TextInput
                label="Exclude"
                placeholder="Markets / regions to skip"
                {...form.getInputProps('excludedMarkets')}
              />
            </Group>
          </SectionCard>

          <SectionCard
            icon={<IconTarget size={24} color="white" />}
            title="Who to contact"
            subtitle="Titles + owner profiles we should prospect into."
          >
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
              <NumberInput
                label="Min properties in portfolio"
                placeholder="3"
                min={0}
                {...form.getInputProps('minPortfolioProperties')}
              />
              <NumberInput
                label="Min total units across portfolio"
                placeholder="500"
                min={0}
                {...form.getInputProps('minPortfolioUnits')}
              />
            </Group>
          </SectionCard>

          <SectionCard
            icon={<IconTrendingUp size={24} color="white" />}
            title="Fit signals"
            subtitle="What tells us a prospect is ripe?"
          >
            <Textarea
              label="Lookalike customers — existing happy customers we can prospect against"
              placeholder="e.g. The Archer Apartments (Phoenix, 320 units, Class A), River Palms RV Resort (Mesa, 180 sites)…"
              description="Name, location, and unit count if you have it. We'll find similar properties nearby."
              autosize
              minRows={2}
              {...form.getInputProps('lookalikeCustomers')}
            />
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

          <SectionCard
            icon={<IconSettings size={24} color="white" />}
            title="Lead-gen preferences"
            subtitle="Volume, channels, and exclusions."
          >
            <Group grow>
              <NumberInput
                label="Target qualified leads / month"
                placeholder="40"
                min={0}
                {...form.getInputProps('leadsPerMonth')}
              />
              <Select
                label="Quality bar"
                placeholder="Select"
                data={[
                  { value: 'wide', label: 'Wide net — volume over fit' },
                  { value: 'balanced', label: 'Balanced' },
                  { value: 'tight', label: 'Tight fit — tier-1 only' }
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

          <SubmitBanner
            title="Ready to fill the pipeline?"
            subtitle="Hit submit and we'll start sourcing qualified MDU prospects in your markets."
            buttonLabel="Submit ICP intake"
          />
        </Stack>
      </form>
    </IntakeLayout>
  )
}

function formatSummary(v: FormValues): string {
  return document('=== HDGrandSlam MDU — Lead Gen ICP Intake ===', [
    section('Product', [line('Pitch', v.pitch), line('Avg deal size', v.avgDealSize)]),
    section('Target Properties', [
      line('Verticals', v.propertyTypes),
      line('Unit range', `${v.minUnits === '' ? '?' : v.minUnits} – ${v.maxUnits === '' ? 'no cap' : v.maxUnits}`),
      line('Property class', v.propertyClass)
    ]),
    section('Geography', [
      line('Primary market', v.primaryMarket),
      line('Radius (mi)', v.searchRadiusMiles),
      line('Expansion states', v.expansionStates),
      line('Exclude', v.excludedMarkets)
    ]),
    section('Who to Contact', [
      line('Titles', v.targetTitles),
      line('Ownership types', v.ownershipTypes),
      line('Min portfolio properties', v.minPortfolioProperties),
      line('Min portfolio units', v.minPortfolioUnits)
    ]),
    section('Fit Signals', [
      line('Lookalike customers', v.lookalikeCustomers),
      line('Competitors displaced', v.competitorsDisplaced),
      line('Pain points', v.painPoints),
      line('Buying triggers', v.buyingTriggers)
    ]),
    section('Lead Gen Prefs', [
      line('Leads / month', v.leadsPerMonth),
      line('Quality bar', v.qualityBar),
      line('Channels', v.outreachChannels),
      line('Do-not-contact', v.excludeCompanies)
    ]),
    section('Notes', [line('Additional notes', v.additionalNotes)])
  ])
}

export default LeadGenIntake
