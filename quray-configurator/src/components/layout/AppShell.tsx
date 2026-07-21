import { Outlet, useLocation } from 'react-router-dom'
import { DeviceModalsProvider, useDeviceModals } from '@/context/DeviceModalsContext'
import { SidebarProvider, useSidebar } from '@/context/SidebarContext'
import { EditorZonesProvider } from '@/context/EditorZonesContext'
import { EditorZoneOverlays } from '@/components/editor/EditorZoneOverlays'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

function AppShellContent() {
  const { isCollapsed, onCollapsedChange } = useSidebar()
  const { openDeviceSettings, openConnectedDevices } = useDeviceModals()
  const location = useLocation()
  const isLibraryPage =
    location.pathname === '/' || location.pathname === '/full'

  return (
    <>
      <div className="flex h-screen min-h-0 overflow-hidden bg-bg-main">
        <Sidebar
          isCollapsed={isCollapsed}
          onCollapsedChange={onCollapsedChange}
          onOpenDeviceSettings={openDeviceSettings}
          onOpenConnectedDevices={openConnectedDevices}
        />
        <div className="flex min-h-0 flex-1 flex-col bg-bg-base">
          {!isLibraryPage && <Header />}
          <main className="min-h-0 flex-1 overflow-y-auto bg-bg-base">
            <Outlet />
          </main>
        </div>
      </div>
      <EditorZoneOverlays />
    </>
  )
}

export function AppShell() {
  return (
    <SidebarProvider>
      <EditorZonesProvider>
        <DeviceModalsProvider>
          <AppShellContent />
        </DeviceModalsProvider>
      </EditorZonesProvider>
    </SidebarProvider>
  )
}
