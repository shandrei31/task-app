import { useParams, useNavigate } from "react-router-dom";

export default function TaskDetails({ tasks }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return <p className="text-center mt-10 text-cyan-500 italic">Task not found</p>;
  }

  return (
    <div className="min-h-screen bg-[#fdf3e6] flex flex-col items-center py-12 px-4">
      
    
      <button
        onClick={() => navigate("/tasks")}
        className="self-start mb-6 px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-400 transition"
      >
        &larr; Back to Tasks
      </button>

   
      <h1 className="text-3xl font-bold text-cyan-700 mb-8 text-center">
        {task.title}
      </h1>

      
      <div className="bg-cyan-500 p-8 rounded-2xl w-full max-w-2xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <p className="font-semibold text-lg text-gray-900">Details:</p>
          <p className="text-sm text-gray-900">
            Due: {new Date(task.date).toLocaleDateString()}
          </p>
        </div>

        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
          {task.details}
        </p>
      </div>
    </div>
  );
}
