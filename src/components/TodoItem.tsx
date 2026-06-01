'use client'

import { useState } from 'react'
import { Todo } from '@/lib/types'

interface Props {
  todo: Todo
  isFirst: boolean
  isLast: boolean
  showMoveButtons: boolean
  onToggle: (id: string) => void
  onEdit: (id: string, name: string) => void
  onDelete: (id: string) => void
  onMoveUp: (id: string) => void
  onMoveDown: (id: string) => void
}

export function TodoItem({
  todo,
  isFirst,
  isLast,
  showMoveButtons,
  onToggle,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
}: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.name)

  const commitEdit = () => {
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== todo.name) {
      onEdit(todo.id, trimmed)
    } else {
      setEditValue(todo.name)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') {
      setEditValue(todo.name)
      setIsEditing(false)
    }
  }

  const startEditing = () => {
    setEditValue(todo.name)
    setIsEditing(true)
  }

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-violet-200 hover:bg-violet-50/40 group transition-all duration-150">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-4 h-4 rounded accent-violet-500 cursor-pointer flex-shrink-0"
      />

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
            autoFocus
            className="w-full text-sm text-gray-700 border-b-2 border-violet-400 focus:outline-none bg-transparent pb-0.5"
          />
        ) : (
          <span
            onDoubleClick={startEditing}
            className={`text-sm cursor-default select-none ${
              todo.completed
                ? 'line-through text-gray-400'
                : 'text-gray-700'
            }`}
          >
            {todo.name}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {!isEditing && (
          <>
            <button
              onClick={startEditing}
              title="Edit"
              className="p-1.5 text-gray-400 hover:text-violet-500 hover:bg-violet-100 rounded-lg transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              title="Delete"
              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </>
        )}

        {showMoveButtons && (
          <div className="flex flex-col ml-0.5">
            <button
              onClick={() => onMoveUp(todo.id)}
              disabled={isFirst}
              title="Move up"
              className="p-0.5 text-gray-400 hover:text-violet-500 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
              </svg>
            </button>
            <button
              onClick={() => onMoveDown(todo.id)}
              disabled={isLast}
              title="Move down"
              className="p-0.5 text-gray-400 hover:text-violet-500 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
