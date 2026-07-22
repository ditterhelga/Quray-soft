import { useId, useState } from 'react'
import {
  PresetKebabMenu,
  PresetKebabMenuPanel,
  presetKebabMenuPanelSurfaceClassName,
  type PresetKebabMenuVariant,
} from '@/components/library/PresetKebabMenu'
import {
  SetKebabMenu,
  SetKebabMenuPanel,
  setKebabMenuPanelSurfaceClassName,
} from '@/components/library/SetKebabMenu'
import {
  ZoneContextMenu,
  useZoneContextMenuId,
} from '@/components/editor/ZoneContextMenu'
import { Code, DemoCaption, Section, SubgroupHeading, UsageNote } from '../lib'

function PresetKebabPanelDemo({
  title,
  presetId,
  variant = 'library',
}: {
  title: string
  presetId: string
  variant?: PresetKebabMenuVariant
}) {
  const menuId = useId()

  return (
    <div>
      <DemoCaption>{title}</DemoCaption>
      <PresetKebabMenuPanel
        menuId={menuId}
        presetId={presetId}
        variant={variant}
        className={presetKebabMenuPanelSurfaceClassName()}
      />
    </div>
  )
}

function SetKebabPanelDemo({ title, setId }: { title: string; setId: string }) {
  const menuId = useId()

  return (
    <div>
      <DemoCaption>{title}</DemoCaption>
      <SetKebabMenuPanel
        menuId={menuId}
        setId={setId}
        className={setKebabMenuPanelSurfaceClassName()}
      />
    </div>
  )
}

function ZoneContextMenuDemo() {
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const menuId = useZoneContextMenuId()
  const [locked, setLocked] = useState(false)
  const [active, setActive] = useState(true)

  return (
    <>
      <button
        type="button"
        onClick={(event) => setMenu({ x: event.clientX, y: event.clientY })}
        onContextMenu={(event) => {
          event.preventDefault()
          setMenu({ x: event.clientX, y: event.clientY })
        }}
        className="flex h-32 w-full items-center justify-center rounded-lg border border-dashed border-border-subtle bg-bg-active text-sm font-light text-text-muted transition-colors duration-[120ms] hover:bg-bg-row-hover"
      >
        Click or right-click to open the zone menu
      </button>
      <ZoneContextMenu
        open={menu !== null}
        x={menu?.x ?? 0}
        y={menu?.y ?? 0}
        menuId={menuId}
        mode="full"
        canPaste={false}
        isLocked={locked}
        isActive={active}
        onCopyZone={() => undefined}
        onPasteZone={() => undefined}
        onDuplicate={() => undefined}
        onDelete={() => undefined}
        onToggleLocked={() => setLocked((value) => !value)}
        onToggleActive={() => setActive((value) => !value)}
        onClose={() => setMenu(null)}
      />
    </>
  )
}

export function ContextMenusSections() {
  return (
    <>
      <SubgroupHeading label="Context Menus" />

      <Section
        id="preset-kebab-menu"
        title="Preset Kebab Menu"
        purpose="Overflow menu on every preset row — library and explore variants."
      >
        <div className="flex flex-wrap items-start gap-10">
          <PresetKebabPanelDemo title="Library variant" presetId="styleguide" />
          <PresetKebabPanelDemo
            title="Explore variant"
            presetId="styleguide-explore"
            variant="explore"
          />
        </div>
        <div className="mt-10">
          <DemoCaption>Interactive</DemoCaption>
          <div className="inline-flex items-center rounded-lg border border-border bg-bg-active px-4 py-3">
            <PresetKebabMenu presetId="styleguide" />
          </div>
        </div>
        <UsageNote>
          Click kebab to open · portal-anchored dropdown · flips upward near the viewport
          bottom · same positioning as Library rows · library variant includes Open in
          editor, Version history, Rename (inline edit in the row, no modal) and Duplicate;
          explore variant swaps to Add to library / Open in editor / Export ·{' '}
          <Code>variant</Code> = "library" | "explore".
        </UsageNote>
      </Section>

      <Section
        id="set-kebab-menu"
        title="Set Kebab Menu"
        purpose="Overflow menu on set rows."
      >
        <div className="flex flex-wrap items-start gap-10">
          <SetKebabPanelDemo title="Panel" setId="styleguide-set" />
        </div>
        <div className="mt-10">
          <DemoCaption>Interactive</DemoCaption>
          <div className="inline-flex items-center rounded-lg border border-border bg-bg-active px-4 py-3">
            <SetKebabMenu setId="styleguide-set" />
          </div>
        </div>
        <UsageNote>
          Same portal/flip behavior as the preset kebab · set-level actions (add presets,
          send, export, duplicate, rename, delete).
        </UsageNote>
      </Section>

      <Section
        id="zone-context-menu"
        title="Zone Context Menu"
        purpose="Right-click menu for a zone on the editor canvas."
      >
        <div className="max-w-xl">
          <ZoneContextMenuDemo />
        </div>
        <UsageNote>
          Portal-rendered at fixed cursor coordinates · items: Duplicate · Delete (error
          color) · Lock/Unlock · Activate/Deactivate (labels flip on{' '}
          <Code>isLocked</Code>/<Code>isActive</Code>) · closes on outside-click or Escape ·
          in the app it is driven by <Code>EditorZoneOverlays</Code> off the editor zones
          context.
        </UsageNote>
      </Section>
    </>
  )
}
