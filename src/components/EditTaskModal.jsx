import { useState, useEffect } from 'react'
import { useTaskStore } from '../store/taskStore'

function EditTaskModal({ task, onClose }) {
  const updateTask = useTaskStore(state => state.updateTask)

  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => (document.body.style.overflow = 'auto')
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await updateTask(task.id, { title, description })
    onClose()
  }

  return (
    <div
      style={overlay}
      role="dialog"
      aria-modal="true"
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
    >
      <div style={modal}>
        <h3>Edit Task</h3>

        <form onSubmit={handleSubmit}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div>
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const overlay = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}

const modal = {
  background: '#fff',
  padding: '20px',
  borderRadius: '12px',
  width: '320px'
}

export default EditTaskModal
