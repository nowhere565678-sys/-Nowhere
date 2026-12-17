
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  BookOpen,
  NotebookPen,
  Timer,
  ChartNoAxesCombined,
  Settings,
  GraduationCap,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'

import { NavLink } from 'react-router'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

const navigation = [
  {
    label: 'OVERVIEW',
    items: [
      { title: 'Dashboard', path: '/', icon: LayoutDashboard },
      { title: 'Study Planner', path: '/planner', icon: CalendarDays },
      { title: 'Tasks', path: '/tasks', icon: ClipboardList },
    ],
  },
  {
    label: 'LEARNING',
    items: [
      { title: 'Learning Hub', path: '/courses', icon: BookOpen },
      { title: 'My Notes', path: '/notes', icon: NotebookPen },
    ],
  },
  {
    label: 'PRODUCTIVITY',
    items: [
      { title: 'Focus Mode', path: '/focus', icon: Timer },
      { title: 'Analytics', path: '/analytics', icon: ChartNoAxesCombined },
    ],
  },
]

export default function Sidebar({
  collapsed,
  onToggle,
}: SidebarProps) {
  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-icon">
          <GraduationCap size={22} />
        </div>

        {!collapsed && (
          <div className="brand-text">
            <span>CLASSLY</span>
            <small>LEARNING ECOSYSTEM</small>
          </div>
        )}

        <button
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed
            ? <PanelLeftOpen size={18} />
            : <PanelLeftClose size={18} />
          }
        </button>
      </div>

      <nav className="sidebar-navigation">
        {navigation.map((group) => (
          <div className="nav-group" key={group.label}>
            {!collapsed && (
              <p className="nav-group-label">{group.label}</p>
            )}

            {group.items.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  title={collapsed ? item.title : undefined}
                  className={({ isActive }) =>
                    `nav-item ${isActive ? 'nav-item-active' : ''}`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  {!collapsed && <span>{item.title}</span>}
                </NavLink>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <NavLink
          to="/settings"
          title={collapsed ? 'Settings' : undefined}
          className={({ isActive }) =>
            `nav-item ${isActive ? 'nav-item-active' : ''}`
          }
        >
          <Settings size={19} strokeWidth={1.8} />
          {!collapsed && <span>Settings</span>}
        </NavLink>

        {!collapsed && (
          <div className="sidebar-profile">
            <div className="profile-avatar">S</div>
            <div className="profile-info">
              <strong>Student Account</strong>
              <small>Personal Workspace</small>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
