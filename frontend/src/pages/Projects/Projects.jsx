import React from 'react'
import ProjectCard from '../../components/ProjectCard/ProjectCard'

function Projects() {
  const dummyProjects = [
    { name: 'TaskFlow Platform', description: 'Development of SaaS platform backend and frontend' },
    { name: 'Marketing Campaign', description: 'Launch and acquisition strategy for TaskFlow launch' },
    { name: 'Customer Portal', description: 'Billing and support integrations' }
  ]

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Projects</h2>
        <button className="btn btn-primary">+ Create Project</button>
      </div>
      <div className="row">
        {dummyProjects.map((project, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
