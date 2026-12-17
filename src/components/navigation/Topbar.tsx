
import { Bell, Search, Command } from 'lucide-react'
import { useLocation } from 'react-router'

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/planner': 'Study Planner',
  '/tasks': 'Tasks & Assignments',
  '/courses': 'Learning Hub',
  '/notes': 'My Notes',
  '/focus': 'Focus Mode',
  '/analytics': 'Analytics',
  '/settings': 'Settings',
}

export default function Topbar() {
  const location = useLocation()

  const title = pageTitles[location.pathname] ?? 'CLASSLY'

  return (
    <header className="topbar">
      <div className="topbar-heading">
        <span className="topbar-eyebrow">WORKSPACE</span>
        <h1>{title}</h1>
      </div>

      <div className="topbar-actions">
        <label className="topbar-search">
          <Search size={17} />

          <input
            type="search"
            placeholder="Search anything..."
            aria-label="Search"
          />

          <span className="search-shortcut">
            <Command size={12} /> K
          </span>
        </label>

        <button
          type="button"
          className="topbar-icon-button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={19} />
          <span className="notification-indicator" />
        </button>

        <div className="topbar-avatar" title="Student Account">
          S
        </div>
      </div>
    </header>
  )
}
