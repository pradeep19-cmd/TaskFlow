import React from 'react'

function Sidebar({ currentPage, setCurrentPage }) {
  const menuItems = [
    { id: 'dashboard', label: '📊 Dashboard' },
    { id: 'projects', label: '📁 Projects' },
    { id: 'tasks', label: '📋 Tasks' },
    { id: 'teams', label: '👥 Teams' },
    { id: 'users', label: '👤 Users' }
  ]

  return (
    <div className="bg-secondary p-3" style={{ width: '240px', minHeight: 'calc(100vh - 56px)' }}>
      <ul className="nav nav-pills flex-column mb-auto">
        {menuItems.map((item) => (
          <li className="nav-item mb-2" key={item.id}>
            <button
              onClick={() => setCurrentPage(item.id)}
              className={`nav-link w-100 text-start text-white border-0 ${
                currentPage === item.id ? 'active bg-primary' : 'bg-transparent'
              }`}
              style={{
                borderRadius: '8px',
                transition: 'all 0.2s ease-in-out'
              }}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Sidebar
