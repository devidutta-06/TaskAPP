import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Mail, User } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import TextInput from '../components/TextInput'
import { useAuth } from '../context/AuthContext'

type FormErrors = {
  name?: string
  email?: string
  password?: string
  confirmPassword?: string
  form?: string
}

function Signup() {
  const navigate = useNavigate()
  const { signUp } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState<string>()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: FormErrors = {}
    if (!name.trim()) nextErrors.name = 'Name is required'
    if (!email.trim()) nextErrors.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = 'Enter a valid email'
    if (!password) nextErrors.password = 'Password is required'
    else if (password.length < 8) nextErrors.password = 'At least 8 characters'
    if (!confirmPassword) nextErrors.confirmPassword = 'Please confirm your password'
    else if (confirmPassword !== password) nextErrors.confirmPassword = 'Passwords do not match'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setMessage(undefined)
    const { error, needsConfirmation } = await signUp(name.trim(), email.trim(), password)
    setSubmitting(false)
    if (error) {
      setErrors({ form: error })
      return
    }
    if (needsConfirmation) {
      setMessage('Account created. Check your email to confirm your account before signing in.')
      return
    }
    navigate('/dashboard')
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start organizing your tasks in seconds."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <TextInput
          label="Full name"
          name="name"
          value={name}
          onChange={setName}
          placeholder="John Doe"
          autoComplete="name"
          icon={<User className="h-4 w-4" />}
          error={errors.name}
        />

        <TextInput
          label="Email address"
          name="email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
          autoComplete="email"
          icon={<Mail className="h-4 w-4" />}
          error={errors.email}
        />

        <TextInput
          label="Password"
          name="password"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          icon={<Lock className="h-4 w-4" />}
          error={errors.password}
        />

        <TextInput
          label="Confirm password"
          name="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          icon={<Lock className="h-4 w-4" />}
          error={errors.confirmPassword}
        />

        {errors.form && <p className="text-sm text-red-600 dark:text-red-400">{errors.form}</p>}
        {message && <p className="text-sm text-green-600 dark:text-green-400">{message}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  )
}

export default Signup
