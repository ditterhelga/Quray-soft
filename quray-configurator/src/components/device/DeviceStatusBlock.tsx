import { DeviceMemoryBar } from '@/components/device/DeviceMemoryBar'

type DeviceStatus = {
  usedMb: number
  totalMb: number
  firmwareVersion: string
}

type DeviceStatusBlockProps = {
  status: DeviceStatus
}

export function DeviceStatusBlock({ status }: DeviceStatusBlockProps) {
  return (
    <div className="px-8">
      <p className="mb-6 mt-1 text-sm font-light text-text-secondary">
        Presets and sets stored on your device
      </p>
      <div className="flex items-center gap-8">
        <div className="flex min-w-[14rem] flex-1 items-center">
          <DeviceMemoryBar usedMb={status.usedMb} totalMb={status.totalMb} />
        </div>
        <span className="shrink-0 text-xs font-light text-text-muted">
          v{status.firmwareVersion}
        </span>
      </div>
    </div>
  )
}
