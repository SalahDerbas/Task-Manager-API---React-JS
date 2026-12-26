import { useState } from 'react'
import { Outlet, useOutletContext } from 'react-router'
import { initialTasks } from './initialTasks'
import type { NewTask, Task, TaskStatus } from './types'

type TasksContext = {
  tasks: Task[]
  addTask: (input: NewTask) => void
  changeStatus: (id: number, status: TaskStatus) => void
  deleteTask: (id: number) => void
}

// Owns the tasks for every /tasks page. It stays mounted while you move between
// the list and one task, so its state survives the navigation.
export function TasksLayout() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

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

  const context: TasksContext = { tasks, addTask, changeStatus, deleteTask }
  return <Outlet context={context} />
}

// Typed shortcut for the pages under /tasks.
// oxlint-disable-next-line react/only-export-components -- it belongs with the layout
export function useTasks() {
  return useOutletContext<TasksContext>()
}
