import { useNavigate } from "react-router-dom";

export default function AllTasks({ tasks, setTasks }) {
  const navigate = useNavigate();

  const deleteTask = (e, id) => {
    e.stopPropagation();
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (e, id) => {
    e.stopPropagation();
    navigate(`/tasks/${id}/edit`);
  };

  return (
    <div className="flex flex-col items-center mt-12 px-4">
      
      <h1 className="text-3xl font-bold text-cyan-700 mb-8">Task List</h1>

    
      <div className="bg-cyan-500 p-6 rounded-2xl w-full max-w-2xl shadow-lg">
        {tasks.length === 0 && (
          <p className="text-center text-white italic">
            No tasks yet
          </p>
        )}

        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => navigate(`/tasks/${task.id}`)}
            className="bg-white rounded-xl px-5 py-4 mb-4 flex justify-between items-center cursor-pointer hover:shadow-md hover:bg-gray-50 transition-all"
          >
            
            <h2 className="font-semibold text-lg">{task.title}</h2>

         
            <div className="flex items-center gap-4">
              <p className="text-sm text-gray-500">
                Due: {new Date(task.date).toLocaleDateString()}
              </p>

              
              <button
                onClick={(e) => editTask(e, task.id)}
                className="w-8 h-8 border border-gray-400 rounded flex items-center justify-center text-sm hover:bg-indigo-100 transition"
                title="Edit Task"
              >
                ✎
              </button>

             
              <button
                onClick={(e) => deleteTask(e, task.id)}
                className="w-8 h-8 border border-gray-400 rounded flex items-center justify-center text-sm hover:bg-red-100 transition"
                title="Delete Task"
              >
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
