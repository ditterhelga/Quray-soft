import {
  DotsSixVertical,
  Info,
  Minus,
  Plus,
  Star,
} from '@phosphor-icons/react'
import type { DraggableAttributes } from '@dnd-kit/core'
import type { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities'
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'
import { useNavigate } from 'react-router-dom'
import {
  PRESET_TABLE_ACTIONS_CELL,
  PRESET_TABLE_GRID,
  PRESET_TABLE_GRID_PICKER,
  PRESET_TABLE_GRID_EXPLORE,
  PRESET_TABLE_GRID_PANEL_OPEN,
  PRESET_TABLE_GRID_SETS,
  PRESET_TABLE_FAVOURITE_STAR_OFFSET,
  PRESET_TABLE_STATUS_CELL,
  PRESET_TABLE_ZONES_CELL_LIBRARY,
} from '@/components/library/presetTableLayout'
import { DeviceSlotKebabMenu } from '@/components/device/DeviceSlotKebabMenu'
import { PresetKebabMenu } from '@/components/library/PresetKebabMenu'
import { VersionHistoryModal } from '@/components/library/VersionHistoryModal'
import {
  presetRowActionButtonClassName,
  presetRowActionTooltipClassName,
  presetRowFavouriteButtonClassName,
  presetRowRemoveFromSetButtonClassName,
} from '@/components/library/presetRowActions'
import { ZoneBadge } from '@/components/ui/Badge'
import {
  presetRowCheckboxNameAlignClassName,
  presetRowCheckboxSlotClassName,
  presetRowCheckboxVisibilityClassName,
  presetRowNameWithCheckboxRowClassName,
} from '@/components/library/presetRowSelection'
import { StatusChipCell } from '@/components/ui/StatusChipCell'
import type { StatusChipValue } from '@/components/ui/StatusChip'
import { SelectionCheckbox } from '@/components/ui/SelectionCheckbox'
import { Tooltip } from '@/components/ui/Tooltip'
import { formatRelativeTime } from '@/utils/formatRelativeTime'
import { setSyncStatusToChipStatus } from '@/utils/setActions'
import { setNestedPresetNameCellClassName } from '@/components/library/setRowLayout'
import type { DeviceSyncStatus } from '@/data/deviceWorkingSet'
import type { Preset, SetSyncStatus } from '@/types'

export function presetRowClassName(
  forceHover = false,
  isRenaming = false,
  nested = false,
) {
  const interactiveClassName = isRenaming
    ? ''
    : 'cursor-pointer hover:bg-bg-row-hover'
  const hoverStateClassName =
    forceHover && !isRenaming ? 'bg-bg-row-hover' : ''

  if (nested) {
    return `group border border-transparent bg-transparent py-8 pr-6 pl-4 transition-colors duration-[120ms] ${interactiveClassName} ${hoverStateClassName}`.trim()
  }

  return `group rounded-lg border border-border bg-bg-active py-6 pr-6 pl-4 transition-colors duration-[120ms] ${interactiveClassName} ${hoverStateClassName}`.trim()
}

export function presetRowSecondaryActionsClassName(forceHover = false) {
  return `flex items-center gap-4 transition-opacity duration-[120ms] ${
    forceHover ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
  }`
}

export function presetNameClassName(forceHover = false) {
  return `truncate text-lg font-light leading-none text-text-primary transition-colors duration-[120ms] group-hover:text-text-secondary ${
    forceHover ? 'text-text-secondary' : ''
  }`
}

export function presetNameInputClassName() {
  return 'w-full min-w-0 bg-transparent text-lg font-light leading-none text-text-primary outline-none'
}

export {
  presetRowActionButtonClassName,
  presetRowActionTooltipClassName,
  presetRowFavouriteButtonClassName,
} from '@/components/library/presetRowActions'

export function presetRelativeTimeClassName() {
  return 'text-sm font-light font-[300] tabular-nums text-text-primary opacity-70 [font-weight:300]'
}

function TagNames({ tags }: { tags: string[] }) {
  return (
    <p className="mt-1 truncate text-sm font-light text-text-muted">
      {tags.join(' · ')}
    </p>
  )
}

function PresetNameLine({
  name,
  forceHover,
}: {
  name: string
  forceHover: boolean
}) {
  return <p className={presetNameClassName(forceHover)}>{name}</p>
}

function PresetNameColumn({
  preset,
  forceHover,
  isRenaming,
  variant,
  bulkSelectionEnabled,
  bulkActive,
  isSelected,
  selectionLocked = false,
  onToggleSelect,
  onRenameSave,
  onRenameCancel,
  dragHandle,
  dragHandleAttributes,
  dragHandleListeners,
}: {
  preset: Preset
  forceHover: boolean
  isRenaming: boolean
  variant: 'library' | 'explore'
  bulkSelectionEnabled: boolean
  bulkActive: boolean
  isSelected: boolean
  selectionLocked?: boolean
  onToggleSelect?: () => void
  onRenameSave?: (name: string) => void
  onRenameCancel?: () => void
  dragHandle?: boolean
  dragHandleAttributes?: DraggableAttributes
  dragHandleListeners?: SyntheticListenerMap
}) {
  function formatOutputShort(outputType: string): string {
    if (outputType === 'MIDI Note') return 'Note'
    if (outputType === 'MIDI CC') return 'CC'
    return outputType
  }

  const isFactory = preset.id.startsWith('factory-')
  const filteredTags = (preset.tags ?? []).filter((t) => t !== 'Factory')
  const outputLabels = (preset.outputTypes ?? []).map(formatOutputShort)

  const subLine = (() => {
    if (variant === 'explore' || isFactory) {
      const parts = [...outputLabels, ...filteredTags]
      return parts.length > 0 ? <TagNames tags={parts} /> : null
    }
    const devices = preset.devices ?? []
    const devicePart =
      devices.length > 1
        ? [`${devices[0]} +${devices.length - 1}`]
        : devices.length === 1
          ? [devices[0]]
          : []
    const parts = [...outputLabels, ...devicePart]
    return parts.length > 0 ? <TagNames tags={parts} /> : null
  })()

  const nameBlock = isRenaming ? (
    <PresetNameEditor
      initialName={preset.name}
      onSave={(name) => onRenameSave?.(name)}
      onCancel={() => onRenameCancel?.()}
    />
  ) : (
    <PresetNameLine name={preset.name} forceHover={forceHover} />
  )

  const nameContent = (
    <>
      {nameBlock}
      {subLine}
    </>
  )

  if (bulkSelectionEnabled && bulkActive) {
    return (
      <div className={presetRowNameWithCheckboxRowClassName()}>
        <SelectionCheckbox
          checked={isSelected}
          compact
          disabled={selectionLocked}
          onToggle={onToggleSelect}
          ariaLabel={
            selectionLocked
              ? `${preset.name} already in set`
              : isSelected
                ? `Deselect ${preset.name}`
                : `Select ${preset.name}`
          }
          className={`${presetRowCheckboxSlotClassName()} ${presetRowCheckboxNameAlignClassName()} ${presetRowCheckboxVisibilityClassName(bulkActive)}`}
        />
        <div className="min-w-0">{nameContent}</div>
      </div>
    )
  }

  if (dragHandle) {
    return (
      <div className={presetRowNameWithCheckboxRowClassName()}>
        <button
          type="button"
          {...dragHandleAttributes}
          {...dragHandleListeners}
          onClick={(event) => event.stopPropagation()}
          className="flex h-4 w-4 shrink-0 cursor-grab touch-none items-center justify-center bg-transparent text-text-muted active:cursor-grabbing"
          aria-label={`Reorder ${preset.name}`}
        >
          <DotsSixVertical size={16} weight="regular" aria-hidden="true" />
        </button>
        <div className="min-w-0">{nameContent}</div>
      </div>
    )
  }

  if (!bulkSelectionEnabled) {
    return nameContent
  }

  return (
    <div className={presetRowNameWithCheckboxRowClassName()}>
      <SelectionCheckbox
        checked={isSelected}
        compact
        disabled={selectionLocked}
        onToggle={onToggleSelect}
        ariaLabel={
          selectionLocked
            ? `${preset.name} already in set`
            : isSelected
              ? `Deselect ${preset.name}`
              : `Select ${preset.name}`
        }
        className={`${presetRowCheckboxSlotClassName()} ${presetRowCheckboxNameAlignClassName()} ${presetRowCheckboxVisibilityClassName(bulkActive)}`}
      />
      <div className="min-w-0">{nameContent}</div>
    </div>
  )
}

type PresetNameEditorProps = {
  initialName: string
  onSave: (name: string) => void
  onCancel: () => void
}

export function PresetNameEditor({ initialName, onSave, onCancel }: PresetNameEditorProps) {
  const [value, setValue] = useState(initialName)
  const inputRef = useRef<HTMLInputElement>(null)
  const committedRef = useRef(false)

  useEffect(() => {
    const input = inputRef.current
    input?.focus()
    input?.select()
  }, [])

  function commit() {
    if (committedRef.current) {
      return
    }

    committedRef.current = true
    onSave(value)
  }

  function cancel() {
    if (committedRef.current) {
      return
    }

    committedRef.current = true
    onCancel()
  }

  return (
    <input
      ref={inputRef}
      type="text"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      onClick={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        event.stopPropagation()

        if (event.key === 'Enter') {
          event.preventDefault()
          commit()
        }

        if (event.key === 'Escape') {
          event.preventDefault()
          cancel()
        }
      }}
      onBlur={() => commit()}
      className={presetNameInputClassName()}
      aria-label="Preset name"
    />
  )
}

