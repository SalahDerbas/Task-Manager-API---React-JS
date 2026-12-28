import { type SubmitEvent, useState } from 'react'
import { ErrorMessage } from '../../../components/ErrorMessage'
import { ApiError } from '../../../lib/apiError'
import { useCreateTask } from '../api/taskQueries'
import type { TaskPriority } from '../types'

export function TaskForm() {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('medium')
  const createTask = useCreateTask()

  const trimmedTitle = title.trim()
  const titleError =
    createTask.error instanceof ApiError ? createTask.error.details.title : undefined

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault() // no page reload: the browser must not send a request
    if (trimmedTitle === '' || createTask.isPending) return

    // Clear the field only after the API accepted the task.
    createTask.mutate({ title: trimmedTitle, priority }, { onSuccess: () => setTitle('') })
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="grow">
        New task
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs to be done?"
          aria-invalid={titleError !== undefined}
          aria-describedby={titleError ? 'title-error' : undefined}
        />
      </label>
      <label>
        Priority
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value as TaskPriority)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <button type="submit" disabled={trimmedTitle === '' || createTask.isPending}>
        {createTask.isPending ? 'Adding…' : 'Add task'}
      </button>
      {titleError ? (
        <p id="title-error" className="field-error" role="alert">
          {titleError}
        </p>
      ) : (
        createTask.error && <ErrorMessage error={createTask.error} />
      )}
    </form>
  )
}
