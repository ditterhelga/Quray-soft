import { Check, MagnifyingGlass, PencilSimple, Trash } from '@phosphor-icons/react'
import { useMemo, useState } from 'react'
import { MIDI_DEVICES } from '@/components/editor/midiDevices'

type MidiDeviceSearchPanelProps = {
  myDevices: string[]
  onAddDevice: (deviceId: string) => void
  onRemoveDevice: (deviceId: string) => void
  selectedDeviceId?: string
  /** When provided, list rows select a device (editor picker). Omit for manage-only usage. */
  onSelect?: (deviceId: string) => void
  autoFocus?: boolean
}

export function MidiDeviceSearchPanel({
  myDevices,
  onAddDevice,
  onRemoveDevice,
  selectedDeviceId,
  onSelect,
  autoFocus = false,
}: MidiDeviceSearchPanelProps) {
  const [search, setSearch] = useState('')
  const [editMode, setEditMode] = useState(false)

  const myDeviceObjects = useMemo(
    () =>
      myDevices
        .map((id) => MIDI_DEVICES.find((device) => device.id === id))
        .filter(Boolean) as import('@/components/editor/midiDevices').MidiDevice[],
    [myDevices],
  )

  const searchResults = useMemo(
    () =>
      search.length > 0
        ? MIDI_DEVICES.filter(
            (device) =>
              device.name.toLowerCase().includes(search.toLowerCase()) &&
              !myDevices.includes(device.id),
          )
        : [],
    [myDevices, search],
  )

  return (
    <>
      <div className="flex items-center gap-2 border-b border-border-subtle px-6 py-3">
        <MagnifyingGlass size={14} className="shrink-0 text-text-muted" />
        <input
          autoFocus={autoFocus}
          type="text"
          placeholder="Search to add devices..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setEditMode(false)
          }}
          className="min-w-0 flex-1 bg-transparent text-sm font-light text-text-primary outline-none placeholder:text-text-muted"
        />
      </div>

      <div style={{ maxHeight: 320, overflowY: 'auto' }} className="pb-3">
        {myDeviceObjects.length > 0 && search === '' && (
          <div className="pb-2">
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
              <p className="text-xs uppercase tracking-wide text-text-muted">My devices</p>
              <button
                type="button"
                onClick={() => setEditMode((value) => !value)}
                className="flex h-5 w-5 cursor-pointer items-center justify-center text-text-muted transition-colors duration-[120ms] hover:text-text-primary"
              >
                {editMode ? (
                  <span className="text-xs font-light">Done</span>
                ) : (
                  <PencilSimple size={16} weight="regular" />
                )}
              </button>
            </div>
            <ul className="flex flex-col gap-0.5">
              {myDeviceObjects.map((device) => {
                const isSelected = device.id === selectedDeviceId
                const isSelectable = Boolean(onSelect) && !editMode

                return (
                  <li key={device.id}>
                    <div
                      className={`flex min-h-9 items-start justify-between gap-2 rounded-lg mx-3 px-3 py-2 transition-colors duration-[120ms] ${
                        isSelectable ? 'cursor-pointer hover:bg-bg-row-hover' : ''
                      } ${isSelected && isSelectable ? 'bg-bg-active' : ''}`}
                      onClick={() => {
                        if (isSelectable) {
                          onSelect?.(device.id)
                        }
                      }}
                    >
                      <span
                        className={`flex-1 min-w-0 text-sm font-light leading-snug ${
                          isSelected && isSelectable ? 'text-text-primary' : 'text-text-muted'
                        }`}
                      >
                        {device.name}
                      </span>
                      <div className="flex h-5 w-5 shrink-0 items-start justify-center pt-0.5">
                        {isSelectable && isSelected && (
                          <Check size={14} weight="bold" className="text-text-primary" />
                        )}
                        {editMode && (
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation()
                              onRemoveDevice(device.id)
                            }}
                            className="flex cursor-pointer items-center justify-center text-text-muted transition-colors duration-[120ms] hover:text-status-error"
                          >
                            <Trash size={14} weight="regular" />
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        {myDeviceObjects.length === 0 && search === '' && (
          <p className="px-6 py-4 text-sm font-light text-text-muted">
            Search to find and add devices from the database.
          </p>
        )}

        {search.length > 0 && (
          <>
            <p className="px-6 pt-5 pb-1 text-xs uppercase tracking-wide text-text-muted">
              Add to my devices
            </p>
            <p className="px-6 pb-3 text-sm font-light text-text-muted">
              Select a device to add it to your list
            </p>
            {searchResults.length === 0 ? (
              <p className="px-6 py-3 text-sm font-light text-text-muted">No devices found</p>
            ) : (
              <ul className="flex flex-col gap-1">
                {searchResults.map((device) => (
                  <li
                    key={device.id}
                    className="flex items-start justify-between gap-3 rounded-lg px-6 py-2"
                  >
                    <span className="text-sm font-light text-text-muted leading-snug">
                      {device.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onAddDevice(device.id)
                        setSearch('')
                      }}
                      className="mt-0.5 flex h-6 shrink-0 cursor-pointer items-center rounded-md border border-border-subtle px-2 text-xs font-light text-text-muted transition-colors duration-[120ms] hover:border-accent hover:text-accent"
                    >
                      + Add
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </>
  )
}
