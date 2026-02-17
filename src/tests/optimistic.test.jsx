import { describe, it, expect, vi } from 'vitest'
import { useTaskStore } from '../store/taskStore'
import * as api from '../services/mockApi'

describe('Optimistic Add Integration', () => {

  it('rolls back if API fails', async () => {

    // Force API to fail
    vi.spyOn(api, 'addTaskApi').mockRejectedValueOnce(
      new Error('Network error')
    )

    useTaskStore.setState({
      tasks: [],
      columns: []
    })

    const addTask = useTaskStore.getState().addTask

    try {
      await addTask('todo', 'Fail Task', 'Desc')
    } catch {}

    const tasks = useTaskStore.getState().tasks

    expect(tasks.length).toBe(0)
  })

})
