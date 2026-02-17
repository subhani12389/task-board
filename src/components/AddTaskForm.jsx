import { useState } from 'react'
import { useTaskStore } from '../store/taskStore'

function AddTaskForm({ columnId }) {
  const addTask = useTaskStore(state => state.addTask)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim()) return

    try {
      await addTask(columnId, title, description)
      setTitle('')
      setDescription('')
    } catch {
      alert("Failed to add task.")
    }
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Task title"
        required
        style={styles.input}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        aria-label="Task description"
        style={styles.textarea}
      />

      <button type="submit" style={styles.button}>
        Add Task
      </button>
    </form>
  )
}

const styles = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '10px'
  },
  input: {
    padding: '8px',
    borderRadius: '6px',
    border: '1px solid #d1d5db'
  },
  textarea: {
    padding: '8px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    resize: 'none'
  },
  button: {
    padding: '8px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#3b82f6',
    color: 'white',
    cursor: 'pointer',
    fontWeight: '500'
  }
}

export default AddTaskForm
