import { useTaskStore } from '../store/taskStore'
import TaskCard from './TaskCard'
import AddTaskForm from './AddTaskForm'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'

function Column({ column }) {
  const tasks = useTaskStore(state =>
    state.tasks.filter(task => task.columnId === column.id)
  )

  const { setNodeRef } = useDroppable({ id: column.id })

  return (
    <div ref={setNodeRef} style={styles.column}>
      <h2 style={styles.title}>{column.title}</h2>

      <SortableContext
        items={tasks.map(t => t.id)}
        strategy={verticalListSortingStrategy}
      >
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </SortableContext>

      <AddTaskForm columnId={column.id} />
    </div>
  )
}

const styles = {
  column: {
    background: '#f8fafc',
    padding: '16px',
    borderRadius: '14px',
    minHeight: '450px',
    width: '320px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.06)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  title: {
    margin: 0,
    fontWeight: 600,
    color: '#1f2937'
  }
}

export default Column
