import { UploadSimple } from '@phosphor-icons/react'
import { useState, type MouseEvent } from 'react'
import { presetRowActionButtonClassName } from '@/components/library/presetRowActions'
import {
  StatusChip,
  getSyncStatusLabel,
  type StatusChipValue,
} from '@/components/ui/StatusChip'
import { Tooltip, tooltipBubbleClassName, tooltipPlacementClassName } from '@/components/ui/Tooltip'

type StatusChipCellProps = {
  status: StatusChipValue
  label?: string
  onAction?: () => void
}

export function StatusChipCell({ status, label, onAction }: StatusChipCellProps) {
  const resolvedLabel = label ?? getSyncStatusLabel(status)
  const showSendAction =
    onAction != null && (status === 'modified' || status === 'not-synced')
  const [actionTooltipVisible, setActionTooltipVisible] = useState(false)

  if (!showSendAction) {
    return (
      <Tooltip content={resolvedLabel} className="relative inline-flex shrink-0">
        <span aria-label={resolvedLabel}>
          <StatusChip status={status} />
        </span>
      </Tooltip>
    )
  }

  function handleSendToQuray(event: MouseEvent) {
    event.stopPropagation()
    onAction?.()
  }

  function showActionTooltip() {
    setActionTooltipVisible(true)
  }

  function hideActionTooltip() {
    setActionTooltipVisible(false)
  }

  return (
    <div
      className="group/status relative inline-flex h-8 w-8 shrink-0"
      onMouseEnter={showActionTooltip}
      onMouseLeave={hideActionTooltip}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center transition-opacity duration-[120ms] group-hover/status:opacity-0 group-focus-within/status:opacity-0"
      >
        <StatusChip status={status} />
      </span>
      <button
        type="button"
        onClick={handleSendToQuray}
        onFocus={showActionTooltip}
        onBlur={hideActionTooltip}
        className={`absolute inset-0 ${presetRowActionButtonClassName()} opacity-0 transition-opacity duration-[120ms] group-hover/status:opacity-100 group-focus-within/status:opacity-100 focus:opacity-100`}
        aria-label={`${resolvedLabel}. Send to Quray`}
      >
        <UploadSimple size={18} weight="regular" aria-hidden="true" />
      </button>
      {actionTooltipVisible && (
        <div role="tooltip" className={tooltipPlacementClassName()}>
          <div className={`${tooltipBubbleClassName()} flex flex-col gap-0.5 whitespace-normal`}>
            <span className="block">{resolvedLabel}</span>
            <span className="block text-xs font-light text-text-muted">Click to send to Quray</span>
          </div>
          <span
            className="h-0 w-0 border-x-[5px] border-x-transparent border-t-[5px] border-t-bg-active"
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  )
}
