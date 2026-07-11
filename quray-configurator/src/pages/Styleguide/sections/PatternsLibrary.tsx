import { useState } from 'react'
import { ArrowSquareOut, Star } from '@phosphor-icons/react'
import { PresetRow } from '@/components/library/PresetRow'
import { SetRow } from '@/components/library/SetRow'
import { FanVisualization } from '@/components/library/FanVisualization'
import { PresetDetailPanel } from '@/components/library/PresetDetailPanel'
import { SetPickerModal } from '@/components/library/SetPickerModal'
import { AddPresetPickerModal } from '@/components/library/AddPresetPickerModal'
import { PresetTableSelectAllCheckbox } from '@/components/library/PresetTableSelectAllCheckbox'
import { PresetTableSortHeader } from '@/components/library/PresetTableSortHeader'
import { presetRowNameWithCheckboxClassName } from '@/components/library/presetRowSelection'
import {
  presetRowActionButtonClassName,
  presetRowActionTooltipClassName,
  presetRowFavouriteButtonClassName,
} from '@/components/library/presetRowActions'
import {
  PRESET_TABLE_HEADER,
  PRESET_TABLE_HEADER_EXPLORE,
  PRESET_TABLE_HEADER_SETS,
  PRESET_TABLE_STATUS_HEADER_CELL,
  PRESET_TABLE_ZONES_CELL_LIBRARY,
} from '@/components/library/presetTableLayout'
import { Tooltip } from '@/components/ui/Tooltip'
import { Button } from '@/components/ui/Button'
import { PRESETS } from '@/data/presets'
import { EXPLORE_PRESETS } from '@/data/explorePresets'
import { SETS } from '@/data/sets'
import { getSetPresetIds, getSetsContainingPreset } from '@/utils/setMembers'
import {
  Code,
  DemoCaption,
  Section,
  SubgroupHeading,
  UsageNote,
  WidePreview,
} from '../lib'

function SetPickerDemo() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open set picker</Button>
      <SetPickerModal
        open={open}
        title="Add to set"
        sets={SETS}
        onClose={() => setOpen(false)}
        onSelectSet={() => undefined}
        onCreateSet={() => undefined}
      />
    </>
  )
}

function AddPresetPickerDemo() {
  const [open, setOpen] = useState(false)
  const demoSet = SETS[1]

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open add preset picker</Button>
      <AddPresetPickerModal
        open={open}
        presets={PRESETS}
        setPresetIds={getSetPresetIds(demoSet)}
        onClose={() => setOpen(false)}
        onAdd={() => undefined}
        onCreatePreset={() => undefined}
      />
    </>
  )
}

