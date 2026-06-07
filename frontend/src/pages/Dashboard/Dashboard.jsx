import React from 'react'

function Dashboard() {
  const stats = [
    { title: 'Total Projects', value: '12', color: 'bg-primary' },
    { title: 'Total Tasks', value: '48', color: 'bg-success' },
    { title: 'Total Teams', value: '4', color: 'bg-warning text-dark' },
    { title: 'Active Users', value: '24', color: 'bg-info' }
  ]

  return (
    <div>
      <h2 className="mb-4 fw-bold">Dashboard</h2>
      <div className="row">
        {stats.map((stat, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className={`card ${stat.color} shadow border-0`} style={{ borderRadius: '12px' }}>
              <div className="card-body p-4">
                <h6 className="card-subtitle mb-2 opacity-75">{stat.title}</h6>
                <h2 className="card-title fw-bold mb-0">{stat.value}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="card bg-secondary text-white p-4 shadow mt-4" style={{ borderRadius: '12px' }}>
        <h5 className="fw-bold text-primary">Welcome to TaskFlow!</h5>
        <p className="text-muted mb-0">
          This is the central dashboard for monitoring your SaaS projects, tasks, teams, and users. Expand your team or project workflows using the sidebar navigation.
        </p>
      </div>
    </div>
  )
}

export default Dashboard
