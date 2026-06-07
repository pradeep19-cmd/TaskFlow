import React from 'react'
import TaskTable from '../../components/TaskTable/TaskTable'

function Tasks() {
  const dummyTasks = [
    { id: 1, title: 'Set up Maven POM', description: 'Configure starter dependencies', status: 'DONE' },
    { id: 2, title: 'Scaffold React Pages', description: 'Create starter React elements and style', status: 'IN_PROGRESS' },
    { id: 3, title: 'Database Schema Design', description: 'Draw ER diagrams and write SQL tables', status: 'TODO' }
  ]

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Tasks</h2>
        <button className="btn btn-primary">+ Add Task</button>
      </div>
      <div className="card bg-secondary p-4 shadow" style={{ borderRadius: '12px' }}>
        <TaskTable tasks={dummyTasks} />
      </div>
    </div>
  )
}

export default Tasks
