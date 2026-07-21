import {
  deviceCapacityFillClassName,
  deviceCapacityTrackClassName,
} from '@/components/device/deviceLayout'

type DeviceMemoryBarProps = {
  usedMb: number
  totalMb: number
}

export function DeviceMemoryBar({ usedMb, totalMb }: DeviceMemoryBarProps) {
  const fillPercent = (usedMb / totalMb) * 100
  const capacityLabel = `${usedMb} MB / ${totalMb} MB used`

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className={deviceCapacityTrackClassName()} aria-hidden="true">
        <div
          className={deviceCapacityFillClassName(fillPercent)}
          style={{ width: `${Math.min(fillPercent, 100)}%` }}
        />
      </div>
      <span className="shrink-0 text-xs font-light text-text-muted">{capacityLabel}</span>
    </div>
  )
}
