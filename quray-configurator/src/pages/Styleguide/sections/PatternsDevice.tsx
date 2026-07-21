import { useMemo, useState } from 'react'
import { Tooltip } from '@/components/ui/Tooltip'
import { Toast } from '@/components/ui/Toast'
import { StatusChip } from '@/components/ui/StatusChip'
import { DeviceSectionHeader } from '@/components/device/DeviceSectionHeader'
import { DevicePresetSlotRow } from '@/components/device/DevicePresetSlotRow'
import { DeviceSetSlotRow } from '@/components/device/DeviceSetSlotRow'
import { DeviceSlotActions } from '@/components/device/DeviceSlotActions'
import { DeviceToolbar } from '@/components/device/DeviceToolbar'
import { DeviceWorkingSetList } from '@/components/device/DeviceWorkingSetList'
import { DeviceModalsProvider } from '@/context/DeviceModalsContext'
import { EditorZonesProvider } from '@/context/EditorZonesContext'
import { DEVICE_PRESET_SYNC, DEVICE_WORKING_SET } from '@/data/deviceWorkingSet'
import { PRESETS } from '@/data/presets'
import { SETS } from '@/data/sets'
import { getDeviceSlotId } from '@/utils/deviceSlots'
import {
  Code,
  DemoCaption,
  Section,
  SubgroupHeading,
  UsageNote,
  WidePreview,
} from '../lib'

function DevicePageDemo() {
  const [slots, setSlots] = useState(() => [...DEVICE_WORKING_SET])
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set())
  const [showToast, setShowToast] = useState(false)

  const presetSync = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(DEVICE_PRESET_SYNC) as [string, 'current' | 'needs-sync'][],
      ) as typeof DEVICE_PRESET_SYNC,
    [],
  )

  return (
    <EditorZonesProvider>
      <DeviceModalsProvider>
      <div className="space-y-6">
        <div className="overflow-hidden rounded-lg border border-border bg-bg-base">
          <div className="hero-glow pb-8">
            <DeviceToolbar
              hasStagedChanges
              arrangementChangeCount={1}
              updateCount={2}
              onUpdateQuray={() => setShowToast(true)}
            />
          </div>
        <DeviceWorkingSetList
          slots={slots}
          sets={SETS}
          presets={PRESETS}
          presetSync={presetSync}
          selectedIds={selectedIds}
          onToggleSelect={(slotId) => {
            setSelectedIds((current) => {
              const next = new Set(current)
              if (next.has(slotId)) next.delete(slotId)
              else next.add(slotId)
              return next
            })
          }}
          onSelectAll={() => setSelectedIds(new Set(slots.map((slot) => getDeviceSlotId(slot))))}
          onClearSelection={() => setSelectedIds(new Set())}
          onReorderSlots={setSlots}
          onEditSet={() => undefined}
          onEditPreset={() => undefined}
          onRemoveSlot={() => undefined}
          onBulkRemove={() => undefined}
        />
      </div>

      {showToast && (
        <Toast message="Quray updated." onDismiss={() => setShowToast(false)} />
      )}
      </div>
    </DeviceModalsProvider>
    </EditorZonesProvider>
  )
}

