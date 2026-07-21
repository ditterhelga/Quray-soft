import { MidiDeviceSearchPanel } from '@/components/editor/MidiDeviceSearchPanel'
import { DeviceModalShell } from '@/components/device/DeviceModalShell'
import { useEditorZones } from '@/context/EditorZonesContext'

type ConnectedDevicesModalProps = {
  open: boolean
  onClose: () => void
}

export function ConnectedDevicesModal({ open, onClose }: ConnectedDevicesModalProps) {
  const { myDevices, addMyDevice, removeMyDevice } = useEditorZones()

  return (
    <DeviceModalShell open={open} title="Connected devices" onClose={onClose}>
      <MidiDeviceSearchPanel
        myDevices={myDevices}
        onAddDevice={addMyDevice}
        onRemoveDevice={removeMyDevice}
        autoFocus
      />
    </DeviceModalShell>
  )
}
