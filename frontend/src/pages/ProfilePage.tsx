import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Mail, Phone, Calendar, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'

const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth()

  if (!user) {
    return null
  }

  // Avatar initials fallback
  const initials = user.name
    ?.split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'U'

  return (
    <div className="container-custom py-8">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1">
          <div className="card p-6 text-center">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-primary-100"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold">
                {initials}
              </div>
            )}
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-sm text-gray-500">
              {user.authProvider === 'GOOGLE' && 'Signed in with Google'}
              {user.authProvider === 'PHONE' && 'Signed in with Phone'}
              {user.authProvider === 'EMAIL' && 'Signed in with Email'}
            </p>

            <div className="mt-4 pt-4 border-t text-sm text-left space-y-2">
              {user.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="truncate">{user.email}</span>
                </div>
              )}
              {user.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>+91 {user.phone}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            <button
              onClick={logout}
              className="mt-4 w-full btn-secondary flex items-center justify-center gap-2 text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Orders Section */}
        <div className="md:col-span-2">
          <div className="card p-6">
            <h3 className="font-semibold mb-4">Recent Orders</h3>
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📦</div>
              <p className="text-gray-500">No orders yet</p>
              <Link to="/products" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                Start Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage

