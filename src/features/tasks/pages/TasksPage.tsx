import { useState } from 'react'
import { TaskFilter } from '../components/TaskFilter'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../TasksLayout'
import type { Filter } from '../types'

export function TasksPage() {
  const { tasks, addTask, changeStatus, deleteTask } = useTasks()
  const [filter, setFilter] = useState<Filter>('all')

  // Derived on every render. It is not state, because we can calculate it.
  const visibleTasks = filter === 'all' ? tasks : tasks.filter((task) => task.status === filter)
  const doneCount = tasks.filter((task) => task.status === 'done').length

  return (
    <>
      <title>Tasks · Task Manager</title>
      <div className="header">
        <h1>Tasks</h1>
        <p>
          {doneCount} of {tasks.length} done
        </p>
      </div>

      <TaskForm onAdd={addTask} />
      <TaskFilter value={filter} onChange={setFilter} />
      <TaskList tasks={visibleTasks} onStatusChange={changeStatus} onDelete={deleteTask} />
    </>
  )
}
