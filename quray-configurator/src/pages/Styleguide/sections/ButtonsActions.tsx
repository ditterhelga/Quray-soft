import { Plus, Star } from '@phosphor-icons/react'
import { Button } from '@/components/ui/Button'
import { IconButton, squareIconButtonClassName } from '@/components/ui/IconButton'
import {
  FavouritesToggleButton,
  favouritesToggleClassName,
} from '@/components/ui/FavouritesToggleButton'
import { Code, Section, StateVariant, SubgroupHeading, UsageNote } from '../lib'

export function ButtonsActionsSections() {
  return (
    <>
      <SubgroupHeading label="Buttons & Actions" />

      <Section
        id="button"
        density="compact"
        title="Button"
        purpose="Primary call to action — one per toolbar (New preset, Update Quray)."
      >
        <div className="flex flex-wrap items-end gap-8">
          <StateVariant label="Default">
            <Button icon={Plus}>New preset</Button>
          </StateVariant>
          <StateVariant label="Hover (interactive)">
            <Button icon={Plus}>New preset</Button>
          </StateVariant>
          <StateVariant label="Disabled">
            <Button icon={Plus} disabled>
              New preset
            </Button>
          </StateVariant>
        </div>
        <UsageNote>
          Accent fill · 48px height · rounded-lg · optional Phosphor{' '}
          <Code>icon</Code> · single <Code>variant="primary"</Code> today — no secondary
          button variant exists in the product · forwards native button props (onClick,
          disabled, type…) · hover brightens the fill, disabled drops to 50% opacity.
        </UsageNote>
      </Section>

      <Section
        id="icon-button"
        density="compact"
        title="Icon Button"
        purpose="48px square icon-only action on the shared square-button base."
      >
        <div className="flex flex-wrap items-end gap-8">
          <StateVariant label="Default">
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
        <UsageNote>
          <Code>squareIconButtonClassName</Code> — rounded-lg · border-border · bg-base →
          bg-hover on hover · muted 20px icon. Shared base for{' '}
          <Code>FavouritesToggleButton</Code> and the Preset Detail Panel footer actions.
          Defaults to a Star; pass any Phosphor <Code>icon</Code> and an{' '}
          <Code>aria-label</Code> (required).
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
