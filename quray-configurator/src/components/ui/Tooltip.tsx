import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement } from 'react'
import { createPortal } from 'react-dom'

type TooltipSide = 'top' | 'right' | 'bottom' | 'bottom-end'

type TooltipProps = {
  content: string
  children: ReactElement
  disabled?: boolean
  className?: string
  side?: TooltipSide
}

export function tooltipWrapperClassName() {
  return 'relative inline-flex'
}

export function tooltipBubbleClassName() {
  return 'rounded-lg bg-bg-hover px-3 py-1.5 text-sm font-light font-[300] text-text-muted shadow-lg whitespace-nowrap text-center [font-weight:300]'
}

export function tooltipPlacementClassName() {
  return 'pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 flex -translate-x-1/2 flex-col items-center'
}

const TOOLTIP_GAP_PX = 8

function portalContentClassName(side: TooltipSide) {
  if (side === 'right') {
    return 'pointer-events-none fixed z-50 flex flex-row items-center'
  }
  if (side === 'bottom' || side === 'bottom-end') {
    return 'pointer-events-none fixed z-50 flex flex-col items-center'
  }
  return 'pointer-events-none fixed z-50 flex flex-col items-center'
}

function portalStyleForSide(side: TooltipSide, rect: DOMRect): CSSProperties {
  if (side === 'right') {
    return {
      top: rect.top + rect.height / 2,
      left: rect.right + TOOLTIP_GAP_PX,
      transform: 'translateY(-50%)',
    }
  }

  if (side === 'bottom') {
    return {
      top: rect.bottom + TOOLTIP_GAP_PX,
      left: rect.left + rect.width / 2,
      transform: 'translateX(-50%)',
    }
  }

  if (side === 'bottom-end') {
    return {
      top: rect.bottom + TOOLTIP_GAP_PX,
      left: rect.right,
      transform: 'translateX(-100%)',
    }
  }

  // top — same visual as absolute bottom-full + left-1/2 + -translate-x-1/2 + mb-2
  return {
    top: rect.top - TOOLTIP_GAP_PX,
    left: rect.left + rect.width / 2,
    transform: 'translate(-50%, -100%)',
  }
}

export function Tooltip({
  content,
  children,
  disabled = false,
  className = tooltipWrapperClassName(),
  side = 'top',
}: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const [portalStyle, setPortalStyle] = useState<CSSProperties | null>(null)
  const triggerRef = useRef<HTMLDivElement>(null)

  function updatePortalPosition() {
    const trigger = triggerRef.current
    if (!trigger) {
      return
    }

    setPortalStyle(portalStyleForSide(side, trigger.getBoundingClientRect()))
  }

  useLayoutEffect(() => {
    if (!visible) {
      setPortalStyle(null)
      return
    }

    updatePortalPosition()
  }, [visible, side])

  useEffect(() => {
    if (!visible) {
      return
    }

    function handleReposition() {
      updatePortalPosition()
    }

    // Capture phase so nested scroll containers (e.g. AppShell main) also update.
    window.addEventListener('scroll', handleReposition, true)
    window.addEventListener('resize', handleReposition)

    return () => {
      window.removeEventListener('scroll', handleReposition, true)
      window.removeEventListener('resize', handleReposition)
    }
  }, [visible, side])

  if (disabled) {
    return children
  }

  const bottomEndArrowOffset = side === 'bottom-end' ? 'mr-4' : ''

  return (
    <div
      ref={triggerRef}
      className={className}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible &&
        portalStyle &&
        createPortal(
          <div role="tooltip" className={portalContentClassName(side)} style={portalStyle}>
            {side === 'right' ? (
              <>
                <span
                  className="h-0 w-0 border-y-[5px] border-y-transparent border-r-[5px] border-r-bg-hover"
                  aria-hidden="true"
                />
                <div className={tooltipBubbleClassName()}>{content}</div>
              </>
            ) : side === 'bottom' || side === 'bottom-end' ? (
              <>
                <span
                  className={`h-0 w-0 border-x-[5px] border-x-transparent border-b-[5px] border-b-bg-hover ${bottomEndArrowOffset}`}
                  aria-hidden="true"
                />
                <div className={tooltipBubbleClassName()}>{content}</div>
              </>
            ) : (
              <>
                <div className={tooltipBubbleClassName()}>{content}</div>
                <span
                  className="h-0 w-0 border-x-[5px] border-x-transparent border-t-[5px] border-t-bg-active"
                  aria-hidden="true"
                />
              </>
            )}
          </div>,
          document.body,
        )}
    </div>
  )
}
