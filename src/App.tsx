import { useState } from 'react'
import { TaskFilter } from './components/TaskFilter'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { initialTasks } from './data/initialTasks'
import type { Filter, NewTask, Task, TaskStatus } from './types'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [filter, setFilter] = useState<Filter>('all')

  // Derived on every render. It is not state, because we can calculate it.
  const visibleTasks = filter === 'all' ? tasks : tasks.filter((task) => task.status === filter)
  const doneCount = tasks.filter((task) => task.status === 'done').length

  function addTask(input: NewTask) {
    setTasks((current) => {
      const nextId = Math.max(0, ...current.map((task) => task.id)) + 1
      return [...current, { id: nextId, status: 'todo', ...input }]
    })
  }

  function changeStatus(id: number, status: TaskStatus) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, status } : task)))
  }

  function deleteTask(id: number) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <main className="page">
      <header className="header">
        <h1>Task Manager</h1>
        <p>
          {doneCount} of {tasks.length} done
        </p>
      </header>

      <TaskForm onAdd={addTask} />
      <TaskFilter value={filter} onChange={setFilter} />
      <TaskList tasks={visibleTasks} onStatusChange={changeStatus} onDelete={deleteTask} />
    </main>
  )
}
