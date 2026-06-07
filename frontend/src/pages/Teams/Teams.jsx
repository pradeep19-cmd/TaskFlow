import React from 'react'
import TeamCard from '../../components/TeamCard/TeamCard'

function Teams() {
  const dummyTeams = [
    { name: 'Engineering Team', membersCount: 12 },
    { name: 'Product Management', membersCount: 3 },
    { name: 'UI/UX Design', membersCount: 4 }
  ]

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Teams</h2>
        <button className="btn btn-primary">+ Create Team</button>
      </div>
      <div className="row">
        {dummyTeams.map((team, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <TeamCard team={team} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Teams
