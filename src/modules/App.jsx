import React from 'react'
import { Outlet, Route, Routes, Navigate, useLocation } from 'react-router-dom'
import { LoginPage } from './auth/LoginPage.jsx'
import { DashboardPage } from './dashboard/DashboardPage.jsx'
import { ErrorBoundary } from './common/ErrorBoundary.jsx'
import { ThemeProvider, useTheme } from './common/ThemeContext.jsx'
import { AuthProvider, useAuth } from './auth/AuthContext.jsx'
import { Navbar } from './common/Navbar.jsx'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />
  return children
}

function UnauthedOnly({ children }) {
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return children
}

export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <div className="min-h-full bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            <Navbar />
            <main className="container py-8">
              <Routes>
                <Route
                  path="/login"
                  element={
                    <UnauthedOnly>
                      <LoginPage />
                    </UnauthedOnly>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/login" replace />} />
              </Routes>
              <Outlet />
            </main>
          </div>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}


