import { LibraryViewToggle } from '@/components/library/LibraryViewToggle'
import { BulkActionBar } from '@/components/library/BulkActionBar'
import { presetListToolbarClassName } from '@/components/library/libraryLayout'
import { PresetRow } from '@/components/library/PresetRow'
import { PresetTableSelectAllCheckbox } from '@/components/library/PresetTableSelectAllCheckbox'
import { PresetTableSortHeader } from '@/components/library/PresetTableSortHeader'
import { presetRowNameWithCheckboxClassName } from '@/components/library/presetRowSelection'
import {
  PRESET_TABLE_HEADER,
  PRESET_TABLE_STATUS_HEADER_CELL,
} from '@/components/library/presetTableLayout'
import { PRESETS } from '@/data/presets'
import { DemoCaption, Section, UsageNote, WidePreview } from '../lib'

export function StatesSections() {
  return (
    <Section
      id="bulk-selection"
      title="Bulk Selection"
      purpose="The selection state machine across toolbar, column header, and rows — from empty to indeterminate to all-selected."
    >
      <div className="space-y-10">
        <div>
          <DemoCaption>Toolbar row (toggle + bulk actions)</DemoCaption>
          <div className={presetListToolbarClassName()}>
            <LibraryViewToggle value="presets" onChange={() => undefined} />
            <BulkActionBar
              selectedCount={3}
              totalCount={12}
              onSelectAll={() => undefined}
              onClear={() => undefined}
              onAddToSet={() => undefined}
              onSendToQuray={() => undefined}
              onExport={() => undefined}
            />
          </div>
        </div>

        <div>
          <DemoCaption>Column header checkbox</DemoCaption>
          <WidePreview>
            <div className={PRESET_TABLE_HEADER}>
              <div className={presetRowNameWithCheckboxClassName()}>
                <PresetTableSelectAllCheckbox
                  selectedCount={2}
                  totalCount={5}
                  onSelectAll={() => undefined}
                  onClearSelection={() => undefined}
                />
                <PresetTableSortHeader
                  label="Name"
                  sortKey="name"
                  activeSortKey="name"
                  onSort={() => undefined}
                />
              </div>
              <span aria-hidden="true" />
              <span>Output</span>
              <span>Zones</span>
              <span>Last updated</span>
              <span className={PRESET_TABLE_STATUS_HEADER_CELL}>Status</span>
              <span aria-hidden="true" />
            </div>
          </WidePreview>
          <p className="mt-4 text-sm font-light text-text-muted">
            Tri-state: unchecked · indeterminate (some selected) · checked (all selected).
            Click from unchecked/indeterminate selects all; from checked clears all.
          </p>
        </div>

        <div>
          <DemoCaption>Row at rest (checkbox space reserved, hidden until hover)</DemoCaption>
          <WidePreview>
            <PresetRow
              preset={PRESETS[0]}
              isFavourite={PRESETS[0].isFavourite}
              onToggleFavourite={() => undefined}
              bulkSelectionEnabled
              bulkActive={false}
              isSelected={false}
              onToggleSelect={() => undefined}
            />
          </WidePreview>
        </div>

        <div>
          <DemoCaption>Bulk active (all checkboxes visible)</DemoCaption>
          <WidePreview>
            <PresetRow
              preset={PRESETS[0]}
              isFavourite={PRESETS[0].isFavourite}
              onToggleFavourite={() => undefined}
              bulkSelectionEnabled
              bulkActive
              isSelected
              onToggleSelect={() => undefined}
            />
          </WidePreview>
        </div>
      </div>
      <UsageNote>
        My Library only · reserved column: 16px + 16px checkbox + 12px gap before name ·
        names never shift · hover reveals row checkbox · once any item is selected all
        checkboxes stay visible until cleared · bulk bar unchanged.
      </UsageNote>
    </Section>
  )
}
