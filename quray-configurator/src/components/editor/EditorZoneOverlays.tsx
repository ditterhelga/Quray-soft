import { ZoneContextMenu, useZoneContextMenuId } from '@/components/editor/ZoneContextMenu'
import { useEditorZones } from '@/context/EditorZonesContext'

export function EditorZoneOverlays() {
  const {
    zones,
    commitZones,
    zoneContextMenu,
    closeZoneContextMenu,
    duplicateZone,
    deleteZone,
    copyZone,
    pasteZone,
    canPasteZone,
  } = useEditorZones()
  const menuId = useZoneContextMenuId()

  const menuZone = zoneContextMenu?.zoneId
    ? zones.find((zone) => zone.id === zoneContextMenu.zoneId)
    : undefined

  return (
    <>
      <ZoneContextMenu
        open={zoneContextMenu !== null}
        x={zoneContextMenu?.x ?? 0}
        y={zoneContextMenu?.y ?? 0}
        menuId={menuId}
        mode={zoneContextMenu?.mode ?? 'full'}
        canPaste={canPasteZone}
        isLocked={menuZone?.locked ?? false}
        isActive={menuZone?.active ?? true}
        onCopyZone={() => {
          if (zoneContextMenu?.zoneId) {
            copyZone(zoneContextMenu.zoneId)
          }
        }}
        onPasteZone={pasteZone}
        onDuplicate={() => {
          if (zoneContextMenu?.zoneId) {
            duplicateZone(zoneContextMenu.zoneId)
          }
        }}
        onDelete={() => {
          if (zoneContextMenu?.zoneId) {
            deleteZone(zoneContextMenu.zoneId)
          }
        }}
        onToggleLocked={() => {
          if (zoneContextMenu?.zoneId) {
            const after = zones.map((zone) =>
              zone.id === zoneContextMenu.zoneId ? { ...zone, locked: !zone.locked } : zone,
            )
            commitZones(zones, after, 'Toggle locked')
          }
        }}
        onToggleActive={() => {
          if (zoneContextMenu?.zoneId) {
            const after = zones.map((zone) =>
              zone.id === zoneContextMenu.zoneId ? { ...zone, active: !zone.active } : zone,
            )
            commitZones(zones, after, 'Toggle active')
          }
        }}
        onClose={closeZoneContextMenu}
      />
    </>
  )
}
