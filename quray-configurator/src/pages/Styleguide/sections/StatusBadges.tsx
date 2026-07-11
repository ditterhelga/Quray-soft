import { StatusPill } from '@/components/ui/StatusPill'
import {
  StatusChip,
  SYNC_STATUS_META,
  getSyncStatusLabel,
} from '@/components/ui/StatusChip'
import {
  CompactOutputChip,
  OutputChip,
  TagChip,
  ZoneBadge,
  formatOutputLabel,
} from '@/components/ui/Badge'
import type { SyncStatus } from '@/types'
import { Code, DemoCaption, Section, SubgroupHeading, UsageNote } from '../lib'

const STATUS_CHIPS: SyncStatus[] = ['on-quray', 'modified', 'not-synced']

export function StatusBadgesSections() {
  return (
    <>
      <SubgroupHeading label="Status & Badges" />

      <Section
        id="status-pill"
        density="compact"
        title="Status Pill"
        purpose="Header pill showing device connection or calibration state, with an optional dropdown."
      >
        <div className="space-y-10">
          <div>
            <DemoCaption>Status states</DemoCaption>
            <div className="flex flex-wrap items-center gap-4">
              <StatusPill label="Connected" status="positive" />
              <StatusPill label="Connecting" status="progress" />
              <StatusPill label="Disconnected" status="neutral" />
              <StatusPill label="Error" status="error" />
            </div>
          </div>

          <div>
            <DemoCaption>Hover and open</DemoCaption>
            <div className="flex flex-wrap items-start gap-5">
              <StatusPill label="Connected" status="positive" menu="connected" />
              <StatusPill label="Calibrated" status="positive" menu="calibrated" />
            </div>
            <p className="mt-4 text-sm font-light text-text-muted">
              Hover: background shifts to bg-hover. Open: click toggles a dropdown menu
              (connected / calibrated variants). Escape and outside-click close.
              Desktop-only — no touch hover.
            </p>
          </div>
        </div>
        <UsageNote>
          Color encodes state via the status tokens · props: <Code>label</Code>,{' '}
          <Code>status</Code> (positive / progress / error / neutral), optional{' '}
          <Code>menu</Code> ("connected" | "calibrated").
        </UsageNote>
      </Section>

      <Section
        id="status-chip"
        density="compact"
        title="Status Chip"
        purpose="Sync-status icon chip shown in the preset table's Status column and device slots."
      >
        <div className="flex flex-wrap items-end gap-10">
          {STATUS_CHIPS.map((status) => {
            const meta = SYNC_STATUS_META[status]

            return (
              <div key={status} className="flex flex-col items-center gap-3">
                <StatusChip status={status} />
                <div className="text-center">
                  <p className="text-xs text-text-primary">{getSyncStatusLabel(status)}</p>
                  <p className="mt-1 font-mono text-xs text-text-muted">
                    {meta.iconClassName}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
        <UsageNote>
          status-on / status-modified / status-none SVGs (currentColor) in a bg-chip pod ·
          rounded-sm · px-2 py-1.5 · tooltip on hover in context. Accepts library sync
          statuses (<Code>on-quray / modified / not-synced</Code>) and device statuses (
          <Code>current / needs-sync</Code>) — same icons, different labels.
        </UsageNote>
      </Section>

      <Section
        id="badges"
        density="compact"
        title="Badges & Chips"
        purpose="Output, zone-count, and tag chips used in table rows and the detail panel."
      >
        <div className="space-y-10">
          <div>
            <DemoCaption>Output chip · Zone badge</DemoCaption>
            <div className="flex flex-wrap items-center gap-4">
              <OutputChip label={formatOutputLabel('MIDI Note')} />
              <OutputChip label={formatOutputLabel('MIDI CC')} />
              <OutputChip label={formatOutputLabel('CV')} />
              <ZoneBadge count={6} />
            </div>
            <p className="mt-4 text-sm font-light text-text-muted">
              bg-chip fill · rounded-sm · px-3 py-1 · 14px font-light at 70% opacity · no
              border. <Code>ZoneBadge</Code> adds a mono light weight for the numeric count.{' '}
              <Code>formatOutputLabel</Code> maps <Code>OutputType</Code> → short label
              (Note / CC / CV).
            </p>
          </div>
          <div>
            <DemoCaption>Compact variants (Preset Detail Panel)</DemoCaption>
            <div className="flex flex-wrap items-center gap-4">
              <CompactOutputChip label={formatOutputLabel('MIDI Note')} />
              <CompactOutputChip label={formatOutputLabel('MIDI CC')} />
              <TagChip label="Ambient" />
              <TagChip label="Bass" />
            </div>
            <p className="mt-4 text-sm font-light text-text-muted">
              <Code>CompactOutputChip</Code> and <Code>TagChip</Code> — px-2 py-0.5, 12px
              text · used in the detail panel metadata grid and preset tag lists where the
              full-size chip is too tall.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
