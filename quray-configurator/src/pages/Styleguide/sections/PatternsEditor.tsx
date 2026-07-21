import { useCallback, useState } from 'react'
import { FanCanvas } from '@/components/editor/FanCanvas'
import {
  ZoneMappingCard,
  createStyleguideMapping,
} from '@/components/editor/ZoneMappingCard'
import { ZoneSettings } from '@/components/editor/ZoneSettings'
import { applyMappingTypeChange } from '@/components/editor/zoneMappings'
import { EditorZonesProvider, useEditorZones } from '@/context/EditorZonesContext'
import type { EditorZone, GesturePosition } from '@/types'
import { Code, DemoCaption, Section, SubgroupHeading, UsageNote } from '../lib'

const STYLEGUIDE_EDITOR_ZONES: EditorZone[] = [
  {
    id: 'sg-z1',
    name: 'Filter Sweep',
    color: '#5B8EE6',
    type: 'CC',
    active: true,
    locked: false,
    position: [true, 0.0, 0.2, 0.25, 0.9],
    mappings: [{
      id: 'sg-z1-m1',
      type: 'CC',
      channel: 1,
      axis: 'Y',
      cc: 74,
      singleValue: false,
      bottom: 0,
      top: 127,
    }],
  },
  {
    id: 'sg-z2',
    name: 'Root Note',
    color: '#7BB15B',
    type: 'Note',
    active: true,
    locked: false,
    position: [true, 0.25, 0.3, 0.55, 1.0],
    mappings: [{
      id: 'sg-z2-m1',
      type: 'Note',
      channel: 1,
      axis: 'Y',
      rootNote: 'C',
      octave: 4,
      split: { enabled: false, mode: 'Linear', xDivisions: 4, yDivisions: 1 },
    }],
  },
  {
    id: 'sg-z3',
    name: 'Sub Octave',
    color: '#CC9F2C',
    type: 'Note',
    active: true,
    locked: false,
    position: [true, 0.55, 0.1, 0.8, 0.85],
    mappings: [{
      id: 'sg-z3-m1',
      type: 'Note',
      channel: 1,
      axis: 'Y',
      rootNote: 'C',
      octave: 3,
      split: { enabled: false, mode: 'Linear', xDivisions: 4, yDivisions: 1 },
    }],
  },
  {
    id: 'sg-z4',
    name: 'Unmapped',
    color: '#8D95B2',
    type: null,
    active: true,
    locked: false,
    position: [true, 0.8, 0.2, 1.0, 0.7],
    mappings: [],
  },
]

function FanCanvasDemo({
  zones,
  selectedZoneId,
  drawMode,
  onZoneSelect,
  onZoneCreate,
  onZoneUpdate,
}: {
  zones: EditorZone[]
  selectedZoneId: string | null
  drawMode: boolean
  onZoneSelect: (id: string | null) => void
  onZoneCreate: (position: GesturePosition) => void
  onZoneUpdate: (id: string, position: GesturePosition) => void
}) {
  return (
    <div className="h-full min-h-[360px] w-full">
      <FanCanvas
        zones={zones}
        selectedZoneId={selectedZoneId}
        drawMode={drawMode}
        onZoneSelect={onZoneSelect}
        onZoneCreate={onZoneCreate}
        onZoneUpdate={onZoneUpdate}
      />
    </div>
  )
}

