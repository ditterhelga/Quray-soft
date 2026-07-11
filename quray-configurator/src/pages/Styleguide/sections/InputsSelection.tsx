import { useState } from 'react'
import { CaretDown, X } from '@phosphor-icons/react'
import { SearchField } from '@/components/ui/SearchField'
import {
  FilterButton,
  filterButtonClassName,
  filterButtonLabelClassName,
} from '@/components/ui/FilterButton'
import { ToggleSwitch } from '@/components/ui/ToggleSwitch'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { StepperInput } from '@/components/ui/StepperInput'
import { SelectionCheckbox } from '@/components/ui/SelectionCheckbox'
import {
  ActiveFilterBar,
  activeFilterBarClearAllClassName,
  activeFilterPillBodyClassName,
  activeFilterPillClassName,
  activeFilterPillClearClassName,
} from '@/components/library/ActiveFilterBar'
import { LibraryFiltersRow } from '@/components/library/LibraryFiltersRow'
import type { FilterAnchor } from '@/components/library/FilterDropdown'
import { FilterOptionRow } from '@/components/library/FilterDropdown'
import {
  EMPTY_FILTERS,
  FILTER_OPTIONS,
  type FilterKey,
  type LibraryFilters,
} from '@/components/library/filterOptions'
import {
  Code,
  DemoCaption,
  Section,
  StateVariant,
  SubgroupHeading,
  UsageNote,
} from '../lib'

function SearchFieldDemo() {
  const [query, setQuery] = useState('')

  return <SearchField className="flex-none" value={query} onValueChange={setQuery} />
}

function SegmentedControlDemo() {
  const [axis, setAxis] = useState<'Y' | 'X' | 'Entry' | 'Exit'>('Y')

  return (
    <SegmentedControl
      value={axis}
      options={[
        { value: 'Y', label: 'Y' },
        { value: 'X', label: 'X' },
        { value: 'Entry', label: 'Entry' },
        { value: 'Exit', label: 'Exit' },
      ]}
      onChange={setAxis}
      ariaLabel="Axis preview"
      className="max-w-sm"
    />
  )
}

function StepperInputDemo() {
  const [octave, setOctave] = useState(4)

  return <StepperInput value={octave} min={0} max={8} onChange={setOctave} />
}

function FilterDropdownPanelDemo({
  options,
  title,
}: {
  options: typeof FILTER_OPTIONS.status
  title: string
}) {
  return (
    <div>
      <DemoCaption>{title}</DemoCaption>
      <div className="inline-block rounded-lg border border-border bg-bg-active py-1 shadow-lg">
        <FilterOptionRow option={options[0]} selected={false} onToggle={() => undefined} />
        <div className="bg-bg-hover">
          <FilterOptionRow
            option={options[1]}
            selected={false}
            onToggle={() => undefined}
            showCheckbox
          />
        </div>
        <FilterOptionRow option={options[2]} selected onToggle={() => undefined} />
      </div>
      <p className="mt-3 text-xs text-text-muted">Rest · hover · selected</p>
    </div>
  )
}

function FiltersRowDemo() {
  const [filters, setFilters] = useState<LibraryFilters>(EMPTY_FILTERS)
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null)
  const [openFilterAnchor, setOpenFilterAnchor] = useState<FilterAnchor | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [onlyFavourites, setOnlyFavourites] = useState(false)

  function handleOpenFilterChange(key: FilterKey | null, anchor: FilterAnchor | null) {
    setOpenFilter(key)
    setOpenFilterAnchor(anchor)
  }

  function handleClearAll() {
    setFilters(EMPTY_FILTERS)
    setOnlyFavourites(false)
    setOpenFilter(null)
    setOpenFilterAnchor(null)
  }

  return (
    <div>
      <LibraryFiltersRow
        activeTab="library"
        filters={filters}
        onFilterChange={(key, selected) =>
          setFilters((current) => ({ ...current, [key]: selected }))
        }
        openFilter={openFilter}
        openFilterAnchor={openFilterAnchor}
        onOpenFilterChange={handleOpenFilterChange}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        onlyFavourites={onlyFavourites}
        onOnlyFavouritesChange={setOnlyFavourites}
      />
      <ActiveFilterBar
        activeTab="library"
        filters={filters}
        onlyFavourites={onlyFavourites}
        openFilter={openFilter}
        openFilterAnchor={openFilterAnchor}
        onOpenFilterChange={handleOpenFilterChange}
        onFilterChange={(key, selected) =>
          setFilters((current) => ({ ...current, [key]: selected }))
        }
        onOnlyFavouritesChange={setOnlyFavourites}
        onClearAll={handleClearAll}
      />
    </div>
  )
}

