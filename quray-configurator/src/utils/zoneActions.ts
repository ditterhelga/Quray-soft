import { clamp } from '@/utils/fanGeometry'
import type { EditorZone, GesturePosition } from '@/types'

/** One polar grid step in logical space (matches FanCanvas GRID_STEP). */
export const ZONE_POLAR_GRID_STEP = 1 / 7

export function offsetGesturePosition(
  position: GesturePosition,
  deltaX: number,
  deltaY = 0,
): GesturePosition {
  const [active, xMin, yMin, xMax, yMax] = position
  const width = xMax - xMin
  const height = yMax - yMin
  const nxMin = clamp(xMin + deltaX, 0, 1 - width)
  const nyMin = clamp(yMin + deltaY, 0, 1 - height)
  return [active, nxMin, nyMin, nxMin + width, nyMin + height]
}

export function duplicateZoneRecord(source: EditorZone, newId: string): EditorZone {
  return {
    ...source,
    id: newId,
    name: `${source.name} copy`,
    position: offsetGesturePosition(source.position, 0.03),
  }
}

function positionsEqual(a: GesturePosition, b: GesturePosition): boolean {
  return (
    a[0] === b[0] &&
    a[1] === b[1] &&
    a[2] === b[2] &&
    a[3] === b[3] &&
    a[4] === b[4]
  )
}

/** Offset by one polar grid step until the position is unoccupied. */
export function resolvePastePosition(
  position: GesturePosition,
  existingZones: EditorZone[],
): GesturePosition {
  let candidate = position
  let attempts = 0

  while (
    existingZones.some((zone) => positionsEqual(zone.position, candidate)) &&
    attempts < 64
  ) {
    candidate = offsetGesturePosition(
      candidate,
      ZONE_POLAR_GRID_STEP,
      ZONE_POLAR_GRID_STEP,
    )
    attempts += 1
  }

  return candidate
}
