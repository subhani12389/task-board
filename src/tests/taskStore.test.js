import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useTaskStore } from '../store/taskStore'
import * as api from '../services/mockApi'

describe('Task Store Advanced Tests', () => {

  beforeEach(() => {
    useTaskStore.setState({
      tasks: [],
      columns: [],
      error: null,
      pendingOperations: {}
    })
  })

  it('adds a task optimistically', async () => {
    const addTask = useTaskStore.getState().addTask

    await addTask('todo', 'Test Task', 'Test Description')

    const tasks = useTaskStore.getState().tasks
    expect(tasks.length).toBe(1)
  })

  it('deletes a task optimistically', async () => {
    useTaskStore.setState({
      tasks: [{ id: '1', columnId: 'todo', title: 'Sample', description: 'Desc' }]
    })

    const deleteTask = useTaskStore.getState().deleteTask
    await deleteTask('1')

    const tasks = useTaskStore.getState().tasks
    expect(tasks.length).toBe(0)
  })

  it('moves a task between columns', async () => {
    useTaskStore.setState({
      tasks: [{ id: '1', columnId: 'todo', title: 'Sample', description: 'Desc' }]
    })

    const moveTask = useTaskStore.getState().moveTask
    await moveTask('1', 'done')

    const task = useTaskStore.getState().tasks[0]
    expect(task.columnId).toBe('done')
  })

  it('updates a task title', async () => {
    useTaskStore.setState({
      tasks: [{ id: '1', columnId: 'todo', title: 'Old', description: 'Desc' }]
    })

    const updateTask = useTaskStore.getState().updateTask
    await updateTask('1', { title: 'New' })

    const task = useTaskStore.getState().tasks[0]
    expect(task.title).toBe('New')
  })

  it('rolls back move on API failure', async () => {
    useTaskStore.setState({
      tasks: [{ id: '1', columnId: 'todo', title: 'Test', description: 'Desc' }]
    })

    vi.spyOn(api, 'moveTaskApi').mockRejectedValueOnce(new Error('Fail'))

    const moveTask = useTaskStore.getState().moveTask
    await moveTask('1', 'done')

    const task = useTaskStore.getState().tasks[0]
    expect(task.columnId).toBe('todo')
  })

  it('handles fetchInitialData success', async () => {
  await useTaskStore.getState().fetchInitialData()
  expect(useTaskStore.getState().columns.length).toBeGreaterThan(0)
})

it('handles fetchInitialData failure', async () => {
  vi.spyOn(api, 'fetchTasks').mockRejectedValueOnce(new Error('Fail'))

  await useTaskStore.getState().fetchInitialData()

  expect(useTaskStore.getState().error).toBeTruthy()
})


})