type PresetRowProps = {
  preset: Preset
  variant?: 'library' | 'explore'
  isFavourite: boolean
  onToggleFavourite: () => void
  isRenaming?: boolean
  onRenameSave?: (name: string) => void
  onRenameCancel?: () => void
  onPresetAction?: (actionId: string, presetId: string) => void
  onStatusChipSend?: () => void
  onRowClick?: () => void
  bulkSelectionEnabled?: boolean
  bulkActive?: boolean
  isSelected?: boolean
  onToggleSelect?: () => void
  dragHandle?: boolean
  dragHandleAttributes?: DraggableAttributes
  dragHandleListeners?: SyntheticListenerMap
  isDragPlaceholder?: boolean
  isDragOverlay?: boolean
  showZones?: boolean
  showFavourite?: boolean
  forceHover?: boolean
  forceKebabOpen?: boolean
  nested?: boolean
  memberSyncStatus?: SetSyncStatus
  deviceSyncStatus?: DeviceSyncStatus
  readOnly?: boolean
  deviceSlotKebab?: {
    showUpdate: boolean
    onAction: (actionId: string) => void
    forceOpen?: boolean
  }
  slotDragHandle?: boolean
  slotDragHandleAttributes?: DraggableAttributes
  slotDragHandleListeners?: SyntheticListenerMap
  panelOpen?: boolean
  selectionMode?: boolean
  selectionLocked?: boolean
}

