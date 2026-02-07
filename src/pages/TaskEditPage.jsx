import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function TaskEditPage({ tasks, setTasks }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the task by ID
  const task = tasks.find((t) => t.id === Number(id));

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDate(task.date.split("T")[0]);
      setDetails(task.details || "");
    }
  }, [task]);

  if (!task) return <p className="text-center mt-10 text-gray-500 italic">Task not found</p>;

  const saveTask = () => {
    setTasks(
      tasks.map((t) =>
        t.id === task.id
          ? { ...t, title: title, date: date, details: details }
          : t
      )
    );
    navigate("/tasks");
  };

  const cancelEdit = () => {
    navigate("/tasks");
  };

  return (
    <div className="min-h-screen bg-[#fdf3e6] flex flex-col items-center py-12 px-4">
      <div className="bg-neutral-200 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-black mb-6 text-center">
          Edit Task
        </h1>

      
        <label className="flex flex-col mb-4">
          <span className="font-semibold text-gray-700 mb-1">Title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
          />
        </label>

       
        <label className="flex flex-col mb-4">
          <span className="font-semibold text-gray-700 mb-1">Details</span>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            rows={4}
            className="border border-gray-300 rounded px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
          />
        </label>

       
        <label className="flex flex-col mb-6">
          <span className="font-semibold text-gray-700 mb-1">Due Date</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
          />
        </label>

        
        <div className="flex justify-end gap-3">
          <button
            onClick={cancelEdit}
            className="px-5 py-2 rounded border border-gray-400 text-gray-700 hover:bg-gray-200 transition"
          >
            Cancel
          </button>
          <button
            onClick={saveTask}
            className="px-5 py-2 rounded bg-cyan-500 text-white hover:bg-cyan-600 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
