import { useEffect } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core'
import {
  sortableKeyboardCoordinates
} from '@dnd-kit/sortable'

import { useTaskStore } from './store/taskStore'
import Column from './components/Column'

function App() {
  const { fetchInitialData, columns, loading, error } = useTaskStore()
  const moveTask = useTaskStore(state => state.moveTask)

  useEffect(() => {
    fetchInitialData()
  }, [])

  // ✅ Enable pointer + keyboard drag
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id
    const overId = over.id

    moveTask(activeId, overId)
  }

  if (loading)
    return (
      <div style={styles.center}>
        <h2>Loading...</h2>
      </div>
    )

  if (error)
    return (
      <div style={styles.center}>
        <h2 style={{ color: 'red' }}>{error}</h2>
      </div>
    )

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>
        Task Board
      </h1>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div style={styles.board}>
          {columns.map(column => (
            <Column key={column.id} column={column} />
          ))}
        </div>
      </DndContext>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f3f4f6'
  },
  title: {
    textAlign: 'center',
    color: '#111827',
    paddingTop: '30px',
    marginBottom: '30px',
    fontWeight: 700
  },
  board: {
    display: 'grid',
    gap: '20px',
    padding: '20px',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
  },
  center: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }
}

export default App
