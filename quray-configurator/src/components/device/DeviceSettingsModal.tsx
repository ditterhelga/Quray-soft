import { CaretDown } from '@phosphor-icons/react'
import { useState } from 'react'
import { DeviceMemoryBar } from '@/components/device/DeviceMemoryBar'
import { DeviceModalShell } from '@/components/device/DeviceModalShell'
import {
  presetDetailPanelAccordionCaretClassName,
  presetDetailPanelAccordionHeaderClassName,
} from '@/components/library/presetDetailPanelLayout'

type DeviceSettingsModalProps = {
  open: boolean
  firmwareVersion: string
  usedMb: number
  totalMb: number
  onClose: () => void
}

export function DeviceSettingsModal({
  open,
  firmwareVersion,
  usedMb,
  totalMb,
  onClose,
}: DeviceSettingsModalProps) {
  const [height, setHeight] = useState(30)
  const [advancedExpanded, setAdvancedExpanded] = useState(false)

  return (
    <DeviceModalShell open={open} title="Device settings" onClose={onClose}>
      <div className="flex flex-col gap-3">
        <label className="text-sm font-light text-text-secondary">Active sensing height</label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={10}
            max={100}
            value={height}
            onChange={(event) => setHeight(Number(event.target.value))}
            className="flex-1 accent-accent"
          />
          <span className="w-14 shrink-0 text-right text-sm font-light text-text-primary">
            {height} cm
          </span>
        </div>
        <p className="text-xs font-light text-text-muted">
          Maximum hand distance detected above the device
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-light text-text-secondary">Firmware</span>
        <span className="text-sm font-light text-text-primary">v{firmwareVersion}</span>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-light text-text-secondary">Memory</span>
        <DeviceMemoryBar usedMb={usedMb} totalMb={totalMb} />
      </div>

      <section className="border-t border-border-subtle pt-4">
        <button
          type="button"
          onClick={() => setAdvancedExpanded((current) => !current)}
          className={presetDetailPanelAccordionHeaderClassName()}
          aria-expanded={advancedExpanded}
        >
          <span className="text-sm font-light text-text-secondary">Advanced settings</span>
          <CaretDown
            size={16}
            weight="regular"
            className={presetDetailPanelAccordionCaretClassName(advancedExpanded)}
            aria-hidden="true"
          />
        </button>
        {advancedExpanded && <div className="mt-4" />}
      </section>
    </DeviceModalShell>
  )
}