function ZoneMappingCardDemo() {
  const [mapping, setMapping] = useState(() =>
    createStyleguideMapping({ id: 'sg-mapping-demo', type: 'CC', cc: 74, axis: 'Y' }),
  )
  const [isOpen, setIsOpen] = useState(true)

  const [splitMapping, setSplitMapping] = useState(() =>
    createStyleguideMapping({
      id: 'sg-mapping-split',
      type: 'Note',
      rootNote: 'C',
      octave: 4,
      split: { enabled: true, mode: 'Linear', xDivisions: 4, yDivisions: 1 },
    }),
  )
  const [splitOpen, setSplitOpen] = useState(true)

  return (
    <EditorZonesProvider>
      <div className="max-w-sm space-y-3">
        <ZoneMappingCard
          mapping={mapping}
          isOpen={isOpen}
          onToggle={() => setIsOpen((value) => !value)}
          onUpdate={(patch) => setMapping((current) => ({ ...current, ...patch }))}
          onTypeChange={(type) =>
            setMapping((current) => applyMappingTypeChange(current, type))
          }
          onDelete={() => setIsOpen(false)}
        />
        <ZoneMappingCard
          mapping={splitMapping}
          isOpen={splitOpen}
          onToggle={() => setSplitOpen((v) => !v)}
          onUpdate={(patch) => setSplitMapping((current) => ({ ...current, ...patch }))}
          onTypeChange={(type) =>
            setSplitMapping((current) => applyMappingTypeChange(current, type))
          }
          onDelete={() => setSplitOpen(false)}
          presetScale="Natural Minor"
          presetRoot="A"
        />
      </div>
    </EditorZonesProvider>
  )
}

function ZoneSettingsDemoInner({
  selectedZoneId,
  className = '',
}: {
  selectedZoneId: string | null
  className?: string
}) {
  const { zones, setZones } = useEditorZones()

  const onZonePatch = useCallback((
    id: string,
    patch: Partial<Pick<EditorZone, 'name' | 'color' | 'type' | 'active' | 'locked'>>,
  ) => {
    setZones((prev) => prev.map((zone) => (zone.id === id ? { ...zone, ...patch } : zone)))
  }, [setZones])

  return (
    <div className={`flex min-h-0 flex-1 flex-col ${className}`.trim()}>
      <ZoneSettings
        selectedZoneId={selectedZoneId}
        zones={zones}
        onZonePatch={onZonePatch}
      />
    </div>
  )
}

function ZoneSettingsDemo({
  selectedZoneId,
  initialZones,
  className = '',
}: {
  selectedZoneId: string | null
  initialZones: EditorZone[]
  className?: string
}) {
  return (
    <EditorZonesProvider initialZones={initialZones}>
      <ZoneSettingsDemoInner selectedZoneId={selectedZoneId} className={className} />
    </EditorZonesProvider>
  )
}

function EditorLayoutDemoInner() {
  const { zones, setZones } = useEditorZones()
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>('sg-z1')
  const [drawMode, setDrawMode] = useState(false)

  const handleZoneSelect = useCallback((id: string | null) => {
    setSelectedZoneId(id)
    if (id !== null) setDrawMode(false)
  }, [])

  const handleZoneCreate = useCallback((position: GesturePosition) => {
    const newZone: EditorZone = {
      id: `sg-new-${Date.now()}`,
      name: `Zone ${zones.length + 1}`,
      color: '#5145F2',
      type: null,
      active: true,
      locked: false,
      position,
      mappings: [],
    }
    setZones((prev) => [...prev, newZone])
    setSelectedZoneId(newZone.id)
    setDrawMode(false)
  }, [zones.length, setZones])

  const handleZoneUpdate = useCallback((id: string, position: GesturePosition) => {
    setZones((prev) => prev.map((zone) => (zone.id === id ? { ...zone, position } : zone)))
  }, [setZones])

  const handleZonePatch = useCallback((
    id: string,
    patch: Partial<Pick<EditorZone, 'name' | 'color' | 'type' | 'active' | 'locked'>>,
  ) => {
    setZones((prev) => prev.map((zone) => (zone.id === id ? { ...zone, ...patch } : zone)))
  }, [setZones])

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setDrawMode((value) => !value)}
        className={`rounded px-3 py-1.5 text-xs font-medium transition-colors ${
          drawMode
            ? 'bg-accent text-text-primary'
            : 'border border-border bg-bg-elevated text-text-secondary'
        }`}
      >
        {drawMode ? 'Drawing…' : 'Draw zone'}
      </button>

      <div className="flex h-[420px] overflow-hidden rounded-lg border border-border">
        <main className="relative h-full min-h-0 min-w-0 flex-1">
          <FanCanvasDemo
            zones={zones}
            selectedZoneId={selectedZoneId}
            drawMode={drawMode}
            onZoneSelect={handleZoneSelect}
            onZoneCreate={handleZoneCreate}
            onZoneUpdate={handleZoneUpdate}
          />
        </main>
        <aside
          className="flex w-80 shrink-0 flex-col overflow-y-auto border-l"
          style={{
            borderColor: 'var(--color-border-panel)',
            background: 'var(--color-bg-sidebar)',
          }}
        >
          <ZoneSettings
            selectedZoneId={selectedZoneId}
            zones={zones}
            onZonePatch={handleZonePatch}
          />
        </aside>
      </div>
    </div>
  )
}

