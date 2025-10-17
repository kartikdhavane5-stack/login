import React from 'react'
import { useAuth } from '../auth/AuthContext.jsx'

export function DashboardPage() {
  const { user } = useAuth()
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold mb-2">Dashboard</h1>
      <p className="text-gray-700 dark:text-gray-300">Welcome, {user?.name || user?.email}!</p>
      <div className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800 p-6">
        <p className="text-sm text-gray-600 dark:text-gray-400">This is a mock dashboard. Extend with widgets, stats, etc.</p>
      </div>
    </div>
  )
}