export function PatternsDeviceSections() {
  return (
    <>
      <SubgroupHeading label="Device" />

      <Section
        id="device-screen"
        title="Device Screen"
        purpose="The slot rows that make up the My Quray working-set list, in their key states."
      >
        <div className="space-y-10">
          <div>
            <DemoCaption>Status chips (on device)</DemoCaption>
            <div className="flex flex-wrap items-center gap-4">
              <Tooltip content="On device">
                <StatusChip status="current" />
              </Tooltip>
              <Tooltip content="Needs sync">
                <StatusChip status="needs-sync" />
              </Tooltip>
            </div>
          </div>

          <div>
            <DemoCaption>Bulk bar (selection active)</DemoCaption>
            <WidePreview>
              <DeviceSectionHeader
                bulkActive
                selectedCount={2}
                totalCount={5}
                onSelectAll={() => undefined}
                onClear={() => undefined}
                onRemoveSelected={() => undefined}
              />
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Preset slot — drag handle + needs sync</DemoCaption>
            <WidePreview>
              <DevicePresetSlotRow
                preset={PRESETS[4]}
                sequenceIndex={1}
                deviceSyncStatus="needs-sync"
                bulkActive={false}
                isSelected={false}
                forceHover
                onEdit={() => undefined}
                onRemove={() => undefined}
              />
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Set slot — bulk selected</DemoCaption>
            <WidePreview>
              <DeviceSetSlotRow
                set={SETS[1]}
                sequenceIndex={0}
                presetsById={new Map(PRESETS.map((preset) => [preset.id, preset]))}
                devicePresetSyncById={
                  new Map(
                    Object.entries(DEVICE_PRESET_SYNC) as [string, 'current' | 'needs-sync'][],
                  )
                }
                deviceSyncStatus="needs-sync"
                isExpanded={false}
                bulkActive
                isSelected
                forceHover
                onToggleExpand={() => undefined}
                onEdit={() => undefined}
                onRemove={() => undefined}
                onEditInnerPreset={() => undefined}
              />
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Expanded set — nested inner presets</DemoCaption>
            <WidePreview>
              <DeviceSetSlotRow
                set={SETS[1]}
                sequenceIndex={0}
                presetsById={new Map(PRESETS.map((preset) => [preset.id, preset]))}
                devicePresetSyncById={
                  new Map(
                    Object.entries(DEVICE_PRESET_SYNC) as [string, 'current' | 'needs-sync'][],
                  )
                }
                deviceSyncStatus="needs-sync"
                isExpanded
                bulkActive={false}
                isSelected={false}
                onToggleExpand={() => undefined}
                onEdit={() => undefined}
                onRemove={() => undefined}
                onEditInnerPreset={() => undefined}
              />
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Inline slot actions</DemoCaption>
            <div className="inline-flex items-center gap-6 rounded-lg border border-border bg-bg-active px-4 py-3">
              <DeviceSlotActions
                variant="set"
                forceHover
                onEdit={() => undefined}
                onRemove={() => undefined}
              />
              <DeviceSlotActions
                variant="preset"
                forceHover
                onEdit={() => undefined}
                onRemove={() => undefined}
              />
            </div>
          </div>
        </div>
        <UsageNote>
          My Quray slot list · no column headers · light seq numbers (24px) anchor each
          row · flat rows with dividers (no cards) · leading: checkbox → drag → seq → name ·
          set slots show preset count + caret; preset slots single-line · expanded inner
          presets indented under parent name column · compact inner rows (py-3, text-sm
          names) with status aligned to parent set column · dnd-kit drag reorder · hover
          inline actions · bulk bar on selection only. Mock order:{' '}
          {DEVICE_WORKING_SET.length} interleaved slots.
        </UsageNote>
      </Section>

      <Section
        id="device-page"
        title="Device Page"
        purpose="Full My Quray page chrome: hero-glow toolbar, capacity/firmware status, working-set list."
      >
        <div className="space-y-8">
          <div>
            <DemoCaption>Page chrome (toolbar + status + slot list)</DemoCaption>
            <DevicePageDemo />
          </div>

          <div>
            <DemoCaption>Toast (undo action, boxed via positionClassName)</DemoCaption>
            <div className="relative h-24 overflow-hidden rounded-lg border border-border bg-bg-base">
              <Toast
                message="Removed Bassline Filter Sweep from Quray."
                actionLabel="Undo"
                onAction={() => undefined}
                onDismiss={() => undefined}
                durationMs={60000}
                positionClassName="absolute bottom-6 left-1/2 -translate-x-1/2"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-3 text-sm font-light text-text-muted">
          <p>
            <Code>Device.tsx</Code> composes the My Quray screen: hero-glow header with
            toolbar and status, then the working-set slot list. Slot row components are
            documented in Device Screen above.
          </p>
          <p className="text-xs font-light uppercase tracking-wide text-text-muted">
            Components
          </p>
          <ul className="list-inside list-disc space-y-1 font-mono text-xs text-text-secondary">
            <li>
              DeviceToolbar — hasStagedChanges, arrangementChangeCount, updateCount,
              onUpdateQuray (Settings + Connected devices buttons open shared modals)
            </li>
            <li>DeviceSettingsModal / ConnectedDevicesModal — via DeviceModalsProvider</li>
            <li>DeviceMemoryBar — usedMb, totalMb (inside settings modal)</li>
            <li>
              DeviceWorkingSetList — slots, sets, presets, presetSync, selection + reorder
              callbacks
            </li>
            <li>
              Toast — message, onDismiss, optional actionLabel + onAction (slot removal undo)
            </li>
          </ul>
          <p>
            Visual: same hero-glow cap as Library · "My Quray" title with Settings and
            Connected devices buttons below it, staged-changes label and Sync to Quray
            button · flat interleaved preset/set rows with dnd-kit reorder.
          </p>
        </div>
      </Section>
    </>
  )
}
