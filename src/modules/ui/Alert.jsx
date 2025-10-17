import React from 'react'

export function Alert({ title, children, variant = 'default' }) {
  const styles = {
    default: 'border-gray-300 dark:border-gray-700',
    error: 'border-red-300 text-red-800 dark:border-red-700 dark:text-red-300',
    success: 'border-emerald-300 text-emerald-800 dark:border-emerald-700 dark:text-emerald-300',
  }
  return (
    <div className={`rounded-md border p-3 text-sm ${styles[variant]}`}>
      {title && <div className="font-medium mb-1">{title}</div>}
      <div>{children}</div>
    </div>
  )
}


