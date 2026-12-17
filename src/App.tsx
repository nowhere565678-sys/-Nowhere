
import { Route, Routes, Navigate } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router'

import AmbientBackground from './components/glass/AmbientBackground'
import AppShell from './components/layout/AppShell'

import DashboardPage from './features/dashboard/DashboardPage'
import PlaceholderPage from './features/dashboard/PlaceholderPage'

function AnimatedWorkspace() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2 }}
      >
        <Routes location={location}>
          <Route element={<AppShell />}>
            <Route path="/" element={<DashboardPage />} />

            <Route
              path="/planner"
              element={
                <PlaceholderPage
                  title="Study Planner"
                  description="Organize your classes, schedules and study sessions."
                />
              }
            />

            <Route
              path="/tasks"
              element={
                <PlaceholderPage
                  title="Tasks & Assignments"
                  description="Manage your academic tasks and deadlines."
                />
              }
            />

            <Route
              path="/courses"
              element={
                <PlaceholderPage
                  title="Learning Hub"
                  description="Explore courses and organize your learning."
                />
              }
            />

            <Route
              path="/notes"
              element={
                <PlaceholderPage
                  title="My Notes"
                  description="Keep your academic knowledge organized."
                />
              }
            />

            <Route
              path="/focus"
              element={
                <PlaceholderPage
                  title="Focus Mode"
                  description="Build productive study habits."
                />
              }
            />

            <Route
              path="/analytics"
              element={
                <PlaceholderPage
                  title="Analytics"
                  description="Understand your learning progress."
                />
              }
            />

            <Route
              path="/settings"
              element={
                <PlaceholderPage
                  title="Settings"
                  description="Manage your CLASSLY preferences."
                />
              }
            />

            <Route
              path="/more"
              element={
                <PlaceholderPage
                  title="More"
                  description="Explore other CLASSLY workspaces."
                />
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <div className="relative isolate min-h-screen">
      <AmbientBackground />
      <div className="relative z-10">
        <AnimatedWorkspace />
      </div>
    </div>
  )
}
