import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
      <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task..."
        className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
      />
      {text.trim() && (
        <button
          type="submit"
          className="text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 px-3 py-1.5 rounded-md transition-colors"
        >
          Add
        </button>
      )}
    </form>
  )
}
