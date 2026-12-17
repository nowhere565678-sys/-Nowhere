
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  BookOpen,
  MoreHorizontal,
} from 'lucide-react'

import { NavLink } from 'react-router'

const mobileItems = [
  { title: 'Home', path: '/', icon: LayoutDashboard },
  { title: 'Planner', path: '/planner', icon: CalendarDays },
  { title: 'Tasks', path: '/tasks', icon: ClipboardList },
  { title: 'Courses', path: '/courses', icon: BookOpen },
  { title: 'More', path: '/more', icon: MoreHorizontal },
]

export default function MobileNavigation() {
  return (
    <nav className="mobile-navigation" aria-label="Mobile navigation">
      {mobileItems.map((item) => {
        const Icon = item.icon

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `mobile-nav-item ${isActive ? 'mobile-nav-active' : ''}`
            }
          >
            <Icon size={21} strokeWidth={1.8} />
            <span>{item.title}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}
