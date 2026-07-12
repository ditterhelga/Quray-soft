import { Plus, Star } from '@phosphor-icons/react'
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
import {
  Code,
  DemoCaption,
  Section,
  StateVariant,
  SubgroupHeading,
  UsageNote,
} from '../lib'

export function ButtonsActionsSections() {
  return (
    <>
      <SubgroupHeading label="Buttons & Actions" />

      <Section
        id="button"
        density="compact"
        title="Button"
        purpose="Primary call to action — one per toolbar (New preset, Update Quray) — plus the other button styles that ship in the product."
      >
        <div className="space-y-10">
          <div>
            <DemoCaption>Component states (Button, variant="primary")</DemoCaption>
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
          </div>

          <div>
            <DemoCaption>Button styles found in the product</DemoCaption>
            <div className="flex flex-wrap items-end gap-8">
              <StateVariant label="Primary (Button component)">
                <Button icon={Plus}>New preset</Button>
              </StateVariant>
              <StateVariant label="Ghost (ConfirmDialog cancel)">
                <button type="button" className={confirmDialogCancelClassName()}>
                  Cancel
                </button>
              </StateVariant>
              <StateVariant label="Destructive (ConfirmDialog confirm)">
                <button type="button" className={confirmDialogConfirmClassName(true)}>
                  Delete
                </button>
              </StateVariant>
            </div>
          </div>
        </div>
        <UsageNote>
          <Code>Button</Code>: accent fill · 48px height · rounded-lg · optional Phosphor{' '}
          <Code>icon</Code> · single <Code>variant="primary"</Code> · forwards native button
          props (onClick, disabled, type…) · hover brightens the fill, disabled drops to 50%
          opacity. The ghost and destructive styles exist only as inline implementations in
          ConfirmDialog (<Code>confirmDialogCancelClassName</Code> /{' '}
          <Code>confirmDialogConfirmClassName</Code>, 40px height), not as Button variants —
          candidates for consolidating into the shared <Code>Button</Code> component. The
          dialog's non-destructive confirm is the same accent style at 40px. Icon Button is
          documented next; Filter Button lives under Inputs &amp; Selection because it is a
          dropdown trigger, not an action button.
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
