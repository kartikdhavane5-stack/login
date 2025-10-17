import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from './ThemeContext.jsx'
import { useAuth } from '../auth/AuthContext.jsx'

export function Navbar() {
  const { theme, toggle } = useTheme()
  const { isAuthenticated, logout } = useAuth()

  return (
    <header className="border-b border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70 backdrop-blur sticky top-0 z-10">
      <div className="container h-14 flex items-center justify-between">
        <Link to={isAuthenticated ? '/dashboard' : '/login'} className="font-semibold">
          LoginApp
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            className="inline-flex items-center rounded-md border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          {isAuthenticated && (
            <button
              onClick={logout}
              className="inline-flex items-center rounded-md bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-3 py-1.5 text-sm shadow hover:opacity-90"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  )
}


