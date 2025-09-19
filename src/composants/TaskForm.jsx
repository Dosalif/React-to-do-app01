import { useState } from "react"

function TaskForm({onAddTask}) {
    // state
    const [input, setInput] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if(input.trim() === '') return

        onAddTask(input)
        setInput('')
    }
  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
  <input
    type="text"
    value={input}
    onChange={(e) => setInput(e.target.value)}
    placeholder="Nouvelle tâche..."
    className="flex-grow px-3 py-2 rounded-md border border-gray-700 text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
  />
  <button className="bg-green-600 px-4 py-2 rounded-md hover:bg-green-700 transition">
    Ajouter
  </button>
</form>
  )
}

export default TaskForm