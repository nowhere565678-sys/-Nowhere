
import GlassPanel from '../../components/glass/GlassPanel'

interface PlaceholderPageProps {
  title: string
  description: string
}

export default function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <div className="dashboard-page">
      <span className="section-eyebrow">CLASSLY WORKSPACE</span>
      <h2 className="page-title">{title}</h2>
      <p className="page-description">{description}</p>

      <GlassPanel className="dashboard-panel placeholder-panel">
        <div className="empty-state">
          <h3>{title}</h3>
          <p>This workspace is being prepared.</p>
          <span>Its functional features will be implemented in the upcoming development phases.</span>
        </div>
      </GlassPanel>
    </div>
  )
}
