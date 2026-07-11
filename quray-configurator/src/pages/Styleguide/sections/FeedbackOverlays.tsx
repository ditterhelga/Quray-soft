import { useState } from 'react'
import { Star } from '@phosphor-icons/react'
import { squareIconButtonClassName } from '@/components/ui/IconButton'
import { Tooltip } from '@/components/ui/Tooltip'
import { Toast } from '@/components/ui/Toast'
import { Button } from '@/components/ui/Button'
import {
  ConfirmDialog,
  confirmDialogCancelClassName,
  confirmDialogConfirmClassName,
} from '@/components/ui/ConfirmDialog'
import { Code, Section, SubgroupHeading, UsageNote } from '../lib'

function ToastDemo() {
  const [plain, setPlain] = useState(false)
  const [withAction, setWithAction] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button onClick={() => setPlain(true)}>Show toast</Button>
      <button
        type="button"
        onClick={() => setWithAction(true)}
        className={confirmDialogCancelClassName()}
      >
        Show toast with undo
      </button>
      {plain && (
        <Toast message="Preset saved to library." onDismiss={() => setPlain(false)} />
      )}
      {withAction && (
        <Toast
          message="Removed Bassline Filter Sweep from Quray."
          actionLabel="Undo"
          onAction={() => undefined}
          onDismiss={() => setWithAction(false)}
          durationMs={8000}
        />
      )}
    </div>
  )
}

function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false)
  const [destructive, setDestructive] = useState(false)

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <Button
          onClick={() => {
            setDestructive(false)
            setOpen(true)
          }}
        >
          Open dialog
        </Button>
        <button
          type="button"
          onClick={() => {
            setDestructive(true)
            setOpen(true)
          }}
          className={confirmDialogConfirmClassName(true)}
        >
          Open destructive
        </button>
      </div>
      <ConfirmDialog
        open={open}
        title={destructive ? 'Delete preset?' : 'Discard changes?'}
        body={
          destructive
            ? 'This permanently removes the preset from your library. This cannot be undone.'
            : 'Your unsaved edits will be lost if you leave now.'
        }
        confirmLabel={destructive ? 'Delete' : 'Discard'}
        cancelLabel="Cancel"
        destructive={destructive}
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  )
}

export function FeedbackOverlaysSections() {
  return (
    <>
      <SubgroupHeading label="Feedback & Overlays" />

      <Section
        id="tooltip"
        density="compact"
        title="Tooltip"
        purpose="Hover bubble labelling icon-only actions."
      >
        <div className="flex flex-wrap items-center gap-12 py-8">
          {(['top', 'right', 'bottom', 'bottom-end'] as const).map((side) => (
            <Tooltip key={side} content={`Tooltip · ${side}`} side={side}>
              <button
                type="button"
                className={squareIconButtonClassName()}
                aria-label={`Tooltip ${side} preview`}
              >
                <Star size={20} weight="regular" className="text-text-muted" aria-hidden="true" />
              </button>
            </Tooltip>
          ))}
        </div>
        <UsageNote>
          Hover-only bubble (bg-hover, font-light muted, arrow pointer). Wraps a single
          element · <Code>side</Code> = top (default) / right / bottom / bottom-end ·{' '}
          <Code>disabled</Code> renders the child bare. Desktop-only — no touch hover.
          Custom <Code>className</Code> lets callers re-anchor the wrapper (used by
          preset-row action tooltips).
        </UsageNote>
      </Section>

      <Section
        id="toast"
        density="compact"
        title="Toast"
        purpose="Bottom-center notification, optionally with a single undo action."
      >
        <ToastDemo />
        <UsageNote>
          bg-active · border · shadow · auto-dismisses after <Code>durationMs</Code>{' '}
          (default 4s). With <Code>actionLabel</Code> + <Code>onAction</Code> it becomes an
          interactive undo toast (longer duration in practice, pointer-events enabled).
          Position overridable via <Code>positionClassName</Code> for in-panel toasts.
        </UsageNote>
      </Section>

      <Section
        id="confirm-dialog"
        density="compact"
        title="Confirm Dialog"
        purpose="Blocking confirmation for irreversible actions (delete, discard edits)."
      >
        <ConfirmDialogDemo />
        <UsageNote>
          Centered modal with dimmed backdrop · Escape or backdrop click cancels · Cancel
          (ghost) + Confirm buttons · <Code>destructive</Code> recolors Confirm to the
          error tint. Props: <Code>open, title, body, confirmLabel?, cancelLabel?,
          destructive?, onConfirm, onCancel</Code>.
        </UsageNote>
      </Section>
    </>
  )
}
