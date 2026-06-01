'use client'

import { useState, useEffect, useMemo } from 'react'
import { Todo, SortMode } from '@/lib/types'
import { ProgressBar } from '@/components/ProgressBar'
import { SearchSortBar } from '@/components/SearchSortBar'
import { AddTodoInput } from '@/components/AddTodoInput'
import { TodoItem } from '@/components/TodoItem'
import { RenameModal } from '@/components/RenameModal'

const STORAGE_KEY = 'todo-list-data'

function generateId(): string {
  return Math.random().toString(36).slice(2, 9)
}

export default function Home() {
  const [listTitle, setListTitle] = useState('Shopping List')
  const [todos, setTodos] = useState<Todo[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [sortMode, setSortMode] = useState<SortMode>('default')
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const data = JSON.parse(saved)
        if (data.listTitle) setListTitle(data.listTitle)
        if (Array.isArray(data.todos)) setTodos(data.todos)
      } catch {}
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (!isLoaded) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ listTitle, todos }))
  }, [isLoaded, listTitle, todos])

  const addTodo = (name: string) => {
    setTodos((prev) => [...prev, { id: generateId(), name, completed: false }])
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const editTodo = (id: string, name: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, name } : t))
    )
  }

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const moveUp = (id: string) => {
    setTodos((prev) => {
      const idx = prev.findIndex((t) => t.id === id)
      if (idx <= 0) return prev
      const next = [...prev]
      ;[next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]
      return next
    })
  }

  const moveDown = (id: string) => {
    setTodos((prev) => {
      const idx = prev.findIndex((t) => t.id === id)
      if (idx >= prev.length - 1) return prev
      const next = [...prev]
      ;[next[idx], next[idx + 1]] = [next[idx + 1], next[idx]]
      return next
    })
  }

  const filteredAndSorted = useMemo(() => {
    let result = [...todos]

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter((t) => t.name.toLowerCase().includes(q))
    }

    if (sortMode === 'az') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortMode === 'za') {
      result.sort((a, b) => b.name.localeCompare(a.name))
    }

    return result
  }, [todos, searchQuery, sortMode])

  const completedCount = todos.filter((t) => t.completed).length
  const totalCount = todos.length
  const isManualMode = sortMode === 'default' && !searchQuery.trim()

  return (
    <main className="flex-1 flex items-start justify-center p-4 md:p-8 pt-8 md:pt-12 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-100 min-h-screen">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-md border border-purple-50 p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold text-violet-600 leading-tight">
                {listTitle}
              </h1>
              <button
                onClick={() => setIsRenameModalOpen(true)}
                title="Rename list"
                className="p-1.5 text-gray-400 hover:text-violet-500 hover:bg-violet-50 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>

            <SearchSortBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortMode={sortMode}
              onSortChange={setSortMode}
            />
          </div>

          <ProgressBar completed={completedCount} total={totalCount} />

          <AddTodoInput onAdd={addTodo} />

          <div className="flex items-center gap-3 mt-6 mb-3">
            <span className="text-sm font-medium text-violet-600 border-b-2 border-violet-500 pb-0.5">
              All
              <span className="text-gray-400 font-normal ml-1">· {totalCount}</span>
            </span>
          </div>

          <div className="space-y-2">
            {filteredAndSorted.length === 0 ? (
              <div className="text-center py-14">
                <div className="text-4xl mb-3">
                  {todos.length === 0 ? '✅' : '🔍'}
                </div>
                <p className="text-gray-400 text-sm">
                  {todos.length === 0
                    ? 'No tasks yet. Add your first one above!'
                    : 'No tasks match your search.'}
                </p>
              </div>
            ) : (
              filteredAndSorted.map((todo, index) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  isFirst={index === 0}
                  isLast={index === filteredAndSorted.length - 1}
                  showMoveButtons={isManualMode}
                  onToggle={toggleTodo}
                  onEdit={editTodo}
                  onDelete={deleteTodo}
                  onMoveUp={moveUp}
                  onMoveDown={moveDown}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {isRenameModalOpen && (
        <RenameModal
          currentTitle={listTitle}
          onSave={(newTitle) => {
            setListTitle(newTitle)
            setIsRenameModalOpen(false)
          }}
          onClose={() => setIsRenameModalOpen(false)}
        />
      )}
    </main>
  )
}
