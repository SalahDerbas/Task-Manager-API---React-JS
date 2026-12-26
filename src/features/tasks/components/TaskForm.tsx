import { type SubmitEvent, useState } from 'react'
import type { NewTask, TaskPriority } from '../types'

type TaskFormProps = {
  onAdd: (task: NewTask) => void
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('medium')

  const trimmedTitle = title.trim()

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault() // no page reload: the browser must not send a request
    if (trimmedTitle === '') return

    onAdd({ title: trimmedTitle, priority })
    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="grow">
        New task
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs to be done?"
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
      <button type="submit" disabled={trimmedTitle === ''}>
        Add task
      </button>
    </form>
  )
}