export function PresetRow({
  preset,
  variant = 'library',
  isFavourite,
  onToggleFavourite,
  isRenaming = false,
  onRenameSave,
  onRenameCancel,
  onPresetAction,
  onStatusChipSend,
  onRowClick,
  bulkSelectionEnabled = false,
  bulkActive = false,
  isSelected = false,
  onToggleSelect,
  dragHandle = false,
  dragHandleAttributes,
  dragHandleListeners,
  isDragPlaceholder = false,
  isDragOverlay = false,
  showZones = true,
  showFavourite = true,
  forceHover = false,
  forceKebabOpen = false,
  nested = false,
  memberSyncStatus,
  deviceSyncStatus,
  readOnly = false,
  deviceSlotKebab,
  slotDragHandle = false,
  slotDragHandleAttributes,
  slotDragHandleListeners,
  panelOpen = false,
  selectionMode = false,
  selectionLocked = false,
}: PresetRowProps) {
  const navigate = useNavigate()
  const [versionHistoryOpen, setVersionHistoryOpen] = useState(false)

  function handleRowClick() {
    if (isRenaming || readOnly) {
      return
    }

    if (onRowClick) {
      onRowClick()
      return
    }

    console.log('Open preset', preset.id)
  }

  function handleRowKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (isRenaming || readOnly || selectionLocked) {
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (selectionMode) {
        onToggleSelect?.()
        return
      }

      if (splitClickTargets) {
        handleOpenInEditor()
      } else {
        handleRowClick()
      }
    }
  }

  function handleOpenInEditor(event?: MouseEvent) {
    if (isRenaming || readOnly) {
      return
    }

    event?.stopPropagation()

    if (onPresetAction) {
      onPresetAction('open', preset.id)
      return
    }

    navigate(`/editor/${preset.id}`, { state: { presetName: preset.name } })
  }

  function handleAddToLibrary(event: MouseEvent) {
    event.stopPropagation()
    onPresetAction?.('add-to-library', preset.id)
  }

  function handleRemoveFromSet(event: MouseEvent) {
    event.stopPropagation()
    onPresetAction?.('remove-from-set', preset.id)
  }

  function handlePresetAction(actionId: string, presetId: string) {
    if (actionId === 'version-history') {
      setVersionHistoryOpen(true)
      return
    }

    onPresetAction?.(actionId, presetId)
  }

  function handleDetailPanelClick(event: MouseEvent) {
    event.stopPropagation()
    handleRowClick()
  }

  function handleInteractiveControlClick(event: MouseEvent) {
    event.stopPropagation()
  }

  const favouriteTooltip = isFavourite ? 'Remove from favourites' : 'Add to favourites'
  const rowAriaLabel = `Open preset ${preset.name}`
  const splitClickTargets =
    variant === 'library' &&
    showZones &&
    !nested &&
    !panelOpen &&
    !readOnly &&
    !isDragOverlay &&
    !selectionMode

  const dragStateClassName = isDragPlaceholder
    ? 'opacity-40'
    : isDragOverlay
      ? 'shadow-lg'
      : ''

  const gridClassName =
    panelOpen
      ? PRESET_TABLE_GRID_PANEL_OPEN
      : selectionMode
        ? PRESET_TABLE_GRID_PICKER
        : variant === 'explore'
          ? PRESET_TABLE_GRID_EXPLORE
          : showZones
            ? PRESET_TABLE_GRID
            : PRESET_TABLE_GRID_SETS

  const statusChipValue: StatusChipValue = deviceSyncStatus
    ?? (memberSyncStatus
      ? setSyncStatusToChipStatus(memberSyncStatus)
      : preset.syncStatus)

  const usesAlignedSetsGrid = !panelOpen && variant === 'library' && !showZones

  const favouriteStar = showFavourite ? (
    <Tooltip
      content={favouriteTooltip}
      className={presetRowActionTooltipClassName}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onToggleFavourite()
        }}
        className={presetRowFavouriteButtonClassName()}
        aria-label={favouriteTooltip}
        aria-pressed={isFavourite}
      >
        <Star
          size={18}
          weight={isFavourite ? 'fill' : 'regular'}
          aria-hidden="true"
        />
      </button>
    </Tooltip>
  ) : null

  const zoneBCellClassName = splitClickTargets
    ? 'flex self-stretch items-center justify-center cursor-pointer'
    : ''

  const rowInteractive = !isDragOverlay && !readOnly && !(selectionMode && selectionLocked)
  const RowTag = selectionMode ? 'div' : 'article'

  return (
    <>
    <RowTag
      className={`${presetRowClassName(forceHover, isRenaming, nested)} ${dragStateClassName}`.trim()}
      onClick={
        !rowInteractive
          ? undefined
          : selectionMode
            ? () => onToggleSelect?.()
            : splitClickTargets
              ? handleOpenInEditor
              : handleRowClick
      }
      onKeyDown={rowInteractive ? handleRowKeyDown : undefined}
      role={
        selectionMode
          ? 'option'
          : isRenaming || isDragOverlay || readOnly
            ? undefined
            : 'button'
      }
      aria-selected={selectionMode ? isSelected : undefined}
      tabIndex={
        selectionMode
          ? selectionLocked
            ? -1
            : 0
          : isRenaming || isDragOverlay || readOnly
            ? -1
            : 0
      }
      aria-label={
        selectionMode || isRenaming || isDragOverlay || readOnly
          ? undefined
          : rowAriaLabel
      }
    >
      <div className={gridClassName}>
        <div
          className={
            variant === 'explore'
              ? 'min-w-0 pl-4'
              : nested
                ? setNestedPresetNameCellClassName()
                : splitClickTargets
                  ? 'flex min-w-0 self-stretch flex-col justify-center'
                  : 'min-w-0'
          }
        >
          <PresetNameColumn
            preset={preset}
            forceHover={forceHover}
            isRenaming={isRenaming}
            variant={variant}
            bulkSelectionEnabled={selectionMode || (dragHandle ? false : bulkSelectionEnabled)}
            bulkActive={selectionMode ? true : bulkActive}
            isSelected={isSelected}
            selectionLocked={selectionLocked}
            onToggleSelect={onToggleSelect}
            onRenameSave={onRenameSave}
            onRenameCancel={onRenameCancel}
            dragHandle={dragHandle || (slotDragHandle && !bulkActive)}
            dragHandleAttributes={dragHandleAttributes ?? slotDragHandleAttributes}
            dragHandleListeners={dragHandleListeners ?? slotDragHandleListeners}
          />
        </div>

        {!panelOpen && variant === 'library' && !selectionMode && (
          <div aria-hidden="true" />
        )}

        {!panelOpen && showZones && (
          <div
            className={`flex justify-center ${variant === 'library' ? PRESET_TABLE_ZONES_CELL_LIBRARY : ''} ${zoneBCellClassName}`}
          >
            <ZoneBadge count={preset.zoneCount} />
          </div>
        )}

        {usesAlignedSetsGrid && (
          <span aria-hidden="true" className={PRESET_TABLE_ZONES_CELL_LIBRARY} />
        )}

        {!panelOpen && (
          <div
            className={`text-center ${presetRelativeTimeClassName()} ${zoneBCellClassName}`}
          >
            {formatRelativeTime(preset.lastUpdated)}
          </div>
        )}

        {!panelOpen && variant === 'library' && splitClickTargets && (
          <div
            className="col-span-2 flex items-center self-stretch pl-2"
            onClick={handleInteractiveControlClick}
          >
            <div className="flex items-center" onClick={handleInteractiveControlClick}>
              <StatusChipCell
                status={statusChipValue}
                onAction={onStatusChipSend}
              />
            </div>
            <span className="flex-1" aria-hidden="true" />
            <span className={PRESET_TABLE_FAVOURITE_STAR_OFFSET}>{favouriteStar}</span>
            <span className="flex-1" aria-hidden="true" />
            <div className={presetRowSecondaryActionsClassName(forceHover)}>
              <Tooltip content="Details" className={presetRowActionTooltipClassName}>
                <button
                  type="button"
                  onClick={handleDetailPanelClick}
                  className={presetRowActionButtonClassName()}
                  aria-label="Details"
                >
                  <Info size={18} weight="regular" aria-hidden="true" />
                </button>
              </Tooltip>
              <PresetKebabMenu
                presetId={preset.id}
                variant="library"
                forceOpen={forceKebabOpen}
                onItemSelect={handlePresetAction}
              />
            </div>
          </div>
        )}

        {!panelOpen && variant === 'library' && !splitClickTargets && (
          <div className={PRESET_TABLE_STATUS_CELL}>
            <StatusChipCell
              status={statusChipValue}
              onAction={selectionMode ? undefined : onStatusChipSend}
            />
          </div>
        )}

        {readOnly && deviceSlotKebab ? (
          <div className={PRESET_TABLE_ACTIONS_CELL}>
            <div className={presetRowSecondaryActionsClassName(forceHover)}>
              <DeviceSlotKebabMenu
                showUpdate={deviceSlotKebab.showUpdate}
                forceOpen={deviceSlotKebab.forceOpen}
                onItemSelect={deviceSlotKebab.onAction}
              />
            </div>
          </div>
        ) : readOnly ? (
          <span aria-hidden="true" />
        ) : selectionMode ? (
          selectionLocked ? (
            <span className="shrink-0 text-xs font-light text-text-muted">Already in set</span>
          ) : (
            <span aria-hidden="true" />
          )
        ) : splitClickTargets ? null : (
        <div className={PRESET_TABLE_ACTIONS_CELL}>
          {favouriteStar}
          <div className={presetRowSecondaryActionsClassName(forceHover)}>
            {nested && !isDragOverlay && (
              <Tooltip content="Remove from set" className={presetRowActionTooltipClassName}>
                <button
                  type="button"
                  onClick={handleRemoveFromSet}
                  className={presetRowRemoveFromSetButtonClassName()}
                  aria-label="Remove from set"
                >
                  <Minus size={18} weight="regular" aria-hidden="true" />
                </button>
              </Tooltip>
            )}
            {variant === 'explore' ? (
              <Tooltip content="Add to library" className={presetRowActionTooltipClassName}>
                <button
                  type="button"
                  onClick={handleAddToLibrary}
                  className={presetRowActionButtonClassName()}
                  aria-label="Add to library"
                >
                  <Plus size={18} weight="regular" aria-hidden="true" />
                </button>
              </Tooltip>
            ) : (
              <PresetKebabMenu
                presetId={preset.id}
                variant={nested ? 'nested-set' : variant}
                forceOpen={forceKebabOpen}
                onItemSelect={handlePresetAction}
              />
            )}
          </div>
        </div>
        )}
      </div>
    </RowTag>
    {!selectionMode && (
    <VersionHistoryModal
      open={versionHistoryOpen}
      presetName={preset.name}
      onClose={() => setVersionHistoryOpen(false)}
    />
    )}
    </>
  )
}

export { SYNC_STATUS_META } from '@/components/ui/StatusChip'
