import { CaretRight, MusicNote, SquaresFour } from '@phosphor-icons/react'
import { AccountRow } from '@/components/layout/AccountRow'
import { DeviceModalsProvider, useDeviceModals } from '@/context/DeviceModalsContext'
import { EditorZonesProvider } from '@/context/EditorZonesContext'
import {
  Code,
  DemoCaption,
  Section,
  StateVariant,
  SubgroupHeading,
  UsageNote,
} from '../lib'

const PRESET_SETUP_ROW_CLASSNAME =
  'flex items-center gap-3 h-14 px-4 rounded-xl border border-border-active bg-bg-active cursor-pointer hover:bg-bg-row-hover transition-colors duration-[120ms] ease-in-out'

function PresetSetupRowDemo({
  state,
  label,
}: {
  state: 'default' | 'hover'
  label: string
}) {
  const className =
    state === 'hover'
      ? `${PRESET_SETUP_ROW_CLASSNAME} bg-bg-row-hover`
      : PRESET_SETUP_ROW_CLASSNAME

  return (
    <StateVariant label={label}>
      <div className={className}>
        <MusicNote size={20} className="shrink-0 text-text-muted" aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <span className="block text-sm text-text-primary">Scale</span>
          <span className="block text-xs text-text-muted">D Minor</span>
        </div>
        <CaretRight size={16} className="ml-auto shrink-0 text-text-muted" />
      </div>
    </StateVariant>
  )
}

function GuestAccountRow() {
  return (
    <div className="flex items-center pl-6 pr-6 pb-6">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-bg-avatar text-sm text-text-muted">
        ?
      </div>
      <div className="ml-3 flex min-w-0 flex-1 items-center justify-between gap-3">
        <p className="text-sm font-light text-text-muted">
          Sign in to save your presets
        </p>
        <button
          type="button"
          className="shrink-0 cursor-pointer text-sm font-light text-accent transition-colors duration-[120ms] hover:text-text-primary"
        >
          Sign in
        </button>
      </div>
    </div>
  )
}

function AccountRowDemo() {
  const { openDeviceSettings, openConnectedDevices } = useDeviceModals()

  return (
    <AccountRow
      isCollapsed={false}
      onOpenDeviceSettings={openDeviceSettings}
      onOpenConnectedDevices={openConnectedDevices}
    />
  )
}

export function PatternsSidebarSections() {
  return (
    <>
      <SubgroupHeading label="Sidebar" />

      <Section
        id="preset-setup-row"
        title="Preset Setup Row"
        purpose="Editor sidebar setup entries (Color, Scale, Layout) above the zone list."
      >
        <div className="mx-auto w-[264px] space-y-6 rounded-lg border border-border-panel bg-bg-sidebar py-4">
          <p className="shrink-0 pl-6 text-sm font-light uppercase tracking-wide text-text-muted">
            Preset setup
          </p>
          <div className="flex flex-col gap-2 px-4">
            <button type="button" className={`w-full ${PRESET_SETUP_ROW_CLASSNAME}`}>
              <span
                className="h-5 w-5 shrink-0 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #A259F7, #F24E8A)',
                }}
                aria-hidden="true"
              />
              <div className="flex-1 min-w-0">
                <span className="block text-sm text-text-primary">Color</span>
              </div>
              <CaretRight size={16} className="ml-auto shrink-0 text-text-muted" />
            </button>
            <button type="button" className={`w-full ${PRESET_SETUP_ROW_CLASSNAME}`}>
              <MusicNote size={20} className="shrink-0 text-text-muted" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <span className="block text-sm text-text-primary">Scale</span>
                <span className="block text-xs text-text-muted">D Minor</span>
              </div>
              <CaretRight size={16} className="ml-auto shrink-0 text-text-muted" />
            </button>
            <button type="button" className={`w-full ${PRESET_SETUP_ROW_CLASSNAME}`}>
              <SquaresFour size={20} className="shrink-0 text-text-muted" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <span className="block text-sm text-text-primary">Layout</span>
                <span className="block text-xs text-text-muted">6 × 6 grid</span>
              </div>
              <CaretRight size={16} className="ml-auto shrink-0 text-text-muted" />
            </button>
          </div>
          <div className="flex flex-col gap-6 px-4 pt-2">
            <PresetSetupRowDemo state="default" label="Default" />
            <PresetSetupRowDemo state="hover" label="Hover" />
          </div>
        </div>
        <UsageNote>
          Matches NavItem active surface (<Code>bg-bg-active</Code>,{' '}
          <Code>border-border-active</Code>) · rows sit in a <Code>px-4</Code> wrapper ·
          CaretRight uses <Code>ml-auto</Code>. Note: the editor sidebar does not export
          this row as a component, so this entry mirrors its markup — the one deliberate
          exception to the render-the-real-component rule.
        </UsageNote>
      </Section>

      <Section
        id="account-row"
        title="Account Row"
        purpose="Sidebar footer with the signed-in account and its upward menu, or a guest sign-in prompt."
      >
        <div className="flex flex-wrap items-start gap-8">
          <div>
            <DemoCaption>Logged in</DemoCaption>
            <div className="w-[264px] overflow-visible rounded-lg border border-border-panel bg-bg-sidebar">
              <EditorZonesProvider>
                <DeviceModalsProvider>
                  <AccountRowDemo />
                </DeviceModalsProvider>
              </EditorZonesProvider>
            </div>
            <p className="mt-4 max-w-xs text-sm font-light text-text-muted">
              Click the kebab to open the account menu (opens upward). Device settings and
              Connected devices open the shared centered modals.
            </p>
          </div>

          <div>
            <DemoCaption>Guest</DemoCaption>
            <div className="w-[264px] rounded-lg border border-border-panel bg-bg-sidebar">
              <GuestAccountRow />
            </div>
          </div>
        </div>
        <UsageNote>
          Account is optional on first run (demo works without sign-in); signing in
          protects presets from loss.
        </UsageNote>
      </Section>
    </>
  )
}
