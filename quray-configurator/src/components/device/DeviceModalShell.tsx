import { X } from '@phosphor-icons/react'
import { useEffect, type ReactNode } from 'react'
import {
  deviceModalBodyClassName,
  deviceModalHeaderClassName,
  deviceModalPanelClassName,
} from '@/components/device/deviceLayout'

type DeviceModalShellProps = {
  open: boolean
  title: string
  ariaLabel?: string
  panelClassName?: string
  bodyClassName?: string
  onClose: () => void
  children: ReactNode
}

export function DeviceModalShell({
  open,
  title,
  ariaLabel,
  panelClassName = deviceModalPanelClassName(),
  bodyClassName = deviceModalBodyClassName(),
  onClose,
  children,
}: DeviceModalShellProps) {
  useEffect(() => {
    if (!open) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <button
        type="button"
        className="absolute inset-0 cursor-pointer bg-black/60"
        aria-label="Close"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel ?? title}
        className={panelClassName}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={deviceModalHeaderClassName()}>
          <h2 className="text-base font-light text-text-primary">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-text-muted transition-colors duration-[120ms] hover:bg-bg-hover hover:text-text-primary"
            aria-label="Close"
          >
            <X size={16} weight="regular" />
          </button>
        </div>
        <div className={bodyClassName}>{children}</div>
      </div>
    </div>
  )
}
