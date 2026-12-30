import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useLocation } from 'react-router'
import { Field } from '../../../components/Field'
import { showServerErrors } from '../../../lib/formErrors'
import { useRegister } from '../api/authQueries'
import { registerSchema, type RegisterValues } from '../authSchema'

export function RegisterPage() {
  const createAccount = useRegister()
  const location = useLocation()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  async function save(values: RegisterValues) {
    try {
      await createAccount.mutateAsync(values)
    } catch (error) {
      showServerErrors(error, ['name', 'email', 'password'], setError)
    }
  }

  return (
    <>
      <title>Register · Task Manager</title>
      <h1>Register</h1>
      <form className="stack" noValidate onSubmit={handleSubmit(save)}>
        <Field label="Name" error={errors.name?.message}>
          {(props) => <input autoComplete="name" {...props} {...register('name')} />}
        </Field>
        <Field label="Email" error={errors.email?.message}>
          {(props) => <input type="email" autoComplete="email" {...props} {...register('email')} />}
        </Field>
        <Field label="Password" error={errors.password?.message}>
          {(props) => (
            <input
              type="password"
              autoComplete="new-password"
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
          {isSubmitting ? 'Creating…' : 'Create account'}
        </button>
      </form>
      <p>
        Already registered?{' '}
        <Link to="/login" state={location.state}>
          Log in
        </Link>
      </p>
    </>
  )
}
