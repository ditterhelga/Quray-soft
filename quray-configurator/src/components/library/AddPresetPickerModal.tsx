import { Plus } from '@phosphor-icons/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { DeviceModalShell } from '@/components/device/DeviceModalShell'
import {
  deviceModalWideBodyClassName,
  deviceModalWidePanelClassName,
} from '@/components/device/deviceLayout'
import { commandPaletteModalFooterClassName } from '@/components/library/CommandPaletteModal'
import { presetListBodyRowsClassName } from '@/components/library/libraryLayout'
import { PresetRow } from '@/components/library/PresetRow'
import { EMPTY_FILTERS } from '@/components/library/filterOptions'
import { libraryOutlinedButtonClassName } from '@/components/library/presetRowActions'
import {
  presetRowCheckboxSlotClassName,
  presetRowNameWithCheckboxClassName,
} from '@/components/library/presetRowSelection'
import {
  PRESET_TABLE_HEADER_PICKER,
  PRESET_TABLE_STATUS_HEADER_CELL,
  PRESET_TABLE_ZONES_CELL_LIBRARY,
} from '@/components/library/presetTableLayout'
import { confirmDialogConfirmClassName } from '@/components/ui/ConfirmDialog'
import { LibrarySearchField } from '@/components/library/LibrarySearchField'
import { filterPresets } from '@/utils/filterPresets'
import type { Preset } from '@/types'

type AddPresetPickerModalProps = {
  open: boolean
  presets: Preset[]
  setPresetIds: string[]
  onClose: () => void
  onAdd: (presetIds: string[]) => void
  onCreateBlankPreset: () => Preset
  onRenameSave: (presetId: string, rawName: string) => void
  onDiscardPreset: (presetId: string) => void
}

export function AddPresetPickerModal({
  open,
  presets,
  setPresetIds,
  onClose,
  onAdd,
  onCreateBlankPreset,
  onRenameSave,
  onDiscardPreset,
}: AddPresetPickerModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPresetIds, setSelectedPresetIds] = useState<string[]>([])
  const [renamingPresetId, setRenamingPresetId] = useState<string | null>(null)
  const renamingPresetIdRef = useRef<string | null>(null)

  renamingPresetIdRef.current = renamingPresetId

  const setPresetIdSet = useMemo(() => new Set(setPresetIds), [setPresetIds])

  useEffect(() => {
    if (!open) {
      const pendingRenameId = renamingPresetIdRef.current
      if (pendingRenameId) {
        onDiscardPreset(pendingRenameId)
      }

      setSearchQuery('')
      setSelectedPresetIds([])
      setRenamingPresetId(null)
    }
  }, [open, onDiscardPreset])

  const filteredPresets = useMemo(
    () =>
      filterPresets(presets, {
        filters: EMPTY_FILTERS,
        searchQuery,
        onlyFavourites: false,
        favourites: {},
        searchMode: 'library',
      }),
    [presets, searchQuery],
  )

  const displayPresets = useMemo(() => {
    if (!renamingPresetId) {
      return filteredPresets
    }

    const pendingPreset = presets.find((preset) => preset.id === renamingPresetId)
    if (!pendingPreset) {
      return filteredPresets
    }

    const withoutPending = filteredPresets.filter((preset) => preset.id !== renamingPresetId)
    return [pendingPreset, ...withoutPending]
  }, [filteredPresets, presets, renamingPresetId])

  function togglePresetSelection(presetId: string) {
    if (setPresetIdSet.has(presetId)) {
      return
    }

    setSelectedPresetIds((current) =>
      current.includes(presetId)
        ? current.filter((id) => id !== presetId)
        : [...current, presetId],
    )
  }

  function handleAdd() {
    if (selectedPresetIds.length === 0) {
      return
    }

    onAdd(selectedPresetIds)
    onClose()
  }

  function handleNewPreset() {
    const newPreset = onCreateBlankPreset()

    setSelectedPresetIds((current) =>
      current.includes(newPreset.id) ? current : [...current, newPreset.id],
    )
    setRenamingPresetId(newPreset.id)
  }

  function handleRenameSave(presetId: string, rawName: string) {
    onRenameSave(presetId, rawName)
    setRenamingPresetId(null)
  }

  function handleRenameCancel(presetId: string) {
    onDiscardPreset(presetId)
    setSelectedPresetIds((current) => current.filter((id) => id !== presetId))
    setRenamingPresetId(null)
  }

  const selectedCount = selectedPresetIds.length
  const addLabel =
    selectedCount === 1
      ? 'Add 1 preset'
      : selectedCount > 1
        ? `Add ${selectedCount} presets`
        : 'Add'

  const showEmptyState = displayPresets.length === 0

  return (
    <DeviceModalShell
      open={open}
      title="Add presets to set"
      panelClassName={deviceModalWidePanelClassName()}
      bodyClassName={deviceModalWideBodyClassName()}
      onClose={onClose}
    >
      <div className="flex min-w-0 w-full">
        <LibrarySearchField value={searchQuery} onValueChange={setSearchQuery} />
      </div>

      <div className="-mx-8 min-h-0 flex-1 overflow-y-auto px-8">
        <div className="min-w-0">
          <div className={PRESET_TABLE_HEADER_PICKER}>
            <div className={presetRowNameWithCheckboxClassName()}>
              <span
                className={`${presetRowCheckboxSlotClassName()} h-4 w-4`}
                aria-hidden="true"
              />
              <span>Name</span>
            </div>
            <div className={`${PRESET_TABLE_ZONES_CELL_LIBRARY} text-sm font-light text-text-muted`}>
              Zones
            </div>
            <div className="whitespace-nowrap text-center text-sm font-light text-text-muted">
              Last updated
            </div>
            <span className={PRESET_TABLE_STATUS_HEADER_CELL}>Status</span>
            <span aria-hidden="true" />
          </div>

          {showEmptyState ? (
            <p className="py-10 text-sm font-light text-text-muted">
              No presets match your search
            </p>
          ) : (
            <div
              className={presetListBodyRowsClassName()}
              role="listbox"
              aria-multiselectable="true"
              aria-label="Presets to add"
            >
              {displayPresets.map((preset) => {
                const alreadyInSet = setPresetIdSet.has(preset.id)
                const checked = alreadyInSet || selectedPresetIds.includes(preset.id)
                const isRenaming = renamingPresetId === preset.id

                return (
                  <PresetRow
                    key={preset.id}
                    preset={preset}
                    isFavourite={false}
                    onToggleFavourite={() => undefined}
                    selectionMode
                    selectionLocked={alreadyInSet}
                    bulkSelectionEnabled
                    bulkActive
                    isSelected={checked}
                    onToggleSelect={() => togglePresetSelection(preset.id)}
                    showFavourite={false}
                    isRenaming={isRenaming}
                    onRenameSave={(name) => handleRenameSave(preset.id, name)}
                    onRenameCancel={() => handleRenameCancel(preset.id)}
                  />
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div className={commandPaletteModalFooterClassName()}>
        <button
          type="button"
          onClick={handleNewPreset}
          className={libraryOutlinedButtonClassName()}
        >
          <Plus size={16} weight="regular" className="shrink-0" aria-hidden="true" />
          New preset
        </button>
        <button
          type="button"
          onClick={handleAdd}
          disabled={selectedCount === 0}
          className={`${confirmDialogConfirmClassName()} disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {addLabel}
        </button>
      </div>
    </DeviceModalShell>
  )
}