export function InputsSelectionSections() {
  return (
    <>
      <SubgroupHeading label="Inputs & Selection" />

      <Section
        id="search-field"
        density="compact"
        title="Search Field"
        purpose="Text search used in the Library toolbar and the picker modals."
      >
        <div className="flex max-w-2xl flex-col gap-4">
          <SearchFieldDemo />
        </div>
        <UsageNote>
          flex-1 · min-width 240px · 48px height · placeholder at 70% opacity · clear
          button appears while typing · controlled via <Code>value</Code> +{' '}
          <Code>onValueChange</Code>, forwards remaining input props.
        </UsageNote>
      </Section>

      <Section
        id="filter-button"
        density="compact"
        title="Filter Button"
        purpose="Trigger for one filter group's dropdown in the Library toolbar."
      >
        <div className="flex flex-wrap items-end gap-6">
          <StateVariant label="Default">
            <FilterButton label="Status" />
          </StateVariant>
          <StateVariant label="Hover">
            <button type="button" className={filterButtonClassName(true)}>
              <span className={filterButtonLabelClassName(true)}>Status</span>
              <CaretDown
                size={16}
                weight="regular"
                className="shrink-0 text-text-muted"
                aria-hidden="true"
              />
            </button>
          </StateVariant>
        </div>
        <UsageNote>
          Fixed 180×48px · label at 70% opacity at rest, full on hover · CaretDown stays
          muted · single <Code>label</Code> prop — open/anchor behavior is handled by the
          Filters Row composition below.
        </UsageNote>
      </Section>

      <Section
        id="filter-dropdown"
        density="compact"
        title="Filter Dropdown"
        purpose="Multi-select option list opened by a Filter Button."
      >
        <div className="flex flex-wrap items-start gap-10">
          <FilterDropdownPanelDemo
            title="Status (with icons)"
            options={FILTER_OPTIONS.status}
          />
          <FilterDropdownPanelDemo
            title="Output (no icons)"
            options={FILTER_OPTIONS.output}
          />
        </div>
        <UsageNote>
          Click to open · multi-select · checkbox visible on hover or when selected ·
          closes on outside-click and Escape · option sets come from{' '}
          <Code>FILTER_OPTIONS</Code> in filterOptions.ts.
        </UsageNote>
      </Section>

      <Section
        id="active-filter-bar"
        density="compact"
        title="Active Filter Bar"
        purpose="Summary pills for the currently applied filter groups."
      >
        <div className="flex flex-wrap items-center gap-2">
          <div className={activeFilterPillClassName()}>
            <span className={activeFilterPillBodyClassName()}>Output: Note, CC</span>
            <button
              type="button"
              className={activeFilterPillClearClassName()}
              aria-hidden="true"
              tabIndex={-1}
            >
              <X size={14} weight="regular" />
            </button>
          </div>
          <div className={activeFilterPillClassName()}>
            <span className={activeFilterPillBodyClassName()}>
              Status: On Quray, Modified +1
            </span>
            <button
              type="button"
              className={activeFilterPillClearClassName()}
              aria-hidden="true"
              tabIndex={-1}
            >
              <X size={14} weight="regular" />
            </button>
          </div>
          <div className={activeFilterPillClassName()}>
            <span className={activeFilterPillBodyClassName()}>
              Device: Moog Subsequent 37 +2
            </span>
            <button
              type="button"
              className={activeFilterPillClearClassName()}
              aria-hidden="true"
              tabIndex={-1}
            >
              <X size={14} weight="regular" />
            </button>
          </div>
          <button
            type="button"
            className={activeFilterBarClearAllClassName()}
            tabIndex={-1}
          >
            Clear all
          </button>
        </div>
        <UsageNote>
          One pill per filter group showing selected values (70% opacity, full on body
          hover) · click pill body to re-open dropdown · X clears the entire group (red on
          hover) · Clear all ml-4, red on hover.
        </UsageNote>
      </Section>

      <Section
        id="filters-row"
        title="Filters Row"
        purpose="Composed Library toolbar: search + filter buttons + favourites toggle + active-filter pills, fully wired."
      >
        <FiltersRowDemo />
        <UsageNote>
          <Code>LibraryFiltersRow</Code> + <Code>ActiveFilterBar</Code> share the open-filter
          anchor state so a pill click re-opens the matching dropdown in place. Interactive —
          try applying filters.
        </UsageNote>
      </Section>

      <Section
        id="selection-checkbox"
        density="compact"
        title="Selection Checkbox"
        purpose="Tri-state checkbox behind every bulk-selection surface."
      >
        <div className="flex flex-wrap items-end gap-10">
          <div className="flex flex-col items-center gap-3">
            <SelectionCheckbox checked={false} onToggle={() => undefined} ariaLabel="Unchecked" />
            <span className="text-xs text-text-muted">Unchecked</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <SelectionCheckbox
              checked
              indeterminate
              onToggle={() => undefined}
              ariaLabel="Indeterminate"
            />
            <span className="text-xs text-text-muted">Indeterminate</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <SelectionCheckbox checked onToggle={() => undefined} ariaLabel="Checked" />
            <span className="text-xs text-text-muted">Checked</span>
          </div>
          <div className="flex flex-col items-center gap-3">
            <SelectionCheckbox
              checked
              compact
              onToggle={() => undefined}
              ariaLabel="Compact checked"
            />
            <span className="text-xs text-text-muted">Compact</span>
          </div>
        </div>
        <UsageNote>
          16px box with accent fill when checked/indeterminate, border-checkbox when empty ·
          tri-state via <Code>indeterminate</Code> (renders a minus) · <Code>compact</Code>{' '}
          shrinks the hit target from 28px to 16px for dense inner rows · stops click
          propagation so row clicks don't fire. Used by preset/set rows, table select-all,
          filter dropdown, add-preset picker, and device slots.
        </UsageNote>
      </Section>

      <Section
        id="toggle-switch"
        density="compact"
        title="Toggle Switch"
        purpose="On/off switch for boolean settings (zone Active/Lock, split zone)."
      >
        <div className="flex flex-wrap items-center gap-6">
          <ToggleSwitch checked={false} onChange={() => undefined} label="Off" />
          <ToggleSwitch checked onChange={() => undefined} label="On" />
        </div>
        <UsageNote>
          36×20px track · accent fill when on, border-subtle when off · 16px thumb ·
          optional leading <Code>label</Code> · <Code>role="switch"</Code> with{' '}
          <Code>aria-checked</Code>.
        </UsageNote>
      </Section>

      <Section
        id="segmented-control"
        density="compact"
        title="Segmented Control"
        purpose="Single-choice selector for small option sets (mapping axis, distribution mode)."
      >
        <SegmentedControlDemo />
        <UsageNote>
          36px height · flex-1 segments · selected segment uses bg-active + border-active,
          others transparent with muted text · generic over the value type:{' '}
          <Code>value, options, onChange, ariaLabel</Code>.
        </UsageNote>
      </Section>

      <Section
        id="stepper-input"
        density="compact"
        title="Stepper Input"
        purpose="Numeric input with ± steps and click-to-type editing (octave, CC number, split steps)."
      >
        <StepperInputDemo />
        <UsageNote>
          36px height · rounded-xl card border · ± buttons with centred tabular value ·
          click the value to type directly (Enter/blur commits, Escape cancels) · values
          clamp to <Code>min/max</Code> and snap to <Code>step</Code> · optional{' '}
          <Code>formatValue</Code> (used for voltage display, dims the trailing "V").
        </UsageNote>
      </Section>
    </>
  )
}
