import { useState } from 'react'
import LibraryIcon from '@/assets/icons/Library-icon.svg?react'
import { navLinkClass } from '@/components/layout/NavItem'
import { tabClassName, tabGroupClassName } from '@/components/ui/Tab'
import {
  LibraryViewToggle,
  type ListView,
} from '@/components/library/LibraryViewToggle'
import { Divider } from '@/components/ui/Divider'
import { Code, Section, StateVariant, SubgroupHeading, UsageNote } from '../lib'

function NavItemDemo({
  state,
  label,
}: {
  state: 'default' | 'active' | 'hover'
  label: string
}) {
  const isActive = state === 'active'
  const base = navLinkClass(isActive, false)
  const className =
    state === 'hover'
      ? `${base} border-transparent bg-white/[0.04] text-text-secondary`
      : base

  return (
    <StateVariant label={label}>
      <div className={className}>
        {isActive && (
          <span
            className="absolute -left-px top-1/2 h-[28px] w-[3px] -translate-y-1/2 bg-accent"
            aria-hidden="true"
          />
        )}
        <LibraryIcon className="shrink-0" aria-hidden="true" />
        <span>Library</span>
      </div>
    </StateVariant>
  )
}

function ViewToggleDemo() {
  const [view, setView] = useState<ListView>('presets')

  return (
    <div className="flex flex-wrap items-end gap-8">
      <StateVariant label="Interactive">
        <LibraryViewToggle value={view} onChange={setView} />
      </StateVariant>
      <StateVariant label="Sets active (+ New set link)">
        <LibraryViewToggle value="sets" onChange={() => undefined} onNewSet={() => undefined} />
      </StateVariant>
    </div>
  )
}

export function NavigationSections() {
  return (
    <>
      <SubgroupHeading label="Navigation" />

      <Section
        id="tabs"
        density="compact"
        title="Tabs"
        purpose="Underline page tabs switching between My Library and Explore."
      >
        <div className={tabGroupClassName()}>
          <span className={tabClassName(true)}>My library</span>
          <span className={tabClassName(false)}>Explore presets</span>
        </div>
        <UsageNote>
          Underline tabs at text-xl · 48px row height · accent underline positioned
          absolutely (does not shift text) · inactive secondary, font-light, hover brightens
          to primary · the <Code>Tab</Code> component wraps a router <Code>NavLink</Code>;
          <Code>tabClassName(active)</Code> exposes the styling for non-router use.
        </UsageNote>
      </Section>

      <Section
        id="view-toggle"
        density="compact"
        title="View Toggle"
        purpose="Presets/Sets switch above the library table."
      >
        <ViewToggleDemo />
        <UsageNote>
          Segmented control · 48px outer rounded-lg · 6px padding · gap-1 between segments ·
          active segment bg-accent rounded-md (4px) · inactive hover bg-hover · "+ New set"
          text link (text-secondary, text-base, medium) appears to the right only when Sets
          is active and <Code>onNewSet</Code> is passed.
        </UsageNote>
      </Section>

      <Section
        id="nav-item"
        density="compact"
        title="Nav Item"
        purpose="Sidebar navigation entry (Library, My Quray, Editor)."
      >
        <div className="flex max-w-xs flex-col gap-6">
          <NavItemDemo state="default" label="Default" />
          <NavItemDemo state="active" label="Active" />
          <NavItemDemo state="hover" label="Hover" />
        </div>
        <UsageNote>
          <Code>navLinkClass(isActive, isCollapsed)</Code> — active adds a 3px accent rail
          on the left edge and a bg-active surface; hover brightens text with a faint tint ·
          icon + label, collapses to icon-only in the collapsed sidebar.
        </UsageNote>
      </Section>

      <Section
        id="divider"
        density="compact"
        title="Divider"
        purpose="Gradient hairline separator between chrome regions."
      >
        <div className="max-w-xl py-4">
          <Divider />
        </div>
        <UsageNote>
          1px full-width separator with a border-subtle gradient that fades at both ends
          (<Code>role="separator"</Code>). Used under the Header, in the Sidebar, and
          between Zone Settings sections.
        </UsageNote>
      </Section>
    </>
  )
}
