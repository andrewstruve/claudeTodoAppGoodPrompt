import { useState, useCallback } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { restrictToVerticalAxis, restrictToParentElement } from '@dnd-kit/modifiers'

import { useLocalStorage } from './hooks/useLocalStorage'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import TodoFilter from './components/TodoFilter'

let nextId = Date.now()

export default function App() {
  const [todos, setTodos] = useLocalStorage('todos', [])
  const [filter, setFilter] = useState('All')

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const addTodo = useCallback((text) => {
    setTodos((prev) => [
      ...prev,
      { id: `todo-${nextId++}`, text, completed: false, createdAt: Date.now() },
    ])
  }, [setTodos])

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }, [setTodos])

  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }, [setTodos])

  const editTodo = useCallback((id, text) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text } : t))
    )
  }, [setTodos])

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed))
  }, [setTodos])

  const handleDragEnd = useCallback((event) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setTodos((prev) => {
        const oldIndex = prev.findIndex((t) => t.id === active.id)
        const newIndex = prev.findIndex((t) => t.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }, [setTodos])

  const filteredTodos = todos.filter((t) => {
    if (filter === 'Active') return !t.completed
    if (filter === 'Completed') return t.completed
    return true
  })

  const counts = {
    All: todos.length,
    Active: todos.filter((t) => !t.completed).length,
    Completed: todos.filter((t) => t.completed).length,
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center py-16 px-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">My Tasks</h1>
          <p className="text-sm text-gray-500 mt-1">
            {counts.Active === 0 && counts.All > 0
              ? 'All done!'
              : `${counts.Active} task${counts.Active !== 1 ? 's' : ''} remaining`}
          </p>
        </div>

        {/* Main card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <TodoInput onAdd={addTodo} />

          {/* Filter bar */}
          <div className="flex items-center justify-between border-b border-gray-100">
            <TodoFilter current={filter} onChange={setFilter} counts={counts} />
            {counts.Completed > 0 && (
              <button
                onClick={clearCompleted}
                className="mr-4 text-xs text-gray-400 hover:text-red-500 transition-colors"
              >
                Clear completed
              </button>
            )}
          </div>

          {/* Todo list */}
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
            modifiers={[restrictToVerticalAxis, restrictToParentElement]}
          >
            <SortableContext
              items={filteredTodos.map((t) => t.id)}
              strategy={verticalListSortingStrategy}
            >
              {filteredTodos.length > 0 ? (
                filteredTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                  />
                ))
              ) : (
                <div className="py-12 text-center">
                  <p className="text-gray-400 text-sm">
                    {filter === 'Completed'
                      ? 'No completed tasks yet'
                      : filter === 'Active'
                      ? 'No active tasks'
                      : 'Add your first task above'}
                  </p>
                </div>
              )}
            </SortableContext>
          </DndContext>
        </div>

        {/* Footer hint */}
        {filteredTodos.length > 0 && (
          <p className="text-center text-xs text-gray-400 mt-4">
            Double-click a task to edit · Drag to reorder
          </p>
        )}
      </div>
    </div>
  )
}