export function PatternsLibrarySections() {
  return (
    <>
      <SubgroupHeading label="Library" />

      <Section
        id="preset-row"
        title="Preset Row"
        purpose="Library table row for one preset — name, output chips, zone count, last updated, sync status, hover actions."
      >
        <div className="space-y-10">
          <div>
            <DemoCaption>Table headers</DemoCaption>
            <WidePreview>
              <div className={PRESET_TABLE_HEADER}>
                <div className={presetRowNameWithCheckboxClassName()}>
                  <PresetTableSelectAllCheckbox
                    selectedCount={0}
                    totalCount={12}
                    onSelectAll={() => undefined}
                    onClearSelection={() => undefined}
                  />
                  <PresetTableSortHeader
                    label="Name"
                    sortKey="name"
                    activeSortKey="lastUpdated"
                    onSort={() => undefined}
                  />
                </div>
                <span aria-hidden="true" />
                <span>Output</span>
                <PresetTableSortHeader
                  label="Zones"
                  sortKey="zones"
                  activeSortKey="lastUpdated"
                  onSort={() => undefined}
                />
                <PresetTableSortHeader
                  label="Last updated"
                  sortKey="lastUpdated"
                  activeSortKey="lastUpdated"
                  onSort={() => undefined}
                />
                <span className={PRESET_TABLE_STATUS_HEADER_CELL}>Status</span>
                <span aria-hidden="true" />
              </div>
            </WidePreview>
            <p className="mt-4 text-sm font-light text-text-muted">
              Sortable columns use sort-icon.svg (currentColor) · 8px gap between label and
              icon · active column highlighted · Status/Output not sortable.
            </p>
          </div>

          <div>
            <DemoCaption>Default</DemoCaption>
            <WidePreview>
              <PresetRow
                preset={PRESETS[0]}
                isFavourite={PRESETS[0].isFavourite}
                onToggleFavourite={() => undefined}
              />
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Without Zones (Sets inner rows)</DemoCaption>
            <WidePreview>
              <PresetRow
                preset={PRESETS[0]}
                isFavourite={false}
                onToggleFavourite={() => undefined}
                showZones={false}
                showFavourite={false}
                dragHandle
              />
            </WidePreview>
            <p className="mt-4 text-sm font-light text-text-muted">
              <Code>showZones=false</Code> · <Code>showFavourite=false</Code> · dnd-kit drag
              handle · placeholder opacity while dragging.
            </p>
          </div>

          <div>
            <DemoCaption>Drag placeholder</DemoCaption>
            <WidePreview>
              <PresetRow
                preset={PRESETS[0]}
                isFavourite={false}
                onToggleFavourite={() => undefined}
                showZones={false}
                showFavourite={false}
                dragHandle
                isDragPlaceholder
              />
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Explore variant</DemoCaption>
            <WidePreview>
              <div className={PRESET_TABLE_HEADER_EXPLORE}>
                <PresetTableSortHeader
                  label="Name"
                  sortKey="name"
                  activeSortKey="lastUpdated"
                  onSort={() => undefined}
                />
                <span>Output</span>
                <PresetTableSortHeader
                  label="Zones"
                  sortKey="zones"
                  activeSortKey="lastUpdated"
                  onSort={() => undefined}
                />
                <PresetTableSortHeader
                  label="Last updated"
                  sortKey="lastUpdated"
                  activeSortKey="lastUpdated"
                  onSort={() => undefined}
                />
                <span aria-hidden="true" />
              </div>
              <div className="mt-2">
                <PresetRow
                  preset={EXPLORE_PRESETS[0]}
                  variant="explore"
                  isFavourite={EXPLORE_PRESETS[0].isFavourite}
                  onToggleFavourite={() => undefined}
                />
              </div>
            </WidePreview>
            <p className="mt-4 text-sm font-light text-text-muted">
              Tags sub-line · no Status column · no bulk checkbox · row click adds to
              library · explore kebab variant (see Context Menus).
            </p>
          </div>

          <div>
            <DemoCaption>Hover (actions visible)</DemoCaption>
            <WidePreview>
              <PresetRow
                preset={PRESETS[2]}
                isFavourite={PRESETS[2].isFavourite}
                onToggleFavourite={() => undefined}
                forceHover
              />
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Sync status variants</DemoCaption>
            <WidePreview>
              <div className="flex flex-col gap-2">
                <PresetRow
                  preset={{ ...PRESETS[0], syncStatus: 'on-quray' }}
                  isFavourite={false}
                  onToggleFavourite={() => undefined}
                />
                <PresetRow
                  preset={{ ...PRESETS[1], syncStatus: 'modified' }}
                  isFavourite={false}
                  onToggleFavourite={() => undefined}
                />
                <PresetRow
                  preset={{ ...PRESETS[3], syncStatus: 'not-synced' }}
                  isFavourite={false}
                  onToggleFavourite={() => undefined}
                />
              </div>
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Inline rename (kebab → Rename)</DemoCaption>
            <WidePreview>
              <PresetRow
                preset={PRESETS[0]}
                isFavourite={PRESETS[0].isFavourite}
                onToggleFavourite={() => undefined}
                isRenaming
                onRenameSave={() => undefined}
                onRenameCancel={() => undefined}
              />
            </WidePreview>
            <p className="mt-4 text-sm font-light text-text-muted">
              Name becomes an inline input · pre-filled and selected · Enter or blur saves ·
              Escape cancels · empty → Untitled N · duplicate names auto-suffixed with toast
              · row click disabled while editing.
            </p>
          </div>

          <div>
            <DemoCaption>Action tooltips</DemoCaption>
            <div className="flex flex-wrap items-center gap-8">
              <Tooltip
                content="Add to favourites"
                className={presetRowActionTooltipClassName}
              >
                <button
                  type="button"
                  className={presetRowFavouriteButtonClassName()}
                  aria-label="Add to favourites"
                >
                  <Star size={18} weight="regular" aria-hidden="true" />
                </button>
              </Tooltip>
              <Tooltip
                content="Remove from favourites"
                className={presetRowActionTooltipClassName}
              >
                <button
                  type="button"
                  className={presetRowFavouriteButtonClassName()}
                  aria-label="Remove from favourites"
                >
                  <Star size={18} weight="fill" aria-hidden="true" />
                </button>
              </Tooltip>
              <Tooltip content="Open in editor" className={presetRowActionTooltipClassName}>
                <button
                  type="button"
                  className={presetRowActionButtonClassName()}
                  aria-label="Open in editor"
                >
                  <ArrowSquareOut size={18} weight="regular" aria-hidden="true" />
                </button>
              </Tooltip>
            </div>
          </div>
        </div>
        <UsageNote>
          Lightness ladder on row/actions · status icon chips vertically centered in row ·
          star/open tooltips above icons (centered, font-light muted text) · row is
          clickable except during rename · the row's overflow menu is documented under
          Context Menus → Preset Kebab Menu.
        </UsageNote>
      </Section>

      <Section
        id="set-row"
        title="Set Row"
        purpose="Expandable library row for a set — aggregated status, nested preset rows, drag-reorder."
      >
        <div className="space-y-10">
          <div>
            <DemoCaption>Table headers (Sets view)</DemoCaption>
            <WidePreview>
              <div className={PRESET_TABLE_HEADER_SETS}>
                <div className={presetRowNameWithCheckboxClassName()}>
                  <PresetTableSelectAllCheckbox
                    selectedCount={0}
                    totalCount={4}
                    onSelectAll={() => undefined}
                    onClearSelection={() => undefined}
                  />
                  <span>Name</span>
                </div>
                <span aria-hidden="true" />
                <span aria-hidden="true" className={PRESET_TABLE_ZONES_CELL_LIBRARY} />
                <span>Last updated</span>
                <span className={PRESET_TABLE_STATUS_HEADER_CELL}>Status</span>
                <span aria-hidden="true" />
              </div>
            </WidePreview>
            <p className="mt-4 text-sm font-light text-text-muted">
              Three data columns — Name, Last updated, Status (aggregated from members) · no
              Output or Zones.
            </p>
          </div>

          <div>
            <DemoCaption>Collapsed</DemoCaption>
            <WidePreview>
              <SetRow
                set={SETS[0]}
                presetsById={new Map(PRESETS.map((preset) => [preset.id, preset]))}
                isExpanded={false}
                onToggleExpand={() => undefined}
                isFavourite={false}
                onToggleFavourite={() => undefined}
                bulkSelectionEnabled
                bulkActive
                isSelected
              />
            </WidePreview>
          </div>

          <div>
            <DemoCaption>Expanded</DemoCaption>
            <WidePreview>
              <SetRow
                set={SETS[1]}
                presetsById={new Map(PRESETS.map((preset) => [preset.id, preset]))}
                isExpanded
                onToggleExpand={() => undefined}
                isFavourite={false}
                onToggleFavourite={() => undefined}
                forceHover
              />
            </WidePreview>
            <p className="mt-4 text-sm font-light text-text-muted">
              Inner rows use nested PresetRow (bare, no card) with showZones=false, no star,
              Remove from set / Move to set / Open in editor kebab, @dnd-kit sortable with
              DragOverlay and placeholder dimming.
            </p>
          </div>

          <div>
            <DemoCaption>Inline rename</DemoCaption>
            <WidePreview>
              <SetRow
                set={SETS[0]}
                presetsById={new Map(PRESETS.map((preset) => [preset.id, preset]))}
                isExpanded={false}
                onToggleExpand={() => undefined}
                isFavourite={false}
                onToggleFavourite={() => undefined}
                isRenaming
                onRenameSave={() => undefined}
                onRenameCancel={() => undefined}
              />
            </WidePreview>
          </div>
        </div>
        <UsageNote>
          Mirrors PresetRow grid (4 columns) · expand caret after set name · bulk checkbox
          in left slot · star on set rows only · set status aggregated from member sync
          states · inner presets show per-member status, not global · bare rows with
          dividers, drag-reorder · + Add preset opens Add Preset Picker · the set overflow
          menu is documented under Context Menus → Set Kebab Menu.
        </UsageNote>
      </Section>

      <Section
        id="fan-visualization"
        title="Fan Visualization"
        purpose="Static SVG preview of a preset's zone sectors on the Quray sensor field."
      >
        <WidePreview>
          <div className="max-w-[360px] overflow-hidden rounded-lg border border-border bg-bg-surface">
            <FanVisualization zones={PRESETS[0].zones} />
          </div>
        </WidePreview>
        <UsageNote>
          SVG viewBox 0 0 360 220 · pt-6 top padding · 140° fan arc from bottom-center ·
          bg-elevated background ring with border stroke · zone colors at 80% opacity · 1px
          bg-base separators · zone color is canvas-only, not mapped to a device LED.
        </UsageNote>
      </Section>

      <Section
        id="preset-detail-panel"
        title="Preset Detail Panel"
        purpose="Right-hand 360px panel with fan preview, metadata, zones accordion, and pinned footer actions."
      >
        <WidePreview>
          <div className="flex h-[32rem] justify-end overflow-hidden rounded-lg border border-border">
            <PresetDetailPanel
              preset={PRESETS[0]}
              memberSets={getSetsContainingPreset(SETS, PRESETS[0].id)}
              isFavourite={PRESETS[0].isFavourite}
              onToggleFavourite={() => undefined}
              onClose={() => undefined}
              onOpenInEditor={() => undefined}
              onSendToQuray={() => undefined}
              onNavigateToSet={() => undefined}
              onDuplicate={() => undefined}
              onRename={() => undefined}
              onAddToSet={() => undefined}
              onExport={() => undefined}
              onDelete={() => undefined}
            />
          </div>
        </WidePreview>
        <UsageNote>
          360px column · close (absolute top-right) · fan visualization · star + name row ·
          metadata grid with labeled status row · collapsed zones accordion · in-sets rows ·
          pinned footer with Open in editor, Send to Quray, and icon actions.
        </UsageNote>
      </Section>

      <Section
        id="set-picker"
        title="Set Picker"
        purpose="Command-palette modal for choosing a destination set."
      >
        <SetPickerDemo />
        <UsageNote>
          Centered command-palette modal · search filters sets by name · single-select list ·
          Create new set action at top · used by Presets-tab Add to set and inner-row Move to
          set (current set excluded).
        </UsageNote>
      </Section>

      <Section
        id="add-preset-picker"
        title="Add Preset Picker"
        purpose="Multi-select modal for adding presets to a set."
      >
        <AddPresetPickerDemo />
        <UsageNote>
          Centered command-palette modal · multi-select with checkboxes · presets already in
          the set shown checked and disabled with "Already in set" · Create new preset at
          top · footer shows selection count and Add button.
        </UsageNote>
      </Section>
    </>
  )
}
