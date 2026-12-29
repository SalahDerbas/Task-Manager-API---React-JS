import { useNavigate } from 'react-router'
import { useCreateTask } from '../api/taskQueries'
import { TaskForm } from '../components/TaskForm'
import { emptyTask, type TaskFormValues, toNewTask } from '../taskSchema'

export function NewTaskPage() {
  const createTask = useCreateTask()
  const navigate = useNavigate()

  async function handleSave(values: TaskFormValues) {
    const task = await createTask.mutateAsync(toNewTask(values))
    navigate(`/tasks/${task.id}`, { replace: true })
  }

  return (
    <>
      <title>New task · Task Manager</title>
      <h1>New task</h1>
      <TaskForm
        defaultValues={emptyTask}
        submitLabel="Create task"
        cancelTo="/tasks"
        onSave={handleSave}
      />
    </>
  )
}
