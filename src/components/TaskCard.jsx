import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useTaskStore } from '../store/taskStore'
import EditTaskModal from './EditTaskModal'

function TaskCard({ task }) {
  const deleteTask = useTaskStore(state => state.deleteTask)
  const pending = useTaskStore(state => state.pending[task.id])

  const [isEditing, setIsEditing] = useState(false)

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    ...styles.card
  }

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        tabIndex={0}
        aria-busy={!!pending}
      >
        <h4>{task.title}</h4>
        <p>{task.description}</p>

        <button onClick={() => setIsEditing(true)}>✏️</button>
        <button onClick={() => deleteTask(task.id)}>❌</button>

        {pending && <span style={styles.pending}>Saving...</span>}
      </div>

      {isEditing && (
        <EditTaskModal task={task} onClose={() => setIsEditing(false)} />
      )}
    </>
  )
}

const styles = {
  card: {
    background: '#ffffff',
    padding: '14px',
    borderRadius: '12px',
    boxShadow: '0 6px 18px rgba(0,0,0,0.05)',
    transition: 'all 0.2s ease',
    position: 'relative',
    cursor: 'grab'
  },
  pending: {
    fontSize: '12px',
    color: '#3b82f6'
  }
}

export default TaskCard
