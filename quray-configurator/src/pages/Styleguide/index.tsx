import { useEffect, useMemo, useState } from 'react'
import { CaretDown, CaretRight, MagnifyingGlass, X } from '@phosphor-icons/react'
import { Divider } from '@/components/ui/Divider'
import { GroupHeading } from './lib'
import { TOC, allTocIds, type TocCategory } from './toc'
import { FoundationsSections } from './sections/Foundations'
import { ButtonsActionsSections } from './sections/ButtonsActions'
import { InputsSelectionSections } from './sections/InputsSelection'
import { StatusBadgesSections } from './sections/StatusBadges'
import { FeedbackOverlaysSections } from './sections/FeedbackOverlays'
import { NavigationSections } from './sections/Navigation'
import { ContextMenusSections } from './sections/ContextMenus'
import { StatesSections } from './sections/States'
import { PatternsLibrarySections } from './sections/PatternsLibrary'
import { PatternsDeviceSections } from './sections/PatternsDevice'
import { PatternsEditorSections } from './sections/PatternsEditor'
import { PatternsSidebarSections } from './sections/PatternsSidebar'
import { ProcessSections } from './sections/Process'

function filterCategories(categories: TocCategory[], query: string): TocCategory[] {
  const q = query.trim().toLowerCase()
  if (!q) return categories

  return categories
    .map((category) => ({
      ...category,
      groups: category.groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => item.label.toLowerCase().includes(q)),
        }))
        .filter((group) => group.items.length > 0),
    }))
    .filter((category) => category.groups.length > 0)
}

function SidebarNav({ activeId }: { activeId: string }) {
  const [query, setQuery] = useState('')
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const filtering = query.trim().length > 0

  const visible = useMemo(() => filterCategories(TOC, query), [query])

  function toggleCategory(label: string) {
    setCollapsed((current) => ({ ...current, [label]: !current[label] }))
  }

  return (
    <nav
      className="sticky top-10 hidden max-h-[calc(100vh-5rem)] w-[264px] shrink-0 self-start overflow-y-auto pb-4 md:block"
      aria-label="Styleguide sections"
    >
      <div className="mb-6 flex h-9 items-center gap-2 rounded-md border border-border bg-bg-base px-3">
        <MagnifyingGlass size={14} className="shrink-0 text-text-muted" aria-hidden="true" />
        <input
          type="text"
          role="searchbox"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter sections…"
          aria-label="Filter styleguide sections"
          className="min-w-0 flex-1 bg-transparent text-sm font-light text-text-primary outline-none placeholder:text-text-muted"
        />
        {filtering && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="shrink-0 cursor-pointer text-text-muted transition-colors duration-[120ms] hover:text-text-primary"
            aria-label="Clear filter"
          >
            <X size={12} weight="regular" aria-hidden="true" />
          </button>
        )}
      </div>

      {visible.length === 0 && (
        <p className="px-3 text-sm font-light text-text-muted">No matches</p>
      )}

      {visible.map((category) => {
        // While filtering, collapse state is ignored so matches stay visible.
        const isCollapsed = !filtering && Boolean(collapsed[category.label])

        return (
          <div key={category.label} className="mb-5 last:mb-0">
            <button
              type="button"
              onClick={() => toggleCategory(category.label)}
              aria-expanded={!isCollapsed}
              className="mb-2 flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-1 text-xs font-medium uppercase tracking-wide text-text-muted transition-colors duration-[120ms] hover:text-text-secondary"
            >
              {category.label}
              {isCollapsed ? (
                <CaretRight size={12} weight="regular" aria-hidden="true" />
              ) : (
                <CaretDown size={12} weight="regular" aria-hidden="true" />
              )}
            </button>

            {!isCollapsed &&
              category.groups.map((group, groupIndex) => (
                <div key={group.label ?? groupIndex} className="mb-3 last:mb-0">
                  {group.label && (
                    <p className="mb-1 px-3 text-xs font-light uppercase tracking-wider text-text-muted opacity-60">
                      {group.label}
                    </p>
                  )}
                  <ul className="flex flex-col gap-0.5">
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`block rounded-md py-1.5 text-sm transition-colors duration-[120ms] ${
                            group.label ? 'pl-6 pr-3' : 'px-3'
                          } ${
                            activeId === item.id
                              ? 'bg-bg-active font-medium text-text-primary'
                              : 'font-light text-text-secondary hover:text-text-primary'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        )
      })}
    </nav>
  )
}

export function Styleguide() {
  const sectionIds = useMemo(() => allTocIds(), [])
  const [activeId, setActiveId] = useState<string>(sectionIds[0])

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [sectionIds])

  return (
    <div className="min-h-screen bg-bg-base text-text-primary">
      <div className="flex items-start gap-10 py-16 pl-8 pr-12 lg:gap-12 lg:py-20 lg:pl-10 lg:pr-16">
        <SidebarNav activeId={activeId} />

        <main className="flex-1 space-y-16 overflow-visible">
          <header>
            <h1 className="text-3xl font-medium text-text-primary">Quray Design System</h1>
            <p className="mt-2 text-lg font-light text-text-secondary">
              Living component reference — every example renders the real product component.
            </p>
            <p className="mt-1 text-sm font-light text-text-muted">
              Foundations → Components → States → Patterns · use the sidebar filter to find
              any entry.
            </p>
            <div className="mt-8">
              <Divider />
            </div>
          </header>

          <GroupHeading label={TOC[0].label} description={TOC[0].description} />
          <FoundationsSections />

          <GroupHeading label={TOC[1].label} description={TOC[1].description} />
          <ButtonsActionsSections />
          <InputsSelectionSections />
          <StatusBadgesSections />
          <FeedbackOverlaysSections />
          <NavigationSections />
          <ContextMenusSections />

          <GroupHeading label={TOC[2].label} description={TOC[2].description} />
          <StatesSections />

          <GroupHeading label={TOC[3].label} description={TOC[3].description} />
          <PatternsLibrarySections />
          <PatternsDeviceSections />
          <PatternsEditorSections />
          <PatternsSidebarSections />

          <GroupHeading label={TOC[4].label} description={TOC[4].description} />
          <ProcessSections />
        </main>
      </div>
    </div>
  )
}
