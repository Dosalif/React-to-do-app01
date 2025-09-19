function TaskItem({ task, handleDelete, handleToggleDone }) {
  return (
    <li
      className="
        flex items-center justify-between 
        p-3 mb-3 
        bg-gray-800  rounded-lg 
        shadow hover:shadow-lg transition
    "
    >
      <span className={task.done ? "line-through text-gray-500" : ""}>
        {task.content}
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => handleToggleDone(task.id)}
          className={`px-3 py-1 rounded-md transition ${
            task.done
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {task.done ? "Annuler" : "Terminer"}
        </button>
        <button
          onClick={() => handleDelete(task.id)}
          className="bg-red-500 px-3 py-1 rounded-md hover:bg-red-600 transition"
        >
          Supprimer
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
