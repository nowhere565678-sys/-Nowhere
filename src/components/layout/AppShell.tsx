
import { useState } from 'react'
import { Outlet } from 'react-router'

import Sidebar from '../navigation/Sidebar'
import Topbar from '../navigation/Topbar'
import MobileNavigation from '../navigation/MobileNavigation'

export default function AppShell() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="app-shell">
      <div className="desktop-sidebar">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />
      </div>

      <div className="app-main">
        <Topbar />

        <main className="app-content">
          <Outlet />
        </main>
      </div>

      <MobileNavigation />
    </div>
  )
}
