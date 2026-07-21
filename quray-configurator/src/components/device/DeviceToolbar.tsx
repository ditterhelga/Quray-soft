import { libraryToolbarActionsClassName } from '@/components/library/LibraryToolbar'
import { libraryOutlinedButtonClassName } from '@/components/library/presetRowActions'
import { ArrowClockwise, Faders, PlugsConnected } from '@phosphor-icons/react'
import {
  deviceStagedChangesListClassName,
  deviceToolbarActionsClassName,
  deviceToolbarClassName,
  deviceToolbarSectionClassName,
  deviceToolbarTitleClassName,
  deviceToolbarTitleRowClassName,
  deviceUpdateButtonClassName,
  formatDeviceStagedChangesLabel,
} from '@/components/device/deviceLayout'
import { useDeviceModals } from '@/context/DeviceModalsContext'
import { Tooltip } from '@/components/ui/Tooltip'

type DeviceToolbarProps = {
  hasStagedChanges: boolean
  arrangementChangeCount: number
  updateCount: number
  onUpdateQuray: () => void
}

export function DeviceToolbar({
  hasStagedChanges,
  arrangementChangeCount,
  updateCount,
  onUpdateQuray,
}: DeviceToolbarProps) {
  const { openDeviceSettings, openConnectedDevices } = useDeviceModals()

  const stagedChangesParts = formatDeviceStagedChangesLabel(
    arrangementChangeCount,
    updateCount,
  )

  return (
    <div className={deviceToolbarClassName()}>
      <div className={deviceToolbarSectionClassName()}>
        <div className={deviceToolbarTitleRowClassName()}>
          <h1 className={deviceToolbarTitleClassName()}>My Quray</h1>

          <div className={libraryToolbarActionsClassName()}>
            {stagedChangesParts.length > 0 && (
              <span className={deviceStagedChangesListClassName()}>
                {stagedChangesParts.map((part, index) =>
                  index === 0 ? (
                    <span key={part}>{part}</span>
                  ) : (
                    <span key={part} className="inline-flex items-center gap-x-4">
                      <span aria-hidden="true">·</span>
                      <span>{part}</span>
                    </span>
                  ),
                )}
              </span>
            )}
            <Tooltip content="Applies your arrangement and updates modified presets on the device." side="bottom-end">
              <span className="inline-flex">
                <button
                  type="button"
                  disabled={!hasStagedChanges}
                  onClick={onUpdateQuray}
                  className={deviceUpdateButtonClassName()}
                >
                  <ArrowClockwise size={16} weight="regular" className="shrink-0" aria-hidden="true" />
                  Sync to Quray
                </button>
              </span>
            </Tooltip>
          </div>
        </div>

        <div className={deviceToolbarActionsClassName()}>
          <button
            type="button"
            onClick={openDeviceSettings}
            className={libraryOutlinedButtonClassName()}
          >
            <Faders size={16} weight="regular" className="shrink-0" aria-hidden="true" />
            Settings
          </button>
          <button
            type="button"
            onClick={openConnectedDevices}
            className={libraryOutlinedButtonClassName()}
          >
            <PlugsConnected size={16} weight="regular" className="shrink-0" aria-hidden="true" />
            Connected devices
          </button>
        </div>
      </div>
    </div>
  )
}
