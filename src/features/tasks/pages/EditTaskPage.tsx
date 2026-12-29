import { useNavigate, useParams } from 'react-router'
import { useTask, useUpdateTask } from '../api/taskQueries'
import { type DirtyFields, TaskForm } from '../components/TaskForm'
import { TaskLoadError } from '../components/TaskLoadError'
import { type TaskFormValues, toChanges, toFormValues } from '../taskSchema'

export function EditTaskPage() {
  const { taskId } = useParams()
  const id = Number(taskId)
  const task = useTask(id)
  const updateTask = useUpdateTask(id)
  const navigate = useNavigate()

  // The form reads its default values once, so it must wait for the task.
  if (task.isPending) return <p className="empty">Loading task…</p>
  // isLoadingError, not error: a failed background refresh must not remove a half-filled form.
  if (task.isLoadingError) {
    return <TaskLoadError error={task.error} onRetry={() => task.refetch()} />
  }

  async function handleSave(values: TaskFormValues, dirtyFields: DirtyFields) {
    const changes = toChanges(values, dirtyFields)
    // The API refuses an empty update, and there is nothing to save anyway.
    if (Object.keys(changes).length > 0) await updateTask.mutateAsync(changes)
    navigate(`/tasks/${id}`, { replace: true })
  }

  return (
    <>
      <title>{`Edit ${task.data.title} · Task Manager`}</title>
      <h1>Edit task</h1>
      <TaskForm
        defaultValues={toFormValues(task.data)}
        submitLabel="Save changes"
        cancelTo={`/tasks/${id}`}
        onSave={handleSave}
      />
    </>
  )
}
