import { Plus } from '@phosphor-icons/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CommandPaletteModal,
  commandPaletteItemClassName,
} from '@/components/library/CommandPaletteModal'
import {
  confirmDialogCancelClassName,
  confirmDialogConfirmClassName,
} from '@/components/ui/ConfirmDialog'
import {
  searchFieldClassName,
  searchFieldInputClassName,
} from '@/components/ui/SearchField'
import type { Set as LibrarySet } from '@/types'

type SetPickerView = 'list' | 'create'

type SetPickerModalProps = {
  open: boolean
  title: string
  sets: LibrarySet[]
  excludeSetId?: string
  createConfirmLabel?: string
  onClose: () => void
  onSelectSet: (setId: string) => void
  onCreateSet: (name: string) => void
}

function setPickerCreateActionClassName() {
  return 'flex w-full cursor-pointer items-center gap-2 px-4 py-3 text-left text-sm font-light text-text-primary transition-colors duration-[120ms] hover:bg-bg-hover'
}

function setNameExists(sets: LibrarySet[], name: string, excludeSetId?: string) {
  const normalized = name.trim().toLowerCase()

  return sets.some(
    (set) =>
      set.id !== excludeSetId && set.name.trim().toLowerCase() === normalized,
  )
}

export function SetPickerModal({
  open,
  title,
  sets,
  excludeSetId,
  createConfirmLabel = 'Create and add',
  onClose,
  onSelectSet,
  onCreateSet,
}: SetPickerModalProps) {
  const [view, setView] = useState<SetPickerView>('list')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSetId, setActiveSetId] = useState<string | null>(null)
  const [createName, setCreateName] = useState('')
  const [createError, setCreateError] = useState<string | null>(null)
  const createInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) {
      setView('list')
      setSearchQuery('')
      setActiveSetId(null)
      setCreateName('')
      setCreateError(null)
    }
  }, [open])

  useEffect(() => {
    if (open && view === 'create') {
      createInputRef.current?.focus()
    }
  }, [open, view])

  const filteredSets = useMemo(() => {
    const availableSets = excludeSetId
      ? sets.filter((set) => set.id !== excludeSetId)
      : sets
    const query = searchQuery.trim().toLowerCase()

    if (!query) {
      return availableSets
    }

    return availableSets.filter((set) => set.name.toLowerCase().includes(query))
  }, [sets, excludeSetId, searchQuery])

  const trimmedCreateName = createName.trim()
  const createNameDuplicate =
    trimmedCreateName.length > 0 && setNameExists(sets, trimmedCreateName, excludeSetId)

  function handleSelectSet(setId: string) {
    onSelectSet(setId)
    onClose()
  }

  function openCreateView() {
    setCreateName('')
    setCreateError(null)
    setView('create')
  }

  function returnToListView() {
    setView('list')
    setCreateName('')
    setCreateError(null)
  }

  function handleEscapeKey() {
    if (view === 'create') {
      returnToListView()
      return true
    }

    return false
  }

  function handleConfirmCreate() {
    if (!trimmedCreateName) {
      return
    }

    if (setNameExists(sets, trimmedCreateName, excludeSetId)) {
      setCreateError('A set with this name already exists')
      return
    }

    onCreateSet(trimmedCreateName)
    onClose()
  }

  return (
    <CommandPaletteModal
      open={open}
      title={title}
      onClose={onClose}
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      searchPlaceholder="Search sets…"
      showSearch={view === 'list'}
      onEscapeKey={handleEscapeKey}
      footer={
        view === 'create' ? (
          <>
            <button
              type="button"
              onClick={returnToListView}
              className={confirmDialogCancelClassName()}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmCreate}
              disabled={trimmedCreateName.length === 0}
              className={`${confirmDialogConfirmClassName()} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {createConfirmLabel}
            </button>
          </>
        ) : undefined
      }
    >
      {view === 'list' ? (
        <>
          <button type="button" onClick={openCreateView} className={setPickerCreateActionClassName()}>
            <Plus size={16} weight="regular" className="shrink-0" aria-hidden="true" />
            Create new set
          </button>

          {filteredSets.length === 0 ? (
            <p className="px-4 py-6 text-sm font-light text-text-muted">No sets match your search</p>
          ) : (
            filteredSets.map((set) => (
              <button
                key={set.id}
                type="button"
                onClick={() => handleSelectSet(set.id)}
                onMouseEnter={() => setActiveSetId(set.id)}
                className={commandPaletteItemClassName(activeSetId === set.id)}
              >
                <span className="truncate">{set.name}</span>
                <span className="ml-auto shrink-0 text-text-muted">
                  {set.members.length} preset{set.members.length === 1 ? '' : 's'}
                </span>
              </button>
            ))
          )}
        </>
      ) : (
        <div className="px-4 py-4">
          <label className="sr-only" htmlFor="set-picker-create-name">
            Set name
          </label>
          <div
            className={`${searchFieldClassName()} ${
              createError || createNameDuplicate ? 'border-status-error' : ''
            }`.trim()}
          >
            <input
              ref={createInputRef}
              id="set-picker-create-name"
              type="text"
              value={createName}
              onChange={(event) => {
                setCreateName(event.target.value)
                setCreateError(null)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  handleConfirmCreate()
                }
              }}
              placeholder="Set name"
              className={searchFieldInputClassName()}
              aria-invalid={createError !== null || createNameDuplicate}
            />
          </div>
          {(createError || createNameDuplicate) && (
            <p className="mt-2 text-sm font-light text-status-error">
              {createError ?? 'A set with this name already exists'}
            </p>
          )}
        </div>
      )}
    </CommandPaletteModal>
  )
}
