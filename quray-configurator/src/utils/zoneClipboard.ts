import { cloneMappings } from '@/components/editor/zoneMappings'
import type { EditorZone } from '@/types'

/** Geometry + mapping snapshot stored outside per-preset editor state. */
export type ZoneClipboardSnapshot = Omit<EditorZone, 'id'>

let clipboard: ZoneClipboardSnapshot | null = null

export function setZoneClipboard(zone: EditorZone) {
  const { id: _id, ...rest } = zone
  clipboard = {
    ...rest,
    mappings: cloneMappings(zone.mappings),
  }
}

export function hasZoneClipboard(): boolean {
  return clipboard !== null
}

export function getZoneClipboard(): ZoneClipboardSnapshot | null {
  return clipboard
}
