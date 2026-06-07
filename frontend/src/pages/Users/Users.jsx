import React from 'react'

function Users() {
  const dummyUsers = [
    { id: 1, name: 'Alice Smith', email: 'alice@taskflow.com', role: 'Project Owner' },
    { id: 2, name: 'Bob Johnson', email: 'bob@taskflow.com', role: 'Software Engineer' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@taskflow.com', role: 'Product Designer' }
  ]

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Users</h2>
        <button className="btn btn-primary">+ Invite User</button>
      </div>
      <div className="card bg-secondary p-4 shadow" style={{ borderRadius: '12px' }}>
        <div className="table-responsive">
          <table className="table table-dark table-hover table-striped align-middle border border-secondary shadow-sm">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col" className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {dummyUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td className="fw-semibold">{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="badge bg-primary">{user.role}</span>
                  </td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-info me-2">Edit</button>
                    <button className="btn btn-sm btn-outline-danger">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Users
