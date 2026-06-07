import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import Dashboard from './pages/Dashboard/Dashboard'
import Projects from './pages/Projects/Projects'
import Tasks from './pages/Tasks/Tasks'
import Teams from './pages/Teams/Teams'
import Users from './pages/Users/Users'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'projects':
        return <Projects />
      case 'tasks':
        return <Tasks />
      case 'teams':
        return <Teams />
      case 'users':
        return <Users />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="d-flex flex-column min-vh-100 bg-dark text-light">
      <Navbar />
      <div className="d-flex flex-grow-1">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="flex-grow-1 p-4" style={{ backgroundColor: '#0f172a' }}>
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default App
