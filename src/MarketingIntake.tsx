import { MultiSelect, Stack, Text, Textarea, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { IconArticle, IconClock, IconTarget, IconTools, IconUser } from '@tabler/icons-react'
import { IntakeLayout, IntakeSummary, SectionCard, SubmitBanner } from './components'
import { document, line, section } from './lib/summary'
import { useFormDraft } from './lib/useFormDraft'
import { useIntakeSubmit } from './lib/useIntakeSubmit'

const OPPORTUNITIES = [
  'Draft blog posts and product pages from spec sheets',
  'Turn one launch into a full campaign kit (email, social, blog, one-pager)',
  'Assemble the performance report automatically',
  'Watch competitors and send a short brief when something changes',
  'Draft the email newsletter from a topic list',
  'Find and rank SEO content gaps',
  'Pull messaging and FAQ content out of reviews and support tickets',
  'Research inbound leads before sales sees them',
  'Build prospect lists for commercial / MDU outreach',
  'Turn customer wins into case studies'
]

export interface MarketingFormValues {
  name: string
  roleScope: string
  timeSinks: string
  wishGone: string
  tools: string
  worstTool: string
  bottleneck: string
  inboundToday: string
  unanswerable: string
  aiToday: string
  opportunities: string[]
  oneThing: string
  anythingElse: string
}

function MarketingIntake() {
  const { submitted, sendState, submit, retry, reset } = useIntakeSubmit<MarketingFormValues>({
    subject: 'SiliconDust — AI Automation Discovery intake',
    format: formatSummary,
    respondent: (v) => v.name
  })

  const form = useForm<MarketingFormValues>({
    initialValues: {
      name: '',
      roleScope: '',
      timeSinks: '',
      wishGone: '',
      tools: '',
      worstTool: '',
      bottleneck: '',
      inboundToday: '',
      unanswerable: '',
      aiToday: '',
      opportunities: [],
      oneThing: '',
      anythingElse: ''
    },
    validate: {
      roleScope: (v) => (v.trim().length < 2 ? 'A sentence or two is plenty' : null)
    }
  })

  const clearDraft = useFormDraft('silicondust-marketing-intake-v2', form.values, form.setValues)

  if (submitted) {
    return (
      <IntakeSummary
        summary={formatSummary(submitted)}
        heading="Your automation discovery intake"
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
      badge="AI AUTOMATION"
      title="Automation Discovery"
      subtitle="A few open questions about how your week actually goes, so we can figure out which parts are worth handing to a machine — and which are not. Short answers are fine; skip anything that does not apply."
    >
      <form onSubmit={form.onSubmit(submit)}>
        <Stack gap="xl">
          <SectionCard
            icon={<IconUser size={24} color="white" />}
            title="Your role"
            subtitle="Just enough to know what we are looking at."
          >
            <Text size="xs" c="dimmed">
              Your answers save automatically in this browser as you type — you can close this tab and come back.
            </Text>
            <TextInput label="Your name" placeholder="Optional" {...form.getInputProps('name')} />
            <Textarea
              label="What does your role actually cover?"
              placeholder="Titles rarely say much — what lands on your desk in practice?"
              autosize
              minRows={3}
              {...form.getInputProps('roleScope')}
            />
          </SectionCard>

          <SectionCard
            icon={<IconClock size={24} color="white" />}
            title="Your week"
            subtitle="Where the hours actually go."
          >
            <Textarea
              label="What eats the most time in a typical week?"
              placeholder="The repetitive things especially — the ones you do the same way every time."
              autosize
              minRows={4}
              {...form.getInputProps('timeSinks')}
            />
            <Textarea
              label="What would you happily never do again?"
              autosize
              minRows={3}
              {...form.getInputProps('wishGone')}
            />
          </SectionCard>

          <SectionCard
            icon={<IconTools size={24} color="white" />}
            title="Your tools"
            subtitle="What you already log into."
          >
            <Textarea
              label="What do you use day to day?"
              placeholder="HubSpot, WordPress, Canva, a lot of spreadsheets…"
              autosize
              minRows={3}
              {...form.getInputProps('tools')}
            />
            <TextInput
              label="Which one costs you the most time?"
              placeholder="The one you dread opening"
              {...form.getInputProps('worstTool')}
            />
          </SectionCard>

          <SectionCard
            icon={<IconArticle size={24} color="white" />}
            title="Where it gets stuck"
            subtitle="The friction worth removing."
          >
            <Textarea
              label="Where does work pile up or stall?"
              placeholder="Waiting on approvals, writing first drafts, chasing numbers, whatever it is."
              autosize
              minRows={3}
              {...form.getInputProps('bottleneck')}
            />
            <Textarea
              label="What happens today when someone fills out a form on the site?"
              autosize
              minRows={3}
              {...form.getInputProps('inboundToday')}
            />
            <Textarea
              label="What's a question about the business you can't answer today?"
              placeholder="The thing you'd ask if the data were sitting right there."
              autosize
              minRows={3}
              {...form.getInputProps('unanswerable')}
            />
          </SectionCard>

          <SectionCard
            icon={<IconTarget size={24} color="white" />}
            title="What to build first"
            subtitle="The part that decides what we actually do."
          >
            <Textarea
              label="Using any AI today? What's worked and what hasn't?"
              autosize
              minRows={3}
              {...form.getInputProps('aiToday')}
            />
            <MultiSelect
              label="Which of these would be useful?"
              description="A menu to react to, not a commitment. Ignore anything that misses."
              placeholder="Pick any that land"
              data={OPPORTUNITIES}
              {...form.getInputProps('opportunities')}
            />
            <Textarea
              label="If one thing got built for you this quarter, what would it be?"
              autosize
              minRows={3}
              {...form.getInputProps('oneThing')}
            />
            <Textarea
              label="Anything we didn't ask that we should have?"
              autosize
              minRows={3}
              {...form.getInputProps('anythingElse')}
            />
          </SectionCard>

          <SubmitBanner
            title="Let's find the time sinks"
            subtitle="Hit submit and your answers come straight to us. We'll come back with a short list of what's worth building first."
            buttonLabel="Submit discovery intake"
          />
        </Stack>
      </form>
    </IntakeLayout>
  )
}

function formatSummary(v: MarketingFormValues): string {
  return document('=== SiliconDust — AI Automation Discovery ===', [
    section('Role', [line('Name', v.name), line('Role scope', v.roleScope)]),
    section('The Week', [line('Biggest time sinks', v.timeSinks), line('Would drop', v.wishGone)]),
    section('Tools', [line('Day to day', v.tools), line('Worst offender', v.worstTool)]),
    section('Friction', [
      line('Where work stalls', v.bottleneck),
      line('Inbound today', v.inboundToday),
      line('Unanswered question', v.unanswerable)
    ]),
    section('Priorities', [
      line('AI today', v.aiToday),
      line('Useful automations', v.opportunities),
      line('One thing', v.oneThing),
      line('Anything else', v.anythingElse)
    ])
  ])
}

export default MarketingIntake
