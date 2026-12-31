export default function ProjectVisual({ project, detail = false }) {
  const visualClass = `project-domain project-domain--${project.slug}${detail ? ' project-domain--detail' : ''}`

  return (
    <div className={visualClass} aria-hidden="true">
      {project.slug === 'placementx' && (
        <div className="readiness-board">
          <div className="visual-topbar">
            <span>PlacementX</span>
            <i />
          </div>
          <div className="readiness-grid">
            {['DSA', 'Aptitude', 'Resume', 'Mock'].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="readiness-path">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}

      {project.slug === 'clickcart-ai' && (
        <div className="commerce-system">
          <div className="commerce-header">
            <span>ClickCart AI</span>
            <i>AI Search</i>
          </div>
          <div className="commerce-products">
            <span><i /><b /></span>
            <span><i /><b /></span>
            <span><i /><b /></span>
          </div>
          <div className="commerce-assistant">AI shopping assistant</div>
        </div>
      )}

      {project.slug === 'xntrova-cms' && (
        <div className="cms-shell">
          <div className="cms-sidebar">
            <span>CMS</span>
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="cms-main">
            <div className="cms-toolbar">
              <span>Content</span>
              <i />
            </div>
            <div className="cms-table">
              <i />
              <i />
              <i />
            </div>
            <div className="cms-media">Media</div>
          </div>
        </div>
      )}

      {project.slug === 'urban-incident-intelligence' && (
        <div className="civic-map">
          <div className="map-grid" />
          <span className="map-road map-road-one" />
          <span className="map-road map-road-two" />
          <i className="incident-pin incident-pin-one" />
          <i className="incident-pin incident-pin-two" />
          <i className="incident-pin incident-pin-three" />
          <div className="incident-status">
            <span>Incident report</span>
            <i />
          </div>
        </div>
      )}
    </div>
  )
}
