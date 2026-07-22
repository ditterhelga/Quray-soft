import { DeviceModalShell } from '@/components/device/DeviceModalShell'
import { TagChip } from '@/components/ui/Badge'
import { formatHistoryCommandLabel } from '@/utils/historyCommandLabel'
import type { HistoryStackEntry } from '@/utils/undoHistory'

interface HistoryModalProps {
  open: boolean
  onClose: () => void
  pastEntries: HistoryStackEntry[]
  futureEntries: HistoryStackEntry[]
  onUndo: () => void
  onRedo: () => void
}

interface HistoryRow {
  id: string
  label: string
  current: boolean
  dimmed: boolean
  /** Undo this many times to reach the row (0 = already there / redo path). */
  undoSteps: number
  /** Redo this many times to reach the row (0 = already there / undo path). */
  redoSteps: number
}

function buildHistoryRows(
  pastEntries: HistoryStackEntry[],
  futureEntries: HistoryStackEntry[],
): HistoryRow[] {
  const rows: HistoryRow[] = []

  // Newest first: undone (future) commands first, dimmed.
  for (let i = futureEntries.length - 1; i >= 0; i -= 1) {
    const entry = futureEntries[i]
    rows.push({
      id: entry.id,
      label: formatHistoryCommandLabel(entry.description),
      current: false,
      dimmed: true,
      undoSteps: 0,
      redoSteps: i + 1,
    })
  }

  if (pastEntries.length === 0) {
    rows.push({
      id: 'history-current',
      label: 'Starting point',
      current: true,
      dimmed: false,
      undoSteps: 0,
      redoSteps: 0,
    })
  } else {
    const current = pastEntries[pastEntries.length - 1]
    rows.push({
      id: current.id,
      label: formatHistoryCommandLabel(current.description),
      current: true,
      dimmed: false,
      undoSteps: 0,
      redoSteps: 0,
    })

    for (let i = pastEntries.length - 2; i >= 0; i -= 1) {
      const entry = pastEntries[i]
      rows.push({
        id: entry.id,
        label: formatHistoryCommandLabel(entry.description),
        current: false,
        dimmed: false,
        undoSteps: pastEntries.length - 1 - i,
        redoSteps: 0,
      })
    }
  }

  return rows
}

export const HistoryModal = ({
  open,
  onClose,
  pastEntries,
  futureEntries,
  onUndo,
  onRedo,
}: HistoryModalProps) => {
  const isEmpty = pastEntries.length === 0 && futureEntries.length === 0
  const rows = isEmpty ? [] : buildHistoryRows(pastEntries, futureEntries)

  function jumpToRow(row: HistoryRow) {
    if (row.current || (row.undoSteps === 0 && row.redoSteps === 0)) {
      return
    }

    // Existing API is single-step only — walk undo/redo until the target.
    for (let i = 0; i < row.undoSteps; i += 1) {
      onUndo()
    }
    for (let i = 0; i < row.redoSteps; i += 1) {
      onRedo()
    }
  }

  return (
    <DeviceModalShell open={open} title="History" onClose={onClose}>
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center gap-2 py-6">
          <p className="text-base font-light text-text-primary">No history yet</p>
          <p className="max-w-[240px] text-center text-sm font-light text-text-muted opacity-70">
            Edits you make in the editor will appear here
          </p>
        </div>
      ) : (
        <div className="flex flex-col">
          {rows.map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => jumpToRow(row)}
              className={`flex w-full items-center gap-3 border-b border-border-subtle px-1 py-3 text-left last:border-b-0 ${
                row.dimmed ? 'opacity-50' : ''
              } ${
                row.current
                  ? 'cursor-default'
                  : 'cursor-pointer transition-colors duration-[120ms] hover:bg-bg-hover'
              }`}
            >
              <span className="min-w-0 flex-1 truncate text-sm font-light text-text-primary">
                {row.label}
              </span>
              {row.current && <TagChip label="Current" />}
            </button>
          ))}
        </div>
      )}
    </DeviceModalShell>
  )
}
