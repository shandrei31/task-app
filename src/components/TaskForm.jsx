import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TaskForm({ tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");

  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title,
      date,
      details,
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setDate("");
    setDetails("");

    
    navigate("/tasks"); 
  };

  return (
    <form
      className="bg-cyan-200 p-6 rounded-xl w-full max-w-md"
      onSubmit={handleSubmit}
    >
      <input
        className="w-full mb-3 p-3 rounded"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="date"
        className="w-full mb-3 p-3 rounded"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <textarea
        className="w-full mb-3 p-3 rounded"
        placeholder="Details"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        required
      />

      <button className="w-full bg-cyan-500 text-white py-3 rounded-lg hover:bg-cyan-600 transition-colors">
        Add Task
      </button>
    </form>
  );
}
