import React, { useMemo, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import { Input } from '../ui/Input.jsx'
import { Button } from '../ui/Button.jsx'
import { Alert } from '../ui/Alert.jsx'
import { Spinner } from '../ui/Spinner.jsx'

function validate({ email, password }) {
  const errors = {}
  if (!email) errors.email = 'Email is required'
  else if (!/.+@.+\..+/.test(email)) errors.email = 'Enter a valid email'
  if (!password) errors.password = 'Password is required'
  else if (password.length < 6) errors.password = 'Min 6 characters'
  return errors
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  const onSubmit = async e => {
    e.preventDefault()
    const v = validate(form)
    setErrors(v)
    setSubmitError('')
    if (Object.keys(v).length) return
    try {
      setLoading(true)
      await login(form.email, form.password)
      navigate(from, { replace: true })
    } catch (err) {
      setSubmitError(err?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold">Welcome back</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Sign in to your account</p>
      </div>
      {submitError && (
        <div className="mb-4">
          <Alert variant="error">{submitError}</Alert>
        </div>
      )}
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          error={errors.email}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          placeholder="••••••••"
          error={errors.password}
        />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? (
            <>
              <Spinner size={18} />
              Signing in...
            </>
          ) : (
            'Sign in'
          )}
        </Button>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          Hint: test@example.com / password123
        </p>
      </form>
    </div>
  )
}


