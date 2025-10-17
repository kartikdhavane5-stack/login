import React from 'react'

export function Spinner({ size = 20, className = '' }) {
  return (
    <span
      className={`inline-block animate-spin rounded-full border-2 border-gray-300 border-t-gray-900 dark:border-gray-700 dark:border-t-white ${className}`}
      style={{ width: size, height: size }}
      aria-label="Loading"
    />
  )
}


