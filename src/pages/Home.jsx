import TaskForm from "../components/TaskForm";

export default function Home({ tasks, setTasks }) {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center py-16">
      

      <div className="bg-cyan-500 p-8 rounded-2xl shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Add a New Task
        </h2>
        <TaskForm tasks={tasks} setTasks={setTasks} />
      </div>
    </div>
  );
}
