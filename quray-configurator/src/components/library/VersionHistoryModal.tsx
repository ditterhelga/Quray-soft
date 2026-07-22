import { DeviceModalShell } from '@/components/device/DeviceModalShell'
import { TagChip } from '@/components/ui/Badge'
import { confirmDialogConfirmClassName } from '@/components/ui/ConfirmDialog'

interface MockVersion {
  id: string
  label: string
  timestamp: string
  description: string
  current?: boolean
}

const MOCK_VERSIONS: MockVersion[] = [
  {
    id: 'v6',
    label: 'Version 6',
    timestamp: '2 hours ago',
    description: '3 zones edited',
    current: true,
  },
  {
    id: 'v5',
    label: 'Version 5',
    timestamp: 'Yesterday',
    description: 'Mapping changed',
  },
  {
    id: 'v4',
    label: 'Version 4',
    timestamp: '3 days ago',
    description: 'Sent to Quray',
  },
  {
    id: 'v3',
    label: 'Version 3',
    timestamp: '1 week ago',
    description: '2 zones added',
  },
  {
    id: 'v2',
    label: 'Version 2',
    timestamp: '2 weeks ago',
    description: 'Zone colors updated',
  },
  {
    id: 'v1',
    label: 'Version 1',
    timestamp: '1mo ago',
    description: 'Preset created',
  },
]

interface VersionHistoryModalProps {
  open: boolean
  presetName: string
  onClose: () => void
}

export const VersionHistoryModal = ({ open, presetName, onClose }: VersionHistoryModalProps) => {
  return (
    <DeviceModalShell
      open={open}
      title={`Version history · ${presetName}`}
      onClose={onClose}
    >
      <div className="flex flex-col">
        {MOCK_VERSIONS.map((version) => (
          <div
            key={version.id}
            className="flex items-center gap-4 border-b border-border-subtle py-3 last:border-b-0"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-light text-text-primary">
                  {version.label}
                </span>
                {version.current && <TagChip label="Current" />}
                <span className="ml-auto shrink-0 text-sm font-light font-[300] tabular-nums text-text-primary opacity-70 [font-weight:300]">
                  {version.timestamp}
                </span>
              </div>
              <p className="mt-1 truncate text-sm font-light text-text-muted">
                {version.description}
              </p>
            </div>
            <button
              type="button"
              disabled
              className={`${confirmDialogConfirmClassName()} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              Restore
            </button>
          </div>
        ))}
      </div>
    </DeviceModalShell>
  )
}
