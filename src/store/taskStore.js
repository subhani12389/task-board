import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  fetchTasks,
  fetchColumns,
  addTaskApi,
  deleteTaskApi,
  moveTaskApi,
  updateTaskApi
} from '../services/mockApi'

export const useTaskStore = create(
  persist(
    (set, get) => ({
      tasks: [],
      columns: [],
      loading: false,
      error: null,
      pending: {},

      fetchInitialData: async () => {
        if (get().tasks.length > 0) return

        set({ loading: true, error: null })

        try {
          const [tasks, columns] = await Promise.all([
            fetchTasks(),
            fetchColumns()
          ])
          set({ tasks, columns, loading: false })
        } catch (err) {
          set({ error: err.message, loading: false })
        }
      },

      addTask: async (columnId, title, description) => {
        const tempId = crypto.randomUUID()
        const newTask = { id: tempId, columnId, title, description }

        set(state => ({
          tasks: [...state.tasks, newTask],
          pending: { ...state.pending, [tempId]: 'adding' }
        }))

        try {
          const saved = await addTaskApi(newTask)

          set(state => ({
            tasks: state.tasks.map(t =>
              t.id === tempId ? saved : t
            ),
            pending: { ...state.pending, [tempId]: null }
          }))
        } catch (err) {
          set(state => ({
            tasks: state.tasks.filter(t => t.id !== tempId),
            error: err.message,
            pending: { ...state.pending, [tempId]: null }
          }))
        }
      },

      deleteTask: async (taskId) => {
        const original = get().tasks.find(t => t.id === taskId)

        set(state => ({
          tasks: state.tasks.filter(t => t.id !== taskId),
          pending: { ...state.pending, [taskId]: 'deleting' }
        }))

        try {
          await deleteTaskApi(taskId)
          set(state => ({
            pending: { ...state.pending, [taskId]: null }
          }))
        } catch (err) {
          set(state => ({
            tasks: [...state.tasks, original],
            error: err.message,
            pending: { ...state.pending, [taskId]: null }
          }))
        }
      },

      moveTask: async (taskId, newColumnId) => {
        const original = get().tasks.find(t => t.id === taskId)

        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === taskId
              ? { ...t, columnId: newColumnId }
              : t
          ),
          pending: { ...state.pending, [taskId]: 'moving' }
        }))

        try {
          await moveTaskApi(taskId, newColumnId)
          set(state => ({
            pending: { ...state.pending, [taskId]: null }
          }))
        } catch (err) {
          set(state => ({
            tasks: state.tasks.map(t =>
              t.id === taskId ? original : t
            ),
            error: err.message,
            pending: { ...state.pending, [taskId]: null }
          }))
        }
      },

      updateTask: async (taskId, fields) => {
        const original = get().tasks.find(t => t.id === taskId)

        set(state => ({
          tasks: state.tasks.map(t =>
            t.id === taskId
              ? { ...t, ...fields }
              : t
          ),
          pending: { ...state.pending, [taskId]: 'updating' }
        }))

        try {
          const updated = get().tasks.find(t => t.id === taskId)
          await updateTaskApi(updated)

          set(state => ({
            pending: { ...state.pending, [taskId]: null }
          }))
        } catch (err) {
          set(state => ({
            tasks: state.tasks.map(t =>
              t.id === taskId ? original : t
            ),
            error: err.message,
            pending: { ...state.pending, [taskId]: null }
          }))
        }
      }
    }),
    { name: 'task-board-storage' }
  )
)
