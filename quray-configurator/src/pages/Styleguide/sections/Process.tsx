import { LibraryViewToggle } from '@/components/library/LibraryViewToggle'
import { BulkActionBar } from '@/components/library/BulkActionBar'
import {
  presetListTableHeaderClassName,
  presetListToolbarClassName,
} from '@/components/library/libraryLayout'
import { PresetTableSelectAllCheckbox } from '@/components/library/PresetTableSelectAllCheckbox'
import { presetRowNameWithCheckboxClassName } from '@/components/library/presetRowSelection'
import {
  PRESET_TABLE_HEADER,
  PRESET_TABLE_STATUS_HEADER_CELL,
} from '@/components/library/presetTableLayout'
import { Code, DemoCaption, Section } from '../lib'

export function ProcessSections() {
  return (
    <Section
      id="process-notes"
      title="Process Notes"
      purpose="Where the prototype intentionally diverges from production, and why."
    >
      <div className="space-y-10">
        <div>
          <h5 className="mb-3 text-sm font-medium text-text-secondary">
            Preset list scaling (prototype vs production)
          </h5>
          <p className="text-sm font-light leading-relaxed text-text-muted">
            The My Library preset list is a simple scrollable list — every row mounts in
            the DOM. That is appropriate for mock data and UX prototyping. In production,
            the preset library is unlimited in size: use list virtualization (e.g.{' '}
            <Code>@tanstack/react-virtual</Code>) so only visible rows render. Filtering,
            sorting, and bulk selection should operate on the full dataset while the
            viewport renders a window of rows. See <Code>docs/process-notes.md</Code>.
          </p>
        </div>

        <div>
          <h5 className="mb-3 text-sm font-medium text-text-secondary">
            Library layout spacing
          </h5>
          <p className="mb-6 text-sm font-light leading-relaxed text-text-muted">
            Normal scrolling (no sticky chrome). Hero glow ends <Code>32px</Code> below
            the search/filters row, then flat <Code>bg-bg-base</Code>. Toggle and table
            spacing: <Code>32px</Code> above toggle (via glow cap, or <Code>pt-8</Code>{' '}
            when pills visible), <Code>32px</Code> below toggle to column headers,{' '}
            <Code>20px</Code> from headers to first row.
          </p>
          <DemoCaption>Preset list chrome</DemoCaption>
          <div className="overflow-hidden rounded-lg border border-border">
            <div className={presetListToolbarClassName()}>
              <LibraryViewToggle value="presets" onChange={() => undefined} />
              <BulkActionBar
                selectedCount={2}
                totalCount={12}
                onSelectAll={() => undefined}
                onClear={() => undefined}
                onAddToSet={() => undefined}
                onSendToQuray={() => undefined}
                onExport={() => undefined}
              />
            </div>
            <div className={presetListTableHeaderClassName()}>
              <div className={PRESET_TABLE_HEADER}>
                <div className={presetRowNameWithCheckboxClassName()}>
                  <PresetTableSelectAllCheckbox
                    selectedCount={2}
                    totalCount={12}
                    onSelectAll={() => undefined}
                    onClearSelection={() => undefined}
                  />
                  <span>Name</span>
                </div>
                <span aria-hidden="true" />
                <span>Output</span>
                <span>Zones</span>
                <span>Last updated</span>
                <span className={PRESET_TABLE_STATUS_HEADER_CELL}>Status</span>
                <span aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
