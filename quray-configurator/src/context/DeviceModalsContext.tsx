import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { ConnectedDevicesModal } from '@/components/device/ConnectedDevicesModal'
import { DeviceSettingsModal } from '@/components/device/DeviceSettingsModal'

// PLACEHOLDER — all device status values await dev confirmation.
const PLACEHOLDER_DEVICE_STATUS = {
  usedMb: 2.1,
  totalMb: 8,
  firmwareVersion: '1.22',
} as const

type ActiveDeviceModal = 'settings' | 'connected' | null

type DeviceModalsContextValue = {
  openDeviceSettings: () => void
  openConnectedDevices: () => void
  closeDeviceModal: () => void
}

const DeviceModalsContext = createContext<DeviceModalsContextValue | null>(null)

export function DeviceModalsProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ActiveDeviceModal>(null)

  const openDeviceSettings = useCallback(() => {
    setActiveModal('settings')
  }, [])

  const openConnectedDevices = useCallback(() => {
    setActiveModal('connected')
  }, [])

  const closeDeviceModal = useCallback(() => {
    setActiveModal(null)
  }, [])

  const value = useMemo(
    () => ({
      openDeviceSettings,
      openConnectedDevices,
      closeDeviceModal,
    }),
    [openDeviceSettings, openConnectedDevices, closeDeviceModal],
  )

  return (
    <DeviceModalsContext.Provider value={value}>
      {children}
      <DeviceSettingsModal
        open={activeModal === 'settings'}
        firmwareVersion={PLACEHOLDER_DEVICE_STATUS.firmwareVersion}
        usedMb={PLACEHOLDER_DEVICE_STATUS.usedMb}
        totalMb={PLACEHOLDER_DEVICE_STATUS.totalMb}
        onClose={closeDeviceModal}
      />
      <ConnectedDevicesModal
        open={activeModal === 'connected'}
        onClose={closeDeviceModal}
      />
    </DeviceModalsContext.Provider>
  )
}

export function useDeviceModals() {
  const context = useContext(DeviceModalsContext)

  if (!context) {
    throw new Error('useDeviceModals must be used within DeviceModalsProvider')
  }

  return context
}