function EditorLayoutDemo() {
  return (
    <EditorZonesProvider initialZones={STYLEGUIDE_EDITOR_ZONES}>
      <EditorLayoutDemoInner />
    </EditorZonesProvider>
  )
}

export function PatternsEditorSections() {
  return (
    <>
      <SubgroupHeading label="Editor" />

      <Section
        id="fan-canvas"
        title="Fan Canvas"
        purpose="Interactive HTML-canvas fan where zones are selected, moved, resized, and drawn."
      >
        <div className="space-y-6">
          <div>
            <DemoCaption>Interactive editor canvas</DemoCaption>
            <div className="h-[420px] overflow-hidden rounded-lg border border-border">
              <EditorLayoutDemo />
            </div>
          </div>

          <div className="space-y-3 text-sm font-light text-text-muted">
            <p>
              <Code>FanCanvas</Code> — HTML canvas fan renderer for the editor. Draws the
              96° sector grid, coloured zone arc sectors, selection highlight, edge-resize,
              move, and drag-to-draw creation.
            </p>
            <p className="text-xs font-light uppercase tracking-wide text-text-muted">
              Props
            </p>
            <ul className="list-inside list-disc space-y-1 font-mono text-xs text-text-secondary">
              <li>zones: EditorZone[]</li>
              <li>selectedZoneId: string | null</li>
              <li>drawMode: boolean</li>
              <li>snapToGrid?: boolean</li>
              <li>onZoneSelect(id: string | null): void</li>
              <li>onZoneCreate(position: GesturePosition): void</li>
              <li>onZoneUpdate(id: string, position: GesturePosition): void</li>
            </ul>
            <p>
              Visual: dark sector fill with angular/radial grid · mapped zones use zone
              colour at 30% fill (70% when selected) · unmapped zones show grey hatch +
              amber warning dot · selected zone has bright 2px outline · edge drag resizes
              (ew/ns cursors) · draw mode shows dashed ghost preview · zone colour is
              canvas-only, not mapped to a device LED.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="zone-mapping-card"
        title="Zone Mapping Card"
        purpose="Accordion card editing a single zone mapping (Note / CC / CV fields)."
      >
        <ZoneMappingCardDemo />
        <div className="mt-6 space-y-3 text-sm font-light text-text-muted">
          <p>
            Collapsed header shows summary text, caret, and delete action · expanded body
            renders type-specific fields · Note type exposes a Split zone toggle; when
            enabled shows distribution mode (Linear / Jump 2 / Jump 3 / Random), Steps
            stepper (2–12), and a live piano-roll preview strip of the resulting note names.
          </p>
          <p className="text-xs font-light uppercase tracking-wide text-text-muted">Props</p>
          <ul className="list-inside list-disc space-y-1 font-mono text-xs text-text-secondary">
            <li>mapping: ZoneMapping</li>
            <li>isOpen: boolean</li>
            <li>onToggle(): void</li>
            <li>onUpdate(patch: Partial&lt;ZoneMapping&gt;): void</li>
            <li>onTypeChange(type: ZoneMappingType): void</li>
            <li>onDelete(): void</li>
          </ul>
          <p>
            Card style: rounded-xl border border-border-active bg-bg-active · only one
            mapping accordion open at a time per zone in <Code>ZoneSettings</Code>.
          </p>
        </div>
      </Section>

      <Section
        id="zone-settings"
        title="Zone Settings"
        purpose="Right-hand editor panel for the selected zone: name, color, toggles, mappings."
      >
        <div className="flex flex-wrap items-start gap-8">
          <div>
            <DemoCaption>Empty state</DemoCaption>
            <div
              className="flex h-48 w-80 flex-col overflow-hidden rounded-lg border border-border-panel"
              style={{ background: 'var(--color-bg-sidebar)' }}
            >
              <ZoneSettingsDemo
                selectedZoneId={null}
                initialZones={STYLEGUIDE_EDITOR_ZONES}
              />
            </div>
          </div>

          <div>
            <DemoCaption>Zone selected</DemoCaption>
            <div
              className="flex h-[640px] w-80 flex-col overflow-hidden rounded-lg border border-border-panel"
              style={{ background: 'var(--color-bg-sidebar)' }}
            >
              <ZoneSettingsDemo
                selectedZoneId="sg-z1"
                initialZones={STYLEGUIDE_EDITOR_ZONES}
              />
            </div>
          </div>
        </div>
        <div className="mt-6 space-y-3 text-sm font-light text-text-muted">
          <p>
            320px (<Code>w-80</Code>) sidebar with bg-sidebar and border-panel left edge ·
            scrolls when content overflows.
          </p>
          <p className="text-xs font-light uppercase tracking-wide text-text-muted">Props</p>
          <ul className="list-inside list-disc space-y-1 font-mono text-xs text-text-secondary">
            <li>selectedZoneId: string | null</li>
            <li>zones: EditorZone[]</li>
            <li>onZonePatch(id, {'{'} name, color, type, active, locked {'}'})</li>
          </ul>
          <p>
            Sections: header (editable name, color picker, Active/Lock toggles) · MAPPINGS
            accordion list with add/delete (undo toast via editor context) · each mapping
            card holds type, channel, and type-specific fields including axis where
            applicable.
          </p>
        </div>
      </Section>

      <Section
        id="editor-layout"
        title="Editor Layout"
        purpose="The editor page shell: canvas fills, settings panel docks right."
      >
        <EditorLayoutDemo />
        <UsageNote>
          <Code>Editor.tsx</Code> page shell inside AppShell · left zone list lives in{' '}
          <Code>Sidebar.tsx</Code> when route is <Code>/editor</Code> · main content is
          flex row: <Code>FanCanvas</Code> (<Code>flex-1 min-w-0 h-full</Code>) +{' '}
          <Code>ZoneSettings</Code> (<Code>w-80 shrink-0</Code>). No toolbar or duplicate
          zone list in the page body.
        </UsageNote>
      </Section>

      <Section
        id="fan-geometry"
        title="Fan Geometry"
        purpose="Pure geometry utilities mapping logical zone space to the canvas fan."
      >
        <div className="space-y-6 text-sm font-light text-text-muted">
          <p>
            Pure geometry utilities in <Code>src/utils/fanGeometry.ts</Code>. Ported from
            gesture-canvas.js — no DOM, no side effects. Used by <Code>FanCanvas</Code>.
          </p>

          <div>
            <DemoCaption>Coordinate system</DemoCaption>
            <p>
              Logical space: x and y both 0–1. x is angular (left → right across the 96°
              fan). y is radial (0 = inner arc, 1 = outer arc). Canvas space uses CSS
              pixels; DPR scaling is handled outside these functions.
            </p>
          </div>

          <div>
            <DemoCaption>Exports</DemoCaption>
            <ul className="space-y-2 font-mono text-xs text-text-secondary">
              <li>
                sectorForCanvas(canvas: {'{'} width, height {'}'}) → SectorGeometry — fan
                centre, radii, start/end angles for a canvas size
              </li>
              <li>logicalToCanvas(lx, ly, S) → {'{'} x, y {'}'} — logical → canvas px</li>
              <li>canvasToLogical(px, py, S) → {'{'} x, y {'}'} — canvas px → logical</li>
              <li>
                sectorRectPath(ctx, S, xMin, yMin, xMax, yMax) — trace arc-sector path for a
                zone bounding box
              </li>
              <li>clamp(value, min, max) → number</li>
              <li>isInsideFan(lx, ly) → boolean — true when x and y are in 0–1</li>
            </ul>
          </div>

          <p>
            Visual: fan originates from below the canvas bottom edge · 96° total opening ·
            inner radius clamped to at least 15% of outer radius on tall canvases · zone
            rectangles map to arc sectors via the logical bounding box.
          </p>
        </div>
      </Section>
    </>
  )
}
