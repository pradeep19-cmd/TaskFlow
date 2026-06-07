import React from 'react'

function ProjectCard({ project = { name: 'Demo Project', description: 'This is a sample project description.' } }) {
  return (
    <div className="card text-white bg-secondary mb-3 shadow" style={{ borderRadius: '12px' }}>
      <div className="card-body">
        <h5 className="card-title fw-bold text-primary">{project.name}</h5>
        <p className="card-text text-muted">{project.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="badge bg-info">Active</span>
          <button className="btn btn-sm btn-outline-primary">View Details</button>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
