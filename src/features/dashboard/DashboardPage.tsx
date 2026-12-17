
import { ArrowUpRight, BookOpen, Clock3, ListTodo } from 'lucide-react'
import GlassPanel from '../../components/glass/GlassPanel'

const stats = [
  { label: 'Active Courses', value: '—', icon: BookOpen },
  { label: 'Pending Tasks', value: '—', icon: ListTodo },
  { label: 'Study Hours', value: '—', icon: Clock3 },
]

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <section className="welcome-section">
        <div>
          <span className="section-eyebrow">YOUR LEARNING SPACE</span>
          <h2>Welcome to CLASSLY</h2>
          <p>Your academic journey starts here.</p>
        </div>

        <div className="welcome-decoration">
          <BookOpen size={34} strokeWidth={1.2} />
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <GlassPanel key={stat.label} className="stat-card">
              <div className="stat-card-top">
                <span>{stat.label}</span>
                <Icon size={20} />
              </div>
              <strong>{stat.value}</strong>
              <small>Connect your account to view data</small>
            </GlassPanel>
          )
        })}
      </section>

      <section className="dashboard-grid">
        <GlassPanel className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">YOUR SCHEDULE</span>
              <h3>Today's Overview</h3>
            </div>
            <Clock3 size={20} />
          </div>

          <div className="empty-state">
            <CalendarIcon />
            <strong>No schedule yet</strong>
            <span>Your upcoming classes will appear here.</span>
          </div>
        </GlassPanel>

        <GlassPanel className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <span className="section-eyebrow">YOUR PROGRESS</span>
              <h3>Learning Activity</h3>
            </div>
            <ArrowUpRight size={20} />
          </div>

          <div className="empty-state">
            <BookOpen size={30} />
            <strong>Ready to start learning?</strong>
            <span>Your learning progress will appear here.</span>
          </div>
        </GlassPanel>
      </section>
    </div>
  )
}

function CalendarIcon() {
  return <Clock3 size={30} strokeWidth={1.5} />
}
