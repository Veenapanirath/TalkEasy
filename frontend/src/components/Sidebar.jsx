import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BellIcon, HomeIcon, ShipWheelIcon, UsersIcon } from 'lucide-react'
import useAuthUser from '../Hooks/useAuthUser'

const Sidebar = () => {
  const { authUser } = useAuthUser()
  const location = useLocation()
  const currentPath = location.pathname

  return (
    <>
      <aside className="w-64 bg-base-200 border-r border-base-300 hidden lg:flex flex-col h-screen sticky top-0">
        {/* Header */}
        <div className="p-5 border-b border-base-300">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="mb-4 flex items-center gap-2">
              <ShipWheelIcon className="h-9 w-9 text-primary/70" />
              <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
                TalkEasy
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <Link
            to="/"
            className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${
              currentPath === '/' ? 'btn-active' : ''
            }`}
          >
            <HomeIcon className="h-5 w-5" />
            <span>Home</span>
          </Link>

          <Link
            to="/friends"
            className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${
              currentPath === '/friends' ? 'btn-active' : ''
            }`}
          >
            <UsersIcon className="h-5 w-5" />
            <span>Friends</span>
          </Link>

          <Link
            to="/notification"
            className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${
              currentPath === '/notification' ? 'btn-active' : ''
            }`}
          >
            <BellIcon className="h-5 w-5" />
            <span>Notifications</span>
          </Link>
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-base-300 mt-auto">
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="w-10 rounded-full">
                <img
                  src={
                    authUser?.profilePic ||
                    'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                  }
                  alt="User avatar"
                />
              </div>
            </div>
            <div>
              <p className="font-semibold text-sm">{authUser?.fullName || 'Guest'}</p>
              <p className='text-xs text-success flex items-center gap-3 '>
               
                  Online
            
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
