import { useState } from "react";
import Footer from "./composants/Footer";
import Header from "./composants/Header";
import TaskForm from "./composants/TaskForm";
import TaskItem from "./composants/TaskItem";

export default function App() {
  // state
  const [tasks, setTasks] = useState([
    {id:1, content: 'Reviser Laravel', done: false},
    {id:2, content: 'Lire(Priorié aux priorités)', done: false},
    {id:3, content: 'Poursuivre mon ascension en React JS', done: true},
  ]);

  const AddTask = (task) => {

    setTasks([...tasks, {id: Date.now(), content: task, done: false}])
  }

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((task)=> task.id !== id)
    setTasks(updatedTasks)
  }

  const handleToggleDone= (id) => {
    const updatedTasks = tasks.map((task) => 
      task.id === id ? {...task, done: !task.done} : task
    )
    setTasks(updatedTasks)
  }
  return (
    <div className="bg-gray-900 text-white">
      <Header />
      <main className="max-w-6xl min-h-[80vh] p-6 mx-auto">
        <div className="mb-4">
          <TaskForm onAddTask={AddTask}/>
        </div>
        <p className="mb-8 text-2xl">Bienvenue dans ma première Todo App React + tailwindcss 🚀 </p>
       {
        tasks.length === 0 && (<p className="text-gray-400 italic">Aucune tâche trouvée !</p>)
       }
        <ul>
          {tasks.map((task, index) => (
            <TaskItem key={index} task={task} handleDelete={handleDelete} handleToggleDone={handleToggleDone}/>
          ))}
        </ul>
      </main>

      <Footer tasks={tasks}/>
    </div>
  );
}
