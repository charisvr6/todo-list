'use client'

import { useState } from 'react'

interface Props {
  onAdd: (name: string) => void
}

export function AddTodoInput({ onAdd }: Props) {
  const [value, setValue] = useState('')

  const handleAdd = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  return (
    <div className="flex gap-2 mt-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        placeholder="Add a new task..."
        className="flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent placeholder:text-gray-400"
      />
      <button
        type="button"
        onClick={handleAdd}
        className="bg-violet-500 hover:bg-violet-600 active:bg-violet-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
      >
        Add
      </button>
    </div>
  )
}
