'use client'

import { SortMode } from '@/lib/types'

interface Props {
  searchQuery: string
  onSearchChange: (query: string) => void
  sortMode: SortMode
  onSortChange: (mode: SortMode) => void
}

export function SearchSortBar({ searchQuery, onSearchChange, sortMode, onSortChange }: Props) {
  return (
    <div className="flex gap-2 mb-5 flex-col sm:flex-row">
      <div className="relative flex-1">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filter..."
          className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent placeholder:text-gray-400"
        />
      </div>

      <select
        value={sortMode}
        onChange={(e) => onSortChange(e.target.value as SortMode)}
        className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent bg-white cursor-pointer"
      >
        <option value="default">Sort: Default</option>
        <option value="az">Sort: A → Z</option>
        <option value="za">Sort: Z → A</option>
      </select>
    </div>
  )
}
