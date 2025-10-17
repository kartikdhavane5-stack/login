import React from 'react'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // Could log to monitoring service here
    console.error('ErrorBoundary caught:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container py-16 text-center">
          <h1 className="text-2xl font-semibold mb-2">Something went wrong</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">{String(this.state.error?.message || 'Unknown error')}</p>
          <button onClick={this.handleReset} className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-white shadow hover:opacity-90">
            Try again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}


