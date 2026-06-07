import React from 'react'

function TaskTable({ tasks = [
  { id: 1, title: 'Set up Project Structure', description: 'Scaffold spring boot and react apps', status: 'IN_PROGRESS' },
  { id: 2, title: 'Define Entities', description: 'Create database entities and schema', status: 'TODO' }
] }) {
  return (
    <div className="table-responsive">
      <table className="table table-dark table-hover table-striped align-middle border border-secondary shadow-sm">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Title</th>
            <th scope="col">Description</th>
            <th scope="col">Status</th>
            <th scope="col" className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td className="fw-semibold">{task.title}</td>
              <td>{task.description}</td>
              <td>
                <span className={`badge ${task.status === 'DONE' ? 'bg-success' : task.status === 'IN_PROGRESS' ? 'bg-warning text-dark' : 'bg-secondary'}`}>
                  {task.status}
                </span>
              </td>
              <td className="text-end">
                <button className="btn btn-sm btn-outline-info me-2">Edit</button>
                <button className="btn btn-sm btn-outline-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TaskTable
