export type TocItem = { id: string; label: string }

export type TocGroup = {
  /** Optional functional subgroup label (rendered in the sidebar and as a SubgroupHeading). */
  label?: string
  items: TocItem[]
}

export type TocCategory = {
  label: string
  description: string
  groups: TocGroup[]
}

/**
 * Single source of truth for the styleguide's structure. The sidebar tree,
 * scroll-spy id list, and category headings all derive from this — every item
 * id must have a matching <Section id> rendered by the section files.
 */
export const TOC: TocCategory[] = [
  {
    label: 'Foundations',
    description:
      'Design tokens resolved live from tokens.css — color, type scale, spacing, and radii. Everything below is built from these.',
    groups: [
      {
        items: [
          { id: 'colors', label: 'Colors' },
          { id: 'typography', label: 'Typography' },
          { id: 'spacing', label: 'Spacing' },
          { id: 'radii', label: 'Radii' },
        ],
      },
    ],
  },
  {
    label: 'Components',
    description:
      'Reusable primitives grouped by function, each rendered from the real product component. Usage notes call out the props and variants that exist and any rule worth knowing.',
    groups: [
      {
        label: 'Buttons & Actions',
        items: [
          { id: 'button', label: 'Button Family' },
          { id: 'icon-button', label: 'Icon Button Family' },
          { id: 'favourites-toggle', label: 'Favourites Toggle' },
        ],
      },
      {
        label: 'Inputs & Selection',
        items: [
          { id: 'search-field', label: 'Search Field' },
          { id: 'filter-button', label: 'Filter Button' },
          { id: 'filter-dropdown', label: 'Filter Dropdown' },
          { id: 'active-filter-bar', label: 'Active Filter Bar' },
          { id: 'filters-row', label: 'Filters Row' },
          { id: 'selection-checkbox', label: 'Selection Checkbox' },
          { id: 'toggle-switch', label: 'Toggle Switch' },
          { id: 'segmented-control', label: 'Segmented Control' },
          { id: 'stepper-input', label: 'Stepper Input' },
        ],
      },
      {
        label: 'Status & Badges',
        items: [
          { id: 'status-pill', label: 'Status Pill' },
          { id: 'status-chip', label: 'Status Chip' },
          { id: 'badges', label: 'Badges & Chips' },
        ],
      },
      {
        label: 'Feedback & Overlays',
        items: [
          { id: 'tooltip', label: 'Tooltip' },
          { id: 'toast', label: 'Toast' },
          { id: 'confirm-dialog', label: 'Confirm Dialog' },
        ],
      },
      {
        label: 'Navigation',
        items: [
          { id: 'tabs', label: 'Tabs' },
          { id: 'view-toggle', label: 'View Toggle' },
          { id: 'nav-item', label: 'Nav Item' },
          { id: 'divider', label: 'Divider' },
        ],
      },
      {
        label: 'Context Menus',
        items: [
          { id: 'preset-kebab-menu', label: 'Preset Kebab Menu' },
          { id: 'set-kebab-menu', label: 'Set Kebab Menu' },
          { id: 'zone-context-menu', label: 'Zone Context Menu' },
        ],
      },
    ],
  },
  {
    label: 'States',
    description:
      'Whole-flow state machines shown side by side — selection states across toolbar, header, and rows. Per-component states (hover, disabled, active) are shown inline within each component entry above.',
    groups: [
      {
        items: [{ id: 'bulk-selection', label: 'Bulk Selection' }],
      },
    ],
  },
  {
    label: 'Patterns',
    description:
      'Composed examples — multiple components working together as they appear in the real Library, Device, and Editor screens.',
    groups: [
      {
        label: 'Library',
        items: [
          { id: 'preset-row', label: 'Preset Row' },
          { id: 'set-row', label: 'Set Row' },
          { id: 'fan-visualization', label: 'Fan Visualization' },
          { id: 'preset-detail-panel', label: 'Preset Detail Panel' },
          { id: 'set-picker', label: 'Set Picker' },
          { id: 'add-preset-picker', label: 'Add Preset Picker' },
        ],
      },
      {
        label: 'Device',
        items: [
          { id: 'device-screen', label: 'Device Screen' },
          { id: 'device-page', label: 'Device Page' },
        ],
      },
      {
        label: 'Editor',
        items: [
          { id: 'fan-canvas', label: 'Fan Canvas' },
          { id: 'zone-mapping-card', label: 'Zone Mapping Card' },
          { id: 'zone-settings', label: 'Zone Settings' },
          { id: 'editor-layout', label: 'Editor Layout' },
          { id: 'fan-geometry', label: 'Fan Geometry' },
        ],
      },
      {
        label: 'Sidebar',
        items: [
          { id: 'preset-setup-row', label: 'Preset Setup Row' },
          { id: 'account-row', label: 'Account Row' },
        ],
      },
    ],
  },
  {
    label: 'Process',
    description:
      'Notes on where the prototype intentionally diverges from production — read before extending these screens.',
    groups: [
      {
        items: [{ id: 'process-notes', label: 'Process Notes' }],
      },
    ],
  },
]

export function allTocIds(categories: TocCategory[] = TOC): string[] {
  return categories.flatMap((category) =>
    category.groups.flatMap((group) => group.items.map((item) => item.id)),
  )
}
