import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Field } from '../../../components/Field'
import { showServerErrors } from '../../../lib/formErrors'
import { type TaskFormValues, taskFormSchema } from '../taskSchema'

export type DirtyFields = Partial<Record<keyof TaskFormValues, boolean>>

type TaskFormProps = {
  defaultValues: TaskFormValues
  submitLabel: string
  cancelTo: string
  // Rejects when the API refuses. The form then shows the reason.
  onSave: (values: TaskFormValues, dirtyFields: DirtyFields) => Promise<unknown>
}

// Used by both the new and the edit page (≈ a shared _form.blade.php).
export function TaskForm({ defaultValues, submitLabel, cancelTo, onSave }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<TaskFormValues>({ resolver: zodResolver(taskFormSchema), defaultValues })

  // handleSubmit calls this only when the schema accepts the values.
  async function save(values: TaskFormValues) {
    try {
      await onSave(values, dirtyFields)
    } catch (error) {
      showServerErrors(error, ['title', 'description', 'priority', 'dueDate'], setError)
    }
  }

  return (
    <form className="stack" noValidate onSubmit={handleSubmit(save)}>
      <Field label="Title" error={errors.title?.message}>
        {(props) => <input {...props} {...register('title')} />}
      </Field>
      <Field label="Description" error={errors.description?.message}>
        {(props) => <textarea rows={4} {...props} {...register('description')} />}
      </Field>
      <Field label="Priority" error={errors.priority?.message}>
        {(props) => (
          <select {...props} {...register('priority')}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        )}
      </Field>
      <Field label="Due date" error={errors.dueDate?.message}>
        {(props) => <input type="date" {...props} {...register('dueDate')} />}
      </Field>

      {errors.root && (
        <p className="field-error" role="alert">
          {errors.root.message}
        </p>
      )}
      <div className="actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : submitLabel}
        </button>
        <Link to={cancelTo}>Cancel</Link>
      </div>
    </form>
  )
}
