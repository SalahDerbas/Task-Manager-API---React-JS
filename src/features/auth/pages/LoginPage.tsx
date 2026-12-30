import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router'
import { Field } from '../../../components/Field'
import { showServerErrors } from '../../../lib/formErrors'
import { useSessionStatus } from '../../../lib/session'
import { useLogin } from '../api/authQueries'
import { loginSchema, type LoginValues } from '../authSchema'

export function LoginPage() {
  const login = useLogin()
  const status = useSessionStatus()
  const location = useLocation()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  // No navigate() after success: RequireGuest does it when the session starts.
  async function save(values: LoginValues) {
    try {
      await login.mutateAsync(values)
    } catch (error) {
      showServerErrors(error, ['email', 'password'], setError)
    }
  }

  return (
    <>
      <title>Log in · Task Manager</title>
      <h1>Log in</h1>
      {status === 'expired' && <p role="status">Your session has ended. Please log in again.</p>}
      <form className="stack" noValidate onSubmit={handleSubmit(save)}>
        <Field label="Email" error={errors.email?.message}>
          {(props) => <input type="email" autoComplete="email" {...props} {...register('email')} />}
        </Field>
        <Field label="Password" error={errors.password?.message}>
          {(props) => (
            <input
              type="password"
              autoComplete="current-password"
              {...props}
              {...register('password')}
            />
          )}
        </Field>
        {errors.root && (
          <p className="field-error" role="alert">
            {errors.root.message}
          </p>
        )}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>
      <p>
        No account yet?{' '}
        <Link to="/register" state={location.state}>
          Register
        </Link>
      </p>
    </>
  )
}
