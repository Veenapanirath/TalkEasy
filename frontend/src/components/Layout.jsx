import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

const Layout = ({ children }) => {
  const [showSidebar, setShowSidebar] = useState(true)

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      {showSidebar && <Sidebar />}

      {/* Main content area */}
      <div className="flex flex-1 flex-col">
        {/* Navbar */}
        <Navbar toggleSidebar={() => setShowSidebar(!showSidebar)} />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
