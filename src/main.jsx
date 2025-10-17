import React from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter, Navigate } from 'react-router-dom'
import './styles.css'
import { App } from './modules/App.jsx'

const router = createBrowserRouter([
  {
    path: '/*',
    element: <App />,
  },
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
])

const container = document.getElementById('root')
const root = createRoot(container)
root.render(<RouterProvider router={router} />)


