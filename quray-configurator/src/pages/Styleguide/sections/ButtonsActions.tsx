import {
  ArrowLeft,
  ArrowSquareOut,
  DotsThree,
  DownloadSimple,
  GearSix,
  PaperPlaneTilt,
  Plus,
  Star,
  Trash,
  X,
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/Button'
import {
  confirmDialogCancelClassName,
  confirmDialogConfirmClassName,
} from '@/components/ui/ConfirmDialog'
import { IconButton, squareIconButtonClassName } from '@/components/ui/IconButton'
import {
  FavouritesToggleButton,
  favouritesToggleClassName,
} from '@/components/ui/FavouritesToggleButton'
import { toastActionClassName } from '@/components/ui/Toast'
import {
  bulkActionBarClearClassName,
  bulkActionBarLinkClassName,
  bulkActionBarPrimaryButtonClassName,
} from '@/components/library/BulkActionBar'
import { commandPaletteCreateActionClassName } from '@/components/library/CommandPaletteModal'
import { libraryToolbarImportClassName } from '@/components/library/LibraryToolbar'
import {
  libraryOutlinedButtonClassName,
  presetRowActionButtonClassName,
  presetRowFavouriteButtonClassName,
  presetRowRemoveFromSetButtonClassName,
} from '@/components/library/presetRowActions'
import {
  presetDetailPanelCloseButtonClassName,
  presetDetailPanelFooterDeleteButtonClassName,
  presetDetailPanelFooterIconButtonClassName,
  presetDetailPanelSendToQurayButtonClassName,
} from '@/components/library/presetDetailPanelLayout'
import { deviceUpdateButtonClassName } from '@/components/device/deviceLayout'
import {
  Code,
  DemoCaption,
  Section,
  StateVariant,
  SubgroupHeading,
  UsageNote,
} from '../lib'

/*
 * Class strings below marked "copied verbatim" belong to buttons implemented
 * inline in their host component (no exported helper to import). They are
 * transcribed exactly from the cited file so this page renders the real
 * treatment; if the host changes, update the copy here.
 */

// Sidebar.tsx:513 — layout-replace popover "Replace"
const SIDEBAR_REPLACE_CLASSES =
  'flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg bg-accent text-sm font-light text-text-primary transition-colors duration-[120ms] hover:opacity-90'

// Sidebar.tsx:520 — layout-replace popover "Cancel"
const SIDEBAR_CANCEL_CLASSES =
  'flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-transparent text-sm font-light text-text-muted transition-colors duration-[120ms] hover:bg-bg-hover hover:text-text-primary'

// ZoneSettings.tsx:549 — "+ Add mapping"
const ADD_MAPPING_CLASSES =
  'mt-3 flex h-12 w-full cursor-pointer items-center justify-center rounded-xl border border-border-active bg-transparent text-sm font-light text-text-muted transition-colors duration-[120ms] hover:bg-bg-hover hover:text-text-primary'

// ZoneMappingCard.tsx:734 — "Apply split"
const APPLY_SPLIT_CLASSES =
  'mt-2 flex h-12 w-full cursor-pointer items-center justify-center rounded-xl border border-border-subtle bg-transparent text-sm font-light text-text-muted transition-colors duration-[120ms] hover:bg-bg-hover hover:text-text-primary'

// AccountRow.tsx guest row — "Sign in" text link
const SIGN_IN_LINK_CLASSES =
  'shrink-0 cursor-pointer text-sm font-light text-accent transition-colors duration-[120ms] hover:text-text-primary'

// ZoneMappingCard.tsx:32 — mini tab chip (axis/port/channel pickers; local fn, not exported)
function mappingTabChipClasses(active: boolean) {
  return `flex h-8 w-9 cursor-pointer items-center justify-center rounded-[calc(var(--radius-xl)-2px)] border text-xs font-light outline-none focus:outline-none focus-visible:outline-none ${
    active
      ? 'border-transparent bg-accent text-text-primary'
      : 'border-border-subtle bg-bg-active text-text-muted hover:bg-bg-hover'
  }`
}

// ZoneMappingCard.tsx:531 — mapping-type segment inside its h-11 tablist wrapper
function mappingTypeSegmentClasses(active: boolean) {
  return `flex h-8 flex-1 cursor-pointer items-center justify-center rounded-md text-xs font-light transition-colors duration-[120ms] ${
    active ? 'bg-accent text-text-primary' : 'bg-transparent text-text-muted hover:bg-bg-hover'
  }`
}

// ZoneMappingCard.tsx:297 — "+ Add" device micro chip
const MICRO_ADD_CHIP_CLASSES =
  'mt-0.5 flex h-6 shrink-0 cursor-pointer items-center rounded-md border border-border-subtle px-2 text-xs font-light text-text-muted transition-colors duration-[120ms] hover:border-accent hover:text-accent'

// DeviceToolbar.tsx:42 — settings gear
const DEVICE_GEAR_CLASSES =
  'flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors duration-[120ms] hover:bg-bg-hover hover:text-text-primary'

// Sidebar.tsx:751 — collapsed-rail "Back to library"
const SIDEBAR_BACK_CLASSES =
  'flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary'

// Sidebar.tsx:761 — collapsed-rail "Preset settings" (note: no cursor-pointer in source)
const SIDEBAR_SETTINGS_CLASSES =
  'flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors duration-[120ms] hover:bg-bg-hover hover:text-text-primary'

// AccountMenu.tsx:83 / ZoneSettings.tsx:318 — kebab trigger (closed state)
const KEBAB_TRIGGER_CLASSES =
  'flex h-8 w-10 cursor-pointer items-center justify-center rounded-lg bg-bg-active transition-colors duration-[120ms] hover:bg-bg-hover text-text-secondary'

// device/DeviceSettingsModal.tsx:51 — modal close (note: no cursor-pointer in source)
const MODAL_CLOSE_CLASSES =
  'flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-bg-hover hover:text-text-primary'

// ZoneMappingCard.tsx:513 — delete mapping icon
const MAPPING_DELETE_CLASSES =
  'flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-muted transition-colors duration-[120ms] hover:bg-bg-hover hover:text-status-error'

export function ButtonsActionsSections() {
  return (
    <>
      <SubgroupHeading label="Buttons & Actions" />

      <Section
        id="button"
        title="Button Family"
        purpose="Every distinct labelled-button treatment that ships in the product — one is a shared component, the rest are ad-hoc."
      >
        <div className="space-y-10">
          <div>
            <DemoCaption>Accent (filled) — 5 recipes</DemoCaption>
            <div className="flex flex-wrap items-end gap-8">
              <StateVariant label="Button component — Library toolbar, detail panel · COMPONENT">
                <Button icon={Plus}>New preset</Button>
              </StateVariant>
              <StateVariant label="Update Quray — Device toolbar · ad-hoc clone of Button + font-light">
                <button type="button" className={deviceUpdateButtonClassName()}>
                  Update Quray
                </button>
              </StateVariant>
              <StateVariant label="Send to Quray — bulk action bar · ad-hoc (h-12, text-sm)">
                <button type="button" className={bulkActionBarPrimaryButtonClassName()}>
                  <PaperPlaneTilt size={16} weight="regular" aria-hidden="true" />
                  Send to Quray
                </button>
              </StateVariant>
              <StateVariant label="Dialog confirm / picker Add — ConfirmDialog, AddPresetPicker · ad-hoc (h-10)">
                <button type="button" className={confirmDialogConfirmClassName()}>
                  Add
                </button>
              </StateVariant>
              <StateVariant label="Replace — Sidebar layout popover · inline (h-9, hover:opacity)">
                <button type="button" className={SIDEBAR_REPLACE_CLASSES}>
                  Replace
                </button>
              </StateVariant>
            </div>
          </div>

          <div>
            <DemoCaption>Outlined / surface — 6 recipes</DemoCaption>
            <div className="flex flex-wrap items-end gap-8">
              <StateVariant label="Outlined — Export, + New set, + Add preset, Add zone, editor toolbar · shared helper">
                <button type="button" className={libraryOutlinedButtonClassName()}>
                  <Plus size={16} weight="regular" aria-hidden="true" />
                  Add preset
                </button>
              </StateVariant>
              <StateVariant label="Remove from device — device bulk bar · outlined + error overrides">
                <button
                  type="button"
                  className={`${libraryOutlinedButtonClassName()} text-status-error hover:border-status-error`}
                >
                  <Trash size={16} weight="regular" aria-hidden="true" />
                  Remove from device
                </button>
              </StateVariant>
              <StateVariant label="Cancel — Sidebar layout popover · inline (h-9, border-subtle)">
                <button type="button" className={SIDEBAR_CANCEL_CLASSES}>
                  Cancel
                </button>
              </StateVariant>
            </div>
            <div className="mt-6 flex max-w-xs flex-col gap-4">
              <StateVariant label="Send to Quray — detail panel footer · full-width (h-12, text-lg)">
                <button type="button" className={presetDetailPanelSendToQurayButtonClassName()}>
                  Send to Quray
                </button>
              </StateVariant>
              <StateVariant label="+ Add mapping — Zone Settings · inline (rounded-xl, border-active)">
                <button type="button" className={ADD_MAPPING_CLASSES}>
                  + Add mapping
                </button>
              </StateVariant>
              <StateVariant label="Apply split — Zone Mapping Card · inline (rounded-xl, border-subtle)">
                <button type="button" className={APPLY_SPLIT_CLASSES}>
                  Apply split
                </button>
              </StateVariant>
            </div>
          </div>

          <div>
            <DemoCaption>Ghost &amp; destructive — 2 recipes</DemoCaption>
            <div className="flex flex-wrap items-end gap-8">
              <StateVariant label="Ghost — ConfirmDialog cancel · ad-hoc (h-10)">
                <button type="button" className={confirmDialogCancelClassName()}>
                  Cancel
                </button>
              </StateVariant>
              <StateVariant label="Destructive — ConfirmDialog confirm · ad-hoc (h-10, error tint)">
                <button type="button" className={confirmDialogConfirmClassName(true)}>
                  Delete
                </button>
              </StateVariant>
            </div>
          </div>

          <div>
            <DemoCaption>Text links — 6 recipes</DemoCaption>
            <div className="flex flex-wrap items-center gap-8">
              <StateVariant label="Select all — bulk bars · shared helper">
                <button type="button" className={bulkActionBarLinkClassName()}>
                  Select all 12
                </button>
              </StateVariant>
              <StateVariant label="Clear — bulk bars · hover turns error">
                <button type="button" className={bulkActionBarClearClassName()}>
                  Clear
                </button>
              </StateVariant>
              <StateVariant label="Import — Library toolbar · text-lg + icon">
                <button type="button" className={libraryToolbarImportClassName()}>
                  <DownloadSimple size={18} weight="regular" className="shrink-0" aria-hidden="true" />
                  Import
                </button>
              </StateVariant>
              <StateVariant label="Undo — Toast action · underlined">
                <button type="button" className={toastActionClassName()}>
                  Undo
                </button>
              </StateVariant>
              <StateVariant label="Sign in — guest account row · inline accent link">
                <button type="button" className={SIGN_IN_LINK_CLASSES}>
                  Sign in
                </button>
              </StateVariant>
            </div>
            <div className="mt-6 max-w-xs">
              <StateVariant label="Create new set — Set Picker · accent palette row">
                <button type="button" className={commandPaletteCreateActionClassName()}>
                  <Plus size={16} weight="regular" aria-hidden="true" />
                  Create new set
                </button>
              </StateVariant>
            </div>
          </div>

          <div>
            <DemoCaption>Editor micro-controls — 3 recipes</DemoCaption>
            <div className="flex flex-wrap items-end gap-8">
              <StateVariant label="Mini tab chip — axis/port pickers, Zone Mapping Card · inline (active + rest)">
                <div className="flex gap-1">
                  <button type="button" className={mappingTabChipClasses(true)}>
                    Y
                  </button>
                  <button type="button" className={mappingTabChipClasses(false)}>
                    X
                  </button>
                </div>
              </StateVariant>
              <StateVariant label="Mapping-type segment — Zone Mapping Card · inline tablist">
                <div className="flex h-11 w-56 items-center gap-1 rounded-lg border border-border-subtle bg-bg-active p-1">
                  <button type="button" className={mappingTypeSegmentClasses(true)}>
                    Note
                  </button>
                  <button type="button" className={mappingTypeSegmentClasses(false)}>
                    CC
                  </button>
                  <button type="button" className={mappingTypeSegmentClasses(false)}>
                    CV
                  </button>
                </div>
              </StateVariant>
              <StateVariant label="+ Add device chip — MIDI device search · inline (h-6)">
                <button type="button" className={MICRO_ADD_CHIP_CLASSES}>
                  + Add
                </button>
              </StateVariant>
            </div>
          </div>
        </div>
        <UsageNote>
          Audit result: the product ships <Code>33</Code> distinct button class recipes
          across this section and Icon Button Family below — <Code>2</Code> backed by shared
          components (<Code>Button</Code>, <Code>IconButton</Code>), <Code>16</Code> reached
          through exported className helpers, and <Code>15</Code> written inline in their
          host component. "Update Quray" is a copy of Button's classes with font-weight
          overrides rather than the component itself; three different accent recipes exist
          at h-12/h-10/h-9 with three different hover mechanisms (brightness, brightness,
          opacity). Consolidating these into <Code>Button</Code> variants is an identified
          refactor — this section documents the fragmentation deliberately. Excluded here
          because they are documented as their own idioms: Filter Button, toggles,
          checkboxes, segmented controls, stepper (Inputs &amp; Selection) · tabs, view
          toggle, nav items (Navigation) · status pill (Status &amp; Badges) · menu rows,
          palette rows (Context Menus, pickers) · sort headers, drag handles (Preset Row) ·
          setup rows (Patterns → Sidebar) · color swatches (Zone Settings) · backdrop
          scrims.
        </UsageNote>
      </Section>

      <Section
        id="icon-button"
        title="Icon Button Family"
        purpose="Every icon-only button treatment in the product — one shared component, twelve ad-hoc recipes."
      >
        <div className="space-y-10">
          <div>
            <DemoCaption>Bordered — the shared component</DemoCaption>
            <div className="flex flex-wrap items-end gap-8">
              <StateVariant label="IconButton (48px) — Library toolbar · COMPONENT">
                <IconButton icon={Star} aria-label="Favourite" />
              </StateVariant>
              <StateVariant label="Hover">
                <button
                  type="button"
                  className={squareIconButtonClassName(true)}
                  aria-label="Favourite hover preview"
                >
                  <Star size={20} weight="regular" className="text-text-muted" aria-hidden="true" />
                </button>
              </StateVariant>
            </div>
          </div>

          <div>
            <DemoCaption>Filled pods (bg-hover) — row and panel actions</DemoCaption>
            <div className="flex flex-wrap items-end gap-8">
              <StateVariant label="Row action (32px) — open in editor, kebab triggers · shared helper">
                <button type="button" className={presetRowActionButtonClassName()} aria-label="Open in editor">
                  <ArrowSquareOut size={18} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Row destructive (32px) — remove from set · hover error">
                <button type="button" className={presetRowRemoveFromSetButtonClassName()} aria-label="Remove from set">
                  <Trash size={18} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Panel footer (40px) — duplicate, rename, export · shared helper">
                <button type="button" className={presetDetailPanelFooterIconButtonClassName()} aria-label="Export">
                  <DownloadSimple size={18} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Panel delete (40px) — hover uses text-red-400, not the status token">
                <button type="button" className={presetDetailPanelFooterDeleteButtonClassName()} aria-label="Delete">
                  <Trash size={18} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Panel close (32px) — absolute-anchored · shown in a relative box">
                <div className="relative h-16 w-24 rounded-lg border border-border">
                  <button type="button" className={presetDetailPanelCloseButtonClassName()} aria-label="Close">
                    <X size={16} weight="regular" aria-hidden="true" />
                  </button>
                </div>
              </StateVariant>
              <StateVariant label="Kebab trigger (32×40px) — account row, zone settings · inline ×2">
                <button type="button" className={KEBAB_TRIGGER_CLASSES} aria-label="Menu">
                  <DotsThree size={20} weight="bold" aria-hidden="true" />
                </button>
              </StateVariant>
            </div>
          </div>

          <div>
            <DemoCaption>Ghost (no fill until hover) — toolbar and chrome</DemoCaption>
            <div className="flex flex-wrap items-end gap-8">
              <StateVariant label="Bare favourite (32px) — preset rows · no pod">
                <button type="button" className={presetRowFavouriteButtonClassName()} aria-label="Favourite">
                  <Star size={18} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Device gear (28px) — Device toolbar · inline">
                <button type="button" className={DEVICE_GEAR_CLASSES} aria-label="Device settings">
                  <GearSix size={18} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Modal close (32px) — Device settings modal · inline, missing cursor-pointer">
                <button type="button" className={MODAL_CLOSE_CLASSES} aria-label="Close">
                  <X size={16} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Sidebar back (40px) — collapsed rail · inline, hover bg-active">
                <button type="button" className={SIDEBAR_BACK_CLASSES} aria-label="Back to library">
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Sidebar settings (36px) — collapsed rail · inline, missing cursor-pointer">
                <button type="button" className={SIDEBAR_SETTINGS_CLASSES} aria-label="Preset settings">
                  <GearSix size={18} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
              <StateVariant label="Delete mapping (32px) — Zone Mapping Card · inline, hover error">
                <button type="button" className={MAPPING_DELETE_CLASSES} aria-label="Delete mapping">
                  <Trash size={16} weight="regular" aria-hidden="true" />
                </button>
              </StateVariant>
            </div>
          </div>
        </div>
        <UsageNote>
          13 icon-button recipes at five sizes (28/32/36/40/48px) with three fill idioms
          (border, bg-hover pod, ghost) and inconsistent hover fills (bg-hover vs
          bg-hover-strong vs bg-active). Two ship without <Code>cursor-pointer</Code>{' '}
          (Sidebar settings, Device-settings modal close) and the panel delete hover uses
          Tailwind's <Code>text-red-400</Code> instead of <Code>--color-status-error</Code>{' '}
          — flagged, not fixed here. Counted in the audit total in Button Family above.
        </UsageNote>
      </Section>

      <Section
        id="favourites-toggle"
        density="compact"
        title="Favourites Toggle"
        purpose="Star toggle in the Library toolbar that filters the list to favourites only."
      >
        <div className="flex flex-wrap items-end gap-6">
          <StateVariant label="Off">
            <FavouritesToggleButton active={false} onToggle={() => undefined} />
          </StateVariant>
          <StateVariant label="Hover">
            <button
              type="button"
              className={favouritesToggleClassName('hover')}
              aria-label="Favourites hover preview"
            >
              <Star size={20} weight="fill" className="text-text-muted" aria-hidden="true" />
            </button>
          </StateVariant>
          <StateVariant label="Active">
            <FavouritesToggleButton active onToggle={() => undefined} />
          </StateVariant>
        </div>
        <UsageNote>
          48×48px on the Icon Button base · outline star at rest · filled on hover or while
          the filter is on · props: <Code>active</Code>, <Code>onToggle</Code> ·{' '}
          <Code>aria-pressed</Code> reflects state.
        </UsageNote>
      </Section>
    </>
  )
}
