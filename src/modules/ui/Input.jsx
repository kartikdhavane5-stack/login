import React from 'react'

export const Input = React.forwardRef(function Input(
  { label, error, type = 'text', className = '', ...props },
  ref,
) {
  return (
    <label className={`block ${className}`}>
      {label && <span className="mb-1.5 block text-sm text-gray-700 dark:text-gray-300">{label}</span>}
      <input
        ref={ref}
        type={type}
        className={`w-full rounded-md border px-3 py-2 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/60`}
        {...props}
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  )
})


