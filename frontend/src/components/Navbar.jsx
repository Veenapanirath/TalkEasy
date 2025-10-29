import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { BellIcon, ShipWheelIcon,HomeIcon}from 'lucide-react'
import { logout } from '../lib/api'
import useAuthUser from '../Hooks/useAuthUser'
import ThemeSelector from './ThemeSelector'

const Navbar = () => {
  const { authUser } = useAuthUser()
  const location = useLocation()
  const isChatPage = location.pathname?.startsWith('/chat')
  const queryClient = useQueryClient()

  const { mutate: logoutMutation, isPending } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['authUser'] })
    },
  })

  return (
    <nav className="bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center">
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-end items-center gap-6">
         <div className="flex items-center gap-4">
          <Link
            to="/"
            className={`btn btn-ghost btn-circle ${
              location.pathname === "/" ? "btn-active" : ""
            }`}
            title="Home"
          >
            <HomeIcon className="h-5 w-5" />
          </Link>
          </div>

        {/* Logo */}
        {
          isChatPage&&(
 <Link to="/" className="flex items-center gap-2">
          <ShipWheelIcon className="h-6 w-6 text-primary/70" />
          <span className="text-xl font-semibold font-mono text-primary">
            TalkEasy
          </span>
        </Link>
          )
        }
       <ThemeSelector/>
       

        {/* Notifications */}
        <Link
          to="/notification"
          className={`btn btn-ghost btn-circle ${location.pathname === '/notification' ? 'btn-active' : ''}`}
        >
          <BellIcon className="h-5 w-5" />
        </Link>


        {/* Profile Image */}
        {authUser && (
          <div className="avatar">
            <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img
                src={
                  authUser?.profilePic ||
                  'https://cdn-icons-png.flaticon.com/512/149/149071.png'
                }
                alt="User avatar"
              />
            </div>
          </div>
        )}

        {/* Logout Button */}
        {authUser && (
          <button
            onClick={() => logoutMutation()}
            disabled={isPending}
            className="btn btn-outline btn-sm"
          >
            {isPending ? 'Logging out...' : 'Logout'}
          </button>
        )}
      </div>
    </nav>
  )
}

export default Navbar
