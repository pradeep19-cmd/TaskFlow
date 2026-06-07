import React from 'react'

function TeamCard({ team = { name: 'Development Team', membersCount: 5 } }) {
  return (
    <div className="card text-white bg-secondary mb-3 shadow" style={{ borderRadius: '12px' }}>
      <div className="card-body">
        <h5 className="card-title fw-bold text-primary">{team.name}</h5>
        <p className="card-text text-muted">Members: {team.membersCount}</p>
        <div className="d-flex justify-content-end">
          <button className="btn btn-sm btn-primary">Manage Team</button>
        </div>
      </div>
    </div>
  )
}

export default TeamCard
