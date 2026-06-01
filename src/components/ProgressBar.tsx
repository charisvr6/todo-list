interface Props {
  completed: number
  total: number
}

export function ProgressBar({ completed, total }: Props) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600">
          {completed} / {total} done
        </span>
        {total > 0 && (
          <span className="text-sm text-violet-400 font-medium">{percentage}%</span>
        )}
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-green-500 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
